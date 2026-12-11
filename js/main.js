(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = n => n.toLocaleString('ru-RU').replace(/,/g, ' ');

  /* ---------- header ---------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('.burger').addEventListener('click', () => $('.nav').classList.toggle('open'));
  $$('.nav a').forEach(a => a.addEventListener('click', () => $('.nav').classList.remove('open')));

  /* ---------- reveal + counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const sibs = el.parentElement ? $$(':scope > .reveal', el.parentElement) : [];
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + 'ms';
    el.classList.add('in');
    $$('.count', el).forEach(countUp);
    io.unobserve(el);
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));
  function countUp(el) {
    const to = +el.dataset.to, t0 = performance.now(), d = 1400;
    const step = t => { const p = Math.min((t - t0) / d, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- parallax ---------- */
  const px = $$('.parallax img');
  addEventListener('scroll', () => px.forEach(img => {
    img.style.transform = `scale(1.05) translateY(${scrollY * 0.06}px)`;
  }), { passive: true });

  /* ---------- calculator (цены с oknaveka43.ru/kalkulyator-okon-s-montazhom) ---------- */
  const TYPES = ['Двухстворчатое окно', 'Трехстворчатое окно', 'Балконный блок малый', 'Балконный блок большой'];
  const IMGS = ['windouble', 'wintripple', 'winbalcon', 'winbalconbig'];
  const PROFILES = [
    { name: 'Exprof Prona', w: '60 мм', origin: 'Россия',
      p: { 'Панельный': [17500, 22950, 23500, 27950], 'Кирпичный': [18500, 23950, 24500, 28950] },
      s: ['Трёхкамерная система Exprof Prona 60 (Россия) шириной 60 мм', 'Стеклопакет 32 мм двухкамерный', 'Замкнутое армирование профиля рамы и импоста', 'Фурнитура REZE (Турция) со встроенным блокиратором', 'Сопротивление теплопередаче 0,60 м²•°C/Вт'] },
    { name: 'Exprof Siberica', w: '70 мм', origin: 'Россия',
      p: { 'Панельный': [20750, 27750, 27850, 32550], 'Кирпичный': [21850, 29300, 29350, 34400] },
      s: ['Пятикамерная система Exprof Siberica 70 (Россия) шириной 70 мм', 'Стеклопакет 40 мм двухкамерный', 'Замкнутое армирование профиля рамы и импоста', 'Фурнитура SIEGENIA Titan (Германия) со встроенным блокиратором', 'Сопротивление теплопередаче 0,69 м²•°C/Вт'] },
    { name: 'Rehau Blitz', w: '60 мм', origin: 'Германия',
      p: { 'Панельный': [20600, 27500, 27650, 32150], 'Кирпичный': [21700, 29050, 29150, 34000] },
      s: ['Трёхкамерная система Rehau Blitz (Германия) шириной 60 мм', 'Стеклопакет 32 мм двухкамерный', 'Замкнутое армирование профиля рамы', 'Фурнитура SIEGENIA Titan (Германия) со встроенным блокиратором', 'Функция щелевого микропроветривания', 'Сопротивление теплопередаче 0,66 м²·°C/Вт'] },
    { name: 'Rehau Grazio', w: '70 мм', origin: 'Германия',
      p: { 'Панельный': [21400, 28550, 29000, 33650], 'Кирпичный': [22500, 30050, 30550, 35500] },
      s: ['Пятикамерная система Rehau Grazio 70 (Германия) шириной 70 мм', 'Стеклопакет 40 мм двухкамерный', 'Замкнутое армирование профиля рамы', 'Фурнитура SIEGENIA Titan (Германия) со встроенным блокиратором', 'Функция щелевого микропроветривания', 'Сопротивление теплопередаче 0,75 м²•°C/Вт'] },
    { name: 'Rehau Termo', w: '60 мм', origin: 'Германия',
      p: { 'Панельный': [21250, 28350, 28950, 33550], 'Кирпичный': [22350, 29900, 30400, 35350] },
      s: ['Четырёхкамерная система Rehau Termo (Германия) шириной 60 мм', 'Стеклопакет 32 мм двухкамерный', 'Замкнутое армирование профиля рамы', 'Фурнитура SIEGENIA Titan (Германия) со встроенным блокиратором', 'Функция щелевого микропроветривания', 'Сопротивление теплопередаче 0,68 м²·°C/Вт'] },
    { name: 'Rehau Delight', w: '70 мм', origin: 'Германия',
      p: { 'Панельный': [22500, 29950, 30800, 35500], 'Кирпичный': [23600, 31450, 32300, 37300] },
      s: ['Пятикамерная система Rehau Delight 70 (Германия) шириной 70 мм', 'Стеклопакет 40 мм двухкамерный', 'Замкнутое армирование профиля рамы', 'Фурнитура SIEGENIA Titan (Германия) со встроенным блокиратором', 'Функция щелевого микропроветривания', 'Сопротивление теплопередаче 0,78 м²·°C/Вт'] },
    { name: 'Rehau INTELIO', w: '80 мм', origin: 'Германия',
      p: { 'Панельный': [25700, 34550, 35100, 40450], 'Кирпичный': [26800, 36100, 36600, 42250] },
      s: ['Пятикамерная система Rehau INTELIO 80 (Германия) шириной 80 мм', 'Стеклопакет 50 мм двухкамерный', 'Замкнутое армирование профиля рамы', 'Фурнитура SIEGENIA Titan (Германия) со встроенным блокиратором', 'Функция щелевого микропроветривания', 'Сопротивление теплопередаче 0,86 м²·°C/Вт'] },
  ];
  /* остекление балконов (цены с oknaveka43.ru/osteklenie-balkonov, «базовая стоимость») */
  const SHAPES = ['Лоджия 3 м', 'Лоджия 6 м', 'Г-образный балкон 3 м', 'П-образный балкон 3 м', 'Закруглённый Г-образный балкон 3 м', 'Закруглённый П-образный балкон 3 м'];
  const GLAZE = [
    { name: 'Холодное', hint: 'Алюминиевый профиль. Створки раздвижные, но могут быть установлены и поворотные. Отличается прочностью и долговечностью.',
      p: [19950, 39950, 27950, 34950, 39750, 44950],
      s: ['Остекление 4 мм', 'Алюминиевый профиль', 'Отливы 70 мм, карнизы 100 мм и подоконники 100 мм по всей длине конструкции', 'Монтаж и герметизация наружного шва по бокам'] },
    { name: 'Тёплое ПВХ', hint: 'ПВХ-профиль. Створки поворотные, но могут быть поставлены поворотно-откидные. Из балкона получается дополнительная комната.',
      p: [24450, 49000, 32000, 34950, 42000, 48000],
      s: ['Остекление 24 мм', 'Профиль Nordprof 58 мм', 'Фурнитура REZE', 'Отливы 70 мм, карнизы 100 мм по всей длине конструкции', 'Монтаж и герметизация наружного шва по бокам'] },
    { name: 'Панорамное', hint: 'Максимум солнечного света, звуко- и теплоизоляция, визуальное расширение помещения и широкий обзор.',
      p: [44650, null, null, 69150, null, null],
      s: ['Остекление 24 мм', 'Профиль Nordprof 58 мм', 'Фурнитура REZE', 'Отливы 70 мм, карнизы 100 мм по всей длине конструкции', 'Монтаж и герметизация наружного шва по бокам'] },
  ];
  const NOTE_WIN = '*Цены ориентировочные: зависят от комплектующих, точных размеров и материала стен. Бесплатный замер · скидка до 5% — подробности по телефону +7 (8332) 78-43-78';
  const NOTE_BAL = '*Базовая стоимость. Может отличаться — уточняйте в офисе продаж и по телефону +7 (8332) 78-43-78';
  const state = { mode: 'win', type: 0, build: 'Панельный', profile: 0, glaze: 0, shape: 0 };
  const profBox = $('.profiles[data-group="profile"]');
  profBox.innerHTML = PROFILES.map((p, i) =>
    `<button data-i="${i}" class="${i ? '' : 'active'}"><span><b>${p.name}</b><small>${p.w} · ${p.origin}</small></span><em></em></button>`).join('');
  $('#balGlaze').innerHTML = GLAZE.map((g, i) => `<button data-i="${i}" class="${i ? '' : 'active'}">${g.name}</button>`).join('');
  const shapeBox = $('#balShape');
  shapeBox.innerHTML = SHAPES.map((n, i) => `<button data-i="${i}" class="${i ? '' : 'active'}"><span><b>${n}</b></span><em></em></button>`).join('');
  const priceEl = $('#calcPrice'), img = $('#calcImg');
  let shown = 17500, animId = 0;
  function animatePrice(to) {
    const from = +priceEl.textContent.replace(/\D/g, '') || shown, t0 = performance.now(), d = 500, id = ++animId; shown = to;
    const step = t => { if (id !== animId) return; const k = Math.min((t - t0) / d, 1), e = 1 - Math.pow(1 - k, 3); priceEl.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    setTimeout(() => { if (id === animId) priceEl.textContent = fmt(to); }, d + 60);
  }
  function swapImg(src) {
    if (img.getAttribute('src') === src) return;
    img.classList.add('swap');
    setTimeout(() => { img.src = src; img.classList.remove('swap'); }, 200);
  }
  function current() {
    if (state.mode === 'win') {
      const P = PROFILES[state.profile];
      return { price: P.p[state.build][state.type], label: `${TYPES[state.type]}, ${state.build.toLowerCase()} дом, ${P.name} ${P.w}` };
    }
    const G = GLAZE[state.glaze];
    return { price: G.p[state.shape], label: `${G.name} остекление, ${SHAPES[state.shape].toLowerCase()}` };
  }
  function renderCalc() {
    if (state.mode === 'win') {
      const P = PROFILES[state.profile];
      $('#specsTitle').textContent = 'Комплектация';
      $('#calcSpecs').innerHTML = P.s.map(x => `<li>${x}</li>`).join('');
      $$('button', profBox).forEach((b, i) => { b.querySelector('em').textContent = 'от ' + fmt(PROFILES[i].p[state.build][state.type]) + ' ₽'; });
      swapImg(`assets/img/misc/${IMGS[state.type]}.svg`);
      $('#calcNote').textContent = NOTE_WIN;
    } else {
      const G = GLAZE[state.glaze];
      if (G.p[state.shape] == null) state.shape = G.p.findIndex(v => v != null);
      $('#balHint').textContent = G.hint;
      $('#specsTitle').textContent = 'В стоимость входит';
      $('#calcSpecs').innerHTML = G.s.map(x => `<li>${x}</li>`).join('');
      $$('button', shapeBox).forEach((b, i) => {
        const v = G.p[i];
        b.hidden = v == null;
        b.classList.toggle('active', i === state.shape);
        b.querySelector('em').textContent = v == null ? '' : 'от ' + fmt(v) + ' ₽';
      });
      swapImg('assets/img/cat/balkony.jpg');
      $('#calcNote').textContent = NOTE_BAL;
    }
    animatePrice(current().price);
  }
  $$('.calc__tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.calc__tabs button').forEach(x => x.classList.toggle('active', x === b));
    state.mode = b.dataset.mode;
    $$('.calc__pane').forEach(p => p.hidden = p.dataset.pane !== state.mode);
    renderCalc();
  }));
  $$('.seg[data-group="type"] button').forEach((b, i) => b.addEventListener('click', () => {
    $$('.seg[data-group="type"] button').forEach(x => x.classList.toggle('active', x === b));
    state.type = i; renderCalc();
  }));
  $$('.seg[data-group="build"] button').forEach(b => b.addEventListener('click', () => {
    $$('.seg[data-group="build"] button').forEach(x => x.classList.toggle('active', x === b));
    state.build = b.dataset.value; renderCalc();
  }));
  profBox.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', profBox).forEach(x => x.classList.toggle('active', x === b));
    state.profile = +b.dataset.i; renderCalc();
  });
  $('#balGlaze').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#balGlaze button').forEach(x => x.classList.toggle('active', x === b));
    state.glaze = +b.dataset.i; renderCalc();
  });
  shapeBox.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.shape = +b.dataset.i; renderCalc();
  });
  renderCalc();
  $('#calcOrder').addEventListener('click', () => {
    const c = current();
    openModal(`Расчёт: ${c.label} — от ${fmt(c.price)} ₽`, 'Узнать точную цену',
      `${c.label} — от ${fmt(c.price)} ₽. Замерщик приедет бесплатно и назовёт точную стоимость.`);
  });

  /* ---------- promo slider ---------- */
  const track = $('#promoTrack');
  // drag-to-scroll with the mouse on desktop (touch scrolls natively)
  let dragX = null, dragLeft = 0, moved = false;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    dragX = e.clientX; dragLeft = track.scrollLeft; moved = false;
  });
  window.addEventListener('pointermove', e => {
    if (dragX === null) return;
    const dx = e.clientX - dragX;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add('drag'); }
    if (moved) track.scrollLeft = dragLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (dragX === null) return;
    dragX = null;
    if (moved) {
      const w = track.querySelector('.promo__card').offsetWidth + 20;
      track.classList.remove('drag');
      track.scrollTo({ left: Math.round(track.scrollLeft / w) * w, behavior: 'smooth' });
    }
  });
  track.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

  /* ---------- portfolio ---------- */
  const CATS = { okna: ['Окна', 8], balkon: ['Балконы и лоджии', 8], balkonka: ['Балконка', 6], dveri: ['Двери', 6], podok: ['Подоконники', 6], jal: ['Жалюзи', 6] };
  const ALL = [];
  const order = ['okna', 'balkon', 'dveri', 'balkonka', 'podok', 'jal'];
  for (let i = 1; i <= 8; i++) order.forEach(k => { if (i <= CATS[k][1]) ALL.push({ k, src: `assets/img/port/${k}-${i}.jpg`, cap: CATS[k][0] }); });
  const grid = $('#worksGrid'), moreBtn = $('#worksMore');
  let filter = 'all', limit = 12, list = [];
  function renderWorks() {
    list = ALL.filter(x => filter === 'all' || x.k === filter);
    grid.innerHTML = list.slice(0, limit).map((x, i) => `<div class="work" data-i="${i}" data-cap="${x.cap}" style="animation-delay:${(i % 12) * 40}ms"><img src="${x.src}" alt="${x.cap}" loading="lazy"></div>`).join('');
    $$('.work img', grid).forEach(im => {
      const set = () => { const r = im.naturalHeight / im.naturalWidth; if (r > 1.15) im.parentElement.classList.add('tall'); };
      im.complete ? set() : im.addEventListener('load', set);
    });
    moreBtn.parentElement.style.display = list.length > limit ? '' : 'none';
  }
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach(x => x.classList.toggle('active', x === b));
    filter = b.dataset.f; limit = 12; renderWorks();
  });
  moreBtn.addEventListener('click', () => { limit += 12; renderWorks(); });
  grid.addEventListener('click', e => { const w = e.target.closest('.work'); if (w) openLb(list.slice(0, limit).map(x => x.src), +w.dataset.i); });
  renderWorks();

  /* ---------- certificates ---------- */
  const certs = Array.from({ length: 12 }, (_, i) => `assets/img/cert/c${i + 1}.jpg`);
  $('#certsTrack').innerHTML = certs.map((c, i) => `<div class="cert reveal" data-i="${i}"><img src="${c}" alt="Сертификат" loading="lazy"></div>`).join('');
  $$('#certsTrack .reveal').forEach(el => io.observe(el));
  $('#certsTrack').addEventListener('click', e => { const c = e.target.closest('.cert'); if (c) openLb(certs, +c.dataset.i); });

  /* ---------- lightbox ---------- */
  const lb = $('#lb'), stage = $('.lb__stage', lb);
  let lbList = [], lbI = 0;
  function openLb(arr, i) { lbList = arr; lbI = i; showLb(); lb.classList.add('open'); }
  function showLb() { stage.innerHTML = `<img src="${lbList[lbI]}" alt="">`; }
  $('.lb__prev').onclick = e => { e.stopPropagation(); lbI = (lbI - 1 + lbList.length) % lbList.length; showLb(); };
  $('.lb__next').onclick = e => { e.stopPropagation(); lbI = (lbI + 1) % lbList.length; showLb(); };
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb__x')) lb.classList.remove('open'); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { lb.classList.remove('open'); closeModal(); }
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') $('.lb__prev').click();
    if (e.key === 'ArrowRight') $('.lb__next').click();
  });

  /* ---------- videos: play inline ---------- */
  $$('.video').forEach(v => v.addEventListener('click', e => {
    e.preventDefault();
    const id = new URL(v.href).searchParams.get('v');
    v.insertAdjacentHTML('beforeend', `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`);
  }, { once: true }));

  /* ---------- modal ---------- */
  const modal = $('#modal');
  function openModal(topic, title = 'Заказать звонок', sub = 'Перезвоним и ответим на все вопросы.') {
    $('#modalTopic').value = topic || '';
    $('#modalTitle').textContent = title;
    $('#modalSub').textContent = sub;
    modal.classList.add('open');
    setTimeout(() => $('input[name="name"]', modal).focus(), 300);
  }
  function closeModal() { modal.classList.remove('open'); }
  $$('[data-modal]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    const t = b.dataset.topic || '';
    if (t === 'Бесплатный замер') openModal(t, 'Бесплатный замер', 'Оставьте контакты — согласуем удобное время приезда замерщика.');
    else if (t.startsWith('Акция')) openModal(t, t.replace('Акция: ', ''), 'Оставьте заявку — расскажем условия акции.');
    else if (t === 'Обратный звонок') openModal(t);
    else openModal(t, t, 'Оставьте заявку — проконсультируем и рассчитаем стоимость.');
  }));
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));

  /* ---------- phone mask ---------- */
  $$('.tel').forEach(inp => {
    inp.addEventListener('input', () => {
      let d = inp.value.replace(/\D/g, '');
      if (d.startsWith('8') || d.startsWith('7')) d = d.slice(1);
      d = d.slice(0, 10);
      let r = '+7';
      if (d.length) r += ' (' + d.slice(0, 3);
      if (d.length >= 3) r += ') ' + d.slice(3, 6);
      if (d.length >= 6) r += '-' + d.slice(6, 8);
      if (d.length >= 8) r += '-' + d.slice(8, 10);
      inp.value = r;
    });
    inp.addEventListener('focus', () => { if (!inp.value) inp.value = '+7 ('; });
    inp.addEventListener('blur', () => { if (inp.value.replace(/\D/g, '').length <= 1) inp.value = ''; });
  });

  /* ---------- forms (демо: заявки сохраняются локально) ---------- */
  const toast = $('#toast');
  $$('form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    const name = f.elements.name, phone = f.elements.phone;
    [[name, name.value.trim().length >= 2], [phone, phone.value.replace(/\D/g, '').length === 11]].forEach(([el, valid]) => {
      el.parentElement.classList.toggle('err', !valid); if (!valid) ok = false;
    });
    if (!f.querySelector('.agree input').checked) ok = false;
    if (!ok) return;
    const data = Object.fromEntries(new FormData(f));
    data.date = new Date().toISOString();
    const leads = JSON.parse(localStorage.getItem('leads') || '[]'); leads.push(data);
    localStorage.setItem('leads', JSON.stringify(leads));
    console.log('Новая заявка (демо):', data);
    f.reset(); closeModal();
    toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3800);
  }));
  $$('form input').forEach(i => i.addEventListener('input', () => i.parentElement.classList.remove('err')));
})();
