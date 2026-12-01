(() => {
  'use strict';
  const config = window.ADVENT_CONFIG;
  const $ = id => document.getElementById(id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = $('letter-dialog');
  const validDay = n => Number.isInteger(n) && n >= 1 && n <= 24;
  let state = { opened: [], last: null };
  let busy = false, sourceButton = null, closing = false, toastTimer;
  try {
    const saved = JSON.parse(localStorage.getItem(config.storageKey));
    if (saved && Array.isArray(saved.opened)) {
      state.opened = [...new Set(saved.opened.filter(n => validDay(n) && available(n)))];
      state.last = validDay(saved.last) && state.opened.includes(saved.last) ? saved.last : state.opened.at(-1) || null;
    }
  } catch { $('storage-note').hidden = false; }
  const save = () => {
    try { localStorage.setItem(config.storageKey, JSON.stringify(state)); }
    catch { $('storage-note').hidden = false; }
  };
  const heart = '<svg aria-hidden="true"><use href="#heart"/></svg>';
  const x = [34,205,368,534,698,864], y = [326,480,629,776];
  for (let day = 1; day <= 24; day++) {
    const button = document.createElement('button');
    button.className = 'door'; button.type = 'button'; button.dataset.day = day;
    button.style.setProperty('--x', `${x[(day-1)%6]/(1536-162)*100}%`);
    button.style.setProperty('--y', `${y[Math.floor((day-1)/6)]/(1024-145)*100}%`);
    button.innerHTML = `<span class="door-inside">${heart}</span><span class="door-face" aria-hidden="true"><span class="door-number">${day}</span></span><span class="opened-mark" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="m4 10 4 4 8-8"/></svg></span>`;
    button.addEventListener('click', () => openLetter(day, button));
    $('calendar').append(button);
  }
  function updateDoors() {
    document.querySelectorAll('.door').forEach(button => {
      const opened = state.opened.includes(Number(button.dataset.day));
      button.dataset.opened = opened;
      const unlocked = available(Number(button.dataset.day));
      button.setAttribute('aria-label', unlocked ? `Türchen ${button.dataset.day} ${opened ? 'erneut lesen' : 'öffnen'}` : `Türchen ${button.dataset.day}, öffnet am ${button.dataset.day}. Dezember`);
      button.dataset.locked = !unlocked;
      button.setAttribute('aria-haspopup', 'dialog');
    });
    $('progress').textContent = state.opened.length ? `${state.opened.length} von 24 kleinen Liebesbriefen geöffnet. Jeder ist nur für dich.` : 'Wähle ein Türchen. Eine kleine Liebe wartet auf dich.';
  }
  function renderLetter(prefix, day) {
    const message = config.messages[day-1];
    $(`${prefix}-day`).textContent = `Türchen ${day}`;
    $(`${prefix}-title`).textContent = message.title;
    $(`${prefix}-text`).textContent = message.text;
  }
  function renderLatest() {
    if (state.last) { renderLetter('latest', state.last); return; }
    $('latest-day').textContent = 'Für dich';
    $('latest-title').textContent = 'Ein bisschen Vorfreude';
    $('latest-text').textContent = 'Ab dem 1. Dezember wartet jeden Tag ein neuer Liebesbrief auf dich. Öffne ein Türchen – dein letzter Brief bleibt hier für dich stehen.';
  }
  function available(day) {
    if (!config.unlockByDate) return true;
    const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Zurich', year:'numeric',month:'2-digit',day:'2-digit' }).formatToParts(new Date());
    const part = key => date.find(p => p.type === key).value;
    return Number(`${part('year')}${part('month')}${part('day')}`) >= Number(`${config.year}12${String(day).padStart(2,'0')}`);
  }
  async function openLetter(day, button) {
    if (busy || dialog.open) return;
    if (!available(day)) {
      $('toast').textContent = `Ein bisschen Vorfreude: Dieses Türchen öffnet am ${day}. Dezember ${config.year}.`;
      $('toast').hidden = false;
      clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 4500);
      return;
    }
    busy = true; sourceButton = button;
    button.classList.add('opening');
    if (!reducedMotion.matches) await new Promise(resolve => setTimeout(resolve, 330));
    renderLetter('modal', day);
    if (!state.opened.includes(day)) { state.opened.push(day); state.last = day; save(); }
    updateDoors();
    dialog.showModal();
    dialog.scrollTop = 0;
    if (!reducedMotion.matches) {
      const start = button.getBoundingClientRect(), end = dialog.getBoundingClientRect();
      const dx = start.x + start.width/2 - end.x - end.width/2;
      const dy = start.y + start.height/2 - end.y - end.height/2;
      dialog.animate([
        { transform:`translate(${dx}px,${dy}px) scale(${Math.min(start.width/end.width,.4)})`,opacity:0,filter:'blur(5px)' },
        { transform:'translate(0,0) scale(1)',opacity:1,filter:'blur(0px)' }
      ],{ duration:650,easing:'cubic-bezier(.16,1,.3,1)' });
    }
    busy = false;
  }
  async function closeLetter() {
    if (!dialog.open || closing) return;
    closing = true;
    if (!reducedMotion.matches) {
      await dialog.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(.93) translateY(12px)'}],{duration:200,easing:'ease-in',fill:'forwards'}).finished.catch(() => {});
    }
    dialog.close();
    dialog.getAnimations().forEach(animation => animation.cancel());
    closing = false;
  }
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeLetter(); });
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r=dialog.getBoundingClientRect(); if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) closeLetter(); } });
  dialog.addEventListener('close', () => {
    document.querySelectorAll('.opening').forEach(button => button.classList.remove('opening'));
    renderLatest();
    if (!reducedMotion.matches) $('latest-content').animate([{opacity:.25,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'});
    sourceButton?.focus({preventScroll:true});
  });
  $('close-dialog').addEventListener('click',closeLetter);
  $('keep-letter').addEventListener('click',closeLetter);
  renderLatest(); updateDoors();
  if (!reducedMotion.matches) for (let i=0;i<19;i++) {
    const flake=document.createElement('i');
    flake.style.cssText=`--left:${(i*37)%100}%;--size:${2+i%3}px;--duration:${14+i%9}s;--delay:-${i*1.7}s`;
    document.querySelector('.snow').append(flake);
  }
})();
