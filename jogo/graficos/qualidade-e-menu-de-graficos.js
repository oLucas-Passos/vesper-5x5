/* Presets de gráficos, variações de material, sombras, distância e o menu GRÁFICOS
   Arquivo: jogo/graficos/qualidade-e-menu-de-graficos.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- gráficos: variações de material, luzes, sombras, detalhes, distância ---------- */
const VARS=new Map(),AVGC=new Map();
function avgColor(t){if(!t||!t.image)return new THREE.Color(1,1,1);let c=AVGC.get(t.uuid);if(c)return c;try{const k=document.createElement('canvas');k.width=k.height=8;const g=k.getContext('2d');g.drawImage(t.image,0,0,8,8);const d=g.getImageData(0,0,8,8).data;let r=0,gg=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];gg+=d[i+1];b+=d[i+2];}const n=d.length/4;c=new THREE.Color(r/n/255,gg/n/255,b/n/255).convertSRGBToLinear();}catch(e){c=new THREE.Color(.7,.7,.7);}AVGC.set(t.uuid,c);return c;}
function matVar(m,L,T,baked){if(L===2&&T===2)return m;const key=m.uuid+':'+L+':'+T+(baked?'b':'');let v=VARS.get(key);if(v)return v;
 const o={color:m.color.clone(),transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,side:m.side,fog:m.fog,skinning:!!m.skinning,depthWrite:m.depthWrite,vertexColors:!!baked};
 if(T>=1||m.alphaTest>0)o.map=m.map;else if(m.map)o.color.multiply(avgColor(m.map));
 const em=m.emissive&&m.emissive.r+m.emissive.g+m.emissive.b>0;
 if(L===2)v=new THREE.MeshStandardMaterial(Object.assign(o,{roughness:m.roughness,metalness:m.metalness,envMapIntensity:m.envMapIntensity,emissive:em?m.emissive.clone():new THREE.Color(0),emissiveIntensity:m.emissiveIntensity,emissiveMap:em&&T>=1?m.emissiveMap:null}));
 else if(L===1){if(em){o.emissive=m.emissive.clone().multiplyScalar(m.emissiveIntensity);if(T>=1&&m.emissiveMap)o.emissiveMap=m.emissiveMap;else if(m.emissiveMap)o.emissive.multiply(avgColor(m.emissiveMap));}if(m.metalness>.5)o.color.multiplyScalar(1.6);v=new THREE.MeshLambertMaterial(o);}
 else{if(em){o.color=m.emissive.clone().multiplyScalar(m.emissiveIntensity);o.vertexColors=false;if(T>=1&&m.emissiveMap)o.map=m.emissiveMap;else{if(m.emissiveMap)o.color.multiply(avgColor(m.emissiveMap));o.map=null;}}else if(m.metalness>.5)o.color.multiplyScalar(1.8);v=new THREE.MeshBasicMaterial(o);}
 VARS.set(key,v);return v;}
let gfxApplied=false;const sunI0=MAP.sun.intensity;
function applyGfx(){const G=GFX;resize();
 for(const l of MAP.lights)l.visible=G.light===2&&!!G.pl;
 renderer.shadowMap.enabled=G.sh>0;renderer.shadowMap.type=G.sh>=3?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;MAP.sun.castShadow=G.sh>=2;vKey.castShadow=G.sh>=1;
 const sz=G.sh>=3?4096:2048;if(MAP.sun.shadow.mapSize.x!==sz){MAP.sun.shadow.mapSize.set(sz,sz);if(MAP.sun.shadow.map){MAP.sun.shadow.map.dispose();MAP.sun.shadow.map=null;}}
 for(const m of MAP.meshes)if(m.userData.det)m.visible=G.det>0;
 const far=[120,240,700][G.dist];cam.far=far;cam.updateProjectionMatrix();scene.fog.near=[16,40,70][G.dist];scene.fog.far=[105,215,320][G.dist];MAP.sky.scale.setScalar(Math.min(1,far*.88/520));
 if(G.light===0)MAP.bake();
 const sw=(o,isMap,keep)=>{if(!o.isMesh)return;if(o.userData.pbr){o.material=o.userData.m0;return;}const m0=o.userData.m0||(o.userData.m0=o.material);if(!m0||Array.isArray(m0)||!m0.isMeshStandardMaterial)return;let L=G.light;if(L===0&&!isMap)L=1;const nm=matVar(m0,L,keep?Math.max(1,G.tex):G.tex,isMap&&L===0);if(o.material!==nm)o.material=nm;};
 for(const m of MAP.meshes)sw(m,true);scene.traverse(o=>{if(!(o.userData&&o.userData.isMap))sw(o,false);});vScene.traverse(o=>sw(o,false,true));
 const all=new Set();scene.traverse(o=>{if(o.material&&!Array.isArray(o.material))all.add(o.material);});vScene.traverse(o=>{if(o.material&&!Array.isArray(o.material))all.add(o.material);});for(const m of all)m.needsUpdate=true;
 renderer.shadowMap.needsUpdate=true;gfxApplied=true;if(lastChars!==null&&lastChars!==GFX.chars&&typeof rebuildAvatars==='function')rebuildAvatars();lastChars=GFX.chars;if(typeof scopeRT!=='undefined'){const r=G.rs<.7?256:512;if(scopeRT.width!==r)scopeRT.setSize(r,r);}}
function setPreset(p){Object.assign(GFX,GFXP[p],{preset:p});saveGfx();applyGfx();syncGfxUI();}
let lastChars=null;
let lowT=0;function autoGfx(fps){if(!GFX.auto||!started||paused)return;if(fps<28){lowT+=.5;if(lowT>=2){lowT=0;const i=PORDER.indexOf(GFX.preset);if(i>0){lowT=-4;setPreset(PORDER[i-1]);GFX.auto=true;saveGfx();toast('Gráficos ajustados para '+PNAME[GFX.preset]+' para manter o jogo liso');}}}else lowT=Math.max(0,lowT-.25);}
let toastT=0;function toast(t){const el=$('toast');el.textContent=t;el.style.opacity='1';toastT=3.5;}
function syncGfxUI(){for(const b of document.querySelectorAll('#gfxP button'))b.classList.toggle('on',b.dataset.p===(GFX.auto?'auto':GFX.preset)||(b.dataset.p===GFX.preset&&!GFX.auto));
 $('gRs').value=Math.round(GFX.rs*100);$('gRsV').textContent=Math.round(GFX.rs*100)+'%';for(const k of['light','tex','sh','det','dist','pl','aa','chars'])$('g_'+k).value=String(GFX[k]==null?1:GFX[k]|0);}
{const P=$('gfxP');P.innerHTML='<button data-p="auto">Automático</button>'+PORDER.map(p=>`<button data-p="${p}">${PNAME[p]}</button>`).join('');
 P.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p==='auto'){GFX.auto=true;saveGfx();syncGfxUI();toast('Automático: o jogo baixa os gráficos sozinho se ficar abaixo de 30 FPS');return;}GFX.auto=false;setPreset(b.dataset.p);});
 $('gRs').addEventListener('input',e=>{GFX.rs=(+e.target.value)/100;GFX.preset='custom';GFX.auto=false;$('gRsV').textContent=e.target.value+'%';saveGfx();resize();syncGfxUI();});
 for(const k of['light','tex','sh','det','dist','pl','aa','chars'])$('g_'+k).addEventListener('change',e=>{GFX[k]=+e.target.value;GFX.preset='custom';GFX.auto=false;saveGfx();if(k==='aa')toast('O antisserrilhado muda quando você recarregar a página');else applyGfx();syncGfxUI();});
 $('gfxBtn').addEventListener('click',()=>{const p=$('gfx');p.hidden=!p.hidden;});}
