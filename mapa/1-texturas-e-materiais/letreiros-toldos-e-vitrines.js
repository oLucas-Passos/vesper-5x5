// Toldos listrados, grades, vitrines iluminadas e o atlas de letreiros das lojas — mapa/1-texturas-e-materiais/letreiros-toldos-e-vitrines.js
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

