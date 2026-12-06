const PROMISES = [
  ['Caixa sem marca', 'Nenhum logo, nome de produto ou pista do que há dentro.'],
  ['Remetente neutro', 'A etiqueta de envio não leva o nome da loja.'],
  ['Conversa só sua', 'Seu pedido é tratado apenas no WhatsApp, sem e-mails de marketing.'],
  ['Produtos lacrados', 'Itens íntimos saem lacrados de fábrica, com nota fiscal.']
];

export default function Privacy() {
  return (
    <section className="band privacy">
      <h2>Sua privacidade vem embalada junto.</h2>
      <ul className="promises">
        {PROMISES.map(([b, t]) => <li key={b}><b>{b}</b><span>{t}</span></li>)}
      </ul>
    </section>
  );
}
