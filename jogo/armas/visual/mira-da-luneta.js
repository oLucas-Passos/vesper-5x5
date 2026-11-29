/* Mira de luneta em TELA CHEIA (sniper): segurando o botão direito, a tela vira a luneta, com zoom de verdade
   e a sensibilidade do mouse acompanhando o zoom. A rodinha do mouse troca entre 8x e 4x enquanto mira.
   Arquivo: jogo/armas/visual/mira-da-luneta.js (desenho da luneta: #lun no index.html, visual em estilos/hud/vida-municao-e-mira.css)
   Quais armas usam: as que têm luneta com zoom 6x ou mais (hoje, a Sniper de ferrolho). */
'use strict';
for(const w of WEAP)if(w.scope&&w.scope.zoom>=6)w.scope.full=true;
const LUN={on:false,niv:1,el:document.getElementById('lun'),z:document.getElementById('lunZ')};
const lunZoom=()=>CW.scope.zoom*(LUN.niv?1:.5);
function lunTick(){const on=!!(CW&&CW.scope&&CW.scope.full&&ST.ads>.82&&me.alive&&!paused);
 if(on!==LUN.on){LUN.on=on;LUN.el.hidden=!on;document.getElementById('xh').style.visibility=on?'hidden':'';if(on){nz(2500,.05,.05,'bandpass');}}
 if(on)setText(LUN.z,Math.round(lunZoom())+'x');}
function lunNivel(){LUN.niv^=1;tone(LUN.niv?1100:800,.05,.04,'square');}
