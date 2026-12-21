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
  // tokens de la traducción española (palabras > 3 letras, sin paréntesis)
  const esTokens = es.toLowerCase().replace(/\([^)]*\)/g, '').split(/[,\s]+/).filter(t => t.length > 3 && !/^(el|la|los|las|un|una|de|que|para|por|muy|ser|estar)$/.test(t));
  // ¿algún token español aparece en el ejemplo EN?
  const hit = esTokens.find(t => new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(eEn));
  if (hit) bad.push({ id: i + 1, word, es, eEn, hit });
});
console.log('EJEMPLOS CONTAMINADOS:', bad.length);
bad.slice(0, 40).forEach(b => console.log(` ${b.id}: ${b.word} | ej: "${b.eEn}" (hit: ${b.hit})`));
if (bad.length > 40) {
  console.log('... y', bad.length - 40, 'más');
  console.log('IDS TAIL:', bad.slice(30).map(b => b.id).join(','));
}
