const line = { stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', fill: 'none' };

export const IconMenu = () => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 8h18M3 16h18" {...line} /></svg>;
export const IconSearch = ({ size = 22 }) => <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><circle cx="11" cy="11" r="6.5" {...line} /><path d="M16 16l4.5 4.5" {...line} /></svg>;
export const IconBag = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" {...line} strokeLinejoin="round" />
    <path d="M9 8V6.5a3 3 0 0 1 6 0V8" {...line} />
  </svg>
);
export const IconClose = () => <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" {...line} /></svg>;
export const IconPlus = () => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" {...line} strokeWidth={1.8} /></svg>;
export const IconPrev = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" {...line} strokeLinejoin="round" /></svg>;
export const IconNext = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" {...line} strokeLinejoin="round" /></svg>;
export const IconChat = () => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 11.5C4 7.4 7.6 4 12 4s8 3.4 8 7.5S16.4 19 12 19c-1.2 0-2.4-.2-3.4-.7L4.5 20l1.2-3.6C4.6 15 4 13.3 4 11.5z" {...line} strokeLinejoin="round" /></svg>;
