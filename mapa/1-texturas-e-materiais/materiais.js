// Materiais do mapa (cada cor/textura usada nos prédios, ruas e objetos) — mapa/1-texturas-e-materiais/materiais.js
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
