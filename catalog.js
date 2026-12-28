/* Only names and room assignments explicitly supplied by the project owner.
   No coordinates, routes, opening hours, or descriptive copy are inferred.
   Each item has its own stable place.html?id=… address. */
(() => {
  'use strict';
  const fa = n => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  const places = [];
  const add = (id, name, extra = {}) => places.push({ id, name, description: '', ...extra });
  add('toranj', 'ساختمان ترنج', { type: 'building', phase: 3 });
  const rooms = (start, end, type, label, floor, side) => {
    for (let n = start; n <= end; n++) add(`${type}-${n}`, `${label} ${fa(n)}`, {
      type, number: n, phase: 3, building: 'toranj', floor, side
    });
  };
  rooms(307, 313, 'class', 'کلاس', 0, 'right');
  rooms(314, 319, 'class', 'کلاس', 0, 'left');
  rooms(14, 14, 'atelier', 'آتلیه', 0, 'left');
  rooms(15, 17, 'atelier', 'آتلیه', 1, 'right');
  rooms(31, 37, 'site', 'سایت', 1, 'left');
  rooms(38, 38, 'site', 'سایت', 1, 'right');
  // Phase-three junction destinations; precise building/floor not yet supplied.
  for (const n of [302, 303, 304, 306]) add(`class-${n}`, `کلاس ${fa(n)}`, { type: 'class', number: n, phase: 3 });
  for (const n of [...Array.from({ length: 10 }, (_, i) => i + 1), 12, 13]) {
    add(`atelier-${n}`, `آتلیه ${fa(n)}`, { type: 'atelier', number: n, phase: 3 });
  }
  for (const [id, name] of [
    ['publications', 'انتشارات فاز ۳'], ['restroom', 'سرویس بهداشتی'],
    ['association', 'دفتر انجمن'], ['audiovisual', 'مسئول سمعی بصری'],
    ['basij', 'بسیج دانشجویی'], ['amphitheater', 'آمفی تئاتر'],
    ['faculty-office', 'دفتر اساتید'], ['administration', 'ساختمان امور اداری']
  ]) add(id, name, { type: 'service', phase: 3 });
  for (const [id,name,phase,aliases] of [
    ['industry','ساختمان صنعت',1], ['leadership','دفتر نمایندگی نهاد رهبری',1,'ساختمان نهاد'],
    ['education','ساختمان آموزش',1,'امور آموزشی فارغ التحصیلان'],
    ['library-1','کتابخانهٔ مرکزی',1,'کتابخانه کتاب خانه عضویت امانت'],
    ['publications-1','انتشارات فاز ۱',1,'چاپ تکثیر'],
    ['photography','ساختمان عکاسی',2], ['parnian','ساختمان پرنیان',2],
    ['gallery','نمایشگاه دانشگاه',2], ['library-3','کتابخانهٔ فاز ۳',3,'کتابخانه کتاب خانه امانت'],
    ['milad','سالن میلاد',3,'سالن ورزشی ورزش تربیت بدنی'],
    ['pool','استخر',null,'شنا پشت فاز ۳'], ['dining','سلف',null,'غذا غذاخوری ناهار شام'],
  ]) add(id,name,{type:'service',phase,aliases});
  add('departments','دفاتر گروه‌های آموزشی',{type:'department', aliases:'دفتر گروه مدیر گروه'});
  // No building or floor is assigned until each department's location is confirmed.
  for (const [key,subject] of [
    ['art','هنر'], ['graphics','گرافیک'], ['painting','نقاشی'], ['architecture','معماری'],
    ['photography','عکاسی'], ['sewing','طراحی دوخت'], ['textile','طراحی پارچه'],
    ['fashion','طراحی لباس'], ['electrical','برق'], ['computer','کامپیوتر'], ['sports','تربیت بدنی']
  ]) add('department-' + key,'دفتر گروه ' + subject,{
    type:'department',aliases:'دفاتر گروه‌های آموزشی مدیر گروه ' + subject
  });
  // Geometry is linked by id in map.html. Room numbers stay part of their names.
  for (let n = 1; n <= 3; n++) add('phase-' + n, 'فاز ' + fa(n), {
    type: 'phase', aliases: ['فاز یک فاز اول', 'فاز دو فاز دوم', 'فاز سه فاز سوم'][n-1]
  });
  for (let n = 2; n <= 10; n++) add('dormitory-' + n, 'خوابگاه ' + fa(n), { type: 'dormitory' });
  for (const [id, name, phase, aliases] of [
    ['entrance','ورودی اصلی دانشگاه',null,'در اصلی درب اصلی سردر ورودی دانشکده'],
    ['entry-3','ورودی فاز ۳',3,'در فاز سه'],
    ['dorms','خوابگاه‌ها',null,'خوابگاه دانشجویی'],
    ['student-affairs','ساختمان امور دانشجویی',1,'معاونت دانشجویی'],
    ['general','دروس عمومی',1,'کلاس های عمومی'],
    ['dana','دانا',1,'ساختمان دانا'], ['hekmat','ساختمان حکمت',1],
    ['hall','تالار',1], ['bahar','بهار'], ['central-square','میدان مرکزی'],
    ['majlesi','ساختمان باقر مجلسی',2], ['design','دانشکده‌ی طراحی و دوخت',2,'دانشکده طراحی دوخت'],
    ['diba','ساختمان دیبا',2], ['pitch','زمین چمن',null,'زمین فوتبال'],
    ['green','فضای سبز'], ['workshops','کارگاه‌ها',null,'کارگاه'],
    ['studios','آتلیه‌های هنر و معماری',3,'آتلیه ها استودیو'],
    ['agriculture','کشاورزی',3,'گروه کشاورزی'], ['urban-planning','شهرسازی',3,'گروه شهرسازی'],
    ['pantry','آبدارخانه',3], ['management-faculty','اعضای هیئت علمی گروه علوم اداری',3,'هیات علمی علوم اداری'],
    ['daneshjou','خیابان دانشجو'], ['kazemi','خیابان شهید کاظمی'],
    ['pajouhesh','خیابان پژوهش'], ['arghavan','بلوار ارغوان'], ['danesh','بلوار دانش'],
    ['farhang','بلوار فرهنگ'], ['bustan','بلوار بوستان'], ['kaj','بلوار کاج'], ['roya','بلوار رویا']
  ]) add(id, name, { type: 'landmark', phase, aliases });
  add('department-management','دفتر گروه علوم اداری و حسابداری', {type:'department', phase:3});
  const get = id => places.find(place => place.id === id);
  for (const id of ['departments', 'department-art', 'department-architecture']) get(id).phase = 3;
  for (const [id, aliases] of Object.entries({
    'library-1':'کتابخونه مرکزی کتابخونه فاز ۱', 'library-3':'کتابخونه فاز ۳',
    dining:'سلف سرویس', restroom:'دستشویی توالت wc', amphitheater:'آمفی‌تئاتر سالن همایش',
    milad:'سالن ورزشی میلاد', basij:'انجمن بسیج دانشجویی', toranj:'ترنج',
    'faculty-office':'اتاق اساتید استادان', audiovisual:'سمعی و بصری'
  })) get(id).aliases = ((get(id).aliases || '') + ' ' + aliases).trim();
  const normalize = value => String(value ?? '').normalize('NFKC')
    .replace(/[۰-۹]/g, c => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c)))
    .replace(/[٠-٩]/g, c => String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)))
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[آأإ]/g, 'ا')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/ه(?:\u200c| )ی(?=\s)/g, 'ه')
    .replace(/[\u200c\u200d]/g, ' ')
    .replace(/([^\d\s])(\d)/g, '$1 $2').replace(/(\d)([^\d\s])/g, '$1 $2')
    .replace(/\s+/g, ' ').trim().toLowerCase();
  const location = place => [
    place.building ? get(place.building)?.name : '',
    place.floor === 0 ? 'همکف' : place.floor === 1 ? 'طبقهٔ اول' : '',
    place.side === 'right' ? 'سمت راست' : place.side === 'left' ? 'سمت چپ' : '',
    place.phase ? `فاز ${fa(place.phase)}` : ''
  ].filter(Boolean).join('، ');
  // Match exact names before substrings, floor metadata or related buildings.
  const key = value => normalize(value).replace(/\s/g, '');
  const index = places.map(place => {
    const name = key(place.name);
    const short = key(place.name.replace(/^(?:ساختمان|دانشکده‌ی|دفتر گروه|بلوار|خیابان|سالن)\s+/, ''));
    const hay = normalize([place.name, location(place), place.aliases].join(' '));
    const flat = key(hay);
    const numbers = new Set(hay.match(/\d+/g));
    return {place, name, short, hay, flat, numbers};
  });
  const exact = (query, place) => {
    const q = key(query);
    const entry = index.find(item => item.place === place);
    return !!entry && (q === entry.name || q === entry.short || (place.number != null && String(place.number) === q));
  };
  const search = query => {
    const q = normalize(query);
    if (!q) return [];
    const tokens = q.split(' '), compact = key(q);
    const roomQuery = q.match(/^(کلاس|اتلیه|سایت) (\d+)$/);
    const matches = index.filter(row => {
      if (roomQuery) return row.name === compact;
      return tokens.every(t => /^\d+$/.test(t)
        ? row.numbers.has(t) : row.hay.includes(t) || row.flat.includes(t));
    });
    const rank = row => row.name === compact ? 0
      : row.short === compact || String(row.place.number ?? '') === compact ? 1
      : row.name.includes(compact) ? 2 : 3;
    matches.sort((a,b) => rank(a) - rank(b) || (a.place.number ?? 0) - (b.place.number ?? 0));
    if (!matches.length && /^(?:دفتر|دفاتر|مدیر)\s*گروه/.test(q)) return [get('departments')];
    return matches.map(row => row.place);
  };
  window.RAH_MAN = Object.freeze({ places, fa, normalize, get, location, search, exact });
})();
