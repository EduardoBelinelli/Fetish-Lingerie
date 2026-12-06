import { byId } from './catalog.js';

/* Banners do topo, na ordem em que aparecem. O círculo à direita mostra o próximo e o abre ao clicar.

   Campos:
   - kicker:   duas linhas curtas no canto superior esquerdo
   - headline: título grande (aparece em caixa alta)
   - promo:    opcional, { was, now } mostra "de R$ X por R$ Y" abaixo do título
   - cta:      botão. Use UM destes destinos:
                 cat: 'lingerie'      abre a vitrine filtrada pela categoria
                 aud: 'casal'         abre a vitrine filtrada por público (ela, ele, casal)
                 add: 'kit-noite'     coloca o produto direto na sacola
                 href: '#duvidas'     vai para qualquer link ou seção
   - name:     nome grande no canto inferior esquerdo
   - text:     parágrafo curto no rodapé do banner
   - image:    opcional, foto de fundo. Coloque o arquivo em public/banners/ e use 'banners/arquivo.jpg'.
               Sem foto, o banner usa a ilustração (art + tone) sobre o fundo (field).
   - field:    cor de fundo: 'amar' | 'rose' | 'alab' | 'wine'
   - ink:      cor do texto: 'light' (fundo escuro) ou 'dark' (fundo claro). Ajuste ao trocar por foto.
   - art/tone: ilustração do produto e sua cor (veja lib/art.js e TONES no catálogo)

   Banner de arte pronta (a imagem já traz textos e botão), use mode: 'art':
   - image:       a arte do computador e do tablet deitado. Ela cobre o banner inteiro, sem bordas:
                  use uma arte larga (cerca de 21:9, ex.: 2560 × 1086) com textos e pessoas na faixa central
   - artPos:      ponto da arte que fica sempre visível quando a tela corta as laterais (padrão '50% 50%')
   - alt:         o texto escrito na arte, para leitores de tela e buscadores
   - href:        para onde vai o clique no banner
   - focus:       ponto da arte usado no recorte do celular quando não há imageMobile
   - imageMobile: opcional, versão vertical da arte (3:4, ex.: 1080 × 1440), usada no celular e no tablet em pé.
                  Sem ela, o celular mostra o recorte em focus com kicker, headline, cta, name e text por cima.
   - altMobile:   o texto escrito na arte vertical (se for diferente da horizontal)
   - peek / peekMobile: enquadramento da arte no círculo de prévia, no computador e no celular:
                  { pos: object-position, origin: centro do zoom, zoom: ampliação (padrão 1.8) }. Sem eles, usa focus. */

const kit = byId['kit-noite'];

export const BANNERS = [
  {
    id: 'seda',
    kicker: ['Coleção Seda Noturna', 'renda, cetim e transparência'],
    headline: 'Desejo também se veste',
    cta: { label: 'Ver lingerie', cat: 'lingerie' },
    name: 'Lingerie',
    text: 'Peças do P ao GG pensadas para abraçar o corpo, com renda francesa, cetim acetinado e alças reguláveis.',
    field: 'amar', ink: 'light', art: 'bra', tone: 'rose', image: null
  },
  {
    id: 'privacidade',
    mode: 'art',
    image: 'banners/entrega-discreta.webp',
    imageMobile: 'banners/privacidade-mobile.webp',
    altMobile: 'Entregas totais discretas e seguras. Seu prazer é nosso segredo. Caixa sem identificação, dados protegidos, envio rápido.',
    alt: 'Entrega discreta. Seu segredo está seguro conosco. Embalagem anônima, sem identificação de conteúdo. Sua privacidade é nossa prioridade máxima.',
    href: '#vitrine',
    artPos: '60% 35%',
    focus: '30% 30%',
    peek: { pos: '30% 50%', origin: '41% 8%' },
    peekMobile: { pos: '50% 0%', origin: '19% 0%', zoom: 2.6 },
    /* textos usados no celular só quando não há imageMobile */
    kicker: ['Embalagem 100% discreta', 'sem nomes ou logos'],
    headline: 'Sua privacidade é nossa prioridade',
    cta: { label: 'Conheça nossos produtos', href: '#vitrine' },
    name: 'Privacidade',
    text: 'Caixa sem marca, compra e dados seguros. Receba em casa sem preocupações.',
    field: 'art', ink: 'light'
  },
  {
    id: 'brinquedos',
    kicker: ['Silenciosos, recarregáveis', 'e à prova d’água'],
    headline: 'Prazer que cabe na palma da mão',
    cta: { label: 'Ver brinquedos', cat: 'toys' },
    name: 'Brinquedos',
    text: 'Vibradores, sugadores e massageadores entregues em caixa sem identificação e com remetente neutro.',
    field: 'rose', ink: 'dark', art: 'suction', tone: 'amar', image: null
  },
  {
    id: 'kit-noite',
    kicker: ['Promoção', 'para presentear a dois'],
    headline: kit.name,
    promo: { was: kit.old, now: kit.price },
    cta: { label: 'Adicionar à sacola', add: kit.id },
    name: 'Kits a dois',
    text: 'Vela de massagem, venda de cetim, algema de pelúcia e óleo beijável numa caixa sem marca.',
    field: 'alab', ink: 'dark', art: 'box', tone: 'amar', image: null
  }
];
