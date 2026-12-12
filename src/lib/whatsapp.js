import { WA_NUMBER, STORE, FREE_SHIP } from '../config.js';
import { byId, TONES } from '../data/catalog.js';
import { piecesOf, priceOfWord } from '../data/letras.js';
import { brl } from './format.js';

export const keyOf = l => [l.id, l.size || '', l.color || '', l.aroma || '', l.model || '', l.text || ''].join('|');
/* Preço unitário da linha: as letras personalizadas custam conforme a palavra */
export const unitPrice = l => (byId[l.id].custom === 'letras' ? priceOfWord(l.text) ?? 0 : byId[l.id].price);
export const varLabel = l => [l.text ? `“${l.text}”, ${piecesOf(l.text)} letras` : '', l.size ? `Tam. ${l.size}` : '', l.color ? TONES[l.color] : '', l.aroma || '', l.model || ''].filter(Boolean).join(' · ');
export const subtotalOf = cart => cart.reduce((s, l) => s + unitPrice(l) * l.qty, 0);
export const unitsOf = cart => cart.reduce((s, l) => s + l.qty, 0);
export const waLink = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/** Mensagem do pedido enviada ao WhatsApp, montada a partir da sacola. */
export const buildMessage = (cart, f) => {
  const name = (f.name || '').trim(), cep = (f.cep || '').trim(), note = (f.note || '').trim();
  const mode = f.entrega || 'Entrega';
  const sub = subtotalOf(cart), n = unitsOf(cart);
  const out = [`Olá, ${STORE}! ${name ? `Aqui é ${name}. ` : ''}Quero finalizar este pedido do site:`, ''];
  cart.forEach(l => {
    const p = byId[l.id], v = varLabel(l);
    out.push(`• ${l.qty}x ${p.name}${v ? ` (${v})` : ''}: ${brl(unitPrice(l) * l.qty)}`);
  });
  out.push('', `*Subtotal: ${brl(sub)}* (${n} ${n === 1 ? 'item' : 'itens'})`);
  if (sub >= FREE_SHIP) out.push('Frete grátis');
  out.push(`Recebimento: ${mode}${cep ? ` (${cep})` : ''}`);
  if (note) out.push(`Observação: ${note}`);
  out.push('', 'Pode me passar as formas de pagamento e o prazo?');
  return out.join('\n');
};
