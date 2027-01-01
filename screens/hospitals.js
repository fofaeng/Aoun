// دليل مستشفيات الرياض (راجع الأرقام من المواقع الرسمية)
const hospitals = [
  { n:'مستشفى الملك فيصل التخصصي', a:'طريق مكة المكرمة', p:'0114647272', q:'King Faisal Specialist Hospital Riyadh' },
  { n:'مدينة الملك سعود الطبية (الشميسي)', a:'حي عليشة', p:'0114355555', q:'King Saud Medical City Riyadh' },
  { n:'مدينة الملك فهد الطبية', a:'الرياض', p:'8001277000', q:'King Fahad Medical City Riyadh' },
  { n:'مستشفى الملك خالد الجامعي', a:'جامعة الملك سعود', p:'0114670000', q:'King Khalid University Hospital Riyadh' }
];
screens.hospitals = () => `<h1>مستشفيات الرياض</h1>
  ${hospitals.map((h, i) => `<div class="card"><b>🏥 ${h.n}</b><br>${h.a}<br><span dir="ltr">${h.p}</span>
  <div class="grid">${btn('🗺️ الموقع', 'map', '', i)}${btn('📞 اتصال', 'dial', 'alt', i)}</div></div>`).join('')}
  ${btn('رجوع للمواعيد', 'appts', 'wide alt')}`;
actions.map = i => window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(hospitals[i].q), '_blank');
actions.dial = i => { location.href = 'tel:' + hospitals[i].p; };
