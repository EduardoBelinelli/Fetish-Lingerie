import { memo } from 'react';
import { INSTALLMENTS } from '../config.js';
import { catName, defTone, SWATCH, TONES, WIN } from '../data/catalog.js';
import { brl } from '../lib/format.js';
import ProductVisual from './ProductVisual.jsx';
import { IconPlus } from './Icons.jsx';

function ProductCard({ p, delay, onOpen, onAdd }) {
  const t = defTone(p);
  const win = p.images?.length ? 'has-photo' : WIN[t];
  return (
    <article className="card" style={{ '--d': `${delay}ms` }}>
      <div className="card-media">
        <button className={`card-win ${win}`} type="button" aria-label={`Ver detalhes de ${p.name}`} onClick={() => onOpen(p.id)}>
          {p.tag && <span className="card-tag">{p.tag}</span>}
          <ProductVisual p={p} tone={t} alt />
        </button>
        <button className="card-buy" type="button" aria-label={`Adicionar ${p.name} à sacola`} onClick={e => onAdd(p.id, e.currentTarget)}><IconPlus /></button>
      </div>
      <div className="card-info">
        <p className="card-cat">{catName(p.cat)}</p>
        <h3 className="card-name"><button type="button" onClick={() => onOpen(p.id)}>{p.name}</button></h3>
        <p className="card-price">{p.from && <small>a partir de </small>}<strong>{brl(p.price)}</strong>{p.old && <s>{brl(p.old)}</s>}</p>
        <p className="card-inst">ou {INSTALLMENTS}x de {brl(p.price / INSTALLMENTS)} sem juros</p>
        {p.colors && (
          <div className="swatches" aria-label={`Cores: ${p.colors.map(c => TONES[c]).join(', ')}`}>
            {p.colors.map(c => <i key={c} style={{ '--c': SWATCH[c] }} />)}
          </div>
        )}
      </div>
    </article>
  );
}
export default memo(ProductCard);
