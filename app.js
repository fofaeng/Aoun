// البيانات
const meds = [{ n:'حبة الصباح', t:'08:00', done:false }, { n:'حبة المساء', t:'20:00', done:false }];
const appts = [{ n:'مراجعة العيادة', d:'2026-12-31', t:'10:00' }, { n:'زيارة العائلة', d:'2027-01-02', t:'17:00' }];
const user = { role:'', elder:'f', comp:'f', big:false };
const screens = {}, actions = {};
let current = 'start'; // الشاشة الحالية

const e = (m, f) => user.elder === 'm' ? m : f; // حسب الجنس
const btn = (text, go, cls = '', i = '') => `<button class="${cls}" data-go="${go}" data-i="${i}">${text}</button>`; // يصنع زر
const safe = s => s.replace(/</g, '&lt;'); // حماية النص
const val = id => document.getElementById(id).value.trim(); // يقرأ حقل
const field = (id, label, type = 'text') => `<label>${label}<input id="${id}" type="${type}"></label>`; // يصنع حقل
const day = d => d.toLocaleDateString('ar-SA-u-ca-gregory', { weekday:'long', day:'numeric', month:'long' }); // التاريخ
const time = t => new Date('2026-01-01T' + t).toLocaleTimeString('ar-SA', { hour:'numeric', minute:'2-digit' }); // الوقت
const toast = text => { document.getElementById('toast').textContent = text; }; // رسالة

const apptCard = (a, i) => `<div class="card row"><div>📅 <b>${safe(a.n)}</b><br>${day(new Date(a.d + 'T00:00'))}، ${time(a.t)}</div>${btn('حذف', 'delAppt', 'alt', i)}</div>`; // بطاقة موعد

function drawNav() { // الشريط السفلي
  const tabs = [['home','🏠','اليوم'], ['meds','💊','الأدوية'], ['appts','📅','المواعيد'], user.role === 'comp' ? ['help','🔔','تنبيه'] : ['help','❔','المساعدة']];
  document.getElementById('nav').innerHTML = ['start','gender','link'].includes(current) ? '' :
    tabs.map(([go, icon, name]) => btn(`<span>${icon}</span>${name}`, go, go === current ? 'on' : '')).join('');
}

function show(name) { // يعرض شاشة
  const app = document.getElementById('app');
  const moved = name !== current; // هل انتقلنا؟
  current = name;
  app.innerHTML = screens[name]();
  drawNav();
  if (moved) {
    if (window.speechSynthesis) speechSynthesis.cancel(); // يوقف القراءة
    toast('');
    window.scrollTo(0, 0);
    app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter'); // الحركة
  }
}

actions.read = () => { // يقرأ الشاشة بصوت
  if (!window.speechSynthesis) return toast('المتصفح ما يدعم القراءة');
  if (speechSynthesis.speaking) return speechSynthesis.cancel(); // ضغطة ثانية توقف
  const text = document.getElementById('toast').innerText + '. ' + document.getElementById('app').innerText; // نص الشاشة
  const speech = new SpeechSynthesisUtterance(text.replace(/\p{Extended_Pictographic}|[♡✓]/gu, '')); // بدون رموز
    const voices = speechSynthesis.getVoices().filter(v => v.lang.startsWith('ar')); // الأصوات العربية
  const best = voices.find(v => v.name.includes('Natural') && v.lang === 'ar-SA') || voices.find(v => v.name.includes('Natural')) || voices[0]; // الأوضح
  if (best) speech.voice = best; // نستخدمه
  speech.lang = best ? best.lang : 'ar-SA';
  speech.rate = 0.85; // أبطأ لكبار السن
  speechSynthesis.speak(speech);
};

actions.font = () => { // تكبير وتصغير الخط
  user.big = !user.big;
  document.documentElement.style.fontSize = user.big ? '120%' : '';
};

document.addEventListener('click', event => { // عند الضغط
  const b = event.target.closest('[data-go]');
  if (!b) return;
  const go = b.dataset.go;
  if (actions[go]) actions[go](Number(b.dataset.i)); else show(go);
});