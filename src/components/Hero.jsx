import { useCallback, useEffect, useRef, useState } from 'react';
import { BANNERS } from '../data/banners.js';
import { brl } from '../lib/format.js';
import { EASE_IN_OUT, EASE_OUT, reduceMotion } from '../lib/motion.js';
import { useShop } from '../ShopContext.jsx';
import Art from './Art.jsx';

const N = BANNERS.length;
const AUTOPLAY_MS = 4000;
/* Ordem do revezamento; todas partem do preview */
const TRANSITIONS = ['circle', 'morph', 'radial', 'expand'];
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

/* Arte pronta: sempre inteira. No celular e no tablet em pé usa a versão vertical (se houver) */
const MOBILE = '(max-width: 720px), (max-width: 1100px) and (orientation: portrait)';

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

/* Medidas da arte para o CSS: proporção da imagem (--ear) e fração ocupada pela arte original (--fw, --fh).
   Sem extensão, a arte original inteira é a "parte que precisa aparecer" (fração 1) */
const fitVars = (ext, sfx) => ext
  ? { [`--ear-${sfx}`]: ext.size[0] / ext.size[1], [`--fw-${sfx}`]: ext.keep[0] / ext.size[0], [`--fh-${sfx}`]: ext.keep[1] / ext.size[1] }
  : {};
const setRatio = e => e.currentTarget.style.setProperty('--nat', e.currentTarget.naturalWidth / e.currentTarget.naturalHeight);

function ArtImage({ b }) {
  const mobile = useMobile();
  const alt = mobile && b.imageMobile ? (b.altMobile || b.alt) : b.alt;
  const desk = b.imageExt?.src || b.image, mob = b.imageMobileExt?.src || b.imageMobile;
  const source = mob && <source media={MOBILE} srcSet={imgSrc(mob)} />;
  const vars = { '--focus': b.focus || '50% 50%', ...fitVars(b.imageExt, 'd'), ...fitVars(b.imageMobileExt, 'm') };
  return (
    <>
      {/* mesma arte, desfocada, preenche a sobra quando a tela tem outra proporção (o navegador baixa o arquivo uma vez só) */}
      <picture aria-hidden="true">
        {source}
        <img className="hb-fill" src={imgSrc(desk)} alt="" />
      </picture>
      <picture>
        {source}
        <img className="hb-art" src={imgSrc(desk)} alt={alt || ''} style={vars} onLoad={setRatio} />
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

  /* Altura máxima = tela inteira menos o cabeçalho e a faixa de avisos, que fica logo abaixo do banner:
     assim banner e faixa cabem na primeira tela */
  useEffect(() => {
    const bar = document.querySelector('.bar'), top = document.querySelector('.top');
    const set = () => heroRef.current?.style.setProperty('--chrome', `${(bar?.offsetHeight || 0) + (top?.offsetHeight || 0)}px`);
    set();
    const ro = new ResizeObserver(set);
    if (bar) ro.observe(bar);
    if (top) ro.observe(top);
    return () => ro.disconnect();
  }, []);

  /* Troca de banner. Clique no preview ou passagem automática: as quatro transições se revezam,
     e todas nascem do círculo do preview. Teclado: troca instantânea, sem animação. */
  const turn = useRef(0);
  const go = useCallback((target, instant = false) => {
    if (busy.current) return;
    const to = (target + N) % N;
    if (to === cur) return;
    if (instant) { setCur(to); return; }
    const el = slideRefs.current[to], out = slideRefs.current[cur];
    const zoom = from => el.querySelector('.hb-zoom')?.animate([{ transform: `scale(${from})` }, { transform: 'scale(1)' }], { duration: 1100, easing: EASE_OUT });
    const kind = TRANSITIONS[turn.current++ % TRANSITIONS.length];
    busy.current = true;
    setIncoming(to);

    /* Geometria do preview dentro do banner: centro (cx, cy), raio r0 e caixa (t, r, b, l) */
    const hr = heroRef.current.getBoundingClientRect(), br = nextRef.current.getBoundingClientRect();
    const W = hr.width, H = hr.height, has = br.width > 0;
    const cx = has ? br.left + br.width / 2 - hr.left : W / 2, cy = has ? br.top + br.height / 2 - hr.top : H / 2;
    const r0 = has ? br.width / 2 : 0;
    const corners = [[0, 0], [W, 0], [0, H], [W, H]];
    const R = Math.max(...corners.map(([x, y]) => Math.hypot(x - cx, y - cy)));
    const px = v => `${v.toFixed(1)}px`;

    let anim, outAnim;
    if (reduceMotion) {
      anim = el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease' });
    } else if (kind === 'morph') {
      /* O círculo do preview estica até virar o banner inteiro */
      const t = cy - r0, l = cx - r0, r = W - (cx + r0), b = H - (cy + r0);
      anim = el.animate(
        [{ clipPath: `inset(${px(t)} ${px(r)} ${px(b)} ${px(l)} round ${px(r0)})` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }],
        { duration: 950, easing: EASE_IN_OUT }
      );
      zoom(1.08);
    } else if (kind === 'radial') {
      /* Ponteiro de relógio: o novo banner é revelado girando em volta do preview, começando de cima */
      const SEG = 24, STEPS = 36, B = 2 * R;
      const fan = deg => {
        const pts = [[cx, cy]];
        for (let i = 0; i <= SEG; i++) {
          const a = ((-90 + (deg * i) / SEG) * Math.PI) / 180;
          pts.push([cx + Math.cos(a) * B, cy + Math.sin(a) * B]);
        }
        return `polygon(${pts.map(([x, y]) => `${px(x)} ${px(y)}`).join(', ')})`;
      };
      anim = el.animate(Array.from({ length: STEPS + 1 }, (_, k) => ({ clipPath: fan((360 * k) / STEPS) })), { duration: 1000, easing: EASE_IN_OUT });
      zoom(1.1);
    } else if (kind === 'expand') {
      /* O próximo banner sai de dentro do preview, em miniatura e redondo, e cresce até ocupar tudo; o atual recua */
      const s0 = Math.min(1, (2 * r0) / Math.min(W, H)) || 0.2;
      const rEnd = Math.hypot(W, H) / 2 + 1;
      anim = el.animate(
        [
          { transformOrigin: '50% 50%', transform: `translate(${px(cx - W / 2)}, ${px(cy - H / 2)}) scale(${s0})`, clipPath: `circle(${px(r0 / s0)} at 50% 50%)` },
          { transformOrigin: '50% 50%', transform: 'translate(0px, 0px) scale(1)', clipPath: `circle(${px(rEnd)} at 50% 50%)` },
        ],
        { duration: 1000, easing: EASE_IN_OUT }
      );
      const origin = `${px(cx)} ${px(cy)}`;
      outAnim = out?.animate(
        [{ transformOrigin: origin, transform: 'scale(1)', filter: 'brightness(1)' }, { transformOrigin: origin, transform: 'scale(.94)', filter: 'brightness(.7)' }],
        { duration: 1000, easing: EASE_IN_OUT, fill: 'forwards' }
      );
    } else {
      /* Círculo: o próximo cresce a partir do preview */
      anim = el.animate(
        [{ clipPath: `circle(${px(r0)} at ${px(cx)} ${px(cy)})` }, { clipPath: `circle(${px(R)} at ${px(cx)} ${px(cy)})` }],
        { duration: 900, easing: EASE_IN_OUT }
      );
      zoom(1.12);
    }
    anim.onfinish = () => {
      setCur(to); setIncoming(null); busy.current = false;
      /* o banner que saiu fica escondido atrás do novo; só então volta à posição */
      if (outAnim) setTimeout(() => outAnim.cancel(), 50);
    };
  }, [cur]);

  /* Passa sozinho a cada AUTOPLAY_MS. Pausa com a aba em segundo plano, com o banner fora da tela
     e enquanto alguém navega nele pelo teclado (foco visível dentro do banner). */
  const [visible, setVisible] = useState(true);
  const [pageShown, setPageShown] = useState(!document.hidden);
  const [kbFocus, setKbFocus] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (heroRef.current) io.observe(heroRef.current);
    const vis = () => setPageShown(!document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);
  useEffect(() => {
    if (!visible || !pageShown || kbFocus || incoming !== null) return undefined;
    const t = setTimeout(() => go(cur + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [cur, incoming, visible, pageShown, kbFocus, go]);
  const onFocus = e => { if (e.target.matches(':focus-visible')) setKbFocus(true); };
  const onBlur = e => { if (!e.currentTarget.contains(e.relatedTarget)) setKbFocus(false); };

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
    <section className={`hb${peekLow ? ' peek-low' : ''}${peekTop ? ' peek-top' : ''}`} id="inicio" ref={heroRef} tabIndex={0} aria-roledescription="carrossel" aria-label="Destaques da loja" onKeyDown={onKey} onFocus={onFocus} onBlur={onBlur}>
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
              <a className="hb-scroll" href="#vitrine">Role para explorar <IconDiag size={16} /></a>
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
