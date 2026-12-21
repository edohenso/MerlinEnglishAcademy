const fs = require('fs');
const FILE = 'english_vocabulario_2000.html';

// [word, IPA, español, categoria, ejemplo EN, ejemplo ES] — solo faltantes
const NEW = {
  "the": ["ðə","el, la, los, las","conversacion","The cat is on the table.","El gato está sobre la mesa."],
  "be": ["biː","ser, estar","verbos","I want to be a doctor.","Quiero ser médico."],
  "to": ["tuː","a, para","conversacion","I go to school every day.","Voy a la escuela todos los días."],
  "of": ["ʌv","de","conversacion","A cup of coffee, please.","Una taza de café, por favor."],
  "and": ["ænd","y","conversacion","Bread and butter.","Pan y mantequilla."],
  "a": ["ə","un, una","conversacion","I have a dog.","Tengo un perro."],
  "in": ["ɪn","en, dentro de","conversacion","The keys are in the drawer.","Las llaves están en el cajón."],
  "that": ["ðæt","ese, esa, que","conversacion","I like that song.","Me gusta esa canción."],
  "have": ["hæv","tener","verbos","I have two sisters.","Tengo dos hermanas."],
  "I": ["aɪ","yo","conversacion","I am a student.","Soy estudiante."],
  "it": ["ɪt","ello, eso","conversacion","It is cold today.","Hoy hace frío."],
  "for": ["fɔːr","para, por","conversacion","This gift is for you.","Este regalo es para ti."],
  "not": ["nɒt","no","conversacion","I do not understand.","No entiendo."],
  "on": ["ɒn","sobre, en","conversacion","The book is on the desk.","El libro está sobre el escritorio."],
  "with": ["wɪð","con","conversacion","Come with me.","Ven conmigo."],
  "he": ["hiː","él","conversacion","He is my brother.","Él es mi hermano."],
  "as": ["æz","como","conversacion","She works as a nurse.","Ella trabaja como enfermera."],
  "you": ["juː","tú, usted","conversacion","You are very kind.","Eres muy amable."],
  "do": ["duː","hacer","verbos","Do your homework every day.","Haz tus tareas todos los días."],
  "at": ["æt","en, a","conversacion","We meet at the station.","Nos encontramos en la estación."],
  "this": ["ðɪs","este, esta","conversacion","This is my favorite book.","Este es mi libro favorito."],
  "but": ["bʌt","pero","conversacion","I like tea, but not coffee.","Me gusta el té, pero no el café."],
  "his": ["hɪz","su (de él)","conversacion","His car is red.","Su coche es rojo."],
  "by": ["baɪ","por, junto a","conversacion","We traveled by train.","Viajamos en tren."],
  "from": ["frɒm","de, desde","conversacion","She is from Mexico.","Ella es de México."],
  "they": ["ðeɪ","ellos, ellas","conversacion","They live in Madrid.","Ellos viven en Madrid."],
  "we": ["wiː","nosotros","conversacion","We are good friends.","Somos buenos amigos."],
  "say": ["seɪ","decir","verbos","Say your name, please.","Di tu nombre, por favor."],
  "her": ["hɜːr","su (de ella)","conversacion","Her dress is blue.","Su vestido es azul."],
  "she": ["ʃiː","ella","conversacion","She is a doctor.","Ella es médica."],
  "or": ["ɔːr","o","conversacion","Do you want tea or coffee?","¿Quieres té o café?"],
  "an": ["ən","un, una","conversacion","She ate an apple.","Se comió una manzana."],
  "will": ["wɪl","(futuro)","conversacion","I will call you tomorrow.","Te llamaré mañana."],
  "my": ["maɪ","mi, mis","conversacion","My house is small.","Mi casa es pequeña."],
  "one": ["wʌn","uno","conversacion","I need one more ticket.","Necesito un boleto más."],
  "all": ["ɔːl","todo, todos","conversacion","All students passed the exam.","Todos los estudiantes aprobaron el examen."],
  "would": ["wʊd","(condicional)","conversacion","I would like some water.","Querría algo de agua."],
  "there": ["ðer","ahí, allí, hay","conversacion","There is a park near my house.","Hay un parque cerca de mi casa."],
  "their": ["ðer","su (de ellos)","conversacion","Their garden is beautiful.","Su jardín es hermoso."],
  "what": ["wɒt","qué","conversacion","What is your name?","¿Cómo te llamas?"],
  "so": ["soʊ","así que, tan","conversacion","It was so hot yesterday.","Hacía tanto calor ayer."],
  "up": ["ʌp","arriba","conversacion","Stand up, please.","Ponte de pie, por favor."],
  "out": ["aʊt","fuera","conversacion","Let's go out tonight.","Salgamos esta noche."],
  "if": ["ɪf","si","conversacion","If it rains, we stay home.","Si llueve, nos quedamos en casa."],
  "about": ["əˈbaʊt","acerca de, sobre","conversacion","We talked about the movie.","Hablamos sobre la película."],
  "who": ["huː","quién","conversacion","Who is at the door?","¿Quién está en la puerta?"],
  "get": ["ɡet","obtener, conseguir","verbos","I get emails every day.","Recibo correos todos los días."],
  "which": ["wɪtʃ","cuál","conversacion","Which color do you prefer?","¿Qué color prefieres?"],
  "go": ["ɡoʊ","ir","verbos","I go to work by bus.","Voy al trabajo en autobús."],
  "me": ["miː","me, mí","conversacion","Give me the pen.","Dame el bolígrafo."],
  "when": ["wen","cuando","conversacion","When does the store open?","¿Cuándo abre la tienda?"],
  "make": ["meɪk","hacer, fabricar","verbos","I make breakfast every morning.","Preparo el desayuno cada mañana."],
  "can": ["kæn","poder","verbos","Can you swim?","¿Sabes nadar?"],
  "like": ["laɪk","gustar, como","conversacion","I like chocolate ice cream.","Me gusta el helado de chocolate."],
  "time": ["taɪm","tiempo, hora","tiempo","What time is it?","¿Qué hora es?"],
  "no": ["noʊ","no","conversacion","No problem.","Sin problema."],
  "just": ["dʒʌst","solo, justamente","conversacion","I just arrived home.","Acabo de llegar a casa."],
  "him": ["hɪm","le, lo","conversacion","I saw him at the park.","Lo vi en el parque."],
  "know": ["noʊ","saber, conocer","verbos","I know the answer.","Sé la respuesta."],
  "take": ["teɪk","tomar, llevar","verbos","Take your umbrella.","Lleva tu paraguas."],
  "people": ["ˈpiːpəl","gente, personas","sustantivos","Many people live in cities.","Mucha gente vive en ciudades."],
  "into": ["ˈɪntuː","dentro de","conversacion","She walked into the room.","Ella entró en la habitación."],
  "year": ["jɪr","año","tiempo","Happy New Year!","¡Feliz año nuevo!"],
  "your": ["jʊr","tu, tus","conversacion","What is your phone number?","¿Cuál es tu número de teléfono?"],
  "good": ["ɡʊd","bueno","adjetivos","This is a good restaurant.","Este es un buen restaurante."],
  "some": ["sʌm","algunos, algo de","conversacion","I need some help.","Necesito algo de ayuda."],
  "could": ["kʊd","podría","conversacion","Could you help me?","¿Podrías ayudarme?"],
  "them": ["ðem","los, les","conversacion","I invited them to dinner.","Los invité a cenar."],
  "see": ["siː","ver","verbos","I see the mountains from here.","Veo las montañas desde aquí."],
  "other": ["ˈʌðər","otro, otra","conversacion","The other door is open.","La otra puerta está abierta."],
  "than": ["ðæn","que (comparativo)","conversacion","She runs faster than me.","Ella corre más rápido que yo."],
  "then": ["ðen","entonces, luego","conversacion","First eat, then sleep.","Primero come, luego duerme."],
  "now": ["naʊ","ahora","conversacion","Now is the perfect moment.","Ahora es el momento perfecto."],
  "look": ["lʊk","mirar","verbos","Look at that sunset!","¡Mira esa puesta de sol!"],
  "only": ["ˈoʊnli","solamente, solo","conversacion","Only two tickets left.","Solo quedan dos entradas."],
  "come": ["kʌm","venir","verbos","Come to my party.","Ven a mi fiesta."],
  "its": ["ɪts","su (de una cosa)","conversacion","The dog wagged its tail.","El perro movió su cola."],
  "over": ["ˈoʊvər","sobre, por encima","conversacion","The plane flew over the city.","El avión voló sobre la ciudad."],
  "think": ["θɪŋk","pensar, creer","verbos","I think it will rain.","Creo que va a llover."],
  "also": ["ˈɔːlsoʊ","también","conversacion","She also speaks French.","Ella también habla francés."],
  "back": ["bæk","espalda, atrás","cuerpo","Sit in the back of the car.","Siéntate en la parte trasera del coche."],
  "after": ["ˈæftər","después de","conversacion","We rest after lunch.","Descansamos después del almuerzo."],
  "use": ["juːz","usar, utilizar","verbos","Use a pencil to write.","Usa un lápiz para escribir."],
  "two": ["tuː","dos","conversacion","I have two cats.","Tengo dos gatos."],
  "how": ["haʊ","cómo","conversacion","How are you today?","¿Cómo estás hoy?"],
  "our": ["aʊr","nuestro","conversacion","Our team won the match.","Nuestro equipo ganó el partido."],
  "work": ["wɜːrk","trabajar, trabajo","trabajo","I work in a hospital.","Trabajo en un hospital."],
  "first": ["fɜːrst","primero","conversacion","She was the first to arrive.","Ella fue la primera en llegar."],
  "well": ["wel","bien","conversacion","She sings very well.","Ella canta muy bien."],
  "way": ["weɪ","camino, manera","viajes","Which is the fastest way?","¿Cuál es el camino más rápido?"],
  "even": ["ˈiːvn","incluso","conversacion","Even children can do it.","Incluso los niños pueden hacerlo."],
  "new": ["nuː","nuevo","adjetivos","I bought a new phone.","Compré un teléfono nuevo."],
  "want": ["wɑːnt","querer","verbos","I want a glass of water.","Quiero un vaso de agua."],
  "because": ["bɪˈkɔːz","porque","conversacion","I stayed home because it rained.","Me quedé en casa porque llovió."],
  "any": ["ˈeni","alguno, cualquier","conversacion","Is there any milk left?","¿Queda algo de leche?"],
  "these": ["ðiːz","estos, estas","conversacion","These apples are fresh.","Estas manzanas están frescas."],
  "give": ["ɡɪv","dar","verbos","Give me five minutes.","Dame cinco minutos."],
  "day": ["deɪ","día","tiempo","Every day is a gift.","Cada día es un regalo."],
  "most": ["moʊst","la mayoría, más","conversacion","Most people like music.","A la mayoría le gusta la música."],
  "us": ["ʌs","nos, nosotros","conversacion","She told us a story.","Nos contó una historia."],
  "find": ["faɪnd","encontrar","verbos","I can't find my keys.","No encuentro mis llaves."],
  "here": ["hɪr","aquí","conversacion","Come here, please.","Ven aquí, por favor."],
  "thing": ["θɪŋ","cosa","sustantivos","Health is the most important thing.","La salud es la cosa más importante."],
  "many": ["ˈmeni","muchos","conversacion","Many thanks for your help.","Muchas gracias por tu ayuda."],
  "those": ["ðoʊz","esos, esas","conversacion","Those shoes are expensive.","Esos zapatos son caros."],
  "tell": ["tel","contar, decir","verbos","Tell me the truth.","Dime la verdad."],
  "very": ["ˈveri","muy","conversacion","The exam was very easy.","El examen fue muy fácil."],
  "own": ["oʊn","propio","conversacion","I have my own room.","Tengo mi propia habitación."],
  "may": ["meɪ","poder (posibilidad)","conversacion","May I come in?","¿Puedo pasar?"],
  "should": ["ʃʊd","debería","conversacion","You should rest more.","Deberías descansar más."],
  "much": ["mʌtʃ","mucho","conversacion","Thank you very much.","Muchas gracias."],
  "need": ["niːd","necesitar","verbos","I need a coffee.","Necesito un café."],
  "each": ["iːtʃ","cada","conversacion","Each student has a book.","Cada estudiante tiene un libro."],
  "great": ["ɡreɪt","genial, estupendo","adjetivos","We had a great time.","Lo pasamos genial."],
  "right": ["raɪt","correcto, derecha","adjetivos","Your answer is right.","Tu respuesta es correcta."],
  "big": ["bɪɡ","grande","adjetivos","New York is a big city.","Nueva York es una ciudad grande."],
  "old": ["oʊld","viejo, antiguo","adjetivos","My grandfather is very old.","Mi abuelo es muy mayor."],
  "small": ["smɔːl","pequeño","adjetivos","They live in a small village.","Viven en un pueblo pequeño."],
  "large": ["lɑːrdʒ","grande, amplio","adjetivos","The living room is large.","La sala de estar es amplia."],
  "next": ["nekst","próximo, siguiente","tiempo","See you next week.","Nos vemos la próxima semana."],
  "young": ["jʌŋ","joven","adjetivos","She looks very young.","Ella se ve muy joven."],
  "important": ["ɪmˈpɔːrtnt","importante","adjetivos","Health is important.","La salud es importante."],
  "few": ["fjuː","pocos","conversacion","Few students failed.","Pocos estudiantes reprobaron."],
  "bad": ["bæd","malo","adjetivos","That news is bad.","Esa noticia es mala."],
  "same": ["seɪm","mismo","adjetivos","We take the same bus.","Tomamos el mismo autobús."],
  "able": ["ˈeɪbəl","capaz","adjetivos","I am able to swim.","Soy capaz de nadar."],
  "last": ["læst","último","adjetivos","This is the last question.","Esta es la última pregunta."],
  "never": ["ˈnevər","nunca","conversacion","I never drink soda.","Nunca bebo refrescos."],
  "again": ["əˈɡen","otra vez, de nuevo","conversacion","Please say that again.","Por favor, di eso otra vez."],
  "place": ["pleɪs","lugar","viajes","This is my favorite place.","Este es mi lugar favorito."],
  "world": ["wɜːrld","mundo","sustantivos","She wants to travel the world.","Quiere viajar por el mundo."],
  "month": ["mʌnθ","mes","tiempo","February is a short month.","Febrero es un mes corto."],
  "week": ["wiːk","semana","tiempo","I work five days a week.","Trabajo cinco días a la semana."],
  "hand": ["hænd","mano","cuerpo","Wash your hands before eating.","Lávate las manos antes de comer."],
  "part": ["pɑːrt","parte","sustantivos","The best part was dinner.","La mejor parte fue la cena."],
  "case": ["keɪs","caso","sustantivos","In case of fire, call 911.","En caso de incendio, llama al 911."],
  "company": ["ˈkʌmpəni","empresa, compañía","trabajo","She works for a big company.","Ella trabaja para una gran empresa."],
  "system": ["ˈsɪstəm","sistema","sustantivos","The alarm system is new.","El sistema de alarma es nuevo."],
  "mother": ["ˈmʌðər","madre","familia","My mother cooks very well.","Mi madre cocina muy bien."],
  "money": ["ˈmʌni","dinero","trabajo","I saved money for the trip.","Ahorré dinero para el viaje."],
  "fact": ["fækt","hecho","sustantivos","It is a scientific fact.","Es un hecho científico."],
  "lot": ["lɑːt","mucho, montón","conversacion","Thanks a lot!","¡Muchas gracias!"],
  "book": ["bʊk","libro","sustantivos","I read a book every month.","Leo un libro cada mes."],
  "business": ["ˈbɪznəs","negocio","trabajo","He has a small business.","Él tiene un negocio pequeño."],
  "kind": ["kaɪnd","tipo, amable","adjetivos","She is very kind.","Ella es muy amable."],
  "house": ["haʊs","casa","casa","Their house has three bedrooms.","Su casa tiene tres dormitorios."],
  "father": ["ˈfɑːðər","padre","familia","My father drives a truck.","Mi padre maneja un camión."],
  "end": ["end","final","tiempo","The movie has a happy end.","La película tiene un final feliz."],
  "community": ["kəˈmjuːnəti","comunidad","sustantivos","The community organized a fair.","La comunidad organizó una feria."],
  "president": ["ˈprezɪdənt","presidente","trabajo","The president gave a speech.","El presidente dio un discurso."],
  "information": ["ˌɪnfərˈmeɪʃn","información","sustantivos","This website has useful information.","Este sitio web tiene información útil."],
  "others": ["ˈʌðərz","otros","conversacion","Help others when you can.","Ayuda a otros cuando puedas."],
  "history": ["ˈhɪstəri","historia","sustantivos","I love ancient history.","Amo la historia antigua."],
  "change": ["tʃeɪndʒ","cambio, cambiar","verbos","Climate change affects everyone.","El cambio climático afecta a todos."],
  "research": ["rɪˈsɜːrtʃ","investigación","trabajo","Scientific research takes time.","La investigación científica toma tiempo."],
  "guy": ["ɡaɪ","chico, tipo","sustantivos","That guy is my cousin.","Ese chico es mi primo."],
  "air": ["er","aire","sustantivos","The mountain air is clean.","El aire de la montaña es limpio."],
  "teacher": ["ˈtiːtʃər","profesor, maestro","trabajo","My teacher is patient.","Mi profesor es paciente."],
  "force": ["fɔːrs","fuerza","sustantivos","The wind is a powerful force.","El viento es una fuerza poderosa."],
  "rate": ["reɪt","tasa, ritmo","sustantivos","The interest rate went down.","La tasa de interés bajó."],
  "media": ["ˈmiːdiə","medios","sustantivos","Social media connects people.","Las redes sociales conectan a la gente."],
  "land": ["lænd","tierra","sustantivos","They bought land in the countryside.","Compraron tierras en el campo."],
  "wife": ["waɪf","esposa","familia","His wife is a lawyer.","Su esposa es abogada."],
  "building": ["ˈbɪldɪŋ","edificio","casa","That building is very tall.","Ese edificio es muy alto."],
  "river": ["ˈrɪvər","río","sustantivos","The river crosses the city.","El río cruza la ciudad."]
};

const TOP = ['the','be','to','of','and','a','in','that','have','I','it','for','not','on','with','he','as','you','do','at','this','but','his','by','from','they','we','say','her','she','or','an','will','my','one','all','would','there','their','what','so','up','out','if','about','who','get','which','go','me','when','make','can','like','time','no','just','him','know','take','people','into','year','your','good','some','could','them','see','other','than','then','now','look','only','come','its','over','think','also','back','after','use','two','how','our','work','first','well','way','even','new','want','because','any','these','give','day','most','us','find','here','thing','many','those','tell','very','own','may','still','should','long','much','need','each','great','right','big','high','old','different','small','large','next','early','young','important','few','public','bad','same','able','last','never','again','place','world','month','week','hand','part','case','company','system','program','question','government','number','night','point','home','water','room','mother','area','money','story','fact','lot','study','book','eye','job','word','business','issue','side','kind','head','house','service','friend','father','power','hour','game','line','end','member','law','car','city','community','name','president','team','minute','idea','body','information','parent','face','level','office','door','health','person','art','war','history','party','result','change','morning','reason','girl','guy','moment','air','teacher','force','education','food','family','group','country','problem','school','student','development','class','field','market','street','report','plan','rate','dog','control','form','media','picture','land','wife','building','age','paper','music','river','center','experience','value','role','summer','model','color'];

let html = fs.readFileSync(FILE, 'utf8');
const arrMatch = html.match(/const PALABRAS = \[([\s\S]*?)\n\];/);
if (!arrMatch) { console.log('ERROR: array not found'); process.exit(1); }

// Extraer TODOS los objetos con tokenizador de llaves
const objs = [];
const re = /\{[^{}]*\}/g;
let m;
while ((m = re.exec(arrMatch[1]))) {
  const o = m[0];
  const w = o.match(/palabra_ingles:"([^"]*)"/);
  if (!w || !w[1]) continue;
  objs.push({
    word: w[1],
    key: w[1].toLowerCase(),
    pron: (o.match(/pronunciacion:"([^"]*)"/) || ['', ''])[1],
    es:   (o.match(/traduccion_espanol:"([^"]*)"/) || ['', ''])[1],
    cat:  (o.match(/categoria:"([^"]*)"/)        || ['', ''])[1],
    exEn: (o.match(/ejemplo_ingles:"([^"]*)"/)   || ['', ''])[1],
    exEs: (o.match(/traduccion_ejemplo:"([^"]*)"/) || ['', ''])[1]
  });
}
console.log('OBJETOS PARSEADOS:', objs.length);

const byKey = new Map();
for (const o of objs) if (!byKey.has(o.key)) byKey.set(o.key, o);

// Orden final: TOP canónico primero, luego resto
const orderedKeys = [];
const used = new Set();
for (const w of TOP) {
  const k = w.toLowerCase();
  if (!used.has(k) && byKey.has(k)) { orderedKeys.push(k); used.add(k); }
}
for (const o of objs) {
  if (!used.has(o.key)) { orderedKeys.push(o.key); used.add(o.key); }
}
// Faltantes del TOP que tampoco existen aún → crear
for (const w of TOP) {
  const k = w.toLowerCase();
  if (!used.has(k)) {
    const orig = Object.keys(NEW).find(n => n.toLowerCase() === k);
    if (orig) { byKey.set(k, { word: orig, key: k, isNew: true }); orderedKeys.push(k); used.add(k); }
  }
}

function esc(s) { return String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"'); }

let added = 0;
const finalLines = [];
orderedKeys.forEach((k, i) => {
  const o = byKey.get(k);
  let d;
  if (o.isNew) { d = NEW[o.word]; added++; }
  else d = null;
  const lvl = i < 1000 ? 'A1' : i < 1500 ? 'A2' : 'B1';
  const pron = d ? d[0] : (o.pron || '');
  const esp = d ? d[1] : (o.es || '');
  const cat = d ? d[2] : (o.cat || 'sustantivos');
  const eEn = d ? d[3] : (o.exEn || '');
  const eEs = d ? d[4] : (o.exEs || '');
  finalLines.push(`{id:${i + 1},palabra_ingles:"${esc(d ? o.word : o.word)}",pronunciacion:"${esc(pron)}",traduccion_espanol:"${esc(esp)}",categoria:"${esc(cat)}",nivel:"${lvl}",ejemplo_ingles:"${esc(eEn)}",traduccion_ejemplo:"${esc(eEs)}"}`);
});

html = html.slice(0, arrMatch.index) + 'const PALABRAS = [\n' + finalLines.join(',\n') + '\n];' + html.slice(arrMatch.index + arrMatch[0].length);
fs.writeFileSync(FILE, html);

console.log('TOTAL FINAL:', finalLines.length);
console.log('NUEVAS CREADAS:', added);
console.log('PRIMERAS 15:');
finalLines.slice(0, 15).forEach(l => console.log(' ', l.match(/id:(\d+)/)[1], l.match(/palabra_ingles:"([^"]+)"/)[1], '|', l.match(/nivel:"(\w+)"/)[1]));
try {
  eval('var P=[' + finalLines.join(',') + '];console.log("SYNTAX OK, palabras:",P.length)');
} catch (e) {
  console.log('SYNTAX ERROR:', e.message);
}
