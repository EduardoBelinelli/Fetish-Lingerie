/* CEP da cliente: máscara, consulta ao ViaCEP (serviço público e gratuito) e endereço para a mensagem do pedido. */
export const cepDigits = v => String(v || '').replace(/\D/g, '').slice(0, 8);
export const maskCep = v => { const d = cepDigits(v); return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d; };

/** Endereço do CEP, ou null se o CEP não existe. Lança erro se o serviço falhar (sem internet, fora do ar). */
export async function lookupCep(digits, signal) {
  const r = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal });
  if (!r.ok) throw new Error(`ViaCEP ${r.status}`);
  const j = await r.json();
  if (j.erro) return null;
  return { cep: j.cep, street: j.logradouro || '', district: j.bairro || '', city: j.localidade || '', uf: j.uf || '' };
}

/* "Rua X, 123 - Bairro, Cidade/UF" (número e bairro só quando existem) */
export const addressLine = (a, num = '') => {
  const street = [a.street, num.trim()].filter(Boolean).join(', ');
  const place = [a.district, a.city && `${a.city}/${a.uf}`].filter(Boolean).join(', ');
  return [street, place].filter(Boolean).join(' - ');
};

export const mapsLink = (a, num = '') => {
  const q = [[a.street, num.trim()].filter(Boolean).join(', '), a.district, `${a.city} - ${a.uf}`, a.cep].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
};
