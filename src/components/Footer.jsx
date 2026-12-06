import { CATS } from '../data/catalog.js';
import { STORE } from '../config.js';
import { waLink } from '../lib/whatsapp.js';
import { useShop } from '../ShopContext.jsx';

export default function Footer() {
  const { showCat } = useShop();
  return (
    <footer className="foot">
      <div className="foot-cols">
        <div>
          <h3>Loja</h3>
          {CATS.map(c => <a key={c.id} href="#vitrine" onClick={() => showCat(c.id)}>{c.name}</a>)}
        </div>
        <div>
          <h3>Atendimento</h3>
          <a href={waLink(`Olá, ${STORE}! Vim pelo site e tenho uma dúvida.`)} target="_blank" rel="noopener noreferrer">WhatsApp (11) 99999-9999</a>
          <p>Segunda a sábado, 9h às 20h</p>
          <a href="#duvidas">Dúvidas frequentes</a>
          <a href="#como-comprar">Como comprar</a>
        </div>
        <div>
          <h3>Siga</h3>
          <a href="#" rel="noopener">Instagram @amarante.boutique</a>
          <p>Venda proibida para menores de 18 anos.</p>
        </div>
      </div>
      <p className="foot-word" aria-hidden="true">Amarante</p>
      <p className="foot-small">© 2026 Amarante Boutique Íntima. Loja de demonstração: produtos, preços, contatos e políticas são exemplos.</p>
    </footer>
  );
}
