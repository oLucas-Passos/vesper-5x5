// Junta os arquivos de src/mapa em vesper.js (o mapa que o index.html carrega).
// Uso: node build-mapa.js
const fs=require('fs'),path=require('path');
const ordem=['a_core.js','b_world.js','c_build.js','d_blocks.js','e_props.js','f_interiors.js','g_place.js'];
const out=ordem.map(f=>fs.readFileSync(path.join(__dirname,'src','mapa',f),'utf8')).join('');
fs.writeFileSync(path.join(__dirname,'vesper.js'),out);
console.log('vesper.js gerado ('+out.length+' bytes)');
