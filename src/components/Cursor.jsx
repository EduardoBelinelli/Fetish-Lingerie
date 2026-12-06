import { useEffect, useRef } from 'react';
import { finePointer, reduceMotion, spring } from '../lib/motion.js';

/* Cursor decorativo com mola, só para mouse e sem "reduzir movimento" */
const ENABLED = finePointer && !reduceMotion;

export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ENABLED) return undefined;
    const el = ref.current, s = spring(0.22, 0.62);
    document.documentElement.classList.add('has-cursor');
    let on = false, raf;
    const move = e => {
      if (e.pointerType !== 'mouse') return;
      s.tx = e.clientX; s.ty = e.clientY;
      if (!on) { s.x = s.tx; s.y = s.ty; on = true; el.classList.remove('hide'); }
      const t = e.target, view = !!t.closest('.card-win, .cat-row');
      el.classList.toggle('view', view);
      el.classList.toggle('link', !view && !!t.closest('a, button, summary, select, label, input'));
    };
    const leave = () => { on = false; el.classList.add('hide'); };
    const loop = () => { s.step(); el.style.transform = `translate3d(${s.x}px,${s.y}px,0)`; raf = requestAnimationFrame(loop); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);
  return <div className="cursor hide" ref={ref} aria-hidden="true"><i /><span>Ver</span></div>;
}
