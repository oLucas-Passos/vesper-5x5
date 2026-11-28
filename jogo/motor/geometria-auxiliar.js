/* Formas auxiliares (caixas arredondadas, perfis extrudados, cilindros)
   Arquivo: jogo/motor/geometria-auxiliar.js (a ordem de carregamento está em jogo/carregador.js) */
'use strict';
/* ---------- geometria auxiliar ---------- */
function rrect(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2,h/2);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function rbox(w,h,d,b,rc){b=Math.min(b,w/2.2,h/2.2,d/2.2);const g=new THREE.ExtrudeGeometry(rrect(w-2*b,h-2*b,rc||b),{depth:Math.max(1e-4,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:4});g.translate(0,0,-(d-2*b)/2);return g;}
function prof(pts){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);s.closePath();return s;}
function side(pts,w,b){const g=new THREE.ExtrudeGeometry(prof(pts),{depth:Math.max(1e-4,w-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:8});g.translate(0,0,-(w-2*b)/2);g.rotateY(Math.PI/2);return g;}
const cylZ=(r,l,s)=>new THREE.CylinderGeometry(r,r,l,s||20).rotateX(Math.PI/2);
function capsule(r,L){const p=[];for(let i=0;i<=4;i++){const a=-Math.PI/2+i*Math.PI/8;p.push(new THREE.Vector2(Math.max(1e-4,r*Math.cos(a)),r*Math.sin(a)));}for(let i=0;i<=4;i++){const a=i*Math.PI/8;p.push(new THREE.Vector2(Math.max(1e-4,r*Math.cos(a)),L+r*Math.sin(a)));}return new THREE.LatheGeometry(p,12);}
function boxUV(w,h,d,tile){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,dm=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;uv.setXY(k,uv.getX(k)*dm[f][0]/tile,uv.getY(k)*dm[f][1]/tile);}return g;}
function mesh(geo,mat,x,y,z,parent,rx,ry,rz){const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);if(rx||ry||rz)m.rotation.set(rx||0,ry||0,rz||0);(parent||scene).add(m);return m;}
