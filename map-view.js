// SVG coordinates stay in the original plan's units. Labels are HTML so their
// text remains the same readable size while the drawing zooms underneath them.
'use strict';
window.createCampusMap = function ({onSelect, onClear}) {
  const db = window.RAH_MAN;
  const byId = id => document.getElementById(id);
  const viewport = byId('mapViewport');
  const svg = byId('campusPlan').content.querySelector('svg').cloneNode(true);
  const layer = document.createElement('div');
  layer.className = 'campus-labels';
  const floors = byId('toranjFloors');
  viewport.prepend(svg, layer);
  const plus = byId('zoomIn'), minus = byId('zoomOut'), output = byId('zoomLevel');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const home = {x:632.5, y:293, z:1};
  const maxZoom = 92;
  let camera = {...home}, width, height, base, scale, animation;
  let floor = 0, selected = null;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const coords = str => str.split(' ').map(Number);

  // data-since, data-until are CSS pixels per plan unit. A shared room has
  // separate IDs on its two floors. The geometry is never duplicated.
  const entries = [];
  const byPlace = new Map(), byShape = new Map();
  function register(node, id) {
    const data = node.dataset;
    const [x,y] = coords(data.at), [lx,ly] = coords(data.label || data.at);
    const place = db.get(id);
    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'map-label';
    if (node.classList.contains('district')) label.classList.add('phase-label');
    if (node.classList.contains('road')) label.classList.add('street-label');
    if (id === 'restroom') label.classList.add('wc-label');
    label.textContent = id === 'restroom' ? 'WC' : place.name;
    label.setAttribute('aria-label',place.name);
    label.dataset.target = id;
    label.addEventListener('click', event => { if (!event.detail) onSelect(place); });
    layer.append(label);
    const item = {id, node, label, x, y, lx, ly, floor: place.floor,
      since: Number(data.since), until: Number(data.until || Infinity), span: Number(data.width)};
    entries.push(item);
    if (!byPlace.has(id)) byPlace.set(id, []);
    byPlace.get(id).push(item);
    if (!byShape.has(node)) byShape.set(node, []);
    byShape.get(node).push(item);
  }
  for (const node of svg.querySelectorAll('[data-place]')) {
    register(node, node.dataset.place);
    if (node.dataset.upper) register(node, node.dataset.upper);
  }
  const building = svg.querySelector('[data-building="toranj"]');
  const mapPoint = (x,y) => ({x: camera.x + (x-width/2)/scale, y: camera.y + (y-height/2)/scale});
  const screenX = x => width/2 + (x-camera.x)*scale;
  const screenY = y => height/2 + (y-camera.y)*scale;
  const onFloor = item => item.floor === undefined || item.floor === floor;
  let priority;
  function measure() {
    // Re-measure once after the web font loads, never on a pinch/pan frame.
    for (const e of entries) e.label.hidden = false;
    for (const e of entries) {
      e.w = e.label.offsetWidth;
      e.h = e.label.offsetHeight;
    }
  }
  function drawLabels() {
    // Reserve room for the floor switch and selected name before placing
    // other names. Suppress labels which would collide or get cut in half.
    const occupied = [];
    if (!floors.hidden) occupied.push([width/2-91,height-53,width/2+91,height]);
    for (const e of priority) {
      const picked = e.id === selected;
      const area = e.node.classList.contains('district');
      const x = screenX(picked ? e.x : e.lx), y = screenY(picked ? e.y : e.ly);
      const {w, h} = e;
      const left = Math.round(x - w/2);
      const top = Math.round(y - (picked && !area ? h+11 : h/2));
      const right = left+w, bottom = top+h+(picked ? 13 : 0);
      const show = camera.z > 1.18 && onFloor(e) && (picked || (scale >= e.since && scale < e.until))
        && left >= 2 && right <= width-2 && top >= 1 && bottom < height
        && !occupied.some(([l,t,r,b]) => left < r+3 && right+3 > l && top < b+2 && bottom+2 > t);
      if (e.label.hidden === show) e.label.hidden = !show;
      if (!show) continue;
      e.label.style.transform = 'translate(' + left + 'px,' + top + 'px)';
      occupied.push([left,top,right,bottom]);
    }
  }
  function draw() {
    scale = base*camera.z;
    // At full extent, lock the plan in the middle. At close range allow a
    // half-screen margin so even an outer building can be brought to centre.
    const margin = Math.min(1, (camera.z-1)/1.6);
    camera.x = clamp(camera.x,home.x-607*margin,home.x+607*margin);
    camera.y = clamp(camera.y,home.y-265*margin,home.y+265*margin);
    const corner = mapPoint(0,0);
    svg.setAttribute('viewBox', [corner.x, corner.y, width/scale, height/scale].join(' '));
    svg.classList.toggle('show-detail', camera.z >= 1.55);
    svg.classList.toggle('show-rooms', scale >= 1.25);
    svg.classList.toggle('upper-floor', floor === 1);
    svg.classList.toggle('overview', camera.z <= 1.18);
    floors.hidden = scale < 2 || screenX(959)<12 || screenX(929)>width-12 ||
      screenY(446)<12 || screenY(365)>height-12;
    if (!floors.hidden) for (const b of floors.children) {
      b.setAttribute('aria-pressed', Number(b.dataset.floor) === floor ? 'true' : 'false');
    }
    drawLabels();
    const percent = db.fa(Math.round(camera.z*100)) + '٪';
    if (output.textContent !== percent) output.textContent = percent;
    minus.disabled = camera.z <= 1;
    plus.disabled = camera.z >= maxZoom;
  }
  function resize() {
    width = viewport.clientWidth;
    height = viewport.clientHeight;
    if (!width || !height) return;
    base = Math.min(width/1253, height/562);
    draw();
  }
  function stop() { cancelAnimationFrame(animation); }
  function move(target, smooth = true) {
    stop();
    target.z = clamp(target.z,1,maxZoom);
    if (target.z === 1) target = {...home};
    if (!smooth || reduceMotion.matches) { camera = target; draw(); return; }
    const start = {...camera}, time = performance.now();
    function frame(now) {
      const t = clamp((now-time)/370,0,1);
      const eased = 1 - (1-t)**3;
      // Interpolate the visible span so the destination stays in view.
      camera = {x:start.x+(target.x-start.x)*eased, y:start.y+(target.y-start.y)*eased,
        z:1/((1-eased)/start.z + eased/target.z)};
      if (t >= 1) camera = target;
      draw();
      if (t < 1) animation = requestAnimationFrame(frame);
    }
    animation = requestAnimationFrame(frame);
  }
  function zoom(factor, x=width/2, y=height/2, smooth=true) {
    const z = clamp(camera.z*factor,1,maxZoom);
    const anchor = mapPoint(x,y);
    move({x:anchor.x-(x-width/2)/(z*base), y:anchor.y-(y-height/2)/(z*base),z},smooth);
  }
  function highlight(id) {
    selected = id;
    for (const [node, items] of byShape) {
      node.classList.toggle('highlight',items.some(item => item.id === id));
    }
    building.classList.toggle('highlight',id === 'toranj');
    for (const item of entries) item.label.classList.toggle('chosen',item.id === id);
    priority = entries.slice().sort((a,b) => Number(b.id === id)-Number(a.id === id) || a.since-b.since);
  }
  function focus(place) {
    const matches = byPlace.get(place.id);
    // Do not invent a building position for an entry known only by phase.
    const region = place.phase && byPlace.get('phase-' + place.phase);
    const items = matches || region;
    if (!items) {
      reset();
      return 'جای دقیق این مکان هنوز روی نقشه مشخص نیست.';
    }
    const first = items[0];
    floor = place.floor ?? 0;
    highlight(first.id);
    if (items.length > 1) {
      // A shared service (WC) has multiple distinct locations.
      move({x:883,y:388,z:Math.min(width/204,height/128)/base});
      return 'همه‌ی سرویس‌های مشخص‌شده در فاز ۳ رنگی شدن.';
    }
    const span = first.span;
    move({x:first.x,y:first.y,z:Math.min(width/span,height/(span*.73))/base});
    return matches ? '' : 'فقط محدوده‌ی فاز رو می‌بینی. جای دقیق این مکان هنوز مشخص نیست.';
  }
  function reset() { floor = 0; highlight(null); move({...home}); }
  floors.addEventListener('click',event => {
    const button = event.target.closest('[data-floor]');
    if (!button || floor === +button.dataset.floor) return;
    if (selected && (db.get(selected)?.building === 'toranj' || selected === 'toranj')) {
      highlight(null);
      onClear();
    }
    floor = +button.dataset.floor;
    if (scale < 4.25) move({x:944, y:405, z:4.55/base});
    else draw();
  });
  plus.addEventListener('click',() => zoom(1.7));
  minus.addEventListener('click',() => zoom(1/1.7));
  byId('resetView').addEventListener('click',() => {onClear(); reset();});
  viewport.addEventListener('keydown',event => {
    const delta = {ArrowLeft:[-45,0],ArrowRight:[45,0],ArrowUp:[0,-45],ArrowDown:[0,45]}[event.key];
    if (delta) move({x:camera.x+delta[0]/scale,y:camera.y+delta[1]/scale,z:camera.z},false);
    else if (['+','='].includes(event.key)) zoom(1.7);
    else if (event.key === '-') zoom(1/1.7);
    else if (event.key === '0') {onClear(); reset();}
    else return;
    event.preventDefault();
  });
  function point(event) {
    const rect = viewport.getBoundingClientRect();
    return {x:event.clientX - rect.left,y:event.clientY - rect.top};
  }
  function pick(target, pos) {
    const label = target.closest('[data-target]');
    if (label) { onSelect(db.get(label.dataset.target)); return; }
    const node = target.closest('[data-place]');
    let entry = byShape.get(node)?.find(onFloor);
    // In the overview, a tap drills down to the group, without accidentally
    // selecting a two-pixel room. A closer tap opens the actual destination.
    if (target.closest('[data-building]') && scale < 4) entry = byPlace.get('toranj')[0];
    if (target.closest('#P3-studios') && scale < 2.5) entry = byPlace.get('studios')[0];
    if (target.closest('#Dormitories') && scale < 1.15) entry = byPlace.get('dorms')[0];
    if (entry && scale >= Math.min(.95,entry.since*.32) &&
        (!entry.node.classList.contains('road') || scale >= entry.since)) {
      onSelect(db.get(entry.id));
    } else {
      const p = mapPoint(pos.x,pos.y);
      move({...p,z:camera.z*1.95});
    }
  }
  const pointers = new Map();
  let gesture, tap;
  function gestureInfo() {
    const [a,b] = pointers.values();
    return b ? {x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
      : {...a,distance:0};
  }
  function rebase() {
    const p = gestureInfo();
    gesture = {...p, z:camera.z, origin:mapPoint(p.x,p.y)};
  }
  viewport.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('#toranjFloors')) return;
    stop();
    viewport.setPointerCapture(event.pointerId);
    const p = point(event);
    pointers.set(event.pointerId,p);
    tap = pointers.size === 1 ? {...p,target:event.target} : null;
    rebase();
  });
  viewport.addEventListener('pointermove',event => {
    if (!pointers.has(event.pointerId)) return;
    const pos = point(event);
    if (tap && Math.hypot(tap.x-pos.x,tap.y-pos.y) < 6) return;
    tap = null;
    pointers.set(event.pointerId,pos);
    const p = gestureInfo();
    const z = clamp(gesture.distance ? gesture.z*p.distance/gesture.distance : gesture.z,1,maxZoom);
    move({x:gesture.origin.x-(p.x-width/2)/(z*base), y:gesture.origin.y-(p.y-height/2)/(z*base),z},false);
  });
  function release(event) {
    if (!pointers.delete(event.pointerId)) return;
    if (pointers.size) rebase();
    if (tap && event.type === 'pointerup') pick(tap.target,tap);
    tap = null;
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) viewport.addEventListener(type,release);
  viewport.addEventListener('wheel', event => {
    if (!event.deltaY) return;
    if (event.deltaY > 0 && camera.z === 1 && !event.ctrlKey) return;
    event.preventDefault();
    const pos = point(event);
    const delta = event.deltaY * (event.deltaMode ? 22 : 1);
    zoom(Math.exp(-clamp(delta*(event.ctrlKey ? .009 : .003),-.45,.45)),pos.x,pos.y,false);
  }, {passive:false});

  highlight(null);
  measure();
  resize();
  document.fonts.ready.then(() => {measure(); draw();});
  new ResizeObserver(resize).observe(viewport);
  return {focus,reset};
};
