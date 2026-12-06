import { useCallback, useEffect, useRef, useState } from 'react';
import { BANNERS } from '../data/banners.js';
import { brl } from '../lib/format.js';
import { EASE_IN_OUT, EASE_OUT, reduceMotion } from '../lib/motion.js';
import { useShop } from '../ShopContext.jsx';
import Art from './Art.jsx';

const N = BANNERS.length;
const imgSrc = path => `${import.meta.env.BASE_URL}${path}`;

const IconDiag = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M7 7l10 10M17 9v8H9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Silk() {
  return (
    <svg className="hb-silk" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M-40 640 C240 520 520 760 820 620 S1300 520 1480 480 L1480 640 C1260 700 1060 780 820 800 S240 760 -40 840Z" fill="url(#g-amar)" opacity=".28" />
      <path d="M-40 760 C300 660 600 900 960 760 S1320 700 1480 680 L1480 940 L-40 940Z" fill="url(#g-alab)" opacity=".2" />
      <path d="M-40 840 C340 780 700 940 1060 840 S1360 820 1480 810 L1480 940 L-40 940Z" fill="url(#g-noir)" opacity=".16" />
    </svg>
  );
}

/* Arte pronta: inteira no computador e no tablet deitado; no celular e no tablet em pé, versão vertical (se houver) ou recorte em focus */
const MOBILE = '(max-width: 720px), (max-width: 1100px) and (orientation: portrait)';
const setRatio = e => e.currentTarget.style.setProperty('--ar', e.currentTarget.naturalWidth / e.currentTarget.naturalHeight);

/* Acompanha a largura da tela para trocar o texto alternativo junto com a arte */
function useMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(MOBILE).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE), on = () => setMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return mobile;
}

function ArtImage({ b }) {
  const mobile = useMobile();
  const alt = mobile && b.imageMobile ? (b.altMobile || b.alt) : b.alt;
  const source = b.imageMobile && <source media={MOBILE} srcSet={imgSrc(b.imageMobile)} />;
  return (
    <>
      {/* Mesma imagem, desfocada, para preencher as bordas no tablet em pé (sem download extra) */}
      {b.imageMobile && <picture>{source}<img className="hb-fill" src={imgSrc(b.image)} alt="" aria-hidden="true" /></picture>}
      <picture>
        {source}
        <img className="hb-art" src={imgSrc(b.image)} alt={alt || ''} style={{ '--focus': b.focus || '50% 50%', '--pos': b.artPos || '50% 50%' }} onLoad={setRatio} />
      </picture>
    </>
  );
}

/* Fundo do banner: arte pronta, foto da cliente ou a ilustração do produto sobre seda */
function Visual({ b }) {
  if (b.mode === 'art') return <ArtImage b={b} />;
  if (b.image) return <img src={imgSrc(b.image)} alt="" />;
  return <><Silk /><div className="hb-obj"><Art kind={b.art} tone={b.tone} /></div></>;
}

export default function Hero() {
  const { showCat, showAud, quickAdd } = useShop();
  const [cur, setCur] = useState(0);
  const [incoming, setIncoming] = useState(null);
  const busy = useRef(false);
  const heroRef = useRef(null), nextRef = useRef(null), slideRefs = useRef([]);

  /* Altura = tela inteira menos a faixa de avisos e o cabeçalho */
  useEffect(() => {
    const bar = document.querySelector('.bar'), top = document.querySelector('.top');
    const set = () => heroRef.current?.style.setProperty('--chrome', `${(bar?.offsetHeight || 0) + (top?.offsetHeight || 0)}px`);
    set();
    const ro = new ResizeObserver(set);
    if (bar) ro.observe(bar);
    if (top) ro.observe(top);
    return () => ro.disconnect();
  }, []);

  /* Clique: o próximo banner cresce a partir do círculo até cobrir a tela.
     Teclado: troca instantânea, sem animação. */
  const go = useCallback((target, instant = false) => {
    if (busy.current) return;
    const to = (target + N) % N;
    if (to === cur) return;
    if (instant) { setCur(to); return; }
    const el = slideRefs.current[to];
    busy.current = true;
    setIncoming(to);
    let anim;
    if (reduceMotion) {
      anim = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease' });
    } else {
      const hr = heroRef.current.getBoundingClientRect(), br = nextRef.current.getBoundingClientRect();
      const cx = br.left + br.width / 2 - hr.left, cy = br.top + br.height / 2 - hr.top, r0 = br.width / 2;
      const R = Math.hypot(Math.max(cx, hr.width - cx), Math.max(cy, hr.height - cy));
      anim = el.animate(
        [{ clipPath: `circle(${r0}px at ${cx}px ${cy}px)` }, { clipPath: `circle(${R}px at ${cx}px ${cy}px)` }],
        { duration: 900, easing: EASE_IN_OUT }
      );
      el.querySelector('.hb-zoom')?.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 1100, easing: EASE_OUT });
    }
    anim.onfinish = () => { setCur(to); setIncoming(null); busy.current = false; };
  }, [cur]);

  const onKey = e => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, true); }
  };

  const cta = b => {
    const c = b.cta;
    if (c.add) return <button className="hb-cta" type="button" onClick={e => quickAdd(c.add, e.currentTarget)}>{c.label}</button>;
    const onClick = c.cat ? () => showCat(c.cat) : c.aud ? () => showAud(c.aud) : undefined;
    return <a className="hb-cta" href={c.href || '#vitrine'} onClick={onClick}>{c.label}</a>;
  };

  const peek = BANNERS[(cur + 1) % N];
  /* A prévia mostra a mesma arte que o aparelho vai exibir: vertical no celular e no tablet em pé */
  const mobile = useMobile();
  const peekVertical = mobile && !!peek.imageMobile;
  const peekSrc = peekVertical ? peek.imageMobile : peek.image;
  const frame = (peekVertical ? peek.peekMobile : peek.peek) || { pos: peek.focus || '50% 50%', origin: peek.focus || '50% 50%' };
  /* Na arte pronta o círculo sai de cima das modelos: desce no computador, sobe no celular com arte vertical */
  const peekLow = BANNERS[cur].mode === 'art';
  const peekTop = peekLow && !!BANNERS[cur].imageMobile;

  return (
    <section className={`hb${peekLow ? ' peek-low' : ''}${peekTop ? ' peek-top' : ''}`} id="inicio" ref={heroRef} tabIndex={0} aria-roledescription="carrossel" aria-label="Destaques da loja" onKeyDown={onKey}>
      {BANNERS.map((b, i) => {
        const H = i === 0 ? 'h1' : 'h2';
        const active = i === cur, entering = i === incoming, isArt = b.mode === 'art';
        const Bg = isArt ? 'a' : 'div';
        return (
          <article
            key={b.id}
            ref={el => { slideRefs.current[i] = el; }}
            className={`hb-slide ink-${b.ink}${isArt ? ' is-art' : ''}${isArt && b.imageMobile ? ' has-mobile' : ''}${active ? ' on' : ''}${entering ? ' in' : ''}${active && incoming !== null ? ' out' : ''}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${N}: ${b.name}`}
            inert={!active && !entering}
          >
            <Bg className={`hb-bg f-${b.field}`} {...(isArt ? { href: b.href || '#vitrine' } : {})}>
              <div className="hb-zoom"><Visual b={b} /></div>
              <div className="hb-scrim" />
            </Bg>
            <div className="hb-grid">
              <p className="hb-kicker">{b.kicker[0]}<br />{b.kicker[1]}</p>
              <div className="hb-head">
                <H className="hb-title">{b.headline}</H>
                {b.promo && <p className="hb-price"><s>de {brl(b.promo.was)}</s><span>por</span><strong>{brl(b.promo.now)}</strong></p>}
                {cta(b)}
              </div>
              <p className="hb-name">{b.name}</p>
              <p className="hb-text">{b.text}</p>
              <a className="hb-scroll" href="#categorias">Role para explorar <IconDiag size={16} /></a>
            </div>
          </article>
        );
      })}

      <button ref={nextRef} className={`hb-next${incoming !== null ? ' busy' : ''}`} type="button" onClick={() => go(cur + 1)} aria-label={`Abrir próximo destaque: ${peek.name}`}>
        <span key={peek.id} className={`hb-peek f-${peek.field}`}>
          {peekSrc
            ? <img className={peek.mode === 'art' ? 'peek-zoom' : undefined} src={imgSrc(peekSrc)} alt="" style={{ objectPosition: frame.pos, transformOrigin: frame.origin, '--z': frame.zoom || 1.8 }} />
            : <Art kind={peek.art} tone={peek.tone} />}
        </span>
        <span className="hb-arrow" aria-hidden="true"><IconDiag /></span>
      </button>
    </section>
  );
}
