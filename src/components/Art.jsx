import { memo } from 'react';
import { artInner } from '../lib/art.js';

/* Ilustração de produto. A marcação vem de lib/art.js (constantes internas, nunca dados do usuário). */
function Art({ kind, tone = 'amar' }) {
  return <svg className="art" viewBox="0 0 200 200" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: artInner(kind, tone) }} />;
}
export default memo(Art);
