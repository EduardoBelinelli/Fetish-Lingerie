import { useShop } from '../ShopContext.jsx';
import Art from './Art.jsx';

const COLS = [
  { aud: 'ela', cls: 't-ela', title: 'Para ela', text: 'Lingerie que abraça, brinquedos silenciosos e brumas para a pele.', art: 'body', tone: 'amar' },
  { aud: 'ele', cls: 't-ele', title: 'Para ele', text: 'Anéis vibratórios, géis e cuecas de cetim. Sim, ele também pode.', art: 'ring', tone: 'rose' },
  { aud: 'casal', cls: 't-voces', title: 'Para vocês', text: 'Kits, velas de massagem, jogos e fetiches leves para brincar juntos.', art: 'candle', tone: 'alab' }
];

export default function Trio() {
  const { showAud } = useShop();
  return (
    <section className="trio" aria-label="Seleções">
      {COLS.map(c => (
        <a key={c.aud} className={`trio-col ${c.cls}`} href="#vitrine" onClick={() => showAud(c.aud)}>
          <div><h2>{c.title}</h2><p>{c.text}</p></div>
          <span className="trio-art"><Art kind={c.art} tone={c.tone} /></span>
          <span className="trio-go">Ver seleção <b aria-hidden="true">→</b></span>
        </a>
      ))}
    </section>
  );
}
