const mq = q => typeof window !== 'undefined' && window.matchMedia(q).matches;
export const reduceMotion = mq('(prefers-reduced-motion: reduce)');
export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

/* Trava de rolagem com contador: idade, sacola e detalhe podem travar ao mesmo tempo. */
let locks = 0;
export const lockScroll = on => {
  locks = Math.max(0, locks + (on ? 1 : -1));
  document.documentElement.classList.toggle('locked', locks > 0);
};
