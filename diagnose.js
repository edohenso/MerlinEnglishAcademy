const fs = require('fs');
const h = fs.readFileSync('english_vocabulario_2000.html', 'utf8');

// 1. Extraer bloques <script>
const scripts = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
console.log('BLOQUES SCRIPT:', scripts.length);
scripts.forEach((s, i) => {
  try {
    new Function(s);
    console.log(`  script ${i}: SINTAXIS OK (${s.length} chars)`);
  } catch (e) {
    console.log(`  script ${i}: ERROR ->`, e.message);
    // localizar línea aproximada
  }
});

const js = scripts.join('\n');

// 2. Funciones definidas en el JS
const defs = new Set();
for (const m of js.matchAll(/function\s+([A-Za-z_$][\w$]*)\s*\(/g)) defs.add(m[1]);
for (const m of js.matchAll(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:function|\()/g)) defs.add(m[1]);
console.log('\nFUNCIONES DEFINIDAS:', [...defs].sort().join(', '));

// 3. Funciones referenciadas por atributos on* del HTML
const htmlOnly = h.replace(/<script>[\s\S]*?<\/script>/g, '');
const called = new Set();
for (const m of htmlOnly.matchAll(/on[a-z]+\s*=\s*"([a-zA-Z_$][\w$]*)\s*\(/g)) called.add(m[1]);
console.log('\nFUNCIONES EN onclick/on*:', [...called].sort().join(', '));
const missing = [...called].filter(c => !defs.has(c));
console.log('FALTAN DEFINICIÓN:', missing.length ? missing.join(', ') : 'NINGUNA');

// 4. Restos de la versión rusa en el JS
for (const pat of ['vozRu', "\\$\\('rusa'\\)", 'palabra_rusa', 'ejemplo_ruso', 'ru-RU']) {
  const n = (js.match(new RegExp(pat, 'g')) || []).length;
  if (n) console.log(`RESTO RUSO en JS: ${pat} x${n}`);
}

// 5. IDs usados con $('...') y comprobar que existen en el HTML
const idsHtml = new Set([...htmlOnly.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
const idsJs = new Set([...js.matchAll(/\$\('([^']+)'\)/g)].map(m => m[1]));
const faltanIds = [...idsJs].filter(id => !idsHtml.has(id));
console.log('\nIDs USADOS EN JS SIN ELEMENTO HTML:', faltanIds.length ? faltanIds.join(', ') : 'NINGUNO');

// 6. addEventListener al final
const lastChunk = js.slice(-1500);
console.log('\n--- ÚLTIMAS LÍNEAS DEL SCRIPT ---');
lastChunk.split('\n').filter(l => l.trim()).slice(-12).forEach(l => console.log(' ', l.trim()));
