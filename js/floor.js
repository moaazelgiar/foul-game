// أرضية المحل بالعرض (v5): المكان اللي بتمشي فيه الشخصية (من فوق)
window.FK = window.FK || {};
FK.floor = (function () {
  'use strict';
  const W = 470, H = 360;
  const B = { x0: 26, y0: 56, x1: 444, y1: 314 };   // حدود المشي
  const TABLES = [{ x: 110, y: 120 }, { x: 360, y: 120 }, { x: 110, y: 240 }, { x: 360, y: 240 }];
  const TR = 22;
  const DOOR = { x: 34, y: 110 };
  const SPEED = 108;

  // أسماء المهن بالمصري (بتظهر تحت كل عامل)
  const ROLE_TAG = { fry: 'قلّاي', sand: 'ساندوتشات', drinks: 'مشاريب', clean: 'منضّف', guard: 'على الباب' };

  const S = {
    cv: null, ctx: null, dpr: 1,
    player: { x: 235, y: 306, dir: 'down', phase: 0, moving: false },
    look: null, sign: '', t: 0,
    custs: [], staff: [], target: null,
    joy: { on: false, dx: 0, dy: 0, id: null }, keys: {}
  };
  const seatOf = i => ({ x: TABLES[i].x, y: TABLES[i].y - TR - 6 });
  function bubbleAnchor(i) {
    const s = seatOf(i), left = TABLES[i].x < 235;
    return { left: left ? 2 : W - 104, width: 102, top: Math.max(64, s.y - 50) };
  }

  // ---------- تحميل ----------
  function init(cv) {
    S.cv = cv; S.ctx = cv.getContext('2d');
    S.dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * S.dpr; cv.height = H * S.dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    S.ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    bindInput(cv);
    return S;
  }

  function bindInput(cv) {
    const toLocal = e => {
      const r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
    };
    // v5: مفيش مشي — دوسة واحدة على الزبون بس
    cv.addEventListener('pointerdown', e => { e.preventDefault(); });
    cv.addEventListener('pointerup', e => {
      if (typeof S.onTap === 'function') { const p = toLocal(e); S.onTap(p.x, p.y); }
    });
  }

  function moveTo() { /* اتشالت: مفيش مشي في v5 */ }

  // ---------- تحديث ----------
  const OBST = [{ x: 396, y: 96, w: 34, h: 50 }, { x: 22, y: 150, w: 20, h: 30 }];
  function blocked(x, y) {
    for (let i = 0; i < TABLES.length; i++) {
      const t = TABLES[i];
      if (Math.hypot(x - t.x, y - t.y) < TR + 8) return true;
    }
    for (let i = 0; i < OBST.length; i++) {
      const o = OBST[i];
      if (x > o.x - 8 && x < o.x + o.w + 8 && y > o.y - 8 && y < o.y + o.h + 8) return true;
    }
    return false;
  }
  function update(dt) {
    S.t += dt;
    const p = S.player;
    p.moving = false; p.phase = 0; p.dir = 'down';   // صاحب المطعم واقف ورا الكاونتر

    // الزباين بيمشوا من الباب للترابيزة على مسار
    S.custs.forEach(c => {
      if (!c.fwalk) return;
      if (!c.path || !c.path.length) {
        const s = seatOf(c.table);
        c.fx = s.x; c.fy = s.y; c.fwalk = false; c.fdir = 'down';
        if (typeof c.onSeated === 'function') c.onSeated();
        return;
      }
      const t = c.path[0], dx = t.x - c.fx, dy = t.y - c.fy, d = Math.hypot(dx, dy);
      if (d < 3) { c.path.shift(); return; }
      const sp = 66 * dt;
      c.fx += dx / d * Math.min(sp, d); c.fy += dy / d * Math.min(sp, d);
      c.fphase = (c.fphase || 0) + dt * 1.3;
      c.fdir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    });
    // العمال: كل واحد بيشتغل في مكانه
    S.staff.forEach(w => {
      w.t = (w.t || 0) + dt;
      if (w.role === 'clean') {
        w.fx = w.hx + Math.sin(w.t * .7) * 66; w.fy = w.hy + Math.cos(w.t * .9) * 14;
        w.fdir = Math.cos(w.t * .7) > 0 ? 'right' : 'left'; w.fphase = (w.fphase || 0) + dt * 1.1;
      } else if (w.role === 'guard') {
        w.fx = w.hx + Math.sin(w.t * .55) * 30; w.fy = w.hy;
        w.fdir = Math.cos(w.t * .55) > 0 ? 'right' : 'left'; w.fphase = (w.fphase || 0) + dt * .9;
      } else {
        w.fdir = 'down'; w.fphase = null;   // واقف بيشتغل بإيديه (الحركة في drawWork)
      }
    });
  }

  // ---------- رسم ----------
  function draw() {
    const c = S.ctx; if (!c) return;
    c.clearRect(0, 0, W, H);
    room(c);
    TABLES.forEach((t, i) => table(c, t, i));
    const list = [];
    S.custs.forEach(x => list.push({ y: x.fy, f: () => FK.art.drawChar(c, x.fx, x.fy, 58, x.look, x.fdir || 'down', x.fwalk ? x.fphase : null, x.mood || 'neutral') }));
    S.staff.forEach(w => list.push({ y: w.fy, f: () => { FK.art.drawChar(c, w.fx, w.fy, 56, w.look, w.fdir || 'down', w.fphase, 'happy'); drawWork(c, w); tag(c, w); } }));
    list.push({ y: S.player.y, f: () => FK.art.drawChar(c, S.player.x, S.player.y + Math.sin(S.t * 1.6) * .6, 60, S.look, S.player.dir, null, 'happy') });
    list.sort((a, b) => a.y - b.y).forEach(o => o.f());
    if (S.target) {
      c.strokeStyle = 'rgba(255,210,74,.85)'; c.lineWidth = 2.4;
      c.beginPath(); c.ellipse(S.target.x, S.target.y, 9, 4, 0, 0, 7); c.stroke();
    }
  }

  // شغل العمال: حركة إيدين وأدوات
  function drawWork(c, w) {
    const t = w.t || 0, u = 56 / 54, x = w.fx, y = w.fy;
    c.save();
    if (w.role === 'fry') {
      // قلاية قدامه + زيت بيغلي + مقشة بتحرك
      c.fillStyle = '#4a5560'; c.beginPath(); c.ellipse(x, y + 2, 26, 9, 0, 0, 7); c.fill();
      c.fillStyle = '#e3a21a'; c.beginPath(); c.ellipse(x, y + 1, 22, 7, 0, 0, 7); c.fill();
      for (let i = 0; i < 5; i++) {
        const ph = (t * 1.7 + i * .7) % 1;
        c.fillStyle = 'rgba(255,255,220,' + (1 - ph) * .85 + ')';
        c.beginPath(); c.arc(x - 16 + i * 8 + Math.sin(t * 3 + i) * 2, y + 1 - ph * 14, 1.6 + ph * 1.4, 0, 7); c.fill();
      }
      // مقشة/سكيمر
      const sw = Math.sin(t * 3.4) * .5;
      c.strokeStyle = '#8a6a3a'; c.lineWidth = 2; c.beginPath();
      c.moveTo(x + 10, y - 22); c.lineTo(x + 10 + Math.cos(sw) * 16, y - 22 + Math.sin(sw) * 8); c.stroke();
      c.fillStyle = '#b8c4cc'; c.beginPath(); c.arc(x + 10 + Math.cos(sw) * 16, y - 22 + Math.sin(sw) * 8, 4.5, 0, 7); c.fill();
      // بخار
      for (let i = 0; i < 3; i++) {
        const ph = (t * .8 + i * .33) % 1;
        c.fillStyle = 'rgba(255,255,255,' + (1 - ph) * .5 + ')';
        c.beginPath(); c.arc(x - 8 + i * 8 + Math.sin(t * 2 + i) * 3, y - 16 - ph * 18, 3 + ph * 5, 0, 7); c.fill();
      }
    } else if (w.role === 'sand') {
      // لوح تقطيع وسكينة بتقطع + عيش جنبه
      c.fillStyle = '#d9a066'; c.fillRect(x - 22, y - 8, 44, 8);
      c.fillStyle = '#c08a55'; c.fillRect(x - 22, y - 2, 44, 3);
      const kn = Math.abs(Math.sin(t * 4));
      c.fillStyle = '#e8eef2'; c.save(); c.translate(x + 4, y - 20 - kn * 10); c.rotate(-.5 + kn * .5);
      c.fillRect(-2, 0, 4, 15); c.fillRect(-1, -8, 2, 9); c.restore();
      for (let i = 0; i < 4; i++) {
        c.fillStyle = '#f0e6cf'; c.beginPath(); c.ellipse(x - 16 + i * 5, y - 10 - (i % 2) * 2, 5, 3.4, 0, 0, 7); c.fill();
      }
      // فتافيت طايرة
      for (let i = 0; i < 3; i++) {
        const ph = (t * 1.2 + i * .4) % 1;
        c.fillStyle = 'rgba(120,200,110,' + (1 - ph) * .8 + ')';
        c.fillRect(x + 8 + ph * 10, y - 22 - ph * 6 + i * 2, 2, 2);
      }
    } else if (w.role === 'drinks') {
      // براد شاي بيميل ويصب في كوباية
      const tilt = .25 + Math.sin(t * 1.6) * .35;
      c.save(); c.translate(x + 12, y - 26); c.rotate(tilt);
      c.fillStyle = '#c9d3da'; c.beginPath(); c.ellipse(0, 0, 8, 7, 0, 0, 7); c.fill();
      c.fillStyle = '#9aa8b2'; c.fillRect(-3, -9, 6, 4);
      c.strokeStyle = '#8a9aa3'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(8, -2); c.lineTo(13, -6); c.stroke();
      c.restore();
      // كوباية على الكاونتر + شاي بينزل
      const gx = x - 12, gy = y - 4;
      c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(gx - 4, gy - 10, 8, 10);
      c.fillStyle = '#a04a14'; c.fillRect(gx - 3, gy - 3 - Math.min(6, (t % 2) * 3), 6, Math.min(6, (t % 2) * 3));
      c.strokeStyle = '#a04a14'; c.lineWidth = 1.6; c.beginPath();
      c.moveTo(x + 12, y - 24); c.lineTo(gx, gy - 10); c.stroke();
      // بخار الكوباية
      for (let i = 0; i < 2; i++) {
        const ph = (t * .9 + i * .5) % 1;
        c.fillStyle = 'rgba(255,255,255,' + (1 - ph) * .55 + ')';
        c.beginPath(); c.arc(gx + Math.sin(t * 2 + i) * 2, gy - 12 - ph * 12, 2 + ph * 3, 0, 7); c.fill();
      }
    } else if (w.role === 'clean') {
      // مقشة
      c.strokeStyle = '#8a6a3a'; c.lineWidth = 2; c.beginPath();
      c.moveTo(x + 8, y - 26); c.lineTo(x + 18, y + 1); c.stroke();
      c.fillStyle = '#d8b24a'; c.beginPath();
      c.moveTo(x + 14, y); c.lineTo(x + 24, y); c.lineTo(x + 21, y + 7); c.lineTo(x + 16, y + 7); c.fill();
      // تراب متطاير
      for (let i = 0; i < 3; i++) {
        const ph = (t * 1.4 + i * .33) % 1;
        c.fillStyle = 'rgba(150,120,80,' + (1 - ph) * .6 + ')';
        c.beginPath(); c.arc(x + 22 + ph * 12, y + 2 - ph * 8, 1.6, 0, 7); c.fill();
      }
    } else if (w.role === 'guard') {
      // بيمشي حارس + صفارة صغيرة
      c.fillStyle = '#d8d8d8'; c.beginPath(); c.arc(x - 7, y - 24, 2, 0, 7); c.fill();
    }
    c.restore();
  }
  function tag(c, w) {
    const label = ROLE_TAG[w.role]; if (!label) return;
    c.save();
    c.font = 'bold 8px "Segoe UI", Tahoma, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const wdt = c.measureText(label).width + 8;
    c.fillStyle = 'rgba(58,36,20,.78)';
    c.beginPath(); c.roundRect ? c.roundRect(w.fx - wdt / 2, w.fy - 62, wdt, 11, 5) : c.rect(w.fx - wdt / 2, w.fy - 62, wdt, 11); c.fill();
    c.fillStyle = '#ffe9b0'; c.fillText(label, w.fx, w.fy - 56.5);
    c.restore();
  }

  function room(c) {
    // حيطة فوق
    c.fillStyle = '#6b4630'; c.fillRect(0, 34, W, 18);
    c.fillStyle = '#8a5a3a'; c.fillRect(0, 38, W, 14);
    c.fillStyle = '#c8a06a'; c.fillRect(0, 38, W, 2.5);
    // أرضية
    c.fillStyle = '#efe2c0'; c.fillRect(0, 52, W, H - 52);
    c.strokeStyle = '#dfcda3'; c.lineWidth = 1;
    for (let x = 0; x <= W; x += 26) { c.beginPath(); c.moveTo(x, 52); c.lineTo(x, 318); c.stroke(); }
    for (let y = 52; y <= 318; y += 26) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.fillStyle = 'rgba(42,143,184,.07)';
    for (let x = 0; x < W; x += 52) for (let y = 52; y < 318; y += 52) c.fillRect(x, y, 26, 26);
    // لوحة اسم المحل
    c.fillStyle = 'rgba(60,40,20,.16)';
    c.fillRect(167, 84, 140, 24);
    c.fillStyle = '#8a5a34'; c.fillRect(165, 80, 140, 24);
    c.fillStyle = '#c99b6a'; c.fillRect(167, 82, 136, 20);
    c.strokeStyle = '#5e3416'; c.lineWidth = 2; c.strokeRect(165, 80, 140, 24);
    if (S.sign) {
      c.fillStyle = '#7a2418';
      c.font = 'bold ' + (S.sign.length > 16 ? 9 : S.sign.length > 11 ? 10.5 : 12) + 'px "Segoe UI", Tahoma, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      try { c.direction = 'rtl'; } catch (e) {}
      c.fillText(S.sign, 235, 92.5);
    }
    // حيطة شمال (باب)
    c.fillStyle = '#8a5a3a'; c.fillRect(0, 52, 22, 266);
    c.fillStyle = '#2a1a10'; c.fillRect(3, 88, 19, 46);
    c.fillStyle = '#c99b6a'; c.fillRect(22, 88, 3, 46);
    // حيطة يمين
    c.fillStyle = '#8a5a3a'; c.fillRect(448, 52, 22, 266);
    // كاونتر تحت
    c.fillStyle = '#c08a55'; c.fillRect(0, 318, W, 16);
    c.fillStyle = '#d9a066'; c.fillRect(0, 318, W, 4);
    c.fillStyle = '#8a5a34'; c.fillRect(0, 334, W, H - 334);
    c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 1.6;
    for (let x = 22; x < W; x += 44) { c.beginPath(); c.moveTo(x, 338); c.lineTo(x, H); c.stroke(); }
    // تلاجة ورف على الحيطة اليمين، ومنيو على الشمال
    c.fillStyle = '#dfe8ec'; c.fillRect(396, 96, 34, 50);
    c.fillStyle = '#b9c8d0'; c.fillRect(396, 96, 34, 9);
    c.strokeStyle = '#8a9aa3'; c.lineWidth = 1.4; c.strokeRect(396, 96, 34, 50);
    c.fillStyle = '#7a2418'; c.fillRect(24, 152, 16, 26);
    c.fillStyle = '#ffe9b0';
    for (let i = 0; i < 4; i++) c.fillRect(27, 156 + i * 5, 10, 1.6);
    plant(c, 430, 76);
    plant(c, 430, 180);
    // سجادة عند الباب
    c.fillStyle = '#b8503c'; c.fillRect(24, 92, 22, 38);
    c.fillStyle = '#d9705a'; c.fillRect(26, 94, 18, 34);
  }
  function plant(c, x, y) {
    c.fillStyle = '#a9713f'; c.fillRect(x - 7, y, 14, 12);
    c.fillStyle = '#3f7d3a';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * .5;
      c.beginPath(); c.ellipse(x + Math.cos(a) * 8, y - 4 + Math.sin(a) * 8, 5, 9, a + Math.PI / 2, 0, 7); c.fill();
    }
  }
  function table(c, t, i) {
    c.fillStyle = 'rgba(60,40,20,.13)';
    c.beginPath(); c.ellipse(t.x, t.y + 6, TR + 3, TR - 6, 0, 0, 7); c.fill();
    c.fillStyle = '#8a5a34';
    c.beginPath(); c.ellipse(t.x - TR - 9, t.y, 8, 5, 0, 0, 7); c.fill();
    c.beginPath(); c.ellipse(t.x + TR + 9, t.y, 8, 5, 0, 0, 7); c.fill();
    c.fillStyle = '#b07b4a'; c.beginPath(); c.arc(t.x, t.y, TR, 0, 7); c.fill();
    c.fillStyle = '#d9a066'; c.beginPath(); c.arc(t.x, t.y, TR - 3, 0, 7); c.fill();
    c.strokeStyle = 'rgba(90,60,30,.35)'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(t.x, t.y, TR - 1.5, 0, 7); c.stroke();
    c.fillStyle = '#f7f3e7'; c.beginPath(); c.arc(t.x, t.y + 2, 5.5, 0, 7); c.fill();
  }

  // ---------- مساعدة ----------
  function distToPlayer(x, y) { return Math.hypot(S.player.x - x, S.player.y - y); }
  function addCust(c, table) {
    c.table = table;
    const s = seatOf(table);
    c.fx = DOOR.x; c.fy = DOOR.y; c.fwalk = true; c.fdir = 'right'; c.fphase = 0;
    c.path = [{ x: 62, y: DOOR.y }, { x: s.x, y: DOOR.y }, { x: s.x, y: s.y }];
    S.custs.push(c);
  }
  function dropCust(c) { S.custs = S.custs.filter(x => x !== c); }
  function reset(look) {
    S.custs = []; S.staff = []; S.target = null; S.joy.on = false; S.joy.dx = S.joy.dy = 0;
    S.look = look; S.player.x = 235; S.player.y = 306; S.player.dir = 'down'; S.player.phase = 0; S.player.moving = false;
  }
  function setStaff(list) {
    S.staff = list.map((w, i) => {
      const posts = { fry: { x: 74, y: 300 }, sand: { x: 424, y: 300 }, drinks: { x: 336, y: 302 }, clean: { x: 250, y: 292 }, guard: { x: 172, y: 304 } };
      const p = posts[w.role] || { x: 90 + i * 40, y: 300 };
      return { look: w.look, role: w.role, fx: p.x, fy: p.y, hx: p.x, hy: p.y, fdir: 'down', fphase: i, t: i };
    });
  }

  return { init, update, draw, addCust, dropCust, reset, setStaff, seatOf, bubbleAnchor, TABLES, TR, distToPlayer, moveTo, state: S, BOUNDS: B, DOOR, W, H,
    set onTap(f) { S.onTap = f; }, get onTap() { return S.onTap; },
    setSign(t) { S.sign = t; }, setLook(l) { S.look = l; }, player: S.player };
})();
