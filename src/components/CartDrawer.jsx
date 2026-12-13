import { useEffect, useRef, useState } from 'react';
import { FREE_SHIP } from '../config.js';
import { byId, defTone, photosOf, WIN } from '../data/catalog.js';
import { brl } from '../lib/format.js';
import { lockScroll } from '../lib/motion.js';
import { addressLine, cepDigits, lookupCep, maskCep } from '../lib/cep.js';
import { buildWhatsAppMessage, keyOf, openWhatsApp, subtotalOf, unitPrice, unitsOf, varLabel, waLink } from '../lib/whatsapp.js';
import { useShop } from '../ShopContext.jsx';
import Art from './Art.jsx';
import ProductVisual from './ProductVisual.jsx';
import { IconChat, IconClose } from './Icons.jsx';

export default function CartDrawer() {
  const { cart, fields, setFields, changeQty, removeLine, cartOpen, closeCart } = useShop();
  const [scrim, setScrim] = useState({ mounted: false, on: false });
  const closeRef = useRef(null), returnRef = useRef(null);
  const n = unitsOf(cart), sub = subtotalOf(cart), left = FREE_SHIP - sub, empty = cart.length === 0;
  const msg = buildWhatsAppMessage(cart, fields);

  useEffect(() => {
    if (cartOpen) {
      returnRef.current = document.activeElement;
      lockScroll(true);
      setScrim({ mounted: true, on: false });
      const raf = requestAnimationFrame(() => setScrim({ mounted: true, on: true }));
      const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
      return () => { cancelAnimationFrame(raf); clearTimeout(t); lockScroll(false); };
    }
    setScrim(s => (s.mounted ? { mounted: true, on: false } : s));
    const t = setTimeout(() => setScrim({ mounted: false, on: false }), 260);
    returnRef.current?.focus?.({ preventScroll: true });
    returnRef.current = null;
    return () => clearTimeout(t);
  }, [cartOpen]);

  useEffect(() => { if (cartOpen && empty) closeRef.current?.focus({ preventScroll: true }); }, [cartOpen, empty]);

  const set = k => e => setFields(f => ({ ...f, [k]: e.target.value }));

  /* CEP completo: busca o endereço no ViaCEP e guarda junto dos dados da cliente */
  const digits = cepDigits(fields.cep);
  const [cepState, setCepState] = useState('idle'); // idle | loading | ok | notfound | error
  useEffect(() => {
    if (digits.length !== 8) { setCepState('idle'); setFields(f => (f.addr ? { ...f, addr: null } : f)); return undefined; }
    if (fields.addr && cepDigits(fields.addr.cep) === digits) { setCepState('ok'); return undefined; }
    const ctrl = new AbortController();
    setCepState('loading');
    lookupCep(digits, ctrl.signal)
      .then(addr => { setFields(f => ({ ...f, addr })); setCepState(addr ? 'ok' : 'notfound'); })
      .catch(err => { if (err.name !== 'AbortError') setCepState('error'); });
    return () => ctrl.abort();
  }, [digits]); // eslint-disable-line react-hooks/exhaustive-deps
  const cepInfo = {
    loading: 'Buscando endereço…',
    ok: fields.addr && addressLine(fields.addr),
    notfound: 'CEP não encontrado. Confira os números.',
    error: 'Não deu para buscar o endereço agora; o CEP vai na mensagem assim mesmo.'
  }[cepState];

  return (
    <>
      {scrim.mounted && <div className={`scrim${scrim.on ? ' on' : ''}`} onClick={closeCart} />}
      <aside className={`drawer${cartOpen ? ' on' : ''}`} id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-t" aria-hidden={!cartOpen}>
        <header className="drawer-head">
          <h2 id="drawer-t">Sua sacola</h2>
          <span className="drawer-n">{n ? `${n} ${n === 1 ? 'item' : 'itens'}` : ''}</span>
          <button ref={closeRef} className="icon-btn" type="button" aria-label="Fechar sacola" onClick={closeCart}><IconClose /></button>
        </header>
        <div className="drawer-body">
          {!empty && (
            <div className="ship">
              <p>{left > 0 ? <>Faltam <b>{brl(left)}</b> para o frete grátis</> : <><b>Frete grátis</b> garantido neste pedido</>}</p>
              <div className="ship-bar"><i style={{ transform: `scaleX(${Math.min(1, sub / FREE_SHIP)})` }} /></div>
            </div>
          )}
          <ul className="lines">
            {cart.map(l => {
              const p = byId[l.id], t = l.color || defTone(p), k = keyOf(l);
              return (
                <li key={k} className="line new">
                  <div className={`line-win ${photosOf(p, l).length ? 'has-photo' : WIN[t]}`}><ProductVisual p={p} tone={t} color={l.color} aroma={l.aroma} model={l.model} /></div>
                  <div>
                    <p className="line-name">{p.name}</p>
                    <p className="line-var">{varLabel(l) || '\u00a0'}</p>
                    <div className="stepper">
                      <button type="button" aria-label="Diminuir quantidade" onClick={() => changeQty(k, -1)}>−</button>
                      <span aria-live="polite">{l.qty}</span>
                      <button type="button" aria-label="Aumentar quantidade" onClick={() => changeQty(k, 1)}>+</button>
                    </div>
                  </div>
                  <div className="line-end">
                    <strong>{brl(unitPrice(l) * l.qty)}</strong>
                    <button className="line-rm" type="button" onClick={() => removeLine(k)}>Remover</button>
                  </div>
                </li>
              );
            })}
          </ul>
          {empty && (
            <div className="drawer-empty">
              <div className="empty-arch w-amar"><Art kind="feather" tone="rose" /></div>
              <p>Sua sacola está vazia.</p>
              <a className="btn btn-solid" href="#vitrine" onClick={closeCart}>Ir para a vitrine</a>
            </div>
          )}
          {!empty && (
            <form className="order" autoComplete="on" onSubmit={e => e.preventDefault()}>
              <h3>Para o seu pedido</h3>
              <label htmlFor="c-name">Seu nome <span>(opcional)</span>
                <input id="c-name" name="name" type="text" autoComplete="given-name" placeholder="Como podemos te chamar?" value={fields.name} onChange={set('name')} />
              </label>
              <label htmlFor="c-cep">CEP para entrega <span>(opcional)</span>
                <input id="c-cep" name="cep" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={9} placeholder="00000-000" aria-describedby="c-cep-info"
                  value={maskCep(fields.cep)} onChange={e => setFields(f => ({ ...f, cep: maskCep(e.target.value) }))} />
              </label>
              <p className={`cep-info${cepState === 'ok' ? ' ok' : ''}`} id="c-cep-info" aria-live="polite">{cepInfo || ''}</p>
              {cepState === 'ok' && (
                <label htmlFor="c-num">Número e complemento <span>(opcional)</span>
                  <input id="c-num" name="num" type="text" autoComplete="address-line2" placeholder="Ex.: 123, apto 4" value={fields.num} onChange={set('num')} />
                </label>
              )}
              <label htmlFor="c-note">Observação <span>(opcional)</span>
                <textarea id="c-note" name="note" rows={2} placeholder="Ex.: embrulhar para presente" value={fields.note} onChange={set('note')} />
              </label>
              <details className="preview"><summary>Ver a mensagem que será enviada</summary><pre>{msg}</pre></details>
            </form>
          )}
        </div>
        {!empty && (
          <footer className="drawer-foot">
            <div className="total"><span>Subtotal</span><strong>{brl(sub)}</strong></div>
            <p className="total-note">Frete e pagamento são combinados no WhatsApp.</p>
            <a className="btn btn-wa" id="checkout" href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={e => { e.preventDefault(); openWhatsApp(cart, fields); }}><IconChat />Finalizar pelo WhatsApp</a>
          </footer>
        )}
      </aside>
    </>
  );
}
