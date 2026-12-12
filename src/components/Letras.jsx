import { useEffect, useMemo, useRef, useState } from 'react';
import { cleanWord, HEART, LETRAS_ID, MAX, MIN, piecesOf, tierLabel, tierOf, TIERS } from '../data/letras.js';
import { brl } from '../lib/format.js';
import { useShop } from '../ShopContext.jsx';

/* Largura aproximada de cada peça em "em" (as letras reais não têm a mesma largura) */
const WIDTH = { I: 0.34, J: 0.56, M: 0.9, W: 0.94, [HEART]: 0.86 };
const BASE = 46; // tamanho de desenho; a palavra inteira é escalada para caber no cós
const SPAN = 236; // largura útil do cós no desenho
const GAP = 0.14, SPACE = 0.42;
const MAX_SCALE = 0.78; // palavras curtas não passam deste tamanho, para manter a proporção da peça real
const HEART_PATH = 'M0 15C-4 11-19 2-19-7C-19-13-14-17-9-17C-5-17-2-15 0-12C2-15 5-17 9-17C14-17 19-13 19-7C19 2 4 11 0 15Z';

/* Cada peça fica sobre a linha central do cós: x linear, y em parábola (a curva do cós) */
const onBand = x => {
  const t = Math.min(1, Math.max(0, (x - 54) / 292));
  return { y: 100 + 60 * t * (1 - t), a: (Math.atan((60 * (1 - 2 * t)) / 292) * 180) / Math.PI };
};

function layout(word) {
  const chars = [...word];
  const adv = chars.map(ch => (ch === ' ' ? SPACE : (WIDTH[ch] ?? 0.72) + GAP) * BASE);
  const total = adv.reduce((s, a) => s + a, 0) || 1;
  const s = Math.min(MAX_SCALE, SPAN / total);
  let x = 200 - (total * s) / 2;
  return chars.map((ch, i) => {
    const cx = x + (adv[i] * s) / 2;
    x += adv[i] * s;
    return ch === ' ' ? null : { ch, i, x: cx, s, ...onBand(cx) };
  }).filter(Boolean);
}

function Stage({ word }) {
  const ghost = !word;
  const pieces = useMemo(() => layout(word || 'SEU NOME'), [word]);
  return (
    <svg className="lt-svg" viewBox="0 0 400 340" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lt-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4C2" />
          <stop offset=".38" stopColor="#E8C25A" />
          <stop offset=".62" stopColor="#C8972C" />
          <stop offset="1" stopColor="#8A6113" />
        </linearGradient>
        <pattern id="lt-lace" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="4.2" fill="none" stroke="#CB807D" strokeOpacity=".32" strokeWidth="1" />
          <circle cx="9" cy="9" r="1.2" fill="#CB807D" fillOpacity=".3" />
          <circle cx="0" cy="0" r="2.2" fill="#CB807D" fillOpacity=".22" />
          <circle cx="18" cy="18" r="2.2" fill="#CB807D" fillOpacity=".22" />
        </pattern>
        <clipPath id="lt-body"><path d="M52 92Q200 122 348 92L340 128C282 150 232 222 222 300L178 300C168 222 118 150 60 128Z" /></clipPath>
        <filter id="lt-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.4" floodColor="#140007" floodOpacity=".55" />
        </filter>
      </defs>

      <ellipse cx="200" cy="316" rx="120" ry="10" fill="url(#g-floor)" />
      {/* Alças laterais saindo do quadro */}
      <path d="M54 99C30 95 6 89-24 82M346 99C370 95 394 89 424 82" stroke="#140007" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Corpo em renda */}
      <path d="M52 92Q200 122 348 92L340 128C282 150 232 222 222 300L178 300C168 222 118 150 60 128Z" fill="url(#g-noir)" />
      <rect x="40" y="80" width="320" height="230" fill="url(#lt-lace)" clipPath="url(#lt-body)" />
      <path d="M60 128C118 150 168 222 178 300M340 128C282 150 232 222 222 300" stroke="#EDB9B6" strokeOpacity=".6" strokeWidth="4.5" strokeDasharray="0.1 6.5" strokeLinecap="round" fill="none" />
      <path d="M186 292Q200 298 214 292" stroke="#CB807D" strokeOpacity=".35" strokeWidth="1.5" fill="none" />
      {/* Cós onde as letras ficam */}
      <path d="M52 92Q200 122 348 92L344 108Q200 138 56 108Z" fill="#140007" />
      <path d="M54 93Q200 123 346 93" stroke="#EDB9B6" strokeOpacity=".28" strokeWidth="1.2" fill="none" />

      <g className={ghost ? 'lt-word lt-ghost' : 'lt-word'} filter={ghost ? undefined : 'url(#lt-shadow)'}>
        {pieces.map(p => (
          <g key={`${p.i}-${p.ch}`} className="lt-g" style={{ transform: `translate(${p.x}px, ${p.y}px) rotate(${p.a}deg) scale(${p.s})` }}>
            <g className="lt-pop">
              {p.ch === HEART
                ? <path d={HEART_PATH} fill="url(#lt-gold)" stroke="#7A5512" strokeWidth="1.4" />
                : <text y={BASE * 0.36} textAnchor="middle" fontSize={BASE} fontWeight="700" fontFamily="Manrope, system-ui, sans-serif" fill="url(#lt-gold)" stroke="#7A5512" strokeWidth="1.4" paintOrder="stroke">{p.ch}</text>}
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Letras({ initial = '' }) {
  const { add, showCat } = useShop();
  const [word, setWord] = useState(() => cleanWord(initial).word);
  const [hint, setHint] = useState('');
  const inputRef = useRef(null), hintTimer = useRef(0);
  const n = piecesOf(word), tier = tierOf(n), full = n >= MAX;

  const say = msg => { setHint(msg); clearTimeout(hintTimer.current); hintTimer.current = setTimeout(() => setHint(''), 2600); };
  useEffect(() => () => clearTimeout(hintTimer.current), []);

  const update = raw => {
    const { word: w, dropped } = cleanWord(raw);
    setWord(w);
    if (dropped) say(piecesOf(w) >= MAX ? `O limite é de ${MAX} letras.` : 'Temos letras de A a Z e o coração ♥.');
  };
  const addHeart = () => { update(word + HEART); inputRef.current?.focus(); };
  const buy = e => {
    if (!tier) return;
    add(LETRAS_ID, { text: word.trim() }, 1, e.currentTarget);
  };

  const cta = n === 0 ? 'Escreva sua palavra' : n < MIN ? `Mínimo de ${MIN} letras` : 'Adicionar à sacola';

  return (
    <section className="lt" id="letras" aria-labelledby="lt-title">
      <div className="lt-head">
        <h2 id="lt-title">Escreva em <em>ouro</em> na sua lingerie.</h2>
        <p className="lt-lead">Nome, iniciais ou aquela palavra só de vocês dois. Enquanto você digita, as letras se montam na peça.</p>
      </div>

      <div className="lt-stage">
        <Stage word={word.trim()} />
        <span className="lt-tag">Simulação ilustrativa</span>
      </div>

      <div className="lt-field">
        <label htmlFor="lt-word">Sua palavra</label>
        <div className="lt-input">
          <input
            ref={inputRef} id="lt-word" type="text" value={word} onChange={e => update(e.target.value)}
            placeholder="Ex.: AMOR ♥" autoComplete="off" autoCorrect="off" autoCapitalize="characters" spellCheck="false"
            enterKeyHint="done" aria-describedby="lt-meta"
          />
          <button className="lt-heart" type="button" onClick={addHeart} disabled={full} aria-label="Adicionar um coração">♥</button>
        </div>
        <p className="lt-meta" id="lt-meta" aria-live="polite">
          <span><b>{n}</b> de {MAX} letras</span>
          <span className="lt-hint">{hint || `Disponível: A a Z e ${HEART}`}</span>
        </p>
      </div>

      <div className="lt-buy">
        <ul className="lt-tiers" aria-label="Preço por quantidade de letras">
          {TIERS.map(t => (
            <li key={t.from} className={tier === t ? 'on' : undefined}><span>{tierLabel(t)}</span><b>{brl(t.price)}</b></li>
          ))}
        </ul>
        <div className="lt-total">
          <p><small>Total</small><strong aria-live="polite">{tier ? brl(tier.price) : '—'}</strong></p>
          <button className="btn btn-rose" type="button" disabled={!tier} onClick={buy}>{cta}</button>
        </div>
        <a className="lt-pair" href="#vitrine" onClick={() => showCat('lingerie')}>
          <span>Escolha a lingerie para usar com as letras</span>
          <b aria-hidden="true">→</b>
        </a>
      </div>
    </section>
  );
}

