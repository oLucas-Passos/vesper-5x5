// Céu das 17h30, sol, neblina e reflexos — mapa/3-ceu-e-luz/ceu-sol-e-neblina.js

/* ---------- céu das 17h30, sol baixo, neblina leve, reflexos ---------- */
const SUN=V3(-.8,.42,.42).normalize();
const skyTex=(()=>{const W=1024,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,H);
 gr.addColorStop(0,'#55698a');gr.addColorStop(.3,'#8d9fb7');gr.addColorStop(.46,'#d9c8b2');gr.addColorStop(.5,'#e4cfb4');gr.addColorStop(.52,'#8e857a');gr.addColorStop(1,'#4c4741');g.fillStyle=gr;g.fillRect(0,0,W,H);
 const az=Math.atan2(SUN.z,-SUN.x)/(2*PI),el=Math.asin(SUN.y),sx=((az%1)+1)%1*W,sy=(.5-el/PI)*H;
 const d=g.getImageData(0,0,W,H),D=d.data;for(let y=0;y<H*.5;y++)for(let x=0;x<W;x++){const u=x/W,v=y/H,n=fbm(u*8,v*10,8,5),k=clamp((n-.48)*3.2,0,1)*clamp((v-.04)*4,0,1)*clamp((.5-v)*9,0,1);if(k<=0)continue;
  const dx=Math.min(Math.abs(x-sx),W-Math.abs(x-sx))/W,dy=(y-sy)/H,sun=Math.exp(-(dx*dx+dy*dy)*40),i=(y*W+x)*4,lit=.55+n*.35;
  const cr=lerp(150,255,sun)*lit,cg=lerp(152,214,sun)*lit,cb=lerp(162,170,sun)*lit;D[i]=lerp(D[i],cr,k*.85);D[i+1]=lerp(D[i+1],cg,k*.85);D[i+2]=lerp(D[i+2],cb,k*.85);}g.putImageData(d,0,0);
 for(const ox of[0,W,-W])for(const[r,a]of[[260,.22],[90,.45],[22,.95]]){const rg=g.createRadialGradient(sx+ox,sy,0,sx+ox,sy,r);rg.addColorStop(0,`rgba(255,228,182,${a})`);rg.addColorStop(1,'rgba(255,214,166,0)');g.fillStyle=rg;g.fillRect(sx+ox-r,sy-r,2*r,2*r);}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;})();
const sky=new THREE.Mesh(new THREE.SphereGeometry(520,48,24),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-1;scene.add(sky);
scene.fog=new THREE.Fog(C('#c7bcad'),70,320);
{const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(100,32,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide})));
 for(let i=0;i<14;i++){const a=i/14*PI*2,m=new THREE.Mesh(new THREE.BoxGeometry(14,18+i%3*6,8),new THREE.MeshBasicMaterial({color:C(i%2?'#8d867c':'#a39a8c')}));m.position.set(Math.cos(a)*40,6,Math.sin(a)*40);m.lookAt(0,6,0);es.add(m);}
 const pm=new THREE.PMREMGenerator(renderer),env=pm.fromScene(es,.03,.1,300).texture;scene.environment=env;if(X.vScene)X.vScene.environment=env;pm.dispose();}
scene.add(new THREE.HemisphereLight(C('#b9c3d1'),C('#6a6157'),.55));
const sun=new THREE.DirectionalLight(C('#ffd4a3'),2.5);sun.position.copy(SUN).multiplyScalar(160);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
{const s=sun.shadow.camera;s.left=s.bottom=-78;s.right=s.top=78;s.near=40;s.far=330;}scene.add(sun,sun.target);
const PL=[];const pLight=(c,i,d,x,y,z)=>{const l=new THREE.PointLight(C(c),i,d,2);l.position.set(x,y,z);scene.add(l);PL.push(l);return l;};
const glowT=canvasTex(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,230,190,.9)');r.addColorStop(.3,'rgba(255,200,140,.35)');r.addColorStop(1,'rgba(255,190,120,0)');g.fillStyle=r;g.fillRect(0,0,w,w);});
const glowM=new THREE.SpriteMaterial({map:glowT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:true});
const glow=(x,y,z,s)=>{const sp=new THREE.Sprite(glowM);sp.position.set(x,y,z);sp.scale.setScalar(s||1.4);scene.add(sp);};

