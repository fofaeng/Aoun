// التنقل: رجوع والرئيسية
const history_ = [], baseShow = show;
const isKid = n => ['kids','games','memory','balloon','puzzle','paint','riddle','stories','rewards','feel'].includes(n);
show = name => { if (name !== current) history_.push(current); document.body.classList.toggle('kid', isKid(name)); baseShow(name); };
actions.back = () => { const p = history_.pop() || 'start'; document.body.classList.toggle('kid', isKid(p)); baseShow(p); };
actions.homeBtn = () => show(user.role ? 'home' : 'start');
actions.say = () => {};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-go="say"]'); if (b && window.speechSynthesis) speak(b.dataset.say); });
// طلب المساعدة + أهلي وأرقام تهمك
let asked = false;
const RELATIVES_KEY = 'aoun_relatives_v1';
let relatives = JSON.parse(localStorage.getItem(RELATIVES_KEY) || '[]');
let showAddRelativeForm = false;

const emergencyNumbers = [
  { num: '٩١١', tel: '911', label: 'الطوارئ الموحد، في المناطق اللي يخدمها' },
  { num: '٩٣٧', tel: '937', label: 'استشارات وزارة الصحة' }
];

function saveRelatives() {
  localStorage.setItem(RELATIVES_KEY, JSON.stringify(relatives));
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

screens.bell = () => {
  const relativesListHtml = relatives.length
    ? relatives
        .map(
          (r, idx) => `
          <div class="card relative-row">
            <div class="relative-info">
              <strong>${escapeHtml(r.name)}</strong>
              <span>${escapeHtml(r.phone)}</span>
            </div>
            <div class="relative-actions">
              <a class="btn call-btn" href="tel:${encodeURIComponent(r.phone)}">اتصال</a>
              <button class="btn alt" data-go="removeRelative" data-index="${idx}">حذف</button>
            </div>
          </div>`
        )
        .join('')
    : `
      <div class="card family-empty">
        <p>ما انضاف أحد للحين.</p>
        <button class="btn family-cta" data-go="toggleAddRelative">أضف رقم قريب</button>
      </div>`;

  const addFormHtml = showAddRelativeForm
    ? `
      <div class="card family-form">
        <input id="relName" type="text" placeholder="اسم القريب (مثال: أحمد)" />
        <input id="relPhone" type="tel" placeholder="رقم الجوال (مثال: 0500000000)" />
        <div class="grid">
          <button class="btn" data-go="saveRelative">حفظ</button>
          <button class="btn alt" data-go="toggleAddRelative">إلغاء</button>
        </div>
      </div>`
    : '';

  const hotlinesHtml = emergencyNumbers
    .map(
      (item, i) => `
      <a class="hotline-row ${i > 0 ? 'has-divider' : ''}" href="tel:${item.tel}">
        <span class="hotline-badge">${item.num}</span>
        <span class="hotline-label">${item.label}</span>
      </a>`
    )
    .join('');

  return `
    <h1>طلب المساعدة</h1>
    <button class="bell" data-go="ring" data-say="جرس المساعدة">🔔</button>
    <div class="card">⚠️ ${
      asked
        ? 'تم تسجيل طلب تجريبي.'
        : 'في الحالات الطارئة استخدم جرس الغرفة أو ناد بصوت عالي.'
    }</div>
    ${asked ? btn('إلغاء الطلب', 'unring', 'wide') : ''}

    <div class="family-screen" dir="rtl" style="margin-top: 20px;">
      <section class="family-section">
        <div class="family-head">
          <h2>أهلي</h2>
          ${
            relatives.length
              ? `<button class="btn small" data-go="toggleAddRelative">+ إضافة</button>`
              : ''
          }
        </div>
        ${relativesListHtml}
        ${addFormHtml}
      </section>

      <section class="family-section">
        <h2>أرقام تهمك</h2>
        <div class="card hotlines-card">
          ${hotlinesHtml}
        </div>
      </section>
    </div>
  `;
};

actions.ring = () => {
  asked = true;
  show('bell');
};

actions.unring = () => {
  asked = false;
  show('bell');
};

actions.toggleAddRelative = () => {
  showAddRelativeForm = !showAddRelativeForm;
  show('bell');
};

actions.saveRelative = () => {
  const nameInput = document.getElementById('relName');
  const phoneInput = document.getElementById('relPhone');
  const name = (nameInput?.value || '').trim();
  const phone = (phoneInput?.value || '').trim();

  if (!name || !phone) return;

  relatives.push({ name, phone });
  saveRelatives();
  showAddRelativeForm = false;
  show('bell');
};

actions.removeRelative = (ev) => {
  const target = ev?.target?.closest('[data-index]');
  const idx = Number(target?.dataset?.index);
  if (Number.isNaN(idx)) return;

  relatives.splice(idx, 1);
  saveRelatives();
  show('bell');
}
actions.ring = () => (asked = true, show('bell'));
actions.unring = () => (asked = false, show('bell'));
actions.addFam = () => { const n = prompt('اسم القريب:'), p = prompt('رقم الجوال:'); if(n&&p){ const d=getFam(); d.push({n,p}); localStorage.setItem(famKey,JSON.stringify(d)); show('bell'); } };
actions.delFam = e => { const i = e?.target?.closest('[data-i]')?.dataset.i(i==null); return; const d=getFam(); d.splice(i,1); localStorage.setItem(famKey,JSON.stringify(d)); show('bell'); };
// دليل الأماكن (مثال توضيحي)
const places = [['🩺','العيادات','الدور الأول، يمين المصعد'], ['💊','الصيدلية','الدور الأرضي، بجانب المدخل'], ['🧪','المختبر','الدور الأرضي، آخر الممر'],
  ['🚻','دورات المياه','بجانب الاستقبال'], ['🕌','المصلى','الدور الأول، يسار المصعد'], ['🚨','الطوارئ','المدخل الشرقي، اتبع الخط الأحمر']];
screens.guide = () => `<h1>دليل المستشفى</h1><div class="grid">${places.map(([i, n, w]) => `<div class="card">${i} <b>${n}</b><br>${w}<br>${btn('🔊', 'say', 'small').replace('data-go', `data-say="${n}، ${w}" data-go`)}</div>`).join('')}</div>
  <p>الأماكن مثال توضيحي، غيروها حسب المستشفى.</p>${btn('🏥 مستشفيات الرياض', 'hospitals', 'wide')}`;

// رقم الانتظار (محاكاة)
let turn = 22; const mine = 27;
screens.queue = () => `<h1>رقم الدور</h1><div class="card hero">رقمك<strong>${mine}</strong></div><div class="card">الرقم الآن: <b>${turn}</b><br>${turn < mine ? `أمامك ${mine - turn}، تقريباً ${(mine - turn) * 4} دقيقة` : '🎉 جاء دورك'}</div>
  ${btn('الرقم التالي (تجربة)', 'nextTurn', 'wide')}${btn('إعادة', 'resetTurn', 'wide alt')}`;
actions.nextTurn = () => { if (turn < mine) turn++; show('queue'); if (turn === mine && window.speechSynthesis) speak('جاء دورك'); };
actions.resetTurn = () => { turn = 22; show('queue'); };

// أذكار وقت الانتظار
const short = ['أستغفر الله وأتوب إليه', 'سبحان الله وبحمده', 'اللهم صل وسلم على نبينا محمد'];
let z = 0;
screens.waiting = () => `<h1>أذكار الانتظار</h1><div class="card"><h2>${short[z]}</h2></div>
  <div class="grid">${btn('▶️ تشغيل', 'play')}${btn('⏹️ إيقاف', 'stop', 'alt')}</div>${btn('التالي', 'nextZ', 'wide')}`;
actions.play = () => playDhikr([96, 91, 98][z]);
actions.stop = () => player.pause();
actions.nextZ = () => { z = (z + 1) % short.length; show('waiting'); };
