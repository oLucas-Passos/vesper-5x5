/* VESPER — mapa urbano de um bairro europeu fictício (17h30, parcialmente nublado).
   Gera geometria agrupada por material, materiais PBR procedurais, colisão por caixas com grade espacial,
   chão em vários níveis (escadas, beco elevado, garagem subterrânea, rampa), luz, céu, interiores e objetos. */
window.VESPER_BUILD=function(X){
'use strict';
const {THREE,scene,renderer,genTex,canvasTex,fbm,vn,C,clamp,lerp}=X;
const PI=Math.PI,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
let SEED=90211;const rnd=()=>(SEED=(SEED*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[(rnd()*a.length)|0],chance=p=>rnd()<p;
const H2=(a,b)=>{let h=(Math.imul(a|0,374761393)+Math.imul(b|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295;};

/* ---------- texturas procedurais ---------- */
const TX={
 stone:genTex(512,(u,v,o)=>{const r=Math.floor(v*8),cu=(u+(r&1)*.125)%1,c=Math.floor(cu*4),bu=cu*4-c,bv=v*8-r,h=H2(c+r*17,r*31+c*5),n=fbm(u*8,v*8,8,4),g=vn(u*96,v*96,96);
  const e=Math.min(Math.min(bu,1-bu)*.6,Math.min(bv,1-bv)*.3),j=e<.007,bev=clamp((e-.007)/.03,0,1),s=(.84+h*.13+(n-.5)*.18+(g-.5)*.07)*(j?.6:1);
  o[0]=214*s;o[1]=206*s;o[2]=190*s;o[3]=j?0:.45*bev+n*.25+g*.06;o[4]=j?.95:.8+n*.12;},2.4),
 plaster:genTex(512,(u,v,o)=>{const n=fbm(u*6,v*6,6,5),f=vn(u*140,v*140,140),st=fbm(u*3+.7,v*.8,3,4),dr=fbm(u*28,v*2.5,28,3),cr=Math.abs(fbm(u*5+3,v*5,5,4)-.5)<.0022;
  const s=(.95+(n-.5)*.08+(f-.5)*.05-Math.max(0,st-.6)*.32-Math.max(0,dr-.63)*.22)*(cr?.9:1);o[0]=o[1]=o[2]=246*s;o[3]=n*.35+f*.2-(cr?.4:0);o[4]=.88+f*.08;},1.5),
 cobble:genTex(512,(u,v,o)=>{const K=9,r=Math.floor(v*K),cu=u*K+(r&1)*.5,c=Math.floor(cu),bu=cu-c,bv=v*K-r,h=H2(c%K+r*13,r*7),dx=(bu-.5)*2,dy=(bv-.5)*2,d=Math.max(Math.abs(dx),Math.abs(dy))*.55+Math.hypot(dx,dy)*.45,n=fbm(u*12,v*12,12,3);
  const st=d<.86,dome=st?Math.sqrt(Math.max(0,1-d*d))*.7:0,s=st?(.72+h*.24+(n-.5)*.12):.5+n*.1;o[0]=(st?136:86)*s;o[1]=(st?129:81)*s;o[2]=(st?120:74)*s;o[3]=dome+n*.1;o[4]=st?.6+n*.2:.95;},2.6),
 asphalt:genTex(512,(u,v,o)=>{const n=fbm(u*8,v*8,8,5),a=vn(u*220,v*220,220),p=fbm(u*2,v*2,2,3),cr=Math.abs(fbm(u*6+5,v*6,6,4)-.5)<.004;
  const s=(.82+(n-.5)*.3+(a>.72?(a-.72)*1.2:0)-(p>.64?.1:0))*(cr?.62:1);o[0]=72*s;o[1]=72*s;o[2]=74*s;o[3]=a*.4+n*.2-(cr?.5:0);o[4]=.87-(p>.64?.22:0);},1.6),
 walk:genTex(512,(u,v,o)=>{const cu=u*4,cv=v*4,i=Math.floor(cu),j=Math.floor(cv),e=Math.min(cu-i,1-cu+i,cv-j,1-cv+j)*.6,jt=e<.006,h=H2(i,j),n=fbm(u*10,v*10,10,4),g=vn(u*160,v*160,160);
  const s=(.82+h*.1+(n-.5)*.14+(g-.5)*.08)*(jt?.55:1);o[0]=178*s;o[1]=174*s;o[2]=166*s;o[3]=jt?0:.3+n*.25+g*.06;o[4]=.86;},1.6),
 conc:genTex(512,(u,v,o)=>{const n=fbm(u*6,v*6,6,5),g=vn(u*150,v*150,150),ln=Math.abs((v*4)%1-.5)>.494,hole=vn(u*60,v*60,60)>.86;
  const s=(.86+(n-.5)*.2+(g-.5)*.06)*(ln?.9:1)*(hole?.72:1);o[0]=154*s;o[1]=153*s;o[2]=149*s;o[3]=n*.3+g*.1-(hole?.3:0)-(ln?.1:0);o[4]=.9;},1.4),
 wood:genTex(256,(u,v,o)=>{const pl=Math.floor(u*6),gu=u*6-pl,h=H2(pl,3),gr=fbm(u*6+h*9,v*40,6,4),ring=Math.sin((gr*8+u*30)*PI)*.5+.5,gap=gu<.03||gu>.97;
  const s=(.7+h*.25+ring*.12+(gr-.5)*.2)*(gap?.45:1);o[0]=120*s;o[1]=80*s;o[2]=52*s;o[3]=gap?0:.5+ring*.1;o[4]=.62+gr*.15;},1.5),
 louver:genTex(256,(u,v,o)=>{const sv=(v*11)%1,n=fbm(u*4,v*4,4,3),s=(.72+sv*.32+(n-.5)*.08);o[0]=o[1]=o[2]=240*s;o[3]=sv;o[4]=.62+n*.1;},2.4),
 curtain:genTex(256,(u,v,o)=>{const f=Math.sin(u*PI*2*7+fbm(u*3,v*3,3,2)*3)*.5+.5,n=fbm(u*20,v*20,20,3),s=.72+f*.28+(n-.5)*.05;o[0]=238*s;o[1]=228*s;o[2]=208*s;o[3]=f;o[4]=.92;},1.2),
 leaf:genTex(256,(u,v,o)=>{const a=vn(u*40,v*40,40),b=fbm(u*8,v*8,8,4),s=(.5+a*.5)*(.78+b*.32);o[0]=66*s;o[1]=90*s;o[2]=46*s;o[3]=a*.8+b*.3;o[4]=.8;},3),
 bark:genTex(256,(u,v,o)=>{const a=fbm(u*10,v*3,10,4),c=Math.abs(Math.sin(u*PI*16+a*6)),s=.55+a*.4-c*.15;o[0]=96*s;o[1]=86*s;o[2]=74*s;o[3]=a-c*.3;o[4]=.92;},2.5),
 subway:genTex(256,(u,v,o)=>{const R=8,r=Math.floor(v*R),cu=u*4+(r&1)*.5,bu=cu%1,bv=v*R-r,j=bu<.03||bu>.97||bv<.06||bv>.94,n=fbm(u*8,v*8,8,3),s=j?.7:.96+(n-.5)*.04;o[0]=244*s;o[1]=242*s;o[2]=236*s;o[3]=j?0:.6;o[4]=j?.9:.2;},1.5),
 checker:genTex(256,(u,v,o)=>{const i=Math.floor(u*4),j=Math.floor(v*4),bu=u*4-i,bv=v*4-j,jt=Math.min(bu,1-bu,bv,1-bv)<.02,k=(i+j)&1,n=fbm(u*6,v*6,6,4),s=(k?.95:.18)*(.92+n*.1)*(jt?.7:1);o[0]=230*s;o[1]=226*s;o[2]=218*s;o[3]=jt?0:.5;o[4]=k?.35:.42;},1.2),
 rust:genTex(256,(u,v,o)=>{const n=fbm(u*8,v*8,8,5),r=fbm(u*3+2,v*3,3,4),k=clamp((r-.45)*3,0,1);o[0]=lerp(58,126,k)*(.8+n*.3);o[1]=lerp(60,70,k)*(.8+n*.3);o[2]=lerp(62,44,k)*(.8+n*.3);o[3]=n*.6;o[4]=lerp(.5,.95,k);},1.5),
 fabric:genTex(128,(u,v,o)=>{const a=Math.sin(u*PI*2*20),b=Math.sin(v*PI*2*20),w=(Math.floor(u*20)+Math.floor(v*20))%2?a:b,n=fbm(u*4,v*4,4,3);o[0]=o[1]=o[2]=255*(.9+n*.1+w*.03);o[3]=w*.5+.5;o[4]=.9;},1.6)
};
/* tecidos dos toldos, grade de ferro (alpha), interiores iluminados, letreiros */
const stripes=(a,b)=>{const t=canvasTex(128,128,(g,w)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?b:a;g.fillRect(i*w/8,0,w/8,w);}const d=g.getImageData(0,0,w,w);for(let i=0;i<d.data.length;i+=4){const k=.9+Math.random()*.1;d.data[i]*=k;d.data[i+1]*=k;d.data[i+2]*=k;}g.putImageData(d,0,0);});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,1);return t;};
const railTex=canvasTex(128,128,(g,w)=>{g.clearRect(0,0,w,w);g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(i*w/4+12,0,6,w);g.lineWidth=5;g.strokeStyle='#fff';for(let i=0;i<4;i+=2){g.beginPath();g.arc(i*w/4+w/4+15,w*.5,11,0,7);g.stroke();}});railTex.wrapS=railTex.wrapT=THREE.RepeatWrapping;
const interiorTex=canvasTex(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fff1d6');gr.addColorStop(.25,'#d9a86a');gr.addColorStop(1,'#5a3c24');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let s=0;s<4;s++){const y=60+s*48;g.fillStyle='rgba(60,36,20,.85)';g.fillRect(0,y,w,6);for(let x=6;x<w;x+=10+Math.random()*16){const hh=10+Math.random()*26,c=['#c8553d','#e2b04a','#7a9a5a','#d8d0c0','#5b7da0','#9c6b4e'][(Math.random()*6)|0];g.fillStyle=c;g.globalAlpha=.75;g.fillRect(x,y-hh,6+Math.random()*8,hh);g.globalAlpha=1;}}
 for(let x=40;x<w;x+=120){const rg=g.createRadialGradient(x,8,0,x,8,60);rg.addColorStop(0,'rgba(255,250,230,.9)');rg.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=rg;g.fillRect(x-60,0,120,70);}});
interiorTex.wrapS=interiorTex.wrapT=THREE.RepeatWrapping;
const SIGNS=['BOULANGERIE AURORA','Café Vesper','Buchhandlung Stella','APOTHEKE','Fleurs · Blumen','TRAFIKA','CYCLES NOVÁK','Primeur Moreau','BOUCHERIE','Pension Lumière','GALERIE 17','Optik Berger','Bistro Kaltern','Antiquariat','Schuhmacher','Frisör Lena',
 'Rue des Tilleuls','Marktgasse','Rue Saint-Clair','Passage du Héron','Place Vesper','P  GARAGE VESPER','SORTIE · AUSFAHRT','Lumière 12','','','','','MENU','ROUTE BARRÉE','Weinstube','Papeterie'];
const SIGNSTYLE=[['#1f3d32','#e8d9a8','serif'],['#5c1e22','#f3e6d0','serif'],['#efe7d4','#1d1d1d','serif'],['#1e6b45','#ffffff','sans'],['#1f4f55','#f2f2ea','serif'],['#1f3f8a','#ffd84a','sans'],['#141414','#f2f2f2','sans'],['#6b1f1b','#f3e7c8','serif'],['#7a1d1a','#ffffff','sans'],['#1d2747','#d9b866','serif'],['#f4f4f0','#151515','sans'],['#2a2a2a','#e9e2cf','sans'],['#3b2a1e','#f0d9a0','serif'],['#4a3b2a','#efe2c4','serif'],['#2c3a2a','#e6e0c8','serif'],['#d9c8b4','#3a2a20','serif'],
 ['#21418f','#ffffff','sans'],['#21418f','#ffffff','sans'],['#21418f','#ffffff','sans'],['#21418f','#ffffff','sans'],['#21418f','#ffffff','sans'],['#1f4aa8','#ffffff','sans'],['#1d7a3e','#ffffff','sans'],['#20304f','#e8e8e8','sans']];
const atlasTex=canvasTex(2048,1024,(g)=>{for(let i=0;i<32;i++){const x=(i%4)*512,y=Math.floor(i/4)*128,st=SIGNSTYLE[i];g.save();g.translate(x,y);
 if(i>=24&&i<28){g.clearRect(0,0,512,128);const k=i-24;// placas de trânsito (4 quadrados por fatia)
  for(let q=0;q<4;q++){const cx=q*128+64,cy=64;g.save();if(k===0){if(q===0){g.fillStyle='#c4161c';g.beginPath();g.arc(cx,cy,58,0,7);g.fill();g.fillStyle='#fff';g.fillRect(cx-40,cy-11,80,22);}
    if(q===1){g.fillStyle='#1f4aa8';g.fillRect(cx-58,cy-58,116,116);g.fillStyle='#fff';g.font='bold 92px Arial';g.textAlign='center';g.fillText('P',cx,cy+33);}
    if(q===2){g.fillStyle='#1f4aa8';g.fillRect(cx-58,cy-30,116,60);g.fillStyle='#fff';g.beginPath();g.moveTo(cx-44,cy-8);g.lineTo(cx+20,cy-8);g.lineTo(cx+20,cy-20);g.lineTo(cx+46,cy);g.lineTo(cx+20,cy+20);g.lineTo(cx+20,cy+8);g.lineTo(cx-44,cy+8);g.fill();}
    if(q===3){g.fillStyle='#1f4aa8';g.beginPath();g.arc(cx,cy,58,0,7);g.fill();g.strokeStyle='#c4161c';g.lineWidth=12;g.beginPath();g.arc(cx,cy,52,0,7);g.stroke();g.beginPath();g.moveTo(cx-36,cy-36);g.lineTo(cx+36,cy+36);g.stroke();}}
   else{g.fillStyle='#f4f1e8';g.fillRect(q*128+4,4,120,120);g.fillStyle=['#c96','#7a9','#a7b','#9ab'][q];g.fillRect(q*128+14,14,60+q*8,70);g.fillStyle=['#345','#c63','#3a5','#e8b'][q];g.beginPath();g.arc(q*128+80,74,30,0,7);g.fill();}g.restore();}}
 else if(i===28){g.fillStyle='#1d211f';g.fillRect(0,0,512,128);g.fillStyle='#ecebe2';g.font='600 34px Georgia';g.fillText('Croissant 1,90 · Baguette 1,40',22,52);g.font='26px Georgia';g.fillText('Pain au chocolat 2,20 · Café 2,50',22,96);}
 else if(i===29){for(let k=0;k<8;k++){g.fillStyle=k%2?'#c4161c':'#f4f4f0';g.fillRect(k*64,0,64,128);}g.fillStyle='rgba(0,0,0,.75)';g.fillRect(70,30,372,68);g.fillStyle='#fff';g.font='bold 44px Arial';g.textAlign='center';g.fillText('ROUTE BARRÉE',256,80);}
 else if(st){g.fillStyle=st[0];g.fillRect(0,0,512,128);g.strokeStyle=st[1];g.globalAlpha=.6;g.lineWidth=4;g.strokeRect(10,10,492,108);g.globalAlpha=1;g.fillStyle=st[1];g.textAlign='center';
  const t=SIGNS[i];let fs=i>=16?54:t.length>16?50:64;g.font=(st[2]==='serif'?`600 ${fs}px Georgia,serif`:`700 ${fs}px Arial,sans-serif`);g.fillText(t,256,64+fs*.36);if(i===3){g.fillStyle='#fff';g.fillRect(30,44,40,40);g.fillStyle='#1e6b45';g.fillRect(44,48,12,32);g.fillRect(34,58,32,12);}}
 else{g.fillStyle=['#efe5cf','#2b2b2b'][i%2];g.fillRect(0,0,512,128);g.fillStyle=['#5c1e22','#d8c48a'][i%2];g.textAlign='center';g.font='600 58px Georgia';g.fillText(SIGNS[i]||'',256,84);}
 g.restore();}});
const slotUV=i=>{const c=i%4,r=Math.floor(i/4);return[c/4,1-(r+1)/8,(c+1)/4,1-r/8];};
const sqUV=(i,q)=>{const[a,b,c,d]=slotUV(i),w=(c-a)/4;return[a+q*w,b,a+(q+1)*w,d];};

/* ---------- materiais ---------- */
const ST=o=>new THREE.MeshStandardMaterial(o);
const MT=(t,c,r,ex)=>ST(Object.assign({map:t.map,normalMap:t.normalMap,roughnessMap:t.roughnessMap,color:C(c),roughness:r==null?1:r,envMapIntensity:.55},ex||{}));
const noCast=m=>{m.userData.noCast=true;return m;};
const MAT={
 stone:MT(TX.stone,'#ffffff'),stoneD:MT(TX.stone,'#b3aa9c'),
 pl:['#f1e7d4','#e7dfd3','#ecd9b9','#ead5c9','#dedcd4','#e9dfc4','#e3d7c2'].map(c=>MT(TX.plaster,c)),
 trim:MT(TX.plaster,'#f6f2ea',.85),
 asph:MT(TX.asphalt,'#ffffff'),walk:MT(TX.walk,'#ffffff'),cob:MT(TX.cobble,'#ffffff'),curb:MT(TX.stone,'#a19d97'),conc:MT(TX.conc,'#ffffff'),concD:MT(TX.conc,'#8f8f8a'),
 wood:MT(TX.wood,'#ffffff',.7),woodG:MT(TX.wood,'#5d7262',.7),woodL:MT(TX.wood,'#d8b48a',.7),
 zinc:ST({color:C('#7d8285'),metalness:.55,roughness:.52,envMapIntensity:.55}),tiles:ST({color:C('#5d352a'),roughness:.8,envMapIntensity:.55}),
 frame:['#ecebe4','#2e4639','#4a3326','#56606a'].map(c=>ST({color:C(c),roughness:.5,envMapIntensity:.6})),
 shut:['#3f5b49','#8e9597','#6b4b33','#4d6273'].map(c=>MT(TX.louver,c,.7)),
 iron:ST({color:C('#1d2023'),metalness:.6,roughness:.45,envMapIntensity:.8}),
 ironG:ST({color:C('#22362c'),metalness:.5,roughness:.45,envMapIntensity:.8}),
 rust:MT(TX.rust,'#ffffff',1,{metalness:.3}),
 brass:ST({color:C('#b8954f'),metalness:.9,roughness:.3,envMapIntensity:1.2}),
 paint:ST({color:C('#d8d6cf'),roughness:.6}),
 glass:noCast(ST({color:C('#1b2631'),metalness:.9,roughness:.06,envMapIntensity:1.6})),
 glassT:noCast(ST({color:C('#7d93a1'),metalness:.5,roughness:.05,transparent:true,opacity:.2,envMapIntensity:1.8,depthWrite:false})),
 litShop:noCast(ST({color:C('#20262c'),metalness:.6,roughness:.1,emissive:C('#ffffff'),emissiveMap:interiorTex,emissiveIntensity:.8,envMapIntensity:1.1})),
 litWin:noCast(ST({color:C('#2a2a2a'),roughness:.45,emissive:C('#ffd09a'),emissiveMap:TX.curtain.map,emissiveIntensity:.8})),
 curtain:noCast(MT(TX.curtain,'#d6ccbb',.95)),
 blind:noCast(MT(TX.louver,'#d9d2c3',.8)),
 awn:[['#2c4a3a','#e9e1cc'],['#6e1f24','#efe4d0'],['#23324d','#e7e2d4'],['#7a5a2a','#efe6cc']].map(([a,b])=>ST({map:stripes(a,b),roughness:.9,side:THREE.DoubleSide,normalMap:TX.fabric.normalMap})),
 sign:ST({map:atlasTex,roughness:.6,alphaTest:.5,side:THREE.DoubleSide}),
 rail:ST({color:C('#1d2023'),map:railTex,alphaTest:.5,side:THREE.DoubleSide,metalness:.5,roughness:.5}),
 white:noCast(ST({color:C('#e6e4dc'),roughness:.75})),yellow:noCast(ST({color:C('#d8a92a'),roughness:.7})),
 leaf:MT(TX.leaf,'#ffffff',.85),bark:MT(TX.bark,'#ffffff'),hedge:MT(TX.leaf,'#7e9a6a',.9),
 soil:ST({color:C('#3a3128'),roughness:1}),
 subway:MT(TX.subway,'#ffffff',.6,{envMapIntensity:.35}),checker:MT(TX.checker,'#ffffff',.6,{envMapIntensity:.35}),lobby:MT(TX.checker,'#a49d92',.6,{envMapIntensity:.35}),
 inwall:MT(TX.plaster,'#efe8dc',1,{envMapIntensity:.25}),inwall2:MT(TX.plaster,'#d9e0dc',1,{envMapIntensity:.25}),parquet:MT(TX.wood,'#e0bc90',.55,{envMapIntensity:.3}),
 sofa:MT(TX.fabric,'#5a6b78',.95),rug:MT(TX.fabric,'#8a4a3a',.95),cushion:MT(TX.fabric,'#c8a86a',.95),
 lampE:noCast(ST({color:C('#000000'),emissive:C('#ffd8a0'),emissiveIntensity:2.2})),tubeE:noCast(ST({color:C('#000000'),emissive:C('#eef3ff'),emissiveIntensity:2.4})),
 water:noCast(ST({color:C('#2c4652'),metalness:.2,roughness:.05,envMapIntensity:1.6,transparent:true,opacity:.86})),
 rubber:ST({color:C('#18191a'),roughness:.9}),chrome:ST({color:C('#c9ccd0'),metalness:1,roughness:.18,envMapIntensity:1.4}),
 plastic:ST({color:C('#2a2b2d'),roughness:.6}),carGlass:noCast(ST({color:C('#11161b'),metalness:.9,roughness:.05,envMapIntensity:1.5})),
 head:noCast(ST({color:C('#e8e8e0'),emissive:C('#fff6e0'),emissiveIntensity:.25,roughness:.2})),tail:noCast(ST({color:C('#5a0f0f'),emissive:C('#ff2a1a'),emissiveIntensity:.25,roughness:.3})),
 acM:ST({color:C('#c9c9c4'),roughness:.55,metalness:.2}),dark:ST({color:C('#121314'),roughness:.85}),
 bread:ST({color:C('#c48a4a'),roughness:.75}),bread2:ST({color:C('#a8692f'),roughness:.75}),cream:ST({color:C('#efe3cc'),roughness:.6}),
 fruit:['#c43a2a','#e2a43a','#7aa34a','#e6d35a','#8a3a6a'].map(c=>ST({color:C(c),roughness:.55})),
 poster:null,binG:ST({color:C('#3f4a44'),roughness:.6,metalness:.3}),post:ST({color:C('#e8b923'),roughness:.5}),red:ST({color:C('#9a2a22'),roughness:.6})
};
MAT.litShops=[MAT.litShop,(()=>{const m=MAT.litShop.clone();m.emissive=C('#d6e4ff');m.emissiveIntensity=.65;return m;})(),(()=>{const m=MAT.litShop.clone();m.emissive=C('#ffe0b8');m.emissiveIntensity=.95;return m;})()];
MAT.car=['#2b3a4a','#7d1f1f','#c9c9c4','#1f1f22','#e8e6df','#4f5d4a','#8a8f94','#3d5f7a'].map(c=>ST({color:C(c),metalness:.55,roughness:.32,envMapIntensity:1.2}));
MAT.poster=ST({roughness:.8,map:canvasTex(1024,256,(g,w,h)=>{const P=[['#c4472d','JAZZ AM PLATZ','Sa 20h'],['#22385c','KAMMERMUSIK','St. Clair'],['#e2c25a','MARCHÉ AUX PUCES','Dim 9h'],['#3e6a4a','KINO VESPER','Retro'],['#8a2e4a','TANZABEND','Fr 21h']];
 for(let i=0;i<8;i++){const p=P[i%5];g.fillStyle=p[0];g.fillRect(i*128,0,126,h);g.fillStyle='rgba(255,255,255,.92)';g.font='bold 18px Arial';g.save();g.translate(i*128+64,70);g.textAlign='center';g.fillText(p[1].slice(0,13),0,0);g.font='14px Arial';g.fillText(p[2],0,26);g.restore();g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(i*128+64,170,34,0,7);g.fill();}})});

for(const k in MAT){const v=MAT[k];if(Array.isArray(v))v.forEach((m,i)=>{if(m)m.name=k+i;});else if(v)v.name=k;}
for(const k in TX)for(const q of['map','normalMap','roughnessMap'])if(TX[k][q])TX[k][q].name=k+'.'+q[0];
/* ---------- lotes de geometria (tudo estático é fundido por material) ---------- */
const BAT=new Map();let DET=0;
function bat(m){const k=DET?m.uuid+'#d':m.uuid;let b=BAT.get(k);if(!b){b={m,det:!!DET,p:[],n:[],u:[],i:[],c:0};BAT.set(k,b);}return b;}
const det=f=>{const o=DET;DET=1;try{f();}finally{DET=o;}};
// caixa com UV no espaço do mundo (texturas contínuas). faces: 1 +x, 2 -x, 4 +y, 8 -y, 16 +z, 32 -z
function bx(m,x0,y0,z0,x1,y1,z1,t,f){if(x1<x0){const q=x0;x0=x1;x1=q;}if(y1<y0){const q=y0;y0=y1;y1=q;}if(z1<z0){const q=z0;z0=z1;z1=q;}t=t||1;f=f==null?63:f;const b=bat(m);
 const F=(n,vs,uf)=>{const s=b.c;for(const v of vs){b.p.push(v[0],v[1],v[2]);b.n.push(n[0],n[1],n[2]);const uv=uf(v);b.u.push(uv[0]/t,uv[1]/t);}b.i.push(s,s+1,s+2,s,s+2,s+3);b.c+=4;};
 if(f&1)F([1,0,0],[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],v=>[-v[2],v[1]]);
 if(f&2)F([-1,0,0],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],v=>[v[2],v[1]]);
 if(f&4)F([0,1,0],[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],v=>[v[0],-v[2]]);
 if(f&8)F([0,-1,0],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],v=>[v[0],v[2]]);
 if(f&16)F([0,0,1],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],v=>[v[0],v[1]]);
 if(f&32)F([0,0,-1],[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],v=>[-v[0],v[1]]);}
const _v=new THREE.Vector3(),_nm=new THREE.Matrix3();
function geo(m,g,M){const b=bat(m),P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,s=b.c;_nm.getNormalMatrix(M);
 for(let i=0;i<P.count;i++){_v.fromBufferAttribute(P,i).applyMatrix4(M);b.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(N,i).applyMatrix3(_nm).normalize();b.n.push(_v.x,_v.y,_v.z);if(U)b.u.push(U.getX(i),U.getY(i));else b.u.push(0,0);}
 if(g.index){const I=g.index.array;for(let i=0;i<I.length;i++)b.i.push(s+I[i]);}else for(let i=0;i<P.count;i++)b.i.push(s+i);b.c+=P.count;}
const _q=new THREE.Quaternion(),_e=new THREE.Euler(),_s=new THREE.Vector3();
const AT=(x,y,z,ry,sx,sy,sz)=>new THREE.Matrix4().compose(V3(x,y,z),_q.setFromEuler(_e.set(0,ry||0,0)),_s.set(sx||1,sy==null?(sx||1):sy,sz==null?(sx||1):sz));
const UBOX=new THREE.BoxGeometry(1,1,1),CYL={};
const cylG=(seg,r0,r1)=>{const k=seg+':'+(r1==null?1:(r1/r0).toFixed(3));return CYL[k]||(CYL[k]=new THREE.CylinderGeometry(r1==null?1:r1/r0,1,1,seg));};
// caixa/cilindro em coordenadas locais de um objeto (matriz do objeto M)
const tb=(m,M,x,y,z,w,h,d,ry,rx,rz)=>geo(m,UBOX,M.clone().multiply(new THREE.Matrix4().compose(V3(x,y,z),_q.setFromEuler(_e.set(rx||0,ry||0,rz||0)),_s.set(w,h,d))));
const tc=(m,M,x,y,z,r,h,seg,r1,rx,rz)=>geo(m,cylG(seg||12,r,r1),M.clone().multiply(new THREE.Matrix4().compose(V3(x,y,z),_q.setFromEuler(_e.set(rx||0,0,rz||0)),_s.set(r,h,r))));

/* ---------- colisão: caixas alinhadas + rampas, com grade espacial ---------- */
const COL=[],RAMPS=[];
function col(x0,y0,z0,x1,y1,z1){const c={a:[Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1)],b:[Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1)]};COL.push(c);return c;}
function sol(m,x0,y0,z0,x1,y1,z1,t,f){bx(m,x0,y0,z0,x1,y1,z1,t,f);return col(x0,y0,z0,x1,y1,z1);}
const flo=(m,x0,z0,x1,z1,top,th,t)=>sol(m,x0,top-(th||.4),z0,x1,top,z1,t||2.4,55);
const GS=4,G0=-110,GN=56;let GRID=null,STAMP=null,SQ=1;
function buildGrid(){GRID=Array.from({length:GN*GN},()=>[]);STAMP=new Uint32Array(COL.length);COL.forEach((c,ci)=>{const i0=clamp(Math.floor((c.a[0]-G0)/GS),0,GN-1),i1=clamp(Math.floor((c.b[0]-G0)/GS),0,GN-1),j0=clamp(Math.floor((c.a[2]-G0)/GS),0,GN-1),j1=clamp(Math.floor((c.b[2]-G0)/GS),0,GN-1);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)GRID[i*GN+j].push(ci);});}
function near(x,z,r){SQ++;const out=[],i0=clamp(Math.floor((x-r-G0)/GS),0,GN-1),i1=clamp(Math.floor((x+r-G0)/GS),0,GN-1),j0=clamp(Math.floor((z-r-G0)/GS),0,GN-1),j1=clamp(Math.floor((z+r-G0)/GS),0,GN-1);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)for(const ci of GRID[i*GN+j])if(STAMP[ci]!==SQ){STAMP[ci]=SQ;out.push(COL[ci]);}return out;}
function rampH(r,x,z){const t=r.ax==='z'?(z-r.z0)/(r.z1-r.z0):(x-r.x0)/(r.x1-r.x0);return r.y0+(r.y1-r.y0)*clamp(t,0,1);}
function groundAt(x,z,y,step){step=step==null?.45:step;let g=-1e3;for(const c of near(x,z,.3)){const m=.14;if(x>=c.a[0]-m&&x<=c.b[0]+m&&z>=c.a[2]-m&&z<=c.b[2]+m&&c.b[1]<=y+step&&c.b[1]>g)g=c.b[1];}
 for(const r of RAMPS)if(x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1){const h=rampH(r,x,z);if(h<=y+step&&h>g)g=h;}return g;}
function collide(p,r,h,step){for(let it=0;it<3;it++){let moved=false;for(const c of near(p.x,p.z,r+.2)){if(c.b[1]<=p.y+step||c.a[1]>=p.y+h)continue;const cx=clamp(p.x,c.a[0],c.b[0]),cz=clamp(p.z,c.a[2],c.b[2]),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;
  if(d2>=r*r)continue;moved=true;if(d2>1e-10){const d=Math.sqrt(d2),k=(r-d)/d;p.x+=dx*k;p.z+=dz*k;}else{const l=p.x-c.a[0],rg=c.b[0]-p.x,f=p.z-c.a[2],bk=c.b[2]-p.z,mn=Math.min(l,rg,f,bk);if(mn===l)p.x=c.a[0]-r;else if(mn===rg)p.x=c.b[0]+r;else if(mn===f)p.z=c.a[2]-r;else p.z=c.b[2]+r;}}if(!moved)break;}}
function headAt(x,z,y,r){let c0=1e3;for(const c of near(x,z,r+.2)){if(c.a[1]<y+.9)continue;if(x>c.a[0]-r*.7&&x<c.b[0]+r*.7&&z>c.a[2]-r*.7&&z<c.b[2]+r*.7&&c.a[1]<c0)c0=c.a[1];}return c0;}

const RAYN=[0,1,0];
function rbx(o,d,mn,mx,maxT,out){let t0=0,t1=maxT,ax=-1,sg=1;for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-9){if(o[i]<mn[i]||o[i]>mx[i])return Infinity;continue;}const inv=1/d[i];let a=(mn[i]-o[i])*inv,b=(mx[i]-o[i])*inv;if(a>b){const q=a;a=b;b=q;}if(a>t0){t0=a;ax=i;sg=d[i]>0?-1:1;}if(b<t1)t1=b;if(t1<t0)return Infinity;}out[0]=ax;out[1]=sg;return t0;}
const RBO=[0,0];
function ray(o,d,maxT){let best=maxT;RAYN[0]=0;RAYN[1]=1;RAYN[2]=0;SQ++;const sq=SQ;
 let i=Math.floor((o[0]-G0)/GS),j=Math.floor((o[2]-G0)/GS);const ax=Math.abs(d[0]),az=Math.abs(d[2]),sx=d[0]>0?1:-1,sz=d[2]>0?1:-1;
 const tdx=ax>1e-9?GS/ax:1e9,tdz=az>1e-9?GS/az:1e9;let tmx=ax>1e-9?(sx>0?(i+1)*GS+G0-o[0]:o[0]-(i*GS+G0))/ax:1e9,tmz=az>1e-9?(sz>0?(j+1)*GS+G0-o[2]:o[2]-(j*GS+G0))/az:1e9;
 for(let n=0;n<160;n++){if(i<0||i>=GN||j<0||j>=GN)break;
  for(const ci of GRID[i*GN+j]){if(STAMP[ci]===sq)continue;STAMP[ci]=sq;const c=COL[ci],t=rbx(o,d,c.a,c.b,best,RBO);if(t<best){best=t;RAYN[0]=RAYN[1]=RAYN[2]=0;if(RBO[0]>=0)RAYN[RBO[0]]=RBO[1];else RAYN[1]=1;}}
  const tn=Math.min(tmx,tmz);if(tn>best)break;if(tmx<tmz){i+=sx;tmx+=tdx;}else{j+=sz;tmz+=tdz;}}
 return best;}
