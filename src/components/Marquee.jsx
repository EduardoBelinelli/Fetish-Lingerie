/* Faixa de avisos entre o banner e a vitrine. Entre um aviso e outro, um ícone do universo da boutique. */
const NOTES = ['Embalagem discreta, sem o nome da loja', 'Finalize seu pedido pelo WhatsApp', 'Frete grátis acima de R$ 299', 'Parcele em até 3x sem juros', 'Sem cadastro, sem login'];

/* Ícones de traço, 24 × 24, na cor do texto de acento */
const ICONS = {
  lips: (
    <>
      <path d="M2 12c3-4 6-5.5 8-4 1 .7 1.5 1 2 1s1-.3 2-1c2-1.5 5 0 8 4-3 4.5-6.5 6-10 6s-7-1.5-10-6Z" />
      <path d="M2 12c5 .6 7.5 1 10 1s5-.4 10-1" />
    </>
  ),
  cuffs: (
    <>
      <circle cx="5.5" cy="16" r="4" />
      <circle cx="18.5" cy="16" r="4" />
      <path d="M4 12.3V10h3v2.3M17 12.3V10h3v2.3" />
      <ellipse cx="9.4" cy="9" rx="1.5" ry="1" />
      <ellipse cx="12" cy="9" rx="1.5" ry="1" />
      <ellipse cx="14.6" cy="9" rx="1.5" ry="1" />
    </>
  ),
  mask: (
    <>
      <path d="M2 9c3-2 7-1.5 10 .5 3-2 7-2.5 10-.5 0 4.5-2.5 7-5.5 7-2 0-3.5-1.5-4.5-3-1 1.5-2.5 3-4.5 3C4.5 16 2 13.5 2 9Z" />
      <ellipse cx="7.6" cy="11.4" rx="2.1" ry="1.3" />
      <ellipse cx="16.4" cy="11.4" rx="2.1" ry="1.3" />
    </>
  ),
  bra: (
    <>
      <path d="M2.5 9.5c.5 5 3.5 7 6 7 2 0 3-1.5 3.5-3 .5 1.5 1.5 3 3.5 3 2.5 0 5.5-2 6-7" />
      <path d="M2.5 9.5c3.5-1 7 .5 9.5 4 2.5-3.5 6-5 9.5-4M5 9.2 6.5 4M19 9.2 17.5 4" />
    </>
  ),
  flame: <path d="M12 21c-4 0-6.5-2.6-6.5-6 0-3.5 2.5-5.5 3.5-8.5 1.5 2 2 3.3 2 5 1.5-1 2.5-3.5 2-8.5 3.5 2.5 5.5 7 5.5 12 0 3.4-2.5 6-6.5 6Z" />,
};
const ORDER = ['lips', 'cuffs', 'mask', 'bra', 'flame'];

const Icon = ({ name }) => (
  <svg className="bar-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{ICONS[name]}</svg>
);

export default function Marquee() {
  const row = dup => NOTES.map((n, i) => (
    <span className="bar-item" key={`${dup}${n}`} aria-hidden={dup ? 'true' : undefined}>
      {n}<Icon name={ORDER[i % ORDER.length]} />
    </span>
  ));
  return (
    <div className="bar" aria-label="Avisos da loja">
      <div className="bar-track">
        {row('')}
        {row('dup-')}
      </div>
    </div>
  );
}
