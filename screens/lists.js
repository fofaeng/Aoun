screens.meds = () => `<h1>أدوية اليوم</h1>
  ${meds.map((m, i) => `<div class="card row"><div>💊 <b>${safe(m.n)}</b><br>${time(m.t)}</div>
    <div class="row">${m.done ? '<b>✓ أُخذت</b>' + btn('تراجع', 'toggle', 'alt', i) : btn('تم أخذها', 'toggle', '', i)}</div></div>`).join('')}
  ${user.role === 'comp' ? `<h2>دواء جديد</h2>${field('name', 'اسم الدواء')}${field('hour', 'الوقت', 'time')}${btn('حفظ الدواء', 'saveMed', 'wide')}` : ''}`;

screens.appts = () => `<h1>المواعيد</h1>
  ${appts.map(apptCard).join('')}
  <h2>موعد جديد</h2>
  ${field('name', 'اسم الموعد')}${field('date', 'التاريخ', 'date')}${field('hour', 'الوقت', 'time')}
  <label>المستشفى (اختياري)<select id="hosp"><option value="">بدون</option>${hospitals.map((h, i) => `<option value="${i}">${h.n}</option>`).join('')}</select></label>
  ${field('place', 'تفاصيل الموقع: العيادة، المبنى، الدور (اختياري)')}
  ${btn('حفظ الموعد', 'saveAppt', 'wide')}
  ${btn('🏥 دليل المستشفيات', 'hospitals', 'wide alt')}`;

actions.toggle = i => { meds[i].done = !meds[i].done; show('meds'); }; // أخذت أو تراجع