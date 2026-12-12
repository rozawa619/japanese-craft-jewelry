import raw from '../data/product-detail-images.json' with {type:'json'};
import {productImageFor,type EditorialImage} from './editorial-images.ts';
const images=raw as Record<string,EditorialImage>;
/** The restored listing used its original styling image before the standalone series. */
export function allowsStylingOnly(productId:string):boolean{
 return productId==='hamamatsuya-18k-pierced';
}
export function productDetailImageFor(productId:string):EditorialImage|undefined{
 const image=images[productId];
 if(!image&&allowsStylingOnly(productId))return undefined;
 if(!image||!/^images\/solo-[a-z0-9-]+-v\d+\.webp$/.test(image.path))throw new Error('Published product needs its registered AI detail image: '+productId);
 return image;
}

export function productThumbnailFor(productId:string):EditorialImage{
 const image=productDetailImageFor(productId)??productImageFor(productId);
 if(!image)throw new Error('Published product needs a thumbnail illustration: '+productId);
 return image;
}
