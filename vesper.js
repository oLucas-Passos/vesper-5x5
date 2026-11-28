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


/* ---------- gerador de prédios: fachada com profundidade real ----------
   A fachada é uma "pele" de 22 cm sobre o plano do prédio: pilares e peitoris formam vãos de verdade,
   onde ficam caixilho, vidro, cortinas, persianas e sacadas. Coordenadas da fachada: u (esq->dir visto de fora), v (altura), d (para fora). */
function FD(o,f){const W=f==='n'||f==='s'?o.x1-o.x0:o.z1-o.z0;
 const map=f==='s'?(u,d)=>[o.x0+u,o.z1+d]:f==='n'?(u,d)=>[o.x1-u,o.z0-d]:f==='e'?(u,d)=>[o.x1+d,o.z1-u]:(u,d)=>[o.x0-d,o.z0+u];
 return{W,map,f,ry:f==='s'?0:f==='n'?PI:f==='e'?PI/2:-PI/2};}
function fb(fd,m,u0,u1,v0,v1,d0,d1,t,fc){const[a,b]=fd.map(u0,d0),[c,e]=fd.map(u1,d1);bx(m,a,v0,b,c,v1,e,t,fc);}
function fcol(fd,u0,u1,v0,v1,d0,d1){const[a,b]=fd.map(u0,d0),[c,e]=fd.map(u1,d1);return col(a,v0,b,c,v1,e);}
function fm(fd,u,v,d,rx){const[x,z]=fd.map(u,d),M=new THREE.Matrix4().makeRotationY(fd.ry);if(rx)M.multiply(new THREE.Matrix4().makeRotationX(rx));M.setPosition(x,v,z);return M;}
function signPlane(fd,uc,vc,w,h,d,slot,q){const g=new THREE.PlaneGeometry(w,h),r=q==null?slotUV(slot):sqUV(slot,q),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,r[0]+(r[2]-r[0])*uv.getX(i),r[1]+(r[3]-r[1])*uv.getY(i));geo(MAT.sign,g,fm(fd,uc,vc,d));}
function windowAt(fd,uc,v0,ww,wh,o,op){const fr=o.frameM,u0=uc-ww/2,u1=uc+ww/2,v1=v0+wh,ft=.07;
 if(!op.open){det(()=>{fb(fd,fr,u0,u1,v0,v0+ft,.02,.11);fb(fd,fr,u0,u1,v1-ft,v1,.02,.11);fb(fd,fr,u0,u0+ft,v0,v1,.02,.11);fb(fd,fr,u1-ft,u1,v0,v1,.02,.11);
  fb(fd,fr,uc-.03,uc+.03,v0,v1,.03,.1);const tv=v0+wh*.74;fb(fd,fr,u0,u1,tv-.03,tv+.03,.03,.1);});
  const gm=op.gm||(op.lit?MAT.litWin:MAT.glass);fb(fd,gm,u0+ft,u1-ft,v0+ft,v1-ft,.05,.06,1,op.gm===MAT.glassT?48:63);
  det(()=>{if(!op.lit&&op.cur&&op.gm!==MAT.glassT&&!op.far){fb(fd,MAT.curtain,u0+ft,u0+ft+ww*.22,v0+ft,v1-ft,.03,.04);fb(fd,MAT.curtain,u1-ft-ww*.22,u1-ft,v0+ft,v1-ft,.03,.04);}
  if(op.blind)fb(fd,MAT.blind,u0+ft,u1-ft,v1-ft-(wh-2*ft)*op.blind,v1-ft,.068,.078);});}
 else{fb(fd,fr,u0,u1,v1-ft,v1,.02,.11);fb(fd,fr,u0,u0+ft,v0,v1,.02,.11);fb(fd,fr,u1-ft,u1,v0,v1,.02,.11);// porta-janela aberta: folhas encostadas no vão
  fb(fd,fr,u0+ft,u0+ft+.05,v0,v1-ft,.02,ww*.48);fb(fd,MAT.glassT,u0+ft+.01,u0+ft+.04,v0+.1,v1-.15,.05,ww*.45,1,3);fb(fd,fr,u1-ft-.05,u1-ft,v0,v1-ft,.02,ww*.48);fb(fd,MAT.glassT,u1-ft-.04,u1-ft-.01,v0+.1,v1-.15,.05,ww*.45,1,3);}
 det(()=>{if(!op.french)fb(fd,MAT.trim,u0-.08,u1+.08,v0-.07,v0,0,.3);
 if(op.ped){fb(fd,MAT.trim,u0-.14,u1+.14,v1+.04,v1+.2,0,.3);fb(fd,MAT.trim,u0-.2,u1+.2,v1+.2,v1+.28,0,.36);}
 else{fb(fd,MAT.trim,u0-.06,u1+.06,v1,v1+.14,0,.25);if(op.key&&!op.far)fb(fd,MAT.trim,uc-.09,uc+.09,v1-.04,v1+.22,0,.28);}
 if(o.surround){fb(fd,MAT.trim,u0-.12,u0,v0,v1,0,.26);fb(fd,MAT.trim,u1,u1+.12,v0,v1,0,.26);}});}
function railing(fd,u0,u1,v,d0,d1){fb(fd,MAT.rail,u0,u1,v,v+.9,d0,d1,.48,1|2|16|32);fb(fd,MAT.iron,u0-.02,u1+.02,v+.88,v+.95,d0-.02,d1+.02);fb(fd,MAT.iron,u0,u1,v+.04,v+.08,d0,d1);}
function balcony(fd,u0,u1,v0,o,solid){const D=.95,d0=.22,d1=.22+D;fb(fd,MAT.trim,u0,u1,v0-.04,v0+.13,d0,d1);for(const u of[u0+.18,u1-.18])fb(fd,MAT.trim,u-.07,u+.07,v0-.36,v0-.04,d0,d0+D*.72);
 railing(fd,u0+.04,u1-.04,v0+.13,d1-.05,d1-.02);railing(fd,u0+.02,u0+.05,v0+.13,d0,d1-.04);railing(fd,u1-.05,u1-.02,v0+.13,d0,d1-.04);
 if(solid){fcol(fd,u0,u1,v0-.04,v0+.13,0,d1);fcol(fd,u0,u1,v0+.13,v0+1.08,d1-.08,d1);fcol(fd,u0,u0+.08,v0+.13,v0+1.08,0,d1);fcol(fd,u1-.08,u1,v0+.13,v0+1.08,0,d1);}}
function shutters(fd,uc,ww,v0,wh,o){const sw=ww/2+.02;for(const s of[-1,1]){const a=s<0?uc-ww/2-sw-.03:uc+ww/2+.03;fb(fd,o.shutM,a,a+sw,v0,v0+wh,.22,.26,.5);}}
function acUnit(fd,u,v){fb(fd,MAT.acM,u-.39,u+.39,v,v+.56,.22,.52);fb(fd,MAT.dark,u-.22,u+.18,v+.08,v+.48,.52,.525);fb(fd,MAT.iron,u-.3,u-.26,v-.12,v,.22,.5);fb(fd,MAT.iron,u+.26,u+.3,v-.12,v,.22,.5);}
function awning(fd,uc,w,vt,m){const a=Math.atan2(.85,1.45),g=new THREE.BoxGeometry(w,.035,1.68);geo(m,g,fm(fd,uc,vt-.425,.3+.725,a));geo(m,new THREE.BoxGeometry(w,.27,.025),fm(fd,uc,vt-.85-.12,1.75));
 for(const s of[-1,1]){const g2=new THREE.CylinderGeometry(.012,.012,1.62,6);geo(MAT.iron,g2,fm(fd,uc+s*(w/2-.1),vt-.6,1.0,PI/2+a*.3));}}
const DOORS=[];
function doorRes(fd,uc,o,open){{const p=fd.map(uc,.3),q=fd.map(uc,1.3);DOORS.push([p[0],p[1],q[0]-p[0],q[1]-p[1]]);}const dw=1.4,dh=2.7;fb(fd,MAT.trim,uc-dw/2-.26,uc-dw/2,0,dh+.3,0,.36);fb(fd,MAT.trim,uc+dw/2,uc+dw/2+.26,0,dh+.3,0,.36);fb(fd,MAT.trim,uc-dw/2-.32,uc+dw/2+.32,dh+.05,dh+.42,0,.42);
 fb(fd,MAT.glass,uc-dw/2,uc+dw/2,dh-.5,dh,.04,.05);fb(fd,o.frameM,uc-dw/2,uc+dw/2,dh-.56,dh-.48,.03,.11);
 if(!open){for(const s of[-1,1]){const a=s<0?uc-dw/2:uc;fb(fd,o.doorM,a,a+dw/2,0,dh-.56,.04,.1,1.2);for(const vv of[.3,1.15])fb(fd,o.doorM,a+.1,a+dw/2-.1,vv,vv+.68,.1,.13,1.2);}fb(fd,MAT.brass,uc-.1,uc-.04,1.0,1.08,.1,.16);fb(fd,MAT.brass,uc+.04,uc+.1,1.0,1.08,.1,.16);}
 else for(const s of[-1,1]){const a=s<0?uc-dw/2:uc+dw/2-.07;fb(fd,o.doorM,a,a+.07,0,dh-.56,.04-.62*0,-.62,1.2);}
 fb(fd,MAT.stone,uc-dw/2-.32,uc+dw/2+.32,-.05,.13,0,.48,2.4);}
const FACESEG=[];
function groundFloor(o,fd,sp){const W=fd.W,gh=o.gh,t=sp.gf||'res';FACESEG.push({a:fd.map(0,0),b:fd.map(W,0),shop:t==='shop'});
 if(t==='shop'){const ns=sp.shops||Math.max(1,Math.round(W/7)),sw=W/ns;
  for(let i=0;i<=ns;i++){const u=i*sw;fb(fd,MAT.stone,Math.max(0,u-.38),Math.min(W,u+.38),0,gh-.06,0,.32,2.4);}
  for(let i=0;i<ns;i++){const u0=i*sw+.38,u1=(i+1)*sw-.38,sl=sp.signs?sp.signs[i]:null,open=sp.open&&i===0,gm=open?MAT.glassT:MAT.litShops[(o.id+i)%3];
   fb(fd,o.shopM||MAT.frame[1],u0,u1,gh-1.08,gh-.06,0,.26);if(sl!=null&&sl>=0)signPlane(fd,(u0+u1)/2,gh-.57,Math.min(u1-u0-.3,5.2),.68,.265,sl);
   const dw=1.3,du=sp.door!=null?sp.door:u1-dw-.25,d0=Math.max(u0,du),d1=Math.min(u1,du+dw),fr=o.shopM||MAT.frame[1];
   const pane=(a,b)=>{if(b-a<.3)return;fb(fd,fr,a,b,0,.48,0,.2);fb(fd,fr,a,b,gh-1.18,gh-1.08,0,.2);fb(fd,fr,a,a+.08,.48,gh-1.18,0,.2);fb(fd,fr,b-.08,b,.48,gh-1.18,0,.2);fb(fd,gm,a+.08,b-.08,.48,gh-1.18,.06,.07,1,open?48:63);
    if(sp.bakery){fb(fd,MAT.woodL,a+.1,b-.1,.48,.54,-.7,.05);fb(fd,MAT.woodL,a+.1,b-.1,1.3,1.35,-.7,-.2);}if(sp.bakery)for(let k=0;k<3;k++)for(let x=a+.3;x<b-.3;x+=.38)tb(k%2?MAT.bread:MAT.bread2,fm(fd,x,.62,-.35),0,0,0,.28,.12,.16);};
   pane(u0,d0-.04);pane(d1+.04,u1);fb(fd,fr,d0-.04,d0+.04,0,gh-1.08,0,.2);fb(fd,fr,d1-.04,d1+.04,0,gh-1.08,0,.2);fb(fd,fr,d0,d1,2.42,gh-1.08,0,.2);
   if(!open){fb(fd,gm,d0+.04,d1-.04,0,2.42,.07,.08);fb(fd,fr,d0+.04,d1-.04,1.0,1.06,.08,.12);}
   else{fb(fd,MAT.frame[1],d0+.04,d0+.1,0,2.4,.08,-.85);fb(fd,MAT.glassT,d0+.05,d0+.09,.1,2.3,.08,-.8,1,3);}
   fb(fd,MAT.stone,d0,d1,-.05,.13,0,.42,2.4);
   if(sp.awn!=null)awning(fd,(u0+u1)/2,u1-u0-.1,gh-1.12,MAT.awn[sp.awn]);}}
 else if(t==='garage'){const p0=sp.p0||5,p1=sp.p1||9.5,ph=3.4;
  fb(fd,MAT.stone,0,.4,0,gh-.06,0,.32,2.4);fb(fd,MAT.stone,p0-.4,p0,0,gh-.06,0,.32,2.4);fb(fd,MAT.stone,p1,W,0,gh-.06,0,.32,2.4);fb(fd,MAT.concD,p0,p1,ph,gh-.06,0,.32,3);
  fb(fd,MAT.frame[1],.4,p0-.4,gh-1.08,gh-.06,0,.26);signPlane(fd,p0/2,gh-.57,p0-1.1,.6,.265,5);fb(fd,MAT.frame[1],.4,p0-.4,0,.48,0,.2);fb(fd,MAT.litShop,.48,p0-.48,.48,gh-1.18,.06,.07);fb(fd,MAT.litShop,.4,p0-.4,.48,gh-1.18,.05,.06);awning(fd,p0/2,p0-.9,gh-1.12,MAT.awn[3]);
  fb(fd,MAT.zinc,p0,p1,ph-.42,ph,.04,.14,1);for(let i=0;i<5;i++)fb(fd,MAT.dark,p0,p1,ph-.4+i*.08,ph-.37+i*.08,.14,.145);
  for(const u of[p0,p1-.12])for(let k=0;k<7;k++)fb(fd,k%2?MAT.dark:MAT.yellow,u,u+.12,k*.45,Math.min(ph,k*.45+.45),.2,.33);
  signPlane(fd,(p0+p1)/2,ph+.42,2.6,.62,.33,21);}
 else{// térreo residencial: base de pedra rusticada com porta e janelas gradeadas
  const n=Math.max(1,Math.round(W/3.1)),bay=W/n,db=sp.door!=null?Math.min(n-1,Math.floor(sp.door/bay)):(n>2?1:0),dc=sp.door!=null?sp.door:(db+.5)*bay,ww=Math.min(1.2,bay*.42);
  const sk=(a,b,v0,v1)=>{if(b-a>.01&&v1-v0>.01)fb(fd,o.baseM||MAT.stone,a,b,v0,v1,0,.25,2.4);};
  const dw=1.4,dh=2.7,v0w=1.15,whw=1.75;
  for(let i=0;i<n;i++){const a=i*bay,b=(i+1)*bay,uc=(a+b)/2;
   if(i===db){sk(a,dc-dw/2,0,gh-.06);sk(dc+dw/2,b,0,gh-.06);sk(dc-dw/2,dc+dw/2,dh+.42,gh-.06);continue;}
   sk(a,uc-ww/2,0,gh-.06);sk(uc+ww/2,b,0,gh-.06);sk(uc-ww/2,uc+ww/2,0,v0w);sk(uc-ww/2,uc+ww/2,v0w+whw,gh-.06);
   windowAt(fd,uc,v0w,ww,whw,o,{lit:!sp.gm0&&H2(o.id+i,9)<o.lit,cur:true,gm:sp.gm0});for(let x=uc-ww/2+.12;x<uc+ww/2-.05;x+=.14)fb(fd,MAT.iron,x,x+.025,v0w+.05,v0w+whw-.05,.2,.23);}
  doorRes(fd,dc,o,sp.openDoor);
  if(sp.num!=null)signPlane(fd,dc+dw/2+.55,2.1,.42,.12,.28,23);}}
function facade(o,f,sp){const fd=FD(o,f),W=fd.W,H=o.H,gh=o.gh,fh=o.fh,wm=o.wallM,sk=.22;
 groundFloor(o,fd,sp);if(sp.street!=null)signPlane(fd,sp.streetU!=null?sp.streetU:.9,gh+.6,.95,.24,.25,sp.street);
 const n=Math.max(1,Math.round(W/(sp.bay||3.1))),bay=W/n,ww=Math.min(1.35,bay*.46);
 for(let k=1;k<o.fl;k++){const v0=gh+(k-1)*fh,top=k===o.fl-1,full=sp.balFloor===k;
  fb(fd,MAT.trim,0,W,v0-.06,v0+.16,0,.34);
  for(let b=0;b<n;b++){const uc=(b+.5)*bay,u0=uc-ww/2,u1=uc+ww/2,ob=sp.openBal&&sp.openBal.k===k&&sp.openBal.b===b;
   const fr=full||ob||(sp.bal&&!top&&H2(o.id*7+b,k)<sp.bal),wh=k===1?2.25:top?1.75:2.0,sill=v0+(k===1?.6:.85),wv0=fr?v0+.16:sill,wv1=fr?v0+.16+2.45:sill+wh;
   fb(fd,wm,b*bay,u0,v0+.16,v0+fh-.06,0,sk,3);fb(fd,wm,u1,(b+1)*bay,v0+.16,v0+fh-.06,0,sk,3);if(wv0>v0+.17)fb(fd,wm,u0,u1,v0+.16,wv0,0,sk,3);fb(fd,wm,u0,u1,wv1,v0+fh-.06,0,sk,3);
   const gm=o.glassF&&o.glassF[k]?o.glassF[k]:null;
   windowAt(fd,uc,wv0,ww,wv1-wv0,o,{lit:!gm&&H2(o.id*13+b,k*3)<o.lit,cur:H2(b,o.id+k)<.6,blind:!gm&&H2(o.id+b*5,k)<.25?rr(.2,.6):0,french:fr,open:ob,gm,ped:k===1&&o.ped,key:o.key,far:k>=2});
   if(fr&&!full)balcony(fd,u0-.35,u1+.35,v0,o,ob);else if(!fr&&o.shut)shutters(fd,uc,ww,wv0,wv1-wv0,o);
   if(!fr&&H2(o.id*3+b,k*7)<o.ac)acUnit(fd,uc+ww/2+.62,sill-.15);}
  if(full)balcony(fd,.3,W-.3,v0,o);}
 fb(fd,MAT.trim,0,W,H-.3,H-.06,0,.3);fb(fd,MAT.trim,-.1,W+.1,H-.06,H+.32,0,.58);
 det(()=>{for(const u of sp.pipes||[.22,W-.22]){const[x,z]=fd.map(u,.3);tc(MAT.zinc,AT(x,0,z),0,H/2,0,.055,H,8);}});
 if(o.roof==='mansard')for(let b=0;b<n;b++){const uc=(b+.5)*bay;fb(fd,o.wallM,uc-.55,uc+.55,H+.45,H+1.95,-1.0,.05,3);fb(fd,MAT.glass,uc-.36,uc+.36,H+.68,H+1.72,.05,.07);
  fb(fd,o.frameM,uc-.42,uc+.42,H+.62,H+.68,.05,.1);fb(fd,o.frameM,uc-.42,uc-.36,H+.62,H+1.78,.05,.1);fb(fd,o.frameM,uc+.36,uc+.42,H+.62,H+1.78,.05,.1);fb(fd,MAT.zinc,uc-.66,uc+.66,H+1.95,H+2.08,-1.1,.16);}}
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
/* ---------- traçado do bairro ----------
   Os espaços abertos (ruas, becos, pátios, passagens) são desenhados à mão; os prédios preenchem todo o resto.
   Nada de ruas paralelas de ponta a ponta: as ruas dão desvios, há chicanes, pátios e passagens que cortam as quadras.
   tipos: R rua com calçada · N rua estreita de pedra · P praça · A beco · C pátio · K passagem coberta · S serviço · X chão feito à mão */
const OPEN=[
 // NE · Rua dos Apartamentos (base azul): beco sem saída a leste, desvia para oeste na Rua Estreita
 ['R',18,-40,56,-30],['N',-14,-34,24,-27],
 // NO · passagem coberta e Largo do Poço
 ['K',-20,-33,-14,-29],['C',-34,-39,-20,-28],
 // O · Beco Antigo (sobe no meio) e a passagem em arco para a praça
 ['X',-34,-28,-30,10],['X',-30,-2,-22,2],
 // SO · Pátio das Lavadeiras, ligação em L com a praça e arco para a Rua do Mercado
 ['C',-34,10,-22,22],['A',-26,4,-22,10],['K',-29,22,-25,26],
 // S · Rua do Mercado (base vermelha), larga no oeste e estreita com chicanes no leste
 ['R',-56,26,-20,38],['N',-20,26,-2,32],['N',-2,29,4,32],['N',4,26,24,32],['N',24,26,34,29],
 // centro · Praça Vesper, irregular
 ['P',-22,-14,16,8],['P',-14,8,24,14],['P',16,-6,24,8],
 // Travessa do Relógio em zigue-zague e passagem coberta ao lado do Lumière
 ['A',-14,-27,-11,-21],['A',-17,-21,-9,-17],['A',-12,-17,-9,-14],['K',8,-27,11,-14],
 // NE · Pátio das Glicínias e ligações
 ['K',23,-30,26,-26],['C',20,-26,28,-17],['A',28,-23,30,-20],['A',24,-17,27,-3],
 // Rua do Café (praça → comercial)
 ['N',24,-3,34,3],
 // L · Rua Saint-Clair (comercial) com chicane no meio
 ['R',30,-30,42,-8],['N',34,-8,42,6],['N',38,6,42,13],['N',34,13,42,16],['N',34,16,38,23],['N',34,23,42,32],
 // corredor de serviço atrás da padaria
 ['S',52,-30,55,4],
 // ligações do sul para a praça (por cima da garagem)
 ['K',-14,14,-11,26],['A',9,14,12,26]];
const ANCH=[[-6,-27,8,-14],[42,-8,52,4],[12,14,22,26]];
const GX0=-64,GZ0=-48,GQ=.5,GW=256,GH=188,TYPES='RNPACKSX';
const CELL=new Uint8Array(GW*GH),RESV=new Uint8Array(GW*GH);
function gmark(a,x0,z0,x1,z1,v){const i0=Math.max(0,Math.round((x0-GX0)/GQ)),i1=Math.min(GW,Math.round((x1-GX0)/GQ)),j0=Math.max(0,Math.round((z0-GZ0)/GQ)),j1=Math.min(GH,Math.round((z1-GZ0)/GQ));for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++)a[j*GW+i]=v;}
for(const o of OPEN)gmark(CELL,o[1],o[2],o[3],o[4],TYPES.indexOf(o[0])+1);
for(const r of ANCH)gmark(RESV,r[0],r[1],r[2],r[3],1);
const LAYOUT={x0:GX0,z0:GZ0,q:GQ,w:GW,h:GH,cell:CELL,resv:RESV};
const gopen=(i,j)=>i>=0&&j>=0&&i<GW&&j<GH&&CELL[j*GW+i]>0;
const gsolid=(i,j)=>i<0||j<0||i>=GW||j>=GH||(!CELL[j*GW+i]);
const gx=i=>GX0+i*GQ,gz=j=>GZ0+j*GQ;
/* junta células iguais em retângulos (guloso) */
function grects(key){const seen=new Uint8Array(GW*GH),out=[];for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const k=key(i,j);if(!k||seen[j*GW+i])continue;
 let w=1;while(i+w<GW&&!seen[j*GW+i+w]&&key(i+w,j)===k)w++;let h=1;
 for(;j+h<GH;h++){let ok=true;for(let q=0;q<w;q++)if(seen[(j+h)*GW+i+q]||key(i+q,j+h)!==k){ok=false;break;}if(!ok)break;}
 for(let a=0;a<h;a++)for(let q=0;q<w;q++)seen[(j+a)*GW+i+q]=1;out.push({i,j,w,h,k});}return out;}

/* ---------- chão ---------- */
const SW=.15,HOLE=[-5,4,-2.5,9];gmark(CELL,HOLE[0],HOLE[1],HOLE[2],HOLE[3],0);
const nearSolid=(i,j,r)=>{for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)if(gsolid(i+a,j+b)&&!(i+a>=Math.round((HOLE[0]-GX0)/GQ)&&i+a<Math.round((HOLE[2]-GX0)/GQ)&&j+b>=Math.round((HOLE[1]-GZ0)/GQ)&&j+b<Math.round((HOLE[3]-GZ0)/GQ)))return true;return false;};
const FK=new Uint8Array(GW*GH);// 1 asfalto, 2 calçada, 3 pedra miúda, 4 laje de pátio, 5 concreto
for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const t=TYPES[CELL[j*GW+i]-1];if(!t||t==='X')continue;FK[j*GW+i]=t==='R'?(nearSolid(i,j,4)?2:1):t==='C'?4:t==='S'?5:3;}
gmark(CELL,HOLE[0],HOLE[1],HOLE[2],HOLE[3],3);
{const FM=[null,[MAT.asph,0,4],[MAT.walk,SW,2],[MAT.cob,SW,1.3],[MAT.stone,SW,2.4],[MAT.conc,SW,3]];
 for(const r of grects((i,j)=>FK[j*GW+i])){const f=FM[r.k];flo(f[0],gx(r.i),gz(r.j),gx(r.i+r.w),gz(r.j+r.h),f[1],.4,f[2]);}
 // meio-fio entre asfalto e calçada
 const fk=(i,j)=>i<0||j<0||i>=GW||j>=GH?0:FK[j*GW+i];
 for(let j=0;j<GH;j++){let s=-1;for(let i=0;i<=GW;i++){const e=i<GW&&fk(i,j)===1&&fk(i,j-1)===2;if(e&&s<0)s=i;if(!e&&s>=0){bx(MAT.curb,gx(s),-.25,gz(j),gx(i),SW+.006,gz(j)+.16,1.2,4|16|32);s=-1;}}
  s=-1;for(let i=0;i<=GW;i++){const e=i<GW&&fk(i,j)===1&&fk(i,j+1)===2;if(e&&s<0)s=i;if(!e&&s>=0){bx(MAT.curb,gx(s),-.25,gz(j+1)-.16,gx(i),SW+.006,gz(j+1),1.2,4|16|32);s=-1;}}}
 for(let i=0;i<GW;i++){let s=-1;for(let j=0;j<=GH;j++){const e=j<GH&&fk(i,j)===1&&fk(i-1,j)===2;if(e&&s<0)s=j;if(!e&&s>=0){bx(MAT.curb,gx(i),-.25,gz(s),gx(i)+.16,SW+.006,gz(j),1.2,1|2|4);s=-1;}}
  s=-1;for(let j=0;j<=GH;j++){const e=j<GH&&fk(i,j)===1&&fk(i+1,j)===2;if(e&&s<0)s=j;if(!e&&s>=0){bx(MAT.curb,gx(i+1)-.16,-.25,gz(s),gx(i+1),SW+.006,gz(j),1.2,1|2|4);s=-1;}}}}
// Beco Antigo: sobe 0,9 m no meio com degraus de pedra
const AX0=-34,AX1=-30,AT0=SW;flo(MAT.cob,AX0,-28,AX1,-9,AT0,.4,1.3);flo(MAT.cob,AX0,9,AX1,10,AT0,.4,1.3);
for(let k=1;k<=5;k++){flo(MAT.stone,AX0,-9+(k-1)*.6,AX1,-9+k*.6,AT0+k*.18,1.2,2.4);flo(MAT.stone,AX0,9-k*.6,AX1,9-(k-1)*.6,AT0+k*.18,1.2,2.4);}
flo(MAT.cob,AX0,-6,AX1,6,AT0+.9,1.2,1.3);
flo(MAT.cob,-30,-2,-26.4,2,AT0+.9,1.2,1.3);for(let k=1;k<=5;k++)flo(MAT.stone,-26.4+(k-1)*.6,-2,-26.4+k*.6,2,AT0+.9-k*.18,1.2,2.4);flo(MAT.cob,-23.4,-2,-22,2,AT0,.6,1.3);
// faixas e bueiros nas ruas largas
for(let x=20;x<54;x+=4.5)bx(MAT.white,x,0,-35.06,x+2.2,.012,-34.94,1,4);for(let x=-54;x<-22;x+=4.5)bx(MAT.white,x,0,31.94,x+2.2,.012,32.06,1,4);for(let z=-28;z<-10;z+=4.5)bx(MAT.white,35.94,0,z,36.06,.012,z+2.2,1,4);
for(const[x,z]of[[30,-35],[44,-35],[-40,32],[-28,30],[36,-18]])tc(MAT.iron,AT(x,0,z),0,.004,0,.34,.012,20);

/* ---------- prédios ---------- */
const shopF=(signs,awn,ex)=>Object.assign({gf:'shop',shops:signs.length,signs,awn},ex||{});
const resF=(ex)=>Object.assign({gf:'res'},ex||{});
// âncoras com interior (posições fixas)
const LUM={x0:-6,x1:8,z0:-27,z1:-14,fl:4,gh:3.8,fh:3.2,roof:'mansard',wallM:MAT.pl[2],col:false,core:false,lit:.0,shut:true,glassF:{1:MAT.glassT},
 faces:{n:resF({door:6.5,openDoor:true,gm0:MAT.glassT,num:1,bal:0}),s:resF({door:7.5,openDoor:true,gm0:MAT.glassT,openBal:{k:1,b:1}})}};
B(LUM);
const S4={x0:12,x1:22,z0:14,z1:26,fl:4,gh:4,roof:'pitch',col:false,core:false,faces:{n:shopF([9],2),s:{gf:'garage'}}};B(S4);
const BAK={x0:42,x1:52,z0:-8,z1:4,fl:4,gh:4.2,roof:'pitch',wallM:MAT.pl[6],col:false,core:false,faces:{w:shopF([0],0,{door:5.2,open:true,bakery:true})}};B(BAK);
// o resto: blocos sólidos viram lotes de 6 a 13 m com fachada só onde dá para a rua
const SIGNP=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,30,31];
function sideOpen(i0,j0,i1,j1,f){let n=0,o=0,ty={};const add=(i,j)=>{n++;if(gopen(i,j)){o++;const t=TYPES[CELL[j*GW+i]-1];ty[t]=(ty[t]||0)+1;}};
 if(f==='n')for(let i=i0;i<i1;i++)add(i,j0-1);else if(f==='s')for(let i=i0;i<i1;i++)add(i,j1);else if(f==='w')for(let j=j0;j<j1;j++)add(i0-1,j);else for(let j=j0;j<j1;j++)add(i1,j);
 let best='',bn=0;for(const t in ty)if(ty[t]>bn){bn=ty[t];best=t;}return{f:o/Math.max(1,n),t:best};}
const solidKey=(i,j)=>(!CELL[j*GW+i]&&!RESV[j*GW+i])?1:0;
const LOTS=[];
for(const r of grects(solidKey)){const W=r.w*GQ,D=r.h*GQ;const nx=Math.max(1,Math.round(W/rr(8,12))),nz=D>17?Math.max(2,Math.round(D/rr(9,13))):1;
 for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const i0=r.i+Math.round(r.w*a/nx),i1=r.i+Math.round(r.w*(a+1)/nx),j0=r.j+Math.round(r.h*b/nz),j1=r.j+Math.round(r.h*(b+1)/nz);if(i1-i0<2||j1-j0<2)continue;LOTS.push([i0,j0,i1,j1]);}}
for(const[i0,j0,i1,j1]of LOTS){const x0=gx(i0),x1=gx(i1),z0=gz(j0),z1=gz(j1),faces={};let front=false,narrow=false;
 for(const f of['n','s','w','e']){const L=f==='n'||f==='s'?x1-x0:z1-z0;if(L<4)continue;const s=sideOpen(i0,j0,i1,j1,f);if(s.f<.5)continue;front=true;
  const wide=s.t==='R'||s.t==='P'||s.t==='N';if(s.t==='A'||s.t==='K'||s.t==='X')narrow=true;
  if(wide&&chance(.62)){const n=Math.max(1,Math.min(3,Math.floor(L/6)));faces[f]=shopF(Array.from({length:n},()=>pick(SIGNP)),pick([0,1,2,3,null]));}
  else faces[f]=resF({bal:wide?rr(.15,.35):0,door:chance(.6)?rr(1.2,Math.max(1.3,L-1.2)):undefined});}
 const far=!front;B({x0,x1,z0,z1,fl:far?pick([4,5,5,6]):narrow?pick([4,5]):pick([3,4,4,5]),gh:pick([4,4.2]),roof:pick(['mansard','pitch','mansard','flat','pitch']),faces});}
// passagens cobertas: o prédio continua por cima, com arcos de pedra nas bocas
function archAt(o,horizX,pos,w,c){const hw=w/2,ir=hw-.25,sp=4.05-ir;const s=new THREE.Shape();s.moveTo(-hw,0);s.lineTo(-ir,0);s.lineTo(-ir,sp);s.absarc(0,sp,ir,PI,0,true);s.lineTo(ir,0);s.lineTo(hw,0);s.lineTo(hw,4.7);s.lineTo(-hw,4.7);s.lineTo(-hw,0);
 const g=new THREE.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false,curveSegments:16});g.translate(0,0,-.35);geo(MAT.stone,g,horizX?new THREE.Matrix4().makeRotationY(PI/2).setPosition(pos,0,c):new THREE.Matrix4().setPosition(c,0,pos));}
let KID=200;for(const o of OPEN){if(o[0]!=='K'&&!(o[0]==='X'&&o[1]===-30))continue;const[,x0,z0,x1,z1]=o,alongX=(x1-x0)>(z1-z0)||o[0]==='X',wm=pick(MAT.pl),H=4.2+2*3.25;
 bx(wm,x0,4.6,z0,x1,H,z1,3);col(x0,4.6,z0,x1,H+3,z1);roof({x0,x1,z0,z1,H,roof:'flat',wallM:wm,id:++KID});
 if(alongX){for(const x of[x0,x1])archAt(o,true,x,z1-z0,(z0+z1)/2);}else{for(const z of[z0,z1])archAt(o,false,z,x1-x0,(x0+x1)/2);}}
// terraço elevado na praça (oeste), com escada e balaustrada
{const T0=-22,T1=-17,U0=-12,U1=-4,TH=SW+1.5;bx(MAT.stone,T0,0,U0,T1,TH-.12,U1,2.4);col(T0,0,U0,T1,TH,U1);flo(MAT.cob,T0,U0,T1,U1,TH,.12,1.3);
 for(let k=0;k<5;k++){const x0=T1+k*.5;flo(MAT.stone,x0,-9.5,x0+.5,-6.5,TH-(k+1)*.3,.3+k*.3,2.4);}
 const bal=(x0,z0,x1,z1)=>{bx(MAT.stone,x0,TH,z0,x1,TH+.95,z1,2.4);col(x0,TH,z0,x1,TH+.95,z1);};bal(T1-.25,U0,T1,-9.5);bal(T1-.25,-6.5,T1,U1);bal(T0,U0,T1,U0+.25);bal(T0,U1-.25,T1,U1);}
// limites: tudo que não é aberto já é prédio; parede invisível no alto para ninguém subir em telhado
col(-64,0,-48.5,64,40,-48);col(-64,0,46,64,40,46.5);col(-64.5,0,-48,-64,40,46);col(64,0,-48,64.5,40,46);
// cidade ao longe: quadras simples além do limite, para o horizonte nunca ficar vazio; e chão contínuo por baixo
for(const[x0,z0,x1,z1]of[[-260,-260,260,-48],[-260,46,260,260],[-260,-48,-64,46],[64,-48,260,46]])bx(MAT.asph,x0,-.1,z0,x1,0,z1,8,4);
{let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 for(let k=0;k<210;k++){const a=rnd()*PI*2,r=78+rnd()*120,cx=Math.cos(a)*r,cz=Math.sin(a)*r*.9;if(Math.abs(cx)<70&&Math.abs(cz)<54)continue;
  const w=10+rnd()*16,d=10+rnd()*16,h=12+rnd()*16,m=MAT.pl[(rnd()*7)|0];bx(m,cx-w/2,0,cz-d/2,cx+w/2,h,cz+d/2,3,55);bx(MAT.tiles,cx-w/2-.3,h,cz-d/2-.3,cx+w/2+.3,h+.4,cz+d/2+.3,2);}
 for(const[x0,z0,x1,z1]of[[-110,-60,110,-48],[-110,46,110,58],[-110,-48,-64,46],[64,-48,110,46]])for(let x=x0;x<x1;x+=14)for(let z=z0;z<z1;z+=14){const h=13+rnd()*9,m=MAT.pl[(rnd()*7)|0];bx(m,x,0,z,Math.min(x1,x+14),h,Math.min(z1,z+14),3,55);bx(MAT.tiles,x,h,z,Math.min(x1,x+14),h+.5,Math.min(z1,z+14),2);}}

/* ---------- objetos urbanos (modelos procedurais, fundidos nos lotes) ---------- */
/* carro procedural: carroceria em seções (loft) com caixas de roda, estufa de vidro, teto e colunas na cor, rodas com aro de raios */
const CARP=[
 {L:4.6,W:1.84,ax:[1.38,-1.38],belt:.96,roof:1.43,nose:[2.3,.72],cowl:[1.0,.92],ws:[.95,.12],rw:[-.98,-1.58],tail:[-2.3,.94],deck:.99,bp:-.38,vanSide:0},
 {L:4.1,W:1.8,ax:[1.26,-1.25],belt:.93,roof:1.46,nose:[2.05,.7],cowl:[.86,.88],ws:[.82,.02],rw:[-1.58,-1.93],tail:[-2.05,.98],deck:1.0,bp:-.45,vanSide:0},
 {L:5.0,W:1.9,ax:[1.72,-1.66],belt:1.06,roof:2.0,nose:[2.5,.92],cowl:[1.95,1.06],ws:[1.9,1.28],rw:[-2.42,-2.47],tail:[-2.5,1.06],deck:1.06,bp:.45,vanSide:1}];
const smoothstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const sel=(t,n)=>{const c=Math.cos(t),s=Math.sin(t);return[Math.sign(c)*Math.pow(Math.abs(c),2/n),Math.sign(s)*Math.pow(Math.abs(s),2/n)];};
function loftG(xs,sec,closed){const P=[],U=[],I=[];let K=0;xs.forEach((x,i)=>{const s=sec(i,x);K=s.length;for(let j=0;j<K;j++){P.push(x,s[j][0],s[j][1]);U.push(i/(xs.length-1)*3,j/(K-1));}});
 const KK=closed?K:K-1;for(let i=0;i<xs.length-1;i++)for(let j=0;j<KK;j++){const a=i*K+j,b=i*K+(j+1)%K,c=(i+1)*K+j,d=(i+1)*K+(j+1)%K;I.push(a,c,b,b,c,d);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g;}
function capG(x,pts,front){const P=[];let cy=0,cz=0;for(const p of pts){cy+=p[0];cz+=p[1];}cy/=pts.length;cz/=pts.length;
 for(let j=0;j<pts.length;j++){const a=pts[j],b=pts[(j+1)%pts.length];if(front)P.push(x,cy,cz,x,b[0],b[1],x,a[0],a[1]);else P.push(x,cy,cz,x,a[0],a[1],x,b[0],b[1]);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g;}
const _cm=new THREE.Matrix4(),_cq=new THREE.Quaternion(),_cv=new THREE.Vector3(),_cx=new THREE.Vector3(1,0,0);
function beamC(m,M,a,b,w,h){const d=_cv.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length();_cq.setFromUnitVectors(_cx,d.normalize());geo(m,UBOX,M.clone().multiply(new THREE.Matrix4().compose(V3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),_cq,_s.set(L,h,w))));}
const TIRE=new THREE.LatheGeometry([[.2,-.112],[.27,-.118],[.31,-.106],[.33,-.07],[.334,0],[.33,.07],[.31,.106],[.27,.118],[.2,.112]].map(p=>new THREE.Vector2(p[0],p[1])),16).rotateX(PI/2);
const RIMB=new THREE.CylinderGeometry(.205,.205,.17,14,1,true).rotateX(PI/2),RIMF=new THREE.TorusGeometry(.188,.021,4,16),HUB=new THREE.CylinderGeometry(.055,.06,.05,10).rotateX(PI/2),DISC=new THREE.CylinderGeometry(.16,.16,.02,16).rotateX(PI/2);
function car(x,z,ry,ci,type,solid,y0){y0=y0||0;type=type|0;const C_=CARP[type],M=AT(x,y0,z,ry),L=C_.L,W=C_.W/2,body=MAT.car[ci%MAT.car.length],van=type===2;
 const wy=.334,AR=.43,arch=xx=>{let y=.27;for(const a of C_.ax){const d=xx-a;if(Math.abs(d)<AR)y=Math.max(y,wy+Math.sqrt(AR*AR-d*d)*.98);}return y;};
 const top=xx=>{if(xx>C_.cowl[0])return lerp(C_.cowl[1],C_.nose[1],smoothstep(C_.cowl[0],C_.nose[0],xx)*(.6+.4*smoothstep(C_.cowl[0],C_.nose[0],xx)));if(xx>C_.rw[1])return C_.belt;return lerp(C_.deck,C_.tail[1],smoothstep(C_.rw[1]-.2,C_.tail[0],xx));};
 const halfW=xx=>{const e=Math.min(1,(L/2-Math.abs(xx))/.55);return W*(.86+.14*Math.sqrt(Math.max(0,e)));};
 // carroceria de baixo (até a linha de cintura)
 const xs=[];for(let i=0;i<=44;i++)xs.push(-L/2+L*i/44);const K=18,secB=(i,xx)=>{const y0_=arch(xx),y1=top(xx)+(i===0||i===44?-.04:0),cy=(y0_+y1)/2,hh=(y1-y0_)/2,w=halfW(xx)*(i===0||i===44?.94:1),o=[];
  for(let j=0;j<K;j++){const t=j/K*PI*2,[c,s]=sel(t,s0(t));o.push([cy+hh*s,w*c*(1-.07*Math.max(0,s))]);}return o;};
 const s0=t=>Math.sin(t)>0?3.2:5.5;geo(body,loftG(xs,secB,true),M);geo(body,capG(xs[0],secB(0,xs[0]),false),M);geo(body,capG(xs[44],secB(44,xs[44]),true),M);
 // estufa: vidro em volta, teto e colunas na cor do carro
 const g0=C_.ws[0],g1=C_.rw[1],rf=xx=>{if(xx>C_.ws[1])return lerp(C_.roof,C_.belt,smoothstep(C_.ws[1],g0,xx)*.6+(xx-C_.ws[1])/(g0-C_.ws[1])*.4);if(xx>C_.rw[0])return C_.roof+.015*Math.cos((xx-(C_.ws[1]+C_.rw[0])/2)/(C_.ws[1]-C_.rw[0])*PI);return lerp(C_.roof,C_.belt,clamp((C_.rw[0]-xx)/(C_.rw[0]-g1+1e-3),0,1));};
 const gx=[];for(let i=0;i<=24;i++)gx.push(g1+(g0-g1)*i/24);const wb=W*.93,wt=W*(van?.9:.74),KG=12;
 const secG=(off,a0,a1)=>(i,xx)=>{const yb=C_.belt-.02,yr=rf(xx)+off,o=[];for(let j=0;j<=KG;j++){const t=a0+(a1-a0)*j/KG,[c,s]=sel(t,van?6:3.4),hy=yb+(yr-yb)*s,k=clamp((hy-yb)/Math.max(.05,yr-yb),0,1);o.push([hy,(wb+(wt-wb)*k+off)*c]);}return o;};
 if(!van)geo(MAT.carGlass,loftG(gx,secG(0,0,PI),false),M);
 else{geo(body,loftG(gx,secG(0,0,PI),false),M);const fx=C_.ws[0],tx=C_.ws[1];for(const s of[-1,1]){const pts=[[fx-.05,C_.belt+.06],[tx-.02,C_.roof-.1],[tx-.75,C_.roof-.1],[tx-.75,C_.belt+.06]];const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);for(const p of pts.slice(1))sh.lineTo(p[0],p[1]);const g=new THREE.ShapeGeometry(sh);if(s<0)g.scale(1,1,-1).index.array.reverse();g.translate(0,0,s*(wb+.012));geo(MAT.carGlass,g,M);}
  const wsx=[];for(let i=0;i<=6;i++)wsx.push(C_.ws[1]+(C_.ws[0]-C_.ws[1])*i/6);geo(MAT.carGlass,loftG(wsx,secG(.01,PI*.08,PI*.92),false),M);}
 if(!van){const rx=[];for(let i=0;i<=16;i++)rx.push(C_.rw[0]+(C_.ws[1]-C_.rw[0])*i/16);geo(body,loftG(rx,secG(.012,PI*.2,PI*.8),false),M);
  const st=(a,b,n)=>{const o=[];for(let i=0;i<=n;i++)o.push(a+(b-a)*i/n);return o;},cw=type===1?[0,.25]:[.1,.24];
  for(const[a0,a1]of[[.16,.235],[.765,.84]])geo(body,loftG(st(C_.ws[1]-.02,g0,8),secG(.01,PI*a0,PI*a1),false),M);
  for(const[a0,a1]of[[0,.21],[.79,1]])geo(body,loftG(st(C_.bp-.055,C_.bp+.055,2),secG(.01,PI*a0,PI*a1),false),M);
  for(const[a0,a1]of[[cw[0],cw[1]],[1-cw[1],1-cw[0]]])geo(body,loftG(st(g1,C_.rw[0]+.03,8),secG(.011,PI*a0,PI*a1),false),M);
  const yb=C_.belt;for(const s of[-1,1])beamC(MAT.chrome,M,[Math.max(g1,C_.rw[0]-.25)+.05,yb+.005,s*(wb+.012)],[g0-.05,yb+.005,s*(wb+.012)],.02,.022);}
 // rodas: pneu com flanco arredondado, aro de cinco raios, disco de freio
 for(const ax of C_.ax)for(const s of[-1,1]){const wz=s*(W-.15),R=M.clone().multiply(new THREE.Matrix4().makeTranslation(ax,wy,wz));geo(MAT.rubber,TIRE,R);geo(MAT.dark,RIMB,R);
  geo(MAT.chrome,RIMF,R.clone().multiply(new THREE.Matrix4().makeTranslation(0,0,s*.082)));det(()=>{geo(MAT.chrome,HUB,R.clone().multiply(new THREE.Matrix4().makeTranslation(0,0,s*.1)));geo(MAT.iron,DISC,R.clone().multiply(new THREE.Matrix4().makeTranslation(0,0,-s*.02)));
   for(let k=0;k<5;k++){const a=k/5*PI*2+ax;geo(MAT.chrome,UBOX,R.clone().multiply(new THREE.Matrix4().compose(V3(Math.cos(a)*.115,Math.sin(a)*.115,s*.09),_q.setFromEuler(_e.set(0,0,a)),_s.set(.15,.034,.024))));}});
  geo(MAT.dark,UBOX,M.clone().multiply(new THREE.Matrix4().compose(V3(ax,wy+.12,s*(W-.5)),_q.identity(),_s.set(.74,.4,.26))));}
 // fundo escuro entre as rodas (esconde o vão das caixas de roda)
 tb(MAT.dark,M,0,.38,0,L-.5,.22,C_.W-.5);
 // frente e traseira, no plano das tampas: faróis, lanternas, grade, para-choques, placas
 const xF=L/2+.004,xR=-L/2-.004,wF=halfW(L/2)*.94,yF=top(L/2)-.04,yR=top(-L/2)-.04,yb0=arch(L/2);
 for(const s of[-1,1]){tb(MAT.head,M,xF+.012,yF-.11,s*(wF-.2),.025,.1,.3);det(()=>{tb(MAT.dark,M,xF+.004,yF-.11,s*(wF-.2),.012,.13,.34);tb(MAT.tail,M,xF+.014,yF-.2,s*(wF-.12),.02,.04,.1);});
  tb(MAT.tail,M,xR-.012,yR-.1,s*(wF-.27),.025,.11,.24);det(()=>tb(MAT.white,M,xR-.014,yR-.1,s*(wF-.43),.02,.07,.07));if(van)tb(MAT.tail,M,xR-.012,1.45,s*(wF-.06),.025,.5,.08);}
 tb(MAT.dark,M,xF+.008,yF-.25,0,.016,.14,wF*1.05);det(()=>{for(const y of[-.21,-.26,-.31])tb(MAT.chrome,M,xF+.018,yF+y,0,.008,.01,wF*1.0);tb(MAT.chrome,M,xF+.022,yF-.17,0,.02,.05,.07);});
 tb(MAT.plastic,M,xF+.03,yb0+.05,0,.06,.1,wF*1.8);tb(MAT.plastic,M,xR-.03,arch(-L/2)+.06,0,.06,.12,wF*1.8);
 {const sl=C_.ax[0]-C_.ax[1]-2*AR-.08,sc=(C_.ax[0]+C_.ax[1])/2;for(const s of[-1,1])tb(MAT.plastic,M,sc,.31,s*(W-.13),sl,.06,.05);}
 det(()=>{tb(MAT.white,M,xF+.064,yb0+.17,0,.01,.11,.5);tb(MAT.dark,M,xF+.06,yb0+.17,0,.008,.125,.52);tb(MAT.white,M,xR-.016,yR-.3,0,.01,.11,.5);tb(MAT.dark,M,xR-.012,yR-.3,0,.008,.125,.52);
  tc(MAT.chrome,M,xR-.05,arch(-L/2)+.02,wF*.6,.035,.14,8,null,0,PI/2);});
 // retrovisores, maçanetas, frisos das portas, limpadores, antena
 det(()=>{const my=C_.belt+.08,mx=C_.ws[0]-.18;for(const s of[-1,1]){tb(body,M,mx,my,s*(W+.07),.18,.11,.14);tb(MAT.plastic,M,mx+.02,my-.03,s*(W-.01),.06,.04,.12);tb(MAT.carGlass,M,mx-.091,my,s*(W+.075),.005,.08,.11);
   const side=(xx,y)=>{const y0_=arch(xx),y1=top(xx),cy=(y0_+y1)/2,hh=(y1-y0_)/2,w=halfW(xx),sv=clamp((y-cy)/hh,-1,1),n=sv>0?3.2:5.5;return w*Math.pow(Math.max(0,1-Math.pow(Math.abs(sv),n)),1/n)*(1-.07*Math.max(0,sv))+.004;};
   const doors=van?[C_.ws[0]-.02,C_.ws[0]-1.0,C_.ax[1]+.5]:[C_.ws[0]-.02,C_.bp,type===1?C_.ax[1]+.42:C_.rw[1]+.08];
   for(const dx of doors)for(let k=0;k<6;k++){const ya=.42+k*(C_.belt-.47)/6,yb2=ya+(C_.belt-.47)/6;if(ya<arch(dx)+.04)continue;beamC(MAT.dark,M,[dx,ya,s*side(dx,ya)],[dx,yb2,s*side(dx,yb2)],.006,.012);}
   for(const hx of(van?[C_.ws[0]-.35,C_.ax[1]+.8]:[C_.bp+.42,doors[2]+.3])){if(hx<doors[2])continue;tb(MAT.chrome,M,hx,C_.belt-.1,s*(side(hx,C_.belt-.1)+.012),.16,.035,.025);}}
  for(const s of[-.3,.3])beamC(MAT.dark,M,[C_.ws[0]-.06,C_.belt+.03,s*W],[C_.ws[0]-.24,C_.belt+.16,s*W+.18*Math.sign(s)*-1],.02,.018);
  if(!van)tb(MAT.dark,M,C_.rw[0]+.12,C_.roof+.05,0,.18,.06,.06);else{for(const s of[-1,1])tb(MAT.iron,M,-.3,C_.roof+.05,s*(W-.2),L-1.4,.04,.04);}});
 if(solid!==false){const c=Math.abs(Math.sin(ry))>.5;const hx=c?C_.W/2:L/2+.05,hz=c?L/2+.05:C_.W/2;col(x-hx,y0,z-hz,x+hx,y0+(van?2.02:1.42),z+hz);}}
function tree(x,z,s,solid){const M=AT(x,0,z,rnd()*6.3,s,s,s);tc(MAT.bark,M,0,1.6,0,.2,3.2,9,.12);for(let i=0;i<3;i++){const a=i*2.1+rnd();tc(MAT.bark,M,Math.cos(a)*.35,3.3,Math.sin(a)*.35,.07,1.4,6,.04,Math.sin(a)*.5,-Math.cos(a)*.5);}
 const ico=new THREE.IcosahedronGeometry(1,1);for(let i=0;i<12;i++){const a=i*.9+rnd(),r=i?rr(.6,1.5):0,cy=i?rr(3.5,5.3):4.5,cs=i?rr(.7,1.05):1.35;const g=ico.clone(),p=g.attributes.position;for(let k=0;k<p.count;k++){const f=1+(H2(k,i*7+(x|0))-.5)*.34;p.setXYZ(k,p.getX(k)*f,p.getY(k)*f,p.getZ(k)*f);}g.computeVertexNormals();
  geo(MAT.leaf,g,M.clone().multiply(new THREE.Matrix4().compose(V3(Math.cos(a)*r,cy,Math.sin(a)*r),_q.set(0,0,0,1),_s.set(cs,cs*.8,cs))));}
 if(solid!==false)col(x-.22*s,0,z-.22*s,x+.22*s,3.5*s,z+.22*s);}
function treePit(x,z){bx(MAT.iron,x-.75,SW,z-.75,x+.75,SW+.02,z+.75,1,4);bx(MAT.soil,x-.7,SW+.005,z-.7,x+.7,SW+.021,z+.7,1,4);}
function bench(x,z,ry,solid){const M=AT(x,SW,z,ry);for(let i=0;i<4;i++)tb(MAT.wood,M,0,.43,-.2+i*.11,1.7,.04,.08);for(let i=0;i<3;i++)tb(MAT.wood,M,0,.62+i*.12,-.27,1.7,.08,.03,0,-.18);
 for(const sx of[-.75,.75]){tb(MAT.ironG,M,sx,.22,0,.06,.44,.48);tb(MAT.ironG,M,sx,.66,-.28,.06,.5,.05,0,-.18);}if(solid!==false){const c=Math.abs(Math.sin(ry))>.5;col(x-(c?.3:.9),SW,z-(c?.9:.3),x+(c?.3:.9),SW+.85,z+(c?.9:.3));}}
function lampClassic(x,z,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,0);tc(MAT.ironG,M,0,.25,0,.17,.5,10,.14);tc(MAT.ironG,M,0,2.1,0,.06,3.4,8,.045);tc(MAT.ironG,M,0,3.9,0,.12,.18,8,.07);
 tc(MAT.lampE,M,0,4.22,0,.16,.42,6,.13);for(let a=0;a<4;a++)tb(MAT.ironG,M,Math.cos(a*PI/2+PI/4)*.17,4.22,Math.sin(a*PI/2+PI/4)*.17,.02,.46,.02);tc(MAT.ironG,M,0,4.5,0,.24,.14,6,.02);tc(MAT.ironG,M,0,4.6,0,.03,.12,6);
 glow(x,y0+4.22,z,1.6);col(x-.16,y0,z-.16,x+.16,y0+4.4,z+.16);}
function lampStreet(x,z,dir){const M=AT(x,SW,z,dir);tc(MAT.iron,M,0,3.6,0,.09,7.2,10,.06);tb(MAT.iron,M,.7,7.1,0,1.5,.07,.07);tb(MAT.iron,M,1.45,7.05,0,.55,.12,.26);tb(MAT.lampE,M,1.45,6.98,0,.46,.02,.2);
 const[wx,wz]=[x+Math.cos(dir)*1.45,z-Math.sin(dir)*1.45];glow(wx,SW+6.95,wz,1.3);col(x-.12,SW,z-.12,x+.12,SW+7,z+.12);}
function bollard(x,z){tc(MAT.iron,AT(x,SW,z),0,.45,0,.08,.9,10,.07);tc(MAT.iron,AT(x,SW,z),0,.92,0,.09,.06,10);col(x-.1,SW,z-.1,x+.1,SW+1,z+.1);}
function bin(x,z,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z);tc(MAT.binG,M,0,.45,0,.26,.9,14,.24);tc(MAT.iron,M,0,.92,0,.28,.05,14);col(x-.28,y0,z-.28,x+.28,y0+.95,z+.28);}
function bistro(x,z,ry,n,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,ry);tc(MAT.chrome,M,0,.37,0,.03,.74,8);tc(MAT.iron,M,0,.02,0,.24,.04,12);tc(MAT.trim,M,0,.75,0,.34,.03,18);
 for(let i=0;i<(n||2);i++){const a=i*PI*2/(n||2),C=M.clone().multiply(AT(Math.cos(a)*.62,0,Math.sin(a)*.62,-a-PI/2));tb(MAT.woodL,C,0,.46,0,.42,.04,.42);tb(MAT.woodL,C,0,.72,-.2,.42,.46,.03,0,-.08);for(const sx of[-.18,.18])for(const sz of[-.18,.18])tb(MAT.iron,C,sx,.23,sz,.025,.46,.025);}
 col(x-.36,y0,z-.36,x+.36,y0+.78,z+.36);}
function parasol(x,z){const M=AT(x,SW,z);tc(MAT.chrome,M,0,1.2,0,.025,2.4,6);const g=new THREE.ConeGeometry(1.5,.45,8,1,true);geo(MAT.awn[0],g,M.clone().multiply(AT(0,2.42,0)));}
function planter(x0,z0,x1,z1,y0){y0=y0==null?SW:y0;sol(MAT.concD,x0,y0,z0,x1,y0+.55,z1,1.5);const ico=new THREE.IcosahedronGeometry(1,1);for(let x=x0+.35;x<x1-.2;x+=.55)for(let z=z0+.35;z<z1-.2;z+=.55)geo(MAT.hedge,ico,AT(x,y0+.75,z,rnd()*6,.38,.32,.38));}
function bike(x,z,ry,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,ry),t=new THREE.TorusGeometry(.33,.025,6,20);for(const sx of[-.52,.52])geo(MAT.rubber,t,M.clone().multiply(AT(sx,.35,0)));
 tb(MAT.red,M,0,.62,0,.72,.04,.04,0,0,.18);tb(MAT.red,M,-.25,.52,0,.05,.42,.04,0,0,.35);tb(MAT.red,M,.3,.55,0,.05,.46,.04,0,0,-.3);tb(MAT.dark,M,-.28,.86,0,.22,.05,.12);tb(MAT.iron,M,.42,.95,0,.05,.05,.5);}
function postbox(x,z,ry){const M=AT(x,SW,z,ry);tc(MAT.iron,M,0,.45,0,.05,.9,6);tb(MAT.post,M,0,1.15,0,.42,.5,.3);tb(MAT.dark,M,0,1.28,.155,.26,.03,.01);col(x-.22,SW,z-.2,x+.22,SW+1.4,z+.2);}
function signPost(x,z,ry,slot,q){const M=AT(x,SW,z,ry);tc(MAT.iron,M,0,1.3,0,.035,2.6,6);const g=new THREE.PlaneGeometry(.6,.6),r=sqUV(slot,q),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,r[0]+(r[2]-r[0])*uv.getX(i),r[1]+(r[3]-r[1])*uv.getY(i));geo(MAT.sign,g,M.clone().multiply(AT(0,2.35,.05)));tb(MAT.iron,M,0,2.35,-.005,.6,.6,.01);}
function adColumn(x,z){const M=AT(x,SW,z);tc(MAT.ironG,M,0,.15,0,.62,.3,20);const g=new THREE.CylinderGeometry(.55,.55,2.4,24,1,true);geo(MAT.poster,g,M.clone().multiply(AT(0,1.5,0)));tc(MAT.ironG,M,0,2.75,0,.64,.12,20);tc(MAT.ironG,M,0,2.95,0,.5,.3,20,.15);col(x-.6,SW,z-.6,x+.6,SW+3.1,z+.6);}
function crate(x,y,z,ry,s){s=s||1;const M=AT(x,y,z,ry,s);tb(MAT.woodL,M,0,.2,0,.6,.4,.42);for(const sy of[.06,.34])tb(MAT.wood,M,0,sy,.215,.6,.06,.012);col(x-.32*s,y,z-.32*s,x+.32*s,y+.4*s,z+.32*s);}
/* barreira de concreto (tipo New Jersey, 1,05 m): agachado cobre, em pé dá para atirar por cima */
const BARG=(()=>{const s=new THREE.Shape(),P=[[-.3,0],[.3,0],[.3,.08],[.13,.3],[.09,1.05],[-.09,1.05],[-.13,.3],[-.3,.08]];s.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)s.lineTo(P[i][0],P[i][1]);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:false});g.translate(0,0,-1.3);g.rotateY(PI/2);return g;})();
function barrier(x,z,ry,y0){y0=y0||0;const M=AT(x,y0,z,ry);geo(MAT.conc,BARG,M);for(const s of[-1,1])tb(MAT.red,M,0,.86,s*.103,2.1,.09,.012);tb(MAT.dark,M,0,.012,0,2.62,.024,.62);
 const c=Math.abs(Math.sin(ry))>.5,hx=c?.3:1.3,hz=c?1.3:.3;col(x-hx,y0,z-hz,x+hx,y0+1.05,z+hz);PROPLOG.push(['barreira',x,z,ry,y0]);}
function dumpster(x,z,ry,y0){y0=y0==null?SW:y0;const M=AT(x,y0,z,ry);tb(MAT.binG,M,0,.7,0,1.8,1.05,1.1);tb(MAT.dark,M,0,1.27,-.05,1.82,.08,1.15,0,.1);for(const sx of[-.75,.75])for(const sz of[-.42,.42])tc(MAT.rubber,M,sx,.08,sz,.08,.06,8,null,PI/2);const c=Math.abs(Math.sin(ry))>.5;col(x-(c?.58:.94),y0,z-(c?.94:.58),x+(c?.58:.94),y0+1.35,z+(c?.94:.58));}
function wallLamp(x,y,z,ry){const M=AT(x,y,z,ry);tb(MAT.iron,M,0,0,.18,.04,.04,.36);tc(MAT.iron,M,0,.05,.36,.1,.06,6,.05);tc(MAT.lampE,M,0,-.12,.36,.09,.26,6,.07);tc(MAT.iron,M,0,-.28,.36,.1,.04,6);glow(x+Math.sin(ry)*.36,y-.12,z+Math.cos(ry)*.36,1.1);}
function cable(a,b,sag){const m=a.clone().add(b).multiplyScalar(.5);m.y-=sag;const c=new THREE.QuadraticBezierCurve3(a,m,b),g=new THREE.TubeGeometry(c,16,.012,4,false);geo(MAT.iron,g,new THREE.Matrix4());}
function pipeV(x,z,y0,y1,m){tc(m||MAT.rust,AT(x,0,z),0,(y0+y1)/2,0,.05,y1-y0,8);}
function stall(x0,x1,z,dir){for(let x=x0;x<x1-.5;x+=.7){const M=AT(x+.35,SW,z,0);tb(MAT.woodL,M,0,.55,0,.6,.06,.5,0,dir*.25);tb(MAT.wood,M,0,.27,0,.6,.5,.5);const fm2=MAT.fruit[Math.abs(Math.round(x*7))%5];
  for(let k=0;k<6;k++)tc(fm2,M,-.2+(k%3)*.2,.66,-.1+Math.floor(k/3)*.2,.08,.12,8,.1);}col(x0,SW,z-.3,x1,SW+.8,z+.3);}

{const wrap=f=>(...a)=>det(()=>f(...a));bike=wrap(bike);cable=wrap(cable);pipeV=wrap(pipeV);signPost=wrap(signPost);parasol=wrap(parasol);}

/* registro de onde cada objeto foi colocado (para conferir se caiu em lugar que não faz sentido) */
const PROPLOG=[];{const W=(n,f,ix,iz,ir,yf)=>(...a)=>{PROPLOG.push([n,a[ix],a[iz],ir==null?0:a[ir],yf?yf(a):SW]);return f(...a);},A=(i,d)=>a=>a[i]==null?d:a[i];
 car=W('carro',car,0,1,2,A(6,0));tree=W('árvore',tree,0,1,null,()=>0);treePit=W('canteiro',treePit,0,1);bench=W('banco',bench,0,1,2);lampClassic=W('poste',lampClassic,0,1,null,A(2,SW));lampStreet=W('poste rua',lampStreet,0,1,2);
 bollard=W('balizador',bollard,0,1);bin=W('lixeira',bin,0,1,null,A(2,SW));bistro=W('mesa',bistro,0,1,2,A(4,SW));parasol=W('guarda-sol',parasol,0,1);bike=W('bicicleta',bike,0,1,2,A(3,SW));postbox=W('caixa correio',postbox,0,1,2);
 signPost=W('placa',signPost,0,1,2);adColumn=W('coluna anúncio',adColumn,0,1);crate=W('caixote',crate,0,2,3,A(1,0));dumpster=W('caçamba',dumpster,0,1,2,A(3,SW));wallLamp=W('arandela',wallLamp,0,2,3,A(1,0));pipeV=W('cano',pipeV,0,1,null,A(2,0));
 const pl0=planter;planter=(x0,z0,x1,z1)=>{PROPLOG.push(['floreira',(x0+x1)/2,(z0+z1)/2,0,SW,x1-x0,z1-z0]);return pl0(x0,z0,x1,z1);};const st0=stall;stall=(x0,x1,z,d)=>{PROPLOG.push(['barraca',(x0+x1)/2,z,0,SW,x1-x0,.6]);return st0(x0,x1,z,d);};}

/* ---------- interiores ---------- */
const wallFD=(x,z,ry)=>({map:ry===0?(u,d)=>[x+u,z+d]:ry===PI?(u,d)=>[x-u,z-d]:ry===PI/2?(u,d)=>[x+d,z-u]:(u,d)=>[x-d,z+u],ry});
/* Edifício Lumière: lobby que atravessa da rua para a praça, escada e apartamento no 1º andar com sacada para a praça */
{const L=LUM,x0=L.x0,x1=L.x1,z0=L.z0,z1=L.z1,G=.3,F1=3.8,F2=7.0,H=L.H,dx=1.5;
 bx(MAT.inwall,x0,F2,z0,x1,H,z1,3);col(x0,F2,z0,x1,H+3,z1);
 bx(MAT.stone,x1,0,z0,x1+.03,4.62,z1,2.4,1);col(x1,0,z0,x1+.03,F2,z1);// parede de pedra do lado da Passagem Coberta
 // paredes externas (colisão) com o vão das portas e da porta-janela da sacada
 col(x0,0,z0-.22,dx-.7,H,z0);col(dx+.7,0,z0-.22,x1,H,z0);col(dx-.7,2.7,z0-.22,dx+.7,H,z0);
 const bu0=-6+4.2-.645,bu1=-6+4.2+.645;col(x0,0,z1,bu0,H,z1+.22);col(bu0,0,z1,bu1,F1+.16,z1+.22);col(bu0,F1+.16+2.45,z1,bu1,H,z1+.22);col(bu1,0,z1,dx-.7,H,z1+.22);col(dx-.7,2.7,z1,dx+.7,H,z1+.22);col(dx+.7,0,z1,x1,H,z1+.22);
 flo(MAT.lobby,x0,z0,x1,z1,G,.6,1.6);
 sol(MAT.inwall,3.6,G,z0,x1,F1-.25,z1,3);// loja fechada a leste do lobby
 sol(MAT.inwall2,-.6,G,z0,-.4,F1-.25,-17.6,3);sol(MAT.inwall2,-.6,G,-16.2,-.4,F1-.25,z1,3);sol(MAT.inwall2,-.6,2.6,-17.6,-.4,F1-.25,-16.2,3);
 for(const z of[-17.6,-16.2])bx(MAT.wood,-.68,G,z-.06,-.32,2.66,z+.06,1);bx(MAT.wood,-.68,2.6,-17.66,-.32,2.68,-16.14,1);
 // escada (19 degraus) subindo para o norte junto à parede oeste
 const S0=-16.4,R=(F1-G)/19,T=.28;for(let k=1;k<=19;k++){sol(MAT.stone,x0,G,S0-k*T,-4.4,G+k*R,S0-(k-1)*T,1.2);bx(MAT.woodL,x0,G+k*R,S0-k*T-.02,-4.4,G+k*R+.03,S0-k*T+.04,1);}
 for(let k=0;k<=19;k+=2){const z=S0-k*T-.14,y=G+k*R;tc(MAT.iron,AT(-4.48,y,z),0,.48,0,.015,.96,5);}
 {const a=V3(-4.48,G+1.0,S0),b=V3(-4.48,F1+1.0,S0-19*T);const g=new THREE.CylinderGeometry(.03,.03,a.distanceTo(b),6);const m=new THREE.Matrix4().lookAt(a,b,V3(0,1,0)).multiply(new THREE.Matrix4().makeRotationX(PI/2));m.setPosition(a.clone().add(b).multiplyScalar(.5));geo(MAT.woodL,g,m);}
 // laje do 1º andar (piso de tacos, forro de gesso), com a abertura da escada
 const slab=(a,b,c,e)=>{bx(MAT.inwall,a,F1-.25,b,c,F1-.04,e,3,8|1|2|16|32);bx(MAT.parquet,a,F1-.04,b,c,F1,e,1.2,4);col(a,F1-.25,b,c,F1,e);};
 slab(-4.4,z0,x1,z1);slab(x0,z0,-4.4,S0-19*T);slab(x0,S0,-4.4,z1);
 const rl=(a,b,c,e)=>{bx(MAT.iron,a,F1+.98,b,c,F1+1.04,e,1);col(a,F1,b,c,F1+1.05,e);const L2=Math.max(c-a,e-b);for(let t=0;t<=L2;t+=.14){const px=c-a>e-b?a+t:a,pz=c-a>e-b?b:b+t;bx(MAT.iron,px-.01,F1,pz-.01,px+.01,F1+1,pz+.01,1);}};
 rl(-4.45,S0-19*T,-4.35,S0);rl(x0,S0-.05,-4.4,S0+.05);
 // forros, luminárias
 bx(MAT.inwall2,x0+.01,F1,z0,x0+.02,F2,z1,3,1);bx(MAT.inwall2,x1-.02,F1,z0,x1-.01,F2,z1,3,2);
 tc(MAT.lampE,AT(dx,0,-20.5),0,F1-.3,0,.25,.06,16);tc(MAT.lampE,AT(2,0,-20),0,F2-.08,0,.3,.06,16);pLight('#ffd6a0',1.0,9,dx,F1-.6,-20.5);pLight('#ffcf98',1.1,10,2,F2-.5,-20);
 // lobby: caixas de correio, banco, vaso
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){bx(MAT.brass,-.4,1.15+j*.26,-24.2+i*.42,-.34,1.37+j*.26,-23.84+i*.42,1);}
 {const L2=19*T,s=new THREE.Shape();s.moveTo(0,G);s.lineTo(L2,G);s.lineTo(L2,F1+.12);s.lineTo(0,G+R+.12);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false});g.rotateY(PI/2);geo(MAT.inwall2,g,AT(-4.4,0,S0));
  bx(MAT.woodL,-4.41,G,S0-L2,-4.35,G+.1,S0,1,1|4|16|32);}
 // apartamento: cozinha ao norte, sala ao sul (com sacada para a praça)
 const A=F1;sol(MAT.cream,1.2,A,z0+.05,7.6,A+.9,z0+.68,1);bx(MAT.trim,1.2,A+.9,z0+.05,7.6,A+.95,z0+.72,1);bx(MAT.cream,1.2,A+1.55,z0+.05,7.6,A+2.3,z0+.38,1);bx(MAT.chrome,4,A+.9,z0+.2,4.6,A+.96,z0+.55,1);
 sol(MAT.acM,6.95,A,z0+.75,7.65,A+1.95,z0+1.45,1);
 sol(MAT.wood,2.2,A+.72,-23.3,4.0,A+.77,-22.3,1);for(const[x,z]of[[2.4,-23.3],[3.8,-23.3],[2.4,-22.3],[3.8,-22.3]])bx(MAT.wood,x-.03,A,z-.03,x+.03,A+.72,z+.03,1);
 for(const[x,z,r]of[[2.7,-23.85,0],[3.5,-23.85,0],[2.7,-21.75,PI],[3.5,-21.75,PI]]){const M=AT(x,A,z,r);tb(MAT.wood,M,0,.45,0,.42,.04,.42);tb(MAT.wood,M,0,.7,-.2,.42,.5,.03);for(const sx of[-.18,.18])for(const sz of[-.18,.18])tb(MAT.wood,M,sx,.22,sz,.03,.45,.03);}
 bx(MAT.rug,1.4,A,-19.6,6.2,A+.012,-15.4,1.2,4);sol(MAT.sofa,2.4,A,-19.4,5.6,A+.45,-18.5,1);bx(MAT.sofa,2.4,A+.45,-19.4,5.6,A+.9,-19.1,1);for(const x of[2.4,5.3])bx(MAT.sofa,x,A+.45,-19.4,x+.3,A+.65,-18.5,1);
 for(const x of[3,4.2])bx(MAT.cushion,x,A+.45,-19.05,x+.6,A+.75,-18.9,1);sol(MAT.woodL,3.2,A+.38,-17.6,4.8,A+.43,-16.8,1);for(const[x,z]of[[3.3,-17.5],[4.7,-17.5],[3.3,-16.9],[4.7,-16.9]])bx(MAT.woodL,x-.025,A,z-.025,x+.025,A+.38,z+.025,1);
 sol(MAT.wood,7.55,A,-23,7.95,A+2.2,-19.6,1);for(let s=0;s<4;s++){bx(MAT.wood,7.5,A+.4+s*.5,-23,7.95,A+.43+s*.5,-19.6,1);for(let z=-22.9;z<-19.7;z+=.07+H2(s,(z*100)|0)*.05)bx(MAT.fruit[(H2(s,(z*31)|0)*5)|0],7.6,A+.43+s*.5,z,7.88,A+.43+s*.5+.32+H2((z*97)|0,s)*.1,z+.05,1);}
 tc(MAT.iron,AT(6.4,A,-16),0,.8,0,.02,1.6,6);tc(MAT.cream,AT(6.4,A,-16),0,1.65,0,.22,.3,12,.14);tc(MAT.concD,AT(-3.2,A,-15),0,.25,0,.25,.5,12,.2);geo(MAT.hedge,new THREE.IcosahedronGeometry(.42,1),AT(-3.2,A+.85,-15));
}
/* Boulangerie Aurora: salão com mesas, balcão com vitrine, prateleiras de pão, porta dos fundos para o pátio de serviço */
{const b=BAK,x0=b.x0,x1=b.x1,z0=b.z0,z1=b.z1,F=.2,TOP=b.gh;
 bx(MAT.inwall,x0,TOP,z0,x1,b.H,z1,3);col(x0,TOP,z0,x1,b.H+3,z1);
 col(x0-.32,0,z0,x0+.02,TOP,-2.8);col(x0-.32,0,-1.5,x0+.02,TOP,z1);col(x0-.32,2.42,-2.8,x0+.02,TOP,-1.5);
 flo(MAT.checker,x0,z0,x1,z1,F,.5,1.6);
 sol(MAT.subway,x1-.4,0,z0,x1,TOP,1.6,1.5);sol(MAT.subway,x1-.4,0,2.8,x1,TOP,z1,1.5);sol(MAT.subway,x1-.4,2.4,1.6,x1,TOP,2.8,1.5);
 bx(b.wallM,x1,0,z0,x1+.015,TOP,1.6,3,1);bx(b.wallM,x1,0,2.8,x1+.015,TOP,z1,3,1);bx(b.wallM,x1,2.4,1.6,x1+.015,TOP,2.8,3,1);bx(MAT.wood,x1+.02,F,1.6,x1+.06,2.35,2.25,1.2);for(const z of[1.6,2.8])bx(MAT.frame[1],x1-.45,F,z-.05,x1+.05,2.45,z+.05,1);
 for(const z of[z0,z1-.02]){bx(MAT.subway,x0,F,z,x1-.4,2.1,z+.02,1.5);bx(MAT.inwall2,x0,2.1,z,x1-.4,TOP,z+.02,3);}
 bx(MAT.wood,x0,TOP-.3,-3,x1,TOP,-2.6,1.2,8|16|32);bx(MAT.wood,x0,TOP-.3,1.6,x1,TOP,2.0,1.2,8|16|32);
 // balcão + vitrine + caixa
 sol(MAT.woodG,47.2,F,-6.6,48.2,1.12,1.4,1.2);bx(MAT.trim,47.1,1.12,-6.7,48.3,1.17,1.5,1);bx(MAT.glassT,47.22,1.17,-6.4,47.78,1.6,.5,1);bx(MAT.chrome,47.2,1.6,-6.42,47.8,1.62,.52,1);
 for(let z=-6.2;z<.4;z+=.26){geo(MAT.bread,new THREE.SphereGeometry(.07,6,4),AT(47.5,1.24,z,0,1.3,.6,1));geo(MAT.bread2,new THREE.TorusGeometry(.05,.025,4,7,PI),AT(47.4,1.22,z+.12,z,1,1,1));}
 tb(MAT.dark,AT(47.7,1.17,1.0,PI/2),0,.12,0,.36,.24,.3);tb(MAT.chrome,AT(47.7,1.17,1.0,PI/2),0,.28,-.05,.3,.1,.2);
 sol(MAT.woodL,x1-1.1,F,z0+.4,x1-.4,1.0,1.2,1.2);bx(MAT.trim,x1-1.15,1.0,z0+.4,x1-.4,1.04,1.2,1);tb(MAT.chrome,AT(x1-.75,1.04,-4.5,PI/2),0,.3,0,.6,.6,.45);tb(MAT.dark,AT(x1-.75,1.04,-4.5,PI/2),0,.25,.24,.4,.25,.05);
 for(let s=0;s<4;s++){const y=1.5+s*.5;bx(MAT.woodL,x1-.8,y,z0+.4,x1-.4,y+.04,1.0,1);for(let z=z0+.5;z<.9;z+=.3){const k=(s+((z*10)|0))%3;if(k===0)geo(MAT.bread,new THREE.SphereGeometry(.12,6,4),AT(x1-.6,y+.1,z,0,1,.65,1.4));else if(k===1)for(let q=0;q<3;q++)tc(MAT.bread2,AT(x1-.6,y+.06,z-.08+q*.08),0,0,0,.035,.5,6,null,0,PI/2);else geo(MAT.bread,new THREE.SphereGeometry(.1,8,6),AT(x1-.6,y+.09,z,0,1.2,.7,1.2));}}
 for(const z of[1.9,2.4]){tc(MAT.woodL,AT(46.6,F,z),0,.25,0,.22,.5,10,.25);for(let q=0;q<5;q++)tc(MAT.bread2,AT(46.6+Math.cos(q)*.08,F+.6,z+Math.sin(q)*.08),0,0,0,.03,.7,6,null,.25,.15*q);}
 for(const z of[-6.6,-4.6,.4,2.6])bistro(43.4,z,z,2,F);
 signPlane(wallFD(x0,z0+.03,0),7.2,3.15,2.3,.58,0,28);
 for(const[x,z]of[[44,-4.6],[44,2.5],[47.7,-4.5],[47.7,-.5],[50.5,-3]]){tc(MAT.iron,AT(x,0,z),0,TOP-.35,0,.006,.7,4);tc(MAT.ironG,AT(x,0,z),0,TOP-.78,0,.07,.2,12,.18);tc(MAT.lampE,AT(x,0,z),0,TOP-.89,0,.16,.02,12);}
 pLight('#ffc888',1.3,9,44.5,3.2,-2);pLight('#ffc888',1.2,9,49,3.2,-2.5);
 wallLamp(x1+.02,2.75,2.2,PI/2);pLight('#ffb870',.7,7,x1+.6,2.6,2.2);
}
/* Garagem Vesper (subsolo): rampa pela Rua do Mercado, escada para a praça, pilares, vagas, luz fria */
{const GF=-3.2,GC=-.45,X0=-6,X1=21.5,Z0=8,Z1=26,RX0=17,RX1=21.5;
 const S=S4;bx(S.wallM,12,4,14,22,S.H,26,3);col(12,4,14,22,S.H+3,26);sol(S.wallM,12,0,14,16.6,4,26,3);
 sol(MAT.conc,16.6,GC,14,17,4,26,3);sol(MAT.conc,21.5,GF,14,21.9,4,26,3);bx(S.wallM,21.9,0,14,22,4,26,3);col(21.9,0,14,22,4,26);sol(MAT.conc,16.6,GC,14,21.9,4,14.4,3);
 bx(MAT.conc,16.6,3.92,14,21.9,4,26,3,8);for(const z of[17,21,24.5])bx(MAT.tubeE,18.6,3.88,z,19.9,3.92,z+.12,1,8);
 // rampa
 RAMPS.push({x0:RX0,x1:RX1,z0:10,z1:Z1,y0:GF,y1:SW,ax:'z'});
 {const g=new THREE.BufferGeometry(),L=Math.hypot(Z1-10,SW-GF);g.setAttribute('position',new THREE.Float32BufferAttribute([RX0,GF,10,RX1,GF,10,RX1,SW,Z1,RX0,SW,Z1],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,(RX1-RX0)/3,0,(RX1-RX0)/3,L/3,0,L/3],2));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();geo(MAT.conc,g,new THREE.Matrix4());
  const ang=-Math.atan2(SW-GF,Z1-10);for(const x of[RX0+.1,RX1-.1])tb(MAT.yellow,new THREE.Matrix4(),x,(GF+SW)/2+.012,(10+Z1)/2,.12,.02,L,0,ang);
  for(let z=11;z<Z1;z+=1.2){const y=GF+(SW-GF)*(z-10)/(Z1-10);tb(MAT.dark,new THREE.Matrix4(),(RX0+RX1)/2,y+.01,z,RX1-RX0-.4,.015,.08,0,ang);}}
 for(const[a,b2,t]of[[13,16,-2.62],[16,19,-1.99],[19,22,-1.36],[22,26,-.74]])sol(MAT.concD,RX0,GF,a,RX1,t,b2,3,1|2|16|32);
 sol(MAT.conc,16.8,GF,16,17,GC,26,3);for(let z=11;z<16;z+=1.2)tc(MAT.yellow,AT(16.9,0,z),0,(GF+(SW-GF)*(z-10)/16)+.5,0,.04,1,6);
 // casca da garagem
 flo(MAT.concD,X0,Z0,X1,Z1,GF,.4,3);sol(MAT.conc,X0-.4,GF,Z0,X0,GC,Z1,3);sol(MAT.conc,X0,GF,Z0-.4,-5,GC,Z0,3);sol(MAT.conc,-2.5,GF,Z0-.4,X1,GC,Z0,3);sol(MAT.conc,X0,GF,Z1,16.8,GC,Z1+.4,3);
 bx(MAT.conc,X0,GC-.02,Z0,RX0,GC,14,3,8);bx(MAT.conc,RX0,GC-.02,Z0,21.9,GC,14,3,8);sol(MAT.conc,21.5,GF,Z0,21.9,GC,14,3);sol(MAT.conc,X0,GC,9,21.9,0,14,3,1|2|16|32);sol(MAT.conc,X0,GC,Z0,-5,0,9,3,1|2|16|32);sol(MAT.conc,-2.5,GC,Z0,21.9,0,9,3,1|2|16|32);sol(MAT.conc,X0,GC,14,16.6,0,Z1,3,8|1|2|16|32);
 for(const x of[-1.5,4.5,10.5])for(const z of[13.5,20.5]){sol(MAT.conc,x-.25,GF,z-.25,x+.25,GC,z+.25,1.5);for(let k=0;k<4;k++)bx(k%2?MAT.dark:MAT.yellow,x-.26,GF+k*.25,z-.26,x+.26,GF+k*.25+.25,z+.26,1);}
 for(let x=-1;x<16;x+=2.7){bx(MAT.white,x,GF,8.3,x+.1,GF+.01,13,1,4);bx(MAT.white,x,GF,21,x+.1,GF+.01,25.7,1,4);}
 bx(MAT.yellow,X0,GF,16.9,16,GF+.01,17.1,1,4);
 [[.35,10.7,PI/2,0],[3.05,10.7,PI/2,2],[8.45,10.7,-PI/2,3],[11.15,10.7,PI/2,6],[-1.0+.35,23.3,-PI/2,1],[4.4,23.3,PI/2,4],[9.8,23.3,-PI/2,5],[12.5,23.3,PI/2,7]].forEach(([x,z,r,c],i)=>car(x+1.0,z,r,c,i%3===1?1:0,true,GF));
 for(const x of[-3,2,7,12])for(const z of[11,17,23])bx(MAT.tubeE,x,GC-.08,z,x+1.2,GC-.04,z+.1,1,8);
 tc(MAT.red,AT(0,GC-.18,17.6),0,0,0,.05,28,8,null,0,PI/2);tc(MAT.concD,AT(0,GC-.25,12),0,0,0,.09,28,8,null,0,PI/2);
 pLight('#e6eeff',1.25,13,2,-1.0,17);pLight('#e6eeff',1.25,13,12,-1.0,17);
 signPlane(wallFD(X0,Z0+.03,0),4.65,-1.15,1.9,.48,0,22);signPlane(wallFD(RX0-.25,16.2,-PI/2),0,-1.1,.9,.9,0,24,1);
 // escada da garagem para a praça (18 degraus)
 for(let k=1;k<=18;k++){const zA=9-k*.2778,zB=9-(k-1)*.2778,top=GF+k*.186;sol(MAT.stone,-5,GF-.4,zA,-2.5,top,zB,1.2);}
 sol(MAT.conc,-5.4,GF,4,-5,SW,8,3);sol(MAT.conc,-2.5,GF,4,-2.1,SW,8,3);sol(MAT.conc,-5,GF,3.6,-2.5,SW,4,3);
 const rail=(a,b,c,e)=>{bx(MAT.iron,a,SW+1.0,b,c,SW+1.06,e,1);bx(MAT.iron,a,SW+.5,b,c,SW+.54,e,1);col(a,SW,b,c,SW+1.08,e);const L2=Math.max(c-a,e-b);for(let t=0;t<=L2+.01;t+=1.25){const px=c-a>e-b?a+t:(a+c)/2,pz=c-a>e-b?(b+e)/2:b+t;bx(MAT.iron,px-.025,SW,pz-.025,px+.025,SW+1.06,pz+.025,1);}};
 rail(-5.08,4,-4.98,9);rail(-2.52,4,-2.42,9);rail(-5.08,8.98,-2.42,9.08);
}
/* ---------- distribuição dos objetos ---------- */
// Rua dos Apartamentos (base azul) e a junção com a Rua Estreita
[[24,0,0],[31,PI,2,1],[38,0,5]].forEach(([x,r,c,t])=>car(x,-36.85,r,c,t||0));car(50.5,-36.85,PI,3,2);[[26.3,PI,4,1],[31,0,1,1],[42.5,PI,6]].forEach(([x,r,c,t])=>car(x,-33.15,r,c,t||0));
for(const x of[22,34,46])lampStreet(x,-39.3,-PI/2);for(const x of[30.4,45])lampStreet(x,-30.7,PI/2);for(const x of[30.8,42.2])treePit(x,-39),tree(x,-39,.85);
{const M=AT(20.2,SW,-32.5);tb(MAT.awn[1],M,0,1.25,0,2.6,2.5,2);tb(MAT.dark,M,0,2.6,0,3,.12,2.4);tb(MAT.poster,M,0,1.4,-1.02,2.2,1.6,.02);col(18.9,SW,-33.5,21.5,SW+2.66,-31.5);}
bin(26.4,-30.6);bin(44,-39.4);
// Rua Estreita: estreita, de pedra, com o Lumière no meio
car(15,-28.2,0,6,1,true,SW);car(-9.5,-32.9,PI,1,1,true,SW);bike(4.4,-27.5,0);bike(6.3,-27.5,PI);postbox(-1.6,-27.6,0);bin(-12.5,-33.5);bin(9.5,-33.5);
for(const x of[-10,2,16])wallLamp(x,3.5,-33.8,0);for(const x of[-3,12])wallLamp(x,3.5,-27.2,PI);
// Largo do Poço
{const M=AT(-27,SW,-33.5);tc(MAT.stone,M,0,.45,0,1.15,.9,20);tc(MAT.water,M,0,.82,0,.98,.02,20);for(const s of[-1,1])tb(MAT.wood,M,s*1.05,1.4,0,.12,2,.12);tb(MAT.tiles,M,0,2.45,0,2.6,.12,1.6);col(-28.15,SW,-34.65,-25.85,SW+.9,-32.35);}
bench(-31.5,-37.2,0);bench(-26,-37.2,0);treePit(-31,-30);tree(-31,-30,.95);treePit(-28.75,-38.1);tree(-28.75,-38.1,.8);lampClassic(-27,-29.2);
for(const[x,z]of[[-33.4,-36],[-20.6,-35]])pLight('#ffb870',.6,9,x,3.4,z);
// Beco Antigo
for(const z of[-20,-2,16-12])wallLamp(-33.72,3.4+(Math.abs(z)<6?.9:0),z,PI/2);for(const z of[-23,-11,6])wallLamp(-30.28,3.3+(Math.abs(z)<6?.9:0),z,-PI/2);pLight('#ffb870',.9,10,-32,3.6,-12);
dumpster(-32.95,-20.5,PI/2);
for(const[z,y,z2]of[[-25.5,9,-22.5],[-15,12,-12],[-5,13,-7],[5,12,7.5]]){pipeV(-33.85,z,0,y);pipeV(-30.12,z2,0,y-1);}
tc(MAT.rust,AT(-33.9,0,-9),0,2.65,0,.045,38,8,null,PI/2);
for(const[z,y]of[[-22,7.6],[-12.5,8.2],[3.5,9]])cable(V3(-33.8,y,z),V3(-30.2,y-.4,z+1.6),.45);
// Pátio das Lavadeiras
{tb(MAT.stone,AT(-29.5,SW,15),0,.4,0,2.2,.8,1.2);col(-30.6,SW,14.4,-28.4,SW+.8,15.6);tb(MAT.water,AT(-29.5,SW,15),0,.78,0,2,.02,1);
 for(const[a,b]of[[[-33.8,4.2,12],[-22.2,4.2,13]],[[-33.8,4.4,18],[-22.2,4.4,19.5]]]){cable(V3(...a),V3(...b),.35);for(let k=1;k<6;k++){const t=k/6,x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t,y=a[1]-.35*4*t*(1-t)-.05;tb(pick([MAT.curtain,MAT.awn[0],MAT.awn[2],MAT.white]),AT(x,y-.45,z),0,0,0,.8,.9,.02);}}
 treePit(-25,18.5);tree(-25,18.5,.8);bench(-23,11.5,-PI/2);
 for(const[x,z]of[[-33.6,13],[-22.4,20]])wallLamp(x,3.3,z,x<-28?PI/2:-PI/2);pLight('#ffb870',.7,10,-28,3.6,16);}
// Rua do Mercado (base vermelha)
[[-44,0,2],[-36,PI,0],[-28,0,6,1]].forEach(([x,r,c,t])=>car(x,35.1,r,c,t||0));[[-41,PI,7],[-25,0,3,1]].forEach(([x,r,c,t])=>car(x,29.15,r,c,t||0));
stall(-38,-33,26.65,1);stall(-31,-26,37.35,-1);for(const x of[-46,-32,-22])lampStreet(x,27.3,-PI/2);for(const x of[-40,-26])lampStreet(x,36.7,PI/2);
postbox(-21,26.6,PI);
// trecho estreito do mercado, com chicanes
car(-12,30.9,0,4,1,true,SW);stall(-9,-5,31.4,-1);bike(6,26.4,0);bike(6.9,26.4,0);bin(8.5,26.5);bin(27,28.6);
{const M=AT(22,SW,26.7);tc(MAT.iron,M,0,.55,0,.08,1.1,8);tb(MAT.white,M,-1.6,1.2,0,3.2,.08,.08,0,0,-.5);for(let k=0;k<4;k++)tb(MAT.red,M,-.4-k*.8,1.24,0,.3,.085,.085,0,0,-.5);col(21.9,SW,26.6,22.1,SW+1.2,26.8);}
for(const x of[16.6,22.3])bollard(x,26.5);for(const x of[-15,0,13])wallLamp(x,3.4,31.8,PI);
// Praça Vesper: fonte, árvores, bancos, luminárias, café
{const cx=1,cz=0,M=AT(cx,SW,cz),fs=MAT.stone.clone();fs.side=THREE.DoubleSide;
 geo(fs,new THREE.LatheGeometry([[3.88,.05],[4.62,.05],[4.66,.47],[4.5,.58],[3.98,.58],[3.9,.5],[3.86,.1]].map(p=>new THREE.Vector2(p[0],p[1])),56),M);
 geo(MAT.concD,new THREE.CircleGeometry(3.9,40).rotateX(-PI/2),AT(cx,SW+.08,cz));geo(MAT.water,new THREE.CircleGeometry(3.9,48).rotateX(-PI/2),AT(cx,SW+.38,cz));
 geo(fs,new THREE.LatheGeometry([[.001,0],[.8,0],[.8,.32],[.52,.44],[.38,1.4],[.52,1.5],[1.62,1.6],[1.68,1.7],[1.52,1.78],[.32,1.8],[.26,2.6],[.92,2.68],[.95,2.78],[.2,2.82],[.14,3.4],[.24,3.5],[.001,3.62]].map(p=>new THREE.Vector2(p[0],p[1])),40),M);
 geo(MAT.water,new THREE.CircleGeometry(1.48,32).rotateX(-PI/2),AT(cx,SW+1.72,cz));geo(MAT.water,new THREE.CircleGeometry(.84,24).rotateX(-PI/2),AT(cx,SW+2.74,cz));
 const fall=MAT.water.clone();fall.opacity=.35;geo(fall,new THREE.CylinderGeometry(1.64,1.72,1.3,40,1,true),AT(cx,SW+1.05,cz));geo(fall,new THREE.CylinderGeometry(.96,1.02,.9,32,1,true),AT(cx,SW+2.3,cz));
 for(let i=0;i<24;i++){const a=i/24*PI*2,x=cx+Math.cos(a)*4.27,z=cz+Math.sin(a)*4.27;col(x-.42,0,z-.42,x+.42,SW+.58,z+.42);}col(cx-3.6,0,cz-3.6,cx+3.6,SW+.36,cz+3.6);col(cx-.8,0,cz-.8,cx+.8,SW+3.6,cz+.8);}
for(const[x,z,s]of[[-10,-10,1],[12,-10.5,.9],[10,10.5,1],[-9,11,1.05],[20,10.5,.95],[-18,4,1]]){treePit(x,z);tree(x,z,s);}
for(const a of[PI/4,PI/2+.3,PI+PI/4,-PI/4]){const x=1+Math.cos(a)*7.4,z=Math.sin(a)*7.4;bench(x,z,Math.atan2(1-x,-z));}
for(const[x,z]of[[-21.3,-13.3],[-21.3,7.3],[-7.5,-13.2],[13.2,-13.2],[23.3,-5.3],[23.3,13.3],[-13.3,13.3]])lampClassic(x,z);
lampClassic(-20,-11,SW+1.5);lampClassic(-20,-5,SW+1.5);
adColumn(-12,4.5);
for(const[x,z]of[[17.5,-4.6],[20,-4.6],[14.6,-11.5],[14.6,-8.8]])bistro(x,z,x+z,2);parasol(18.8,-4.4);parasol(14.4,-10.2);
for(const x of[5.2,6.1,7.0])bike(x,12.95,PI/2);bin(-3.5,-13.3);
planter(-21.6,-3.6,-19.4,-2.4);
// Travessa do Relógio
for(const[x,z]of[[-13.7,-25],[-9.3,-16]])wallLamp(x,3.4,z,x<-11?PI/2:-PI/2);pLight('#ffb870',.6,9,-13,3.4,-19);
// Pátio das Glicínias: pérgola com trepadeira
{for(const[x,z]of[[21.2,-24.8],[26.8,-24.8],[21.2,-18.2],[26.8,-18.2]]){tc(MAT.iron,AT(x,SW,z),0,1.4,0,.06,2.8,8);col(x-.07,SW,z-.07,x+.07,SW+2.8,z+.07);}
 for(const z of[-24.8,-21.5,-18.2])tb(MAT.wood,AT(24,SW+2.86,z),0,0,0,6,.12,.12);for(const x of[21.2,24,26.8])tb(MAT.wood,AT(x,SW+2.98,-21.5),0,0,0,.12,.12,7);
 for(let k=0;k<26;k++)geo(MAT.leaf,new THREE.IcosahedronGeometry(rr(.45,.8),0),AT(rr(21,27),SW+rr(3,3.4),rr(-25,-18)));
 bench(22.4,-21.5,PI/2);bench(25.6,-21.5,-PI/2);planter(20.4,-25.6,27.6,-25.2);pLight('#ffcf90',.8,10,24,2.6,-21.5);}

// Rua do Café
bistro(27,-1.6,.3,2);bistro(30,1.6,.9,2);parasol(28.5,0);for(const z of[-2.6,2.6])planter(33.05,z-.3,33.95,z+.3);
// Rua Saint-Clair (comercial)
[[32.9,-24,PI/2,0],[32.9,-15,-PI/2,1],[39.1,-19,PI/2,4,1]].forEach(([x,z,r,c,t])=>car(x,z,r,c,t||0));
for(const z of[-20])lampStreet(30.8,z,0);for(const z of[-12,-27])lampStreet(41.2,z,PI);bike(41.55,-24,PI/2);bin(30.65,-14.6);
bistro(40.4,-6.2,.3,2);bistro(40.2,1.9,.9,2);{const M=AT(40.3,SW,-4.4,PI/2);tb(MAT.dark,M,0,.55,.12,.6,1,.03,0,.2);tb(MAT.dark,M,0,.55,-.12,.6,1,.03,0,-.2);col(40,SW,-4.75,40.6,SW+1,-4.05);}
bench(41,10,-PI/2);planter(34.4,17,35.2,22);bin(37.4,30);car(39.5,28,PI/2,2,1,true,SW);for(const z of[-6,10,19,31])wallLamp(z===10?41.8:34.2,3.4,z,z===10?-PI/2:PI/2);
// corredor de serviço
dumpster(54.35,-14,PI/2);crate(52.6,SW,-3.4,.05);crate(52.6,SW+.4,-3.35,-.08);crate(52.6,SW,-4.1,.1);bike(52.35,-6.5,PI/2);for(const z of[-24,-10])pipeV(52.15,z,0,12,MAT.zinc);pLight('#d8e4ff',.5,8,53.5,3.2,-20);
/* ---------- regiões, bases e API ---------- */
/* cobertura nas ruas compridas: quebra a linha de tiro direta para dentro das bases e dá onde se esconder no meio */
car(-33,29.25,0,2,2);
const ZONES=[{n:'BASE AZUL',x0:44,x1:56,z0:-40,z1:-30,y0:-1,y1:40,k:1},{n:'BASE VERMELHA',x0:-56,x1:-44,z0:26,z1:38,y0:-1,y1:40,k:1},{n:'GARAGEM VESPER',x0:-6.5,x1:22,z0:3.5,z1:26.5,y0:-6,y1:-.6,k:.12},{n:'BOULANGERIE AURORA',x0:42,x1:52,z0:-8,z1:4,y0:-1,y1:4.2,k:.3},{n:'EDIFÍCIO LUMIÈRE',x0:-6,x1:8,z0:-27,z1:-14,y0:-1,y1:7,k:.3},
 {n:'BECO ANTIGO',x0:-34,x1:-30,z0:-28,z1:10,y0:-1,y1:40,k:.7},{n:'BECO ANTIGO',x0:-30,x1:-22,z0:-2,z1:2,y0:-1,y1:40,k:.6},{n:'LARGO DO POÇO',x0:-34,x1:-14,z0:-39,z1:-28,y0:-1,y1:40,k:.85},
 {n:'PÁTIO DAS LAVADEIRAS',x0:-34,x1:-22,z0:4,z1:26,y0:-1,y1:40,k:.8},{n:'TRAVESSA DO RELÓGIO',x0:-17,x1:-9,z0:-27,z1:-14,y0:-1,y1:40,k:.75},{n:'PASSAGEM COBERTA',x0:8,x1:11,z0:-27,z1:-14,y0:-1,y1:40,k:.6},
 {n:'PÁTIO DAS GLICÍNIAS',x0:20,x1:30,z0:-30,z1:-3,y0:-1,y1:40,k:.85},{n:'PRAÇA VESPER',x0:-22,x1:24,z0:-14,z1:14,y0:-1,y1:40,k:1},{n:'RUA DO CAFÉ',x0:24,x1:34,z0:-3,z1:3,y0:-1,y1:40,k:1},
 {n:'CORREDOR DA PADARIA',x0:52,x1:56,z0:-30,z1:4,y0:-1,y1:40,k:.9},{n:'RUA SAINT-CLAIR',x0:30,x1:56,z0:-30,z1:32,y0:-1,y1:40,k:1},{n:'RUA ESTREITA',x0:-14,x1:18,z0:-35,z1:-27,y0:-1,y1:40,k:1},{n:'RUA DOS APARTAMENTOS',x0:-14,x1:56,z0:-40,z1:-27,y0:-1,y1:40,k:1},{n:'RUA DO MERCADO',x0:-56,x1:34,z0:14,z1:38,y0:-1,y1:40,k:1}];
const zoneAt=(x,y,z)=>{for(const Z of ZONES)if(x>=Z.x0&&x<=Z.x1&&z>=Z.z0&&z<=Z.z1&&y>=Z.y0&&y<=Z.y1)return Z;return null;};
const SPAWNS={A:[[50,-35.5],[50,-33],[47.5,-34.2],[52.5,-35.8],[52.5,-32.8]].map(([x,z])=>({x,y:0,z,yaw:PI/2})),B:[[-50,31],[-50,33.5],[-47.5,32.2],[-52.5,30.6],[-52.5,34]].map(([x,z])=>({x,y:SW,z,yaw:-PI/2}))};
/* placas de rua: o nome que a gente usa pra chamar posição, na parede perto das esquinas (2,5 m) */
buildGrid();
const PLN=['Rua dos Apartamentos','Rua Estreita','Largo do Poço','Beco Antigo','Pátio das Lavadeiras','Rua do Mercado','Praça Vesper','Travessa do Relógio','Passagem Coberta','Pátio das Glicínias','Rua do Café','Rua Saint-Clair','Corredor da Padaria','Base Azul','Base Vermelha'];
const plTex=canvasTex(1024,512,(g,w,h)=>{g.fillStyle='#10213f';g.fillRect(0,0,w,h);PLN.forEach((t,i)=>{const x=(i%4)*256,y=Math.floor(i/4)*64,bg=i===13?'#2457c8':i===14?'#b8262b':'#1b3f86';
 g.fillStyle=bg;g.fillRect(x+2,y+2,252,60);g.strokeStyle='rgba(244,244,236,.95)';g.lineWidth=3;g.strokeRect(x+7,y+7,242,50);g.fillStyle='#f4f4ec';g.textAlign='center';g.textBaseline='middle';
 let fs=30;g.font='700 '+fs+'px Arial,Helvetica,sans-serif';while(g.measureText(t).width>222&&fs>16){fs--;g.font='700 '+fs+'px Arial,Helvetica,sans-serif';}g.fillText(t,x+128,y+33);});});
MAT.plaque=ST({map:plTex,roughness:.35,metalness:.1,envMapIntensity:.8,alphaTest:.01,polygonOffset:true,polygonOffsetFactor:-1});MAT.plaque.name='plaque';
const PLC=[],segD=(x,z,S)=>{const ax=S.b[0]-S.a[0],az=S.b[1]-S.a[1],L2=ax*ax+az*az||1,t=clamp(((x-S.a[0])*ax+(z-S.a[1])*az)/L2,0,1);return Math.hypot(S.a[0]+ax*t-x,S.a[1]+az*t-z);};
for(const r of OPEN){const[,x0,z0,x1,z1]=r;
 const CP=[];for(const[ax,az,bx_,bz,dx,dz]of[[x0,z0+.3,x1,z0+.3,0,-1],[x0,z1-.3,x1,z1-.3,0,1],[x0+.3,z0,x0+.3,z1,-1,0],[x1-.3,z0,x1-.3,z1,1,0]]){const L=Math.hypot(bx_-ax,bz-az),us=[.85,L-.85];if(L>=6)us.push(L/2);if(L>=14)us.push(L/4,L*3/4);
  for(const u of us)CP.push([ax+(bx_-ax)*u/L,az+(bz-az)*u/L,dx,dz]);}
 for(const[px,pz,dx,dz]of CP){
  const gy=groundAt(px,pz,2,.45);if(gy<-.5||gy>1.2)continue;const y=gy+3.25,d=[dx,0,dz],t=ray([px,y,pz],d,1.2);if(t>.8)continue;
  let flat=true;for(const[l,h]of[[-.5,0],[.5,0],[0,-.3],[0,.3]]){const tt=ray([px+(dz?l:0),y+h,pz+(dx?l:0)],d,1.2);if(Math.abs(tt-t)>.04){flat=false;break;}}if(!flat)continue;
  const hx=px+dx*t,hz=pz+dz*t;let off=.03,shop=false;for(const S of FACESEG)if(segD(hx,hz,S)<.08){if(S.shop)shop=true;else off=.28;}if(shop)continue;
  const Z=zoneAt(hx-dx*.6,gy+.5,hz-dz*.6);if(!Z)continue;const k=PLN.findIndex(q=>q.toUpperCase()===Z.n);if(k<0)continue;
  PLC.push({x:hx,z:hz,y,dx,dz,k,off,vis:ray([hx-dx*.05,y,hz-dz*.05],[-dx,0,-dz],40)});}}
PLC.sort((a,b)=>b.vis-a.vis);const PLS=[],perName={};
for(const p of PLC){const n=perName[p.k]||0;if(n>=3||p.vis<2.8)continue;if(PLS.some(q=>(q.k===p.k&&Math.hypot(q.x-p.x,q.z-p.z)<14)||Math.hypot(q.x-p.x,q.z-p.z)<2))continue;PLS.push(p);perName[p.k]=n+1;}
for(const p of PLS){const g=new THREE.PlaneGeometry(1,.25),uv=g.attributes.uv,c=p.k%4,rw=Math.floor(p.k/4),u0=c/4,u1=(c+1)/4,v1=1-rw/8,v0=1-(rw+1)/8;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)>.5?u1:u0,uv.getY(i)>.5?v1:v0);
 const ry=Math.atan2(-p.dx,-p.dz),o=p.off;geo(MAT.plaque,g,AT(p.x-p.dx*(o+.026),p.y,p.z-p.dz*(o+.026),ry));geo(MAT.iron,new THREE.BoxGeometry(1.04,.29,.025),AT(p.x-p.dx*(o+.0125),p.y,p.z-p.dz*(o+.0125),ry));}
/* bases pintadas no asfalto: letra grande e moldura na cor da equipe */
const bdTex=canvasTex(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.scale(.5,.5);[['A','BASE AZUL','#3a6fe0'],['B','BASE VERMELHA','#d23a36']].forEach(([L,t,c],i)=>{g.save();g.translate(i*512,0);g.strokeStyle=c;g.fillStyle=c;
 g.lineWidth=16;g.strokeRect(22,22,468,468);g.font='900 300px Arial,Helvetica,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(L,256,330);g.font='800 50px Arial,Helvetica,sans-serif';g.fillText(t,256,440);
 g.globalCompositeOperation='destination-out';let q=91+i*7;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let k=0;k<900;k++){g.globalAlpha=.2+r()*.6;g.beginPath();g.arc(r()*512,r()*512,.6+r()*2.4,0,7);g.fill();}g.restore();});});
MAT.baseDecal=ST({map:bdTex,alphaTest:.45,roughness:.75,envMapIntensity:.4,polygonOffset:true,polygonOffsetFactor:-2});MAT.baseDecal.name='baseDecal';MAT.baseDecal.userData.noCast=true;
for(const[x,z,ry,h,sz]of[[50.2,-34.05,PI/2,0,3.6],[-50,32.1,-PI/2,1,4.4]]){const g=new THREE.PlaneGeometry(sz,sz).rotateX(-PI/2),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,(uv.getX(i)>.5?.5:0)+h*.5);geo(MAT.baseDecal,g,AT(x,groundAt(x,z,1,.45)+.02,z,ry));}
MAT.rail.userData.noCast=true;MAT.sign.userData.noCast=true;
let tris=0;const MESHES=[];for(const[k,b]of BAT){const m=b.m;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));
 g.setIndex(b.c>65000?new THREE.Uint32BufferAttribute(b.i,1):new THREE.Uint16BufferAttribute(b.i,1));g.computeBoundingSphere();tris+=b.i.length/3;const ms=new THREE.Mesh(g,m);ms.castShadow=!m.userData.noCast&&!m.transparent;ms.receiveShadow=true;ms.matrixAutoUpdate=false;ms.updateMatrix();ms.userData.det=b.det;ms.userData.isMap=true;scene.add(ms);MESHES.push(ms);}
const nMeshes=BAT.size;BAT.clear();buildGrid();

/* malha de navegação dos bots (nível da rua e térreos; garagem e andares de cima ficam de fora) */
function buildNav(){const cs=.5,x0=-56,z0=-52,W=224,H=208,Y=new Float32Array(W*H),OK=new Uint8Array(W*H);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=x0+(i+.5)*cs,z=z0+(j+.5)*cs,g=groundAt(x,z,1.25,.45);if(g<-.6||g>1.7)continue;let free=true;
  for(const c of near(x,z,.5)){if(c.b[1]<=g+.46||c.a[1]>=g+1.75)continue;const cx=clamp(x,c.a[0],c.b[0]),cz=clamp(z,c.a[2],c.b[2]);if((x-cx)**2+(z-cz)**2<.36*.36){free=false;break;}}
  if(free){OK[j*W+i]=1;Y[j*W+i]=g;}}
 return{cs,x0,z0,W,H,Y,OK};}
let baked=false;function bake(){if(baked)return;baked=true;const S=SUN;for(const m of MESHES){const g=m.geometry,N=g.attributes.normal,n=N.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){const nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i),d=Math.max(0,nx*S.x+ny*S.y+nz*S.z),a=.4+.24*(ny*.5+.5),l=.66*d;c[i*3]=a*.95+l;c[i*3+1]=a*.98+l*.86;c[i*3+2]=a*1.04+l*.7;}g.setAttribute('color',new THREE.BufferAttribute(c,3));}}
return{props:PROPLOG,doors:DOORS,open:OPEN,layout:LAYOUT,meshes:MESHES,bake,ray,rayN:RAYN,buildNav,sun,sky,colliders:COL,ramps:RAMPS,groundAt,collide,headAt,zoneAt,spawns:SPAWNS,sunDir:SUN.clone(),lights:PL,stats:{tris,meshes:nMeshes,colliders:COL.length},
 update(t,cp){sky.position.copy(cp);}};
};
