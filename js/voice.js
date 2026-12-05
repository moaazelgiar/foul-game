// الأصوات في اللعبة (v5): دوشة المحل + كلام الزباين + أوامر بالصوت
// ملاحظة مهمة: كل الأصوات هنا مولّدة داخل المتصفح (WebAudio) أو عن طريق صوت النظام (speechSynthesis).
// مفيش أي تسجيل بشري حقيقي جوه اللعبة.
window.FK = window.FK || {};
FK.voice = (function () {
  'use strict';
  const OFFLINE = !!window.FK_OFFLINE;         // النسخة اللي من غير نت
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let ctx = null, master = null, amb = null, running = false, muted = false;
  let ttsVoice = null, ttsReady = false, lastSay = 0, sayQueue = 0;

  // ---------- سياق الصوت ----------
  function ac() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; }
      if (ctx) { master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination); }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function noiseBuf(sec) {
    const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.5; }
    return b;
  }
  // دوشة المحل: هسهسة كلام بعيد + أزيز القلاية + خبط كوبايات
  function startAmb() {
    if (running || muted || OFFLINE_MUTED()) return;
    const c = ac(); if (!c) return;
    running = true;
    const nb = noiseBuf(3);
    amb = { nodes: [], timers: [] };
    // 1) دوشة ناس (كلام بعيد)
    const s1 = c.createBufferSource(); s1.buffer = nb; s1.loop = true;
    const bp1 = c.createBiquadFilter(); bp1.type = 'bandpass'; bp1.frequency.value = 520; bp1.Q.value = .8;
    const g1 = c.createGain(); g1.gain.value = .05;
    const lfo = c.createOscillator(), lg = c.createGain();
    lfo.frequency.value = .18; lg.gain.value = .022; lfo.connect(lg); lg.connect(g1.gain); lfo.start();
    s1.connect(bp1); bp1.connect(g1); g1.connect(master); s1.start();
    // 2) أزيز القلاية
    const s2 = c.createBufferSource(); s2.buffer = nb; s2.loop = true;
    const bp2 = c.createBiquadFilter(); bp2.type = 'bandpass'; bp2.frequency.value = 3200; bp2.Q.value = .6;
    const g2 = c.createGain(); g2.gain.value = .022;
    s2.connect(bp2); bp2.connect(g2); g2.connect(master); s2.start();
    amb.nodes.push(s1, s2, lfo);
    // 3) خبط أطباق وكوبايات على فترات
    const clink = () => {
      if (!running) return;
      const t = c.currentTime, o = c.createOscillator(), gg = c.createGain();
      o.type = 'triangle'; o.frequency.value = 1500 + Math.random() * 1600;
      gg.gain.setValueAtTime(.0001, t);
      gg.gain.exponentialRampToValueAtTime(.05 + Math.random() * .04, t + .005);
      gg.gain.exponentialRampToValueAtTime(.0001, t + .18);
      o.connect(gg); gg.connect(master); o.start(t); o.stop(t + .2);
      amb.timers.push(setTimeout(clink, 1400 + Math.random() * 3200));
    };
    amb.timers.push(setTimeout(clink, 900));
    // 4) صوت كلام مبهم بعيد (مش كلام حقيقي)
    const babble = () => {
      if (!running) return;
      const t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), gg = c.createGain(), trem = c.createOscillator(), tg = c.createGain();
      o.type = 'sawtooth'; o.frequency.value = 110 + Math.random() * 60;
      f.type = 'bandpass'; f.frequency.value = 600 + Math.random() * 500; f.Q.value = 4;
      trem.frequency.value = 4 + Math.random() * 3; tg.gain.value = .012;
      gg.gain.setValueAtTime(.0001, t);
      gg.gain.exponentialRampToValueAtTime(.03, t + .15);
      gg.gain.exponentialRampToValueAtTime(.0001, t + .9 + Math.random() * .6);
      o.connect(f); f.connect(gg); trem.connect(tg); tg.connect(gg.gain);
      gg.connect(master); o.start(t); o.stop(t + 1.6); trem.start(t); trem.stop(t + 1.6);
      amb.timers.push(setTimeout(babble, 2500 + Math.random() * 4500));
    };
    amb.timers.push(setTimeout(babble, 2200));
  }
  function OFFLINE_MUTED() { return false; }
  function stopAmb() {
    if (amb) { amb.timers.forEach(t => clearTimeout(t)); amb.nodes.forEach(n => { try { n.stop(); } catch (e) {} }); amb = null; }
    running = false;
  }

  // ---------- مؤثرات قصيرة ----------
  function sfx(kind) {
    const c = ac(); if (!c || muted) return;
    const t = c.currentTime;
    if (kind === 'click') { beep(880, .05, 'square', .04); }
    else if (kind === 'ok') { beep(720, .08, 'sine', .07); setTimeout(() => beep(1080, .1, 'sine', .06), 80); }
    else if (kind === 'no') { beep(220, .16, 'sawtooth', .06); }
    else if (kind === 'clink') { beep(1800, .08, 'triangle', .05); }
  }
  function beep(f, d, type, v) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, c.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + d);
    o.connect(g); g.connect(master); o.start(); o.stop(c.currentTime + d + .02);
  }

  // ---------- كلام الزباين (صوت النظام) ----------
  function loadVoices() {
    if (!window.speechSynthesis) return;
    const vs = speechSynthesis.getVoices() || [];
    if (!vs.length) return;
    const ar = vs.filter(v => /^ar/i.test(v.lang));
    // نفضّل ar-EG (مصري) ثم أي عربي
    ttsVoice = ar.find(v => /ar[-_]EG/i.test(v.lang)) || ar[0] || null;
    ttsReady = !!ttsVoice;
  }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
    setTimeout(loadVoices, 600); setTimeout(loadVoices, 1800);
  }
  function ttsInfo() {
    loadVoices();
    return { has: !!window.speechSynthesis, arabic: ttsReady, voice: ttsVoice ? (ttsVoice.name + ' (' + ttsVoice.lang + ')') : '', count: window.speechSynthesis ? (speechSynthesis.getVoices() || []).length : 0 };
  }
  function say(text, opt) {
    opt = opt || {};
    if (muted || !text) return false;
    if (!window.speechSynthesis) return false;
    loadVoices();
    if (!ttsVoice) return false;                       // مفيش صوت عربي على الجهاز
    const now = Date.now();
    if (now - lastSay < (opt.gap || 900)) return false; // مانخليش الكلام يركب على بعضه
    lastSay = now;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = ttsVoice; u.lang = ttsVoice.lang;
      u.rate = opt.rate || 1.02; u.pitch = opt.pitch || 1; u.volume = opt.volume == null ? .95 : opt.volume;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function shutUp() { try { speechSynthesis.cancel(); } catch (e) {} }

  // ---------- سماع الأوامر ----------
  let rec = null, listening = false;
  function asrState() {
    if (OFFLINE) return 'offline-build';
    if (!SR) return 'unsupported';
    if (location.protocol === 'file:') return 'file';
    if (!window.isSecureContext) return 'insecure';
    if (navigator.onLine === false) return 'offline';
    return 'ok';
  }
  function listen(onText, onEnd) {
    if (asrState() !== 'ok') { if (onEnd) onEnd(asrState()); return false; }
    if (listening) { stopListen(); return false; }
    try {
      rec = new SR();
      rec.lang = 'ar-EG'; rec.interimResults = false; rec.maxAlternatives = 3; rec.continuous = false;
      rec.onresult = ev => {
        const alts = [];
        for (let i = 0; i < ev.results[0].length; i++) alts.push(ev.results[0][i].transcript);
        if (onText) onText(alts[0] || '', alts);
      };
      rec.onerror = e => { listening = false; if (onEnd) onEnd(e.error || 'error'); };
      rec.onend = () => { listening = false; if (onEnd) onEnd(null); };
      rec.start(); listening = true; return true;
    } catch (e) { listening = false; if (onEnd) onEnd('start-failed'); return false; }
  }
  function stopListen() { try { if (rec) rec.stop(); } catch (e) {} listening = false; }

  // ---------- فهم الأمر ----------
  function norm(s) {
    return (s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[^\u0621-\u064A0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const WORDS = [
    [/طعمي|فلافل|فلافل/, 'falafel'],
    [/فول|مدمس/, 'foul'],
    [/طحين/, 'tahini'],
    [/سلط/, 'salad'],
    [/بطاط|شيبسي/, 'fries'],
    [/شطه|حراق/, 'shatta'],
    [/باذنج|بتنجان/, 'eggplant'],
    [/بيض/, 'egg'],
    [/مخلل|طرشي/, 'pickles'],
    [/شاي/, 'tea'],
    [/كولا|بيبسي|ازازه/, 'cola'],
    [/عصير| juice/, 'juice'],
    [/ارمي|امسح|الغي|بلاش/, 'trash'],
    [/سلم|تسليم|قدم|هات الطلب|وصل/, 'deliver'],
    [/عيش|خبز|رغيف/, 'bread'],
    [/التالي|بعده|زبون تاني/, 'next'],
    [/اقرا|قول الطلب|الطلب ايه/, 'read'],
    [/اسكت|صمت|هدوء|بصوت واطي/, 'mute'],
    [/صوت|كلام|اتكلم/, 'unmute']
  ];
  function parse(text) {
    const n = norm(text);
    for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0].test(n)) return WORDS[i][1];
    return null;
  }
  function parseAll(text) {
    const n = norm(text), out = [];
    WORDS.forEach(w => { const m = n.match(w[0]); if (m && out.map(o => o.a).indexOf(w[1]) < 0) out.push({ a: w[1], i: m.index }); });
    out.sort((x, y) => x.i - y.i);
    const list = out.map(o => o.a);
    const di = list.indexOf('deliver'); if (di >= 0) { list.splice(di, 1); list.push('deliver'); }
    return list;
  }

  return {
    ac, startAmb, stopAmb, sfx, say, shutUp, ttsInfo, asrState, listen, stopListen, parse, parseAll, norm,
    get listening() { return listening; },
    get muted() { return muted; },
    setMuted(b) { muted = !!b; if (muted) { stopAmb(); shutUp(); } else startAmb(); },
    get ambienceOn() { return running; }
  };
})();
