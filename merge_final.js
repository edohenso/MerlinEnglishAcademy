const fs = require('fs');
const src = 'C:/Users/Rodrigo/Documents/Default Project/ruso learning project/ruski_vocabulario_2000.html';
const dst = 'C:/Users/Rodrigo/Documents/Default Project/english learning project/english_vocabulario_2000.html';

console.log('Reading source...');
const r = fs.readFileSync(src, 'utf8');

// Extract CSS
const cssStart = r.indexOf('<style>') + '<style>'.length;
const cssEnd = r.indexOf('</style>');
const css = r.substring(cssStart, cssEnd);

// Extract HTML body
const htmlStart = r.indexOf('</style>') + '</style>'.length;
const htmlEnd = r.indexOf('<script>');
let htmlBody = r.substring(htmlStart, htmlEnd);

// Extract JS
const jsStart = r.indexOf('<script>') + '<script>'.length;
const jsEnd = r.indexOf('</script>');
const js = r.substring(jsStart, jsEnd);

// Get functions part (after PALABRAS array)
const palabrasEnd = js.indexOf('];', 1) + 2;
let jsFuncs = js.substring(palabrasEnd);

// Load existing words
const existingWords = require('./extra_words.js');
const existingWords2 = require('./extra_words2.js');
const existingWords3 = require('./extra_words3.js');
const existingWords4 = require('./extra_words4.js');
const allExtraWords = [...existingWords, ...existingWords2, ...existingWords3, ...existingWords4];
console.log('Extra words loaded:', allExtraWords.length);

// Load base words from gen_final.js
const genContent = fs.readFileSync('./gen_final.js', 'utf8');
const wordsStartIdx = genContent.indexOf('const words = [') + 'const words = ['.length;
const wordsEndIdx = genContent.indexOf('];', wordsStartIdx);
const wordsStr = genContent.substring(wordsStartIdx, wordsEndIdx);

// Parse base words - handle both formats
const baseWordsData = [];
const regex2 = /\[\"([^\"]+)\",\"([^\"]+)\",\"([^\"]+)\",\"([^\"]+)\",\"([^\"]*)\",(\"([^\"]+)\",\"([^\"]+)\"\])/g;
let m2;
while ((m2 = regex2.exec(wordsStr)) !== null) {
  baseWordsData.push([m2[1], m2[2], m2[3], m2[4], m2[5] || 'A1', m2[7], m2[8]]);
}
console.log('Base words loaded:', baseWordsData.length);

// Combine and deduplicate - extra words take priority
const seen = new Set();
const finalWords = [];
for (const w of allExtraWords) {
  if (!seen.has(w[0])) {
    seen.add(w[0]);
    finalWords.push(w);
  }
}
for (const w of baseWordsData) {
  if (!seen.has(w[0])) {
    seen.add(w[0]);
    finalWords.push(w);
  }
}
console.log('Total unique words:', finalWords.length);

// Generate PALABRAS JavaScript
let palabrasJs = 'const PALABRAS = [\n';
finalWords.forEach((w, i) => {
  const comma = i < finalWords.length - 1 ? ',' : '';
  palabrasJs += `{id:${i+1},palabra_ingles:"${w[0]}",pronunciacion:"${w[1]}",traduccion_espanol:"${w[2]}",categoria:"${w[3]}",nivel:"${w[4]||'A1'}",ejemplo_ingles:"${w[5]}",traduccion_ejemplo:"${w[6]}"}` + comma + '\n';
});
palabrasJs += '];\n';

// Modify HTML body for English
let htmlEn = htmlBody
  .replace(/Ruski Vocabulary 2000/g, 'English Vocabulary 2000')
  .replace(/palabras rusas mÃ¡s utilizadas/g, 'palabras en inglÃ©s mÃ¡s utilizadas')
  .replace(/palabra rusa o en espaÃ±ol/g, 'palabra en inglÃ©s o en espaÃ±ol')
  .replace(/palabra rusa/g, 'palabra en inglÃ©s')
  .replace(/Escribe la palabra rusa/g, 'Escribe la palabra en inglÃ©s')
  .replace(/Escribe en ruso/g, 'Escribe en inglÃ©s')
  .replace(/palabras rusas frecuentes/g, 'palabras en inglÃ©s frecuentes')
  .replace(/ru-RU/g, 'en-US')
  .replace(/rusa/g, 'ingles')
  .replace(/\u042f/g, '');

// Modify JS functions for English
let jsEn = jsFuncs
  .replace(/rv_visto/g, 'ev_visto')
  .replace(/rv_aprend/g, 'ev_aprend')
  .replace(/rv_dific/g, 'ev_dific')
  .replace(/palabra_rusa/g, 'palabra_ingles')
  .replace(/ejemplo_ruso/g, 'ejemplo_ingles')
  .replace(/Russian/g, 'English')
  .replace(/ruso/g, 'inglÃ©s');

// Assemble final HTML
const doctype = r.substring(0, r.indexOf('<style>'));
const finalHtml = doctype + '<style>' + css + '</style>' + htmlEn + '\n<script>\n' + palabrasJs + '\n' + jsEn + '\n</script>\n</body>\n</html>';

console.log('Writing output...');
fs.writeFileSync(dst, finalHtml);
console.log('Done! Output size:', fs.statSync(dst).size);
console.log('Total words:', finalWords.length);
