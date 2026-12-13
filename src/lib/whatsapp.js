import { WHATSAPP_NUMBER, STORE_NAME } from '../config.js';
import { byId, TONES } from '../data/catalog.js';
import { piecesOf, priceOfWord } from '../data/letras.js';
import { addressLine, cepDigits, mapsLink, maskCep } from './cep.js';

export const keyOf = l => [l.id, l.size || '', l.color || '', l.aroma || '', l.model || '', l.text || ''].join('|');
/* Preço unitário da linha: as letras personalizadas custam conforme a palavra */
export const unitPrice = l => (byId[l.id].custom === 'letras' ? priceOfWord(l.text) ?? 0 : byId[l.id].price);
export const varLabel = l => [l.text ? `“${l.text}”, ${piecesOf(l.text)} letras` : '', l.size ? `Tam. ${l.size}` : '', l.color ? TONES[l.color] : '', l.aroma || '', l.model || ''].filter(Boolean).join(' · ');
export const subtotalOf = cart => cart.reduce((s, l) => s + unitPrice(l) * l.qty, 0);
export const unitsOf = cart => cart.reduce((s, l) => s + l.qty, 0);
/* api.whatsapp.com/send em vez de wa.me: o redirecionamento do wa.me corrompe emojis de 4 bytes (👋 🛍️ 📦 💰 😊) */
export const waLink = text => `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const money = v => BRL.format(v);
const LINE = '━━━━━━━━━━━━━━';

/* Variações escolhidas, na ordem em que fazem sentido no pedido, separadas por " / " */
const variationOf = l => [
  l.text ? `“${l.text}” (${piecesOf(l.text)} letras)` : '',
  l.model || '',
  l.color ? TONES[l.color] : '',
  l.aroma || '',
  l.size ? `Tam. ${l.size}` : ''
].filter(Boolean).join(' / ');

/* Dados opcionais do formulário da sacola: só entram as linhas preenchidas.
   Com o CEP encontrado, vai o endereço completo e o link do mapa; sem ele, só o CEP digitado. */
const customerLines = (f = {}) => {
  const name = (f.name || '').trim(), note = (f.note || '').trim(), cep = cepDigits(f.cep);
  const addr = f.addr && cepDigits(f.addr.cep) === cep ? f.addr : null;
  const where = addr
    ? [`Entrega: ${addressLine(addr, f.num || '')}`, `CEP: ${addr.cep}`, `📍 Localização: ${mapsLink(addr, f.num || '')}`]
    : cep.length === 8 ? [`CEP: ${maskCep(cep)}`] : [];
  return [name && `Nome: ${name}`, ...where, note && `Observação: ${note}`].filter(Boolean);
};

/** Mensagem do pedido para o WhatsApp, montada a partir dos itens da sacola.
    customer (opcional) = campos do formulário da sacola; sem eles, o texto segue o modelo exato. */
export const buildWhatsAppMessage = (cartItems, customer) => {
  const out = [`Olá! 👋 Vim pelo site da *${STORE_NAME}* e gostaria de fazer este pedido:`, '', '🛍️ *MEU PEDIDO*', ''];
  cartItems.forEach((l, i) => {
    const unit = unitPrice(l), v = variationOf(l);
    if (i) out.push('');
    out.push(`*${i + 1}. ${byId[l.id].name}*`);
    if (v) out.push(`   Modelo: ${v}`);
    out.push(`   Qtd: ${l.qty} × ${money(unit)} = *${money(unit * l.qty)}*`);
  });
  out.push('', LINE, `📦 Itens: ${unitsOf(cartItems)}`, `💰 *Subtotal: ${money(subtotalOf(cartItems))}*`, LINE);
  const extra = customerLines(customer);
  if (extra.length) out.push('', ...extra);
  out.push('', 'Pode me passar o valor do frete e as formas de pagamento? 😊');
  return out.join('\n');
};

/** Abre o pedido no WhatsApp em nova aba. Sacola vazia: não faz nada. A sacola não é limpa. */
export const openWhatsApp = (cartItems, customer) => {
  if (!cartItems.length) return;
  window.open(waLink(buildWhatsAppMessage(cartItems, customer)), '_blank', 'noopener');
};
