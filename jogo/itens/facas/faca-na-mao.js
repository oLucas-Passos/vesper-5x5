/* Faca na mão: tecla V. Clique esquerdo = corte rápido, clique direito = estocada; atrás do inimigo o direito vira facada de cima para baixo (mata).
   F inspeciona (karambit/talon/borboleta giram no dedo; as outras viram a lâmina).
   Arquivo: jogo/itens/facas/faca-na-mao.js (a ordem de carregamento está em jogo/carregador.js)
   A faca entra no fim da lista de armas (WEAP[NGUN]); não conta nas armas liberadas da sala e os bots não usam. */
'use strict';
const NGUN=WEAP.length;   // armas de fogo: 0 até NGUN-1; a faca é a NGUN
/* dano e tempo de cada golpe: dur = duração, hit = quando acerta, sw = quando faz o som, cd = intervalo, range = alcance (m) */
/* golpes (como no CS2): 0 = corte (esquerdo), 1 = estocada (direito), 2 = facada pelas costas (direito, atrás do inimigo).
   dur = duração, hit = quadro do impacto (~25% do golpe), sw = som do corte, cd = intervalo, range = alcance (m; o esquerdo alcança mais) */
const MEL=[{dur:.55,hit:.17,sw:.13,cd:.45,dmg:34,rep:21,back:90,range:1.9,tr:[.12,.25]},{dur:1,hit:.34,sw:.29,cd:.95,dmg:62,back:100,range:1.6,tr:[.27,.45]},{dur:1,hit:.35,sw:.29,cd:.95,dmg:62,back:100,range:1.6,tr:[.28,.45]}];
/* pegada (no espaço da arma; a câmera olha para −z): palma para baixo, costas da mão para cima, antebraço vindo da direita.
   saber: b = direção da lâmina, z = costas da mão, yw = quanto o cabo cruza a palma na diagonal.
   claw (karambit): x = do indicador para o mindinho (eixo do cabo), z = costas da mão. c = centro do cabo.
   Pegada da karambit como na foto de referência: punho fechado em volta do cabo, indicador passando por dentro do anel (o anel
   aparece em cima do dedo), polegar deitado por cima do indicador, logo atrás do anel, e a lâmina saindo por baixo do mindinho.
   bk = quanto a mão fica atrás do cabo; dy = distância do anel até o centro da mão; rt = polegar fixo (null = polegar se fecha sozinho em volta do cabo, por cima do indicador). */
/* Pegada da borboleta (saber): como faca de combate em FPS. Cabo inteiro dentro da palma, os quatro dedos fechados em volta dele
   (o contato é calculado com a largura real do cabo), indicador logo abaixo dos pinos, polegar do outro lado apertando o cabo,
   pulso alinhado com o antebraço (só ~20° de desvio, como num soco) e lâmina saindo por cima do indicador, apontando para a frente.
   b/z = eixos da mão; yw = inclinação do cabo na palma; bk = profundidade da mão; dy = mão um pouco abaixo dos pinos;
   rt = polegar; pole = para onde o cotovelo aponta; twist = quanto do giro do pulso vai para o antebraço (evita a luva furar a manga). */
const KGRIP={saber:{c:V(0,-.03,.03),b:V(-.621,.545,-.563),z:V(.78,.33,-.53),yw:.6,bk:.065,dy:-.026,rt:[.6,-.6,0,.25,.2],pole:V(.8,.4,.4),twist:.3},claw:{c:V(0,.02,.0),x:V(.1,-.95,-.1),z:V(.5,-.1,-.86),yw:0,bk:.073,dy:.041,rt:null}};
const FACA={it:FACA_PADRAO,piv:null,mdl:null,mode:'saber',KX:V(1,0,0),KY:V(0,1,0)};
const KS={a:-1,k:0,alt:1,cd:0,hit:false,pd:2,draw:false,dt:9,stop:0,kick:0,chk:0,back:false,rd:0,lastHit:-9};
const swish=v=>{nz(3200,.11,.2*v,'bandpass');nz(1300,.16,.12*v,'bandpass');};
function knifePose(gp){const G=KGRIP[gp.mode]||KGRIP.saber,c=G.c.clone(),R=gp.r+.0095,x=(G.x?G.x.clone():G.b.clone().negate()).normalize(),z=G.z.clone();
 const hp=wrapPose(c,x,z,R+(G.dr||0),G.bk||.066,G.yw),KX=z.clone().addScaledVector(x,-z.dot(x)).normalize(),KY=x.clone().negate(),KZ=new THREE.Vector3().crossVectors(KX,KY);
 return{rp:hp.p,rq:hp.q,Q:basis(KX,KY,KZ),c,KX,KY,rcyl:[{p:c.clone(),d:x.clone(),r:gp.r+.001}]};}
const KNW=addW({name:'Faca',melee:true,magSize:0,res:0,rof:1,auto:true,sp0:0,spH:0,kick:[0,0,0,0],shk:0,shell:0,flash:0,zoom:0,adsT:.2,mob:1.12,rtype:'none',rdur:1,
 shR:V(.17,-.27,-.02),shL:V(-.36,-.66,.2),hip:V(.11,-.08,-.31),snd:()=>swish(1)},
 g=>{const piv=new THREE.Group();g.add(piv);FACA.piv=piv;const P=knifePose({mode:'saber',c:[-.062,0],r:.0135});
  return{ads:V(.11,-.08,-.31),sight:{y:0,ez:0,ret:null,nm:'FACA'},rp:P.rp,rq:P.rq,rcyl:P.rcyl,gR:.02,rc:mcurl(.02,false,.5,.06),muz:V(0,0,-.2),port:V(0,0,0),lgrab:V(-.3,-.6,.2),
   lpose:{p:V(-.3,-.62,.22),q:new THREE.Quaternion(),c:mcurl(.03,false,.6,.08),t:[.2,.4,0,.3,.2]}};});
KNW.res0=0;
/* reflexo: a faca na mão reflete um "estúdio" (faixas de luz) que desliza na lâmina quando ela se mexe.
   Esse material nunca é trocado pelos presets leves de gráficos (userData.pbr). */
const KENV=(()=>{try{const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.BoxGeometry(10,10,10),new THREE.MeshBasicMaterial({color:0x14161a,side:THREE.BackSide})));
 const sb=(w,h,x,y,z,k,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c||0xffffff).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m);};
 sb(6,1.4,0,4.6,0,5.5);sb(1.2,6,-4.6,.5,1.5,3.2,0xffe2c4);sb(1.2,6,4.6,.8,-1.5,3.6,0xc8dcff);sb(6,.7,0,-.8,4.6,2.2);sb(.9,.9,2,2.5,4.6,5);sb(.6,4,-2,1,-4.6,2.5);
 const pm=new THREE.PMREMGenerator(renderer),t=pm.fromScene(es,.012).texture;pm.dispose();return t;}catch(e){return null;}})();
const KVM=new Map();
function brilho(m0){let c=KVM.get(m0.uuid);if(c)return c;c=m0.clone();if(KENV&&c.isMeshStandardMaterial){c.envMap=KENV;c.envMapIntensity=(c.metalness||0)>.5?1.9:1.15;}
 const a=ANIMM.find(x=>x.m===m0);if(a)ANIMM.push({m:c,b:a.b,k:a.k});KVM.set(m0.uuid,c);return c;}
/* rastro de luz da lâmina durante o corte */
const TRN=12,trP=new Float32Array(TRN*6),trA=new Float32Array(TRN*2),trG=new THREE.BufferGeometry(),kTrI=[];
for(let i=0;i<TRN-1;i++){const a=i*2;kTrI.push(a,a+1,a+2,a+1,a+3,a+2);}
trG.setAttribute('position',new THREE.BufferAttribute(trP,3));trG.setAttribute('a',new THREE.BufferAttribute(trA,1));trG.setIndex(kTrI);
const trail=new THREE.Mesh(trG,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
 vertexShader:'attribute float a;varying float va;void main(){va=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying float va;void main(){gl_FragColor=vec4(vec3(1.,.97,.92)*va,va);}'}));trail.frustumCulled=false;trail.visible=false;vScene.add(trail);
const TRQ=[],KTV1=new THREE.Vector3(),KTV2=new THREE.Vector3();
function trailTick(){const W=MEL[KS.k].tr,on=KS.a>W[0]&&KS.a<W[1]&&FACA.blade;
 if(on){FACA.blade.updateMatrixWorld(true);TRQ.unshift([KTV1.copy(FACA.tip).applyMatrix4(FACA.blade.matrixWorld).toArray(),KTV2.copy(FACA.mid).applyMatrix4(FACA.blade.matrixWorld).toArray()]);}
 else if(TRQ.length)TRQ.pop();
 if(TRQ.length>TRN)TRQ.length=TRN;trail.visible=TRQ.length>1;if(!trail.visible)return;
 for(let i=0;i<TRN;i++){const q=TRQ[Math.min(i,TRQ.length-1)],f=i<TRQ.length?(1-i/TRQ.length):0;trP.set(q[0],i*6);trP.set(q[1],i*6+3);trA[i*2]=.5*f;trA[i*2+1]=.05*f;}
 trG.attributes.position.needsUpdate=true;trG.attributes.a.needsUpdate=true;}
/* troca o modelo da faca (o item equipado) e refaz a pegada da mão */
/* forma real do cabo (caixa dos vértices do cabo perto da mão, no espaço da faca): serve para os dedos se fecharem em volta do cabo de verdade */
function caboForma(K,gy){const b=new THREE.Box3(),v=new THREE.Vector3();K.g.updateMatrixWorld(true);const inv=K.g.matrixWorld.clone().invert();
 K.g.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,m=inv.clone().multiply(o.matrixWorld);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);if(v.y<-.008&&Math.abs(v.y-gy)<.05)b.expandByPoint(v);}});return b;}
function setKnife(id){const i0=ITEM.get(id),it=i0&&i0.tipo==='faca'?i0:FACA_PADRAO;FACA.it=it;if(FACA.mdl)FACA.piv.remove(FACA.mdl);
 const K=buildKnifeModel(it),P=knifePose(K.grip),cK=V(0,K.grip.c[0]+(K.grip.mode==='saber'&&KGRIP.saber.dy||0),K.grip.c[1]),org=P.c.clone().sub(cK.applyQuaternion(P.Q));
 const pv=K.grip.mode==='claw'?org.clone().add(V(0,K.grip.ring[0],K.grip.ring[1]).applyQuaternion(P.Q)):P.c.clone();
 FACA.mode=K.grip.mode;FACA.grp=K.grp;FACA.KX=P.KX;FACA.KY=P.KY;FACA.piv.position.copy(pv);FACA.piv.quaternion.identity();K.g.quaternion.copy(P.Q);K.g.position.copy(org).sub(pv);FACA.piv.add(K.g);FACA.mdl=K.g;
 K.g.traverse(o=>{if(!o.isMesh)return;const c=brilho(o.userData.m0||o.material);o.material=c;o.userData.m0=c;o.userData.pbr=true;});
 {let best=null,bd=-1;K.g.traverse(o=>{if(o.isMesh&&o.userData.krole==='blade'){const pa=o.geometry.attributes.position;if(pa.count>bd){bd=pa.count;best=o;}}});
  FACA.blade=best;if(best){const pa=best.geometry.attributes.position;let td=-1;const t=new THREE.Vector3();for(let i=0;i<pa.count;i++){t.fromBufferAttribute(pa,i);const d=t.lengthSq();if(d>td){td=d;FACA.tip=t.clone();}}best.geometry.computeBoundingBox();FACA.mid=best.geometry.boundingBox.getCenter(new THREE.Vector3()).lerp(FACA.tip,.15);}}
 KNW.rp=P.rp;KNW.rq=P.rq;KNW.rcyl=P.rcyl;
 if(K.grip.mode==='saber'){const gy=K.grip.c[0]+(KGRIP.saber.dy||0),bx=caboForma(K,gy);   // cabo largo: dois cilindros lado a lado (forma de "estádio") com a espessura e a largura reais
  if(!bx.isEmpty()){const hx=(bx.max.x-bx.min.x)/2,hz=(bx.max.z-bx.min.z)/2,xc=(bx.max.x+bx.min.x)/2,zc=(bx.max.z+bx.min.z)/2,r=Math.min(hx,hz)+.0008,off=Math.abs(hz-hx),
   mk=(x,z)=>({p:org.clone().add(V(x,gy,z).applyQuaternion(P.Q)),d:P.KY.clone(),r});KNW.rcyl=hz>=hx?[mk(xc,zc-off),mk(xc,zc+off)]:[mk(xc-off,zc),mk(xc+off,zc)];}}KNW.rc=mcurl(.02,false,.5,.06);KNW.kmin=K.grip.mode==='claw'?[.85,1.05,.7]:null;const GG=KGRIP[K.grip.mode]||KGRIP.saber;KNW.poleR=GG.pole?GG.pole.clone().normalize():null;KNW.twist=GG.twist!=null?GG.twist:null;KNW.tfix=K.grip.mode==='claw'&&!!KGRIP.claw.rt;KNW.rt=KNW.tfix?KGRIP.claw.rt.slice():(K.grip.mode==='claw'?KGRIP.claw.rt0||[.25,.55,0,.25,.2]:GG.rt||[.25,.55,0,.25,.2]).slice();KNW.gDone=false;
 KNW.label=(NOME_FACA[it.kt]+(it.id==='k-padrao'?'':' · '+it.s)).toUpperCase();if(CW===KNW){poseW();WN.textContent=KNW.label;}}
setKnife('k-padrao');
WL.innerHTML=WEAP.map((w,i)=>'<div><b>'+(w.melee?'V':i<9?i+1:i===9?'0':'−')+'</b>'+w.name+'</div>').join('');
/* golpe: chamado todo quadro pelo movimento do jogador quando a faca está na mão */
function meleeTick(dt,can){trailTick();KS.cd-=dt;KS.dt+=dt;if(ST.draw<KS.pd){KS.draw=true;KS.a=-1;KS.dt=0;}KS.pd=ST.draw;
 if(KS.draw&&ST.draw>.12){KS.draw=false;nz(5200,.22,.07,'highpass');tone(2300,.18,.025,'triangle');}
 KS.kick=Math.max(0,KS.kick-dt*7);
 /* parado atrás de um inimigo: a faca já se prepara (pose de "pronto") e o botão direito vira a facada pelas costas */
 KS.chk-=dt;if(KS.chk<=0){KS.chk=.1;KS.back=can&&KS.a<0&&!!alvoCostas();}KS.rd+=((KS.back?1:0)-KS.rd)*Math.min(1,dt*8);
 if(KS.a>=0){if(KS.stop>0)KS.stop-=dt;   // trava de impacto (hitstop)
  else{const A=MEL[KS.k],a0=KS.a;KS.a+=dt;
   if(a0<A.sw&&KS.a>=A.sw){swish(KS.k?1.15:1);ST.shake=Math.max(ST.shake,KS.k?.32:.22);const p=cam.position;pushT([myId(),r2(p.x),r2(p.y),r2(p.z),r2(p.x),r2(p.y+(KS.k?.02:0)),r2(p.z),cwi]);}
   if(!KS.hit&&a0<A.hit&&KS.a>=A.hit){KS.hit=true;meleeHit(A);}if(KS.a>=A.dur)KS.a=-1;}}
 if(can&&KS.cd<=0&&ST.draw>=1&&ST.next<0&&(mouseL||mouseR)){if(ST.inspect>=0)ST.inspect=-1;KS.dt=9;
  let k=mouseR?1:0;if(k===1&&alvoCostas())k=2;   // checagem antes do golpe: escolhe a animação certa
  KS.k=k;KS.a=0;KS.hit=false;KS.stop=0;KS.cd=MEL[k].cd;if(!k)KS.alt=-KS.alt;}}
/* detecção: primeiro um raio fino no centro da mira; se não pegar ninguém, um "volume" de raios em volta (pega golpe de raspão) */
const MD=new THREE.Vector3(),MO=[0,0,0],MRAYS=[[.13,0],[-.13,0],[0,.1],[0,-.1],[.08,.07],[-.08,.07],[.08,-.07],[-.08,-.07],[.2,0],[-.2,0]];
function meleeTrace(range){MO[0]=cam.position.x;MO[1]=cam.position.y;MO[2]=cam.position.z;let best=null,wall=null;
 MD.set(0,0,-1).applyQuaternion(cam.quaternion);let d=[MD.x,MD.y,MD.z],tw=MAP.ray(MO,d,range);if(tw<range)wall={t:tw,n:MAP.rayN.slice(),d};
 let he=castChars(MO,d,Math.min(tw,range),ME);if(he.e)return{best:{e:he.e,t:he.t},wall};
 for(const[ax,ay]of MRAYS){MD.set(ax,ay,-1).normalize().applyQuaternion(cam.quaternion);d=[MD.x,MD.y,MD.z];tw=MAP.ray(MO,d,range);he=castChars(MO,d,Math.min(tw,range),ME);if(he.e&&(!best||he.t<best.t))best={e:he.e,t:he.t};}
 return{best,wall};}
/* pelas costas: os dois olhando para o mesmo lado (produto escalar das direções) e você atrás dele */
function deCostas(e){const fa=[-Math.sin(pl.yaw),-Math.cos(pl.yaw)],y=e.yaw||0,fb=[-Math.sin(y),-Math.cos(y)],dx=e.pos.x-pl.pos.x,dz=e.pos.z-pl.pos.z,L=Math.hypot(dx,dz)||1;
 return fa[0]*fb[0]+fa[1]*fb[1]>.5&&(dx*fb[0]+dz*fb[1])/L>.2;}
function alvoCostas(){if(RS.ph!=='live')return null;const r=meleeTrace(MEL[2].range);return r.best&&deCostas(r.best.e)?r.best:null;}
function meleeHit(A){const r=meleeTrace(A.range);
 if(r.best){if(RS.ph!=='live')return;const e=r.best.e,back=deCostas(e);let dm=back?A.back:A.dmg;
  if(KS.k===0&&!back&&now-KS.lastHit<1)dm=A.rep;   // cortes seguidos: o segundo tira menos
  KS.lastHit=now;applyHit(e,dm,false,cwi,myId());hitMark(back,false);nz(260,.12,.32,'lowpass');tone(85,.1,.22,'sine');if(back)nz(900,.06,.2,'bandpass');
  KS.stop=.07;KS.kick=1;ST.shake=Math.max(ST.shake,.5);}
 else if(r.wall){const w=r.wall,p=new THREE.Vector3(MO[0]+w.d[0]*w.t,MO[1]+w.d[1]*w.t,MO[2]+w.d[2]*w.t);spark(p,w.n);decal(p,w.n);
  tone(2600+Math.random()*500,.07,.08,'triangle');nz(4200,.05,.12,'bandpass');KS.stop=.05;KS.kick=.8;ST.shake=Math.max(ST.shake,.35);}}
/* animação: deslocamento [x,y,z, rx,ry,rz] somado ao rig da arma */
/* golpes em 4 fases (como animação de verdade): antecipação (o braço abre e o punho gira para trás), golpe ativo
   (explosivo, em arco), passar do ponto (freia de repente do outro lado) e recuperação (mais lenta, voltando por baixo).
   Cada quadro-chave: [tempo, [x,y,z, rx,ry,rz, guinada da câmera, rolagem da câmera], curva até ele]
   curvas: s = suave, i = acelerando (saída explosiva), o = freando, l = linear. A mão passa por uma curva lisa entre as poses
   (não em linha reta) e o punho gira com 2 quadros de atraso (continua dobrando depois que o braço para). */
const KO=[0,0,0,0,0,0],K00=[0,0,0,0,0,0,0,0],KPZ=[0,0,0,0,0,0,0,0],KR=[0,0,0,0,0,0,0,0];
const EZ={s:u=>u*u*(3-2*u),i:u=>u*u*u,o:u=>1-Math.pow(1-u,3),l:u=>u};
const mirC=K=>K.map(k=>[k[0],k[1].map((v,i)=>i===0||i===4||i===5||i===6||i===7?-v:v),k[2]]);
const CORTE=[[0,K00],
 [.12,[.075,.03,.04,.25,-.1,-.45,-.025,.02],'s'],        // antecipação: puxa para a direita e para fora, punho para trás, tronco gira junto
 [.17,[-.04,-.02,-.045,-.02,.2,.15,.012,-.01],'i'],      // cruza o centro da mira (impacto)
 [.22,[-.2,-.05,-.02,-.1,.45,.35,.03,-.028],'o'],        // passa do ponto: termina bem à esquerda
 [.28,[-.19,-.056,-.014,-.09,.42,.33,.026,-.024],'o'],     // freia; o punho ainda dobra
 [.38,[-.07,-.07,0,-.03,.15,.08,.01,-.008],'s'],          // volta por baixo
 [.55,K00,'s']];
const KEYS={corte:CORTE,volta:mirC(CORTE),
 estocada:[[0,K00],
  [.267,[.04,.045,.09,.25,-.35,.05,-.02,.015],'s'],       // recua para trás e para cima, perto da câmera
  [.36,[-.02,.012,-.12,.02,-.95,.25,.015,-.01],'i'],      // empurra em leve curva para cima
  [.4,[-.035,.022,-.15,0,-1,.3,.022,-.014],'o'],
  [.6,[-.03,0,-.13,.02,-.95,.32,.018,-.01],'o'],
  [.78,[0,-.05,-.04,.05,-.4,.12,.006,0],'s'],
  [1,K00,'s']],
 costas:[[0,K00],
  [.267,[.03,.12,.07,.6,-.15,-.12,-.012,.02],'s'],        // ergue a faca no canto de cima
  [.36,[-.02,-.02,-.08,-.55,-.22,.05,.01,-.012],'i'],     // desce de cima para baixo
  [.4,[-.025,-.08,-.1,-1.05,-.25,.1,.015,-.016],'o'],
  [.6,[-.02,-.075,-.09,-1,-.24,.1,.012,-.012],'o'],
  [.8,[.03,-.06,-.03,-.4,-.1,.05,.004,0],'s'],
  [1,K00,'s']]};
function crPose(K,t,out){const n=K.length;let i=1;while(i<n-1&&t>K[i][0])i++;const a=K[i-1],b=K[i],e=EZ[b[2]||'s'](clamp((t-a[0])/(b[0]-a[0]),0,1)),p0=(K[i-2]||a)[1],p1=a[1],p2=b[1],p3=(K[i+1]||b)[1],e2=e*e,e3=e2*e;
 for(let k=0;k<8;k++){const v0=p0[k]||0,v1=p1[k]||0,v2=p2[k]||0,v3=p3[k]||0;out[k]=.5*(2*v1+(-v0+v2)*e+(2*v0-5*v1+4*v2-v3)*e2+(-v0+3*v1-3*v2+v3)*e3);}}
const PRONTO=[0,.03,.015,.2,-.05,-.08];   // faca levantada quando dá para dar a facada pelas costas
const KQA=new THREE.Quaternion(),KQB=new THREE.Quaternion();
function meleeAnim(){KO.fill(0);const t=KS.a;
 if(t>=0){const K=KS.k===2?KEYS.costas:KS.k?KEYS.estocada:KS.alt>0?KEYS.corte:KEYS.volta;crPose(K,t,KPZ);crPose(K,Math.max(0,t-(KS.k?.07:.03)),KR);
  KO[0]=KPZ[0];KO[1]=KPZ[1];KO[2]=KPZ[2];KO[3]=KR[3];KO[4]=KR[4];KO[5]=KR[5];cam.rotation.y+=KPZ[6];cam.rotation.z+=KPZ[7];}
 else if(ST.inspect<0){KO[1]+=Math.sin(now*1.6)*.0025;KO[3]+=Math.sin(now*1.25)*.018;KO[5]+=Math.sin(now*.85)*.025;}   // mão parada respira
 for(let i=0;i<6;i++)KO[i]+=PRONTO[i]*KS.rd;KO[2]+=.018*KS.kick;KO[3]+=.05*KS.kick;   // pose de pronto + tranco do impacto
 /* sacar (1 s) e inspecionar (F): cada tipo tem o seu floreio. borb = giro da borboleta (lâmina no pino A, cabo B no pino B) */
 let a1=0,a2=0,borb=null;const tp=FACA.it.kt,claw=FACA.mode==='claw',bf=tp==='borboleta';
 if(KS.dt<1.1&&KS.a<0){const e=ease(clamp(KS.dt/(bf?1:.75),0,1)),up=Math.sin(Math.PI*clamp(KS.dt/.9,0,1));KO[1]+=.03*up;KO[4]+=.25*up;
  if(bf)borb=3*Math.PI*(1-e);else if(claw)a1=-2*Math.PI*(1-e);else a2=2*Math.PI*(1-e);}
 if(ST.inspect>=0){const s=ST.inspect,p1=seg(s,0,.55)*(1-seg(s,2.75,3.3));KO[0]-=.05*p1;KO[1]+=.045*p1;KO[3]+=.12*p1;KO[4]+=.8*p1;KO[5]+=.38*p1;
  if(bf){borb=4*Math.PI*seg(s,.7,2.3);a1=-2*Math.PI*seg(s,2.35,2.75);}
  else if(claw)a1=-4*Math.PI*seg(s,.85,2.05);
  else{a2=Math.PI*(seg(s,.9,1.25)+seg(s,2.2,2.55));const tz=seg(s,1.45,2.05);a1=-2*Math.PI*tz;KO[1]+=.07*Math.sin(Math.PI*tz);}}
 KQA.setFromAxisAngle(FACA.KX,a1);KQB.setFromAxisAngle(FACA.KY,a2);FACA.piv.quaternion.copy(KQA).multiply(KQB);
 if(FACA.grp&&FACA.grp.bl){const t=borb||0;FACA.grp.bl.rotation.x=t;FACA.grp.hB.rotation.x=-t+.9*Math.sin(t);}
 return KO;}
