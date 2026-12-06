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
   - art/tone: ilustração do produto e sua cor (veja lib/art.js e TONES no catálogo) */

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
