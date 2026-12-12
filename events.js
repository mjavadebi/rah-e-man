/* All listed events are fictional examples for the student design project. */
(() => {
  'use strict';
  const events = [
    {date:'1405-09-23', title:'نشست تصویرسازی و روایت', type:'سمینار', time:'۱۰ تا ۱۲', placeId:'amphitheater'},
    {date:'1405-09-25', title:'کارگاه مبانی عکاسی تبلیغاتی', type:'کارگاه', time:'۱۳ تا ۱۵', placeId:'atelier-14'},
    {date:'1405-09-28', title:'گفت‌وگو دربارهٔ طراحی پوستر', type:'نشست', time:'۹ تا ۱۱', placeId:'toranj'},
    {date:'1405-10-04', title:'کارگاه گرافیک متحرک', type:'کارگاه', time:'۱۰ تا ۱۲', placeId:'site-35'}
  ];
  const db = window.RAH_MAN, root = document.getElementById('events-root');
  if (!root) return;
  const parts = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {year:'numeric',month:'numeric',day:'numeric',timeZone:'Asia/Tehran'});
  const key = d => { const p=Object.fromEntries(parts.formatToParts(d).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));return `${p.year}-${p.month.padStart(2,'0')}-${p.day.padStart(2,'0')}`; };
  const monthKey = d => key(d).slice(0,7);
  const plus = (d,n) => new Date(d.getTime()+n*86400000);
  const firstDay = d => { let x=d; while(monthKey(plus(x,-1))===monthKey(x)) x=plus(x,-1); return x; };
  const now=new Date(), tehran=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'numeric',day:'numeric',timeZone:'Asia/Tehran'}).formatToParts(now);
  const values=Object.fromEntries(tehran.filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
  const today=new Date(Date.UTC(+values.year,+values.month-1,+values.day,12));
  const todayKey=key(today);
  let first=firstDay(today), selected=null;
  const fa = db.fa;
  const draw = () => {
    const month=monthKey(first), days=[];
    for(let d=first;monthKey(d)===month;d=plus(d,1))days.push(d);
    const monthName=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{year:'numeric',month:'long',timeZone:'Asia/Tehran'}).format(first);
    const offset=(first.getUTCDay()+1)%7;
    root.innerHTML = `<p class="demo-notice" role="note">رویدادهای این تقویم نمونه و ساختگی هستند و برنامهٔ واقعی دانشگاه نیستند.</p><div class="event-calendar"><div class="calendar-head"><button id="previousMonth" type="button" aria-label="ماه قبل">ماه قبل</button><h2>${monthName}</h2><button id="nextMonth" type="button" aria-label="ماه بعد">ماه بعد</button></div><div class="calendar-grid" role="group" aria-label="تقویم ${monthName}">${['ش','ی','د','س','چ','پ','ج'].map(x=>`<span class="weekday">${x}</span>`).join('')}${'<span class="blank-day"></span>'.repeat(offset)}${days.map(d=>{const k=key(d), list=events.filter(e=>e.date===k),day=Number(k.slice(-2));return list.length?`<button class="calendar-day has-event ${selected===k?'is-selected':''} ${todayKey===k?'is-today':''}" data-date="${k}" type="button" aria-label="${fa(day)} ${monthName}، ${fa(list.length)} رویداد" aria-pressed="${selected===k}">${fa(day)}<i aria-hidden="true"></i></button>`:`<span class="calendar-day ${todayKey===k?'is-today':''}">${fa(day)}</span>`}).join('')}</div></div><section class="event-detail" id="eventDetail" aria-live="polite">${selected && selected.startsWith(month) ? events.filter(e=>e.date===selected).map(e=>{const place=db.get(e.placeId);return `<article class="event-card"><span>${e.type} · ${fa(Number(selected.slice(-2)))} ${monthName}</span><h3>${e.title}</h3><p>ساعت ${fa(e.time)}</p><p>محل برگزاری · ${place?.name||'نامشخص'}${place?.phase?'، فاز '+fa(place.phase):''}</p><a class="button" href="map.html?place=${encodeURIComponent(e.placeId)}">نمایش مکان در نقشه</a></article>`}).join('') : '<p class="event-prompt">روزهای رنگی رو انتخاب کن تا جزئیات برنامه رو ببینی.</p>'}</section>`;
    root.querySelector('#previousMonth').addEventListener('click',()=>{first=firstDay(plus(first,-1));selected=null;draw()});
    root.querySelector('#nextMonth').addEventListener('click',()=>{first=firstDay(plus(first,32));selected=null;draw()});
    root.querySelectorAll('[data-date]').forEach(button=>button.addEventListener('click',()=>{selected=button.dataset.date;draw();root.querySelector(`[data-date="${selected}"]`).focus()}));
  };
  draw();
})();
