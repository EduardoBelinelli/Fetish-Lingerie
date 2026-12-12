import { memo } from 'react';
import { photosOf } from '../data/catalog.js';
import Art from './Art.jsx';

export const photoSrc = path => `${import.meta.env.BASE_URL}${path}`;

/* Foto do produto (campo images do catálogo, ou colorImages/aromaImages/modelImages da opção escolhida) ou, sem foto, a ilustração em SVG.
   index escolhe a foto; alt mostra a segunda foto por cima, revelada no hover do card. */
function ProductVisual({ p, tone, color, aroma, model, index = 0, alt = false, eager = false }) {
  const imgs = photosOf(p, { color, aroma, model });
  if (!imgs.length) return <Art kind={p.art} tone={tone} />;
  const second = alt && imgs[1];
  return (
    <>
      <img className="photo" src={photoSrc(imgs[index] || imgs[0])} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {second && <img className="photo photo-alt" src={photoSrc(second)} alt="" loading="lazy" decoding="async" />}
    </>
  );
}
export default memo(ProductVisual);
