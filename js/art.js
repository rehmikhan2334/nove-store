/* =========================================================
   Demo product illustrations (SVG). Jab aap real image URL
   denge to yeh khud hi replace ho jayengi.
   ========================================================= */
const Art = (() => {
  const shade = (hex, amt) => {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map((x) => x + x).join('');
    const n = parseInt(c, 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) * amt : v * amt))));
    const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };
  let uid = 0;
  const floor = '<ellipse cx="200" cy="352" rx="120" ry="14" fill="#000" opacity=".08"/>';

  const draw = {
    frame(a, b, c, v) {
      const shapes = [
        `<circle cx="200" cy="175" r="48" fill="${b}"/><path d="M128 260 Q200 150 272 260Z" fill="${a}"/><rect x="128" y="240" width="144" height="20" fill="${shade(a, -0.25)}"/>`,
        `<path d="M130 260 V200 a70 70 0 0 1 140 0 V260Z" fill="${a}"/><path d="M160 260 V215 a40 40 0 0 1 80 0 V260Z" fill="${b}"/><circle cx="245" cy="140" r="16" fill="${shade(a, -0.2)}"/>`,
        `<path d="M140 120 C210 150 150 210 230 250" stroke="${a}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="170" cy="230" r="30" fill="${b}"/><rect x="215" y="130" width="40" height="60" rx="20" fill="${shade(a, -0.25)}"/>`,
      ][v % 3];
      return `<rect x="96" y="70" width="208" height="232" rx="6" fill="${v % 2 ? '#1E1E24' : '#A9805E'}"/>
        <rect x="108" y="82" width="184" height="208" fill="#fff"/><rect x="122" y="96" width="156" height="180" fill="${c}"/>
        ${shapes}
        <rect x="96" y="70" width="208" height="232" rx="6" fill="none" stroke="#000" stroke-opacity=".08"/>
        <ellipse cx="200" cy="330" rx="110" ry="8" fill="#000" opacity=".07"/>`;
    },
    lamp(a, b, c, v) {
      if (v % 2 === 1) {
        return `${floor}<circle cx="200" cy="150" r="95" fill="${c}" opacity=".35"/>
          <path d="M150 345 h100" stroke="${shade(a, -0.2)}" stroke-width="16" stroke-linecap="round"/>
          <path d="M200 340 V150 Q200 90 260 90" stroke="${a}" stroke-width="8" fill="none" stroke-linecap="round"/>
          <path d="M230 95 h70 l-14 50 h-42z" fill="${b}" stroke="${shade(b, -0.15)}" stroke-width="3"/>
          <ellipse cx="265" cy="160" rx="34" ry="8" fill="${c}" opacity=".6"/>`;
      }
      return `${floor}<circle cx="200" cy="150" r="110" fill="${c}" opacity=".35"/>
        <path d="M130 90 h140 l30 105 h-200z" fill="${a}"/>
        <path d="M140 110 h120 M135 130 h130 M128 150 h144 M122 170 h156" stroke="${shade(a, -0.18)}" stroke-width="4" opacity=".7"/>
        <rect x="194" y="195" width="12" height="40" fill="${shade(b, 0.2)}"/>
        <path d="M160 345 C150 300 160 250 200 235 C240 250 250 300 240 345Z" fill="${b}"/>
        <path d="M175 300 C190 290 210 290 225 300" stroke="${shade(b, 0.25)}" stroke-width="5" fill="none"/>`;
    },
    rug(a, b, c) {
      const id = 'rg' + uid++;
      return `<defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 4 L36 20 L20 36 L4 20Z" fill="none" stroke="${c}" stroke-width="4"/><circle cx="20" cy="20" r="4" fill="${b}"/></pattern></defs>
        <g transform="translate(200 215) rotate(-8) translate(-150 -110)">
        <rect x="6" y="10" width="300" height="220" rx="4" fill="#000" opacity=".08"/>
        <rect width="300" height="220" rx="4" fill="${a}"/><rect x="16" y="16" width="268" height="188" fill="none" stroke="${b}" stroke-width="6"/>
        <rect x="30" y="30" width="240" height="160" fill="url(#${id})"/>
        <g stroke="${b}" stroke-width="3">${Array.from({ length: 15 }, (_, i) => `<path d="M${10 + i * 20} 220 v14 M${10 + i * 20} 0 v-14"/>`).join('')}</g></g>`;
    },
    vase(a, b, c, v) {
      const sets = [
        `<path d="M150 345 C110 330 105 260 135 220 C145 205 145 190 140 175 h40 c-5 15 -5 30 5 45 C215 260 210 330 170 345Z" fill="${a}"/>
         <path d="M215 345 C190 335 190 280 210 250 C215 240 215 230 212 220 h26 c-3 10 -3 20 2 30 C260 280 260 335 235 345Z" fill="${b}"/>
         <path d="M262 345 C250 340 248 315 258 300 V280 h16 v20 C284 315 282 340 270 345Z" fill="${shade(a, -0.15)}"/>
         <path d="M160 175 C150 120 170 90 200 70 M160 175 C175 140 200 130 230 125" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>
         <ellipse cx="203" cy="68" rx="10" ry="6" fill="${c}"/><ellipse cx="233" cy="122" rx="12" ry="6" fill="${c}"/>`,
        `<path d="M160 345 C120 320 120 230 160 190 C170 180 172 160 168 140 h64 c-4 20 -2 40 8 50 C280 230 280 320 240 345Z" fill="${a}"/>
         <path d="M150 250 h100 M146 280 h108" stroke="${shade(a, -0.15)}" stroke-width="5" opacity=".6"/>
         ${Array.from({ length: 9 }, (_, i) => `<path d="M200 140 Q${150 + i * 12} 90 ${120 + i * 20} ${40 + (i % 3) * 10}" stroke="${b}" stroke-width="4" fill="none"/>`).join('')}
         ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${120 + i * 20}" cy="${40 + (i % 3) * 10}" rx="9" ry="16" fill="${shade(c, -0.05)}" transform="rotate(${-30 + i * 8} ${120 + i * 20} ${40 + (i % 3) * 10})"/>`).join('')}`,
        `<path d="M165 345 C140 330 140 240 160 200 V150 h80 v50 C260 240 260 330 235 345Z" fill="${a}" opacity=".85"/>
         ${Array.from({ length: 6 }, (_, i) => `<path d="M${170 + i * 12} 155 V340" stroke="${shade(a, 0.35)}" stroke-width="4" opacity=".7"/>`).join('')}
         <path d="M200 150 C195 110 210 80 230 60" stroke="${shade(c, -0.2)}" stroke-width="5" fill="none"/><circle cx="232" cy="58" r="14" fill="${b}"/>`,
      ];
      return floor + sets[v % 3];
    },
    pillow(a, b, c, v) {
      const pats = [
        `<g opacity=".5">${Array.from({ length: 60 }, (_, i) => `<circle cx="${125 + (i % 10) * 17}" cy="${135 + Math.floor(i / 10) * 22}" r="4" fill="${shade(a, -0.12)}"/>`).join('')}</g>`,
        `<g stroke="${b}" stroke-width="5" fill="none" opacity=".9">${Array.from({ length: 5 }, (_, i) => `<path d="M120 ${140 + i * 26} l20 -10 l20 10 l20 -10 l20 10 l20 -10 l20 10 l20 -10 l20 10 l20 -10"/>`).join('')}</g>`,
        `<path d="M130 160 h140 M130 200 h140 M130 240 h140" stroke="${shade(a, 0.25)}" stroke-width="8" opacity=".5"/>`,
      ];
      return `<ellipse cx="200" cy="330" rx="125" ry="14" fill="#000" opacity=".08"/>
        <path d="M100 110 Q200 85 300 110 Q320 210 300 310 Q200 335 100 310 Q80 210 100 110Z" fill="${a}"/>
        ${pats[v % 3]}
        <path d="M100 110 Q200 85 300 110" stroke="${shade(a, -0.15)}" stroke-width="4" fill="none"/>
        ${v % 3 === 1 ? Array.from({ length: 4 }, (_, i) => `<path d="M${[100, 300, 100, 300][i]} ${[110, 110, 310, 310][i]} l${i % 2 ? 10 : -10} ${i < 2 ? -10 : 10}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`).join('') : ''}`;
    },
    mirror(a, b, c, v) {
      const shape = v % 3 === 1
        ? `<circle cx="200" cy="185" r="122" fill="${a}"/>${Array.from({ length: 24 }, (_, i) => { const t = (i / 24) * Math.PI * 2; return `<path d="M${200 + Math.cos(t) * 100} ${185 + Math.sin(t) * 100} L${200 + Math.cos(t) * 140} ${185 + Math.sin(t) * 140}" stroke="${shade(a, -0.15)}" stroke-width="7" stroke-linecap="round"/>`; }).join('')}<circle cx="200" cy="185" r="92" fill="${b}"/><path d="M160 140 l60 -20 M150 175 l90 -30" stroke="#fff" stroke-width="8" opacity=".7" stroke-linecap="round"/>`
        : v % 3 === 2
          ? `<rect x="140" y="40" width="120" height="300" rx="6" fill="${a}"/><rect x="150" y="50" width="100" height="280" rx="3" fill="${b}"/><path d="M165 110 l50 -30 M165 150 l70 -42" stroke="#fff" stroke-width="7" opacity=".7" stroke-linecap="round"/><path d="M150 330 l-20 20 M250 330 l20 20" stroke="${a}" stroke-width="7"/>`
          : `<path d="M120 335 V170 a80 80 0 0 1 160 0 V335Z" fill="${a}"/><path d="M134 322 V172 a66 66 0 0 1 132 0 V322Z" fill="${b}"/><path d="M160 180 l60 -40 M155 225 l85 -58" stroke="#fff" stroke-width="8" opacity=".7" stroke-linecap="round"/>`;
      return `<ellipse cx="200" cy="350" rx="110" ry="10" fill="#000" opacity=".07"/>${shape}`;
    },
    plant(a, b, c, v) {
      const leaves = v % 3 === 2
        ? Array.from({ length: 7 }, (_, i) => `<path d="M${150 + i * 16} 210 q${-30 + i * 10} 60 ${-20 + i * 8} 130" stroke="${a}" stroke-width="4" fill="none"/>${Array.from({ length: 4 }, (_, j) => `<ellipse cx="${150 + i * 16 + (-10 + i * 3) * (j / 3)}" cy="${235 + j * 28}" rx="11" ry="7" fill="${j % 2 ? c : a}"/>`).join('')}`).join('')
        : v % 3 === 1
          ? Array.from({ length: 9 }, (_, i) => `<path d="M200 230 Q${150 + i * 12} ${150 - (i % 3) * 20} ${110 + i * 22} ${80 + (i % 4) * 25}" stroke="${shade(a, -0.1)}" stroke-width="3" fill="none"/>${Array.from({ length: 3 }, (_, j) => `<circle cx="${(200 + (110 + i * 22)) / 2 + (j - 1) * ((110 + i * 22 - 200) / 4)}" cy="${(230 + 80 + (i % 4) * 25) / 2 + (j - 1) * ((80 + (i % 4) * 25 - 230) / 4)}" r="9" fill="${j % 2 ? a : c}" opacity=".95"/>`).join('')}`).join('')
          : `<path d="M200 235 V120" stroke="${shade(a, -0.3)}" stroke-width="6"/>${[[150, 120, -30], [250, 110, 30], [160, 175, -40], [245, 170, 35], [200, 80, 0], [175, 70, -15], [230, 140, 20]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="48" fill="${a}" transform="rotate(${r} ${x} ${y})"/><path d="M${x} ${y - 40} V${y + 40}" stroke="${shade(a, 0.25)}" stroke-width="3" transform="rotate(${r} ${x} ${y})"/>`).join('')}`;
      const pot = v % 3 === 2
        ? `<path d="M150 150 L200 40 L250 150" stroke="${b}" stroke-width="3" fill="none"/><path d="M140 150 h120 l-14 70 h-92z" fill="${b}"/>`
        : `<path d="M140 235 h120 l-16 110 h-88z" fill="${b}"/><rect x="132" y="228" width="136" height="18" rx="4" fill="${shade(b, -0.12)}"/>`;
      return (v % 3 === 2 ? '' : floor) + (v % 3 === 2 ? pot + leaves : leaves + pot);
    },
    candle(a, b, c, v) {
      const jar = (x, w, h, col, lab) => `<rect x="${x}" y="${345 - h}" width="${w}" height="${h}" rx="10" fill="${col}"/>
        <rect x="${x + 8}" y="${345 - h * 0.65}" width="${w - 16}" height="${h * 0.35}" rx="3" fill="${lab}"/>
        <path d="M${x + w / 2} ${345 - h - 4} v-10" stroke="#3a3a3a" stroke-width="3"/>
        <path d="M${x + w / 2} ${345 - h - 40} c-12 14 -10 26 0 28 c10 -2 12 -14 0 -28z" fill="#F4A340"/><path d="M${x + w / 2} ${345 - h - 30} c-5 7 -4 13 0 14 c4 -1 5 -7 0 -14z" fill="#FFE29A"/>`;
      if (v % 3 === 2) {
        return `${floor}${[[140, 160], [200, 200], [260, 130]].map(([x, h]) => `<rect x="${x - 6}" y="${345 - h}" width="12" height="${h - 40}" rx="5" fill="${b}"/><path d="M${x - 24} 345 q24 -16 48 0 M${x - 8} 305 h16 v40 h-16z" fill="${a}"/><path d="M${x} ${345 - h - 30} c-9 11 -8 20 0 22 c8 -2 9 -11 0 -22z" fill="#F4A340"/>`).join('')}`;
      }
      return `${floor}<circle cx="200" cy="200" r="120" fill="#FFE29A" opacity=".18"/>${jar(110, 70, 120, shade(b, -0.25), a)}${jar(190, 80, 160, b, shade(a, 0.1))}${jar(280, 60, 95, shade(c, 0), a)}`;
    },
    shelf(a, b, c, v) {
      const plank = (y, x = 80, w = 240) => `<rect x="${x}" y="${y}" width="${w}" height="16" rx="3" fill="${a}"/><rect x="${x}" y="${y + 16}" width="${w}" height="5" fill="${shade(a, -0.25)}"/>`;
      if (v % 2 === 1) {
        return `<path d="M110 340 V190 a90 90 0 0 1 180 0 V340Z" fill="none" stroke="${a}" stroke-width="16"/>${plank(250, 110, 180)}
          <rect x="140" y="205" width="30" height="45" rx="12" fill="${b}"/><circle cx="235" cy="232" r="18" fill="${c}"/><rect x="190" y="290" width="44" height="50" rx="6" fill="${shade(c, 0.3)}"/>`;
      }
      return `${plank(150)}${plank(260)}
        <rect x="100" y="95" width="18" height="55" fill="${b}"/><rect x="120" y="105" width="18" height="45" fill="${shade(b, 0.3)}"/><rect x="140" y="100" width="16" height="50" fill="${c}"/>
        <path d="M230 150 c-15 -5 -15 -40 5 -55 h20 c20 15 20 50 5 55z" fill="${shade(c, 0.35)}"/>
        <path d="M245 95 c-10 -30 10 -45 25 -50 M245 95 c0 -25 -20 -35 -35 -35" stroke="${b}" stroke-width="5" fill="none"/>
        <rect x="110" y="215" width="60" height="45" rx="6" fill="${shade(a, 0.3)}"/><circle cx="240" cy="236" r="24" fill="${b}"/><rect x="275" y="200" width="20" height="60" rx="8" fill="${c}"/>`;
    },
    basket(a, b, c, v) {
      const big = `<path d="M110 180 h180 l-18 165 h-144z" fill="${a}"/>
        ${Array.from({ length: 8 }, (_, i) => `<path d="M${112 + i * 2.2} ${190 + i * 20} h${176 - i * 4.4}" stroke="${shade(a, -0.18)}" stroke-width="7"/>`).join('')}
        <rect x="104" y="170" width="192" height="18" rx="6" fill="${shade(a, -0.1)}"/>
        <path d="M120 200 q-28 0 -26 -22 M280 200 q28 0 26 -22" stroke="${b === '#1E1E24' ? b : shade(a, -0.3)}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      const top = v % 2 === 0
        ? `<path d="M140 170 c10 -60 120 -60 120 0" fill="${c}"/><path d="M150 170 c15 -35 90 -35 100 0" fill="${shade(c, 0.25)}"/>`
        : `<path d="M130 172 C140 120 170 115 200 140 C230 110 265 120 270 172Z" fill="${b === '#1E1E24' ? '#8FA58C' : b}"/>`;
      return floor + top + big;
    },
    clock(a, b, c) {
      return `<ellipse cx="200" cy="345" rx="90" ry="10" fill="#000" opacity=".07"/><circle cx="200" cy="190" r="140" fill="${a}"/><circle cx="200" cy="190" r="124" fill="${b}"/>
        ${Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return `<path d="M${200 + Math.cos(t) * 104} ${190 + Math.sin(t) * 104} L${200 + Math.cos(t) * (i % 3 ? 114 : 118)} ${190 + Math.sin(t) * (i % 3 ? 114 : 118)}" stroke="${a === '#1E1E24' ? a : '#1E1E24'}" stroke-width="${i % 3 ? 3 : 7}" stroke-linecap="round"/>`; }).join('')}
        <path d="M200 190 L200 112" stroke="#1E1E24" stroke-width="7" stroke-linecap="round"/><path d="M200 190 L255 218" stroke="#1E1E24" stroke-width="5" stroke-linecap="round"/><path d="M200 190 L150 240" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="200" cy="190" r="8" fill="${c}"/>`;
    },
    throw(a, b, c, v) {
      const tex = v % 2 === 0
        ? Array.from({ length: 10 }, (_, i) => `<path d="M${120 + i * 17} 160 v170" stroke="${shade(a, -0.1)}" stroke-width="9" stroke-dasharray="10 6" opacity=".7"/>`).join('')
        : `<path d="M110 200 h180 M110 260 h180" stroke="${b}" stroke-width="10" opacity=".7"/>`;
      return `${floor}<path d="M100 150 h200 v180 h-200z" fill="${a}" rx="10"/>${tex}
        <path d="M100 150 q100 -40 200 0 v40 q-100 -40 -200 0z" fill="${shade(a, 0.15)}"/>
        <rect x="90" y="300" width="220" height="45" rx="14" fill="${shade(c, 0.1)}"/>
        ${v % 2 ? Array.from({ length: 9 }, (_, i) => `<path d="M${110 + i * 22} 330 v22" stroke="${shade(a, -0.2)}" stroke-width="5" stroke-linecap="round"/>`).join('') : ''}`;
    },
  };

  function svg(type, a, b, c, opts = {}) {
    const v = opts.variant || 0;
    const bg = opts.bg || shade(a, 0.86);
    const inner = (draw[type] || draw.vase)(a, b, c, v);
    return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${bg}"/>${opts.noBg ? '' : `<circle cx="330" cy="70" r="120" fill="#fff" opacity=".35"/>`}${opts.zoom ? `<g transform="translate(200 210) scale(${opts.zoom}) translate(-200 -210)">${inner}</g>` : inner}</svg>`;
  }

  /* Hero / room scenes */
  function room(c1 = '#D9734E', c2 = '#8FA58C', opts = {}) {
    const wall = opts.wall || '#EFE5D8';
    return `<svg viewBox="0 0 600 460" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="${opts.align || 'xMidYMid'} slice" aria-hidden="true">
      <rect width="600" height="460" fill="${wall}"/><rect y="360" width="600" height="100" fill="${shade(wall, -0.08)}"/>
      <path d="M440 0 h120 v250 h-120z" fill="#fff" opacity=".55"/><path d="M500 0 v250 M440 125 h120" stroke="${shade(wall, -0.1)}" stroke-width="6"/>
      <rect x="150" y="70" width="170" height="130" fill="#A9805E"/><rect x="160" y="80" width="150" height="110" fill="#F6F1EB"/>
      <circle cx="210" cy="130" r="26" fill="${c1}"/><path d="M175 190 Q235 110 295 190Z" fill="${c2}"/>
      <rect x="110" y="250" width="290" height="90" rx="26" fill="${shade(c2, -0.1)}"/><rect x="90" y="280" width="330" height="70" rx="22" fill="${c2}"/>
      <rect x="100" y="345" width="12" height="22" fill="#5a4a3a"/><rect x="398" y="345" width="12" height="22" fill="#5a4a3a"/>
      <rect x="140" y="230" width="70" height="60" rx="14" fill="#F2E3D0"/><rect x="300" y="232" width="62" height="58" rx="14" fill="${c1}"/>
      <g transform="translate(470 190)"><path d="M-30 0 h60 l14 52 h-88z" fill="#E9C46A"/><rect x="-3" y="52" width="6" height="110" fill="#1E1E24"/><path d="M-30 170 h60" stroke="#1E1E24" stroke-width="8" stroke-linecap="round"/></g>
      <ellipse cx="300" cy="400" rx="230" ry="34" fill="${shade(c1, 0.55)}"/><ellipse cx="300" cy="400" rx="190" ry="24" fill="none" stroke="${c1}" stroke-width="4" opacity=".6"/>
      <g transform="translate(40 230)"><path d="M10 80 h60 l-8 52 h-44z" fill="#D9734E"/>${[[40, 20, -20], [20, 40, -50], [60, 40, 40], [35, -10, 5], [60, 0, 25]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y + 30}" rx="16" ry="32" fill="#5E7D5A" transform="rotate(${r} ${x} ${y + 30})"/>`).join('')}</g>
    </svg>`;
  }

  const icons = {
    search: '<path d="M21 21l-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
    chev: '<path d="M9 18l6-6-6-6"/>',
    chevL: '<path d="M15 18l-6-6 6-6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
    mail: '<path d="M4 4h16v16H4z"/><path d="M22 6l-10 7L2 6"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    insta: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    pin: '<circle cx="12" cy="12" r="10"/><path d="M10 21l2-9M9 14c1 2 6 2 7-2 1-5-6-6-8-3-1 1-1 3 0 4"/>',
    fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    yt: '<path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z"/><path d="M9.8 15.5l5.7-3.5-5.7-3.5z"/>',
    home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  };
  const icon = (n, s = 20) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n] || ''}</svg>`;

  return { svg, room, icon, shade };
})();
