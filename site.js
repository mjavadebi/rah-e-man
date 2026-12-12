/* Rah-e Man: mobile-first, buildless and usable from GitHub Pages or local files. */
(() => {
  'use strict';
  const db = window.RAH_MAN;
  const page = document.body.dataset.page || 'home';
  const params = new URLSearchParams(location.search);
  const icons = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 8.8a2.5 2.5 0 0 1 4.8.9c0 1.8-2.4 2-2.4 3.8"/><path d="M12 17h.01"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.7"/><path d="m16 16 4.5 4.5"/>',
    home: '<path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/>',
    map: '<path d="m3 5 6-2 6 3 6-2v16l-6 2-6-3-6 2zM9 3v16M15 6v16"/>',
    campus: '<path d="m2 8 10-5 10 5zM4 20h16M2 22h20M6 10v8M10 10v8M14 10v8M18 10v8"/>',
    arrow: '<path d="M20 12H4m6-6-6 6 6 6"/>',
    back: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    fit: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const placeURL = id => `place.html?id=${encodeURIComponent(id)}`;
  const logo = `<svg class="brand-logo" viewBox="450 552 548 944" role="img" aria-label="راه من"><image href="assets/rah-man-logo.jpg" width="1447" height="2048" filter="url(#logoInk)"/></svg>`;
  const header = `<header class="site-header"><button class="header-control menu-control" type="button" aria-label="باز کردن فهرست" aria-expanded="false" aria-controls="siteMenu">${icon('menu')}</button><a class="brand header-control" href="index.html" aria-label="راه من، خانه">${logo}</a><a class="header-control" href="help.html" aria-label="راهنمای استفاده از سایت">${icon('help')}</a></header><nav id="siteMenu" class="site-menu" aria-label="فهرست بخش‌ها" hidden><a href="lessons.html">کلاسم کجاست؟</a><a href="events.html">رویدادهای دانشگاه</a><a href="map.html">نقشهٔ دانشگاه</a><a href="university.html">راهنمای دانشگاه</a><a href="about.html">دربارهٔ راه من</a></nav>`;
  const nav = `<nav class="bottom-nav" aria-label="ناوبری اصلی"><a href="map.html" ${page === 'map' ? 'aria-current="page"' : ''}>${icon('map')}<span>نقشه</span></a><a href="index.html" ${page === 'home' ? 'aria-current="page"' : ''}>${icon('home')}<span>خانه</span></a><a href="university.html" ${['university', 'phase'].includes(page) ? 'aria-current="page"' : ''}>${icon('campus')}<span>دانشگاه</span></a></nav>`;
  const cap = `<svg class="arch-cap" viewBox="0 0 374 83" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--blue)" d="M0 0h374v83H0z"/><path fill="white" d="M0 78C91-15 283-15 374 78v5H0z"/><path d="M7 79C99-4 275-4 367 79" fill="none" stroke="var(--yellow)" stroke-width="1.6"/></svg>`;
  const banner = (kind, title, subtitle, button, href) => `<section class="banner" aria-labelledby="banner-${kind}"><img class="banner-art" src="assets/banner-${kind}.webp" width="1200" height="600" alt="" loading="${kind === 'university' ? 'eager' : 'lazy'}"><div class="banner-copy"><h2 id="banner-${kind}">${title}</h2><p>${subtitle}</p><a class="button" href="${href}"><span>${button}</span>${icon('arrow')}</a></div></section>`;
  const home = () => `<main id="main" class="home-main">
    ${cap}<section class="hero" aria-labelledby="heroTitle"><h1 id="heroTitle"><img src="assets/hero-lettering.webp" width="960" height="625" fetchpriority="high" alt="از اینجا به کجا؟"></h1><p class="hero-subtitle">مقصدت رو پیدا کن.</p><a class="home-search" href="map.html?focus=search" aria-label="جست‌وجوی مکان؛ باز کردن صفحه نقشه">${icon('search')}<span>نام مکان یا شماره کلاس</span></a></section>
    <div class="home-banners">
      ${banner('university', 'اولین بارته اینجایی؟', 'با دانشگاه آشنا شو', 'راهنمای دانشگاه', 'university.html')}
      ${banner('map', 'کجا می‌خوای بری؟', 'مقصدت رو روی نقشه پیدا کن', 'باز کردن نقشه', 'map.html')}
      ${banner('lessons', 'کلاست کجاست؟', 'درس یا استادت رو جست‌وجو کن', 'پیدا کردن کلاس', 'lessons.html')}
      ${banner('about', 'دربارهٔ راه من', 'راهنمای استفاده و داستان ساخت', 'آشنایی با راه من', 'about.html')}
    </div>
  </main><footer class="site-footer" id="siteFooter"><strong>راه من</strong><p>راهنمای دانشگاه ملی مهارت شریعتی تهران</p><p>آدرس: خانی آباد نو</p><p>طراح سایت: فاطیما فیض آبادی</p><div class="footer-rule" aria-hidden="true"></div></footer>`;
  const map = () => `<main id="main" class="map-main"><div class="page-heading"><h1>مقصدت رو پیدا کن</h1><p>روی نقشه انتخاب کن یا نام و شمارهٔ مکان رو جست‌وجو کن.</p></div>
    <section class="map-area" aria-label="نقشهٔ دانشگاه"><div class="map-toolbar"><button type="button" id="zoomIn" class="map-control" aria-label="بزرگ‌نمایی">${icon('plus')}</button><button type="button" id="zoomOut" class="map-control" aria-label="کوچک‌نمایی">${icon('minus')}</button><button type="button" id="resetView" class="map-control fit-control">${icon('fit')}<span>نمای کامل</span></button><output id="zoomLevel" aria-live="polite" class="zoom-level">۱۰۰٪</output></div>
      <div class="map-viewport" id="mapViewport" tabindex="0" role="region" aria-label="جای نقشهٔ دانشگاه، برای بزرگ‌نمایی از دکمه‌ها یا دو انگشت استفاده کن"><div class="map-placeholder" id="mapContent"><svg viewBox="0 0 680 420" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="M43 141 116 116 210 101 324 80 449 59 489 83 519 132 592 150 626 209 607 291 558 306 477 286 414 322 331 331 270 355 179 325 110 338 45 303 35 221Z"/></svg><span>نقشهٔ دانشگاه</span></div></div>
    </section>
    <section class="map-search-section" aria-label="جست‌وجوی مقصد"><label class="field-label" for="placeSearch">کجا می‌خوای بری؟</label><form class="search-form" id="searchForm" role="search"><div class="search-input-wrap">${icon('search')}<input id="placeSearch" name="q" type="search" autocomplete="off" placeholder="نام مکان یا شماره کلاس" aria-controls="searchResults" enterkeyhint="search"><button type="button" class="clear-search" id="clearSearch" aria-label="پاک کردن جست‌وجو" hidden>${icon('close')}</button></div><button class="search-submit" type="submit">پیدا کن</button></form><p class="search-hint">مثلاً کلاس ۳۰۷، آتلیه ۱۵ یا ترنج</p><p class="sr-only" id="searchStatus" aria-live="polite" role="status"></p><div class="search-results" id="searchResults" hidden></div></section>
    <section class="destination-card" id="destinationCard" aria-label="مقصد انتخاب‌شده" hidden></section>
  </main>`;
  const lessonsPage = () => `<main id="main" class="detail-main lesson-main"><a class="back-link" href="index.html">${icon('back')}برگشت به خانه</a><div class="page-heading"><h1>کلاسم کجاست؟</h1><p>نام درس یا استاد رو جست‌وجو کن.</p></div><p class="demo-notice" role="note">این برنامه فقط برای نمایش عملکرد سایت ساخته شده و کلاس، روز، ساعت و بقیهٔ اطلاعات ساختگی‌ هستند.</p><form id="lessonForm" class="search-form" role="search"><label class="sr-only" for="lessonSearch">نام درس یا استاد</label><div class="search-input-wrap">${icon('search')}<input id="lessonSearch" type="search" placeholder="مثلاً طراحی پوستر یا استاد صدر ممتاز" autocomplete="off" enterkeyhint="search" aria-controls="lessonResults"></div><button class="search-submit" type="submit">پیدا کن</button></form><p id="lessonCount" class="search-hint" role="status" aria-live="polite"></p><div id="lessonResults" class="lesson-results"></div></main>`;
  const titles = { help: 'راهنمای استفاده از سایت', university: 'راهنمای دانشگاه', about: 'دربارهٔ راه من', phase: 'فازهای دانشگاه', events: 'رویدادهای دانشگاه' };
  const usageGuide = `
      <h2>چطور از راه من استفاده کنم؟</h2>
      <h3>دنبال کلاس یا مکان خاصی می‌گردی؟</h3>
      <p>توی صفحهٔ نقشه، نام مکان یا شمارهٔ کلاس رو جست‌وجو کن. از بین نتیجه‌ها، مقصدت رو انتخاب کن تا مشخصاتش رو ببینی. برای دیدن صفحهٔ اون مکان، روی «اطلاعات بیشتر» بزن.</p>
      <a class="button" href="map.html?focus=search">باز کردن نقشه</a>
      <h3>اولین بارته اینجایی؟</h3>
      <p>برای آشنایی با بخش‌های مختلف دانشگاه و پیدا کردن اطلاعاتی که روزهای اول بهشون نیاز داری، به «راهنمای دانشگاه» سر بزن.</p>
      <a class="button" href="university.html">راهنمای دانشگاه</a>`;
  const detailPage = () => {
    const place = page === 'place' ? db.get(params.get('id')) : null;
    const title = page === 'place' ? (place?.name || 'مکان پیدا نشد') : titles[page];
    document.title = `${title} | راه من`;
    const back = page === 'place' ? `map.html${place ? '?place=' + encodeURIComponent(place.id) : ''}` : 'index.html';
    let content = '<section class="empty-content" aria-label="توضیحات"></section>';
    if (place?.id === 'toranj') content = `<section class="toranj-plans" aria-label="نقشهٔ طبقات ترنج">
      <p>ساختمان ترنج توی فاز ۳ قرار داره و دو طبقه داره. برای پیدا کردن کلاس، آتلیه یا سایت، نقشهٔ طبقه‌ات رو ببین.</p>
      <a href="assets/toranj-floors.webp?v=2">
        <strong>همکف</strong><span class="plan-window"><img src="assets/toranj-floors.webp?v=2" alt="نقشهٔ همکف، ورودی ساختمان، کلاس‌ها، آتلیهٔ ۱۴ و سرویس بهداشتی"></span>
        <strong>طبقهٔ اول</strong><span class="plan-window upstairs"><img src="assets/toranj-floors.webp?v=2" alt="نقشهٔ طبقهٔ اول، ورودی، آتلیه‌های ۱۵ تا ۱۷، سایت‌های ۳۱ تا ۳۸ و سرویس بهداشتی"></span>
        مشاهدهٔ نقشه در اندازهٔ اصلی
      </a>
    </section>`;
    if (place && window.placeContent) content = window.placeContent(place, content);
    if (page === 'university') content = document.getElementById('campus-guide').outerHTML;
    if (page === 'events') content = '<div id="events-root"></div>';
    if (page === 'help') content = `<section class="about-panel">${usageGuide}</section>`;
    if (page === 'about') {
      const template = document.getElementById('about-content');
      template.content.querySelector('#guide').innerHTML = usageGuide;
      content = template.innerHTML;
    }
    if (page === 'place' && !place) content = '<p>این مکان در فهرست موجود نیست.</p>';
    return `<main id="main" class="detail-main"><a class="back-link" href="${back}">${icon('back')}<span>${page === 'place' ? 'برگشت به نقشه' : 'برگشت به خانه'}</span></a><div class="page-heading"><h1>${escape(title)}</h1>${place && db.location(place) ? `<p>${escape(db.location(place))}</p>` : ''}</div>${content}</main>`;
  };
  document.body.classList.add(page === 'home' ? 'is-home' : 'is-inner');
  document.getElementById('app').innerHTML = `<svg class="svg-defs" aria-hidden="true"><defs><filter id="logoInk" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="1.25" intercept="-.25"/><feFuncG type="linear" slope=".80392" intercept=".19608"/><feFuncB type="linear" slope=".41667" intercept=".58333"/></feComponentTransfer></filter></defs></svg><a class="skip-link" href="#main">رفتن به محتوای اصلی</a><div class="app-shell">${header}${page === 'home' ? home() : page === 'map' ? map() : page === 'lessons' ? lessonsPage() : detailPage()}${nav}</div>`;
  const menuButton = document.querySelector('.menu-control');
  const siteMenu = document.getElementById('siteMenu');
  const closeMenu = () => { siteMenu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'باز کردن فهرست'); };
  menuButton.addEventListener('click', () => {
    siteMenu.hidden = !siteMenu.hidden;
    menuButton.setAttribute('aria-expanded', String(!siteMenu.hidden));
    menuButton.setAttribute('aria-label', siteMenu.hidden ? 'باز کردن فهرست' : 'بستن فهرست');
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => { if (!siteMenu.hidden && !siteMenu.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  if (page === 'lessons') {
    const input = document.getElementById('lessonSearch');
    const results = document.getElementById('lessonResults');
    const count = document.getElementById('lessonCount');
    const render = () => {
      const q = db.normalize(input.value);
      const normalizedQuery = q.replace(/^استاد\s+/, '').replace(/\s+/g, '');
      const found = q ? window.RAH_LESSONS.filter(row => db.normalize(row.title + ' ' + row.teacher).replace(/\s+/g, '').includes(normalizedQuery)) : window.RAH_LESSONS;
      count.textContent = q ? `${db.fa(found.length)} نتیجه پیدا شد` : 'همهٔ درس‌های نمونه';
      results.innerHTML = found.length ? found.map(row => {
        const place = db.get(row.placeId);
        const locationLabel = place ? `${place.name}، ${db.location(place)}` : 'مکان مشخص نشده';
        return `<article class="lesson-card"><h2>${escape(row.title)}</h2><p>استاد ${escape(row.teacher)} · ${escape(row.day)} · ${escape(row.time)}</p><p>${escape(locationLabel)}</p><a class="button" href="map.html?place=${encodeURIComponent(row.placeId)}">نمایش مکان در نقشه ${icon('arrow')}</a></article>`;
      }).join('') : '<p class="lesson-empty">در برنامهٔ نمونه نتیجه‌ای پیدا نشد. نام درس یا استاد رو دوباره بررسی کن.</p>';
    };
    document.getElementById('lessonForm').addEventListener('submit', event => { event.preventDefault(); render(); });
    input.addEventListener('input', render);
    render();
  }
  if (page === 'about') {
    const tabs = [...document.querySelectorAll('.about-tabs [role="tab"]')];
    function selectTab(selected) {
      for (const tab of tabs) {
        const active = tab === selected;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
      }
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', event => {
        const next = {
          ArrowLeft: (index + 1) % tabs.length,
          ArrowRight: (index + tabs.length - 1) % tabs.length,
          Home: 0,
          End: tabs.length - 1
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        selectTab(tabs[next]);
        tabs[next].focus();
      });
    });
  }
  // Fixed navigation withdraws only near the home footer, and returns on upward scroll.
  if (page === 'home') {
    const footer = document.getElementById('siteFooter');
    const navigation = document.querySelector('.bottom-nav');
    let footerVisible = false, lastY = scrollY, direction = 1, pending = false;
    const setHidden = value => {
      navigation.classList.toggle('is-hidden', value);
      navigation.inert = value;
    };
    new IntersectionObserver(entries => {
      footerVisible = entries[0].isIntersecting;
      setHidden(footerVisible && direction > 0);
    }, { threshold: 0.06 }).observe(footer);
    addEventListener('scroll', () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        const difference = scrollY - lastY;
        if (Math.abs(difference) > 3) {
          direction = Math.sign(difference);
          setHidden(footerVisible && direction > 0);
          lastY = scrollY;
        }
        pending = false;
      });
    }, { passive: true });
  }
  if (page !== 'map') return;
  const input = document.getElementById('placeSearch');
  const results = document.getElementById('searchResults');
  const status = document.getElementById('searchStatus');
  const clear = document.getElementById('clearSearch');
  const card = document.getElementById('destinationCard');
  const form = document.getElementById('searchForm');
  let matches = [], selectedId = null;
  const replaceParams = value => {
    try { history.replaceState(null, '', `map.html${value ? '?' + value : ''}`); } catch (_) { /* file:// may restrict history */ }
  };
  const select = place => {
    selectedId = place.id;
    input.value = place.name;
    clear.hidden = false;
    results.hidden = true;
    card.hidden = false;
    card.innerHTML = `<div class="destination-title">${icon('pin')}<h2>${escape(place.name)}</h2><button type="button" class="icon-button" id="deselectPlace" aria-label="بستن مقصد انتخاب‌شده">${icon('close')}</button></div>${db.location(place) ? `<p>${escape(db.location(place))}</p>` : ''}<div class="destination-actions"><a class="button" href="${placeURL(place.id)}">اطلاعات بیشتر</a>${place.building ? `<a class="text-link" href="${placeURL(place.building)}">${escape(db.get(place.building).name)}</a>` : ''}</div>`;
    document.getElementById('deselectPlace').addEventListener('click', () => { resetSearch(); input.focus(); });
    status.textContent = `${place.name} انتخاب شد. ${db.location(place)}`;
    replaceParams(new URLSearchParams({ place: place.id }).toString());
    input.blur();
    // Map coordinates are intentionally absent until the final campus SVG is supplied.
    // An accurate marker/focus can be added here without changing search or URLs.
    card.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
  };
  function resetSearch() {
    input.value = '';
    selectedId = null;
    results.replaceChildren();
    results.hidden = true;
    card.hidden = true;
    clear.hidden = true;
    matches = [];
    status.textContent = '';
    replaceParams('');
  }
  const renderResults = () => {
    const query = input.value.trim();
    clear.hidden = !query;
    if (selectedId) { selectedId = null; card.hidden = true; }
    if (!query) { resetSearch(); return; }
    matches = db.search(query);
    results.hidden = false;
    results.innerHTML = matches.length ? `<p class="result-count">${db.fa(matches.length)} مکان پیدا شد</p><ul>${matches.map(place => `<li><button type="button" class="result-item" data-place-id="${escape(place.id)}">${icon('pin')}<span><strong>${escape(place.name)}</strong>${db.location(place) ? `<small>${escape(db.location(place))}</small>` : ''}</span>${icon('arrow')}</button></li>`).join('')}</ul>` : '<div class="empty-results"><strong>مکانی پیدا نشد</strong><p>نام یا شماره رو دوباره بررسی کن.</p></div>';
    status.textContent = matches.length ? `${db.fa(matches.length)} مکان پیدا شد` : 'مکانی پیدا نشد';
    replaceParams(new URLSearchParams({ q: query }).toString());
  };
  input.addEventListener('input', renderResults);
  input.addEventListener('focus', () => { if (input.value && !selectedId) renderResults(); });
  clear.addEventListener('click', () => { resetSearch(); input.focus(); });
  results.addEventListener('click', event => {
    const item = event.target.closest('[data-place-id]');
    if (item) select(db.get(item.dataset.placeId));
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (selectedId) { card.scrollIntoView({ block: 'nearest' }); return; }
    renderResults();
    if (matches.length === 1) select(matches[0]);
    else results.querySelector('button')?.focus();
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); results.querySelector('button')?.focus(); }
    if (event.key === 'Escape') { results.hidden = true; input.blur(); }
  });
  results.addEventListener('keydown', event => {
    const buttons = [...results.querySelectorAll('button')];
    const index = buttons.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') { event.preventDefault(); buttons[(index + 1) % buttons.length]?.focus(); }
    if (event.key === 'ArrowUp') { event.preventDefault(); index > 0 ? buttons[index - 1].focus() : input.focus(); }
    if (event.key === 'Escape') { results.hidden = true; input.focus(); }
  });
  // Zoom/pan stays inside this map viewport; the web page never scrolls sideways.
  const viewport = document.getElementById('mapViewport');
  const content = document.getElementById('mapContent');
  const zoomOutput = document.getElementById('zoomLevel');
  let scale = 1, x = 0, y = 0, gesture = null;
  const pointers = new Map();
  const draw = () => {
    const mx = viewport.clientWidth * (scale - 1) / 2;
    const my = viewport.clientHeight * (scale - 1) / 2;
    x = Math.max(-mx, Math.min(mx, x));
    y = Math.max(-my, Math.min(my, y));
    content.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    zoomOutput.textContent = `${db.fa(Math.round(scale * 100))}٪`;
    document.getElementById('zoomOut').disabled = scale <= 1;
    document.getElementById('zoomIn').disabled = scale >= 4;
  };
  const zoom = delta => { scale = Math.max(1, Math.min(4, scale + delta)); draw(); };
  document.getElementById('zoomIn').addEventListener('click', () => zoom(.4));
  document.getElementById('zoomOut').addEventListener('click', () => zoom(-.4));
  document.getElementById('resetView').addEventListener('click', () => { scale = 1; x = 0; y = 0; draw(); });
  viewport.addEventListener('keydown', event => {
    if (['+', '=', '-', '0', 'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'].includes(event.key)) event.preventDefault();
    if (event.key === '+' || event.key === '=') zoom(.4);
    if (event.key === '-') zoom(-.4);
    if (event.key === '0') { scale = 1; x = 0; y = 0; draw(); }
    if (event.key === 'ArrowLeft') x -= 24;
    if (event.key === 'ArrowRight') x += 24;
    if (event.key === 'ArrowUp') y -= 24;
    if (event.key === 'ArrowDown') y += 24;
    draw();
  });
  const startGesture = () => {
    const p = [...pointers.values()];
    gesture = p.length >= 2 ? { distance: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), scale }
      : p.length ? { start: p[0], x, y } : null;
  };
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    viewport.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    startGesture();
  });
  viewport.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId) || !gesture) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const p = [...pointers.values()];
    if (p.length >= 2 && gesture.distance) scale = Math.max(1, Math.min(4, gesture.scale * Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) / gesture.distance));
    else if (p.length === 1 && gesture.start) { x = gesture.x + p[0].x - gesture.start.x; y = gesture.y + p[0].y - gesture.start.y; }
    draw();
  });
  const endPointer = event => { pointers.delete(event.pointerId); startGesture(); };
  viewport.addEventListener('pointerup', endPointer);
  viewport.addEventListener('pointercancel', endPointer);
  viewport.addEventListener('wheel', event => { if (event.ctrlKey) { event.preventDefault(); zoom(event.deltaY < 0 ? .1 : -.1); } }, { passive: false });
  addEventListener('resize', draw);
  draw();
  if (params.has('q')) { input.value = params.get('q'); renderResults(); }
  if (params.has('place') && db.get(params.get('place'))) select(db.get(params.get('place')));
  if (params.get('focus') === 'search') requestAnimationFrame(() => input.focus({ preventScroll: false }));
})();
