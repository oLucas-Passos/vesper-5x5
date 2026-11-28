// Texturas procedurais do mapa (pedra, reboco, asfalto, calçada, madeira...) — mapa/1-texturas-e-materiais/texturas.js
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
