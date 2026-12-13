import { useState } from 'react';
import { STORE_NAME, WHATSAPP_DISPLAY } from '../config.js';
import { waLink } from '../lib/whatsapp.js';
import { IconChat } from './Icons.jsx';

const LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#vitrine', label: 'Vitrine' },
  { href: '#como-comprar', label: 'Como comprar' },
  { href: '#duvidas', label: 'Dúvidas' }
];

const line = { stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };
const IconInstagram = () => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" {...line} /><circle cx="12" cy="12" r="4" {...line} /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>;
const IconClock = () => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8.5" {...line} /><path d="M12 7.5V12l3 2" {...line} /></svg>;

const WA_HELLO = waLink(`Olá, ${STORE_NAME}! Vim pelo site e tenho uma dúvida.`);

export default function Footer() {
  const [email, setEmail] = useState('');

  // Sem servidor de e-mail: o cadastro vai pelo WhatsApp da loja, já com o e-mail escrito
  const subscribe = e => {
    e.preventDefault();
    const v = email.trim();
    if (!v) return;
    window.open(waLink(`Olá, ${STORE_NAME}! Quero receber novidades e promoções. Meu e-mail: ${v}`), '_blank', 'noopener');
    setEmail('');
  };

  return (
    <footer className="foot">
      <div className="foot-cols">
        <div className="foot-brand">
          <a className="foot-logo" href="#inicio" aria-label="Fetish Lingerie, início">
            <img src={`${import.meta.env.BASE_URL}brand/logo-fetish-footer.webp`} alt="" width="414" height="180" loading="lazy" decoding="async" />
          </a>
          <p>Lingerie e itens sensuais escolhidos com carinho. Compra discreta, atendimento de verdade e entrega sigilosa.</p>
          <div className="foot-social">
            <a href="#" rel="noopener" aria-label="Instagram"><IconInstagram /></a>
            <a href={WA_HELLO} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IconChat /></a>
          </div>
        </div>

        <div>
          <h3>Links úteis</h3>
          {LINKS.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
        </div>

        <div className="foot-contact">
          <h3>Contato</h3>
          <a href={WA_HELLO} target="_blank" rel="noopener noreferrer"><IconChat />{WHATSAPP_DISPLAY}</a>
          <a href="#" rel="noopener"><IconInstagram />@amarante.boutique</a>
          <p><IconClock />Seg. a sáb., 9h às 20h</p>
        </div>

        <div className="foot-news">
          <h3>Novidades</h3>
          <p>Receba avisos de lançamentos e promoções direto no seu e-mail.</p>
          <form className="foot-form" onSubmit={subscribe}>
            <label className="sr-only" htmlFor="foot-email">Seu e-mail</label>
            <input id="foot-email" type="email" required placeholder="Seu e-mail" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
            <button type="submit">Enviar</button>
          </form>
        </div>
      </div>

      <div className="foot-bottom">
        <p>© 2026 Amarante Boutique Íntima. Loja de demonstração: produtos, preços e contatos são exemplos.</p>
        <p>Venda proibida para menores de 18 anos.</p>
      </div>
    </footer>
  );
}
