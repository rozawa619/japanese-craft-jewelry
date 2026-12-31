import test from 'node:test';
import assert from 'node:assert/strict';
import {productsFor} from '../src/lib/catalog.ts';
import {makerChoices} from '../src/lib/maker-choices.ts';
import {locales} from '../src/lib/i18n.ts';

test('maker comparisons retain the right makers, materials and published pieces in both languages',()=>{
  for(const locale of locales){
    const products=productsFor(locale);
    const rings=makerChoices('deslie-miyako',locale)!;
    const chains=makerChoices('ootera-takaoka',locale)!;
    const pair=(choice:typeof rings)=>choice.pieces.map(piece=>{
      const product=products.find(p=>p.id===piece.id);
      assert.ok(product);
      return product;
    });
    assert.deepEqual(pair(rings).map(p=>p.makerId),['deslie-miyako','tilla-earth-ishigaki']);
    assert.ok(pair(rings).every(p=>p.materialIds.includes('silver-925')&&p.productType.includes('ring')));
    assert.ok(pair(chains).every(p=>p.makerId==='ootera-takaoka'&&p.materialIds.includes('tin')));
    assert.equal(new Set(pair(chains).map(p=>p.id)).size,2);
    assert.doesNotMatch(chains.pieces[1].note,/5\s*cm/);
    assert.equal(makerChoices('showen-kumihimo',locale),undefined);
  }
});
