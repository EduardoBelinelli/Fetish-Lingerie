import { useEffect, useRef } from 'react';

/* StepStack: um processo contado como um baralho de cartas.
   Uma frase gigante desliza pela tela fixada e, conforme a página rola, os passos sobem de baixo, um de cada vez:
   inclinados para trás e cheios de luz, endireitando ao pousar na pilha com uma mola, e a luz se apaga suavemente.
   Os passos anteriores ficam na pilha, cada um um pouco acima e menor.

   Portado de um componente TypeScript/shadcn para o JavaScript deste projeto (Vite + React + Tailwind v4) e
   simplificado para rodar liso no celular: o original curvava cada carta em 16 faixas (cada uma redesenhando a
   carta inteira a cada quadro) e apagava a luz com uma máscara redesenhada a cada quadro. Aqui cada carta é uma
   peça só, e tudo o que anima é transform e opacity, que a placa de vídeo compõe sem redesenhar nada.

   Props:
   - steps:      [{ content, label }]. content é a face da carta; é desenhada duas vezes (normal e cheia de luz),
                 então pinte-a com var(--step-bg), var(--step-ink), var(--step-mute), var(--step-accent) e
                 var(--step-track), cada uma com o seu valor padrão; a cópia com luz troca essas cores pelas da luz.
                 label é o que leitores de tela ouvem.
   - marquee:    a frase gigante que desliza atrás das cartas
   - separator:  o que vai entre as repetições da frase (padrão: um ponto na cor da luz)
   - length:     altura da seção, em telas. Mais = mais lento
   - aspect:     altura da carta em relação à largura
   - radius:     raio dos cantos das cartas, em px
   - tint:       a luz que enche a carta enquanto ela sobe
   - tintInk:    cor do texto da carta enquanto está cheia de luz
   - shade:      cor da sombra das cartas inclinadas e das que ficam no fundo da pilha
   - curl:       quanto a carta vem inclinada ao subir (graus, aproximado)
   - bounce:     0 assenta sem balanço, 1 passa do ponto e balança
   - children:   camadas dentro da tela fixada, sob a frase e as cartas (fundo, luzes, textos fixos)
   - top:        distância do topo onde a tela fica presa (ex.: altura do cabeçalho fixo) */

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);

/** Face da carta: normal, a mesma cheia de luz por cima (some por opacidade), a sombra da inclinação e o escurecer da pilha. */
function Face({ step }) {
  return (
    <>
      <div className="absolute inset-0">{step.content}</div>
      <div
        data-tint
        className="absolute inset-0 will-change-[opacity]"
        style={{
          '--step-bg': 'var(--tint)',
          '--step-ink': 'var(--tint-ink)',
          '--step-mute': 'color-mix(in srgb, var(--tint-ink) 72%, transparent)',
          '--step-accent': 'var(--tint-ink)',
          '--step-track': 'color-mix(in srgb, var(--tint-ink) 28%, transparent)',
          display: 'none',
        }}
      >
        {step.content}
      </div>
      {/* Inclinada para trás, o topo cai na sombra */}
      <span data-sh className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(0deg, transparent 35%, var(--shade))', opacity: 0 }} />
      {/* Cartas mais fundas na pilha escurecem um pouco */}
      <span data-dim className="pointer-events-none absolute inset-0" style={{ background: 'var(--shade)', opacity: 0 }} />
    </>
  );
}

export function StepStack({
  steps, marquee = 'How It Works', separator, length = 5, aspect = 1.12, radius = 24, tint = '#0a45ff', tintInk = '#ffffff',
  shade = '#040a26', curl = 110, bounce = 0.5, top = 0, children, marqueeClassName = '', className = '', ...rest
}) {
  const section = useRef(null);
  const panel = useRef(null);
  const settings = useRef({ aspect, curl, bounce });
  useEffect(() => {
    settings.current = { aspect, curl, bounce };
  });

  useEffect(() => {
    const sec = section.current;
    const pane = panel.current;
    const els = [...pane.querySelectorAll('[data-step]')];
    const parts = els.map(el => ({
      tilt: el.querySelector('[data-tilt]'),
      tint: el.querySelector('[data-tint]'),
      sh: el.querySelector('[data-sh]'),
      dim: el.querySelector('[data-dim]'),
    }));
    const band = pane.querySelector('[data-band]');
    const unit = pane.querySelector('[data-unit]');
    const deck = pane.querySelector('[data-deck]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = els.length;
    const spring = els.map(() => ({ x: reduced ? 1 : 0, v: 0 }));
    const lean = { x: 0, v: 0 };
    let raf = 0;
    let then = performance.now();
    let clock = 0;
    let P = -1;
    let lastP = 0;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let unitW = 1;
    /* Último valor escrito em cada carta: só toca no estilo quando o valor muda */
    const last = els.map(() => ({}));
    const put = (i, key, val, write) => {
      if (last[i][key] === val) return;
      last[i][key] = val;
      write(val);
    };
    let lastBand = '';

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { aspect } = settings.current;
      // Ajustado para este site: cartas um pouco maiores, para o texto dos passos ficar legível
      const w = W < 640 ? Math.min(W * 0.72, 330, (H * 0.6) / aspect) : Math.min(W * 0.26, 350, (H * 0.6) / aspect);
      size = { w, h: w * aspect };
      els.forEach(el => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      unitW = unit?.offsetWidth || 1;
      if (deck) deck.style.perspective = `${Math.max(800, W * 0.9)}px`;
    };

    const frame = now => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      clock += dt;
      const { curl, bounce } = settings.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced ? 0.86 : clamp((top - rect.top) / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 6));
      const speed = (P - lastP) / Math.max(dt, 1e-3);
      lastP = P;

      // Cada passo sobe na sua janela e depois fica parado enquanto você lê; o último fica na pilha.
      const FIRST = 0.07;
      const LAST = 0.9;
      const GAP = n > 1 ? (LAST - FIRST) / n : LAST - FIRST;
      const RISE = Math.min(0.1, GAP * 0.7);

      // Molas seguem a rolagem: as cartas passam um pouco do ponto e assentam. Subpassos mantêm a mola estável.
      const k = 110;
      const c = 2 * Math.sqrt(k) * (1 - bounce * 0.55);
      const sub = Math.ceil(dt / 0.008);
      els.forEach((_, i) => {
        const goal = reduced ? 1 : clamp((P - FIRST - i * GAP) / RISE);
        const s = spring[i];
        for (let q = 0; q < sub; q++) {
          const h = dt / sub;
          s.v += (k * (goal - s.x) - c * s.v) * h;
          s.x += s.v * h;
        }
      });
      // A pilha se inclina com a velocidade da rolagem, numa mola mais macia.
      const leanGoal = reduced ? 0 : clamp(speed * 26, -1, 1);
      for (let q = 0; q < sub; q++) {
        const h = dt / sub;
        lean.v += (40 * (leanGoal - lean.x) - 2 * Math.sqrt(40) * 0.7 * lean.v) * h;
        lean.x += lean.v * h;
      }

      els.forEach((el, i) => {
        const x = clamp(spring[i].x, -0.1, 1.15);
        const up = clamp(x);
        const part = parts[i];
        if (x <= 0.001 && !reduced) {
          put(i, 'vis', 'hidden', v => { el.style.visibility = v; });
          return;
        }
        put(i, 'vis', 'visible', v => { el.style.visibility = v; });
        // Quantas cartas pousaram sobre esta: ela sobe um pouco e encolhe a partir do topo para cada uma,
        // então todo passo anterior continua aparecendo acima do mais novo.
        let over = 0;
        for (let j = i + 1; j < n; j++) over += clamp(spring[j].x);
        const back = over;
        const rest = up * (1 - Math.min(1, back)); // a carta do topo flutua; as de baixo ficam paradas

        const sway = Math.sin(clock * 0.8 + i * 1.7);
        const y = (1 - x) * (H / 2 + size.h * 0.95) - back * size.h * 0.075 + sway * 3 * rest;
        const z = Math.sin(Math.PI * up) * 60;
        const rx = 12 * (1 - up) + lean.x * 8 * up;
        const rz = (i % 2 ? 1 : -1) * 7 * (1 - up) ** 1.5 + Math.sin(clock * 0.6 + i * 1.3) * 0.8 * rest;
        const scale = 1 - back * 0.05;
        put(i, 'tf', `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(3)})`, v => { el.style.transform = v; });

        // Vem inclinada para trás, apoiada na borda de baixo, e endireita ao pousar.
        const bend = reduced ? 0 : curl * 0.55 * (1 - up) ** 1.4;
        put(i, 'tilt', bend < 0.05 ? 'none' : `rotateX(${bend.toFixed(2)}deg)`, v => { part.tilt.style.transform = v; });
        put(i, 'sh', Math.min(0.5, bend / 90).toFixed(2), v => { part.sh.style.opacity = v; });
        put(i, 'dim', Math.min(0.45, back * 0.12).toFixed(2), v => { part.dim.style.opacity = v; });
        // Cheia de luz ao subir, apagando ao pousar; apagada, a cópia acesa sai do desenho.
        const fill = reduced ? 0 : 1 - smooth(clamp((x - 0.45) / 0.5));
        put(i, 'lit', fill > 0.005, on => { part.tint.style.display = on ? '' : 'none'; });
        if (fill > 0.005) put(i, 'fill', fill.toFixed(3), v => { part.tint.style.opacity = v; });
      });

      // A frase desliza com a rolagem e continua andando sozinha.
      if (band) {
        const bx = -(((P * W * 2.4 + clock * 24) % unitW) + unitW);
        const bt = `translate3d(${bx.toFixed(1)}px, 0, 0)`;
        if (bt !== lastBand) {
          lastBand = bt;
          band.style.transform = bt;
        }
      }

      // Fora da tela, ou com movimento reduzido (um quadro parado), descansa.
      if (visible && !reduced) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: '100px' },
    );
    io.observe(sec);

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    document.fonts?.ready.then(() => {
      layout();
      wake();
    });
    wake();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [steps.length, top]);

  const sep = separator ?? <span className="mx-[0.35em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-[var(--tint)]" />;

  return (
    <section ref={section} className={`relative ${className}`} style={{ height: `calc(${length} * (100svh - ${top}px) + ${top}px)` }} {...rest}>
      <div
        ref={panel}
        className="sticky overflow-hidden"
        style={{ top: `${top}px`, height: `calc(100svh - ${top}px)`, '--tint': tint, '--tint-ink': tintInk, '--shade': shade, '--radius': `${radius}px` }}
      >
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
          <div data-band className={`flex w-max whitespace-nowrap will-change-transform ${marqueeClassName}`}>
            {[0, 1, 2, 3, 4].map(u => (
              <span key={u} data-unit={u === 0 ? '' : undefined} className="flex items-center">
                {marquee}
                {sep}
              </span>
            ))}
          </div>
        </div>
        {/* Cada carta é desenhada sozinha, em ordem, então a mais nova fica sempre por cima da pilha */}
        <div data-deck className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0" style={{ perspectiveOrigin: '0 0' }} aria-hidden="true">
          {steps.map((step, i) => (
            <div key={i} data-step className="absolute top-0 left-0 will-change-transform [transform-style:preserve-3d]" style={{ visibility: 'hidden', transformOrigin: '50% 0%' }}>
              <div data-tilt className="absolute inset-0 will-change-transform" style={{ transformOrigin: '50% 100%' }}>
                <div className="absolute inset-0 overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]" style={{ borderRadius: 'var(--radius)' }}>
                  <Face step={step} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <ol className="sr-only">
          {steps.map((s, i) => (
            <li key={i}>{s.label}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default StepStack;
