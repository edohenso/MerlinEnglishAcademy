const fs = require('fs');
const filePath = 'C:\\Users\\Rodrigo\\Documents\\Default Project\\english learning project\\english_vocabulario_2000.html';
const content = fs.readFileSync(filePath, 'utf8');
const lines = content.split('\n');
const header = lines.slice(0, 2139).join('\n');
const footerStart = lines.findIndex((l, i) => i > 2140 && l.trim() === '];');
const footer = lines.slice(footerStart).join('\n');

const w = [];
const seen = new Set();
function add(en, pr, es, cat, exEn, exEs) {
  const key = en.toLowerCase();
  if (seen.has(key)) return;
  seen.add(key);
  w.push({en, pr, es, cat, exEn, exEs});
}

// Will be populated by data file
const dataFile = fs.readFileSync('C:\\Users\\Rodrigo\\Documents\\Default Project\\english learning project\\words.txt', 'utf8');
dataFile.split('\n').forEach(line => {
  line = line.trim();
  if (!line || line.startsWith('#')) return;
  const parts = line.split('|');
  if (parts.length >= 6) {
    add(parts[0], parts[1], parts[2], parts[3], parts[4], parts[5]);
  }
});

function nivel(i) {
  if (i <= 1000) return 'A1';
  if (i <= 1500) return 'A2';
  return 'B1';
}

let arr = 'const PALABRAS = [\n';
w.forEach((word, i) => {
  const n = nivel(i + 1);
  const esc = s => s.replace(/"/g, '\\"');
  arr += `{id:${i+1},palabra_ingles:"${esc(word.en)}",pronunciacion:"${esc(word.pr)}",traduccion_espanol:"${esc(word.es)}",categoria:"${word.cat}",nivel:"${n}",ejemplo_ingles:"${esc(word.exEn)}",traduccion_ejemplo:"${esc(word.exEs)}"}`;
  arr += ',\n';
});
arr += '];\n';

const output = header + '\n' + arr + '\n' + footer;
fs.writeFileSync(filePath, output, 'utf8');
console.log(`Written ${w.length} words to file`);
