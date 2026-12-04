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
`;

  // ---- الزبون ----
  const SKINS = ['#f3cfa6', '#e4b186', '#cf9565', '#b07646', '#8d5a33'];
  const SHIRTS = ['#3b7dd8', '#d9534f', '#2f9e6e', '#e0a21b', '#7e57c2', '#e57399', '#16a0a8', '#8d6e63', '#ef7d3c', '#5b6b7a'];
  const HAIRS = ['#1d1410', '#2c1b10', '#3a2416', '#111'];

  function mouth(mood) {
    if (mood === 'happy') return '<path d="M39 62q11 12 22 0z" fill="#7a1f1f" stroke="#3a0d0d" stroke-width="1.6" stroke-linejoin="round"/><path d="M42 63q8 4 16 0" stroke="#fff" stroke-width="2" fill="none"/>';
    if (mood === 'angry') return '<path d="M40 68q10-9 20 0" stroke="#3a0d0d" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return '<path d="M42 64q8 3 16 0" stroke="#3a0d0d" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  function eyes(mood) {
    const brow = mood === 'angry'
      ? '<path d="M33 40l12 5M67 40l-12 5" stroke="#1a1008" stroke-width="3.4" stroke-linecap="round"/>'
      : '<path d="M34 41q5-3 10 0M56 41q5-3 10 0" stroke="#1a1008" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    return `<ellipse cx="39" cy="50" rx="4.2" ry="5" fill="#fff"/><ellipse cx="61" cy="50" rx="4.2" ry="5" fill="#fff"/>
      <circle cx="${mood === 'angry' ? 40.5 : 39.5}" cy="51" r="2.6" fill="#1a1008"/><circle cx="${mood === 'angry' ? 59.5 : 60.5}" cy="51" r="2.6" fill="#1a1008"/>` + brow;
  }

  // c: {type, skin, shirt, hair, accent}
  function character(c, mood) {
    const s = c.skin, sh = c.shirt, h = c.hair, a = c.accent;
    let back = '', front = '', body = '';
    // جسم + قميص
    body = `<path d="M8 130q0-36 42-36t42 36z" fill="${sh}" stroke="${OUT}" stroke-width="2.4"/>
            <path d="M50 94l-9 12 9 8 9-8z" fill="${s}" stroke="${OUT}" stroke-width="1.8" stroke-linejoin="round"/>`;
    if (c.type === 'old' || c.type === 'oldf') body = `<path d="M8 130q0-36 42-36t42 36z" fill="${c.type === 'old' ? '#e7e2d3' : sh}" stroke="${OUT}" stroke-width="2.4"/><path d="M50 94l-9 12 9 8 9-8z" fill="${s}" stroke="${OUT}" stroke-width="1.8"/><path d="M50 114v16" stroke="${OUT}" stroke-width="1.6"/>`;
    if (c.type === 'worker') body += `<path d="M8 130q0-20 12-28l14 28zM92 130q0-20-12-28l-14 28z" fill="#f3a712" opacity=".95" stroke="${OUT}" stroke-width="1.6"/>`;
    const face = `<ellipse cx="50" cy="55" rx="27" ry="29" fill="${s}" stroke="${OUT}" stroke-width="2.4"/>
      <ellipse cx="23.5" cy="57" rx="4" ry="6" fill="${s}" stroke="${OUT}" stroke-width="2"/><ellipse cx="76.5" cy="57" rx="4" ry="6" fill="${s}" stroke="${OUT}" stroke-width="2"/>
      <ellipse cx="50" cy="57" rx="3" ry="2.2" fill="#000" opacity=".12"/>`;
    const cheeks = `<circle cx="32" cy="62" r="4.5" fill="#f08a7a" opacity=".35"/><circle cx="68" cy="62" r="4.5" fill="#f08a7a" opacity=".35"/>`;
    const face2 = face + cheeks + eyes(mood) + mouth(mood);
    switch (c.type) {
      case 'short':
        front = `<path d="M23 50q-2-28 27-28t27 28q-6-14-27-15t-27 15z" fill="${h}" stroke="${OUT}" stroke-width="2"/>`; break;
      case 'cap':
        front = `<path d="M22 44q0-26 28-26t28 26z" fill="${a}" stroke="${OUT}" stroke-width="2.2"/><path d="M20 44h44q12 0 14 5H20z" fill="${a}" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="50" cy="19" r="3" fill="${OUT}"/>`; break;
      case 'glasses':
        front = `<path d="M23 48q-2-28 27-28t27 28q-6-12-27-12t-27 12z" fill="${h}" stroke="${OUT}" stroke-width="2"/>
          <circle cx="39" cy="50" r="9" fill="#fff" opacity=".25" stroke="#222" stroke-width="2.2"/><circle cx="61" cy="50" r="9" fill="#fff" opacity=".25" stroke="#222" stroke-width="2.2"/><path d="M48 50h4" stroke="#222" stroke-width="2.2"/>`; break;
      case 'worker':
        front = `<path d="M21 42q0-26 29-26t29 26z" fill="#f6c21a" stroke="${OUT}" stroke-width="2.2"/><rect x="17" y="40" width="66" height="7" rx="3" fill="#f6c21a" stroke="${OUT}" stroke-width="2"/><rect x="45" y="14" width="10" height="26" fill="#e0a90f" opacity=".6"/>`;
        front += `<path d="M36 70q14 8 28 0q-2 8-14 8t-14-8z" fill="${h}" opacity=".9"/>`; break;
      case 'old':
        front = `<path d="M24 46q-1-22 26-24t26 24q-5-11-26-11t-26 11z" fill="#f4f4f0" stroke="${OUT}" stroke-width="1.8"/>
          <path d="M26 24q24-14 48 0q-2 8-24 8t-24-8z" fill="#fbf7ea" stroke="${OUT}" stroke-width="2"/><path d="M30 26q20-8 40 0" stroke="#cfc6a6" stroke-width="1.5" fill="none"/>
          <path d="M34 67q16-7 32 0q-4 6-16 5t-16-5z" fill="#f1f1ee" stroke="${OUT}" stroke-width="1.4"/>`; break;
      case 'kid':
        front = `<path d="M23 48q-1-26 27-26t27 26q-4-10-12-12-6 4-15 3t-15-3q-8 2-12 12z" fill="${h}" stroke="${OUT}" stroke-width="2"/><circle cx="50" cy="20" r="5" fill="${a}" stroke="${OUT}" stroke-width="1.5"/>`; break;
      case 'hijab':
      case 'hijabg':
      case 'oldf':
        back = `<path d="M14 130q-4-60 8-80 4-30 28-30t28 30q12 20 8 80z" fill="${a}" stroke="${OUT}" stroke-width="2.4"/>`;
        front = `<path d="M22 56q0-26 28-26t28 26q0-34-28-34T22 56z" fill="${a}"/>
          <path d="M22 60q-2-36 28-38t28 38" stroke="${OUT}" stroke-width="2.4" fill="none"/>
          <path d="M24 82q26 20 52 0q6 16 14 48H10q8-32 14-48z" fill="${a}" stroke="${OUT}" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M50 88v38" stroke="#000" opacity=".12" stroke-width="2"/>
          <ellipse cx="50" cy="54" rx="22" ry="25" fill="none"/>`;
        if (c.type === 'hijabg') front += `<g transform="translate(0 -1)"><circle cx="39" cy="50" r="8.5" fill="#fff" opacity=".2" stroke="#7a3a62" stroke-width="2"/><circle cx="61" cy="50" r="8.5" fill="#fff" opacity=".2" stroke="#7a3a62" stroke-width="2"/><path d="M47.5 50h5" stroke="#7a3a62" stroke-width="2"/></g>`;
        // الوجه فوق الحجاب
        return `<g>${back}${body}<ellipse cx="50" cy="56" rx="23" ry="26" fill="${s}" stroke="${OUT}" stroke-width="2.4"/>${cheeks}${eyes(mood)}${mouth(mood)}${c.type === 'hijabg' ? front.slice(front.indexOf('<g transform')) : ''}
          <path d="M22 62q-2-40 28-40t28 40q-5-24-28-24t-28 24z" fill="${a}" stroke="${OUT}" stroke-width="2.2"/>
          <path d="M20 96q30 22 60 0l10 34H10z" fill="${a}" stroke="${OUT}" stroke-width="2.4" stroke-linejoin="round"/></g>`.replace('<g>' + back + body, '<g>' + back + body);
      case 'girl':
        back = `<path d="M70 30q22 4 20 36-4-20-20-22z" fill="${h}" stroke="${OUT}" stroke-width="2"/>`;
        front = `<path d="M23 52q-2-30 27-30t27 30q-6-18-27-18T23 52z" fill="${h}" stroke="${OUT}" stroke-width="2"/><path d="M72 28q8-8 12 0-4 4-12 0z" fill="${a}" stroke="${OUT}" stroke-width="1.5"/>`; break;
    }
    return `<g>${back}${body}${face2}${front}</g>`;
  }

  function charSVG(c, mood) {
    return `<svg viewBox="0 0 100 130" width="100" height="130" xmlns="http://www.w3.org/2000/svg">${character(c, mood || 'neutral')}</svg>`;
  }

  // ---- ساندوتش على الطبق ----
  function sandwich(t) {
    const bits = [];
    // الجزء الخلفي من العيش
    bits.push('<path d="M8 56q2-40 52-40t52 40z" fill="#d89a52" stroke="#6b3d1c" stroke-width="2.4"/>');
    bits.push('<path d="M16 54q4-30 44-32" stroke="#f0c685" stroke-width="3" fill="none" stroke-linecap="round"/>');
    // الحشو
    if (t.foul) bits.push(`<path d="M14 54q8-${6 + Math.min(t.foul, 3) * 3} 46-${6 + Math.min(t.foul, 3) * 3}t46 ${6 + Math.min(t.foul, 3) * 3}z" fill="#7a3f1d"/><circle cx="34" cy="46" r="2.2" fill="#a0612f"/><circle cx="62" cy="44" r="2.2" fill="#a0612f"/><circle cx="82" cy="49" r="2" fill="#a0612f"/>`);
    if (t.salad) bits.push('<path d="M12 56q10-16 24-10t24-8 26 8 14 10z" fill="#5ea83a" stroke="#2c6a1c" stroke-width="1.6"/><circle cx="46" cy="41" r="4.5" fill="#e04a35"/><circle cx="76" cy="44" r="4" fill="#e04a35"/>');
    if (t.fries) { let f = ''; for (let i = 0; i < 6; i++) f += `<rect x="${24 + i * 14}" y="${34 - (i % 2) * 5}" width="5" height="20" rx="2" fill="#f0b72e" stroke="#a87a10" stroke-width="1" transform="rotate(${(i - 2.5) * 6} ${26 + i * 14} 54)"/>`; bits.push(f); }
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
    bits.push('<path d="M4 58h112q-4 24-56 24T4 58z" fill="#e2a85f" stroke="#6b3d1c" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 66q18 8 44 8" stroke="#f6cf92" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>');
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

  return { cashbox, symbols, charSVG, sandwich, fly, thief, scene, logo, SKINS, SHIRTS, HAIRS };
})();
