export const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
