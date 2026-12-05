(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const ar = n => String(Math.round(n)).replace(/[0-9]/g, d => AR[d]);

  // ---------- ثوابت ----------
  const SLOT_X = [62, 180, 298];
  const ING = ['falafel', 'foul', 'tahini', 'salad', 'fries', 'shatta', 'eggplant', 'egg', 'pickles'];
  const PRICE = { base: 6, falafel: 2, foul: 2, tahini: 1, salad: 1, fries: 2, shatta: 0, eggplant: 3, egg: 3, pickles: 1 };
  const DRINK_PRICE = { tea: 3, cola: 6, juice: 7 };
  const BREADS = { baladi: 'عيش بلدي', shami: 'عيش شامي', feno: 'عيش فينو' };
  const BREAD_COLOR = { baladi: '#a8713a', shami: '#efd7a2', feno: '#f2d49a' };
  const goalFor = d => 80 + 40 * (d - 1);
  const UPG = [
    { id: 'fryer', name: 'قلاية أكبر وأسرع', desc: 'مكان لأقراص أكتر وبتتحمر أسرع', base: 80 },
    { id: 'tea', name: 'براد شاي سريع', desc: 'الشاي بيتصب أسرع والمنطقة الصح أوسع', base: 60 },
    { id: 'box', name: 'درج فلوس بقفل', desc: 'الحرامي بياخد وقت أطول ليوصل للفلوس', base: 70 },
    { id: 'spray', name: 'مبيد حشرات أقوى', desc: 'الذباب بياخد وقت أطول عشان يبوّظ الأكل', base: 50 },
    { id: 'fan', name: 'مروحة سقف', desc: 'الزباين بتصبر أكتر', base: 90 }
  ];
  const MAXLV = 4;
  // المخزن: العبوة وسعرها
  const STOCK = [
    { k: 'bread_baladi', name: 'عيش بلدي (رغيف)', pack: 20, cost: 12, target: 24 },
    { k: 'bread_shami', name: 'عيش شامي (رغيف)', pack: 20, cost: 14, target: 14 },
    { k: 'bread_feno', name: 'عيش فينو (رغيف)', pack: 10, cost: 12, target: 8 },
    { k: 'falafel', name: 'أقراص الطعمية', pack: 30, cost: 15, target: 50 },
    { k: 'foul', name: 'فول (مغرفة)', pack: 20, cost: 10, target: 24 },
    { k: 'tahini', name: 'طحينة (معلقة)', pack: 20, cost: 8, target: 18 },
    { k: 'salad', name: 'سلطة (حصة)', pack: 20, cost: 10, target: 18 },
    { k: 'fries', name: 'بطاطس (حصة)', pack: 15, cost: 15, target: 10 },
    { k: 'shatta', name: 'شطة (معلقة)', pack: 20, cost: 5, target: 10 },
    { k: 'eggplant', name: 'باذنجان مقلي', pack: 10, cost: 12, target: 8 },
    { k: 'egg', name: 'بيض مسلوق', pack: 10, cost: 15, target: 8 },
    { k: 'pickles', name: 'مخلل', pack: 20, cost: 6, target: 12 },
    { k: 'tea', name: 'شاي (كوباية)', pack: 20, cost: 6, target: 14 },
    { k: 'cola', name: 'كولا (إزازة)', pack: 12, cost: 36, target: 6 },
    { k: 'juice', name: 'عصير (كوباية)', pack: 10, cost: 40, target: 6 }
  ];
  const ROLES = {
    fry: { name: 'القلّاي', icon: 'falafel', desc: 'بيحمّر الطعمية في القلاية أسرع' },
    sand: { name: 'بتاع الساندوتشات', icon: 'sandw', desc: 'بيجهّز ويسلّم الطلبات لوحده (ساعات بيغلط)' },
    drinks: { name: 'بتاع المشاريب', icon: 'tea', desc: 'بيقدّم الشاي والكولا للزباين (بقشيش)' },
    clean: { name: 'المنضّف', icon: 'spray', desc: 'بيرش الذباب وبيمسح الصالة' },
    guard: { name: 'الواقف على الباب', icon: 'shield', desc: 'بيطرد الحرامي اللي بيقرب من الدرج' }
  };
  const SKILL_NAME = ['', 'مبتدئ', 'شاطر', 'خبير'];

  // ---------- حالة ----------
  let player = null;     // الحفظ الحالي
  let city = null;
  const G = { running: false, paused: false, closing: false, t: 0, len: 80, earned: 0, served: 0, lost: 0, flies: 0, thieves: 0, used: 0,
    customers: [], tray: null, fryer: { stock: 0, cap: 4, timer: 0 }, sel: null, nextCust: 0, nextFly: 0, nextThief: 0, flyList: [], thief: null,
    tea: { on: false, fill: 0 }, recentNames: [], closeWait: 0, workers: [] };
  window.FKDEBUG = { G, get player() { return player; }, get city() { return city; } };

  function emptyTray() { return { falafel: 0, foul: 0, tahini: 0, salad: 0, fries: 0, shatta: 0, eggplant: 0, egg: 0, pickles: 0, drink: null, bread: (player && player.bread) || 'baladi', started: false }; }

  // ---------- حفظ ----------
  const KEY = 'fk_save_v1';
  function loadAll() { try { return JSON.parse(localStorage.getItem(KEY)) || { players: {}, last: '' }; } catch (e) { return { players: {}, last: '' }; } }
  function saveAll(db) { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }
  function persist() { const db = loadAll(); db.players[player.name] = player; db.last = player.name; saveAll(db); }
  // ترقية الحفظ القديم (النسخة الأولى) للنسخة الجديدة
  function migrate(p) {
    p.upg = Object.assign({ fryer: 0, tea: 0, box: 0, spray: 0, fan: 0 }, p.upg || {});
    if (!p.stock) { p.stock = {}; STOCK.forEach(x => p.stock[x.k] = Math.round(x.target * .6)); }
    if (!p.mult) p.mult = 1; if (!p.shift) p.shift = 80; if (!p.staff) p.staff = []; if (!p.bread) p.bread = 'baladi';
    if (!p.owner) p.owner = { name: p.name, look: { type: 'short', skin: '#e4b186', shirt: '#3b7dd8', hair: '#1d1410', accent: '#d9392b', glasses: false, mustache: false, beard: false, apron: true, male: true }, set: false };
    if (!p.cands) p.cands = null; if (p.cash == null) p.cash = 0; if (!p.last) p.last = null; p.v = 2; return p;
  }
  // ---------- صوت ----------
  let actx = null, soundOn = true;
  function ac() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (actx && actx.state === 'suspended') actx.resume(); return actx; }
  function tone(f, d, type, vol, slide) {
    if (!soundOn) return; const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.value = f;
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, c.currentTime + d);
    g.gain.setValueAtTime(vol || .12, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + d);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d);
  }
  function noise(d, vol) {
    if (!soundOn) return; const c = ac(); if (!c) return;
    const b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = vol || .1; s.connect(g); g.connect(c.destination); s.start();
  }
  const sfx = {
    pop: () => tone(520 + Math.random() * 120, .08, 'triangle', .12),
    ding: () => { tone(880, .12, 'sine', .14); setTimeout(() => tone(1320, .2, 'sine', .12), 90); },
    buzz: () => tone(140, .3, 'sawtooth', .1, 70),
    spray: () => noise(.25, .12),
    alarm: () => { tone(700, .15, 'square', .08); setTimeout(() => tone(520, .2, 'square', .08), 160); },
    hit: () => tone(200, .1, 'square', .1, 90)
  };

  // ---------- واجهة عامة ----------
  function fit() {
    const st = $('#stage'); const s = Math.min(window.innerWidth / 640, window.innerHeight / 360);
    st.style.transform = 'scale(' + s + ')';
  }
  window.addEventListener('resize', fit); fit();
  function show(id) { ['login', 'game', 'day'].forEach(n => $('#screen-' + n).classList.toggle('hidden', n !== id)); }
  function toast(msg, bad) {
    const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg; $('#toasts').appendChild(t);
    setTimeout(() => t.remove(), 2300);
  }
  const ico = (k, cls) => '<svg' + (cls ? ' class="' + cls + '"' : '') + '><use href="#i-' + k + '"/></svg>';
  function stagePoint(e) {
    const r = $('#stage').getBoundingClientRect(); const s = r.width / 640;
    return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s };
  }

  // ---------- تهيئة الأصول ----------
  $('#symbols').innerHTML = FK.art.symbols;
  const floorCv = document.createElement('canvas'); floorCv.id = 'floor';
  $('#scene').appendChild(floorCv);
  FK.floor.init(floorCv);
  FK.floor.onTap = (x, y) => {
    if (!G.running || G.paused) return;
    let hit = null;
    G.customers.forEach(c => {
      if (!c.seated || c.state !== 'wait') return;
      const s = FK.floor.seatOf(c.slot);
      if (Math.hypot(x - s.x, y - (s.y + 20)) < 46) hit = c;
    });
    if (hit) { select(hit, true); sfx.pop(); }
  };
  const cb = document.createElement('div'); cb.id = 'cashbox'; cb.innerHTML = FK.art.cashbox; $('#screen-game').insertBefore(cb, $('#thief-layer'));
  $('#login-logo').innerHTML = FK.art.logo;

  // ---------- شاشة الدخول ----------
  let chosenCity = 'cairo';
  function renderCities() {
    $('#city-list').innerHTML = Object.values(FK.CITIES).map(c =>
      `<button class="city ${c.id === chosenCity ? 'sel' : ''}" data-c="${c.id}"><b>${c.name}</b><small>${c.dish}</small></button>`).join('');
    $$('.city').forEach(b => b.onclick = () => { chosenCity = b.dataset.c; sfx.pop(); renderCities(); updateLoginNote(); });
  }
  function updateLoginNote() {
    const n = $('#name-input').value.trim(); const db = loadAll(); const p = db.players[n];
    $('#login-note').textContent = p ? 'أهلاً بيك تاني يا ' + n + '، هتكمل من اليوم ' + ar(p.day) + ' (' + FK.CITIES[p.city].name + ')' :
      'في ' + FK.CITIES[chosenCity].name + ' بيقولوا "' + FK.CITIES[chosenCity].dish + '"';
    $('#btn-start').textContent = p ? 'كمّل الشغل' : 'ابدأ الشغل';
  }
  if ($('#shop-input')) $('#shop-input').addEventListener('input', () => { applyTitle(); });
  $('#name-input').addEventListener('input', () => { const p = loadAll().players[$('#name-input').value.trim()]; if (p) { chosenCity = p.city; renderCities(); } updateLoginNote(); });
  $('#btn-start').onclick = () => {
    ac(); const n = $('#name-input').value.trim();
    if (!n) { $('#login-note').textContent = 'اكتب اسمك الأول'; $('#name-input').focus(); sfx.buzz(); return; }
    const db = loadAll(); const isNew = !db.players[n];
    player = migrate(db.players[n] || { name: n, city: chosenCity, day: 1, cash: 150, best: 0 });
    if (isNew) player.city = chosenCity;
    const shopIn = ($('#shop-input') && $('#shop-input').value.trim()) || '';
    if (shopIn) player.shopName = shopIn.slice(0, 18);
    applyTitle();
    city = FK.CITIES[player.city]; persist(); applyCity(); openHub(!player.owner.set ? 'chars' : (player.last ? 'summary' : 'stock'));
  };
  (function init() {
    const db = loadAll(); if (db.last && db.players[db.last]) { $('#name-input').value = db.last; chosenCity = db.players[db.last].city; const sv = db.players[db.last].shopName; if (sv) { $('#shop-input').value = sv; document.title = gameTitle(sv); const hh = document.querySelector('#screen-login h1'); if (hh) hh.textContent = gameTitle(sv); } }
    renderCities(); updateLoginNote(); applyTitle();
  })();

  function shopTitle() { return (player && player.shopName) ? player.shopName : 'الهنا'; }
  // عنوان اللعبة: "مطعم <الاسم>"، ومن غير تكرار كلمة مطعم لو هو كاتبها
  function gameTitle(nm) {
    const n = (nm || '').trim();
    if (!n) return 'مطعم الهنا';
    return n.indexOf('مطعم') === 0 ? n : 'مطعم ' + n;
  }
  function applyTitle() {
    const t = gameTitle(player ? player.shopName : '');
    document.title = t;
    const h = document.querySelector('#screen-login h1'); if (h) h.textContent = t;
    const s = document.querySelector('#sign-text'); if (s) s.textContent = t;
    try { FK.floor.setSign(t); } catch (e) {}
  }
  function applyCity() {
    applyTitle();
    if ($('#shop-input') && !$('#shop-input').value) $('#shop-input').placeholder = city.shop;
    $('#fryer-label').textContent = city.dish;
    $('.ing[data-k=pickles] span').textContent = city.words.pickles;
    document.documentElement.style.setProperty('--accent', city.accent);
  }

  // ---------- أسماء الزباين ----------
  function newCustomerIdentity() {
    const male = Math.random() < .55;
    const types = male ? ['short', 'short', 'cap', 'glasses', 'worker', 'old', 'kid', 'cap'] : ['hijab', 'hijab', 'hijabg', 'oldf', 'girl', 'hijab', 'hijabg'];
    const type = pick(types);
    const pool = male ? city.extraMale.concat(FK.COMMON_MALE) : city.extraFemale.concat(FK.COMMON_FEMALE);
    let nm, tries = 0; do { nm = pick(pool); tries++; } while (G.recentNames.includes(nm) && tries < 20);
    G.recentNames.push(nm); if (G.recentNames.length > 14) G.recentNames.shift();
    let title = '';
    if (type === 'old') title = pick(['عم ', 'الحاج ', 'عم ', 'الحاج ']);
    else if (type === 'oldf') title = 'الحاجة ';
    else if (type === 'worker' && Math.random() < .5) title = 'الأسطى ';
    else if (type === 'glasses' && Math.random() < .5) title = pick(['أستاذ ', 'دكتور ', 'أستاذ ']);
    else if (type === 'hijabg' && Math.random() < .4) title = pick(['أبلة ', 'دكتورة ', 'مدام ']);
    else if ((type === 'short' || type === 'cap') && Math.random() < .12) title = 'أستاذ ';
    const A = FK.art;
    const look = { type, skin: pick(A.SKINS), shirt: pick(A.SHIRTS), hair: pick(A.HAIRS), accent: pick(['#e3a8c4', '#8fb6d9', '#a7d3a0', '#d9a86c', '#b9a1d9', '#7aa7a0', '#d96b6b', '#f1d17a']) };
    if (type === 'cap') look.accent = pick(['#d9392b', '#2f6fb5', '#2f9e6e', '#222', '#e0a21b']);
    return { name: title + nm, look, male };
  }

  // ---------- الطلبات ----------
  const ORDER_KEYS = ING;
  const iname = k => ({ falafel: city.dish, foul: 'فول', tahini: 'طحينة', salad: 'سلطة', fries: 'بطاطس', shatta: 'شطة', eggplant: 'باذنجان', egg: 'بيض', pickles: city.words.pickles })[k];
  const priceMult = () => player.mult;
  function makeOrder() {
    const d = player.day, o = { bread: 'baladi', falafel: 0, foul: 0, tahini: 0, salad: 0, fries: 0, shatta: 0, eggplant: 0, egg: 0, pickles: 0, drink: null };
    const r = Math.random();
    o.bread = d >= 2 ? (r < .5 ? 'baladi' : r < .85 ? 'shami' : 'feno') : (r < .75 ? 'baladi' : 'shami');
    const maxF = Math.min(4, 1 + Math.ceil(d / 2));
    o.falafel = rnd(1, maxF);
    if (d >= 2 && Math.random() < .3) { o.falafel = Math.random() < .35 ? 0 : o.falafel; o.foul = rnd(1, Math.min(2, 1 + Math.floor(d / 3))); }
    else if (d >= 3 && Math.random() < .3) o.foul = rnd(1, 2);
    if (Math.random() < .5) o.tahini = 1;
    if (Math.random() < (d >= 2 ? .4 : .25)) o.salad = 1;
    if (d >= 2 && Math.random() < .25) o.fries = 1;
    if (d >= 3 && Math.random() < .3) o.shatta = 1;
    if (d >= 2 && Math.random() < .2) o.eggplant = rnd(1, 2);
    if (d >= 3 && Math.random() < .18) o.egg = rnd(1, 2);
    if (d >= 2 && Math.random() < .2) o.pickles = 1;
    if (!o.falafel && !o.foul && !o.eggplant && !o.egg) o.falafel = 1;
    if (Math.random() < .38) o.drink = pick(['tea', 'tea', 'cola', 'juice']);
    return o;
  }
  const basePrice = o => PRICE.base + ING.reduce((a, k) => a + o[k] * PRICE[k], 0);
  const priceOf = o => Math.round(basePrice(o) * priceMult());
  function orderText(o) {
    const p = [];
    if (o.falafel) p.push(ar(o.falafel) + ' ' + city.dish);
    if (o.foul) p.push(ar(o.foul) + ' مغرفة فول');
    if (o.eggplant) p.push((o.eggplant > 1 ? ar(o.eggplant) + ' ' : '') + 'باذنجان');
    if (o.egg) p.push((o.egg > 1 ? ar(o.egg) + ' ' : '') + 'بيض');
    ['tahini', 'salad', 'fries', 'pickles', 'shatta'].forEach(k => { if (o[k]) p.push(iname(k)); });
    let t = p.join(' و') + ' في ' + BREADS[o.bread];
    if (o.drink) t += ' وكمان ' + city.drinkWord[o.drink];
    return t;
  }
  function bubbleHTML(c) {
    const o = c.order; let items = '';
    ORDER_KEYS.forEach(k => { if (o[k]) items += `<span class="it">${ico(k)}${o[k] > 1 || k === 'falafel' || k === 'foul' ? '<b>' + ar(o[k]) + '</b>' : ''}</span>`; });
    if (o.drink) items += `<span class="it">${ico(o.drink)}</span>`;
    return `<div class="nm" ${c.name.length > 12 ? 'style="font-size:10.5px"' : ''}>${c.name}</div><div class="bt"><i style="background:${BREAD_COLOR[o.bread]}"></i>${BREADS[o.bread]}</div><div class="items">${items}</div><div class="pbar"><i></i></div><div class="helperbar"><i></i></div>`;
  }

  // ---------- المخزن ----------
  const stockOf = k => player.stock[k] || 0;
  function useStock(k, n) { player.stock[k] = Math.max(0, stockOf(k) - (n || 1)); G.used++; }
  function refreshStockBadges() {
    $$('.ing[data-k]').forEach(b => { const k = b.dataset.k, n = k === 'falafel' ? 0 : stockOf(k); const i = $('.stk', b); if (!i) return; i.textContent = ar(n); i.className = 'stk' + (n <= 3 ? ' low' : ''); b.classList.toggle('out', n <= 0); });
    const bk = 'bread_' + G.tray.bread; $('#bread-btn').textContent = BREADS[G.tray.bread] + ' (' + ar(stockOf(bk)) + ')';
    $('#bread-btn').classList.toggle('locked', G.tray.started);
    $('#fryer-count').textContent = ar(G.fryer.stock) + '/' + ar(G.fryer.cap); $('#fryer-label').textContent = city.dish + ' (' + ar(stockOf('falafel')) + ')';
  }

  // ---------- الزباين ----------
  function spawnCustomer() {
    const used = G.customers.map(c => c.slot); const free = [0, 1, 2, 3].filter(s => !used.includes(s)); if (!free.length) return false;
    const slot = pick(free); const id = newCustomerIdentity(); const order = makeOrder();
    const pm = player.mult, pat = Math.max(18, 32 - player.day) * (1 + .1 * player.upg.fan) * Math.max(.6, 1.08 - .4 * (pm - 1));
    const c = { ...id, slot, order, patience: pat, max: pat, state: 'walk', seated: false, mood: 'neutral', greet: pick(city.greet), want: pick(city.want), drinkDone: false, helperT: 0 };
    const el = document.createElement('div'); el.className = 'cust floor';
    el.innerHTML = `<div class="bubble">${bubbleHTML(c)}</div><div class="say"></div>`;
    c.el = el; c.bar = $('.pbar i', el); c.pbar = $('.pbar', el); c.say = $('.say', el);
    c.hbar = $('.helperbar', el); c.hfill = $('.helperbar i', el);
    el.style.opacity = '0'; el.style.pointerEvents = 'none';
    el.addEventListener('pointerdown', e => { e.stopPropagation(); select(c, true); sfx.pop(); });
    $('#customers').appendChild(el);
    placeCust(c);
    c.onSeated = () => { c.state = 'wait'; c.seated = true; el.style.opacity = '1'; el.style.pointerEvents = 'auto'; c.pbar.style.display = 'block'; };
    FK.floor.addCust(c, slot);
    G.customers.push(c); if (!G.sel) select(c);
    tone(660, .1, 'triangle', .08);
    const line = c.greet + '، ' + c.want + ' ' + orderText(c.order);
    setTimeout(() => { if (G.running && !G.paused && G.customers.indexOf(c) >= 0) voiceSay(line, { pitch: .9 + Math.random() * .35, gap: 1600 }); }, 1100);
    return true;
  }
  function placeCust(c) {
    const a = FK.floor.bubbleAnchor(c.slot);
    c.el.style.left = a.left + 'px'; c.el.style.top = a.top + 'px'; c.el.style.width = a.width + 'px';
  }
  function select(c, walk) {
    G.sel = c; G.customers.forEach(x => x.el.classList.toggle('sel', x === c)); updateOrderLine();

  }
  function updateOrderLine() {
    const c = G.sel; $('#order-line').textContent = c ? (c.name + ': ' + c.greet + '، ' + c.want + ' ' + orderText(c.order)) : 'دوس على زبون عشان تختار طلبه';
  }
  function setMood(c, mood, text, cls) {
    c.mood = mood;
    if (text) { c.say.textContent = text; c.say.className = 'say show ' + (cls || ''); $('.bubble', c.el).style.visibility = 'hidden'; c.pbar.style.display = 'none'; }
  }
  function leave(c, delay) {
    c.state = 'gone'; G.customers = G.customers.filter(x => x !== c); FK.floor.dropCust(c);
    G.workers.forEach(w => { if (w.target === c) { w.target = null; w.prog = 0; } });
    setTimeout(() => { c.el.classList.add('leave'); setTimeout(() => c.el.remove(), 450); }, delay || 0);
    if (G.sel === c) { const n = G.customers.find(x => x.state === 'wait'); G.sel = null; if (n) select(n); else updateOrderLine(); }
  }
  function floatText(c, txt) { const f = document.createElement('div'); f.className = 'payfloat'; f.textContent = txt; c.el.appendChild(f); setTimeout(() => f.remove(), 1200); }

  // ---------- التحضير ----------
  function renderTray() {
    const t = G.tray; $('#plate-art').innerHTML = FK.art.sandwich(t);
    let chips = ''; ORDER_KEYS.forEach(k => { if (t[k]) chips += `<span>${ico(k)}${ar(t[k])}</span>`; });
    $('#plate-chips').innerHTML = chips;
    $$('.drk').forEach(b => b.classList.toggle('have', (b.dataset.d || 'tea') === t.drink));
    refreshStockBadges();
  }
  function renderFryer() {
    const f = G.fryer; $('#fryer').classList.toggle('empty', f.stock === 0);
    let discs = ''; const n = f.stock;
    for (let i = 0; i < n; i++) { const x = 18 + (i % 5) * 16 + ((Math.floor(i / 5)) % 2) * 8, y = 58 + Math.floor(i / 5) * -9 + (i % 2) * 3; discs += `<use href="#i-falafel" x="${x - 9}" y="${y - 9}" width="18" height="18"/>`; }
    $('#fryer-art').innerHTML = `<svg viewBox="0 0 104 112" width="104" height="112">
      <rect width="104" height="112" fill="#6b7a88"/><rect y="86" width="104" height="26" fill="#3d4750"/>
      <path d="M6 58h92q-2 34-46 34T6 58z" fill="#2a3138" stroke="#171c20" stroke-width="3"/>
      <ellipse cx="52" cy="58" rx="46" ry="14" fill="#e3a21a" stroke="#171c20" stroke-width="3"/><ellipse cx="52" cy="56" rx="38" ry="9" fill="#f6c545"/>
      ${discs}
      <g fill="#fff" opacity=".7"><circle cx="20" cy="56" r="2"><animate attributeName="cy" values="60;50;60" dur="1.2s" repeatCount="indefinite"/></circle><circle cx="84" cy="54" r="2.4"><animate attributeName="cy" values="58;48;58" dur="1.7s" repeatCount="indefinite"/></circle><circle cx="60" cy="62" r="1.8"><animate attributeName="cy" values="64;52;64" dur="1s" repeatCount="indefinite"/></circle></g>
      <path d="M40 92q-4 8 0 14 5-4 0-14zM64 92q-4 8 0 14 5-4 0-14z" fill="#ff7a1a"/>
      <rect x="92" y="40" width="10" height="22" rx="3" fill="#9a4a1a" stroke="#171c20" stroke-width="2"/></svg>`;
    refreshStockBadges();
  }
  function startTray() {
    const t = G.tray; if (t.started) return true; const bk = 'bread_' + t.bread;
    if (stockOf(bk) <= 0) { toast('مفيش ' + BREADS[t.bread] + '! غيّر العيش', true); sfx.buzz(); return false; }
    useStock(bk); t.started = true; return true;
  }
  function addIngredient(k) {
    if (!G.running || G.paused) return; const t = G.tray;
    if (k === 'falafel') {
      if (G.fryer.stock <= 0) { toast(city.dish + (stockOf('falafel') <= 0 ? ' خلصت من المخزن!' : ' لسه بتتحمر...'), true); sfx.buzz(); shake($('#fryer')); return; }
      if (t.falafel >= 6) { sfx.buzz(); return; }
      if (!startTray()) return; G.fryer.stock--; renderFryer();
    } else {
      if (t[k] >= 4) { sfx.buzz(); toast('كده كتير!', true); return; }
      if (stockOf(k) <= 0) { toast('مفيش ' + iname(k) + ' في المخزن!', true); sfx.buzz(); return; }
      if (!startTray()) return; useStock(k);
    }
    t[k]++; sfx.pop(); renderTray();
  }
  function shake(el) { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); }
  function clearTray() { G.tray = emptyTray(); renderTray(); }
  $('#bread-btn').addEventListener('pointerdown', e => {
    e.preventDefault(); ac(); if (!G.running || G.paused) return;
    if (G.tray.started) { toast('العيش اتحط، ارمي الساندوتش لو عايز تغيّره', true); sfx.buzz(); return; }
    const ks = Object.keys(BREADS); const nx = ks[(ks.indexOf(G.tray.bread) + 1) % ks.length]; G.tray.bread = nx; player.bread = nx; sfx.pop(); renderTray();
  });

  // الدفع/التسليم
  function trayMatches(t, o) { return t.bread === o.bread && ORDER_KEYS.every(k => t[k] === o[k]); }
  function payFor(c, drinkOk) {
    const o = c.order; let pay = priceOf(o); const fast = c.patience / c.max > .5; if (fast) pay += 2;
    if (o.drink && drinkOk) pay += Math.round(DRINK_PRICE[o.drink] * priceMult()) + 2; return pay;
  }
  function serveOK(c, pay) {
    G.earned += pay; G.served++; c.state = 'done'; setMood(c, 'happy', pick(city.happy), 'good'); floatText(c, '+' + ar(pay)); sfx.ding();
    voiceSay(pick(city.happy), { pitch: .9 + Math.random() * .4, gap: 500 }); leave(c, 1100);
  }
  function serveBad(c, why) {
    G.lost++; c.state = 'done'; setMood(c, 'angry', pick(city.angry), 'bad'); sfx.buzz(); if (why) toast(why, true);
    voiceSay(pick(city.angry), { pitch: .85 + Math.random() * .3, gap: 500 }); leave(c, 1100);
  }
  function deliver() {
    if (!G.running || G.paused) return; const c = G.sel;
    if (!c || c.state !== 'wait') { toast('مفيش زبون مستني', true); sfx.buzz(); return; }
    const t = G.tray, o = c.order;
    if (!t.started) { toast('الساندوتش فاضي!', true); sfx.buzz(); return; }
    if (trayMatches(t, o)) serveOK(c, payFor(c, t.drink === o.drink || c.drinkDone));
    else serveBad(c, t.bread !== o.bread && ORDER_KEYS.every(k => t[k] === o[k]) ? 'العيش غلط! ' + c.name + ' مشي' : 'الطلب غلط! ' + c.name + ' مشي');
    clearTray(); updateHud();
  }

  // ---------- أزرار التحضير + السحب ----------
  let drag = null;
  function bindPress(btn, key) {
    btn.addEventListener('pointerdown', e => {
      e.preventDefault(); ac(); btn.setPointerCapture(e.pointerId); btn.classList.add('press');
      const g = $('#ghost'); g.innerHTML = ico(key); drag = { btn, key, moved: false, sx: e.clientX, sy: e.clientY };
    });
    btn.addEventListener('pointermove', e => {
      if (!drag || drag.btn !== btn) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 12) { drag.moved = true; $('#ghost').style.display = 'block'; }
      if (drag.moved) { const p = stagePoint(e); const g = $('#ghost'); g.style.left = p.x + 'px'; g.style.top = p.y + 'px'; }
    });
    const end = e => {
      if (!drag || drag.btn !== btn) return; btn.classList.remove('press'); $('#ghost').style.display = 'none';
      const el = document.elementFromPoint(e.clientX, e.clientY); const d = drag; drag = null;
      if (e.type === 'pointercancel') return;
      if (!d.moved || (el && (el.closest('#plate') || el.closest('#order-line')))) addIngredient(d.key);
    };
    btn.addEventListener('pointerup', end); btn.addEventListener('pointercancel', end);
  }
  $$('.ing[data-k]').forEach(b => bindPress(b, b.dataset.k));
  bindPress($('#fryer'), 'falafel');
  $('#btn-trash').onclick = () => { if (!G.running || G.paused) return; if (G.tray.started || G.tray.drink) { clearTray(); sfx.hit(); toast('رميت الساندوتش (الخامات راحت)', true); } };
  $('#btn-deliver').addEventListener('pointerdown', e => { e.preventDefault(); ac(); deliver(); });
  $$('.drk[data-d]').forEach(b => b.addEventListener('pointerdown', e => {
    e.preventDefault(); if (!G.running || G.paused) return; const d = b.dataset.d;
    if (G.tray.drink === d) return; if (stockOf(d) <= 0) { toast('مفيش ' + city.drinkWord[d] + ' في المخزن!', true); sfx.buzz(); return; }
    if (G.tray.drink) player.stock[G.tray.drink]++;   // رجّع القديم
    useStock(d); G.tray.drink = d; sfx.pop(); renderTray();
  }));
  // الشاي: اضغط وسيب في المنطقة الخضرا
  const teaBtn = $('#btn-tea');
  function teaParams() { const l = player.upg.tea; return { rate: .55 + .2 * l, lo: .72 - .05 * l }; }
  teaBtn.addEventListener('pointerdown', e => {
    e.preventDefault(); ac(); if (!G.running || G.paused) return;
    if (stockOf('tea') <= 0 && G.tray.drink !== 'tea') { toast('مفيش شاي في المخزن!', true); sfx.buzz(); return; }
    teaBtn.setPointerCapture(e.pointerId); teaBtn.classList.add('press');
    if (G.tray.drink) { player.stock[G.tray.drink]++; G.tray.drink = null; } renderTray(); G.tea.on = true; G.tea.fill = 0; $('#glass').classList.add('on'); const p = teaParams();
    $('#zone').style.bottom = (p.lo * 100) + '%'; $('#zone').style.top = '0'; $('#liquid').style.height = '0%';
  });
  function teaEnd(spilled) {
    if (!G.tea.on) return; G.tea.on = false; teaBtn.classList.remove('press'); $('#glass').classList.remove('on'); const p = teaParams();
    if (spilled) { useStock('tea'); toast('الشاي سال!', true); sfx.buzz(); }
    else if (G.tea.fill >= p.lo) { useStock('tea'); G.tray.drink = 'tea'; sfx.pop(); renderTray(); }
    else { toast('الشاي قليل، صبّ أكتر', true); sfx.buzz(); }
  }
  teaBtn.addEventListener('pointerup', () => teaEnd(false)); teaBtn.addEventListener('pointercancel', () => teaEnd(false));

  // ---------- الذباب ----------
  function spawnFly() {
    const el = document.createElement('div'); el.className = 'fly'; el.innerHTML = FK.art.fly;
    const f = { el, x: Math.random() < .5 ? -20 : 380, y: rnd(320, 480), tx: rnd(120, 240), ty: rnd(340, 440), age: 0, spoilT: 0, ang: 0 };
    el.addEventListener('pointerdown', e => { e.preventDefault(); ac(); killFly(f); });
    $('#flies').appendChild(el); G.flyList.push(f); toast('ذبابة! رشّها', true); sfx.alarm();
  }
  function killFly(f) {
    if (!G.flyList.includes(f)) return; G.flyList = G.flyList.filter(x => x !== f); G.flies++;
    const p = document.createElement('div'); p.className = 'puff'; p.style.left = f.x + 'px'; p.style.top = f.y + 'px'; $('#flies').appendChild(p); setTimeout(() => p.remove(), 500);
    f.el.remove(); sfx.spray();
  }
  function updateFlies(dt) {
    const spoilAfter = 8 + 2.5 * player.upg.spray;
    const cleaners = G.workers.filter(w => w.role === 'clean');
    G.flyList.slice().forEach(f => {
      f.age += dt; f.ang += dt * 3;
      if (cleaners.length && f.age > Math.max(2, 6 - 1.5 * Math.max(...cleaners.map(w => w.skill)))) { killFly(f); return; }
      const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy);
      if (d < 14) { f.tx = rnd(30, 330); f.ty = rnd(60, 520); }
      const sp = 150; f.x += dx / (d || 1) * sp * dt + Math.sin(f.ang * 4) * 40 * dt; f.y += dy / (d || 1) * sp * dt + Math.cos(f.ang * 5) * 40 * dt;
      f.el.style.transform = 'translate(' + f.x + 'px,' + f.y + 'px)';
      f.spoilT += dt;
      if (f.spoilT > spoilAfter) {
        f.spoilT = 0;
        if (G.tray.started || G.tray.drink) { clearTray(); toast('الذباب بوظ الأكل!', true); sfx.buzz(); }
        G.customers.forEach(c => { if (c.state === 'wait') c.patience -= 3; });
      }
    });
  }

  // ---------- الحرامي ----------
  function spawnThief() {
    const el = document.createElement('div'); el.className = 'thief'; el.innerHTML = FK.art.thief + '<div class="tag">حرامي! دوس عليه!</div><div class="tbar"><i></i></div>';
    const need = 3, dur = 4.5 + 1.6 * player.upg.box;
    const th = { el, x: 330, dur, need, hits: 0, bar: $('.tbar i', el), t: 0, guardT: 1.5 };
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); ac(); if (!G.thief) return; th.hits++; sfx.hit(); th.x += 36; shake(el);
      if (th.hits >= th.need) { toast('طردت الحرامي!'); G.thieves++; sfx.ding(); removeThief(); }
    });
    $('#thief-layer').appendChild(el); G.thief = th; toast('حرامي بيقرب من الدرج!', true); sfx.alarm();
  }
  function removeThief() { if (G.thief) { G.thief.el.remove(); G.thief = null; } }
  function updateThief(dt) {
    const th = G.thief; if (!th) return; th.x -= (330 - 40) / th.dur * dt; th.t += dt;
    th.el.style.left = th.x + 'px'; th.bar.style.width = Math.max(0, Math.min(100, (330 - th.x) / 290 * 100)) + '%';
    const guards = G.workers.filter(w => w.role === 'guard');
    if (guards.length && th.t > 1.5 && !th.guarded) {
      th.guarded = true; const sk = Math.max(...guards.map(w => w.skill));
      if (Math.random() < .55 + .15 * sk) { toast('الحارس طرد الحرامي'); G.thieves++; sfx.ding(); removeThief(); return; }
    }
    if (th.x <= 40) {
      const lost = Math.min(G.earned, 20 + 8 * player.day);
      G.earned -= lost; toast(lost ? 'الحرامي سرق ' + ar(lost) + ' جنيه!' : 'الحرامي لقى الدرج فاضي', true); sfx.buzz(); removeThief(); updateHud();
    }
  }

  // ---------- العمال داخل اليوم ----------
  function avatar(look, m) { return FK.art.charSVG(look, m || 'happy').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
  function renderStaff() {
    const o = player.owner;
    let h = `<div class="chip owner"><svg class="av" viewBox="26 20 48 48">${avatar(o.look)}</svg><div class="own">أنت</div></div>`;
    h += G.workers.map((w, i) => `<div class="chip" data-i="${i}"><svg class="av" viewBox="26 20 48 48">${avatar(w.look)}</svg><div class="rb">${ico(ROLES[w.role].icon)}</div><div class="pb"><i></i></div></div>`).join('');
    $('#staff').innerHTML = h;
    G.workers.forEach((w, i) => { w.chip = $('.chip[data-i="' + i + '"] .pb i'); });
    FK.floor.setStaff(G.workers);
  }
  function haveFor(o) {
    const need = {}; ING.forEach(k => { if (o[k]) need[k] = o[k]; }); need['bread_' + o.bread] = 1;
    return Object.keys(need).every(k => stockOf(k) >= need[k]) ? need : null;
  }
  function updateWorkers(dt) {
    G.workers.forEach(w => {
      if (w.role === 'sand') {
        if (!w.target || w.target.state !== 'wait') {
          w.target = null; w.prog = 0;
          const waiting = G.customers.filter(c => c.state === 'wait' && !G.workers.some(x => x !== w && x.target === c));
          const cand = waiting.filter(c => c !== G.sel); const pickc = (cand.length ? cand : waiting).sort((a, b) => a.patience - b.patience)[0];
          if (pickc) { w.target = pickc; w.prog = 0; }
        } else {
          w.prog += dt; const dur = 12 - 2.5 * w.skill; w.target.hfill.style.width = Math.min(100, w.prog / dur * 100) + '%'; w.target.hbar.style.display = 'block';
          if (w.prog >= dur) {
            const c = w.target; w.target = null; w.prog = 0; c.hbar.style.display = 'none';
            const need = haveFor(c.order);
            if (!need) { serveBad(c, 'مفيش خامات كفاية، ' + c.name + ' مشي'); }
            else {
              if (G.fryer.stock >= 0) { /* الطعمية من مخزن القلاية الخاص بالعامل */ }
              Object.keys(need).forEach(k => { if (k === 'falafel') { if (G.fryer.stock >= need[k]) G.fryer.stock -= need[k]; else useStock('falafel', need[k]); } else useStock(k, need[k]); });
              renderFryer();
              if (Math.random() < .78 + .06 * w.skill) serveOK(c, payFor(c, c.drinkDone)); else serveBad(c, w.name + ' غلط في طلب ' + c.name);
            }
            updateHud(); refreshStockBadges();
          }
        }
        if (w.chip) w.chip.style.width = (w.target ? Math.min(100, w.prog / (12 - 2.5 * w.skill) * 100) : 0) + '%';
      } else if (w.role === 'drinks') {
        w.timer = (w.timer || 0) + dt;
        if (w.timer > 5 - w.skill) {
          const c = G.customers.find(c => c.state === 'wait' && c.order.drink && !c.drinkDone && stockOf(c.order.drink) > 0);
          if (c) { w.timer = 0; c.drinkDone = true; useStock(c.order.drink); toast(w.name + ' قدّم ' + city.drinkWord[c.order.drink] + ' لـ' + c.name); refreshStockBadges(); }
        }
      }
    });
  }
  // العمال بيقولوا حاجاتهم وهم شغالين
  const SHOUTS = {
    fry: ['الطعمية سخنة يا معلم', 'طعمية طالعة من القلاية', 'فول مدمس على النار'],
    sand: ['ساندوتش جاهز يا ريّس', 'واحد طعمية بطحينة', 'على الطلب يا كابتن'],
    drinks: ['شاي على الطريق', 'كوباية شاي سخنة', 'مشروب جاهز'],
    clean: ['ورايا يا جماعة', 'الصالة نضيفة', 'مفيش ذباب النهاردة'],
    guard: ['كله تمام', 'مفيش حد داخل', 'الدرج في عيني']
  };
  function updateShouts(dt) {
    G.shoutT = (G.shoutT || 0) + dt;
    if (G.shoutT < 16 || !G.workers.length) return;
    G.shoutT = 0;
    const w = G.workers[Math.floor(Math.random() * G.workers.length)];
    voiceSay(pick(SHOUTS[w.role] || ['شغال يا معلم']), { pitch: .88 + Math.random() * .3, gap: 0, rate: 1.06 });
  }

  // لو اللاعب سلّم زبون بيشتغل عليه عامل، العامل يوقف (بيتعامل في leave)


  // ---------- الأصوات والأوامر بالصوت (v5) ----------
  const V = FK.voice;
  const OFFLINE_BUILD = !!window.FK_OFFLINE;
  let voiceOn = true, ambOn = true;
  function voiceSay(txt, opt) { if (!voiceOn) return false; try { return V.say(txt, opt); } catch (e) { return false; } }
  function syncSettings() {
    const b = (id, on, onTxt, offTxt) => { const el = $('#' + id); if (!el) return; el.textContent = on ? onTxt : offTxt; el.classList.toggle('off', !on); };
    b('set-sound', soundOn, 'شغال', 'مقفول');
    b('set-voice', voiceOn, 'شغال', 'مقفول');
    b('set-amb', ambOn && soundOn, 'شغالة', 'مقفولة');
    b('set-mic', true, 'افتح', 'افتح');
  }
  if ($('#set-sound')) $('#set-sound').onclick = () => { soundOn = !soundOn; $('#btn-sound').innerHTML = ico(soundOn ? 'sound' : 'mute', 'ic'); try { FK.voice.setMuted(!soundOn); } catch (e) {} syncSettings(); sfx.pop(); };
  if ($('#set-voice')) $('#set-voice').onclick = () => { voiceOn = !voiceOn; if (!voiceOn) { try { FK.voice.shutUp(); } catch (e) {} } syncSettings(); sfx.pop(); };
  if ($('#set-amb')) $('#set-amb').onclick = () => { ambOn = !ambOn; try { ambOn ? FK.voice.startAmb() : FK.voice.stopAmb(); } catch (e) {} syncSettings(); sfx.pop(); };
  if ($('#set-mic')) $('#set-mic').onclick = () => { openVoice(); };
  const CMD_CHIPS = ['طعمية', 'فول', 'طحينة', 'سلطة', 'بطاطس', 'شطة', 'باذنجان', 'بيض', 'مخلل', 'شاي', 'كولا', 'عصير', 'عيش', 'سلّم', 'ارمي', 'التالي', 'اقرا الطلب', 'اسكت'];
  function vRefresh() {
    const t = V.ttsInfo(), st = V.asrState();
    let s = '';
    if (OFFLINE_BUILD) s += 'دي النسخة اللي من غير نت، فالأوامر بالصوت مقفولة. اكتب الأمر تحت وهو هيتنفذ عادي.<br>';
    else if (st === 'unsupported') s += 'المتصفح ده مش بيعرف يسمع (Speech Recognition). جرّب كروم على أندرويد.<br>';
    else if (st === 'file') s += 'اللعبة مفتوحة من ملف على الموبايل (file://) والميك مش بيشتغل كده. افتحها من لينك https زي GitHub Pages.<br>';
    else if (st === 'insecure') s += 'الصفحة مش https فالميك مقفول. افتحها من لينك https.<br>';
    else if (st === 'offline') s += 'مفيش نت دلوقتي، والسماع محتاج نت.<br>';
    else s += 'السماع شغال. اضغط الزرار واتكلم بالمصري.<br>';
    s += t.arabic ? ('صوت الكلام اللي على الجهاز: ' + t.voice) : 'مفيش صوت عربي متسطب على الموبايل، فالكلام المسموع مش هيشتغل (النص هيظهر في الفقاعة عادي).';
    $('#v-status').innerHTML = s;
    const ok = st === 'ok';
    $('#v-mic').disabled = !ok; $('#v-mic').style.opacity = ok ? 1 : .5;
    $('#v-note').textContent = 'السماع بيتبعت لسيرفر جوجل عشان يحوّل الكلام لنص، فمحتاج نت. لو مقفول، اكتب الأمر في الخانة فوق.';
  }
  function runCmd(a) {
    if (!G.running) { toast('ابدأ اليوم الأول الأول', true); return; }
    if (G.paused) return;
    if (a === 'deliver') deliver();
    else if (a === 'trash') $('#btn-trash').click();
    else if (a === 'next') { const n = G.customers.find(c => c.state === 'wait' && c !== G.sel); if (n) select(n, true); else toast('مفيش زبون تاني مستني', true); }
    else if (a === 'read') { const c = G.sel; if (c) voiceSay(c.name + '، ' + c.want + ' ' + orderText(c.order), { gap: 0 }); else toast('مفيش زبون مختار', true); }
    else if (a === 'mute') { soundOn = false; $('#btn-sound').innerHTML = ico('mute', 'ic'); V.setMuted(true); toast('الصوت اتقفل'); }
    else if (a === 'unmute') { soundOn = true; $('#btn-sound').innerHTML = ico('sound', 'ic'); V.setMuted(false); toast('الصوت رجع'); }
    else if (a === 'bread') $('#bread-btn').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    else if (a === 'tea') {
      const b = $('#btn-tea');
      b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      setTimeout(() => b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })), 1500);
    }
    else if (a === 'cola' || a === 'juice') { const el = $('.drk[data-d="' + a + '"]'); if (el) el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }
    else addIngredient(a);
    V.sfx('ok');
  }
  function vHandle(text) {
    $('#v-heard').textContent = 'سمعت: ' + text;
    const list = V.parseAll(text);
    if (!list.length) { toast('مش فاهم: ' + text, true); V.sfx('no'); return; }
    list.forEach((a, i) => setTimeout(() => runCmd(a), i * 260));
  }
  function openVoice() {
    $('#screen-voice').classList.remove('hidden');
    $('#v-cmds').innerHTML = CMD_CHIPS.map(c => '<span>' + c + '</span>').join('');
    vRefresh();
  }
  $('#btn-mic').onclick = () => { openVoice(); };
  $('#v-close').onclick = () => { V.stopListen(); $('#screen-voice').classList.add('hidden'); };
  $('#v-mic').onclick = () => {
    if (V.listening) { V.stopListen(); return; }
    const ok = V.listen(txt => vHandle(txt), err => {
      $('#v-mic').classList.remove('rec'); $('#v-mic').textContent = '🎤 اضغط واتكلم';
      if (err && err !== 'no-speech' && err !== 'aborted') toast('السماع: ' + err, true);
    });
    if (ok) { $('#v-mic').classList.add('rec'); $('#v-mic').textContent = '🎙️ بسمعك… اتكلم'; }
  };
  $('#v-send').onclick = () => { const el = $('#v-text'); const t = el.value.trim(); if (!t) return; vHandle(t); el.value = ''; };
  $('#v-text').addEventListener('keydown', e => { if (e.key === 'Enter') $('#v-send').click(); });
  window.FKV = { cmd: runCmd, parse: V.parse, say: voiceSay };

  // ---------- اليوم ----------
  function startDay() {
    const sh = player.shift;
    Object.assign(G, { running: true, paused: false, closing: false, len: sh, t: sh, earned: 0, served: 0, lost: 0, flies: 0, thieves: 0, used: 0, closeWait: 0, sel: null, shoutT: 0 });
    try { FK.voice.ac(); FK.voice.startAmb(); } catch (e) {}
    G.customers.forEach(c => c.el.remove()); G.customers = []; G.flyList.forEach(f => f.el.remove()); G.flyList = []; removeThief();
    $('#customers').innerHTML = ''; $('#flies').innerHTML = '';
    G.tray = emptyTray(); G.tea = { on: false, fill: 0 };
    G.workers = player.staff.map(w => ({ ...w, target: null, prog: 0, timer: 0 }));
    const u = player.upg; const f0 = Math.min(3, stockOf('falafel')); useStock('falafel', f0);
    G.fryer = { stock: f0, cap: 4 + 2 * u.fryer, timer: 0 };
    G.nextCust = .8; G.nextFly = player.day >= 2 ? 22 : 9999; G.nextThief = player.day >= 2 ? 30 : 9999;
    FK.floor.reset(player.owner.look); FK.floor.setSign(gameTitle(player.shopName)); FK.floor.setStaff(G.workers);
    show('game'); renderStaff(); renderTray(); renderFryer(); updateHud(); updateOrderLine();
    $('#hud-day').textContent = 'اليوم ' + ar(player.day);
    last = performance.now(); requestAnimationFrame(loop);
    if (player.day === 1) setTimeout(() => toast('دوس على الزبون، حضّر الطلب من المكونات، واضغط سلّم الطلب'), 600);
  }
  const goalToday = () => Math.round(goalFor(player.day) * player.shift / 80 * (player.mult > 1 ? 1 + (player.mult - 1) * .6 : 1));
  function updateHud() {
    $('#hud-earned').textContent = ar(G.earned); $('#hud-goal').textContent = '/ ' + ar(goalToday());
    $('#time-text').textContent = G.closing ? 'إغلاق' : ar(Math.max(0, Math.ceil(G.t)));
    $('#time-fill').style.transform = 'scaleX(' + Math.max(0, G.t / G.len) + ')';
  }
  let last = 0, hudT = 0;
  function loop(now) {
    if (!G.running) return;
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    if (!G.paused) tick(dt);
    requestAnimationFrame(loop);
  }
  function tick(dt) {
    updateShouts(dt);
    if (!G.closing) { G.t -= dt; if (G.t <= 0) { G.t = 0; G.closing = true; toast('المحل قفل، خلّص الزباين اللي مستنيين'); } }
    else { G.closeWait += dt; if ((!G.customers.length && !G.thief) || G.closeWait > 25) { endDay(); return; } }
    // قلاية: العامل القلّاي بيسرّعها
    const f = G.fryer; const fryers = G.workers.filter(w => w.role === 'fry'); const fs = fryers.reduce((a, w) => a + w.skill, 0);
    const refill = Math.max(.9, (2.4 - .3 * player.upg.fryer) / (1 + .4 * fs));
    if (f.stock < f.cap && stockOf('falafel') > 0) { f.timer += dt; if (f.timer >= refill) { f.timer = 0; f.stock++; useStock('falafel'); renderFryer(); } } else f.timer = 0;
    if (G.tea.on) { const p = teaParams(); G.tea.fill += p.rate * dt; $('#liquid').style.height = Math.min(100, G.tea.fill * 100) + '%'; if (G.tea.fill >= 1) { G.tea.fill = 1; teaEnd(true); } }
    if (!G.closing) {
      G.nextCust -= dt;
      if (G.nextCust <= 0) { const rate = Math.max(.55, 1 - .6 * (player.mult - 1)) * (G.len > 80 ? 1 : 1);
        if (spawnCustomer()) G.nextCust = Math.max(2.8, 5.2 - .35 * player.day) / rate * (.7 + Math.random() * .6); else G.nextCust = 1; }
    }
    G.customers.slice().forEach(c => {
      if (c.state !== 'wait' || !c.seated) return; c.patience -= dt;
      const r = Math.max(0, c.patience / c.max); c.bar.style.transform = 'scaleX(' + r + ')'; c.bar.style.background = r > .5 ? '#46c56a' : r > .25 ? '#f2b81f' : '#e0443a';
      if (c.patience <= 0) { c.state = 'done'; G.lost++; setMood(c, 'angry', pick(city.angry), 'bad'); sfx.buzz(); leave(c, 900); }
    });
    if (!G.closing) {
      G.nextFly -= dt; if (G.nextFly <= 0) { if (G.flyList.length < 2 + Math.floor(player.day / 3)) spawnFly(); G.nextFly = Math.max(11, 22 - 1.5 * player.day) * (.7 + Math.random() * .6); }
      G.nextThief -= dt; if (G.nextThief <= 0 && !G.thief) { spawnThief(); G.nextThief = Math.max(26, 48 - 3 * player.day) * (.7 + Math.random() * .6); }
    }
    updateFlies(dt); updateThief(dt); updateWorkers(dt);
    FK.floor.update(dt); FK.floor.draw();
    hudT += dt; if (hudT > .2) { hudT = 0; updateHud(); }
  }

  // ---------- نهاية اليوم ----------
  function endDay() {
    G.running = false; teaEnd(false); G.flyList.forEach(f => f.el.remove()); G.flyList = []; removeThief();
    const goal = goalToday(), ok = G.earned >= goal; const finished = player.day;
    // الأجور
    let wages = 0, quit = []; const paidRows = [];
    player.cash += G.earned;
    player.staff.forEach(w => {
      if (player.cash >= w.wage) { player.cash -= w.wage; wages += w.wage; w.unpaid = 0; paidRows.push([w.name, w.wage, true]); }
      else { w.unpaid = (w.unpaid || 0) + 1; paidRows.push([w.name, w.wage, false]); }
    });
    player.staff = player.staff.filter(w => { if ((w.unpaid || 0) >= 2) { quit.push(w.name); return false; } return true; });
    player.best = Math.max(player.best || 0, G.earned); if (ok) player.day++;
    player.last = { day: finished, ok, earned: G.earned, goal, wages, served: G.served, lost: G.lost, flies: G.flies, thieves: G.thieves, paid: paidRows, quit };
    player.cands = null; persist(); openHub('summary');
  }

  // ---------- مركز إدارة المحل ----------
  let tab = 'summary';
  const TABS = [['summary', 'الملخص'], ['stock', 'المخزن'], ['prices', 'الأسعار'], ['staff', 'العمال'], ['chars', 'الشخصيات'], ['upg', 'التطوير']];
  function openHub(t) { tab = t || 'summary'; show('day'); renderHub(); }
  function renderHub() {
    $('#hub-cash').textContent = ar(player.cash);
    $('#hub-title').textContent = gameTitle(player.shopName) + ' - ' + city.name;
    $('#tabs').innerHTML = TABS.map(([k, n]) => `<button class="${k === tab ? 'on' : ''}" data-t="${k}">${n}</button>`).join('');
    $$('#tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; sfx.pop(); renderHub(); });
    const body = $('#tab-body'); const keep = body.scrollTop; body.innerHTML = ({ summary: tabSummary, stock: tabStock, prices: tabPrices, staff: tabStaff, chars: tabChars, upg: tabUpg })[tab]();
    bindHub(); body.scrollTop = keep;
    $('#btn-next').textContent = 'ابدأ اليوم ' + ar(player.day);
  }
  function termsCard() {
    const T = FK.TERMS || [];
    return `<div class="card"><div class="t">مصطلحات المحل بالمصري</div><div class="d">${T.map(x => '<b>' + x.t + '</b>: ' + x.d).join(' · ')}</div></div>`;
  }
  function nameCard() {
    return `<div class="card"><div class="t">اسم المطعم</div><div class="row" style="margin-top:3px"><input class="txt" id="shop-name" maxlength="18" value="${(player.shopName || 'الهنا').replace(/"/g, '&quot;')}"><button class="sbtn green" id="shop-save">احفظ</button></div><div class="d">الاسم بيظهر على اللافتة جوه المحل.</div></div>`;
  }
  function bindNameCard() {
    const b = $('#shop-save'); if (!b) return;
    b.onclick = () => { const v = ($('#shop-name').value || '').trim(); player.shopName = (v || city.shop).slice(0, 18); persist(); applyCity(); FK.floor.setSign(gameTitle(player.shopName)); toast('اسم المطعم اتغيّر'); sfx.pop(); renderHub(); };
  }
  function tabSummary() {
    const L = player.last;
    if (!L) return nameCard() + termsCard() + `<div class="card"><div class="t">أهلاً بيك في محلك يا ${player.owner.name}</div><div class="d">قبل ما تفتح: اشتري خامات من "المخزن"، وظّف عمال، وظبّط الأسعار. الهدف النهارده ${ar(goalToday())} جنيه.</div></div>`;
    const net = L.earned - L.wages;
    let h = `<div class="card"><div class="t ${L.ok ? 'pos' : 'neg'}">${L.ok ? 'اليوم ' + ar(L.day) + ' خلص بنجاح' : 'اليوم ' + ar(L.day) + ' مخلصش على قد الهدف'}</div>
      <div class="sum"><span>الإيراد</span><b>${ar(L.earned)}</b></div><div class="sum"><span>الهدف</span><b>${ar(L.goal)}</b></div>
      <div class="sum"><span>أجور العمال</span><b class="neg">- ${ar(L.wages)}</b></div>
      <div class="sum tot"><span>الصافي</span><b class="${net >= 0 ? 'pos' : 'neg'}">${net >= 0 ? '' : '-'}${ar(Math.abs(net))}</b></div></div>
      <div class="card"><div class="row"><div class="grow">زباين اتخدمت: <b>${ar(L.served)}</b></div><div class="grow">طلبات ضاعت: <b>${ar(L.lost)}</b></div></div>
      <div class="row"><div class="grow">ذباب اتقتل: <b>${ar(L.flies)}</b></div><div class="grow">حرامية اتطردوا: <b>${ar(L.thieves)}</b></div></div></div>`;
    if (L.paid.length) h += `<div class="card"><div class="t">الأجور</div>${L.paid.map(r => `<div class="sum"><span>${r[0]}</span><b class="${r[2] ? '' : 'neg'}">${r[2] ? ar(r[1]) + ' اتدفعت' : 'مدفعتش (الفلوس مش كفاية)'}</b></div>`).join('')}</div>`;
    if (L.quit.length) h += `<div class="card"><div class="t neg">سابوا الشغل لأنهم مخدوش أجرهم: ${L.quit.join('، ')}</div></div>`;
    return nameCard() + h + termsCard();
  }
  function tabStock() {
    const rows = STOCK.map(s => { const n = stockOf(s.k); return `<div class="card"><div class="row"><div class="grow"><div class="t">${s.name}</div><div class="d">معاك ${ar(n)} · عبوة ${ar(s.pack)} بـ ${ar(s.cost)} جنيه</div></div>
      <button class="sbtn" data-buy="${s.k}" ${player.cash < s.cost ? 'disabled' : ''}>+ ${ar(s.pack)}<br>${ar(s.cost)} ج</button></div></div>`; }).join('');
    return `<div class="card"><div class="row"><div class="grow"><div class="t">جهّز اليوم</div><div class="d">يشتري الناقص لحد الكمية المعتادة (على قد الفلوس)</div></div><button class="sbtn green" id="autobuy">اشتري الناقص</button></div></div>` + rows;
  }
  function tabPrices() {
    const m = player.mult, sh = player.shift;
    return `<div class="card"><div class="t">سعر البيع</div><div class="d">غالي: كل زبون يدفع أكتر لكن الزباين أقل وصبرهم أقل. رخيص: زباين أكتر بإيراد أقل لكل واحد.</div>
      <div class="row" style="justify-content:space-between;margin-top:6px"><div class="stepper"><button class="sbtn" data-mult="-.1">-</button><b>${ar(Math.round(m * 100))}٪</b><button class="sbtn" data-mult=".1">+</button></div>
      <div>ساندوتش بسيط: <b>${ar(Math.round((PRICE.base + PRICE.falafel * 2) * m))}</b> جنيه</div></div></div>
      <div class="card"><div class="t">مواعيد الشغل</div><div class="d">وردية أطول = زباين أكتر وهدف أكبر.</div>
      <div class="row" style="margin-top:6px">${[[60, 'قصيرة'], [80, 'عادية'], [110, 'طويلة']].map(([v, n]) => `<button class="sbtn ${sh === v ? 'green' : ''}" data-shift="${v}" style="flex:1">${n}</button>`).join('')}</div></div>
      <div class="card"><div class="t">العيش الافتراضي</div><div class="d">النوع اللي بيبدأ بيه الساندوتش</div>
      <div class="row" style="margin-top:6px">${Object.keys(BREADS).map(k => `<button class="sbtn ${player.bread === k ? 'green' : ''}" data-bread="${k}" style="flex:1">${BREADS[k]}</button>`).join('')}</div></div>
      <div class="card"><div class="t">الهدف النهارده</div><div class="d">${ar(goalToday())} جنيه إيراد</div></div>`;
  }
  const SKILL_STARS = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  function genCands() {
    const used = new Set(player.staff.map(w => w.name)); const out = [];
    while (out.length < 4) {
      const fem = Math.random() < .4;
      const pool = fem ? city.extraFemale.concat(FK.COMMON_FEMALE) : city.extraMale.concat(FK.COMMON_MALE);
      const nm = pick(pool); if (used.has(nm) || out.some(o => o.name === nm)) continue;
      const skill = pick([1, 1, 2, 2, 3]);
      const look = { type: fem ? pick(['hijab', 'hijab', 'girl']) : pick(['short', 'short', 'cap', 'worker']), skin: pick(FK.art.SKINS), shirt: '#f4f1e8', hair: pick(FK.art.HAIRS), accent: pick(FK.art.PALETTE.accent), glasses: Math.random() < .15, mustache: !fem && Math.random() < .3, beard: false, apron: true, male: !fem };
      out.push({ id: 'w' + Math.random().toString(36).slice(2, 8), name: nm, skill, wage: 25 + 18 * skill + rnd(0, 8), role: pick(Object.keys(ROLES)), look, unpaid: 0 });
    }
    return out;
  }
  function tabStaff() {
    if (!player.cands) player.cands = genCands();
    const wagesTot = player.staff.reduce((a, w) => a + w.wage, 0);
    const roleOpts = r => Object.keys(ROLES).map(k => `<option value="${k}" ${k === r ? 'selected' : ''}>${ROLES[k].name}</option>`).join('');
    let h = `<div class="card"><div class="t">عمالك (${ar(player.staff.length)}/٤)</div><div class="d">الأجر بيتخصم آخر كل يوم: ${ar(wagesTot)} جنيه. لو الفلوس مش كفاية العامل بيزعل وبعد يومين بيسيب الشغل.</div></div>`;
    h += player.staff.map(w => `<div class="card"><div class="row"><div class="grow"><div class="t">${w.name} <span class="stars">${SKILL_STARS(w.skill)}</span></div><div class="d">${SKILL_NAME[w.skill]} · ${ar(w.wage)} جنيه في اليوم${w.unpaid ? ' · أجره متأخر!' : ''}</div></div><button class="sbtn red" data-fire="${w.id}">فصل</button></div>
      <div class="row" style="margin-top:4px"><select data-role="${w.id}" class="grow">${roleOpts(w.role)}</select></div><div class="d">${ROLES[w.role].desc}</div></div>`).join('');
    h += `<div class="card"><div class="t">متقدمين للشغل</div></div>` + player.cands.map(w => `<div class="card"><div class="row"><div class="grow"><div class="t">${w.name} <span class="stars">${SKILL_STARS(w.skill)}</span></div><div class="d">${SKILL_NAME[w.skill]} · ${ar(w.wage)} جنيه في اليوم · عايز يشتغل: ${ROLES[w.role].name}</div></div>
      <button class="sbtn green" data-hire="${w.id}" ${player.staff.length >= 4 ? 'disabled' : ''}>وظّف</button></div></div>`).join('');
    return h;
  }
  function tabUpg() {
    return UPG.map(u => {
      const l = player.upg[u.id], cost = u.base * (l + 1);
      const lv = Array.from({ length: MAXLV }, (_, i) => '<i class="' + (i < l ? 'on' : '') + '"></i>').join('');
      const btn = l >= MAXLV ? '<div class="max">أقصى مستوى</div>' : `<button class="sbtn" data-u="${u.id}" ${player.cash < cost ? 'disabled' : ''}>${ar(cost)} جنيه</button>`;
      return `<div class="upg"><div class="info"><div class="t">${u.name}</div><div class="d">${u.desc}</div><div class="lv">${lv}</div></div>${btn}</div>`;
    }).join('');
  }
  // ---------- صانع الشخصيات ----------
  let chIdx = 0;
  const isFem = l => ['hijab', 'girl', 'hijabg', 'oldf'].includes(l.type);
  function chList() { return [{ owner: true, name: player.owner.name, look: player.owner.look }].concat(player.staff.map(w => ({ id: w.id, name: w.name, look: w.look }))); }
  function chTarget() { if (chIdx > player.staff.length) chIdx = 0; return chIdx === 0 ? player.owner : player.staff[chIdx - 1]; }
  function swatches(key, list) {
    const t = chTarget(); return list.map(c => `<button class="sw ${t.look[key] === c ? 'on' : ''}" data-sw="${key}" data-c="${c}" style="background:${c}"></button>`).join('');
  }
  function tabChars() {
    const P = FK.art.PALETTE, S = FK.art.STYLES, t = chTarget(), l = t.look, fem = isFem(l);
    const strip = chList().map((c, i) => `<button class="chbtn ${i === chIdx ? 'on' : ''}" data-ch="${i}"><svg viewBox="26 20 48 48" width="44" height="44">${avatar(c.look)}</svg><span>${i === 0 ? 'أنت' : c.name}</span></button>`).join('');
    return `<div class="card"><div class="t">اختار الشخصية وعدّل شكلها</div><div class="d">"أنت" هو صاحب المحل. كل عامل توظفه تقدر تغيّر اسمه وشكله من هنا.</div><div class="chstrip">${strip}</div></div>
    <div class="card"><div class="row"><div class="prev">${FK.art.charSVG(l, 'happy')}</div><div class="grow">
      <div class="d">الاسم</div><input id="ch-name" class="txt" maxlength="14" value="${t.name}">
      <div class="d" style="margin-top:6px">النوع</div><div class="row"><button class="sbtn ${!fem ? 'green' : ''}" data-gender="m" style="flex:1">ولد</button><button class="sbtn ${fem ? 'green' : ''}" data-gender="f" style="flex:1">بنت</button></div>
      <button class="sbtn" id="ch-rand" style="margin-top:6px;width:100%">شكل عشوائي</button></div></div></div>
    <div class="card"><div class="d">الشعر / الغطا</div><div class="row wrap">${(fem ? S.female : S.male).map(([k, n]) => `<button class="sbtn ${l.type === k ? 'green' : ''}" data-style="${k}">${n}</button>`).join('')}</div>
      <div class="d">لون البشرة</div><div class="row wrap">${swatches('skin', P.skin)}</div>
      <div class="d">لون الشعر</div><div class="row wrap">${swatches('hair', P.hair)}</div>
      <div class="d">لون الهدوم</div><div class="row wrap">${swatches('shirt', P.shirt)}</div>
      <div class="d">لون الكاب / الحجاب</div><div class="row wrap">${swatches('accent', P.accent)}</div>
      <div class="d">إضافات</div><div class="row wrap"><button class="sbtn ${l.glasses ? 'green' : ''}" data-tog="glasses">نظارة</button>${fem ? '' : `<button class="sbtn ${l.mustache ? 'green' : ''}" data-tog="mustache">شنب</button><button class="sbtn ${l.beard ? 'green' : ''}" data-tog="beard">دقن</button>`}<button class="sbtn ${l.apron ? 'green' : ''}" data-tog="apron">مريلة</button></div></div>`;
  }
  function bindChars() {
    const t = () => chTarget();
    $$('[data-ch]').forEach(b => b.onclick = () => { chIdx = +b.dataset.ch; sfx.pop(); renderHub(); });
    $$('[data-sw]').forEach(b => b.onclick = () => { t().look[b.dataset.sw] = b.dataset.c; persist(); renderHub(); });
    $$('[data-style]').forEach(b => b.onclick = () => { t().look.type = b.dataset.style; persist(); renderHub(); });
    $$('[data-tog]').forEach(b => b.onclick = () => { const l = t().look; l[b.dataset.tog] = !l[b.dataset.tog]; persist(); renderHub(); });
    $$('[data-gender]').forEach(b => b.onclick = () => { const l = t().look, f = b.dataset.gender === 'f'; if (f !== isFem(l)) { l.type = f ? 'hijab' : 'short'; l.male = !f; if (f) { l.mustache = false; l.beard = false; } persist(); renderHub(); } });
    const r = $('#ch-rand'); if (r) r.onclick = () => { const l = t().look, P = FK.art.PALETTE, S = FK.art.STYLES; const fem = isFem(l); l.type = pick((fem ? S.female : S.male).map(x => x[0])); l.skin = pick(P.skin); l.hair = pick(P.hair); l.shirt = pick(P.shirt); l.accent = pick(P.accent); l.glasses = Math.random() < .25; if (!fem) { l.mustache = Math.random() < .35; l.beard = Math.random() < .2; } sfx.pop(); persist(); renderHub(); };
    const n = $('#ch-name'); if (n) { n.oninput = () => { const v = n.value.trim().slice(0, 14); if (v) { t().name = v; if (chIdx === 0) player.owner.set = true; persist(); } }; n.onchange = () => { renderHub(); }; }
    if (chIdx === 0 && !player.owner.set) { /* يتحدد لما يغيّر شيء أو يبدأ */ }
  }
  function buyPack(k) { const s = STOCK.find(x => x.k === k); if (player.cash < s.cost) return false; player.cash -= s.cost; player.stock[k] = stockOf(k) + s.pack; return true; }
  function bindHub() {
    bindChars();
    $$('[data-buy]').forEach(b => b.onclick = () => { if (buyPack(b.dataset.buy)) { sfx.pop(); persist(); renderHub(); } });
    const ab = $('#autobuy'); if (ab) ab.onclick = () => { let n = 0; STOCK.forEach(s => { while (stockOf(s.k) < s.target && buyPack(s.k)) n++; }); sfx.ding(); toast(n ? 'اشتريت ' + ar(n) + ' عبوة' : 'المخزن كامل أو الفلوس مش كفاية', !n); persist(); renderHub(); };
    $$('[data-mult]').forEach(b => b.onclick = () => { player.mult = Math.min(1.6, Math.max(.8, Math.round((player.mult + parseFloat(b.dataset.mult)) * 10) / 10)); sfx.pop(); persist(); renderHub(); });
    $$('[data-shift]').forEach(b => b.onclick = () => { player.shift = +b.dataset.shift; sfx.pop(); persist(); renderHub(); });
    $$('[data-bread]').forEach(b => b.onclick = () => { player.bread = b.dataset.bread; sfx.pop(); persist(); renderHub(); });
    $$('[data-fire]').forEach(b => b.onclick = () => { player.staff = player.staff.filter(w => w.id !== b.dataset.fire); sfx.buzz(); persist(); renderHub(); });
    $$('[data-hire]').forEach(b => b.onclick = () => { const w = player.cands.find(x => x.id === b.dataset.hire); if (!w || player.staff.length >= 4) return; player.staff.push(w); player.cands = player.cands.filter(x => x !== w); sfx.ding(); persist(); renderHub(); });
    $$('select[data-role]').forEach(s => s.onchange = () => { const w = player.staff.find(x => x.id === s.dataset.role); if (w) { w.role = s.value; persist(); renderHub(); } });
    $$('[data-u]').forEach(b => b.onclick = () => { const u = UPG.find(x => x.id === b.dataset.u), l = player.upg[u.id], cost = u.base * (l + 1); if (player.cash < cost || l >= MAXLV) return; player.cash -= cost; player.upg[u.id]++; persist(); sfx.ding(); renderHub(); });
  }
  $('#btn-next').onclick = () => { ac(); player.owner.set = true; persist(); startDay(); };

  // ---------- إيقاف وأزرار ----------
  // ---------- موسيقى من موبايل اللاعب (ملف محلي بس) ----------
  const mAudio = document.getElementById('music-audio');
  function mLabel(t) { const n = $('#m-name'); if (n) n.textContent = t; }
  if ($('#m-file')) {
    $('#m-file').onchange = e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      try { if (mAudio.dataset.url) URL.revokeObjectURL(mAudio.dataset.url); } catch (er) {}
      const u = URL.createObjectURL(f); mAudio.dataset.url = u; mAudio.src = u;
      mAudio.volume = +($('#m-vol') ? $('#m-vol').value : .6);
      mLabel('مختار: ' + f.name);
      $('#m-play').textContent = 'شغّل';
    };
    $('#m-play').onclick = () => {
      if (!mAudio.src) { toast('اختار ملف صوت الأول', true); return; }
      if (mAudio.paused) { mAudio.play().then(() => { $('#m-play').textContent = 'إيقاف مؤقت'; }).catch(() => toast('الملف مش بيتشغل', true)); }
      else { mAudio.pause(); $('#m-play').textContent = 'شغّل'; }
    };
    $('#m-stop').onclick = () => { mAudio.pause(); try { mAudio.currentTime = 0; } catch (e) {} $('#m-play').textContent = 'شغّل'; };
    $('#m-vol').oninput = () => { mAudio.volume = +$('#m-vol').value; };
  }

  $('#btn-pause').onclick = () => { if (!G.running) return; G.paused = true; $('#screen-pause').classList.remove('hidden'); try { syncSettings(); } catch (e) {} };
  $('#btn-resume').onclick = () => { G.paused = false; last = performance.now(); $('#screen-pause').classList.add('hidden'); };
  $('#btn-quit').onclick = () => { G.running = false; G.paused = false; teaEnd(false); $('#screen-pause').classList.add('hidden'); persist(); updateLoginNote(); show('login'); };
  $('#btn-sound').onclick = () => { soundOn = !soundOn; $('#btn-sound').innerHTML = ico(soundOn ? 'sound' : 'mute', 'ic'); try { FK.voice.setMuted(!soundOn); } catch (e) {} };

  // ---------- مشغل القرآن ----------
  const audio = $('#quran-audio'); let qMode = 'api';
  const rsel = $('#q-reciter'), ssel = $('#q-surah');
  rsel.innerHTML = FK.RECITERS.map((r, i) => `<option value="${i}">${r.name}</option>`).join('');
  ssel.innerHTML = FK.SURAHS.map((s, i) => `<option value="${i + 1}">${ar(i + 1)}. سورة ${s}</option>`).join('');
  const pad3 = n => String(n).padStart(3, '0');
  function qStatus(t) { $('#q-status').textContent = t; }
  function qNow(t) { const n = $('#nowplaying'); if (t) { n.textContent = '♪ ' + t; n.classList.remove('hidden'); } else n.classList.add('hidden'); }
  function qPlay() {
    qMode = 'api'; const r = FK.RECITERS[+rsel.value], n = +ssel.value;
    audio.src = r.url(pad3(n)); audio.volume = +$('#q-vol').value; qStatus('جاري التحميل...');
    audio.play().then(() => { qStatus('شغّال: سورة ' + FK.SURAHS[n - 1] + ' - ' + r.name); $('#q-play').textContent = 'إيقاف'; qNow('سورة ' + FK.SURAHS[n - 1] + ' - ' + r.name); })
      .catch(() => qStatus('مش قادر أشغّل، اتأكد من النت واضغط تاني'));
  }
  function qStep(d) { let n = +ssel.value + d; if (n > 114) n = 1; if (n < 1) n = 114; ssel.value = n; if (!audio.paused || d !== 0) qPlay(); }
  $('#q-play').onclick = () => { ac(); if (!audio.paused) { audio.pause(); $('#q-play').textContent = 'تشغيل'; qStatus('واقف'); qNow(''); } else if (audio.src && qMode === 'file') { audio.play(); $('#q-play').textContent = 'إيقاف'; } else qPlay(); };
  $('#q-next').onclick = () => qStep(1); $('#q-prev').onclick = () => qStep(-1);
  rsel.onchange = ssel.onchange = () => { if (!audio.paused && qMode === 'api') qPlay(); };
  $('#q-vol').oninput = e => audio.volume = +e.target.value;
  audio.addEventListener('ended', () => { if (qMode === 'api') qStep(1); else { $('#q-play').textContent = 'تشغيل'; qNow(''); } });
  audio.addEventListener('error', () => { if (audio.src) qStatus('التحميل فشل. اتأكد من النت أو جرّب قارئ تاني'); });
  $('#btn-quran').onclick = () => { $('#screen-quran').classList.remove('hidden'); if (G.running) G.paused = true; $('#q-play').textContent = audio.paused ? 'تشغيل' : 'إيقاف'; };
  $('#q-close').onclick = () => { $('#screen-quran').classList.add('hidden'); if (G.running && $('#screen-pause').classList.contains('hidden')) { G.paused = false; last = performance.now(); } };
  function playMine(title, src) { qMode = 'file'; audio.src = src; audio.volume = +$('#q-vol').value; audio.play().then(() => { $('#q-play').textContent = 'إيقاف'; qStatus('شغّال: ' + title); qNow(title); }).catch(() => qStatus('الملف مش بيشتغل')); }
  $('#q-file').onchange = e => { const f = e.target.files[0]; if (f) playMine(f.name, URL.createObjectURL(f)); };
  $('#q-mine-list').innerHTML = (FK.MY_AUDIO || []).map((a, i) => `<button data-i="${i}">${a.title}</button>`).join('');
  $$('#q-mine-list button').forEach(b => b.onclick = () => { const a = FK.MY_AUDIO[+b.dataset.i]; playMine(a.title, a.file); });
  $('#btn-sound').innerHTML = ico('sound', 'ic');

  // منع السحب والتكبير
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('gesturestart', e => e.preventDefault());
})();
