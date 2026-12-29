screens.link = () => `<h1>ربط الحساب</h1><p>اكتب رمز الربط (للتجربة 1234)</p>
  ${field('code', 'رمز الربط')}${btn('ربط الحسابين', 'check', 'wide')}`;

actions.check = () => val('code') === '1234' ? show('home') : toast('الرمز غير صحيح'); // يتأكد

const done = (screen, text) => { show(screen); toast(text); window.scrollTo(0, 0); }; // يحدث ويعرض رسالة

actions.saveMed = () => {
  if (!val('name') || !val('hour')) return toast('عبّي كل الحقول');
  meds.push({ n:val('name'), t:val('hour'), done:false }); // يضيف
  meds.sort((a, b) => a.t.localeCompare(b.t)); // يرتب
  done('meds', 'انحفظ الدواء');
};

actions.saveAppt = () => {
  if (!val('name') || !val('date') || !val('hour')) return toast('عبّي كل الحقول');
  appts.push({ n:val('name'), d:val('date'), t:val('hour'), h:val('hosp'), place:val('place') });
  appts.sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t));
  done('appts', 'انحفظ الموعد');
};

actions.delAppt = i => { // الحذف يحتاج ضغطتين
  const b = document.querySelector(`[data-go="delAppt"][data-i="${i}"]`);
  if (b.textContent !== 'تأكيد الحذف') { b.textContent = 'تأكيد الحذف'; return; }
  appts.splice(i, 1);
  done(current, 'انحذف الموعد');
};