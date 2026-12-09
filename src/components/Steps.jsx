import { useEffect, useState } from 'react';
import { StepStack } from './ui/step-stack.jsx';

/* Como funciona a compra: os passos sobem como cartas sobre a faixa vinho, enquanto a frase desliza atrás.
   Cores da marca: cartas em papel com tinta vinho; ao subir, a carta vem cheia de rosa empoeirado. */
const ITEMS = [
  {
    title: 'Escolha sem pressa',
    line: 'Filtre por categoria, por quem vai usar ou busque pelo nome. Cada peça mostra tamanhos, cores e aromas.',
    icon: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="M15.3 15.3 21 21" />
        <path d="M10.5 13.4c-2.2-1.4-3.3-2.6-3.3-3.8a1.6 1.6 0 0 1 3.3-.6 1.6 1.6 0 0 1 3.3.6c0 1.2-1.1 2.4-3.3 3.8Z" />
      </>
    ),
  },
  {
    title: 'Monte sua sacola',
    line: 'Ela fica salva no seu navegador. Ajuste quantidades, informe seu nome e se prefere entrega ou retirada.',
    icon: (
      <>
        <path d="M5 8h14l-1 12a1.5 1.5 0 0 1-1.5 1.4h-9A1.5 1.5 0 0 1 6 20Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
        <path d="M12 17.6c-2-1.3-3-2.4-3-3.5a1.5 1.5 0 0 1 3-.5 1.5 1.5 0 0 1 3 .5c0 1.1-1 2.2-3 3.5Z" />
      </>
    ),
  },
  {
    title: 'Feche pelo WhatsApp',
    line: 'Um toque abre o WhatsApp com a lista dos seus itens já escrita. Lá combinamos pagamento, frete e prazo.',
    icon: (
      <>
        <path d="M12 4c4.7 0 8.5 3.2 8.5 7.3s-3.8 7.2-8.5 7.2c-1.2 0-2.3-.2-3.3-.5L4 20l1.3-3.9C4.2 14.8 3.5 13.1 3.5 11.3 3.5 7.2 7.3 4 12 4Z" />
        <path d="M12 14c-2-1.3-3-2.4-3-3.5a1.5 1.5 0 0 1 3-.5 1.5 1.5 0 0 1 3 .5c0 1.1-1 2.2-3 3.5Z" />
      </>
    ),
  },
  {
    title: 'Receba com discrição',
    line: 'Caixa sem marca e sem o nome da loja. Entregamos em toda Salvador ou você retira com a gente.',
    icon: (
      <>
        <path d="M4.5 10.5h15V20a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z" />
        <path d="M3 7.5h18v3H3zM12 7.5V21" />
        <path d="M12 7.5c-1.2-2.8-4.8-3.4-4.6-1.2.1 1 1.9 1.2 4.6 1.2Zm0 0c1.2-2.8 4.8-3.4 4.6-1.2-.1 1-1.9 1.2-4.6 1.2Z" />
      </>
    ),
  },
];

/* Lábios: separam as repetições da frase gigante, na cor da luz (rosa) */
const Lips = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="mx-[0.3em] h-[0.42em] w-[0.42em] shrink-0 fill-none stroke-[var(--tint)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.4]">
    <path d="M2 12c3-4 6-5.5 8-4 1 .7 1.5 1 2 1s1-.3 2-1c2-1.5 5 0 8 4-3 4.5-6.5 6-10 6s-7-1.5-10-6Z" />
    <path d="M2 12c5 .6 7.5 1 10 1s5-.4 10-1" />
  </svg>
);

const STEPS = ITEMS.map((s, i) => ({
  label: `Passo ${i + 1} de ${ITEMS.length}: ${s.title}. ${s.line}`,
  content: (
    /* Pintada pelas variáveis --step-*: a cópia cheia de luz troca o papel por rosa e o acento por vinho */
    <div className="h-full w-full bg-[var(--step-bg,#F4F4F6)] text-[var(--step-ink,#2A000E)] [container-type:size]">
      <div className="flex h-full flex-col px-[8cqw] pt-[9cqw] pb-[8cqw]">
        <div className="flex items-start justify-between">
          <span className="font-serif text-[28cqw] leading-[0.8] font-light tracking-[-0.06em] text-[var(--step-accent,#720026)]">{String(i + 1).padStart(2, '0')}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-[1cqw] h-[15cqw] w-[15cqw] fill-none stroke-[var(--step-accent,#720026)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.3]">
            {s.icon}
          </svg>
        </div>
        <span className="mt-auto font-serif text-[9cqw] leading-[1.05] tracking-[-0.02em]">{s.title}</span>
        <span className="mt-[3cqw] text-[4.8cqw] leading-[1.45] text-[var(--step-mute,#6E4652)]">{s.line}</span>
        {/* Onde você está: um segmento por passo, preenchido até este */}
        <span className="mt-[6cqw] flex gap-[1.6cqw]">
          {ITEMS.map((_, j) => (
            <span key={j} className="h-[1.1cqw] flex-1 rounded-full" style={{ background: j <= i ? 'var(--step-accent, #720026)' : 'var(--step-track, rgba(114,0,38,0.14))' }} />
          ))}
        </span>
      </div>
    </div>
  ),
}));

/* O cabeçalho fica preso no topo: a tela dos passos se prende logo abaixo dele */
function useHeaderHeight() {
  const [h, setH] = useState(0);
  useEffect(() => {
    const top = document.querySelector('.top');
    if (!top) return undefined;
    const set = () => setH(top.offsetHeight);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(top);
    return () => ro.disconnect();
  }, []);
  return h;
}

export default function Steps() {
  const top = useHeaderHeight();
  return (
    <StepStack
      id="como-comprar"
      aria-labelledby="como-comprar-titulo"
      className="steps-stack"
      steps={STEPS}
      top={top}
      length={4}
      aspect={1.2}
      radius={26}
      tint="#CB807D"
      tintInk="#2A000E"
      shade="#2A000E"
      marquee="Como funciona a compra"
      separator={<Lips />}
      marqueeClassName="font-serif text-[clamp(4.5rem,12vw,12rem)] leading-none font-light tracking-[-0.04em] text-alabaster/90"
    >
      {/* Faixa vinho com uma luz rosada sob a pilha. A luz some antes da borda de baixo: a seção termina no mesmo
          vinho liso das Dúvidas e do rodapé, sem linha de divisão */}
      <div className="absolute inset-0 bg-wine" />
      <div className="absolute inset-0 bg-[radial-gradient(42%_34%_at_50%_66%,rgba(203,128,125,0.34),rgba(114,0,38,0.28)_55%,transparent_100%)]" />
      <div className="absolute inset-x-0 top-0 h-[30%] bg-[linear-gradient(to_bottom,rgba(114,0,38,0.35),transparent)]" />
      <h2 id="como-comprar-titulo" className="sr-only">Como funciona a compra</h2>
      <p className="absolute inset-x-0 bottom-[clamp(20px,4svh,40px)] mx-auto max-w-[44ch] px-6 text-center text-[15px] leading-[1.5] text-dusty-light/85">
        Sem cadastro e sem senha. Você monta a sacola aqui e conversa direto com a gente.
      </p>
    </StepStack>
  );
}
