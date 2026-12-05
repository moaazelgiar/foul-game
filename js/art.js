// رسومات الـ SVG المرسومة باليد (كلها كود، من غير صور خارجية)
FK.art = (function () {
  const OUT = '#4a2e1a';

  // أيقونات صغيرة 32x32
  const symbols = `
<symbol id="i-falafel" viewBox="0 0 32 32">
  <circle cx="16" cy="17" r="12.5" fill="#6b3d1c"/>
  <circle cx="16" cy="16" r="11.5" fill="#a5642a"/>
  <circle cx="14" cy="13" r="8" fill="#c58443" opacity=".75"/>
  <circle cx="11" cy="14" r="1.3" fill="#5e8a2f"/><circle cx="18" cy="11" r="1.2" fill="#5e8a2f"/>
  <circle cx="20" cy="19" r="1.3" fill="#5e8a2f"/><circle cx="13" cy="21" r="1.1" fill="#f0d9a0"/>
  <circle cx="22" cy="14" r="1" fill="#f0d9a0"/><circle cx="16" cy="16" r="1" fill="#f0d9a0"/>
</symbol>
<symbol id="i-foul" viewBox="0 0 32 32">
  <path d="M3 14h26c0 8-4 14-13 14S3 22 3 14z" fill="#2f7fa8" stroke="${OUT}" stroke-width="1.6"/>
  <ellipse cx="16" cy="14" rx="13" ry="4.5" fill="#7a3f1d" stroke="${OUT}" stroke-width="1.4"/>
  <ellipse cx="12" cy="13" rx="2.4" ry="1.4" fill="#9a5a2c"/><ellipse cx="19" cy="14.5" rx="2.4" ry="1.4" fill="#9a5a2c"/>
  <ellipse cx="16" cy="12.5" rx="2" ry="1.2" fill="#e3b04b" opacity=".85"/>
  <path d="M8 7q1-3 0-5M16 7q1-3 0-5M24 7q1-3 0-5" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6" stroke-linecap="round"/>
</symbol>
<symbol id="i-tahini" viewBox="0 0 32 32">
  <path d="M5 16h22l-3 12H8z" fill="#e9c9a0" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="16" cy="16" rx="11" ry="3.5" fill="#fff3d6" stroke="${OUT}" stroke-width="1.4"/>
  <path d="M7 15q4-3 9 0t9 0" stroke="#d9b27a" stroke-width="1.6" fill="none"/>
  <path d="M13 9q3-6 6 0" stroke="#fff3d6" stroke-width="3" fill="none" stroke-linecap="round"/>
</symbol>
<symbol id="i-salad" viewBox="0 0 32 32">
  <path d="M3 18q2-12 13-12t13 12q-2 8-13 8T3 18z" fill="#5ea83a" stroke="${OUT}" stroke-width="1.5"/>
  <path d="M8 18q3-6 8-6" stroke="#8fd05a" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="20" cy="19" r="6" fill="#e04a35" stroke="${OUT}" stroke-width="1.4"/>
  <path d="M20 14v10M15 19h10" stroke="#f7a191" stroke-width="1.2"/>
  <circle cx="11" cy="21" r="3" fill="#f2e9a6" stroke="${OUT}" stroke-width="1"/>
</symbol>
<symbol id="i-fries" viewBox="0 0 32 32">
  <path d="M9 8l2-4M13 8l1-5M17 8l0-5M21 8l2-4" stroke="#f0b72e" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M7 11h18l-2 17H9z" fill="#d93a2b" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M9 18q7 4 14 0" stroke="#fff" stroke-width="2.2" fill="none" opacity=".85"/>
</symbol>
<symbol id="i-shatta" viewBox="0 0 32 32">
  <path d="M8 10q10-4 18 6q3 6-3 10-10 3-15-8-3-5 0-8z" fill="#d3201a" stroke="${OUT}" stroke-width="1.6"/>
  <path d="M10 12q8-3 13 4" stroke="#ff8d7d" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M8 10q-1-4 3-6" stroke="#3d8b2e" stroke-width="3" fill="none" stroke-linecap="round"/>
</symbol>
<symbol id="i-tea" viewBox="0 0 32 32">
  <ellipse cx="16" cy="27" rx="12" ry="3" fill="#e8d6a8" stroke="${OUT}" stroke-width="1.3"/>
  <path d="M8 8h16l-2 18H10z" fill="#d8eef7" opacity=".9" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M9 12h14l-1.4 14H10.4z" fill="#a04a14"/>
  <path d="M12 4q1-3 0-4M17 4q1-3 0-4" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7" stroke-linecap="round"/>
</symbol>
<symbol id="i-cola" viewBox="0 0 32 32">
  <rect x="9" y="6" width="14" height="22" rx="4" fill="#3b1d12" stroke="${OUT}" stroke-width="1.5"/>
  <rect x="9" y="13" width="14" height="8" fill="#d6261c"/>
  <path d="M11 17q3-3 5 0t5 0" stroke="#fff" stroke-width="1.6" fill="none"/>
  <rect x="11" y="2" width="10" height="5" rx="1.5" fill="#b0b8c0" stroke="${OUT}" stroke-width="1.2"/>
</symbol>
<symbol id="i-juice" viewBox="0 0 32 32">
  <path d="M7 8h18l-2.5 20h-13z" fill="#ffb21f" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M8 9h16l-.5 4H8.4z" fill="#ffe08a"/>
  <path d="M21 8l4-6" stroke="#2fa39a" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="24" cy="10" r="4.5" fill="#ff8c1a" stroke="${OUT}" stroke-width="1.3"/>
  <path d="M24 5.6v8.8M19.6 10h8.8" stroke="#ffd08a" stroke-width="1"/>
</symbol>
<symbol id="i-coin" viewBox="0 0 32 32">
  <circle cx="16" cy="16" r="13" fill="#f2b81f" stroke="#8a5a00" stroke-width="2"/>
  <circle cx="16" cy="16" r="9" fill="none" stroke="#c98a05" stroke-width="1.5"/>
  <path d="M12 18q4 4 8-1M13 13h6" stroke="#8a5a00" stroke-width="2" fill="none" stroke-linecap="round"/>
</symbol>
<symbol id="i-quran" viewBox="0 0 32 32">
  <path d="M5 5h10q1 2 1 4v19q0-2-2-2H5z" fill="#1d7a4f" stroke="#0e3d29" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M27 5H17q-1 2-1 4v19q0-2 2-2h9z" fill="#26a066" stroke="#0e3d29" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M8 10h5M8 14h5M19 10h5M19 14h5" stroke="#f3e3a3" stroke-width="1.4" stroke-linecap="round"/>
</symbol>
<symbol id="i-spray" viewBox="0 0 32 32">
  <rect x="9" y="12" width="12" height="17" rx="3" fill="#2d9d5c" stroke="${OUT}" stroke-width="1.5"/>
  <rect x="11" y="8" width="8" height="5" fill="#d93a2b" stroke="${OUT}" stroke-width="1.2"/>
  <path d="M19 9h6" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/>
</symbol>
<symbol id="i-trash" viewBox="0 0 32 32">
  <path d="M8 10h16l-1.5 18h-13z" fill="#9aa5ad" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/>
  <rect x="6" y="6" width="20" height="4" rx="1.5" fill="#6f7b84" stroke="${OUT}" stroke-width="1.3"/>
  <path d="M13 14v10M19 14v10" stroke="#fff" stroke-width="1.5" opacity=".7"/>
</symbol>
<symbol id="i-pause" viewBox="0 0 32 32">
  <rect x="8" y="6" width="5.5" height="20" rx="1.5" fill="#fff"/><rect x="18.5" y="6" width="5.5" height="20" rx="1.5" fill="#fff"/>
</symbol>
<symbol id="i-sound" viewBox="0 0 32 32">
  <path d="M5 12h5l7-6v20l-7-6H5z" fill="#fff"/><path d="M21 11q4 5 0 10M24 8q7 8 0 16" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
</symbol>
<symbol id="i-mute" viewBox="0 0 32 32">
  <path d="M5 12h5l7-6v20l-7-6H5z" fill="#fff" opacity=".6"/><path d="M21 12l8 8M29 12l-8 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
</symbol>
<symbol id="i-eggplant" viewBox="0 0 32 32">
  <path d="M6 24q-2-8 6-12t12-6q4 4 0 10t-12 10q-6 2-6-2z" fill="#5b2a6e" stroke="#2a1033" stroke-width="1.6"/>
  <path d="M10 14q4-3 9-5" stroke="#9a5fb3" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M22 6q4-2 6 0-1 4-4 3z" fill="#3d8b2e" stroke="#1f5a18" stroke-width="1.3"/>
</symbol>
<symbol id="i-egg" viewBox="0 0 32 32">
  <ellipse cx="16" cy="17" rx="10" ry="12" fill="#fffaf0" stroke="#4a2e1a" stroke-width="1.6"/>
  <ellipse cx="16" cy="18" rx="5" ry="5.5" fill="#f6b823" stroke="#c98a05" stroke-width="1"/>
</symbol>
<symbol id="i-pickles" viewBox="0 0 32 32">
  <rect x="6" y="8" width="20" height="21" rx="4" fill="#bfe3ea" opacity=".7" stroke="#4a2e1a" stroke-width="1.6"/>
  <rect x="8" y="4" width="16" height="5" rx="1.5" fill="#d9392b" stroke="#4a2e1a" stroke-width="1.3"/>
  <ellipse cx="12" cy="18" rx="3.5" ry="5" fill="#e0508a"/><ellipse cx="20" cy="20" rx="3.5" ry="5" fill="#b4d34a"/><ellipse cx="16" cy="24" rx="3" ry="3" fill="#e0508a"/>
</symbol>
<symbol id="i-shield" viewBox="0 0 32 32">
  <path d="M16 3l11 4v9q0 9-11 13Q5 25 5 16V7z" fill="#3b7dd8" stroke="#1c3f73" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M16 8v15M10 14h12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
</symbol>
<symbol id="i-sandw" viewBox="0 0 32 32">
  <path d="M3 19q2-12 13-12t13 12z" fill="#d89a52" stroke="#6b3d1c" stroke-width="1.6"/>
  <path d="M5 19h22q-2 8-11 8T5 19z" fill="#e2a85f" stroke="#6b3d1c" stroke-width="1.6"/>
  <circle cx="12" cy="15" r="3.2" fill="#a5642a"/><circle cx="19" cy="14" r="3.2" fill="#a5642a"/>
</symbol>
<symbol id="i-people" viewBox="0 0 32 32">
  <circle cx="11" cy="11" r="5" fill="#fff"/><path d="M2 27q0-10 9-10t9 10z" fill="#fff"/><circle cx="23" cy="12" r="4" fill="#fff" opacity=".8"/><path d="M16 27q0-8 7-8t7 8z" fill="#fff" opacity=".8"/>
</symbol>
`;

  // ---- الشخصيات ----
  // ألوان بشرة مصرية أوسع مدى، وهدوم أقل تشبعاً، وخطوط أرفع
  const SKINS = ['#f2d5b3', '#e7c39c', '#d6ab7b', '#c0905f', '#a2734a', '#82542f', '#633d22'];
  const SHIRTS = ['#3b6fb0', '#b8443c', '#2f8a63', '#d79a20', '#6f5aa8', '#c2567f', '#158b93', '#7d6350', '#d96f2c', '#4d5c69', '#e8e2d2'];
  const HAIRS = ['#171310', '#241a13', '#33241a', '#4a3526', '#8a8a8a'];
  let _uid = 0;
  const uid = p => p + (++_uid);

  function hex2rgb(h) { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function shade(hex, amt) {
    const c = hex2rgb(hex).map(v => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) * amt : v * amt)))));
    return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  }
  const isFem = l => ['hijab', 'hijabg', 'oldf', 'girl'].includes(l.type);

  function eyesSVG(c, mood) {
    const hh = c.hair, sk = c.skin, dark = shade(sk, -.3);
    const brow = mood === 'angry'
      ? `<path d="M33 38q7 2 12 5M67 38q-7 2-12 5" stroke="${hh}" stroke-width="3.1" stroke-linecap="round" fill="none"/>`
      : `<path d="M33.5 38.5q6-3 12.5-1M66.5 38.5q-6-3-12.5-1" stroke="${hh}" stroke-width="2.9" stroke-linecap="round" fill="none"/>`;
    const eye = (cx, flip) => `
      <path d="M${cx - 5} 48.5q5-4.6 10 0q-5 4.2-10 0z" fill="#fbf6ef" stroke="${dark}" stroke-width=".9"/>
      <circle cx="${cx + (flip ? -.4 : .4)}" cy="48.3" r="2.5" fill="#2b1a10"/>
      <circle cx="${cx + (flip ? .3 : 1.1)}" cy="47.4" r=".75" fill="#fff" opacity=".85"/>
      <path d="M${cx - 5.4} 48.2q5.4-5 10.8 0" stroke="${dark}" stroke-width="1" fill="none" opacity=".55"/>`;
    return eye(41) + eye(59, true) + brow +
      `<path d="M50 46.5v7.5q-2.2 1.8-4.4.6" stroke="${dark}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".75"/>
       <circle cx="46.4" cy="54.4" r=".9" fill="${dark}" opacity=".55"/><circle cx="53.6" cy="54.4" r=".9" fill="${dark}" opacity=".55"/>
       <ellipse cx="34" cy="54" rx="4.6" ry="3.2" fill="#c9563c" opacity=".12"/><ellipse cx="66" cy="54" rx="4.6" ry="3.2" fill="#c9563c" opacity=".12"/>`;
  }
  function mouthSVG(mood) {
    if (mood === 'happy') return `<path d="M42.5 60.5q7.5 8 15 0q-7.5 3.6-15 0z" fill="#8e3a34" stroke="#5c211d" stroke-width="1.1" stroke-linejoin="round"/><path d="M44.6 61.4q5.4 1.8 10.8 0" stroke="#fff" stroke-width="1.6" opacity=".9" fill="none"/>`;
    if (mood === 'angry') return `<path d="M43 62.6q7-4.6 14 0" stroke="#7a2a24" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M43 63.4q7 2.2 14 0" stroke="#a4574c" stroke-width="1.2" fill="none" opacity=".7"/>`;
    return `<path d="M43.5 61.6q6.5 1.4 13 0" stroke="#8e3a34" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M45 63.4q5 1.6 10 0" stroke="#b46a5c" stroke-width="1.1" fill="none" opacity=".6"/>`;
  }

  function hairSVG(c) {
    const hh = c.hair, ac = c.accent;
    switch (c.type) {
      case 'short':
        return `<path d="M30.5 44q-1.5-23 19.5-23t19.5 23q-2-10-7-13.5-5.5 3.4-12.5 3.4t-12.5-3.4q-5 3.5-7 13.5z" fill="${hh}" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M31 44q-.6 6 .4 9l3-.6q-1-4-.6-8zM69 44q.6 6-.4 9l-3-.6q1-4 .6-8z" fill="${hh}"/>`;
      case 'cap':
        return `<path d="M29 42q0-21 21-21t21 21z" fill="${ac}" stroke="${OUT}" stroke-width="1.9" stroke-linejoin="round"/>
          <path d="M28 42h44q10 0 12 4.5H28z" fill="${shade(ac, -.12)}" stroke="${OUT}" stroke-width="1.7" stroke-linejoin="round"/>
          <circle cx="50" cy="21" r="2.6" fill="${shade(ac, -.3)}"/>`;
      case 'old':
        return `<path d="M31 41q-.5-19 19-19t19 19q-4-8-19-8t-19 8z" fill="#f4f1e6" stroke="${OUT}" stroke-width="1.6"/>
          <path d="M30 41q0-21 20-21t20 21q-3-13-20-13T30 41z" fill="#fbf8ef" stroke="${OUT}" stroke-width="1.8"/>
          <path d="M36 30q14-6 28 0" stroke="#d8cfb4" stroke-width="1.2" fill="none"/>`;
      case 'worker':
        return `<path d="M28 40q0-19 22-19t22 19z" fill="#f6c21a" stroke="${OUT}" stroke-width="1.9" stroke-linejoin="round"/>
          <rect x="25" y="38" width="50" height="5.5" rx="2.6" fill="#e8b411" stroke="${OUT}" stroke-width="1.6"/>
          <path d="M46 21h8v17h-8z" fill="#ffd94a" opacity=".75"/>`;
      case 'glasses':
        return `<path d="M30.5 44q-1.5-23 19.5-23t19.5 23q-2-10-7-13.5-5.5 3.4-12.5 3.4t-12.5-3.4q-5 3.5-7 13.5z" fill="${hh}" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>`;
      case 'girl':
        return `<path d="M30 45q-1.5-24 20-24t20 24q-2-11-7-14-5.5 3.6-13 3.6T37 31q-5 3-7 14z" fill="${hh}" stroke="${OUT}" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M31 44q-.6 6 .4 9l3-.6q-1-4-.6-8zM69 44q.6 6-.4 9l-3-.6q1-4 .6-8z" fill="${hh}"/>`;
      default: return '';
    }
  }
  function hijabSVG(c) {
    const ac = c.accent, d = shade(ac, -.2), l = shade(ac, .16);
    return `
      <path d="M18 132q-3-54 6-78 5-31 26-31t26 31q9 24 6 78z" fill="${ac}" stroke="${OUT}" stroke-width="1.8"/>
      <path d="M26 132q-2-40 2-62l6 2q-3 24-1 60z" fill="${d}" opacity=".55"/>
      <path d="M74 132q2-40-2-62l-6 2q3 24 1 60z" fill="${d}" opacity=".35"/>`;
  }
  function hijabFrontSVG(c) {
    const ac = c.accent, d = shade(ac, -.26), l = shade(ac, .16);
    return `<path fill-rule="evenodd" fill="${ac}" stroke="${OUT}" stroke-width="1.8" d="M50 18c-14.5 0-24 11-24 24 0 10 3 17 8 22q-5.5 10.5-6.5 24h45q-1-13.5-6.5-24c5-5 8-12 8-22 0-13-9.5-24-24-24zM50 24c-10.5 0-18.5 8-18.5 18 0 9 3.5 15.5 8 19.5h21c4.5-4 8-10.5 8-19.5 0-10-8-18-18.5-18z"/>
      <path d="M28 43q.8-9 6.5-13.5 7 4 15.5 4t15.5-4q5.7 4.5 6.5 13.5" fill="none" stroke="${d}" stroke-width="1.5" opacity=".7"/>
      <path d="M27 96q23 13 46 0l5 36H22z" fill="${l}" opacity=".28"/>`;
  }
  function glassesSVG() {
    return `<g fill="#fff" fill-opacity=".16" stroke="#2c2c2c" stroke-width="1.8">
      <rect x="32.5" y="42.5" width="15" height="11.5" rx="4"/><rect x="52.5" y="42.5" width="15" height="11.5" rx="4"/></g>
      <path d="M47.5 47.5h5" stroke="#2c2c2c" stroke-width="1.8"/>
      <path d="M32.5 45l-4 1M67.5 45l4 1" stroke="#2c2c2c" stroke-width="1.6"/>`;
    }

  function character(c, mood) {
    const sk = c.skin, sh = c.shirt, hh = c.hair, ac = c.accent;
    const fem = isFem(c);
    const gid = uid('sk'), sid = uid('sh');
    const skDark = shade(sk, -.22), skLight = shade(sk, .16), shDark = shade(sh, -.2);
    const defs = `<defs>
      <radialGradient id="${gid}" cx="44%" cy="34%" r="72%">
        <stop offset="0" stop-color="${shade(sk, .1)}"/><stop offset=".65" stop-color="${sk}"/><stop offset="1" stop-color="${shade(sk, -.1)}"/>
      </radialGradient>
      <linearGradient id="${sid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${shade(sh, .12)}"/><stop offset=".55" stop-color="${sh}"/><stop offset="1" stop-color="${shDark}"/>
      </linearGradient>
    </defs>`;
    const SK = `url(#${gid})`, SH = `url(#${sid})`;

    const neck = `<path d="M44 61h12v15q-6 4.5-12 0z" fill="${skDark}"/>`;
    let body = `<path d="M50 76c-9 0-14.5 1.6-19.5 5C24 85 20.5 93 19.5 103L17 132h66l-2.5-29C79.5 93 76 85 69.5 81c-5-3.4-10.5-5-19.5-5z" fill="${SH}" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M39 79q5.5 6 11 8 5.5-2 11-8" fill="none" stroke="${shDark}" stroke-width="1.8" opacity=".8"/>
      <path d="M50 87q6-2 10-7l-3-2q-3.5 4-7 5z" fill="${sk}" opacity=".85"/>
      <path d="M23 100q-2 14-2 32h6q0-18 2-31z" fill="#000" opacity=".08"/>`;
    if (c.type === 'old' || c.type === 'oldf') body = body.replace(`fill="${SH}"`, `fill="${c.type === 'old' ? '#eae5d6' : SH}"`);
    if (c.type === 'worker') body += `<path d="M21 132l2-30c1-9 5-16 11-20l7 50zM79 132l-2-30c-1-9-5-16-11-20l-7 50z" fill="#f3a712" opacity=".9"/>`;

    const head = `<path d="M50 23c-11 0-19.5 8.5-19.5 20 0 9.5 3.5 16.5 8.5 20.5 3.2 2.6 7 4 11 4s7.8-1.4 11-4c5-4 8.5-11 8.5-20.5 0-11.5-8.5-20-19.5-20z" fill="${SK}" stroke="${OUT}" stroke-width="2"/>
      <ellipse cx="30.8" cy="49" rx="3.8" ry="5.8" fill="${SK}" stroke="${OUT}" stroke-width="1.6"/>
      <ellipse cx="69.2" cy="49" rx="3.8" ry="5.8" fill="${SK}" stroke="${OUT}" stroke-width="1.6"/>`;

    const stubble = (c.mustache || c.beard) && !fem
      ? `<path d="M33 50q1.5 16 17 18 15.5-2 17-18-3 12-17 14-14-2-17-14z" fill="${hh}" opacity="${c.beard ? .95 : .3}"/>` : '';
    const moust = c.mustache && !fem ? `<path d="M40.5 57.4q9.5-4.2 19 0q-9.5 3.8-19 0z" fill="${hh}" stroke="${OUT}" stroke-width=".6" opacity=".95"/>` : '';

    const apron = c.apron ? `<path d="M36 92h28l3 40H33z" fill="#f6f2e6" stroke="${OUT}" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M37 92l-3-9M63 92l3-9" stroke="${OUT}" stroke-width="1.7" fill="none"/>
      <path d="M42 106h16" stroke="#cdc4ac" stroke-width="1.3"/>` : '';

    let back = '', front = '';
    const hij = ['hijab', 'hijabg', 'oldf'].includes(c.type);
    if (hij) { back = hijabSVG(c); front = hijabFrontSVG(c); }
    else {
      if (c.type === 'girl') back = `<path d="M64 38q12 6 10 22-1.5 12-7 15 4-15-5-27z" fill="${c.hair}" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="70" cy="46" r="2.4" fill="${c.accent}"/>`;
      front = hairSVG(c);
    }

    const glasses = (c.glasses || c.type === 'glasses' || c.type === 'hijabg') ? glassesSVG() : '';
    const fem2 = fem;
    const face = eyesSVG(c, mood) + mouthSVG(mood);
    const wrinkle = (c.type === 'old' || c.type === 'oldf') ? `<path d="M36 36q4-2 8 0M56 36q4-2 8 0M44 66q6 2 12 0" stroke="${skDark}" stroke-width=".9" fill="none" opacity=".5"/>` : '';

    return `<g>${defs}${back}${neck}${body}${apron}${head}${face}${stubble}${moust}${wrinkle}${front}${glasses}</g>`;
  }
  function charSVG(c, mood) {
    return `<svg viewBox="0 0 100 132" width="100" height="132" xmlns="http://www.w3.org/2000/svg">${character(c, mood || 'neutral')}</svg>`;
  }
  const PALETTE = { skin: SKINS, hair: HAIRS, shirt: SHIRTS, accent: ['#d9392b', '#2f6fb5', '#2f9e6e', '#2a2a2a', '#d98cb3', '#8fb6d9', '#a7d3a0', '#f1d17a', '#b9a1d9', '#e8e2d2'] };
  const STYLES = { male: [['short', 'شعر قصير'], ['cap', 'كاب'], ['old', 'طاقية'], ['worker', 'خوذة']], female: [['hijab', 'حجاب'], ['girl', 'ضفيرة']] };

  // ---- رسم الشخصية على الكانفس (من فوق بزاوية خفيفة) ----
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); ctx.fill();
  }
  // h = طول الشخصية بالبكسل، (x,y) عند القدمين
  function drawChar(ctx, x, y, h, look, dir, phase, mood) {
    if (!look) return;
    const u = h / 54, fem = isFem(look);
    const sk = look.skin, sh = look.shirt, hh = look.hair, ac = look.accent;
    const walk = phase !== null && phase !== undefined;
    const sw = walk ? Math.sin(phase * 7) : 0;
    const bob = walk ? Math.abs(Math.cos(phase * 7)) * 1.1 * u : 0;
    const fy = y - bob;
    const side = dir === 'left' || dir === 'right';
    const faceDir = dir === 'up' ? -1 : 1;
    const line = 'rgba(48,28,14,.55)';
    const outline = (path, w) => { ctx.strokeStyle = line; ctx.lineWidth = w || 1.1 * u; ctx.stroke(); };

    ctx.save();
    ctx.fillStyle = 'rgba(30,18,8,.16)';
    ctx.beginPath(); ctx.ellipse(x, y + 1.5 * u, 10.5 * u, 3.4 * u, 0, 0, Math.PI * 2); ctx.fill();

    // رجلين
    const legW = 4.6 * u, legTop = fy - 15 * u, legH = 13 * u;
    ctx.fillStyle = '#414b57';
    if (side) {
      rr(ctx, x - legW / 2 + sw * 3.4 * u, legTop, legW, legH, 1.9 * u);
      rr(ctx, x - legW / 2 - sw * 3.4 * u, legTop, legW, legH, 1.9 * u);
    } else {
      rr(ctx, x - 5.4 * u, legTop + Math.max(0, sw) * 1.5 * u, legW, legH - Math.max(0, sw) * 1.5 * u, 1.9 * u);
      rr(ctx, x + 0.8 * u, legTop + Math.max(0, -sw) * 1.5 * u, legW, legH - Math.max(0, -sw) * 1.5 * u, 1.9 * u);
    }
    // جزمة
    ctx.fillStyle = '#3a2414';
    rr(ctx, x - 6.2 * u, fy - 2.8 * u, 5.8 * u, 3 * u, 1.2 * u);
    rr(ctx, x + 0.4 * u, fy - 2.8 * u, 5.8 * u, 3 * u, 1.2 * u);

    // دراع خلفي
    const armW = 3.8 * u, armH = 12.5 * u, armTop = fy - 32 * u;
    ctx.fillStyle = shade(sh, -.16);
    if (side) rr(ctx, x - armW / 2 - sw * 2.8 * u, armTop, armW, armH, 1.7 * u);
    else rr(ctx, x - 10 * u, armTop + 1 * u, armW, armH, 1.7 * u);

    // جسم
    const bw = 17.4 * u, bh = 19.5 * u;
    ctx.fillStyle = sh;
    rr(ctx, x - bw / 2, fy - 34 * u, bw, bh, 4.6 * u);
    outline();
    // ياقة
    ctx.fillStyle = shade(sh, -.22);
    rr(ctx, x - 3.4 * u, fy - 34 * u, 6.8 * u, 3 * u, 1.2 * u);
    // مريلة
    if (look.apron) {
      ctx.fillStyle = '#f7f3e7';
      rr(ctx, x - bw / 2 + 2.4 * u, fy - 29 * u, bw - 4.8 * u, 16 * u, 2.4 * u);
      outline(1.9 * u);
      ctx.fillStyle = 'rgba(0,0,0,.05)';
      rr(ctx, x - bw / 2 + 2.4 * u, fy - 19 * u, bw - 4.8 * u, 6 * u, 2 * u);
    }
    // دراع قدامي
    ctx.fillStyle = sh;
    if (side) rr(ctx, x - armW / 2 + sw * 2.8 * u, armTop, armW, armH, 1.7 * u);
    else rr(ctx, x + 6.2 * u, armTop + 1 * u, armW, armH, 1.7 * u);
    ctx.fillStyle = sk;
    if (side) { ctx.beginPath(); ctx.arc(x + sw * 2.8 * u, armTop + armH, 1.9 * u, 0, 7); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(x + 8 * u, armTop + armH + .6 * u, 1.9 * u, 0, 7); ctx.fill(); }

    // رقبة + راس
    const hy = fy - 41 * u, hr = 7.3 * u;
    ctx.fillStyle = shade(sk, -.2);
    rr(ctx, x - 2.5 * u, hy + 5 * u, 5 * u, 5.2 * u, 1.4 * u);
    ctx.fillStyle = sk;
    ctx.beginPath(); ctx.arc(x, hy, hr, 0, 7); ctx.fill(); outline();

    // شعر / حجاب
    if (fem) {
      ctx.fillStyle = ac;
      ctx.beginPath(); ctx.arc(x, hy - .4 * u, hr + 1 * u, 0, 7); ctx.fill(); outline();
      ctx.fillStyle = shade(ac, .08);
      ctx.beginPath(); ctx.ellipse(x, hy + 6.6 * u, 8.4 * u, 6.4 * u, 0, 0, 7); ctx.fill();
      if (faceDir === 1) {
        ctx.fillStyle = sk;
        ctx.beginPath(); ctx.ellipse(x, hy + 1.2 * u, hr - 2.2 * u, hr - 1.5 * u, 0, 0, 7); ctx.fill();
      }
    } else {
      if (dir === 'up') {
        ctx.fillStyle = hh;
        ctx.beginPath(); ctx.arc(x, hy, hr + .3 * u, 0, 7); ctx.fill(); outline();
        ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 1.4 * u;
        ctx.beginPath(); ctx.arc(x, hy - 1 * u, hr - 2.6 * u, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      } else if (side) {
        ctx.fillStyle = hh;
        ctx.beginPath(); ctx.arc(x, hy, hr + .3 * u, 0, 7); ctx.fill();
        ctx.fillStyle = sk;
        ctx.beginPath(); ctx.arc(x + (dir === 'right' ? 1.7 : -1.7) * u, hy + 1 * u, hr - 1.4 * u, 0, 7); ctx.fill();
        outline();
      } else {
        ctx.fillStyle = hh;
        ctx.beginPath(); ctx.arc(x, hy, hr + .3 * u, 0, 7); ctx.fill();
        ctx.fillStyle = sk;
        ctx.beginPath(); ctx.ellipse(x, hy + 2 * u, hr - 1 * u, hr - 2 * u, 0, 0, 7); ctx.fill();
        outline();
      }
      if (look.type === 'cap' || look.type === 'worker') {
        ctx.fillStyle = look.type === 'worker' ? '#f6c21a' : ac;
        ctx.beginPath(); ctx.arc(x, hy - .6 * u, hr - .2 * u, Math.PI, 0); ctx.fill();
        ctx.fillRect(x - hr, hy - 1 * u, hr * 2, 1.8 * u);
      }
      if (look.type === 'old') {
        ctx.fillStyle = '#f4f1e6';
        ctx.beginPath(); ctx.arc(x, hy - 1 * u, hr - .8 * u, Math.PI, 0); ctx.fill();
      }
    }
    // وش
    if (faceDir === 1) {
      const ex = 3 * u, ey = hy + .6 * u;
      ctx.fillStyle = '#2b1a10';
      if (side) {
        ctx.beginPath(); ctx.arc(x + (dir === 'right' ? 2.6 : -2.6) * u, ey, 1.05 * u, 0, 7); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(x - ex, ey, 1.1 * u, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(x + ex, ey, 1.1 * u, 0, 7); ctx.fill();
        ctx.fillStyle = shade(sk, -.28);
        ctx.beginPath(); ctx.arc(x, ey + 2.5 * u, .85 * u, 0, 7); ctx.fill();
      }
      if (look.mustache && !fem) {
        ctx.fillStyle = hh;
        rr(ctx, x - 2.5 * u, ey + 3.2 * u, 5 * u, 1.2 * u, .6 * u);
      }
      if (look.beard && !fem) {
        ctx.fillStyle = hh;
        ctx.beginPath(); ctx.ellipse(x, hy + 5 * u, hr - 2 * u, 3.8 * u, 0, 0, Math.PI); ctx.fill();
      }
      if (look.glasses || look.type === 'glasses' || look.type === 'hijabg') {
        ctx.strokeStyle = '#2c2c2c'; ctx.lineWidth = 1 * u;
        if (side) {
          ctx.beginPath(); ctx.arc(x + (dir === 'right' ? 2.6 : -2.6) * u, ey, 2.3 * u, 0, 7); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.arc(x - ex, ey, 2.3 * u, 0, 7); ctx.stroke();
          ctx.beginPath(); ctx.arc(x + ex, ey, 2.3 * u, 0, 7); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x - ex + 2.3 * u, ey); ctx.lineTo(x + ex - 2.3 * u, ey); ctx.stroke();
        }
      }
      ctx.strokeStyle = '#7a2a24'; ctx.lineWidth = 1.1 * u;
      ctx.beginPath();
      if (mood === 'happy') ctx.arc(x, ey + 3 * u, 2.5 * u, .2, Math.PI - .2);
      else if (mood === 'angry') ctx.arc(x, ey + 5.6 * u, 2.5 * u, Math.PI + .3, -.3);
      else ctx.arc(x, ey + 3.2 * u, 2.3 * u, .5, Math.PI - .5);
      ctx.stroke();
    }
    ctx.restore();
  }

  function sandwich(t) {
    const BR = { baladi: ['#a8713a', '#bf8a4f', '#7a4a1e'], shami: ['#efd7a2', '#f6e4b8', '#b99a5c'], feno: ['#f2d49a', '#f8e2b0', '#b8924a'] }[t.bread || 'baladi'];
    const bits = [];
    // الجزء الخلفي من العيش
    bits.push(`<path d="M8 56q2-40 52-40t52 40z" fill="${BR[0]}" stroke="#4a2a10" stroke-width="2.4"/>`);
    bits.push(`<path d="M16 54q4-30 44-32" stroke="${BR[1]}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
    // الحشو
    if (t.foul) bits.push(`<path d="M14 54q8-${6 + Math.min(t.foul, 3) * 3} 46-${6 + Math.min(t.foul, 3) * 3}t46 ${6 + Math.min(t.foul, 3) * 3}z" fill="#7a3f1d"/><circle cx="34" cy="46" r="2.2" fill="#a0612f"/><circle cx="62" cy="44" r="2.2" fill="#a0612f"/><circle cx="82" cy="49" r="2" fill="#a0612f"/>`);
    if (t.salad) bits.push('<path d="M12 56q10-16 24-10t24-8 26 8 14 10z" fill="#5ea83a" stroke="#2c6a1c" stroke-width="1.6"/><circle cx="46" cy="41" r="4.5" fill="#e04a35"/><circle cx="76" cy="44" r="4" fill="#e04a35"/>');
    if (t.fries) { let f = ''; for (let i = 0; i < 6; i++) f += `<rect x="${24 + i * 14}" y="${34 - (i % 2) * 5}" width="5" height="20" rx="2" fill="#f0b72e" stroke="#a87a10" stroke-width="1" transform="rotate(${(i - 2.5) * 6} ${26 + i * 14} 54)"/>`; bits.push(f); }
    if (t.eggplant) { let e = ''; for (let i = 0; i < Math.min(t.eggplant, 3) + 1; i++) e += `<ellipse cx="${30 + i * 20}" cy="${48 - (i % 2) * 3}" rx="10" ry="5" fill="#4a2158" stroke="#2a1033" stroke-width="1.4"/><ellipse cx="${30 + i * 20}" cy="${47 - (i % 2) * 3}" rx="6" ry="2.4" fill="#8b4fa3"/>`; bits.push(e); }
    if (t.egg) { let e = ''; for (let i = 0; i < Math.min(t.egg, 3) + 1; i++) e += `<ellipse cx="${34 + i * 18}" cy="${44 + (i % 2) * 3}" rx="9" ry="6" fill="#fffaf0" stroke="#b9a98a" stroke-width="1.2"/><circle cx="${34 + i * 18}" cy="${44 + (i % 2) * 3}" r="3.2" fill="#f6b823"/>`; bits.push(e); }
    if (t.pickles) bits.push('<g stroke="#8a2a55" stroke-width="1"><ellipse cx="30" cy="52" rx="8" ry="3.6" fill="#e0508a"/><ellipse cx="62" cy="50" rx="8" ry="3.6" fill="#b4d34a" stroke="#6a8a1a"/><ellipse cx="92" cy="52" rx="8" ry="3.6" fill="#e0508a"/></g>');
    // أقراص الطعمية
    const n = Math.min(t.falafel, 6);
    for (let i = 0; i < n; i++) {
      const x = 22 + i * (76 / Math.max(n, 3)) + (n < 3 ? 14 : 0);
      const y = 40 - (i % 2) * 7;
      bits.push(`<g transform="translate(${x} ${y})"><circle r="11.5" fill="#6b3d1c"/><circle r="10.3" fill="#a5642a"/><circle cx="-2" cy="-2" r="6.5" fill="#c58443" opacity=".7"/><circle cx="-4" cy="1" r="1.2" fill="#5e8a2f"/><circle cx="3" cy="-3" r="1.1" fill="#5e8a2f"/><circle cx="4" cy="4" r="1.1" fill="#f0d9a0"/></g>`);
    }
    if (t.tahini) bits.push('<path d="M16 46q12-8 22 0t22 0 22 0 14 4" stroke="#fff3d6" stroke-width="5" fill="none" stroke-linecap="round" opacity=".95"/><path d="M16 46q12-8 22 0t22 0 22 0 14 4" stroke="#e2c490" stroke-width="1" fill="none"/>');
    if (t.shatta) bits.push('<path d="M26 50q8-5 16 0M62 47q8-5 16 0" stroke="#d3201a" stroke-width="4" fill="none" stroke-linecap="round"/>');
    // الجزء الأمامي من العيش
    bits.push(`<path d="M4 58h112q-4 24-56 24T4 58z" fill="${BR[1]}" stroke="#4a2a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 66q18 8 44 8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>`);
    return `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="80" rx="56" ry="9" fill="#fff" stroke="#b3b8bd" stroke-width="2"/><ellipse cx="60" cy="79" rx="40" ry="5" fill="#dfe3e6"/>
      ${bits.join('')}</svg>`;
  }

  // ---- ذبابة ----
  const fly = `<svg viewBox="0 0 40 40" width="40" height="40"><g class="flywing"><ellipse cx="13" cy="14" rx="8" ry="4.5" fill="#cfe9ff" stroke="#6a8ba5" stroke-width="1.2" opacity=".9" transform="rotate(-30 13 14)"/><ellipse cx="27" cy="14" rx="8" ry="4.5" fill="#cfe9ff" stroke="#6a8ba5" stroke-width="1.2" opacity=".9" transform="rotate(30 27 14)"/></g>
    <ellipse cx="20" cy="22" rx="6.5" ry="9" fill="#2a2a2e" stroke="#000" stroke-width="1.2"/><circle cx="20" cy="12" r="5.5" fill="#3a3a40" stroke="#000" stroke-width="1.2"/>
    <circle cx="17.5" cy="11" r="2.2" fill="#d33"/><circle cx="22.5" cy="11" r="2.2" fill="#d33"/></svg>`;

  // ---- حرامي ----
  const thief = `<svg viewBox="0 0 90 130" width="90" height="130">
    <path d="M14 130q0-34 31-34t31 34z" fill="#fff" stroke="#222" stroke-width="2.4"/>
    <path d="M20 118h50M18 108h54M22 98h46" stroke="#222" stroke-width="5"/>
    <path d="M14 130q0-34 31-34t31 34z" fill="none" stroke="#222" stroke-width="2.4"/>
    <ellipse cx="45" cy="58" rx="24" ry="27" fill="#d8a778" stroke="#222" stroke-width="2.4"/>
    <path d="M21 52q0-30 24-30t24 30q-4-12-24-12T21 52z" fill="#222"/>
    <rect x="20" y="48" width="50" height="16" rx="6" fill="#1b1b1f"/>
    <ellipse cx="34" cy="56" rx="5" ry="3.4" fill="#fff"/><ellipse cx="56" cy="56" rx="5" ry="3.4" fill="#fff"/><circle cx="35" cy="56" r="1.9" fill="#111"/><circle cx="57" cy="56" r="1.9" fill="#111"/>
    <path d="M28 49l12 4M62 49l-12 4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M36 74q9 6 18 0" stroke="#4a2e1a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 100q18-2 20 14l-2 14H58z" fill="#7b5a2e" stroke="#222" stroke-width="2"/><text x="70" y="122" font-size="16" fill="#f2b81f" font-weight="900" text-anchor="middle" font-family="sans-serif">$</text>
  </svg>`;

  // ---- الخلفية: شارع + واجهة المحل ----
  const scene = `<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" class="scene-svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc8ee"/><stop offset="1" stop-color="#fbe7b5"/></linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9783c"/><stop offset="1" stop-color="#8a4f22"/></linearGradient>
    <linearGradient id="walk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdbfa5"/><stop offset="1" stop-color="#a99a80"/></linearGradient>
    <pattern id="tile" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#2a8fb8"/><path d="M8 1l7 7-7 7-7-7z" fill="#e8f6fb"/><path d="M8 4l4 4-4 4-4-4z" fill="#2a8fb8"/></pattern>
  </defs>
  <rect width="360" height="300" fill="url(#sky)"/>
  <circle cx="300" cy="62" r="20" fill="#fff6c8" opacity=".9"/>
  <!-- عمارات الخلفية + مئذنة -->
  <g opacity=".95">
    <rect x="-4" y="108" width="62" height="130" fill="#e6c78f" stroke="#a98a52" stroke-width="2"/>
    <rect x="12" y="124" width="12" height="18" rx="6" fill="#4b6f8a"/><rect x="36" y="124" width="12" height="18" rx="6" fill="#4b6f8a"/><rect x="12" y="156" width="12" height="18" rx="6" fill="#4b6f8a"/><rect x="36" y="156" width="12" height="18" rx="6" fill="#d9ad4a"/>
    <rect x="262" y="96" width="74" height="142" fill="#d9a39a" stroke="#a36a62" stroke-width="2"/>
    <rect x="276" y="112" width="13" height="20" rx="6" fill="#4b6f8a"/><rect x="306" y="112" width="13" height="20" rx="6" fill="#d9ad4a"/><rect x="276" y="148" width="13" height="20" rx="6" fill="#4b6f8a"/><rect x="306" y="148" width="13" height="20" rx="6" fill="#4b6f8a"/>
    <path d="M60 238V120h14v-12q8-14 16 0v12h12v118z" fill="#efdcb2" stroke="#a98a52" stroke-width="2"/>
    <rect x="68" y="92" width="22" height="20" fill="#efdcb2" stroke="#a98a52" stroke-width="2"/><path d="M66 92q13-26 26 0z" fill="#2f9e6e" stroke="#1d6e4a" stroke-width="2"/><rect x="78" y="58" width="3" height="16" fill="#a98a52"/><circle cx="79.5" cy="56" r="3" fill="#f2b81f"/>
    <rect x="74" y="132" width="10" height="16" rx="5" fill="#4b6f8a"/><rect x="74" y="162" width="10" height="16" rx="5" fill="#4b6f8a"/>
    <path d="M186 238V132h44v106z" fill="#f0d49b" stroke="#a98a52" stroke-width="2"/><rect x="198" y="148" width="20" height="26" rx="2" fill="#4b6f8a"/>
  </g>
  <!-- نخلة -->
  <path d="M340 238q-4-50 2-96" stroke="#7a5230" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g fill="#2f8a3a" stroke="#1d5e27" stroke-width="1.5"><path d="M342 142q-30-14-44 6 22-6 44-6z"/><path d="M342 142q30-14 40 6-22-6-40-6z"/><path d="M342 142q-18-30-34-26 22 6 34 26z"/><path d="M342 142q16-30 34-24-22 4-34 24z"/></g>
  <!-- رصيف -->
  <rect x="0" y="212" width="360" height="60" fill="url(#walk)"/><rect x="0" y="212" width="360" height="5" fill="#8d7e66"/>
  <g stroke="#8d7e66" stroke-width="1.5" opacity=".6"><path d="M60 217v55M150 217v55M240 217v55M330 217v55"/></g>
  <!-- التندة -->
  <path d="M0 0h360v40H0z" fill="#fff"/>
  <g fill="#d9392b"><rect x="0" y="0" width="30" height="40"/><rect x="60" y="0" width="30" height="40"/><rect x="120" y="0" width="30" height="40"/><rect x="180" y="0" width="30" height="40"/><rect x="240" y="0" width="30" height="40"/><rect x="300" y="0" width="30" height="40"/></g>
  <path d="M0 40h360v10q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0q-15 14-30 0z" fill="#d9392b"/>
  <path d="M30 40h30v10q-15 14-30 0zM90 40h30v10q-15 14-30 0zM150 40h30v10q-15 14-30 0zM210 40h30v10q-15 14-30 0zM270 40h30v10q-15 14-30 0zM330 40h30v10q-15 14-30 0z" fill="#fff"/>
  <path d="M0 4h360" stroke="#000" opacity=".15" stroke-width="6"/>
  <!-- لمبات -->
  <path d="M0 64q90 20 180 4t180 6" stroke="#444" stroke-width="1.5" fill="none"/>
  <g fill="#ffd84a" stroke="#c8991b" stroke-width="1"><circle cx="30" cy="68" r="4"/><circle cx="80" cy="73" r="4"/><circle cx="130" cy="74" r="4"/><circle cx="180" cy="70" r="4"/><circle cx="230" cy="68" r="4"/><circle cx="280" cy="70" r="4"/><circle cx="330" cy="73" r="4"/></g>
  <!-- ترابيزة المحل -->
  <rect x="0" y="262" width="360" height="40" fill="url(#tile)"/>
  <rect x="0" y="262" width="360" height="5" fill="#2a6a8a"/>
  <rect x="-2" y="246" width="364" height="20" rx="4" fill="url(#wood)" stroke="#5e3416" stroke-width="2.4"/>
  <rect x="2" y="249" width="356" height="5" rx="2.5" fill="#d9a066" opacity=".7"/>
</svg>`;

  // ---- شعار شاشة الدخول ----
  const cashbox = `<svg viewBox="0 0 56 44" width="56" height="44"><rect x="0" y="12" width="56" height="30" rx="4" fill="#4a5560" stroke="#1d242a" stroke-width="2.2"/><rect x="4" y="2" width="48" height="14" rx="3" fill="#6b7885" stroke="#1d242a" stroke-width="2"/><rect x="22" y="22" width="12" height="9" rx="2" fill="#f2b81f" stroke="#8a5a00" stroke-width="1.5"/><circle cx="28" cy="26" r="1.6" fill="#5a3a00"/></svg>`;
  const logo = `<svg viewBox="0 0 200 150" width="200" height="150" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="132" rx="86" ry="10" fill="#000" opacity=".2"/>
    <rect x="20" y="52" width="160" height="78" rx="6" fill="#f0d49b" stroke="#4a2e1a" stroke-width="3.5"/>
    <path d="M10 56l12-34h156l12 34z" fill="#fff" stroke="#4a2e1a" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M25 22h26l-3 34H18zM77 22h26l0 34H71zM129 22h26l3 34h-30z" fill="#d9392b"/>
    <path d="M10 56l12-34h156l12 34z" fill="none" stroke="#4a2e1a" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="36" y="74" width="128" height="22" rx="3" fill="url(#tile2)" stroke="#4a2e1a" stroke-width="2.5"/>
    <rect x="30" y="98" width="140" height="14" rx="3" fill="#b9783c" stroke="#4a2e1a" stroke-width="3"/>
    <circle cx="70" cy="86" r="8" fill="#a5642a" stroke="#6b3d1c" stroke-width="2"/><circle cx="100" cy="86" r="8" fill="#a5642a" stroke="#6b3d1c" stroke-width="2"/><circle cx="130" cy="86" r="8" fill="#a5642a" stroke="#6b3d1c" stroke-width="2"/>
    <defs><pattern id="tile2" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#2a8fb8"/><path d="M6 1l5 5-5 5-5-5z" fill="#e8f6fb"/></pattern></defs>
  </svg>`;

  return { PALETTE, STYLES, cashbox, symbols, charSVG, character, drawChar, isFem, shade, sandwich, fly, thief, scene, logo, SKINS, SHIRTS, HAIRS };
})();
