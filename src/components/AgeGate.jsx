import { useEffect, useRef, useState } from 'react';
import { store } from '../lib/storage.js';
import { lockScroll } from '../lib/motion.js';

export default function AgeGate() {
  const [show, setShow] = useState(() => !store.get('amarante-18', false));
  const [out, setOut] = useState(false);
  const yesRef = useRef(null);

  useEffect(() => {
    if (!show) return undefined;
    lockScroll(true);
    yesRef.current?.focus();
    return () => lockScroll(false);
  }, [show]);

  if (!show) return null;
  const enter = () => {
    store.set('amarante-18', true);
    setOut(true);
    setTimeout(() => setShow(false), 320);
  };

  return (
    <div className={`gate${out ? ' out' : ''}`} role="dialog" aria-modal="true" aria-labelledby="gate-t">
      <div className="gate-card">
        <p className="gate-mark">Amarante</p>
        <h2 id="gate-t">Esta boutique é para maiores de 18 anos</h2>
        <p>Vendemos lingerie, brinquedos e cosméticos íntimos. Confirme sua idade para entrar.</p>
        <div className="gate-actions">
          <button ref={yesRef} className="btn btn-solid" type="button" onClick={enter}>Tenho 18 anos ou mais</button>
          <a className="btn btn-line-dark" href="https://www.google.com" rel="noopener">Sair</a>
        </div>
      </div>
    </div>
  );
}
