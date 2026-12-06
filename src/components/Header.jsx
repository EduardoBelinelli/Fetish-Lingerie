import { useEffect, useState } from 'react';
import { CATS } from '../data/catalog.js';
import { useShop } from '../ShopContext.jsx';
import { unitsOf } from '../lib/whatsapp.js';
import { reduceMotion } from '../lib/motion.js';
import { IconBag, IconMenu, IconSearch } from './Icons.jsx';

const NAV = CATS.map(c => ({ id: c.id, label: c.id === 'kits' ? 'Kits' : c.name }));

export default function Header() {
  const { cart, openCart, showCat, countRef } = useShop();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const n = unitsOf(cart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!menu) return undefined;
    const onKey = e => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menu]);

  const search = () => {
    document.getElementById('vitrine')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    setTimeout(() => document.getElementById('q')?.focus({ preventScroll: true }), reduceMotion ? 0 : 450);
  };

  return (
    <header className={`top${scrolled ? ' scrolled' : ''}`} id="top">
      <button className="icon-btn menu-btn" type="button" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(m => !m)}>
        <IconMenu />
      </button>
      <a className="logo" href="#inicio" aria-label="Amarante, início">Amarante<small>boutique íntima</small></a>
      <nav className={`nav${menu ? ' open' : ''}`} id="nav" aria-label="Categorias">
        {NAV.map(c => <a key={c.id} href="#vitrine" onClick={() => { showCat(c.id); setMenu(false); }}>{c.label}</a>)}
      </nav>
      <div className="top-actions">
        <button className="icon-btn" type="button" aria-label="Buscar produtos" onClick={search}><IconSearch /></button>
        <button className="cart-btn" type="button" aria-label={`Abrir sacola, ${n} ${n === 1 ? 'item' : 'itens'}`} aria-controls="drawer" onClick={openCart}>
          <IconBag />
          <span className="cart-label">Sacola</span>
          <span className="count" ref={countRef}>{n}</span>
        </button>
      </div>
    </header>
  );
}
