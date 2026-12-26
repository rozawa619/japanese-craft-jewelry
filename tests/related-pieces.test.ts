import assert from 'node:assert/strict';
import {test} from 'node:test';
import {comparePieces} from '../src/lib/related-pieces.ts';

const reference = {
  id: 'reference', publishStatus: 'published' as const, makerId: 'unidentified-maker',
  craftIds: ['metalwork'], materialIds: ['silver'], prefectureIds: ['osaka'], productType: ['ring'],
};

test('comparison ranks published pieces by verified shared attributes and preserves editorial order on ties', () => {
  const candidates = [
    reference,
    {...reference, id: 'different', craftIds: ['woodwork'], materialIds: ['wood'], prefectureIds: [], productType: ['necklace']},
    {...reference, id: 'draft', publishStatus: 'draft' as const},
    {...reference, id: 'region-and-type', craftIds: ['glass'], materialIds: ['glass']},
    {...reference, id: 'same-craft', materialIds: [], prefectureIds: [], productType: []},
    {...reference, id: 'same-craft-next', materialIds: [], prefectureIds: [], productType: []},
    {...reference, id: 'craft-and-material', prefectureIds: [], productType: []},
  ];
  const comparisons = comparePieces(reference, candidates);
  assert.deepEqual(comparisons.map(({product}) => product.id), ['craft-and-material', 'same-craft', 'same-craft-next']);
  assert.deepEqual(comparisons[0].craft, ['metalwork']);
  assert.deepEqual(comparisons[0].material, ['silver']);
  assert.equal(comparisons[0].sameMaker, false);
});
