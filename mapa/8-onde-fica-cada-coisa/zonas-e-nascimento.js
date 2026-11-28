// Nomes das áreas (aparecem embaixo do minimapa) e pontos de nascimento das bases — mapa/8-onde-fica-cada-coisa/zonas-e-nascimento.js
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
