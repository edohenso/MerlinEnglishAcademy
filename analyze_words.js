const fs = require('fs');
const html = fs.readFileSync('english_vocabulario_2000.html', 'utf8');
const m = html.match(/const PALABRAS = \[([\s\S]*?)\n\];/);
if (!m) { console.log('NO MATCH'); process.exit(1); }
const re = /palabra_ingles:"([^"]+)"/g;
let words = [], x;
while ((x = re.exec(m[1]))) words.push(x[1]);
console.log('TOTAL:', words.length);
console.log('FIRST30:', words.slice(0, 30).join(','));
const top = ['the','be','to','of','and','a','in','that','have','I','it','for','not','on','with','he','as','you','do','at','this','but','his','by','from','they','we','say','her','she','or','an','will','my','one','all','would','there','their','what','so','up','out','if','about','who','get','which','go','me','when','make','can','like','time','no','just','him','know','take','people','into','year','your','good','some','could','them','see','other','than','then','now','look','only','come','its','over','think','also','back','after','use','two','how','our','work','first','well','way','even','new','want','because','any','these','give','day','most','us','find','here','thing','many','those','tell','very','own','may','still','should','long','much','need','each','great','right','big','high','old','different','small','large','next','early','young','important','few','public','bad','same','able','last','never','again','place','world','month','week','hand','part','case','company','system','program','question','government','number','night','point','home','water','room','mother','area','money','story','fact','lot','study','book','eye','job','word','business','issue','side','kind','head','house','service','friend','father','power','hour','game','line','end','member','law','car','city','community','name','president','team','minute','idea','body','information','parent','face','others','level','office','door','health','person','art','war','history','party','result','change','morning','reason','research','girl','guy','moment','air','teacher','force','education','food','state','family','group','country','problem','school','student','development','class','field','market','street','report','plan','rate','dog','control','form','media','picture','land','wife','building','age','paper','music','river','center','experience','value','role','summer','model','color','century'];
const lower = new Set(words.map(w => w.toLowerCase()));
const missing = top.filter(t => !lower.has(t.toLowerCase()));
console.log('MISSING (' + missing.length + '):', missing.join(','));
// check duplicates
const seen = new Set(); const dups = new Set();
for (const w of words) { const k = w.toLowerCase(); if (seen.has(k)) dups.add(w); seen.add(k); }
console.log('DUPLICATES (' + dups.size + '):', [...dups].join(','));
