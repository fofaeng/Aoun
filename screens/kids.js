// ===== قسم الأطفال =====
const menu = list => `<div class="grid">${list.map(([i, n, g]) => tile(i, n, g)).join('')}</div>`;
screens.kids = () => `<div class="pals">🐰🦁🐼<br>🐨🐸🐥</div><h1>أهلاً يا بطل!</h1>${menu([['🎮','الألعاب','games'], ['📖','قصص مصورة','stories'], ['⏳','وقت الانتظار','queue'], ['🏆','مكافآتي','rewards'], ['😊','كيف أشعر؟','feel']])}`;
screens.games = () => `<h1>الألعاب</h1>${menu([['🧩','ركب الصورة','newPuzzle'], ['🎨','التلوين','paint'], ['❓','الألغاز','riddle'], ['🧠','لعبة الذاكرة','newMemory'], ['🎈','فرقع البالون','newBalloon']])}`;

let stars = 0;
screens.rewards = () => `<h1>⭐ نجومك: ${stars}</h1>${[['🌱','البداية',1], ['🛡️','البطل',5], ['👑','الملك',10]].map(([i, n, need]) => `<div class="card">${i} <b>${n}</b><br>${stars >= need ? 'حصلت عليها! 🎉' : '🔒 تحتاج ' + need + ' نجوم'}</div>`).join('')}`;

const art = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#9fd8ff"/><rect y="200" width="300" height="100" fill="#6cc86c"/><circle cx="240" cy="55" r="38" fill="#ffd23f"/><path d="M50 140L120 75L190 140Z" fill="#e5484d"/><rect x="65" y="140" width="110" height="100" fill="#ffb26b"/><rect x="105" y="180" width="32" height="60" fill="#7a4a9e"/><circle cx="240" cy="190" r="35" fill="#ff7eb6"/><rect x="235" y="220" width="10" height="55" fill="#8b5a2b"/></svg>');
let pz = [], pick = null;
actions.newPuzzle = () => { pz = [0,1,2,3,4,5,6,7,8].sort(() => Math.random() - .5); pick = null; show('puzzle'); };
const solved = () => pz.every((v, i) => v === i);
screens.puzzle = () => `<h1>${solved() ? '🎉 أحسنت!' : 'بدل القطع حتى تكتمل'}</h1><div class="pz">${pz.map((v, i) => `<button data-go="piece" data-i="${i}" data-say="قطعة" class="${i === pick ? 'on' : ''}" style="background-image:url('data:image/svg+xml,${art.replace(/'/g, '%27')}');background-position:-${v % 3 * 100}px -${Math.floor(v / 3) * 100}px"></button>`).join('')}</div>${btn('لعبة جديدة', 'newPuzzle', 'wide')}`;
actions.piece = i => {
  if (solved()) return;
  if (pick === null) pick = i; else { [pz[pick], pz[i]] = [pz[i], pz[pick]]; pick = null; if (solved()) stars++; }
  show('puzzle');
};

const colors = ['#e5484d','#ff9f1c','#ffd23f','#3bb273','#3a86ff','#8e5cd9'];
let color = colors[0]; const fill = Array(6).fill('#fff');
const part = (tag, i, attrs) => `<${tag} data-go="paint1" data-i="${i}" data-say="لون" fill="${fill[i]}" ${attrs}/>`;
screens.paint = () => `<h1>اختر لوناً ثم المس الرسمة</h1><div class="grid" style="grid-template-columns:repeat(6,1fr);gap:6px">${colors.map((c, i) => `<button class="sw" data-go="color" data-i="${i}" data-say="لون" style="background:${c};padding:0;border-color:${c === color ? '#000' : c}"></button>`).join('')}</div>
  <svg class="art" viewBox="0 0 300 260">${part('circle', 0, 'cx="245" cy="50" r="32"')}${part('path', 1, 'd="M45 120L120 50L195 120Z"')}${part('rect', 2, 'x="60" y="120" width="120" height="110"')}${part('rect', 3, 'x="100" y="165" width="40" height="65"')}${part('rect', 4, 'x="235" y="180" width="12" height="60"')}${part('circle', 5, 'cx="241" cy="150" r="35"')}</svg>`;
actions.color = i => { color = colors[i]; show('paint'); };
actions.paint1 = i => { fill[i] = color; if (fill.every(c => c !== '#fff') && !fill.done) { fill.done = true; stars++; toast('🎉 رسمة حلوة! أخذت نجمة'); } show('paint'); };

const riddles = [['شي له أسنان وما يعض؟', ['المشط','الأسد','الكرسي'], 0], ['حيوان يقول مياو؟', ['الكلب','القطة','البطة'], 1],
  ['يطلع بالنهار وينور الدنيا؟', ['القمر','المصباح','الشمس'], 2], ['له أربع أرجل وما يمشي؟', ['الطاولة','الحصان','الأرنب'], 0]];
let r = 0;
screens.riddle = () => `<h1>الألغاز</h1><div class="card"><h2>${riddles[r][0]}</h2></div>${riddles[r][1].map((a, i) => btn(a, 'answer', 'wide', i)).join('')}`;
actions.answer = i => { if (i !== riddles[r][2]) return toast('حاول مرة ثانية 💪'); stars++; r = (r + 1) % riddles.length; show('riddle'); toast('صح! أخذت نجمة ⭐'); };

const story = [['🐰🏠','صحي أرنوب وبطنه يعوره.'], ['🐰🚗','راح مع ماما للمستشفى وهو خايف شوي.'], ['🦉🩺🐰','قالت الدكتورة بومة: بسمع دقات قلبك، ما يعور.'], ['🐰⭐😊','ابتسم أرنوب، كان شجاع وأخذ نجمة!']];
let page = 0, told = false;
screens.stories = () => `<h1>أرنوب والدكتورة</h1><div class="card"><div class="pals">${story[page][0]}</div><h2>${story[page][1]}</h2>${page + 1} من ${story.length}</div>
  <div class="grid">${btn('🔊 اسمع', 'say', 'alt').replace('data-go', `data-say="${story[page][1]}" data-go`)}${btn(page < 3 ? 'التالي' : 'من البداية', 'nextPage')}</div>`;
actions.nextPage = () => { page = (page + 1) % story.length; if (page === 3 && !told) { told = true; stars++; } show('stories'); };

const faces = [['😊','سعيد'], ['😐','عادي'], ['😢','حزين'], ['😨','خايف'], ['🤒','متعب أو أتألم'], ['😠','غاضب']];
screens.feel = () => `<h1>كيف تشعر الآن؟</h1><div class="grid">${faces.map(([f, n], i) => btn(`<span>${f}</span>${n}`, 'mood', 'tile', i)).join('')}</div><p>اختيارك ما ينرسل لأحد. إذا تتألم قل لشخص كبير معك.</p>`;
actions.mood = i => toast(i < 2 ? 'حلو! 🌟' : 'ولا يهمك، قل لماما أو بابا وش تحس فيه 💛');
