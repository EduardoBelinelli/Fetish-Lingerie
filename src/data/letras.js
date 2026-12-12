/* ========= LETRAS DOURADAS PERSONALIZADAS =========
   Regras da seção "Escreva em ouro". Ajuste aqui:
   - CHARS: peças disponíveis em estoque (cada caractere é uma peça; ♥ é o coração).
   - MIN / MAX: quantidade mínima e máxima de peças numa palavra.
   - TIERS: preço pela quantidade de peças (espaços não contam). */
export const LETRAS_ID = 'pingentes-letra-dourados';
export const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ♥';
export const HEART = '♥';
export const MIN = 2;
export const MAX = 16;
export const TIERS = [
  { from: 2, to: 4, price: 24.9 },
  { from: 5, to: 8, price: 29.9 },
  { from: 9, to: 10, price: 34.9 },
  { from: 11, to: Infinity, price: 39.9 }
];

const ALLOWED = new Set([...CHARS, ' ']);

/* Deixa só o que existe em peça: maiúsculas sem acento (Ã → A, Ç → C), ♥ e espaços simples.
   Para no limite de MAX peças. Devolve também se algo foi descartado, para avisar a cliente. */
export const cleanWord = raw => {
  const up = String(raw).replace(/[\uFE0E\uFE0F]/g, '').replace(/[❤♡💗💖💕💘💝❣]/gu, HEART).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
  let out = '', pieces = 0, dropped = false;
  for (const ch of up) {
    if (!ALLOWED.has(ch)) { dropped = true; continue; }
    if (ch === ' ') { if (out && !out.endsWith(' ')) out += ' '; continue; }
    if (pieces >= MAX) { dropped = true; break; }
    out += ch; pieces++;
  }
  return { word: out.replace(/^ +/, ''), dropped };
};

export const piecesOf = word => [...String(word || '')].filter(ch => ch !== ' ').length;
export const tierOf = n => (n < MIN ? null : TIERS.find(t => n >= t.from && n <= t.to) || null);
export const priceOfWord = word => tierOf(piecesOf(word))?.price ?? null;
export const tierLabel = t => (t.to === Infinity ? `Mais de ${t.from - 1} letras` : `${t.from} a ${t.to} letras`);
