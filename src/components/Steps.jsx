const STEPS = [
  { title: 'Escolha sem pressa', text: 'Filtre por categoria, por quem vai usar ou busque pelo nome. Cada peça mostra tamanhos, cores e aromas.',
    icon: <><path d="M40 10c14 0 24 10 24 24 0 18-24 36-24 36S16 52 16 34c0-14 10-24 24-24z" fill="#CB807D" /><circle cx="40" cy="34" r="9" fill="#E6E6E9" /></> },
  { title: 'Monte sua sacola', text: 'Ela fica salva no seu navegador. Ajuste quantidades, informe seu nome e se prefere entrega ou retirada.',
    icon: <><path d="M16 28h48l-4 40a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4z" fill="#720026" /><path d="M30 28v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#CB807D" strokeWidth="4" /></> },
  { title: 'Feche pelo WhatsApp', text: 'Um toque abre o WhatsApp com a lista dos seus itens já escrita. Lá combinamos pagamento, frete e prazo.',
    icon: <><path d="M12 36c0-14 12-24 28-24s28 10 28 24-12 24-28 24c-4 0-8-.6-11-1.8L14 66l4-12c-4-5-6-11-6-18z" fill="#2A000E" /><circle cx="28" cy="36" r="3.5" fill="#CB807D" /><circle cx="40" cy="36" r="3.5" fill="#CB807D" /><circle cx="52" cy="36" r="3.5" fill="#CB807D" /></> }
];

export default function Steps() {
  return (
    <section className="band steps" id="como-comprar">
      <div className="sec-head">
        <h2>Como funciona a compra</h2>
        <p>Sem cadastro e sem senha. Você monta a sacola aqui e conversa direto com a gente.</p>
      </div>
      <ol className="step-list">
        {STEPS.map(s => (
          <li key={s.title}>
            <svg viewBox="0 0 80 80" aria-hidden="true">{s.icon}</svg>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
