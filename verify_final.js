const fs = require('fs');
const h = fs.readFileSync('english_vocabulario_2000.html', 'utf8');
const f = h.match(/Datos:[^<]*/);
console.log('FOOTER:', f ? f[0].trim() : 'no encontrado');
const arr = h.match(/const PALABRAS = \[([\s\S]*?)\n\];/)[1];
const objs = arr.match(/\{[^{}]*\}/g);
console.log('TOTAL:', objs.length);
[0, 99, 999, 1499, 2174].forEach(i => {
  const o = objs[i];
  console.log((i + 1) + ':', o.match(/palabra_ingles:"([^"]+)"/)[1], '|', o.match(/nivel:"(\w+)"/)[1], '|', o.match(/traduccion_espanol:"([^"]*)"/)[1].slice(0, 30));
});
