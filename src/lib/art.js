/* Ilustrações dos produtos em SVG (marcação estática, sem dados do usuário).
   Os gradientes url(#g-*) ficam em <SvgDefs />. */
const F = t => `url(#g-${t})`;
const C = { amar: '#720026', rose: '#CB807D', noir: '#2A000E', alab: '#CFCFD6' };
const L = t => (t === 'amar' || t === 'noir' ? '#EDB9B6' : '#720026');
const sh = (y, rx) => `<ellipse cx="100" cy="${y}" rx="${rx}" ry="7" fill="url(#g-floor)"/>`;
const hi = d => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>`;
const lace = (d, t) => `<path d="${d}" fill="none" stroke="${L(t)}" stroke-width="3.5" stroke-dasharray="0.5 6" stroke-linecap="round"/>`;
const mono = (x, y, s, fill) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="${s}" fill="${fill}">A</text>`;

const feather = t => {
  let d = '';
  for (let i = 0; i <= 26; i++) {
    const s = 0.12 + (i / 26) * 0.86;
    const px = 58 + 100 * s, py = 178 - 152 * s;
    const len = 30 * Math.sin(Math.PI * Math.min(1, s * 1.1)) + 5;
    const nx = 0.835, ny = 0.549, dx = 0.549 * len * 0.55, dy = -0.835 * len * 0.55;
    d += `M${px.toFixed(1)} ${py.toFixed(1)}L${(px + nx * len + dx).toFixed(1)} ${(py + ny * len + dy).toFixed(1)}`;
    d += `M${px.toFixed(1)} ${py.toFixed(1)}L${(px - nx * len + dx).toFixed(1)} ${(py - ny * len + dy).toFixed(1)}`;
  }
  return `${sh(184, 44)}<path d="${d}" stroke="${F(t)}" stroke-width="3" stroke-linecap="round" opacity=".95"/><path d="M52 186 C80 140 120 80 162 20" fill="none" stroke="${C[t === 'alab' ? 'amar' : t]}" stroke-width="3" stroke-linecap="round"/>`;
};
const cube = (x, y, s, top, left, right, pip) => {
  const pips = [[x + s, y], [x + s * 0.32, y + s * 0.62], [x + s * 0.68, y + s * 0.95], [x + s * 1.3, y + s * 0.6], [x + s * 1.5, y + s * 0.75], [x + s * 1.7, y + s * 0.9]];
  return `<path d="M${x} ${y}L${x + s} ${y - s / 2}L${x + 2 * s} ${y}L${x + s} ${y + s / 2}Z" fill="${top}"/>
  <path d="M${x} ${y}L${x + s} ${y + s / 2}L${x + s} ${y + 1.5 * s}L${x} ${y + s}Z" fill="${left}"/>
  <path d="M${x + s} ${y + s / 2}L${x + 2 * s} ${y}L${x + 2 * s} ${y + s}L${x + s} ${y + 1.5 * s}Z" fill="${right}"/>
  ${pips.map(([a, b]) => `<ellipse cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" rx="3.6" ry="2.6" fill="${pip}"/>`).join('')}`;
};

const ART = {
  bra: t => `${sh(160, 66)}
    <path d="M68 76 L76 28 M132 76 L124 28" stroke="${C[t]}" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M28 112 C32 72 78 60 100 94 C96 124 58 134 28 112Z" fill="${F(t)}"/>
    <path d="M172 112 C168 72 122 60 100 94 C104 124 142 134 172 112Z" fill="${F(t)}"/>
    <path d="M28 112 C58 134 142 134 172 112 L174 128 C142 150 58 150 26 128Z" fill="${C[t]}"/>
    ${lace('M32 108 C38 76 78 66 98 94 M168 108 C162 76 122 66 102 94', t)}
    ${hi('M46 100 C54 86 70 80 84 85')}
    <circle cx="100" cy="102" r="5" fill="${L(t)}"/>`,
  body: t => `${sh(186, 40)}
    <path d="M70 30 C76 62 88 82 100 88 C112 82 124 62 130 30 C140 64 146 92 140 116 C136 136 128 150 116 160 L106 178 L94 178 L84 160 C72 150 64 136 60 116 C54 92 60 64 70 30Z" fill="${F(t)}"/>
    ${lace('M70 30 C76 62 88 82 100 88 C112 82 124 62 130 30', t)}
    <path d="M62 118 C80 130 120 130 138 118" stroke="${L(t)}" stroke-opacity=".6" stroke-width="2" fill="none"/>
    ${hi('M76 62 C73 86 72 104 76 132')}`,
  robe: t => `${sh(188, 60)}
    <path d="M64 30 L136 30 L178 78 L156 98 L144 84 L150 180 L50 180 L56 84 L44 98 L22 78Z" fill="${F(t)}"/>
    <path d="M64 30 L100 96 L136 30" fill="none" stroke="${L(t)}" stroke-width="3"/>
    <path d="M100 96 L100 180" stroke="${L(t)}" stroke-opacity=".35" stroke-width="2"/>
    <path d="M54 114 L146 114" stroke="${L(t)}" stroke-width="7"/>
    <path d="M100 114 L88 150 M100 114 L114 154" stroke="${L(t)}" stroke-width="5" stroke-linecap="round"/>
    ${hi('M70 44 L62 168')}`,
  stockings: t => `${sh(186, 56)}
    <g transform="rotate(-7 78 100)"><path d="M58 22 L96 22 L93 118 C91 146 96 160 100 172 C96 180 74 182 70 174 C66 160 64 140 64 118Z" fill="${F(t)}" fill-opacity=".9"/><rect x="57" y="22" width="40" height="16" fill="${C[t === 'alab' ? 'rose' : 'amar']}"/>${lace('M60 40 L94 40', t)}</g>
    <g transform="rotate(7 122 100)"><path d="M104 22 L142 22 L139 118 C137 146 142 160 146 172 C142 180 120 182 116 174 C112 160 110 140 110 118Z" fill="${F(t)}" fill-opacity=".9"/><rect x="103" y="22" width="40" height="16" fill="${C[t === 'alab' ? 'rose' : 'amar']}"/>${lace('M106 40 L140 40', t)}</g>
    <path d="M66 22 L62 4 M88 22 L90 4 M112 22 L110 4 M134 22 L138 4" stroke="${C[t === 'alab' ? 'rose' : 'amar']}" stroke-width="3"/>`,
  bullet: t => `${sh(182, 46)}
    <g transform="rotate(-28 100 100)">
    <rect x="78" y="34" width="44" height="132" rx="22" fill="${F(t)}"/>
    <rect x="78" y="118" width="44" height="6" fill="${C[t === 'alab' ? 'rose' : t]}" opacity=".6"/>
    <circle cx="100" cy="142" r="5" fill="${L(t)}"/>
    <rect x="86" y="46" width="8" height="62" rx="4" fill="#fff" opacity=".35"/></g>`,
  suction: t => `${sh(184, 50)}
    <g transform="rotate(-18 100 104)">
    <path d="M100 26 C140 26 150 70 146 110 C142 150 124 176 100 176 C76 176 58 150 54 110 C50 70 60 26 100 26Z" fill="${F(t)}"/>
    <ellipse cx="100" cy="48" rx="16" ry="10" fill="#2A000E" opacity=".75"/>
    <ellipse cx="100" cy="48" rx="16" ry="10" fill="none" stroke="${L(t)}" stroke-width="2"/>
    <circle cx="100" cy="122" r="8" fill="none" stroke="${L(t)}" stroke-width="2.5"/>
    <path d="M96 122 h8 M100 118 v8" stroke="${L(t)}" stroke-width="2"/>
    ${hi('M70 72 C66 92 66 112 72 134')}</g>`,
  wand: t => `${sh(186, 40)}
    <rect x="86" y="88" width="28" height="94" rx="14" fill="${F(t)}"/>
    <rect x="90" y="80" width="20" height="16" rx="6" fill="${C[t === 'alab' ? 'amar' : 'noir']}"/>
    <circle cx="100" cy="54" r="38" fill="${F(t)}"/>
    ${hi('M76 40 A30 30 0 0 1 104 22')}
    <circle cx="100" cy="130" r="4" fill="${L(t)}"/><circle cx="100" cy="146" r="4" fill="${L(t)}"/>`,
  egg: t => `${sh(176, 66)}
    <path d="M84 56 C110 56 124 94 124 120 C124 146 106 162 84 162 C62 162 44 146 44 120 C44 94 58 56 84 56Z" fill="${F(t)}"/>
    ${hi('M60 98 C56 112 56 124 60 138')}
    <rect x="132" y="98" width="34" height="62" rx="14" fill="${F('noir')}"/>
    <circle cx="149" cy="118" r="7" fill="none" stroke="#EDB9B6" stroke-width="2.5"/><circle cx="149" cy="142" r="3" fill="#EDB9B6"/>
    <path d="M140 84 Q149 76 158 84 M134 74 Q149 62 164 74" stroke="${C[t]}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  bottle: t => `${sh(186, 42)}
    <path d="M108 22 L126 22 L126 28 L108 28Z" fill="#2A000E"/>
    <rect x="92" y="16" width="16" height="16" rx="3" fill="#2A000E"/>
    <rect x="88" y="30" width="24" height="20" rx="4" fill="#4A0A20"/>
    <path d="M70 64 C70 54 80 50 100 50 C120 50 130 54 130 64 L130 168 C130 176 124 180 116 180 L84 180 C76 180 70 176 70 168Z" fill="${F(t)}"/>
    <rect x="78" y="96" width="44" height="54" rx="4" fill="#F4F4F6"/>
    ${mono(100, 122, 18, '#720026')}
    <path d="M88 132 h24 M91 140 h18" stroke="#720026" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="75" y="60" width="7" height="104" rx="3.5" fill="#fff" opacity=".35"/>`,
  candle: t => `<ellipse cx="100" cy="62" rx="46" ry="42" fill="url(#g-glow)"/>${sh(186, 56)}
    <path d="M100 38 C109 52 111 60 100 72 C89 60 91 52 100 38Z" fill="url(#g-rose)"/>
    <path d="M100 72 L100 88" stroke="#2A000E" stroke-width="2.5"/>
    <path d="M54 94 L54 164 C54 174 76 180 100 180 C124 180 146 174 146 164 L146 94Z" fill="${F(t)}"/>
    <ellipse cx="100" cy="94" rx="46" ry="12" fill="${C[t]}"/>
    <ellipse cx="100" cy="94" rx="38" ry="8" fill="#F4F4F6" opacity=".75"/>
    <rect x="70" y="122" width="60" height="32" rx="3" fill="#720026"/>
    ${mono(100, 144, 20, '#EDB9B6')}
    <rect x="60" y="104" width="7" height="62" rx="3.5" fill="#fff" opacity=".3"/>`,
  tube: t => `${sh(184, 44)}
    <g transform="rotate(-14 100 100)">
    <path d="M70 32 L130 32 L124 152 L76 152Z" fill="${F(t)}"/>
    <path d="M68 22 L132 22 L130 36 L70 36Z" fill="${C[t === 'alab' ? 'rose' : t]}"/>
    <path d="M72 28 h56" stroke="${L(t)}" stroke-width="1.5" stroke-dasharray="3 3"/>
    <rect x="84" y="150" width="32" height="26" rx="5" fill="#2A000E"/>
    ${mono(100, 100, 22, L(t))}
    <path d="M88 114 h24 M91 122 h18" stroke="${L(t)}" stroke-width="2" stroke-linecap="round"/>
    <rect x="78" y="42" width="7" height="100" rx="3.5" fill="#fff" opacity=".3"/></g>`,
  perfume: t => `${sh(188, 58)}
    <rect x="88" y="40" width="24" height="26" rx="3" fill="#2A000E"/>
    <circle cx="100" cy="32" r="17" fill="url(#g-rose)"/>
    <path d="M60 66 L140 66 L150 94 L150 168 C150 176 144 180 136 180 L64 180 C56 180 50 176 50 168 L50 94Z" fill="url(#g-alab)" opacity=".92"/>
    <path d="M54 110 L146 110 L146 168 C146 174 142 176 136 176 L64 176 C58 176 54 174 54 168Z" fill="${F(t)}"/>
    ${mono(100, 150, 28, L(t))}
    <rect x="60" y="72" width="8" height="98" rx="4" fill="#fff" opacity=".5"/>`,
  cuffs: t => `${sh(170, 72)}
    <circle cx="62" cy="116" r="28" fill="none" stroke="${F(t)}" stroke-width="15"/>
    <circle cx="62" cy="116" r="28" fill="none" stroke="${L(t)}" stroke-width="15" stroke-dasharray="1 4" stroke-opacity=".35"/>
    <circle cx="140" cy="98" r="28" fill="none" stroke="${F(t)}" stroke-width="15"/>
    <circle cx="140" cy="98" r="28" fill="none" stroke="${L(t)}" stroke-width="15" stroke-dasharray="1 4" stroke-opacity=".35"/>
    <ellipse cx="98" cy="110" rx="7" ry="4.5" fill="none" stroke="#B4B4BE" stroke-width="3"/>
    <ellipse cx="106" cy="106" rx="7" ry="4.5" fill="none" stroke="#8E8E99" stroke-width="3"/>`,
  mask: t => `${sh(158, 70)}
    <path d="M24 94 C10 98 8 122 16 134 M176 94 C190 98 194 126 184 140" stroke="${C[t === 'alab' ? 'rose' : t]}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M26 96 C52 64 86 72 100 88 C114 72 148 64 174 96 C160 130 124 132 100 116 C76 132 40 130 26 96Z" fill="${F(t)}"/>
    ${lace('M32 98 C56 72 86 78 100 92 C114 78 144 72 168 98', t)}
    ${hi('M50 92 C62 82 74 82 84 88')}`,
  crop: t => `${sh(186, 52)}
    <path d="M44 172 L150 46" stroke="#2A000E" stroke-width="7" stroke-linecap="round"/>
    <path d="M44 172 L70 141" stroke="${F(t)}" stroke-width="18" stroke-linecap="round"/>
    <circle cx="74" cy="136" r="8" fill="${L(t)}"/>
    <path d="M148 46 L176 20 L186 34 L160 56Z" fill="${F(t)}"/>`,
  feather,
  ring: t => `${sh(178, 56)}
    <circle cx="94" cy="114" r="44" fill="none" stroke="${F(t)}" stroke-width="20"/>
    ${hi('M60 90 A44 44 0 0 1 98 70')}
    <g transform="rotate(-22 124 68)"><rect x="104" y="54" width="46" height="28" rx="14" fill="url(#g-rose)"/><rect x="110" y="60" width="16" height="5" rx="2.5" fill="#fff" opacity=".45"/></g>`,
  boxer: t => `${sh(174, 66)}
    <path d="M44 54 L156 54 L164 150 L112 160 L100 120 L88 160 L36 150Z" fill="${F(t)}"/>
    <rect x="42" y="40" width="116" height="20" rx="4" fill="${t === 'noir' ? '#720026' : '#2A000E'}"/>
    <path d="M50 50 h100" stroke="${L(t)}" stroke-width="2" stroke-dasharray="6 4"/>
    <path d="M100 62 L100 120" stroke="${L(t)}" stroke-opacity=".4" stroke-width="2"/>
    ${hi('M56 68 L50 140')}`,
  box: t => `${sh(184, 70)}
    <path d="M40 82 L100 106 L100 176 L40 152Z" fill="${F(t)}"/>
    <path d="M160 82 L100 106 L100 176 L160 152Z" fill="${t === 'rose' ? '#9C5552' : t === 'alab' ? '#B4B4BE' : '#4A0018'}"/>
    <path d="M40 82 L100 58 L160 82 L100 106Z" fill="${F(t)}"/><path d="M40 82 L100 58 L160 82 L100 106Z" fill="#fff" opacity=".2"/>
    <path d="M70 70 L130 94 L130 164 M130 70 L70 94 L70 164" fill="none" stroke="${L(t)}" stroke-width="7"/>
    <path d="M100 82 C82 58 66 66 84 80Z M100 82 C118 58 134 66 116 80Z" fill="${L(t)}"/>
    <circle cx="100" cy="82" r="6" fill="${L(t)}"/>`,
  dice: () => `${sh(170, 70)}
    ${cube(28, 102, 40, '#FFFFFF', '#E6E6E9', '#C4C4CC', '#720026')}
    ${cube(98, 84, 38, '#EDB9B6', '#CB807D', '#9C5552', '#2A000E')}`
};

/** Conteúdo interno do <svg class="art"> para um tipo de produto e um tom. */
export const artInner = (kind, tone = 'amar') => (ART[kind] || ART.box)(tone);
