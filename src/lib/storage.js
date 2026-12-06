/* localStorage pode faltar ou lançar erro (modo privado, iframes): falha em silêncio. */
export const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem persistência */ } }
};
