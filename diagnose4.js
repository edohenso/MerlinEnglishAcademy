const fs = require('fs');
const h = fs.readFileSync('english_vocabulario_2000.html', 'utf8');
const arr = h.match(/const PALABRAS = \[([\s\S]*?)\n\];/)[1];
const objs = [...arr.matchAll(/\{[^{}]*\}/g)].map(m => m[0]);

let bad = [];
objs.forEach((o, i) => {
  const get = re => { const m = o.match(re); return m ? m[1] : ''; };
  const word = get(/palabra_ingles:"([^"]*)"/);
  const es = get(/traduccion_espanol:"([^"]*)"/);
  const eEn = get(/ejemplo_ingles:"([^"]*)"/);
  const eEs = get(/traduccion_ejemplo:"([^"]*)"/);
  const esTokens = es.toLowerCase().replace(/\([^)]*\)/g, '').split(/[,\s]+/).filter(t => t.length > 3);
  const hits = esTokens
    .filter(t => t !== word.toLowerCase())
    .filter(t => new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(eEn));
  const tieneTildes = /[áéíóúñÁÉÍÓÚÑ¿¡]/.test(eEn);
  if (hits.length || tieneTildes) bad.push({ id: i + 1, word, pron: get(/pronunciacion:"([^"]*)"/), es, eEn, eEs });
});
console.log('CONTAMINACIÓN REAL:', bad.length);
bad.forEach(b => console.log(` ${b.id}: ${b.word} [${b.pron}] | "${b.eEn}" / "${b.eEs}"`));
