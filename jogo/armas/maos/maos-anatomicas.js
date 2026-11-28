/* Mãos procedurais (palma, dedos, poses de empunhadura)
   Arquivo: jogo/armas/maos/maos-anatomicas.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- mãos anatômicas ---------- */
const sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const FXS=[-.027,-.009,.009,.026],FYS=[.086,.089,.086,.079],FLS=[[.042,.025,.019],[.046,.028,.021],[.043,.026,.02],[.034,.019,.017]],FRS=[.0088,.0093,.0087,.0077];
function palmGeo(){const g=new THREE.SphereGeometry(1,22,18),P=g.attributes.position,sg=v=>Math.sign(v)*Math.pow(Math.abs(v),.55);
 for(let i=0;i<P.count;i++){const x=sg(P.getX(i)),y=sg(P.getY(i)),z=sg(P.getZ(i)),t=(y+1)/2,X=x*lerp(.06,.082,t*t*(3-2*t))/2;
  let Z=z*(lerp(.031,.022,t)+(x<0?.007*(1-t):0)+(x>0?.004*(1-t)*(1-t):0))/2;if(z<0)Z+=.003*(1-x*x)*Math.sin(Math.PI*t);else Z+=.002*(1-x*x);
  if(z>0&&t>.8)for(const fx of FXS)Z+=.0032*Math.exp(-(((X-fx)/.0075)**2))*sm(.8,.95,t);P.setXYZ(i,X,t*.09,Z);}
 g.computeVertexNormals();return g;}
function phalanx(r0,r1,L,tip){const p=[],N=6,V2=(x,y)=>new THREE.Vector2(Math.max(1e-4,x),y);for(let i=0;i<=N;i++){const a=-Math.PI/2+i*Math.PI/2/N;p.push(V2(r0*Math.cos(a),r0*Math.sin(a)));}
 for(let i=1;i<6;i++){const t=i/6;p.push(V2(lerp(r0,r1,t)*(1-.06*Math.sin(Math.PI*t)),L*t));}
 for(let i=0;i<=N;i++){const a=i*Math.PI/2/N;p.push(V2(r1*Math.cos(a),L+r1*Math.sin(a)*(tip?1.3:1)));}
 const g=new THREE.LatheGeometry(p,14);g.scale(1,1,.86);return g;}
function makeHand(mirror){const root=new THREE.Group(),h=new THREE.Group();root.add(h);if(mirror)h.scale.x=-1;
 const add=(geo,mat,x,y,z,p)=>{const m=mesh(geo,mat,x,y,z,p||h);m.castShadow=m.receiveShadow=true;return m;};
 add(palmGeo(),M.glove,0,0,0);add(new THREE.SphereGeometry(1,14,10),M.glove,-.02,.03,-.009).scale.set(.016,.03,.013);add(new THREE.SphereGeometry(1,12,8),M.glove,.025,.032,-.008).scale.set(.011,.026,.01);
 add(rbox(.068,.019,.01,.004,.008),M.knuck,0,.081,.0152);add(rbox(.04,.03,.006,.002,.01),M.knuck,-.002,.05,.0142);
 add(new THREE.CylinderGeometry(.031,.033,.05,20),M.glove,0,-.016,0).scale.set(1,1,.82);
 const fingers=FXS.map((x,i)=>{const js=[];let p=h;FLS[i].forEach((len,k)=>{const j=new THREE.Group();j.position.set(k?0:x,k?FLS[i][k-1]:FYS[i],k?0:-.003);p.add(j);
  const r0=FRS[i]*(1-k*.09),r1=FRS[i]*(1-(k+1)*.09);add(phalanx(r0,r1,len,k===2),M.glove,0,0,0,j);if(k===0)add(rbox(r0*1.7,len*.5,.005,.002),M.knuck,0,len*.5,r0*.8,j);js.push(j);p=j;});return js;});
 const th=[];{let p=h;[[.038,.0122,.0108],[.03,.0108,.0099],[.026,.0099,.009]].forEach(([len,r0,r1],k)=>{const j=new THREE.Group();if(k===0)j.position.set(-.027,.012,-.006);else j.position.y=[0,.038,.03][k];p.add(j);add(phalanx(r0,r1,len,k===2),M.glove,0,0,0,j);th.push(j);p=j;});}
 return{root,fingers,th};}
function wrapCurls(R){return FLS.map((L,i)=>[.5+(i===3?.1:0),Math.min(1.65,(L[0]/2+L[1]/2)/R),Math.min(1.25,(L[1]/2+L[2]/2)/R)]);}
function poseHand(hd,curls,t){hd.fingers.forEach((f,i)=>{f[0].rotation.set(-curls[i][0],0,(i-1.5)*.045);f[1].rotation.x=-curls[i][1];f[2].rotation.x=-curls[i][2];});hd.th[0].rotation.set(t[0],t[1],t[2]);hd.th[1].rotation.x=-t[3];hd.th[2].rotation.x=-t[4];}
function basis(x,y,z){return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));}
const RH_=makeHand(false),LH=makeHand(true);gun.add(RH_.root,LH.root);
const gA=new THREE.Vector3(0,-.97,.25).normalize(),gY=new THREE.Vector3(0,-.25,-.97).normalize(),gZ=new THREE.Vector3().crossVectors(gA,gY),gC=new THREE.Vector3(0,-.068,.02);
RH_.root.quaternion.copy(basis(gA,gY,gZ));RH_.root.position.copy(gC).addScaledVector(gZ,.03).addScaledVector(gY,-.066);
{const c=wrapCurls(.031);c[0]=[.3,.72,.45];poseHand(RH_,c,[-.55,.35,.75,.35,.3]);}
const fC=new THREE.Vector3(0,-.04,-.36),fZ=new THREE.Vector3(-1,0,0),fY=new THREE.Vector3(0,.12,-1).normalize(),fX=new THREE.Vector3().crossVectors(fY,fZ);
let L0Q=basis(fX,fY,fZ),L0P=fC.clone().addScaledVector(fZ,.031).addScaledVector(fY,-.066);LH.root.quaternion.copy(L0Q);LH.root.position.copy(L0P);
poseHand(LH,wrapCurls(.027),[-.5,.3,.8,.35,.3]);
