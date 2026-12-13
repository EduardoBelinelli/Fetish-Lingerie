import { useEffect, useRef, useState } from 'react';
import { INSTALLMENTS } from '../config.js';
import { byId, catName, defTone, photosOf, SWATCH, TONES, WIN } from '../data/catalog.js';
import { brl } from '../lib/format.js';
import { lockScroll } from '../lib/motion.js';
import { lineOf, useShop, withLine } from '../ShopContext.jsx';
import { openWhatsApp } from '../lib/whatsapp.js';
import ProductVisual, { photoSrc } from './ProductVisual.jsx';
import { IconClose } from './Icons.jsx';

function Option({ name, label, values, fmt, selected, need, swatch, onPick }) {
  return (
    <div className={`opt${need ? ' need' : ''}`}>
      <p className="opt-label">{label}: <span>{selected ? fmt(selected) : 'escolha uma opção'}</span></p>
      <div className="opt-row" role="group" aria-label={label}>
        {values.map(v => (
          <button key={v} className="opt-btn" type="button" data-opt={name} aria-pressed={selected === v} onClick={() => onPick(v)}>
            {swatch && <i style={{ '--c': SWATCH[v] }} />}{fmt(v)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function QuickView() {
  const { qv, closeQV, finishQV, add, openCart, cart, fields } = useShop();
  const [sel, setSel] = useState(null);
  const closeRef = useRef(null), returnRef = useRef(null), cardRef = useRef(null);
  const open = qv && !qv.closing;

  /* Abre: seleção padrão, foco no fechar. Fecha: devolve o foco (exceto quando vai para a sacola). */
  useEffect(() => {
    if (!qv) return;
    if (qv.closing) {
      if (!qv.silent) returnRef.current?.focus?.({ preventScroll: true });
      setSel(null);
      finishQV();
      return;
    }
    const p = byId[qv.id];
    returnRef.current = document.activeElement;
    setSel({ id: qv.id, size: null, color: p.colors ? p.colors[0] : null, aroma: p.aromas ? p.aromas[0] : null, model: p.models ? p.models[0] : null, qty: 1, img: 0, need: qv.need });
    requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
  }, [qv, finishQV]);

  useEffect(() => {
    if (!open) return undefined;
    lockScroll(true);
    return () => lockScroll(false);
  }, [open]);

  if (!open || !sel || sel.id !== qv.id) return null;
  const p = byId[qv.id], t = sel.color || defTone(p), imgs = photosOf(p, sel);
  const pick = k => v => setSel(s => ({ ...s, [k]: v, need: s.need === k ? null : s.need }));
  const focusSize = () => requestAnimationFrame(() => cardRef.current?.querySelector('[data-opt="size"]')?.focus());

  const commit = toCart => {
    if (p.sizes && !sel.size) { setSel(s => ({ ...s, need: 'size' })); focusSize(); return; }
    add(p.id, sel, sel.qty, null);
    if (!toCart) { closeQV(true); return; }
    /* Comprar agora: abre o WhatsApp já com este item somado à sacola; a sacola fica aberta para quando a cliente voltar */
    openWhatsApp(withLine(cart, lineOf(p.id, sel, sel.qty)), fields);
    openCart();
  };

  return (
    <div className="qv" role="dialog" aria-modal="true" aria-labelledby="qv-name" onClick={e => { if (e.target === e.currentTarget) closeQV(); }}>
      <div className="qv-card" ref={cardRef}>
        <button ref={closeRef} className="icon-btn qv-close" type="button" aria-label="Fechar" onClick={() => closeQV()}><IconClose /></button>
        <div className={`qv-win ${imgs.length ? 'has-photo' : WIN[t]}`}>
          <ProductVisual key={imgs.length ? `${t}-${sel.aroma}-${sel.model}-${sel.img}` : t} p={p} tone={t} color={sel.color} aroma={sel.aroma} model={sel.model} index={sel.img} eager />
          {imgs.length > 1 && (
            <div className="qv-thumbs" role="group" aria-label="Fotos do produto">
              {imgs.map((src, i) => (
                <button key={src} type="button" aria-label={`Foto ${i + 1} de ${imgs.length}`} aria-pressed={sel.img === i} onClick={() => setSel(s => ({ ...s, img: i }))}>
                  <img src={photoSrc(src)} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="qv-body">
          <p className="qv-cat">{catName(p.cat)}{p.tag ? ` · ${p.tag}` : ''}</p>
          <h3 id="qv-name">{p.name}</h3>
          <p className="qv-price"><strong>{brl(p.price)}</strong>{p.old && <s>{brl(p.old)}</s>}<small>ou {INSTALLMENTS}x de {brl(p.price / INSTALLMENTS)} sem juros</small></p>
          <p className="qv-desc">{p.desc}</p>
          {p.colors && <Option name="color" label="Cor" values={p.colors} fmt={v => TONES[v]} selected={sel.color} need={sel.need === 'color'} swatch onPick={v => setSel(s => ({ ...s, color: v, img: 0, need: s.need === 'color' ? null : s.need }))} />}
          {p.aromas && <Option name="aroma" label="Aroma" values={p.aromas} fmt={v => v} selected={sel.aroma} need={sel.need === 'aroma'} onPick={v => setSel(s => ({ ...s, aroma: v, img: 0, need: s.need === 'aroma' ? null : s.need }))} />}
          {p.models && <Option name="model" label="Modelo" values={p.models} fmt={v => v} selected={sel.model} need={sel.need === 'model'} onPick={v => setSel(s => ({ ...s, model: v, img: 0, need: s.need === 'model' ? null : s.need }))} />}
          {p.sizes && <Option name="size" label="Tamanho" values={p.sizes} fmt={v => v} selected={sel.size} need={sel.need === 'size'} onPick={pick('size')} />}
          <div className="qv-buy">
            <div className="stepper">
              <button type="button" aria-label="Diminuir quantidade" onClick={() => setSel(s => ({ ...s, qty: Math.max(1, s.qty - 1) }))}>−</button>
              <span aria-live="polite">{sel.qty}</span>
              <button type="button" aria-label="Aumentar quantidade" onClick={() => setSel(s => ({ ...s, qty: Math.min(20, s.qty + 1) }))}>+</button>
            </div>
            <button className="btn btn-solid" type="button" onClick={() => commit(false)}>{p.sizes && !sel.size ? 'Escolha o tamanho' : 'Adicionar à sacola'}</button>
          </div>
          <button className="btn btn-line-dark" type="button" onClick={() => commit(true)}>Comprar agora pelo WhatsApp</button>
          <p className="qv-note">Embalagem discreta. Pagamento e frete combinados no WhatsApp.</p>
        </div>
      </div>
    </div>
  );
}
