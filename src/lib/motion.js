const mq = q => typeof window !== 'undefined' && window.matchMedia(q).matches;
export const reduceMotion = mq('(prefers-reduced-motion: reduce)');
export const finePointer = mq('(hover: hover) and (pointer: fine)');
export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

/** Mola simples para movimentos decorativos que seguem o mouse. */
export const spring = (k = 0.12, d = 0.72) => ({
  x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0,
  step() {
    this.vx = (this.vx + (this.tx - this.x) * k) * d;
    this.vy = (this.vy + (this.ty - this.y) * k) * d;
    this.x += this.vx; this.y += this.vy;
  }
});

/* Trava de rolagem com contador: idade, sacola e detalhe podem travar ao mesmo tempo. */
let locks = 0;
export const lockScroll = on => {
  locks = Math.max(0, locks + (on ? 1 : -1));
  document.documentElement.classList.toggle('locked', locks > 0);
};
