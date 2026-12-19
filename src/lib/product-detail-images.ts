import raw from '../data/product-detail-images.json' with {type:'json'};
import {displayImage,productImageFor,type EditorialImage} from './editorial-images.ts';
import {allowsStylingOnly,isSoloImagePath} from './product-image-policy.ts';

export {allowsStylingOnly} from './product-image-policy.ts';

const images=raw as Record<string,EditorialImage>;
export function productDetailImageFor(productId:string):EditorialImage|undefined{
 const image=images[productId];
 if(!image&&allowsStylingOnly(productId))return undefined;
 if(!image||!isSoloImagePath(image.path))throw new Error('Published product needs its registered AI detail image: '+productId);
 return displayImage(productId,image);
}

export function productThumbnailFor(productId:string):EditorialImage{
 const image=productDetailImageFor(productId)??productImageFor(productId);
 if(!image)throw new Error('Published product needs a thumbnail illustration: '+productId);
 return displayImage(productId,image);
}
