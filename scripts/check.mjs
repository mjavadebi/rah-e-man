import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';

const scope = { window: {} };
vm.createContext(scope);
vm.runInContext(await readFile(new URL('../catalog.js', import.meta.url), 'utf8'), scope);
const db = scope.window.RAH_MAN;
assert.equal(db.places.length, new Set(db.places.map(p => p.id)).size);
for (const query of ['307', '۳۰۷', '٣٠٧', 'کلاس ۳۰۷', 'كلاس۳۰۷', 'کلاس307']) {
  assert.equal(db.search(query)[0]?.id, 'class-307', query);
}
for (const query of ['آتلیه ۱۵', 'اتلیه15']) assert.equal(db.search(query)[0]?.id, 'atelier-15');
assert.equal(db.search('999999').length, 0);
assert.equal(db.search('3070').length, 0);
assert.equal(db.search('ترنج')[0]?.id, 'toranj');
assert.equal(db.get('class-319').floor, 0);
assert.equal(db.get('class-319').side, 'left');
assert.equal(db.get('atelier-14').floor, 0);
assert.equal(db.get('atelier-17').floor, 1);
assert.equal(db.get('site-38').side, 'right');
assert.equal(db.get('site-31').side, 'left');
for (const n of [302, 303, 304]) {
  assert.equal(db.get(`class-${n}`).building, undefined);
  assert.equal(db.get(`class-${n}`).floor, undefined);
}
for (const place of db.places) {
  assert.equal(place.description, '');
  assert.equal(place.x, undefined);
  assert.equal(place.y, undefined);
  if (place.building) assert.ok(db.get(place.building));
}
for (const file of ['index.html', 'map.html', 'place.html', 'help.html', 'university.html', 'about.html', 'phase.html']) {
  const html = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  assert.ok(html.includes('lang="fa" dir="rtl"'));
  assert.ok(html.includes('width=device-width'));
  assert.ok(!html.includes('src="data.js"'));
  for (const path of [...html.matchAll(/(?:src|href)="([^"?#]+)(?:[?#][^"]*)?"/g)].map(m => m[1])) {
    if (!/^(https?:|tel:|data:)/.test(path)) await access(new URL(`../${path}`, import.meta.url));
  }
}
for (const path of ['assets/rah-man-logo.jpg','assets/banner-university.webp','assets/banner-about.webp','assets/banner-map.webp']) {
  await access(new URL(`../${path}`, import.meta.url));
}
console.log(`Passed: ${db.places.length} unique destinations, room/floor assignments, numeral normalization, local pages and assets.`);

vm.runInContext(await readFile(new URL('../place-content.js', import.meta.url), 'utf8'), scope);
const details = id => scope.window.placeContent(db.get(id), '');
for (const [q, id, phrase] of [
  ['آموزش','education','روزهای زوج'], ['کتابخانه فاز ۱','library-1','مرکزی'],
  ['کتابخانه فاز ۳','library-3','تغییر'], ['انتشارات فاز ۱','publications-1','۱۵:۳۰'],
  ['انتشارات فاز ۳','publications','۱۷:۳۰'], ['سلف','dining','https://samad.app/login'],
  ['استخر','pool','همین ترم'], ['میلاد','milad','ورزشی'],
  ['دفتر گروه گرافیک','department-graphics','مدیر گروه'],
  ['دفتر گروه رشته دیگر','departments','مدیر گروه']
]) {
  assert.equal(db.search(q)[0]?.id,id,q);
  assert.ok(details(id).includes(phrase) && details(id).includes('دی‌ماه ۱۴۰۵'),id);
}
for (const p of db.places.filter(p => p.type === 'department'))
  assert.equal(details(p.id),details('departments'));
for (const q of ['انتخاب واحد','سماد','بوستان','تاکسی']) assert.equal(db.search(q).length,0);

const guide = await readFile(new URL('../university.html', import.meta.url), 'utf8');
assert.equal(guide.match(/<details>/g)?.length, 5);
assert.equal(guide.match(/href="tel:/g)?.length, 2);
for (const link of ['place.html?id=toranj','map.html','https://samad.app/login','https://bustan.tvu.ac.ir/'])
  assert.ok(guide.includes('href="' + link + '"'));
