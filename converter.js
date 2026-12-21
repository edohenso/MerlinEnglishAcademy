const fs = require('fs');
const src = 'C:/Users/Rodrigo/Documents/Default Project/ruso learning project/ruski_vocabulario_2000.html';
const dst = 'C:/Users/Rodrigo/Documents/Default Project/english learning project/english_vocabulario_2000.html';

console.log('Reading source...');
const r = fs.readFileSync(src, 'utf8');
console.log('Source length:', r.length);

// Extract parts
const cssStart = r.indexOf('<style>') + '<style>'.length;
const cssEnd = r.indexOf('</style>');
const css = r.substring(cssStart, cssEnd);

const htmlStart = r.indexOf('</style>') + '</style>'.length;
const htmlEnd = r.indexOf('<script>');
const htmlBody = r.substring(htmlStart, htmlEnd);

const jsStart = r.indexOf('<script>') + '<script>'.length;
const jsEnd = r.indexOf('</script>');
const js = r.substring(jsStart, jsEnd);

// Split JS into word data and functions
const palabrasEnd = js.indexOf('];', 1) + 2;
const jsFuncs = js.substring(palabrasEnd);

console.log('CSS length:', css.length);
console.log('HTML body length:', htmlBody.length);
console.log('JS functions length:', jsFuncs.length);

// Generate English word data
const words = require('./english_words.js');

let palabrasJs = 'const PALABRAS = [\n';
words.forEach((w, i) => {
  const comma = i < words.length - 1 ? ',' : '';
  palabrasJs += `{id:${i+1},palabra_ingles:"${w[0]}",pronunciacion:"${w[1]}",traduccion_espanol:"${w[2]}",categoria:"${w[3]}",nivel:"${w[4]||'A1'}",ejemplo_ingles:"${w[5]}",traduccion_ejemplo:"${w[6]}"}` + comma + '\n';
});
palabrasJs += '];\n';

// Modify HTML body for English
let htmlEn = htmlBody
  .replace(/Ruski Vocabulary 2000/g, 'English Vocabulary 2000')
  .replace(/palabras rusas más utilizadas/g, 'palabras en inglés más utilizadas')
  .replace(/palabra rusa o en español/g, 'palabra en inglés o en español')
  .replace(/palabra rusa/g, 'palabra en inglés')
  .replace(/Escribe la palabra rusa/g, 'Escribe la palabra en inglés')
  .replace(/Escribe en ruso/g, 'Escribe en inglés')
  .replace(/palabras rusas frecuentes/g, 'palabras en inglés frecuentes')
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
  .replace(/ruso/g, 'inglés');

// Assemble final HTML
const doctype = r.substring(0, r.indexOf('<style>'));
const finalHtml = doctype + '<style>' + css + '</style>' + htmlEn + '\n<script>\n' + palabrasJs + '\n' + jsEn + '\n</script>\n</body>\n</html>';

console.log('Writing output...');
fs.writeFileSync(dst, finalHtml);
console.log('Done! Output size:', fs.statSync(dst).size);
