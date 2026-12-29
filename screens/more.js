// التنقل: رجوع والرئيسية
const history_ = [], baseShow = show;
const isKid = n => ['kids','games','memory','balloon','puzzle','paint','riddle','stories','rewards','feel'].includes(n);
show = name => { if (name !== current) history_.push(current); document.body.classList.toggle('kid', isKid(name)); baseShow(name); };
actions.back = () => { const p = history_.pop() || 'start'; document.body.classList.toggle('kid', isKid(p)); baseShow(p); };
actions.homeBtn = () => show(user.role ? 'home' : 'start');
actions.say = () => {};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-go="say"]'); if (b && window.speechSynthesis) speak(b.dataset.say); });

// طلب المساعدة (تجريبي)
let asked = false;
screens.bell = () => `<h1>طلب المساعدة</h1><button class="bell" data-go="ring" data-say="جرس المساعدة">🔔</button>
  <div class="card">⚠️ ${asked ? 'تم تسجيل طلب تجريبي. ' : ''}نسخة تجريبية: الطلب لا يصل لأي ممرض. في الحالات الطارئة استخدم جرس الغرفة أو ناد بصوت عالي.</div>
  ${asked ? btn('إلغاء الطلب', 'unring', 'wide') : ''}`;
actions.ring = () => { asked = true; show('bell'); };
actions.unring = () => { asked = false; show('bell'); };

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
const short = ['لا حول ولا قوة إلا بالله', 'أستغفر الله وأتوب إليه', 'سبحان الله وبحمده', 'الحمد لله', 'اللهم صل وسلم على نبينا محمد'];
let z = 0;
screens.waiting = () => `<h1>أذكار الانتظار</h1><div class="card"><h2>${short[z]}</h2></div>
  <div class="grid">${btn('▶️ تشغيل', 'play')}${btn('⏹️ إيقاف', 'stop', 'alt')}</div>${btn('التالي', 'nextZ', 'wide')}`;
actions.play = () => window.speechSynthesis && speak(short[z]);
actions.stop = () => window.speechSynthesis && speechSynthesis.cancel();
actions.nextZ = () => { z = (z + 1) % short.length; show('waiting'); };
