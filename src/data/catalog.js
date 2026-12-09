/* Catálogo de exemplo: troque pelos produtos reais da loja.
   tone/colors usam as chaves de TONES; sizes e aromas são opcionais. */
export const TONES = { amar: 'Amaranto', rose: 'Rosé', noir: 'Noir', alab: 'Pérola' };
export const SWATCH = { amar: '#720026', rose: '#CB807D', noir: '#2A000E', alab: '#E6E6E9' };
export const WIN = { amar: 'w-rose', rose: 'w-amar', noir: 'w-rose', alab: 'w-amar' };

export const CATS = [
  { id: 'lingerie', name: 'Lingerie', desc: 'Renda, cetim e transparências', art: 'bra', tone: 'amar' },
  { id: 'toys', name: 'Brinquedos', desc: 'Vibradores, sugadores e massageadores', art: 'suction', tone: 'rose' },
  { id: 'cosmeticos', name: 'Cosméticos', desc: 'Óleos, géis, brumas e velas beijáveis', art: 'candle', tone: 'alab' },
  { id: 'fetiche', name: 'Fetiche', desc: 'Vendas, algemas, chicotes e plumas', art: 'cuffs', tone: 'amar' },
  { id: 'ele', name: 'Para ele', desc: 'Anéis, géis prolongadores e cuecas', art: 'ring', tone: 'noir' },
  { id: 'kits', name: 'Kits & presentes', desc: 'Prontos para presentear', art: 'box', tone: 'amar' }
];
export const AUD = { ela: 'Para ela', ele: 'Para ele', casal: 'Para vocês' };

/* images: fotos reais, opcional. Coloque os arquivos em public/products/ e liste 'products/arquivo.webp'.
   A primeira é a capa; a segunda aparece no hover do card; todas viram miniaturas no detalhe.
   Use fotos em 4:5 (ex.: 1000 × 1250) para não haver corte. Sem images, o produto usa a ilustração (art). */
export const PRODUCTS = [
  { id: 'kit-sedenta-69', cat: 'cosmeticos', name: 'Kit Sedenta Por 6/9', price: 59.9, art: 'box', tone: 'rose', tag: 'Novo', aud: ['casal'], images: ['products/kit-sedenta-69.webp'], desc: 'Kit com 2 unidades de 7 ml: sabor chiclete que esquenta e sabor menta que gela e vibra.' },
  { id: 'lubrificante-kgel', cat: 'cosmeticos', name: 'Lubrificante Íntimo Kgel Tradicional', price: 29.9, art: 'tube', tone: 'alab', aud: ['ela', 'ele', 'casal'], images: ['products/lubrificante-kgel.webp'], desc: 'Lubrificante íntimo tradicional, seguro e discreto. 50 g.' },
  { id: 'gel-sedenta-molhadinha', cat: 'cosmeticos', name: 'Gel Deslizante Sedenta Molhadinha', price: 24.9, art: 'tube', tone: 'rose', aud: ['ela', 'casal'], images: ['products/gel-sedenta-molhadinha.webp'], desc: 'Gel deslizante neutro. 18 g.' },
  { id: 'gel-breeze', cat: 'cosmeticos', name: 'Gel Deslizante Breeze', price: 49.9, art: 'tube', tone: 'noir', tag: 'Novo', aud: ['ela', 'ele', 'casal'], images: ['products/gel-breeze.webp'], desc: 'Gel deslizante com terpenos e extrato de cannabis (sem efeito psicoativo). Mais conforto e maciez. 60 ml.' },
  { id: 'conjunto-renda-vinho', cat: 'lingerie', name: 'Conjunto Renda Vinho', price: 159.9, art: 'bra', tone: 'amar', tag: 'Novo', aud: ['ela'], sizes: ['P', 'M', 'G', 'GG'], images: ['products/conjunto-renda-vinho.webp', 'products/conjunto-renda-vinho-2.webp'], desc: 'Sutiã com bojo em renda, base em tule transparente e pingente dourado, com calcinha fio em renda.' },
  { id: 'vibrador-wand-my-magic', cat: 'toys', name: 'Vibrador Wand My Magic', price: 189.9, art: 'wand', tone: 'rose', tag: 'Novo', aud: ['ela', 'casal'], images: ['products/vibrador-wand-my-magic.webp'], desc: 'Massageador wand em silicone macio com 20 modos de vibração e cabeça arredondada.' },
  { id: 'sugador-my-rose', cat: 'toys', name: 'Sugador My Rose', price: 199.9, art: 'suction', tone: 'amar', tag: 'Mais desejado', aud: ['ela'], images: ['products/sugador-my-rose.webp'], desc: 'Sugador em formato de rosa, em silicone macio, com estimulação por ondas de pressão.' },
  { id: 'gel-massagem-nocucedim', cat: 'cosmeticos', name: 'Gel de Massagem Nocucedim', price: 29.9, art: 'bottle', tone: 'alab', aud: ['casal'], images: ['products/gel-massagem-nocucedim.webp'], desc: 'Gel de massagem corporal da linha Erótico Genérico. 18 ml.' },
  { id: 'gel-massagem-nabucetim', cat: 'cosmeticos', name: 'Gel de Massagem Nabucetim', price: 29.9, art: 'bottle', tone: 'rose', aud: ['ela', 'casal'], images: ['products/gel-massagem-nabucetim.webp'], desc: 'Gel de massagem corporal da linha Erótico Genérico. Use a imaginação e sinta prazer sem moderação. 18 ml.' },
  { id: 'conjunto-bordado-lilas', cat: 'lingerie', name: 'Conjunto Bordado Lilás', price: 169.9, art: 'bra', tone: 'rose', tag: 'Novo', aud: ['ela'], sizes: ['P', 'M', 'G', 'GG'], images: ['products/conjunto-bordado-lilas.webp', 'products/conjunto-bordado-lilas-2.webp'], desc: 'Sutiã com aro em tule transparente bordado com flores, pingente de coração e calcinha fio combinando.' },
  { id: 'pingentes-letra-dourados', cat: 'lingerie', name: 'Pingentes de Letra Dourados', price: 14.9, art: 'box', tone: 'alab', tag: 'Novo', aud: ['ela', 'casal'], images: ['products/pingentes-letra-dourados.webp'], desc: 'Letras e corações dourados para personalizar a lingerie com nome ou iniciais. Informe as letras na observação do pedido.' },
  { id: 'renda-noir', cat: 'lingerie', name: 'Conjunto Renda Noir', price: 189.9, old: 229.9, art: 'bra', tag: 'Mais desejado', aud: ['ela'], sizes: ['P', 'M', 'G', 'GG'], colors: ['amar', 'noir', 'rose'], desc: 'Sutiã com bojo leve e calcinha fio em renda francesa. Alças reguláveis e fecho triplo.' },
  { id: 'body-aurora', cat: 'lingerie', name: 'Body Cetim Aurora', price: 219.9, art: 'body', tag: 'Novo', aud: ['ela'], sizes: ['P', 'M', 'G', 'GG'], colors: ['rose', 'amar', 'noir'], desc: 'Body em cetim com decote profundo, recorte em renda e fecho de colchetes.' },
  { id: 'robe-seda', cat: 'lingerie', name: 'Robe Seda Noturna', price: 259.9, art: 'robe', aud: ['ela'], sizes: ['P/M', 'G/GG'], colors: ['amar', 'alab', 'noir'], desc: 'Robe curto em cetim acetinado, mangas amplas e faixa para amarrar na cintura.' },
  { id: 'camisola-lua', cat: 'lingerie', name: 'Camisola Cetim Lua', price: 169.9, art: 'body', aud: ['ela'], sizes: ['P', 'M', 'G', 'GG'], colors: ['alab', 'rose', 'amar'], desc: 'Camisola curta de alcinha em cetim fluido, com barra de renda.' },
  { id: 'meia-liga', cat: 'lingerie', name: 'Meia 7/8 com Cinta-liga', price: 79.9, art: 'stockings', aud: ['ela'], sizes: ['Único', 'Plus'], colors: ['noir', 'alab'], desc: 'Meia fio 15 com barra de renda e cinta-liga ajustável.' },
  { id: 'bullet-petala', cat: 'toys', name: 'Vibrador Bullet Pétala', price: 149.9, art: 'bullet', tag: 'Novo', aud: ['ela', 'casal'], colors: ['rose', 'amar', 'alab'], desc: 'Compacto e silencioso, 10 modos de vibração, silicone macio e recarga USB.' },
  { id: 'sugador-sopro', cat: 'toys', name: 'Sugador Sopro', price: 279.9, old: 319.9, art: 'suction', tag: 'Mais vendido', aud: ['ela'], colors: ['rose', 'amar'], desc: 'Estimulação por ondas de pressão com 7 intensidades. À prova d’água e recarregável.' },
  { id: 'wand-lua', cat: 'toys', name: 'Massageador Wand Lua', price: 329.9, art: 'wand', aud: ['ela', 'casal'], colors: ['alab', 'rose'], desc: 'Cabeça flexível, motor potente e silencioso, 20 padrões de vibração.' },
  { id: 'ovo-controle', cat: 'toys', name: 'Ovo Vibratório com Controle', price: 199.9, art: 'egg', aud: ['casal', 'ela'], colors: ['amar', 'rose'], desc: 'Controle sem fio com alcance de até 10 m. Feito para brincar a dois.' },
  { id: 'oleo-beijavel', cat: 'cosmeticos', name: 'Óleo Beijável para Massagem', price: 59.9, art: 'bottle', tone: 'rose', aud: ['casal'], aromas: ['Morango', 'Chocolate', 'Frutas vermelhas'], desc: 'Desliza, aquece levemente e tem sabor. 120 ml.' },
  { id: 'vela-massagem', cat: 'cosmeticos', name: 'Vela de Massagem Beijável', price: 69.9, art: 'candle', tone: 'alab', tag: 'Mais vendido', aud: ['casal'], aromas: ['Baunilha', 'Cereja', 'Canela'], desc: 'Derrete em óleo morno para massagem. Queima por cerca de 20 horas.' },
  { id: 'gel-esquenta', cat: 'cosmeticos', name: 'Gel Esquenta & Esfria', price: 39.9, art: 'tube', tone: 'rose', aud: ['casal'], desc: 'Sensação térmica que alterna ao toque e ao sopro. 15 g.' },
  { id: 'lubrificante-agua', cat: 'cosmeticos', name: 'Lubrificante Íntimo Base Água', price: 34.9, art: 'tube', tone: 'alab', aud: ['ela', 'ele', 'casal'], desc: 'Neutro, sem cheiro e compatível com preservativos e brinquedos de silicone. 60 g.' },
  { id: 'bruma-desejo', cat: 'cosmeticos', name: 'Bruma Corporal Desejo', price: 89.9, art: 'perfume', tone: 'amar', aud: ['ela'], desc: 'Notas de rosa, âmbar e pimenta-rosa para borrifar na pele e nos lençóis. 100 ml.' },
  { id: 'algema-pelucia', cat: 'fetiche', name: 'Algema de Pelúcia', price: 49.9, art: 'cuffs', aud: ['casal'], colors: ['rose', 'noir', 'amar'], desc: 'Metal revestido de pelúcia, com chave e trava de segurança.' },
  { id: 'venda-cetim', cat: 'fetiche', name: 'Venda de Cetim', price: 34.9, art: 'mask', aud: ['casal'], colors: ['noir', 'amar', 'rose'], desc: 'Cetim duplo com elástico macio. Bloqueia toda a luz.' },
  { id: 'chicote-mini', cat: 'fetiche', name: 'Chicote Mini de Couro', price: 89.9, art: 'crop', aud: ['casal'], colors: ['noir', 'amar'], desc: 'Haste flexível com ponta em couro. 45 cm.' },
  { id: 'pluma', cat: 'fetiche', name: 'Pluma Provocante', price: 29.9, art: 'feather', aud: ['casal', 'ela'], colors: ['rose', 'alab'], desc: 'Pluma natural com cabo, para carícias leves pelo corpo.' },
  { id: 'anel-vibra', cat: 'ele', name: 'Anel Peniano Vibratório', price: 89.9, art: 'ring', tag: 'Novo', aud: ['ele', 'casal'], colors: ['noir', 'amar'], desc: 'Silicone elástico com cápsula vibratória removível.' },
  { id: 'gel-prolongador', cat: 'ele', name: 'Gel Prolongador', price: 44.9, art: 'tube', tone: 'noir', aud: ['ele'], desc: 'Leve efeito dessensibilizante para prolongar o momento. 17 g.' },
  { id: 'boxer-cetim', cat: 'ele', name: 'Cueca Boxer Cetim', price: 79.9, art: 'boxer', aud: ['ele'], sizes: ['P', 'M', 'G', 'GG'], colors: ['noir', 'amar'], desc: 'Cetim com elástico confortável. Para quem também gosta de se vestir para a noite.' },
  { id: 'kit-noite', cat: 'kits', name: 'Kit Noite a Dois', price: 189.9, old: 214.6, art: 'box', tone: 'amar', tag: 'Presente', aud: ['casal'], desc: 'Vela de massagem, venda de cetim, algema de pelúcia e óleo beijável numa caixa sem marca.' },
  { id: 'kit-spa', cat: 'kits', name: 'Kit Spa Sensual', price: 179.9, old: 219.7, art: 'box', tone: 'rose', aud: ['ela', 'casal'], desc: 'Bruma corporal, óleo beijável e vela de massagem com fita de cetim.' },
  { id: 'dado-duplo', cat: 'kits', name: 'Dado Erótico Duplo', price: 24.9, art: 'dice', tone: 'alab', aud: ['casal'], desc: 'Um dado de ações e outro de lugares do corpo. Para quebrar a rotina.' }
];
export const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
export const catName = id => (CATS.find(c => c.id === id) || {}).name || '';
export const defTone = p => (p.colors ? p.colors[0] : p.tone || 'amar');
