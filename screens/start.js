screens.start = () => `<h1>أهلاً وسهلاً</h1><p>مين بيستخدم التطبيق؟</p>
  ${btn('🧓 كبير السن', 'asElder', 'wide')}
  ${btn('🤝 المرافق', 'asComp', 'wide alt')}`;

screens.gender = () => `<h1>اختيار الجنس</h1>
  ${btn('رجل', 'male', 'wide')}
  ${btn('امرأة', 'female', 'wide alt')}`;

actions.asElder = () => { user.role = 'elder'; show('gender'); }; // يحفظ الدور
actions.asComp = () => { user.role = 'comp'; show('gender'); };
const choose = g => { user[user.role] = g; show(user.role === 'elder' ? 'home' : 'link'); }; // يحفظ الجنس
actions.male = () => choose('m');
actions.female = () => choose('f');