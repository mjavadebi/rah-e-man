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
    if (!/^(https?:|data:)/.test(path)) await access(new URL(`../${path}`, import.meta.url));
  }
}
for (const path of ['assets/rah-man-logo.jpg','assets/banner-university.webp','assets/banner-about.webp','assets/banner-map.webp']) {
  await access(new URL(`../${path}`, import.meta.url));
}
console.log(`Passed: ${db.places.length} unique destinations, room/floor assignments, empty content, numeral normalization, local pages and assets.`);
