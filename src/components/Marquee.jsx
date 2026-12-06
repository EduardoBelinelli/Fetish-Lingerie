const NOTES = ['Embalagem discreta, sem o nome da loja', 'Finalize seu pedido pelo WhatsApp', 'Frete grátis acima de R$ 299', 'Parcele em até 3x sem juros', 'Sem cadastro, sem login'];

export default function Marquee() {
  return (
    <div className="bar" aria-label="Avisos da loja">
      <div className="bar-track">
        {NOTES.map(n => <span key={n}>{n}</span>)}
        {NOTES.map(n => <span key={`dup-${n}`} aria-hidden="true">{n}</span>)}
      </div>
    </div>
  );
}
