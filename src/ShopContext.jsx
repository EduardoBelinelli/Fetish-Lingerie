import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { byId, CATS } from './data/catalog.js';
import { store } from './lib/storage.js';
import { keyOf } from './lib/whatsapp.js';
import { priceOfWord } from './data/letras.js';
import { reduceMotion, EASE_OUT, EASE_IN_OUT } from './lib/motion.js';

const ShopContext = createContext(null);

/* Uma linha da sacola e a sacola com ela somada (mesma variação = soma a quantidade, até 20) */
export const lineOf = (id, sel, qty = 1) => ({ id, size: sel.size || null, color: sel.color || null, aroma: sel.aroma || null, model: sel.model || null, text: sel.text || null, qty });
export const withLine = (cart, line) => {
  const k = keyOf(line), ex = cart.find(l => keyOf(l) === k);
  return ex ? cart.map(l => (l === ex ? { ...l, qty: Math.min(20, l.qty + line.qty) } : l)) : [...cart, line];
};
export const useShop = () => useContext(ShopContext);

const savedFilter = store.get('amarante-filter', {});
const initialFilter = {
  cat: CATS.some(c => c.id === savedFilter.cat) ? savedFilter.cat : 'all',
  sort: ['rel', 'new', 'low', 'high'].includes(savedFilter.sort) ? savedFilter.sort : 'rel',
  aud: null,
  q: ''
};

export function ShopProvider({ children }) {
  /* Sacola: persiste no navegador, sem conta */
  const [cart, setCart] = useState(() => store.get('amarante-cart', [])
    .filter(l => byId[l.id] && l.qty > 0 && (byId[l.id].custom !== 'letras' || priceOfWord(l.text))));
  const [fields, setFields] = useState(() => ({ name: '', cep: '', num: '', note: '', addr: null, ...store.get('amarante-cliente', {}) }));
  useEffect(() => store.set('amarante-cart', cart), [cart]);
  useEffect(() => store.set('amarante-cliente', fields), [fields]);

  /* Filtros da vitrine */
  const [filter, setFilter] = useState(initialFilter);
  useEffect(() => store.set('amarante-filter', { cat: filter.cat, sort: filter.sort }), [filter.cat, filter.sort]);
  const showCat = useCallback(cat => setFilter(f => ({ ...f, cat, aud: null })), []);
  const showAud = useCallback(aud => setFilter(f => ({ ...f, aud, cat: 'all' })), []);

  /* Gaveta, detalhe do produto e aviso */
  const [cartOpen, setCartOpen] = useState(false);
  const [qv, setQv] = useState(null); // { id, need, silentClose }
  const [toast, setToast] = useState(null); // { msg, withCart, n }
  const countRef = useRef(null);

  /* As letras personalizadas não têm detalhe rápido: o card leva até a seção onde a palavra é montada */
  const goLetras = useCallback(() => {
    document.getElementById('letras')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('lt-word')?.focus({ preventScroll: true }), reduceMotion ? 0 : 500);
  }, []);
  const openQV = useCallback((id, need = null) => (byId[id]?.custom ? goLetras() : setQv({ id, need })), [goLetras]);
  const closeQV = useCallback((silent = false) => setQv(q => (q ? { ...q, closing: true, silent } : q)), []);
  const finishQV = useCallback(() => setQv(null), []);
  const openCart = useCallback(() => { setQv(q => (q ? { ...q, closing: true, silent: true } : q)); setCartOpen(true); }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const showToast = useCallback((msg, withCart) => setToast(t => ({ msg, withCart, n: (t?.n || 0) + 1 })), []);

  const bumpCount = useCallback(() => {
    if (reduceMotion || !countRef.current) return;
    countRef.current.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 300, easing: EASE_OUT });
  }, []);

  /* Ponto que voa do botão até a sacola */
  const fly = useCallback(from => {
    if (reduceMotion || !from || !countRef.current) { bumpCount(); return; }
    const a = from.getBoundingClientRect(), b = countRef.current.getBoundingClientRect();
    const dot = document.createElement('div');
    dot.className = 'fly';
    dot.style.left = `${a.left + a.width / 2 - 9}px`;
    dot.style.top = `${a.top + a.height / 2 - 9}px`;
    document.body.appendChild(dot);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    dot.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 60}px) scale(1.1)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px,${dy}px) scale(.5)`, opacity: 0.4 }
    ], { duration: 560, easing: EASE_IN_OUT }).onfinish = () => { dot.remove(); bumpCount(); };
  }, [bumpCount]);

  const add = useCallback((id, sel, qty = 1, fromEl = null) => {
    setCart(c => withLine(c, lineOf(id, sel, qty)));
    if (fromEl) fly(fromEl); else bumpCount();
    showToast(`${byId[id].name} foi para a sacola`, true);
  }, [fly, bumpCount, showToast]);

  /* Botões "+" dos cards e da etiqueta: lingerie pede tamanho antes */
  const quickAdd = useCallback((id, fromEl) => {
    const p = byId[id];
    if (p.custom) { goLetras(); return; }
    if (p.sizes) { openQV(id, 'size'); return; }
    add(id, { color: p.colors ? p.colors[0] : null, aroma: p.aromas ? p.aromas[0] : null, model: p.models ? p.models[0] : null }, 1, fromEl);
  }, [add, openQV, goLetras]);

  const changeQty = useCallback((key, delta) => setCart(c => c
    .map(l => (keyOf(l) === key ? { ...l, qty: Math.min(20, l.qty + delta) } : l))
    .filter(l => l.qty > 0)), []);
  const removeLine = useCallback(key => setCart(c => c.filter(l => keyOf(l) !== key)), []);

  const value = useMemo(() => ({
    cart, fields, setFields, add, quickAdd, changeQty, removeLine,
    filter, setFilter, showCat, showAud,
    cartOpen, openCart, closeCart,
    qv, openQV, closeQV, finishQV,
    toast, showToast, countRef
  }), [cart, fields, add, quickAdd, changeQty, removeLine, filter, showCat, showAud, cartOpen, openCart, closeCart, qv, openQV, closeQV, finishQV, toast, showToast]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
