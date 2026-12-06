import { useEffect } from 'react';
import { ShopProvider, useShop } from './ShopContext.jsx';
import SvgDefs from './components/SvgDefs.jsx';
import AgeGate from './components/AgeGate.jsx';
import Marquee from './components/Marquee.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Categories from './components/Categories.jsx';
import Shop from './components/Shop.jsx';
import Trio from './components/Trio.jsx';
import Steps from './components/Steps.jsx';
import Privacy from './components/Privacy.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import QuickView from './components/QuickView.jsx';
import Toast from './components/Toast.jsx';
import Cursor from './components/Cursor.jsx';

/* Esc fecha primeiro o detalhe do produto, depois a sacola */
function EscapeKey() {
  const { qv, closeQV, cartOpen, closeCart } = useShop();
  useEffect(() => {
    const onKey = e => {
      if (e.key !== 'Escape') return;
      if (qv && !qv.closing) closeQV();
      else if (cartOpen) closeCart();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [qv, closeQV, cartOpen, closeCart]);
  return null;
}

export default function App() {
  return (
    <ShopProvider>
      <SvgDefs />
      <AgeGate />
      <Marquee />
      <Header />
      <main>
        <Hero />
        <Categories />
        <Shop />
        <Trio />
        <Steps />
        <Privacy />
        <Faq />
      </main>
      <Footer />
      <CartDrawer />
      <QuickView />
      <Toast />
      <Cursor />
      <EscapeKey />
    </ShopProvider>
  );
}
