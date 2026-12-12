import test from 'node:test';
import assert from 'node:assert/strict';
import {videoJewelryFor,wearingVideosFor} from '../src/lib/video-jewelry.ts';
import {productImageFor} from '../src/lib/editorial-images.ts';

const visible='listed_on_public_profile';
const post=(number:number,productId:string)=>({
 url:`https://www.tiktok.com/@soracraftdiary/video/${number}`,
 availability:visible,productId,
});
const oldProfile='https://www.tiktok.com/@soracraftdiary/video/';
const currentProfile='https://www.tiktok.com/@ayanosesora/video/';

test('only publicly matched products appear, once each in the order of the registry',()=>{
 const products=[
  {id:'first',publishStatus:'published'}, {id:'second',publishStatus:'published'},
  {id:'unverified',publishStatus:'published'}, {id:'draft',publishStatus:'draft'},
  {id:'unrelated-account',publishStatus:'published'},
 ] as const;
 const items=videoJewelryFor(products,[
  {...post(1,'unverified'),availability:'unconfirmed'},post(2,'second'),
  post(3,'first'),post(4,'second'),post(5,'draft'),post(6,'missing'),
  {...post(7,'unrelated-account'),url:'https://www.tiktok.com/@another-account/video/7'},
  {...post(8,'unverified'),url:null},
 ]);
 assert.deepEqual(items.map(item=>item.product.id),['second','first']);
});

test('a posted product remains linked and gets a thumbnail only when the current image matches a record',()=>{
 const product={id:'hamamatsuya-pendant',publishStatus:'published'} as const;
 const current=productImageFor(product.id);
 assert.ok(current);
 const previous={...post(1,product.id),imageAssetId:'past-image',siteImagePath:current.path};
 assert.deepEqual(videoJewelryFor([product],[previous]),[{product,image:undefined}]);
 const wrongPath={...post(2,product.id),imageAssetId:current.assetId,siteImagePath:'images/past-image.webp'};
 assert.deepEqual(videoJewelryFor([product],[wrongPath]),[{product,image:undefined}]);
 const matched={...post(3,product.id),imageAssetId:current.assetId,siteImagePath:current.path};
 assert.deepEqual(videoJewelryFor([product],[previous,matched]),[{product,image:current}]);
});

test('a verified archived portrait can use its reviewed revision as the profile thumbnail',()=>{
 const product={id:'morphosphere-ultramarine-pansy-pierced-earrings',publishStatus:'published'} as const;
 const current=productImageFor(product.id);
 assert.ok(current);
 const archived={...post(1,product.id),imageAssetId:'ai-morphosphere-blue-pansy-styling-v9',siteImagePath:'images/morphosphere-blue-pansy-styling-v9.webp'};
 assert.deepEqual(videoJewelryFor([product],[archived]),[{product,image:current}]);
 assert.deepEqual(videoJewelryFor([product],[{...archived,siteImagePath:current.path}]),[{product,image:undefined}]);
});

test('wearing links require a published product and its current or archived-revised image',()=>{
 const product={id:'hamamatsuya-pendant',publishStatus:'published'} as const;
 const current=productImageFor(product.id)!;
 const matching={...post(1,product.id),imageAssetId:current.assetId,siteImagePath:current.path};
 const instagram={...matching,url:'https://www.instagram.com/reel/Abc_123-/'};
 const newAccount={...matching,url:'https://www.tiktok.com/@ayanosesora/video/2'};
 assert.deepEqual(wearingVideosFor(product,[matching,matching,instagram,newAccount,
  {...matching,availability:'unconfirmed'},{...matching,productId:'different'},
  {...matching,siteImagePath:'images/wrong.webp'},{...matching,url:'https://www.tiktok.com/@other/video/3'},
  {...matching,url:'https://www.instagram.com/soracraftdiary/'},
  {...matching,url:'https://www.instagram.com/reel/Abc_123-/?redirect=1'},
  {...matching,url:'https://www.instagram.com.evil.example/reel/Abc/'}
 ]),[{platform:'TikTok',url:matching.url},{platform:'Instagram',url:instagram.url},{platform:'TikTok',url:newAccount.url}]);
 assert.deepEqual(wearingVideosFor({...product,publishStatus:'draft'},[matching]),[]);
 assert.deepEqual(wearingVideosFor(product,[{...matching,imageAssetId:'wrong'}]),[]);
});
test('previously verified registry links match the published styling images',()=>{
 const product={id:'morphosphere-ultramarine-pansy-pierced-earrings',publishStatus:'published'} as const;
 assert.equal(wearingVideosFor(product).length,1);
 assert.equal(wearingVideosFor({id:'hamamatsuya-pendant',publishStatus:'published'}).length,2);
 assert.deepEqual(wearingVideosFor({id:'unmatched',publishStatus:'published'}),[]);
});

test('a TikTok ID is counted once across confirmed handles and nearby large IDs remain distinct',()=>{
 const product={id:'hamamatsuya-pendant',publishStatus:'published'} as const;
 const image=productImageFor(product.id)!;
 const matching={...post(1,product.id),imageAssetId:image.assetId,siteImagePath:image.path};
 const oldUrl=oldProfile+'7710489540372221205';
 const sameVideoAtNewHandle=currentProfile+'7710489540372221205';
 const differentVideo=currentProfile+'7710489540372221206';
 const posts=[
  {...matching,url:sameVideoAtNewHandle,availability:'unconfirmed'},
  {...matching,url:sameVideoAtNewHandle,siteImagePath:'images/wrong.webp'},
  {...matching,url:oldUrl},{...matching,url:sameVideoAtNewHandle},{...matching,url:differentVideo},
 ];
 assert.deepEqual(videoJewelryFor([product],posts),[{product,image}]);
 assert.deepEqual(wearingVideosFor(product,posts),[
  {platform:'TikTok',url:oldUrl},{platform:'TikTok',url:differentVideo},
 ]);
});

test('a verified TikTok ID with conflicting product assignments is withheld',()=>{
 const first={id:'hamamatsuya-pendant',publishStatus:'published'} as const;
 const second={id:'hamamatsuya-catch-pierced',publishStatus:'published'} as const;
 const image=productImageFor(first.id)!;
 const secondImage=productImageFor(second.id)!;
 const id='7710489540372221205';
 const matched={...post(1,first.id),url:oldProfile+id,imageAssetId:image.assetId,siteImagePath:image.path};
 const conflicting={...post(1,second.id),url:currentProfile+id,imageAssetId:secondImage.assetId,siteImagePath:secondImage.path};
 const products=[first,second];
 assert.deepEqual(videoJewelryFor(products,[matched,conflicting]),[]);
 assert.deepEqual(wearingVideosFor(first,[matched,conflicting]),[]);
 const unverified={...conflicting,availability:'unconfirmed'};
 assert.deepEqual(videoJewelryFor(products,[matched,unverified]),[{product:first,image}]);
 assert.deepEqual(wearingVideosFor(first,[matched,unverified]),[{platform:'TikTok',url:matched.url}]);
});
