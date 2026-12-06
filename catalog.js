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
  for (const n of [302, 303, 304]) add(`class-${n}`, `کلاس ${fa(n)}`, { type: 'class', number: n, phase: 3 });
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
  const normalize = value => String(value ?? '').normalize('NFKC')
    .replace(/[۰-۹]/g, c => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c)))
    .replace(/[٠-٩]/g, c => String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)))
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[آأإ]/g, 'ا')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[\u200c\u200d]/g, ' ')
    .replace(/([^\d\s])(\d)/g, '$1 $2').replace(/(\d)([^\d\s])/g, '$1 $2')
    .replace(/\s+/g, ' ').trim().toLowerCase();
  const get = id => places.find(place => place.id === id);
  const location = place => [
    place.building ? get(place.building)?.name : '',
    place.floor === 0 ? 'همکف' : place.floor === 1 ? 'طبقهٔ اول' : '',
    place.side === 'right' ? 'سمت راست' : place.side === 'left' ? 'سمت چپ' : '',
    place.phase ? `فاز ${fa(place.phase)}` : ''
  ].filter(Boolean).join('، ');
  const search = query => {
    const q = normalize(query);
    if (!q) return [];
    const tokens = q.split(' ');
    const matches = places.filter(place => {
      const hay = normalize(`${place.name} ${location(place)} ${place.aliases || ""}`);
      return tokens.every(token => /\d/.test(token)
        ? hay.split(/\s+/).includes(token) : hay.includes(token) || hay.replace(/ /g, '').includes(token));
    }).sort((a, b) => Number(normalize(b.name) === q) - Number(normalize(a.name) === q)
      || (a.number ?? 0) - (b.number ?? 0));
    if (!matches.length && /^(?:دفتر|دفاتر|مدیر)\s*گروه/.test(q)) return [get('departments')];
    return matches;
  };
  window.RAH_MAN = Object.freeze({ places, fa, normalize, get, location, search });
})();
