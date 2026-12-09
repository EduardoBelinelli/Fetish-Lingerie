import { useEffect, useState } from 'react';
import { useShop } from '../ShopContext.jsx';
import { unitsOf } from '../lib/whatsapp.js';
import { reduceMotion } from '../lib/motion.js';
import { IconBag, IconMenu, IconSearch } from './Icons.jsx';

const NAV = [
  { href: '#inicio', label: 'Início' },
  { href: '#vitrine', label: 'Vitrine' },
  { href: '#como-comprar', label: 'Como comprar' },
  { href: '#duvidas', label: 'FAQ' }
];

export default function Header() {
  const { cart, openCart, countRef } = useShop();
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
      <a className="logo" href="#inicio" aria-label="Fetish Lingerie, início">
        <img src={`${import.meta.env.BASE_URL}brand/logo-fetish-header.webp`} alt="" width="414" height="180" />
      </a>
      <nav className={`nav${menu ? ' open' : ''}`} id="nav" aria-label="Menu principal">
        {NAV.map(l => <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.label}</a>)}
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
