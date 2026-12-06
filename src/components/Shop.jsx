import { useEffect, useMemo, useState } from 'react';
import { AUD, catName, CATS, PRODUCTS } from '../data/catalog.js';
import { norm } from '../lib/format.js';
import { useShop } from '../ShopContext.jsx';
import ProductCard from './ProductCard.jsx';
import { IconSearch } from './Icons.jsx';

/* Atraso curto e não uniforme na entrada dos cards */
const STAGGER = [0, 40, 70, 95, 115, 135, 150, 165, 180, 190, 200, 210];
const CHIPS = [{ id: 'all', name: 'Tudo', n: PRODUCTS.length }, ...CATS.map(c => ({ id: c.id, name: c.name, n: PRODUCTS.filter(p => p.cat === c.id).length }))];

export default function Shop() {
  const { filter, setFilter, openQV, quickAdd } = useShop();
  const [text, setText] = useState(filter.q);

  useEffect(() => { // busca com pequeno atraso enquanto digita
    const t = setTimeout(() => setFilter(f => ({ ...f, q: text })), 120);
    return () => clearTimeout(t);
  }, [text, setFilter]);
  useEffect(() => { if (filter.q === '') setText(''); }, [filter.q]);

  const list = useMemo(() => {
    const q = norm(filter.q.trim());
    let l = PRODUCTS.filter(p => (filter.cat === 'all' || p.cat === filter.cat)
      && (!filter.aud || p.aud.includes(filter.aud))
      && (!q || norm(`${p.name} ${p.desc} ${catName(p.cat)} ${(p.aromas || []).join(' ')}`).includes(q)));
    if (filter.sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    if (filter.sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    if (filter.sort === 'new') l = [...l].sort((a, b) => (b.tag === 'Novo') - (a.tag === 'Novo'));
    return l;
  }, [filter]);

  const label = [filter.cat !== 'all' ? catName(filter.cat) : '', filter.aud ? AUD[filter.aud] : ''].filter(Boolean).join(' · ');
  const q = filter.q.trim();
  /* A grade remonta a cada filtro para os cards entrarem de novo, como no site original */
  const gridKey = `${filter.cat}|${filter.aud}|${filter.q}|${filter.sort}`;

  return (
    <section className="band shop" id="vitrine">
      <div className="shop-head">
        <div>
          <h2>A vitrine</h2>
          <p className="result" aria-live="polite">
            {list.length} {list.length === 1 ? 'produto' : 'produtos'}{label && ` em ${label}`}{q && ` para “${q}”`}
          </p>
        </div>
        <div className="tools">
          <label className="search" htmlFor="q">
            <IconSearch size={18} />
            <span className="sr-only">Buscar</span>
            <input id="q" type="search" placeholder="Buscar renda, vela, sugador…" autoComplete="off" value={text} onChange={e => setText(e.target.value)} />
          </label>
          <label className="sort" htmlFor="sort"><span className="sr-only">Ordenar</span>
            <select id="sort" value={filter.sort} onChange={e => setFilter(f => ({ ...f, sort: e.target.value }))}>
              <option value="rel">Em destaque</option>
              <option value="new">Novidades</option>
              <option value="low">Menor preço</option>
              <option value="high">Maior preço</option>
            </select>
          </label>
        </div>
      </div>
      <div className="chips" aria-label="Filtrar por categoria">
        {CHIPS.map(c => (
          <button key={c.id} className="chip" type="button" aria-pressed={filter.cat === c.id} onClick={() => setFilter(f => ({ ...f, cat: c.id }))}>
            {c.name}<sup>{c.n}</sup>
          </button>
        ))}
        {filter.aud && (
          <button className="chip aud" type="button" aria-label={`Remover filtro ${AUD[filter.aud]}`} onClick={() => setFilter(f => ({ ...f, aud: null }))}>
            {AUD[filter.aud]} ×
          </button>
        )}
      </div>
      <div className="grid" key={gridKey}>
        {list.map((p, i) => <ProductCard key={p.id} p={p} delay={STAGGER[Math.min(i, STAGGER.length - 1)]} onOpen={openQV} onAdd={quickAdd} />)}
      </div>
      {list.length === 0 && (
        <div className="empty">
          <p>Nada encontrado com esse filtro.</p>
          <button className="btn btn-solid" type="button" onClick={() => setFilter(f => ({ ...f, cat: 'all', aud: null, q: '' }))}>Limpar filtros</button>
        </div>
      )}
    </section>
  );
}
