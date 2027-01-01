// أزرار الأقسام في الرئيسية
const tile = (icon, name, go) => `<div class="tw">${btn(`<span>${icon}</span>${name}`, go, 'tile')}<button class="spk" data-go="say" data-say="${name}" aria-label="استمع">🔊</button></div>`;
const tiles = () => `<div class="grid">${tile('📿', 'الأذكار', 'azkar', 'g')}${tile('🕌', 'أوقات الصلاة', 'prayer', 'b')}
  ${tile('🔔', 'طلب المساعدة', 'bell')}${tile('🗺️', 'دليل المستشفى', 'guide')}${tile('🎟️', 'رقم الانتظار', 'queue')}
  ${tile('📅', 'المواعيد', 'appts')}${tile('🤲', 'أذكار الانتظار', 'waiting')}
  ${user.role === 'comp' ? tile('🎈', 'ألعاب الأطفال', 'kids', 'o') : ''}</div>`;

// ===== الأذكار =====
const common = [
  ['اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت', 1],
  ['بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم', 3],
  ['سبحان الله وبحمده', 100]];
const azkar = {
  am: [['أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير', 1],
    ['اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور', 1], ...common],
  pm: [['أعوذ بكلمات الله التامات من شر ما خلق', 3], ...common]
};
// تسجيلات صوتية حقيقية (مجلد audio)
const sounds = { am:[77,78,79,86,91], pm:[97,79,86,91] };
const player = new Audio();
function playDhikr(n) {
  if (!n) return toast('ما فيه تسجيل لهذا الذكر');
  speechSynthesis?.cancel();
  player.src = `audio/${n}.mp3`;
  player.play().catch(() => toast('تعذر تشغيل الصوت'));
}
let period = new Date().getHours() < 12 ? 'am' : 'pm';
screens.azkar = () => `<h1>الأذكار</h1>
  <div class="grid">${btn('☀️ الصباح', 'am', period === 'am' ? '' : 'alt')}${btn('🌙 المساء', 'pm', period === 'pm' ? '' : 'alt')}</div>
  ${azkar[period].map(([t, n], i) => `<button class="card dhikr" data-go="count" data-i="${i}">${t}<b>${n}</b></button>${sounds[period][i] ? btn('🔊 استمع بصوت القارئ', 'listen', 'wide alt', sounds[period][i]) : ''}`).join('')}
  ${btn('⏹️ إيقاف الصوت', 'quiet', 'wide')}`;
actions.am = () => { period = 'am'; show('azkar'); };
actions.pm = () => { period = 'pm'; show('azkar'); };
actions.listen = playDhikr;
actions.quiet = () => player.pause();
actions.count = i => {
  const b = document.querySelector(`.dhikr[data-i="${i}"]`), c = b.querySelector('b');
  const left = Number(c.textContent) - 1;
  c.textContent = left > 0 ? left : '✓';
  if (!(left > 0)) { b.classList.add('finished'); b.disabled = true; }
};

// ===== أوقات الصلاة (الرياض) =====
const names = { Fajr:'الفجر', Dhuhr:'الظهر', Asr:'العصر', Maghrib:'المغرب', Isha:'العشاء' };
const cities = { 'الرياض':'Riyadh', 'مكة المكرمة':'Makkah', 'المدينة المنورة':'Madinah', 'جدة':'Jeddah', 'الدمام':'Dammam', 'الطائف':'Taif', 'تبوك':'Tabuk', 'أبها':'Abha' };
let city = 'الرياض';
const citySelect = () => `<label>المدينة<select id="city">${Object.keys(cities).map(c => `<option ${c === city ? 'selected' : ''}>${c}</option>`).join('')}</select></label>`;
document.addEventListener('change', ev => { if (ev.target.id === 'city') { city = ev.target.value; loadedDay = ''; failed = false; show('prayer'); } });
let times = null, loadedDay = '', failed = false;
async function loadTimes() {
  try {
    const r = await fetch('https://api.aladhan.com/v1/timingsByCity?city=' + cities[city] + '&country=Saudi%20Arabia&method=4');
    times = (await r.json()).data.timings; loadedDay = new Date().toDateString(); failed = false;
  } catch { failed = true; }
  if (current === 'prayer') show('prayer');
}
screens.prayer = () => {
  if (loadedDay !== new Date().toDateString()) {
    if (!failed) { loadTimes(); return '<h1>أوقات الصلاة</h1><p>جاري التحميل…</p>'; }
    failed = false;
    return `<h1>أوقات الصلاة</h1><p>تعذر التحميل، تأكد من الإنترنت.</p>${btn('حاول مرة ثانية', 'prayer', 'wide')}`;
  }
  const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
  const toM = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  const next = Object.keys(names).find(k => toM(times[k]) > mins) || 'Fajr';
  const left = (toM(times[next]) - mins + 1440) % 1440;
  return `<h1>أوقات الصلاة</h1>${citySelect()}
  <div class="card hero">الصلاة القادمة<strong>${names[next]} ${time(times[next].slice(0, 5))}</strong>باقي ${Math.floor(left / 60)} ساعة و${left % 60} دقيقة</div>
  ${Object.entries(names).map(([k, n]) => `<div class="card row ${k === next ? 'next' : ''}"><b>${n}</b><span>${time(times[k].slice(0, 5))}</span></div>`).join('')}`;
};
setInterval(() => { if (current === 'prayer' && times && !reading) show('prayer'); }, 30000);

// ===== ألعاب الأطفال =====
screens.kids = () => `<h1>ألعاب الأطفال</h1><div class="grid">${tile('🧠', 'لعبة الذاكرة', 'newMemory', 'b')}${tile('🎈', 'فرقع البالون', 'newBalloon', 'o')}</div>`;
let cards = [], open = [];
actions.newMemory = () => {
  cards = ['🐱','🐶','🐰','🦁','🐸','🐼'].flatMap(x => [x, x]).sort(() => Math.random() - .5).map(f => ({ f, up:false }));
  open = []; show('memory');
};
screens.memory = () => `<h1>${cards.every(c => c.up) ? '🎉 أحسنت!' : 'دور على المتشابهين'}</h1>
  <div class="board">${cards.map((c, i) => btn(c.up ? c.f : '❓', 'flip', c.up ? 'alt' : '', i)).join('')}</div>
  ${btn('لعبة جديدة', 'newMemory', 'wide')}${btn('رجوع', 'kids', 'wide alt')}`;
actions.flip = i => {
  if (cards[i].up || open.length === 2) return;
  cards[i].up = true; open.push(cards[i]); show('memory');
  if (open.length < 2) return;
  if (open[0].f === open[1].f) { open = []; return; }
  const pair = open;
  setTimeout(() => { if (open !== pair) return; pair.forEach(c => c.up = false); open = []; if (current === 'memory') show('memory'); }, 900);
};
let score = 0, spot = 0;
actions.newBalloon = () => { score = 0; spot = 4; show('balloon'); };
screens.balloon = () => `<h1>النقاط: ${score}</h1><div class="board">${Array.from({ length:9 }, (_, i) => btn(i === spot ? '🎈' : '', 'pop', 'alt', i)).join('')}</div>
  ${btn('رجوع', 'kids', 'wide alt')}`;
actions.pop = i => { if (i !== spot) return; score++; spot = (spot + 1 + Math.floor(Math.random() * 8)) % 9; show('balloon'); };
