(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const ar = n => String(Math.round(n)).replace(/[0-9]/g, d => AR[d]);

  // ---------- ثوابت ----------
  const DAY_LEN = 80;
  const SLOT_X = [62, 180, 298];
  const PRICE = { base: 6, falafel: 2, foul: 2, tahini: 1, salad: 1, fries: 2, shatta: 0 };
  const DRINK_PRICE = { tea: 3, cola: 6, juice: 7 };
  const goalFor = d => 80 + 40 * (d - 1);
  const UPG = [
    { id: 'fryer', name: 'قلاية أكبر وأسرع', desc: 'مكان لأقراص أكتر وبتتحمر أسرع', base: 80 },
    { id: 'tea', name: 'براد شاي سريع', desc: 'الشاي بيتصب أسرع والمنطقة الصح أوسع', base: 60 },
    { id: 'box', name: 'درج فلوس بقفل', desc: 'الحرامي بياخد وقت أطول ليوصل للفلوس', base: 70 },
    { id: 'spray', name: 'مبيد حشرات أقوى', desc: 'الذباب بياخد وقت أطول عشان يبوّظ الأكل', base: 50 },
    { id: 'fan', name: 'مروحة سقف', desc: 'الزباين بتصبر أكتر', base: 90 }
  ];
  const MAXLV = 4;

  // ---------- حالة ----------
  let player = null;     // الحفظ الحالي
  let city = null;
  const G = { running: false, paused: false, closing: false, t: 0, earned: 0, served: 0, lost: 0, flies: 0, thieves: 0,
    customers: [], tray: null, fryer: { stock: 0, cap: 4, timer: 0 }, sel: null, nextCust: 0, nextFly: 0, nextThief: 0, flyList: [], thief: null,
    tea: { on: false, fill: 0 }, recentNames: [], closeWait: 0 };
  window.FKDEBUG = { G, get player() { return player; }, get city() { return city; } };

  function emptyTray() { return { falafel: 0, foul: 0, tahini: 0, salad: 0, fries: 0, shatta: 0, drink: null }; }

  // ---------- حفظ ----------
  const KEY = 'fk_save_v1';
  function loadAll() { try { return JSON.parse(localStorage.getItem(KEY)) || { players: {}, last: '' }; } catch (e) { return { players: {}, last: '' }; } }
  function saveAll(db) { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }
  function persist() { const db = loadAll(); db.players[player.name] = player; db.last = player.name; saveAll(db); }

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
    const st = $('#stage'); const s = Math.min(window.innerWidth / 360, window.innerHeight / 640);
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
    const r = $('#stage').getBoundingClientRect(); const s = r.width / 360;
    return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s };
  }

  // ---------- تهيئة الأصول ----------
  $('#symbols').innerHTML = FK.art.symbols;
  $('#scene').innerHTML = FK.art.scene;
  const front = document.createElement('div'); front.id = 'scene-front';
  front.style.cssText = 'position:absolute;left:0;top:0;width:360px;height:300px;z-index:4;pointer-events:none;clip-path:inset(246px 0 0 0)';
  front.innerHTML = FK.art.scene.replace(/id="(sky|wood|walk|tile)"/g, 'id="$1f"').replace(/url\(#(sky|wood|walk|tile)\)/g, 'url(#$1f)');
  $('#screen-game').insertBefore(front, $('#thief-layer'));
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
  $('#name-input').addEventListener('input', () => { const p = loadAll().players[$('#name-input').value.trim()]; if (p) { chosenCity = p.city; renderCities(); } updateLoginNote(); });
  $('#btn-start').onclick = () => {
    ac(); const n = $('#name-input').value.trim();
    if (!n) { $('#login-note').textContent = 'اكتب اسمك الأول'; $('#name-input').focus(); sfx.buzz(); return; }
    const db = loadAll();
    player = db.players[n] || { name: n, city: chosenCity, day: 1, cash: 0, best: 0, upg: { fryer: 0, tea: 0, box: 0, spray: 0, fan: 0 } };
    if (!db.players[n]) player.city = chosenCity;
    city = FK.CITIES[player.city]; persist(); applyCity(); startDay();
  };
  (function init() {
    const db = loadAll(); if (db.last && db.players[db.last]) { $('#name-input').value = db.last; chosenCity = db.players[db.last].city; }
    renderCities(); updateLoginNote();
  })();

  function applyCity() {
    $('#sign-text').textContent = city.shop;
    $('#fryer-label').textContent = city.dish;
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
  function makeOrder() {
    const d = player.day, o = { falafel: 0, foul: 0, tahini: 0, salad: 0, fries: 0, shatta: 0, drink: null };
    const maxF = Math.min(4, 1 + Math.ceil(d / 2));
    o.falafel = rnd(1, maxF);
    if (d >= 2 && Math.random() < .3) { o.falafel = Math.random() < .35 ? 0 : o.falafel; o.foul = rnd(1, Math.min(2, 1 + Math.floor(d / 3))); }
    else if (d >= 3 && Math.random() < .3) o.foul = rnd(1, 2);
    if (Math.random() < .5) o.tahini = 1;
    if (Math.random() < (d >= 2 ? .4 : .25)) o.salad = 1;
    if (d >= 2 && Math.random() < .25) o.fries = 1;
    if (d >= 3 && Math.random() < .3) o.shatta = 1;
    if (!o.falafel && !o.foul) o.falafel = 1;
    if (Math.random() < .38) o.drink = pick(['tea', 'tea', 'cola', 'juice']);
    return o;
  }
  const priceOf = o => PRICE.base + o.falafel * PRICE.falafel + o.foul * PRICE.foul + o.tahini * PRICE.tahini + o.salad * PRICE.salad + o.fries * PRICE.fries + o.shatta * PRICE.shatta;
  function orderText(o) {
    const p = [];
    if (o.falafel) p.push(ar(o.falafel) + ' ' + city.dish);
    if (o.foul) p.push(ar(o.foul) + ' مغرفة فول');
    if (o.tahini) p.push('طحينة'); if (o.salad) p.push('سلطة'); if (o.fries) p.push('بطاطس'); if (o.shatta) p.push('شطة');
    let t = p.join(' و');
    if (o.drink) t += ' وكمان ' + city.drinkWord[o.drink];
    return t;
  }
  const ORDER_KEYS = ['falafel', 'foul', 'tahini', 'salad', 'fries', 'shatta'];
  function bubbleHTML(c) {
    const o = c.order; let items = '';
    ORDER_KEYS.forEach(k => { if (o[k]) items += `<span class="it">${ico(k === 'falafel' ? 'falafel' : k)}${o[k] > 1 || k === 'falafel' || k === 'foul' ? '<b>' + ar(o[k]) + '</b>' : ''}</span>`; });
    if (o.drink) items += `<span class="it">${ico(o.drink)}</span>`;
    return `<div class="nm" ${c.name.length > 12 ? 'style="font-size:10.5px"' : ''}>${c.name}</div><div class="items">${items}</div><div class="pbar"><i></i></div>`;
  }

  // ---------- الزباين ----------
  function spawnCustomer() {
    const used = G.customers.map(c => c.slot); const free = [0, 1, 2].filter(s => !used.includes(s)); if (!free.length) return false;
    const slot = free[0]; const id = newCustomerIdentity(); const order = makeOrder();
    const pat = Math.max(18, 32 - player.day) * (1 + .1 * player.upg.fan);
    const c = { ...id, slot, order, patience: pat, max: pat, state: 'wait', mood: 'neutral', greet: pick(city.greet), want: pick(city.want) };
    const el = document.createElement('div'); el.className = 'cust enter'; el.style.setProperty('--x', SLOT_X[slot] + 'px');
    el.innerHTML = `<div class="bubble">${bubbleHTML(c)}</div><div class="say"></div><div class="charbox">${FK.art.charSVG(c.look, 'neutral')}</div>`;
    c.el = el; c.bar = $('.pbar i', el); c.pbar = $('.pbar', el); c.pbar.style.display = 'block'; c.say = $('.say', el);
    el.addEventListener('pointerdown', () => { select(c); sfx.pop(); });
    $('#customers').appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('enter')));
    G.customers.push(c); if (!G.sel) select(c);
    tone(660, .1, 'triangle', .08); return true;
  }
  function select(c) {
    G.sel = c; G.customers.forEach(x => x.el.classList.toggle('sel', x === c)); updateOrderLine();
  }
  function updateOrderLine() {
    const c = G.sel; $('#order-line').textContent = c ? (c.name + ': ' + c.greet + '، ' + c.want + ' ' + orderText(c.order)) : 'مستني زبون...';
  }
  function setMood(c, mood, text, cls) {
    c.mood = mood; $('.charbox', c.el).innerHTML = FK.art.charSVG(c.look, mood);
    if (text) { c.say.textContent = text; c.say.className = 'say show ' + (cls || ''); $('.bubble', c.el).style.visibility = 'hidden'; c.pbar.style.display = 'none'; }
  }
  function leave(c, delay) {
    c.state = 'gone'; G.customers = G.customers.filter(x => x !== c);
    setTimeout(() => { c.el.classList.add('leave'); setTimeout(() => c.el.remove(), 450); }, delay || 0);
    if (G.sel === c) { const n = G.customers.find(x => x.state === 'wait'); G.sel = null; if (n) select(n); else updateOrderLine(); }
  }
  function floatText(c, txt) {
    const f = document.createElement('div'); f.className = 'payfloat'; f.textContent = txt; c.el.appendChild(f); setTimeout(() => f.remove(), 1200);
  }

  // ---------- التحضير ----------
  function renderTray() {
    const t = G.tray; $('#plate-art').innerHTML = FK.art.sandwich(t);
    let chips = ''; ORDER_KEYS.forEach(k => { if (t[k]) chips += `<span>${ico(k)}${ar(t[k])}</span>`; });
    $('#plate-chips').innerHTML = chips;
    $('#drink-icon').innerHTML = t.drink ? ico(t.drink) : '';
  }
  function renderFryer() {
    const f = G.fryer; $('#fryer-count').textContent = ar(f.stock) + '/' + ar(f.cap);
    $('#fryer').classList.toggle('empty', f.stock === 0);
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
  }
  function addIngredient(k) {
    if (!G.running || G.paused) return; const t = G.tray;
    if (k === 'falafel') {
      if (G.fryer.stock <= 0) { toast(city.dish + ' لسه بتتحمر...', true); sfx.buzz(); shake($('#fryer')); return; }
      if (t.falafel >= 6) { sfx.buzz(); return; }
      G.fryer.stock--; renderFryer();
    } else if (t[k] >= 4) { sfx.buzz(); toast('كده كتير!', true); return; }
    t[k]++; sfx.pop(); renderTray();
  }
  function shake(el) { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); }
  function clearTray(refund) { G.tray = emptyTray(); renderTray(); }

  function deliver() {
    if (!G.running || G.paused) return; const c = G.sel;
    if (!c || c.state !== 'wait') { toast('مفيش زبون مستني', true); sfx.buzz(); return; }
    const t = G.tray, o = c.order;
    const empty = ORDER_KEYS.every(k => !t[k]);
    if (empty) { toast('الساندوتش فاضي!', true); sfx.buzz(); return; }
    const ok = ORDER_KEYS.every(k => t[k] === o[k]);
    if (ok) {
      let pay = priceOf(o); const fast = c.patience / c.max > .5; if (fast) pay += 2;
      if (o.drink && t.drink === o.drink) pay += DRINK_PRICE[o.drink] + 2;
      G.earned += pay; G.served++; c.state = 'done';
      setMood(c, 'happy', pick(city.happy), 'good'); floatText(c, '+' + ar(pay)); sfx.ding(); leave(c, 1100);
    } else {
      G.lost++; c.state = 'done';
      setMood(c, 'angry', pick(city.angry), 'bad'); sfx.buzz(); toast('الطلب غلط! ' + c.name + ' مشي', true); leave(c, 1100);
    }
    clearTray(); updateHud();
  }

  // ---------- أزرار التحضير + السحب ----------
  let drag = null;
  function bindPress(btn, key) {
    btn.addEventListener('pointerdown', e => {
      e.preventDefault(); ac(); btn.setPointerCapture(e.pointerId); btn.classList.add('press');
      const g = $('#ghost'); g.innerHTML = ico(key === 'falafel' ? 'falafel' : key); drag = { btn, key, moved: false, sx: e.clientX, sy: e.clientY };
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
      if (!d.moved || (el && (el.closest('#plate') || el.closest('#order-line') || el.closest('#station') && !el.closest('#fryer') && !el.closest('#drink-slot')))) addIngredient(d.key);
    };
    btn.addEventListener('pointerup', end); btn.addEventListener('pointercancel', end);
  }
  $$('.ing[data-k]').forEach(b => bindPress(b, b.dataset.k));
  bindPress($('#fryer'), 'falafel');
  $('#btn-trash').onclick = () => { if (!G.running || G.paused) return; if (ORDER_KEYS.some(k => G.tray[k]) || G.tray.drink) { clearTray(); sfx.hit(); } };
  $('#btn-deliver').addEventListener('pointerdown', e => { e.preventDefault(); ac(); deliver(); });
  $$('.drk[data-d]').forEach(b => b.addEventListener('pointerdown', e => {
    e.preventDefault(); if (!G.running || G.paused) return;
    if (G.tray.drink) { G.tray.drink = null; } G.tray.drink = b.dataset.d; sfx.pop(); renderTray();
  }));
  // الشاي: اضغط وسيب في المنطقة الخضرا
  const teaBtn = $('#btn-tea');
  function teaParams() { const l = player.upg.tea; return { rate: .55 + .2 * l, lo: .72 - .05 * l }; }
  teaBtn.addEventListener('pointerdown', e => {
    e.preventDefault(); ac(); if (!G.running || G.paused) return; teaBtn.setPointerCapture(e.pointerId); teaBtn.classList.add('press');
    G.tray.drink = null; renderTray(); G.tea.on = true; G.tea.fill = 0; $('#glass').classList.add('on'); const p = teaParams();
    $('#zone').style.bottom = (p.lo * 100) + '%'; $('#zone').style.top = '0'; $('#liquid').style.height = '0%';
  });
  function teaEnd(spilled) {
    if (!G.tea.on) return; G.tea.on = false; teaBtn.classList.remove('press'); $('#glass').classList.remove('on'); const p = teaParams();
    if (spilled) { toast('الشاي سال!', true); sfx.buzz(); }
    else if (G.tea.fill >= p.lo) { G.tray.drink = 'tea'; sfx.pop(); renderTray(); }
    else { toast('الشاي قليل، صبّ أكتر', true); sfx.buzz(); }
  }
  teaBtn.addEventListener('pointerup', () => teaEnd(false)); teaBtn.addEventListener('pointercancel', () => teaEnd(false));

  // ---------- الذباب ----------
  function spawnFly() {
    const el = document.createElement('div'); el.className = 'fly'; el.innerHTML = FK.art.fly;
    const f = { el, x: Math.random() < .5 ? -20 : 380, y: rnd(320, 480), tx: rnd(120, 240), ty: rnd(340, 440), age: 0, spoilT: 0, ang: 0 };
    el.addEventListener('pointerdown', e => { e.preventDefault(); ac(); killFly(f, e); });
    $('#flies').appendChild(el); G.flyList.push(f); toast('ذبابة! رشّها', true); sfx.alarm();
  }
  function killFly(f, e) {
    if (!G.flyList.includes(f)) return; G.flyList = G.flyList.filter(x => x !== f); G.flies++;
    const p = document.createElement('div'); p.className = 'puff'; p.style.left = f.x + 'px'; p.style.top = f.y + 'px'; $('#flies').appendChild(p); setTimeout(() => p.remove(), 500);
    f.el.remove(); sfx.spray();
  }
  function updateFlies(dt) {
    const spoilAfter = 8 + 2.5 * player.upg.spray;
    G.flyList.forEach(f => {
      f.age += dt; f.ang += dt * 3;
      const dx = f.tx - f.x, dy = f.ty - f.y, d = Math.hypot(dx, dy);
      if (d < 14) { f.tx = rnd(30, 330); f.ty = rnd(60, 520); }
      const sp = 150; f.x += dx / (d || 1) * sp * dt + Math.sin(f.ang * 4) * 40 * dt; f.y += dy / (d || 1) * sp * dt + Math.cos(f.ang * 5) * 40 * dt;
      f.el.style.transform = 'translate(' + f.x + 'px,' + f.y + 'px)';
      f.spoilT += dt;
      if (f.spoilT > spoilAfter) {
        f.spoilT = 0;
        if (ORDER_KEYS.some(k => G.tray[k]) || G.tray.drink) { clearTray(); toast('الذباب بوظ الأكل!', true); sfx.buzz(); }
        G.customers.forEach(c => { if (c.state === 'wait') c.patience -= 3; });
      }
    });
  }

  // ---------- الحرامي ----------
  function spawnThief() {
    const el = document.createElement('div'); el.className = 'thief'; el.innerHTML = FK.art.thief + '<div class="tag">حرامي! دوس عليه!</div><div class="tbar"><i></i></div>';
    const need = 3, dur = 4.5 + 1.6 * player.upg.box;
    const th = { el, x: 330, dur, need, hits: 0, bar: $('.tbar i', el), t: 0 };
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
    if (th.x <= 40) {
      const lost = Math.min(G.earned, 20 + 8 * player.day);
      G.earned -= lost; toast(lost ? 'الحرامي سرق ' + ar(lost) + ' جنيه!' : 'الحرامي لقى الدرج فاضي', true); sfx.buzz(); removeThief(); updateHud();
    }
  }

  // ---------- اليوم ----------
  function startDay() {
    Object.assign(G, { running: true, paused: false, closing: false, t: DAY_LEN, earned: 0, served: 0, lost: 0, flies: 0, thieves: 0, closeWait: 0, sel: null });
    G.customers.forEach(c => c.el.remove()); G.customers = []; G.flyList.forEach(f => f.el.remove()); G.flyList = []; removeThief();
    $('#customers').innerHTML = ''; $('#flies').innerHTML = '';
    G.tray = emptyTray(); G.tea = { on: false, fill: 0 };
    const u = player.upg; G.fryer = { stock: 3, cap: 4 + 2 * u.fryer, timer: 0 };
    G.nextCust = .8; G.nextFly = player.day >= 2 ? 22 : 9999; G.nextThief = player.day >= 2 ? 30 : 9999;
    if (player.day === 1) G.nextFly = 9999;
    show('game'); renderTray(); renderFryer(); updateHud(); updateOrderLine();
    $('#hud-day').textContent = 'اليوم ' + ar(player.day);
    last = performance.now(); requestAnimationFrame(loop);
    if (player.day === 1) setTimeout(() => toast('دوس على ' + city.dish + ' وبعدين "سلّم الطلب"'), 600);
  }
  function updateHud() {
    $('#hud-earned').textContent = ar(G.earned); $('#hud-goal').textContent = '/ ' + ar(goalFor(player.day));
    $('#time-text').textContent = G.closing ? 'إغلاق' : ar(Math.max(0, Math.ceil(G.t)));
    $('#time-fill').style.transform = 'scaleX(' + Math.max(0, G.t / DAY_LEN) + ')';
  }
  let last = 0, hudT = 0;
  function loop(now) {
    if (!G.running) return;
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    if (!G.paused) tick(dt);
    requestAnimationFrame(loop);
  }
  function tick(dt) {
    // وقت
    if (!G.closing) { G.t -= dt; if (G.t <= 0) { G.t = 0; G.closing = true; toast('المحل قفل، خلّص الزباين اللي مستنيين'); } }
    else { G.closeWait += dt; if ((!G.customers.length && !G.thief) || G.closeWait > 25) { endDay(); return; } }
    // قلاية
    const f = G.fryer; const refill = 2.4 - .3 * player.upg.fryer;
    if (f.stock < f.cap) { f.timer += dt; if (f.timer >= refill) { f.timer = 0; f.stock++; renderFryer(); } } else f.timer = 0;
    // شاي
    if (G.tea.on) { const p = teaParams(); G.tea.fill += p.rate * dt; $('#liquid').style.height = Math.min(100, G.tea.fill * 100) + '%'; if (G.tea.fill >= 1) { G.tea.fill = 1; teaEnd(true); } }
    // زباين
    if (!G.closing) { G.nextCust -= dt; if (G.nextCust <= 0) { if (spawnCustomer()) G.nextCust = Math.max(2.8, 5.2 - .35 * player.day) * (.7 + Math.random() * .6); else G.nextCust = 1; } }
    G.customers.slice().forEach(c => {
      if (c.state !== 'wait') return; c.patience -= dt;
      const r = Math.max(0, c.patience / c.max); c.bar.style.transform = 'scaleX(' + r + ')'; c.bar.style.background = r > .5 ? '#46c56a' : r > .25 ? '#f2b81f' : '#e0443a';
      if (r < .3 && c.mood === 'neutral') { c.mood = 'upset'; }
      if (c.patience <= 0) { c.state = 'done'; G.lost++; setMood(c, 'angry', pick(city.angry), 'bad'); sfx.buzz(); leave(c, 900); }
    });
    // ذباب وحرامي
    if (!G.closing) {
      G.nextFly -= dt; if (G.nextFly <= 0) { if (G.flyList.length < 2 + Math.floor(player.day / 3)) spawnFly(); G.nextFly = Math.max(11, 22 - 1.5 * player.day) * (.7 + Math.random() * .6); }
      G.nextThief -= dt; if (G.nextThief <= 0 && !G.thief) { spawnThief(); G.nextThief = Math.max(26, 48 - 3 * player.day) * (.7 + Math.random() * .6); }
    }
    updateFlies(dt); updateThief(dt);
    hudT += dt; if (hudT > .2) { hudT = 0; updateHud(); }
  }

  // ---------- نهاية اليوم + المتجر ----------
  function endDay() {
    G.running = false; teaEnd(false); G.flyList.forEach(f => f.el.remove()); G.flyList = []; removeThief();
    const goal = goalFor(player.day), ok = G.earned >= goal;
    player.cash += G.earned; player.best = Math.max(player.best || 0, G.earned);
    const finishedDay = player.day; if (ok) player.day++; persist();
    $('#day-title').textContent = ok ? 'خلص اليوم ' + ar(finishedDay) + ' بنجاح' : 'اليوم ' + ar(finishedDay) + ' مخلصش على قد الهدف';
    $('#day-earned').textContent = ar(G.earned); $('#day-goal').textContent = ar(goal);
    $('#day-bar').style.width = '0'; setTimeout(() => $('#day-bar').style.width = Math.min(100, G.earned / goal * 100) + '%', 50);
    const m = $('#day-msg'); m.className = 'msg ' + (ok ? 'ok' : 'no');
    m.textContent = ok ? (G.earned >= goal * 1.4 ? 'شغل عالي يا معلم! الزباين مبسوطة' : 'حققت الهدف، كمّل') : 'قصّرت ' + ar(goal - G.earned) + ' جنيه، جرّب اليوم تاني وطوّر المحل';
    $('#day-stats').innerHTML = `<div><b>${ar(G.served)}</b>زبون اتخدم</div><div><b>${ar(G.lost)}</b>طلب ضاع</div><div><b>${ar(G.flies)}</b>ذبابة</div><div><b>${ar(G.thieves)}</b>حرامي اتطرد</div>`;
    $('#btn-next').textContent = ok ? 'ابدأ اليوم ' + ar(player.day) : 'جرّب اليوم ' + ar(player.day) + ' تاني';
    renderUpgrades(); show('day');
  }
  function renderUpgrades() {
    $('#day-cash').textContent = ar(player.cash);
    $('#upgrades').innerHTML = UPG.map(u => {
      const l = player.upg[u.id], cost = u.base * (l + 1);
      const lv = Array.from({ length: MAXLV }, (_, i) => '<i class="' + (i < l ? 'on' : '') + '"></i>').join('');
      const btn = l >= MAXLV ? '<div class="max">أقصى مستوى</div>' : `<button data-u="${u.id}" ${player.cash < cost ? 'disabled' : ''}>${ar(cost)} جنيه</button>`;
      return `<div class="upg"><div class="info"><div class="t">${u.name}</div><div class="d">${u.desc}</div><div class="lv">${lv}</div></div>${btn}</div>`;
    }).join('');
    $$('#upgrades button').forEach(b => b.onclick = () => {
      const u = UPG.find(x => x.id === b.dataset.u), l = player.upg[u.id], cost = u.base * (l + 1);
      if (player.cash < cost || l >= MAXLV) return; player.cash -= cost; player.upg[u.id]++; persist(); sfx.ding(); renderUpgrades();
    });
  }
  $('#btn-next').onclick = () => { ac(); startDay(); };

  // ---------- إيقاف وأزرار ----------
  $('#btn-pause').onclick = () => { if (!G.running) return; G.paused = true; $('#screen-pause').classList.remove('hidden'); };
  $('#btn-resume').onclick = () => { G.paused = false; last = performance.now(); $('#screen-pause').classList.add('hidden'); };
  $('#btn-quit').onclick = () => { G.running = false; G.paused = false; $('#screen-pause').classList.add('hidden'); persist(); updateLoginNote(); show('login'); };
  $('#btn-sound').onclick = () => { soundOn = !soundOn; $('#btn-sound').innerHTML = ico(soundOn ? 'sound' : 'mute', 'ic'); };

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
