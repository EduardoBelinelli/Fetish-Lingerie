import { useEffect, useRef, useState } from 'react';
import { CATS, PRODUCTS, WIN } from '../data/catalog.js';
import { finePointer, reduceMotion, spring } from '../lib/motion.js';
import { useShop } from '../ShopContext.jsx';
import Art from './Art.jsx';

const COUNTS = Object.fromEntries(CATS.map(c => [c.id, PRODUCTS.filter(p => p.cat === c.id).length]));
const FLOAT = finePointer && !reduceMotion; // prévia decorativa: só com mouse

export default function Categories() {
  const { showCat } = useShop();
  const [hover, setHover] = useState(null); // categoria sob o mouse
  const floatRef = useRef(null);
  const sim = useRef({ s: spring(0.1, 0.7), showing: false, raf: 0 });

  useEffect(() => () => cancelAnimationFrame(sim.current.raf), []);

  const loop = () => {
    const st = sim.current, s = st.s;
    s.step();
    if (floatRef.current) floatRef.current.style.transform = `translate3d(${s.x}px,${s.y}px,0) rotate(${Math.max(-8, Math.min(8, s.vx * 0.6))}deg)`;
    st.raf = st.showing || Math.abs(s.vx) > 0.1 ? requestAnimationFrame(loop) : 0;
  };
  const enter = (c, e) => {
    if (!FLOAT) return;
    const st = sim.current;
    if (!st.showing) { st.s.x = st.s.tx = e.clientX; st.s.y = st.s.ty = e.clientY; }
    st.showing = true;
    setHover(c);
    if (!st.raf) st.raf = requestAnimationFrame(loop);
  };
  const move = e => { if (FLOAT) { sim.current.s.tx = e.clientX; sim.current.s.ty = e.clientY; } };
  const leave = () => { if (FLOAT) { sim.current.showing = false; setHover(h => (h ? { ...h, off: true } : h)); } };

  return (
    <section className="band cats" id="categorias">
      <div className="sec-head">
        <h2>Escolha pelo desejo</h2>
        <p>Seis vitrines para começar. Toque numa categoria e a loja abre filtrada.</p>
      </div>
      <ul className="cat-list" onPointerLeave={leave}>
        {CATS.map(c => (
          <li key={c.id}>
            <a className="cat-row" href="#vitrine" onClick={() => showCat(c.id)} onPointerEnter={e => enter(c, e)} onPointerMove={move}>
              <span className={`cat-thumb ${WIN[c.tone]}`}><Art kind={c.art} tone={c.tone} /></span>
              <span className="cat-name">{c.name}</span>
              <span className="cat-desc">{c.desc}</span>
              <span className="cat-n">{COUNTS[c.id]} produtos</span>
              <span className="cat-arrow" aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
      {FLOAT && (
        <div className={`cat-float${hover && !hover.off ? ' on' : ''}`} ref={floatRef} aria-hidden="true">
          {hover && <div className={`cat-float-in ${WIN[hover.tone]}`}><Art kind={hover.art} tone={hover.tone} /></div>}
          {!hover && <div className="cat-float-in" />}
        </div>
      )}
    </section>
  );
}
