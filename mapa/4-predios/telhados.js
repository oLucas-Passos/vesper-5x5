// Telhados (mansarda, duas águas, plano) e montagem de cada prédio — mapa/4-predios/telhados.js
/* telhados: mansarda de zinco, telhado de duas águas, ou plano com platibanda */
function frustum(m,x0,z0,x1,z1,y0,y1,ins,t){const g=new THREE.BufferGeometry(),A=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],B=[[x0+ins,z0+ins],[x1-ins,z0+ins],[x1-ins,z1-ins],[x0+ins,z1-ins]],P=[],U=[],I=[];let k=0;
 for(let i=0;i<4;i++){const j=(i+1)%4,a=A[i],b=A[j],c=B[j],d=B[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),S=Math.hypot(ins,y1-y0);P.push(a[0],y0,a[1],b[0],y0,b[1],c[0],y1,c[1],d[0],y1,d[1]);U.push(0,0,L/t,0,(L-ins)/t,S/t,ins/t,S/t);I.push(k,k+2,k+1,k,k+3,k+2);k+=4;}
 P.push(B[0][0],y1,B[0][1],B[1][0],y1,B[1][1],B[2][0],y1,B[2][1],B[3][0],y1,B[3][1]);U.push(0,0,1,0,1,1,0,1);I.push(k,k+2,k+1,k,k+3,k+2);
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();geo(m,g,new THREE.Matrix4());}
function gable(m,x0,z0,x1,z1,y0,hr,alongX,wm){const g=new THREE.BufferGeometry(),P=[],U=[],I=[],o=.35;let k=0;const q=(a,b,c,d,ua)=>{P.push(...a,...b,...c,...d);U.push(...ua);I.push(k,k+2,k+1,k,k+3,k+2);k+=4;};
 if(alongX){const zm=(z0+z1)/2,L=x1-x0+2*o,S=Math.hypot((z1-z0)/2+o,hr)/1.6;q([x0-o,y0-.2,z0-o],[x1+o,y0-.2,z0-o],[x1+o,y0+hr,zm],[x0-o,y0+hr,zm],[0,0,L/1.6,0,L/1.6,S,0,S]);q([x1+o,y0-.2,z1+o],[x0-o,y0-.2,z1+o],[x0-o,y0+hr,zm],[x1+o,y0+hr,zm],[0,0,L/1.6,0,L/1.6,S,0,S]);
  for(const x of[x0,x1]){const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute([x,y0,z0,x,y0,z1,x,y0+hr*.92,zm],3));tg.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,(z1-z0)/3,0,(z1-z0)/6,hr/3],2));tg.computeVertexNormals();geo(wm,tg,new THREE.Matrix4());const t2=tg.clone();t2.index=null;const p=t2.attributes.position;p.setXYZ(0,x,y0,z1);p.setXYZ(1,x,y0,z0);t2.computeVertexNormals();geo(wm,t2,new THREE.Matrix4());}}
 else{const xm=(x0+x1)/2,L=z1-z0+2*o,S=Math.hypot((x1-x0)/2+o,hr)/1.6;q([x1+o,y0-.2,z0-o],[x1+o,y0-.2,z1+o],[xm,y0+hr,z1+o],[xm,y0+hr,z0-o],[0,0,L/1.6,0,L/1.6,S,0,S]);q([x0-o,y0-.2,z1+o],[x0-o,y0-.2,z0-o],[xm,y0+hr,z0-o],[xm,y0+hr,z1+o],[0,0,L/1.6,0,L/1.6,S,0,S]);
  for(const z of[z0,z1]){const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute([x0,y0,z,x1,y0,z,xm,y0+hr*.92,z],3));tg.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,(x1-x0)/3,0,(x1-x0)/6,hr/3],2));tg.computeVertexNormals();geo(wm,tg,new THREE.Matrix4());const t2=tg.clone();const p=t2.attributes.position;p.setXYZ(0,x1,y0,z);p.setXYZ(1,x0,y0,z);t2.computeVertexNormals();geo(wm,t2,new THREE.Matrix4());}}
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();geo(m,g,new THREE.Matrix4());}
function roof(o){const{x0,x1,z0,z1,H}=o,w=x1-x0,d=z1-z0;
 if(o.roof==='mansard'){frustum(MAT.zinc,x0-.12,z0-.12,x1+.12,z1+.12,H+.3,H+2.9,1.0,2);frustum(MAT.zinc,x0+.88,z0+.88,x1-.88,z1-.88,H+2.9,H+3.5,Math.min(2,Math.min(w,d)/2-1.2),2);}
 else if(o.roof==='pitch'){const ax=w>=d;gable(MAT.tiles,x0,z0,x1,z1,H+.32,Math.min(w,d)*.36,ax,o.wallM);}
 else{for(const[a,b,c,e]of[[x0,z0,x1,z0+.3],[x0,z1-.3,x1,z1],[x0,z0,x0+.3,z1],[x1-.3,z0,x1,z1]])bx(MAT.trim,a,H+.3,b,c,H+1.1,e,2);bx(MAT.concD,x0+.3,H+.3,z0+.3,x1-.3,H+.35,z1-.3,3,4);
  if(w*d>60){bx(o.wallM,x0+w*.3,H+.3,z0+d*.3,x0+w*.3+2.4,H+2.6,z0+d*.3+2.2,3);bx(MAT.acM,x0+w*.62,H+.35,z0+d*.55,x0+w*.62+1.2,H+1.3,z0+d*.55+.8,1);}}
 const nc=1+(o.id%3);for(let i=0;i<nc;i++){const cx=x0+w*(.2+.6*H2(o.id,i)),cz=z0+d*(.25+.5*H2(i,o.id)),h=o.roof==='flat'?1.6:3.8;bx(o.wallM,cx-.35,H+.3,cz-.28,cx+.35,H+h,cz+.28,3);bx(MAT.trim,cx-.42,H+h,cz-.34,cx+.42,H+h+.12,cz+.34,1);}}
let BID=0;
function B(s){const D={id:++BID,fl:4,gh:4.2,fh:3.25,frameM:pick(MAT.frame),shutM:pick(MAT.shut),doorM:pick([MAT.wood,MAT.woodG]),roof:pick(['mansard','mansard','pitch','flat']),lit:.14,ac:.07,shut:chance(.45),ped:chance(.5),key:chance(.5),surround:chance(.35),col:true,core:true,faces:{}};for(const k in D)if(s[k]===undefined)s[k]=D[k];const o=s;
 if(!o.wallM)o.wallM=pick(MAT.pl);o.H=o.gh+(o.fl-1)*o.fh;
 if(o.col)col(o.x0,0,o.z0,o.x1,o.H+3,o.z1);if(o.core)bx(o.wallM,o.x0,0,o.z0,o.x1,o.H,o.z1,3,55);
 for(const f in o.faces)facade(o,f,o.faces[f]);roof(o);return o;}

{const wrap=f=>(...a)=>det(()=>f(...a));railing=wrap(railing);shutters=wrap(shutters);acUnit=wrap(acUnit);}
