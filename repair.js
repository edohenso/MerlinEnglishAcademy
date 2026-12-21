const fs = require('fs');
const FILE = 'english_vocabulario_2000.html';
let html = fs.readFileSync(FILE, 'utf8');

// ── 1. CORREGIR DOBLE ]; ──
const before = html;
html = html.replace(/(\n\];)(\s*\n\s*)+(\n\];)/, '$1');
console.log('DOBLE ]; ELIMINADO:', html !== before ? 'SÍ' : 'NO (no estaba o patrón distinto)');

// ── 2. EJEMPLOS CONTAMINADOS → DATOS BUENOS ──
const FIXES = {
  "moss": ["Green moss covers the old stones.", "El musgo verde cubre las piedras viejas."],
  "syrup": ["I take cough syrup when I have a cold.", "Tomo jarabe para la tos cuando estoy resfriado."],
  "whiskey": ["He ordered a glass of whiskey.", "Pidió un vaso de whiskey."],
  "lagoon": ["We swam in a crystal-clear lagoon.", "Nadamos en una laguna cristalina."],
  "lion": ["The lion is the king of the jungle.", "El león es el rey de la selva."],
  "pig": ["The pig lives on the farm.", "El cerdo vive en la granja."],
  "anecdote": ["Grandpa told us a funny anecdote.", "El abuelo nos contó una anécdota divertida."],
  "hierarchy": ["She rose quickly through the company hierarchy.", "Ascendió rápido en la jerarquía de la empresa."],
  "colonialism": ["The country finally left colonialism behind.", "El país finalmente dejó atrás el colonialismo."],
  "consul": ["The consul helped us with the documents.", "El cónsul nos ayudó con los documentos."],
  "consulate": ["You can get the visa at the consulate.", "Puedes obtener la visa en el consulado."],
  "deportation": "The judge suspended the deportation.|El juez suspendió la deportación.",
  "diplomat": ["The diplomat solved the crisis with dialogue.", "El diplomático resolvió la crisis con diálogo."],
  "disarmament": ["Both nations signed a disarmament treaty.", "Ambas naciones firmaron un tratado de desarme."],
  "emancipation": ["The emancipation proclamation changed history.", "La proclamación de emancipación cambió la historia."],
  "empathy": ["Nurses need empathy to care for patients.", "Las enfermeras necesitan empatía para cuidar pacientes."],
  "empire": ["The Roman Empire lasted for centuries.", "El Imperio romano duró siglos."],
  "endorsement": ["The product became famous thanks to celebrity endorsements.", "El producto se hizo famoso gracias a aprobaciones de celebridades."],
  "enrollment": ["Enrollment for the course closes on Friday.", "La inscripción al curso cierra el viernes."],
  "genocide": ["The museum honors the victims of the genocide.", "El museo honra a las víctimas del genocidio."],
  "geopolitics": ["Oil is central to modern geopolitics.", "El petróleo es central en la geopolítica moderna."],
  "governance": ["Good governance attracts foreign investment.", "La buena gobernanza atrae inversión extranjera."],
  "homage": ["The song pays homage to old jazz.", "La canción rinde homenaje al jazz antiguo."],
  "imperialism": ["Historians still debate the effects of imperialism.", "Los historiadores aún debaten los efectos del imperialismo."],
  "indictment": ["The grand jury returned an indictment.", "El gran jurado emitió una acusación formal."],
  "inequality": ["Education helps reduce income inequality.", "La educación ayuda a reducir la desigualdad de ingresos."],
  "insurgency": ["The government struggled to contain the insurgency.", "El gobierno luchó por contener la insurgencia."],
  "intervention": ["Early intervention prevents bigger problems.", "La intervención temprana evita problemas mayores."]
};

const arrMatch = html.match(/const PALABRAS = \[([\s\S]*?)\n\];/);
if (!arrMatch) { console.log('ERROR: no se encontró el array'); process.exit(1); }

let fixedCount = 0;
const newArr = arrMatch[1].replace(/\{[^{}]*\}/g, o => {
  const w = (o.match(/palabra_ingles:"([^"]*)"/) || [])[1];
  const f = w && FIXES[w];
  if (!f) return o;
  const exEn = Array.isArray(f) ? f[0] : f.split('|')[0];
  const exEs = Array.isArray(f) ? f[1] : f.split('|')[1];
  fixedCount++;
  return o.replace(/(ejemplo_ingles:")([^\"]*)(\"\s*,\s*traduccion_ejemplo:")([^\"]*)("\s*})/, `$1${exEn}$3${exEs}$5`);
});
console.log('EJEMPLOS CORREGIDOS:', fixedCount);

html = html.slice(0, arrMatch.index) + 'const PALABRAS = [' + newArr + '\n];' + html.slice(arrMatch.index + arrMatch[0].length);
fs.writeFileSync(FILE, html);

// ── 3. VALIDACIÓN COMPLETA ──
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
fs.writeFileSync('C:/Users/Rodrigo/AppData/Local/Temp/opencode/_vocab_check.js', js);
console.log('\nCIERRES ]; AHORA:', (js.match(/\n\];/g) || []).length);

try {
  new Function(js);
  console.log('SINTAXIS DEL SCRIPT: OK ✓');
} catch (e) {
  console.log('SINTAXIS DEL SCRIPT: ERROR ->', e.message);
}
