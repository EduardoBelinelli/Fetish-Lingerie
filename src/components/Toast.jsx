import { useEffect, useRef, useState } from 'react';
import { useShop } from '../ShopContext.jsx';

export default function Toast() {
  const { toast, openCart } = useShop();
  const [on, setOn] = useState(false);
  const timer = useRef(0);
  const hideIn = ms => { clearTimeout(timer.current); timer.current = setTimeout(() => setOn(false), ms); };

  useEffect(() => {
    if (!toast) return undefined;
    setOn(true);
    hideIn(3200);
    return () => clearTimeout(timer.current);
  }, [toast]);

  return (
    <div className={`toast${on ? ' on' : ''}`} role="status" aria-live="polite" onPointerEnter={() => clearTimeout(timer.current)} onPointerLeave={() => hideIn(1600)}>
      {toast && <span>{toast.msg}</span>}
      {toast?.withCart && <button type="button" onClick={() => { setOn(false); openCart(); }}>Ver sacola</button>}
    </div>
  );
}
