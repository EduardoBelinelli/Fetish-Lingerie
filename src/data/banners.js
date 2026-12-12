/* Banners do topo, na ordem em que aparecem. O círculo à direita mostra o próximo e o abre ao clicar.

   Campos:
   - kicker:   duas linhas curtas no canto superior esquerdo
   - headline: título grande (aparece em caixa alta)
   - promo:    opcional, { was, now } mostra "de R$ X por R$ Y" abaixo do título
   - cta:      botão. Use UM destes destinos:
                 cat: 'lingerie'      abre a vitrine filtrada pela categoria
                 aud: 'casal'         abre a vitrine filtrada por público (ela, ele, casal)
                 add: 'algema-pelucia' coloca o produto direto na sacola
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
   Ao TROCAR uma arte, salve com um nome de arquivo novo: com o mesmo nome, navegadores que já visitaram
   o site continuam mostrando a versão antiga guardada em cache.
   - safeMobile:  faixa da arte vertical que deve ficar visível no celular, [topo, base] em fração da altura
                  (ex.: [0.11, 0.92] = do gorro ao preço). A arte sempre cobre o banner inteiro, sem distorcer;
                  se precisar cortar em altura, o corte mira o centro dessa faixa. Use artes verticais largas,
                  perto de 4:5 (ex.: 1100 × 1376): nos celulares o corte sai das laterais e a faixa fica inteira.
   - peek / peekMobile: enquadramento da arte no círculo de prévia, no computador e no celular:
                  { pos: object-position, origin: centro do zoom, zoom: ampliação (padrão 1.8) }. Sem eles, usa focus. */

export const BANNERS = [
  {
    id: 'camisola-vermelha',
    mode: 'art',
    image: 'banners/camisola-vermelha.webp',
    imageMobile: 'banners/camisola-vermelha-celular-v3.webp',
    alt: 'Camisola Vermelha por R$ 65,00',
    href: '#vitrine',
    /* no computador a arte (16:9) cobre o banner inteiro; o corte sai mais de baixo, preservando o gorro e o preço */
    artPos: '50% 35%',
    focus: '30% 40%',
    safeMobile: [0.11, 0.92],
    peek: { pos: '0% 50%', origin: '1.5% 18%', zoom: 1.63 },
    peekMobile: { pos: '50% 15%', origin: '30% 14%', zoom: 1.8 },
    /* campos obrigatórios do formato; com arte vertical eles não aparecem (a arte já traz nome e preço) */
    kicker: ['Especial de Natal', 'lingerie vermelha'],
    headline: 'Camisola Vermelha',
    cta: { label: 'Ver lingerie', cat: 'lingerie' },
    name: 'Natal',
    text: 'Camisola vermelha em renda por R$ 65,00.',
    field: 'art', ink: 'light'
  },
  {
    id: 'conjunto-branco',
    mode: 'art',
    image: 'banners/conjunto-branco.webp',
    imageMobile: 'banners/conjunto-branco-celular.webp',
    alt: 'Conjunto Branco de Renda por R$ 79,90',
    href: '#vitrine',
    /* o cabelo encosta no topo da arte: no computador o corte sai todo de baixo */
    artPos: '50% 0%',
    focus: '20% 30%',
    safeMobile: [0.01, 0.91],
    /* o cabelo encosta no topo: o zoom parte da borda de cima (origem 0%) para a cabeça não sair do círculo */
    peek: { pos: '0% 50%', origin: '-5% 0%', zoom: 1.25 },
    peekMobile: { pos: '50% 0%', origin: '45% 0%', zoom: 1.5 },
    /* campos obrigatórios do formato; com arte vertical eles não aparecem (a arte já traz nome e preço) */
    kicker: ['Nova coleção', 'renda branca'],
    headline: 'Conjunto Branco de Renda',
    cta: { label: 'Ver lingerie', cat: 'lingerie' },
    name: 'Renda branca',
    text: 'Conjunto branco de renda por R$ 79,90.',
    field: 'art', ink: 'light'
  },
  {
    id: 'entrega-salvador',
    mode: 'art',
    image: 'banners/entrega-salvador.webp',
    imageMobile: 'banners/entrega-salvador-celular.webp',
    alt: 'Entregamos em toda Salvador. Receba seu pedido com rapidez e total discrição, onde você estiver.',
    href: '#vitrine',
    /* do presente do alto aos presentes de baixo; o corte sai um pouco mais de baixo, na seda */
    artPos: '50% 45%',
    focus: '30% 40%',
    /* do alfinete dourado até o fim do texto */
    safeMobile: [0.04, 0.86],
    peek: { pos: '0% 50%', origin: '47% 40%', zoom: 1.6 },
    peekMobile: { pos: '50% 0%', origin: '52% 28%', zoom: 1.9 },
    /* campos obrigatórios do formato; com arte vertical eles não aparecem (a arte já traz os textos) */
    kicker: ['Entrega local', 'rápida e discreta'],
    headline: 'Entregamos em toda Salvador',
    cta: { label: 'Ver produtos', href: '#vitrine' },
    name: 'Salvador',
    text: 'Receba seu pedido com rapidez e total discrição, onde você estiver.',
    field: 'art', ink: 'light'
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
  }
];
