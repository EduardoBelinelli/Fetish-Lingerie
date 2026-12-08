import { memo } from 'react';
import Art from './Art.jsx';

export const photoSrc = path => `${import.meta.env.BASE_URL}${path}`;

/* Foto do produto (campo images do catálogo) ou, sem foto, a ilustração em SVG.
   index escolhe a foto; alt mostra a segunda foto por cima, revelada no hover do card. */
function ProductVisual({ p, tone, index = 0, alt = false, eager = false }) {
  if (!p.images?.length) return <Art kind={p.art} tone={tone} />;
  const second = alt && p.images[1];
  return (
    <>
      <img className="photo" src={photoSrc(p.images[index] || p.images[0])} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {second && <img className="photo photo-alt" src={photoSrc(second)} alt="" loading="lazy" decoding="async" />}
    </>
  );
}
export default memo(ProductVisual);
