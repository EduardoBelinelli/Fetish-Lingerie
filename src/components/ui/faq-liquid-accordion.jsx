import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { EASE_OUT, reduceMotion } from '../../lib/motion.js';

/* FAQ com busca ao vivo e abertura "líquida".
   - Busca: ignora acentos e maiúsculas; o trecho encontrado é pintado por um marcador que varre da esquerda,
     o contador mostra quantas perguntas batem e as que não batem ficam apagadas (o layout não pula).
   - Abrir: uma onda circular sai do botão "+" e se espalha pela linha; a resposta entra palavra por palavra,
     saindo do desfoque. Tudo em transform, opacity e clip-path. */

const fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/* Uma letra por vez, para que cada posição no texto dobrado corresponda à mesma posição no original */
const foldEach = s => Array.from(s, ch => fold(ch)[0] ?? ch).join('');

function Marked({ text, query, sweep }) {
  if (!query) return text;
  const hay = foldEach(text), parts = [];
  let from = 0, at = hay.indexOf(query);
  while (at !== -1) {
    if (at > from) parts.push(text.slice(from, at));
    parts.push(<mark key={at} className="faq-mark" data-sweep={sweep}>{text.slice(at, at + query.length)}</mark>);
    from = at + query.length;
    at = hay.indexOf(query, from);
  }
  if (from < text.length) parts.push(text.slice(from));
  return parts;
}

function Words({ text, query, sweep }) {
  /* Cada palavra é um span com o próprio atraso; o trecho marcado da busca continua aparecendo dentro dela */
  const words = text.split(' ');
  return words.map((w, i) => (
    <span key={i} className="faq-word" style={{ '--i': Math.min(i, 40) }}>
      <Marked text={w} query={query} sweep={sweep} />{i < words.length - 1 ? ' ' : ''}
    </span>
  ));
}

function ripple(row, btn) {
  if (reduceMotion || !row || !btn) return;
  const r = row.getBoundingClientRect(), b = btn.getBoundingClientRect();
  const x = b.left + b.width / 2 - r.left, y = b.top + b.height / 2 - r.top;
  const R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + 40;
  row.querySelectorAll('[data-wave]').forEach((el, k) => {
    el.animate(
      [
        { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 1 },
        { clipPath: `circle(${R * 0.6}px at ${x}px ${y}px)`, opacity: 0.9, offset: 0.45 },
        { clipPath: `circle(${R}px at ${x}px ${y}px)`, opacity: 0 }
      ],
      { duration: 1100 + k * 250, delay: k * 120, easing: EASE_OUT }
    );
  });
}

export default function FaqLiquidAccordion({ items, defaultOpen = 0, placeholder = 'Busque uma dúvida…', className = '' }) {
  const base = useId();
  const [open, setOpen] = useState(defaultOpen);
  const [raw, setRaw] = useState('');
  const query = fold(raw.trim());
  const rows = useRef([]), btns = useRef([]);

  /* O que bate: na pergunta ou na resposta */
  const hits = useMemo(
    () => items.map(([q, a]) => !query || foldEach(q).includes(query) || foldEach(a).includes(query)),
    [items, query]
  );
  const count = hits.filter(Boolean).length;
  const first = query ? hits.indexOf(true) : -1;

  /* Cada letra digitada ou apagada alterna entre duas animações iguais, e isso recomeça a varredura do marcador */
  const sweepKey = query.length % 2;

  const openRef = useRef(open);
  openRef.current = open;
  const show = i => {
    if (i !== -1 && i !== openRef.current) ripple(rows.current[i], btns.current[i]);
    setOpen(i);
  };
  const toggle = i => show(open === i ? -1 : i);

  /* Ao buscar, abre a primeira pergunta que bate (só quando ela muda, para não reabrir a cada letra) */
  const lastFirst = useRef(-1);
  useEffect(() => {
    if (first === -1 || first === lastFirst.current) { lastFirst.current = first; return; }
    lastFirst.current = first;
    show(first);
  }, [first]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKey = (e, i) => {
    const keys = { ArrowDown: 1, ArrowUp: -1 };
    let to = null;
    if (e.key in keys) to = (i + keys[e.key] + items.length) % items.length;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = items.length - 1;
    if (to === null) return;
    e.preventDefault();
    btns.current[to]?.focus();
  };

  const status = !query
    ? `${items.length} perguntas`
    : count === 0 ? 'Nenhuma pergunta encontrada' : `${count} de ${items.length} perguntas`;

  return (
    <div className={className}>
      {/* Busca */}
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <label className="group relative flex h-14 min-w-0 flex-1 basis-[320px] items-center rounded-full border border-dusty/30 bg-alabaster/[0.04] px-5 transition-[border-color,background-color] duration-200 focus-within:border-dusty focus-within:bg-alabaster/[0.07]">
          <svg viewBox="0 0 24 24" className="mr-3 size-5 shrink-0 text-dusty" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <span className="sr-only">Buscar nas dúvidas frequentes</span>
          <input
            type="search"
            value={raw}
            onChange={e => setRaw(e.target.value)}
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 border-0 bg-transparent text-[16px] text-alabaster outline-none placeholder:text-alabaster/45 [&::-webkit-search-cancel-button]:hidden"
          />
          {raw && (
            <button
              type="button"
              onClick={() => setRaw('')}
              className="ml-2 [display:grid] size-8 shrink-0 place-items-center rounded-full text-alabaster/60 transition-[color,background-color,transform] duration-200 hover:bg-alabaster/10 hover:text-alabaster active:scale-95"
              aria-label="Limpar busca"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          )}
        </label>
        <p className="text-[14px] font-medium tracking-[0.02em] text-dusty-light/80 tabular-nums" role="status" aria-live="polite">
          {status}
        </p>
      </div>

      {/* Perguntas */}
      <div className="border-t border-dusty/25">
        {items.map(([q, a], i) => {
          const isOpen = open === i, hit = hits[i];
          const bid = `${base}-b${i}`, pid = `${base}-p${i}`;
          return (
            <div
              key={q}
              ref={el => (rows.current[i] = el)}
              data-state={isOpen ? 'open' : 'closed'}
              className={`faq-row relative overflow-hidden border-b border-dusty/25 transition-opacity duration-300 ${hit ? '' : 'opacity-30'}`}
            >
              {/* Ondas da abertura: preenchimento rosado e um segundo eco mais claro */}
              <span data-wave aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_160%_at_100%_0%,rgba(203,128,125,0.42),rgba(114,0,38,0.34)_55%,rgba(114,0,38,0.14))] opacity-0" />
              <span data-wave aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dusty-light/[0.10] opacity-0" />

              <h3 className="relative">
                <button
                  ref={el => (btns.current[i] = el)}
                  id={bid}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={pid}
                  onClick={() => toggle(i)}
                  onKeyDown={e => onKey(e, i)}
                  className="group flex min-h-[80px] w-full cursor-pointer items-center justify-between gap-6 py-4 text-left font-serif text-[clamp(20px,2.2vw,26px)] leading-[1.25] tracking-[-0.01em] text-alabaster outline-none transition-colors duration-200 hover:text-dusty-light focus-visible:text-dusty-light"
                >
                  <span><Marked text={q} query={query} sweep={sweepKey} /></span>
                  <span
                    aria-hidden="true"
                    className={`relative [display:grid] size-11 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 group-active:scale-90 group-focus-visible:ring-2 group-focus-visible:ring-dusty-light/60 ${
                      isOpen ? 'border-dusty bg-dusty text-wine' : 'border-dusty/40 text-dusty group-hover:border-dusty'
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className={`size-[18px] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} style={{ transitionTimingFunction: EASE_OUT }} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
              </h3>

              <div
                id={pid}
                role="region"
                aria-labelledby={bid}
                inert={!isOpen}
                className={`relative [display:grid] transition-[grid-template-rows] duration-500 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                style={{ transitionTimingFunction: EASE_OUT }}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="max-w-[68ch] pr-16 pb-7 text-[16px] leading-[1.65] text-alabaster/75 max-[720px]:pr-0">
                    <Words text={a} query={query} sweep={sweepKey} />
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {query && count === 0 && (
        <p className="mt-6 text-[15px] text-alabaster/70">
          Não encontramos “{raw.trim()}”. Chame no WhatsApp que a gente responde.
        </p>
      )}
    </div>
  );
}
