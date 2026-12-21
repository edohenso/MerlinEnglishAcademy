const fs = require('fs');
const h = fs.readFileSync('english_vocabulario_2000.html', 'utf8');
const js = h.match(/<script>([\s\S]*?)<\/script>/)[1];

// ¿Cuántos ]; seguidos?
console.log('CIERRES ]; :', (js.match(/\n\];/g) || []).length);

const arr = h.match(/const PALABRAS = \[([\s\S]*?)\n\];/)[1];
const objs = [...arr.matchAll(/\{[^{}]*\}/g)].map(m => m[0]);
console.log('OBJETOS:', objs.length);

let mojibake = 0, spanEjemplo = 0, spanTraduccion = 0, emptyFields = 0;
const malos = [];
objs.forEach((o, i) => {
  const get = re => { const m = o.match(re); return m ? m[1] : ''; };
  const word = get(/palabra_ingles:"([^"]*)"/);
  const pron = get(/pronunciacion:"([^"]*)"/);
  const es = get(/traduccion_espanol:"([^"]*)"/);
  const eEn = get(/ejemplo_ingles:"([^"]*)"/);
  const eEs = get(/traduccion_ejemplo:"([^"]*)"/);
  let flags = [];
  if (/[\uFFFD\u0400-\u04FF\u0510-\u052F]/.test(o)) flags.push('mojibake');
  // español dentro del ejemplo EN (vocales con tilde, ñ)
  if (/[áéíóúñÁÉÍÓÚÑ¿¡]/.test(eEn)) flags.push('es-en-ejemplo');
  if (/[\uFFFD]/.test(es + pron)) flags.push('es-mojibake-trad');
  if (!pron || !es || !eEn || !eEs) flags.push('vacio');
  if (flags.length) {
    mojibake += flags.includes('mojibake') ? 1 : 0;
    spanEjemplo += flags.includes('es-en-ejemplo') ? 1 : 0;
    if (flags.some(f => f !== 'es-en-ejemplo')) spanTraduccion++;
    if (malos.length < 15) malos.push((i + 1) + ': ' + word + ' [' + flags.join('+') + ']');
  }
});
console.log('\nCON MOJIBAKE (caracteres rotos):', mojibake);
console.log('EJEMPLO INGLES CON ESPAÑOL DENTRO:', spanEjemplo);
console.log('PRIMEROS AFECTADOS:');
malos.forEach(m => console.log(' ', m));
// distribución por nivel de los afectados
const niveles = {};
objs.forEach(o => {
  const lvl = (o.match(/nivel:"(\w+)"/) || [])[1];
  if (/[\uFFFD]/.test(o) || /[áéíóúñ¿¡]/.test((o.match(/ejemplo_ingles:"([^"]*)"/) || ['', ''])[1])) {
    niveles[lvl] = (niveles[lvl] || 0) + 1;
  }
});
console.log('\nAFECTADOS POR NIVEL:', JSON.stringify(niveles));
