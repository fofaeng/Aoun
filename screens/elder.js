screens.home = () => {
  const m = meds.find(x => !x.done); // الدواء القادم
  const n = meds.filter(x => x.done).length; // كم انأخذ
  const hello = user.role === 'comp' ? 'متابعة ' + e('أبوي', 'أمي') : 'أهلاً وسهلاً ' + e('يبه', 'يمه');
  const alertBox = user.role === 'elder' && user.alert // هل فيه تنبيه؟
    ? `<div class="card hero">🔔 تنبيه من المرافق<strong>لا ${e('تنسى', 'تنسين')} الدواء</strong>${btn('تم', 'seen', 'wide alt')}</div>` : '';
  return `<h1>${hello}</h1><p>${day(new Date())}</p>${alertBox}
  <div class="card hero">الدواء القادم<strong>${m ? safe(m.n) : 'خلصت أدوية اليوم ✓'}</strong>${m ? time(m.t) : ''}
    <div class="bar"><i style="width:${meds.length ? n / meds.length * 100 : 0}%"></i></div>أخذت ${n} من ${meds.length}</div>
  <h2>أقرب موعد</h2>${appts.length ? apptCard(appts[0], 0) : '<p>ما فيه مواعيد</p>'}
  ${tiles()}
  ${btn('تغيير المستخدم', 'start', 'wide alt')}`;
};

// حالة طارئة + قل لهم
const emergencyBlock = () => `<h2>حالة طارئة</h2>
  <a class="sos" href="tel:997"><span><b>الإسعاف، الهلال الأحمر</b><br>اضغط للاتصال</span><strong>٩٩٧</strong></a>
  <h2>قل لهم</h2>
  <ol class="card tell"><li>وش صار، ومتى بدأ</li><li>وين أنت: الحي والشارع وأقرب معلم</li><li>عمرك وأمراضك وأدويتك</li><li>لا تقفل الخط قبلهم</li></ol>`;

screens.help = () => (user.role === 'comp'  // المرافق غير كبير السن
  ? `<h1>تنبيه ${e('أبوي', 'أمي')}</h1><div class="card">إذا ${e('نسي', 'نست')} الدواء، أرسل تنبيه لجهاز${e('ه', 'ها')}.</div>
    ${btn('🔔 إرسال تنبيه', 'sendAlert', 'wide')}`
  : `<h1>المساعدة</h1><div id="answer" class="card">كيف أقدر أساعدك؟</div>
    ${btn('نسيت آخذ الدواء', 'forgot', 'wide alt')}
    ${btn('📞 اتصال بالمرافق', 'call', 'wide')}`) + emergencyBlock();

actions.sendAlert = () => { user.alert = true; toast('انرسل التنبيه ✓ (محاكاة)'); }; // يحفظ التنبيه
actions.seen = () => { user.alert = false; show('home'); }; // يخفي التنبيه
actions.forgot = () => { document.getElementById('answer').textContent = 'لا تأخذ جرعة زيادة، واسأل الطبيب أو الصيدلي. للطوارئ اتصل 911.'; };
actions.call = () => toast('جاري الاتصال بالمرافق… (محاكاة)');