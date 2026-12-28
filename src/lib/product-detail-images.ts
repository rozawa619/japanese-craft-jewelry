import {productImageFor,visibleDetailFor,type EditorialImage} from './editorial-images.ts';

export {allowsStylingOnly} from './product-image-policy.ts';
export {visibleDetailFor as productDetailImageFor};

export function productThumbnailFor(productId:string):EditorialImage{
  const image=visibleDetailFor(productId)??productImageFor(productId);
  if(!image)throw new Error('Published product needs a thumbnail illustration: '+productId);
  return image;
}
