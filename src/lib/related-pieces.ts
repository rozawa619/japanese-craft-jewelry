import type {Product} from './schema.ts';

type RelatedProduct = Pick<Product, 'id' | 'publishStatus' | 'makerId' | 'craftIds' | 'materialIds' | 'prefectureIds' | 'productType'>;

export function comparePieces<T extends RelatedProduct>(piece: T, candidates: readonly T[]) {
  return candidates.flatMap(candidate => {
    if (candidate.id === piece.id || candidate.publishStatus !== 'published') return [];
    const craft = piece.craftIds.filter(id => candidate.craftIds.includes(id));
    const material = piece.materialIds.filter(id => candidate.materialIds.includes(id));
    const region = piece.prefectureIds.filter(id => candidate.prefectureIds.includes(id));
    const type = piece.productType.filter(id => candidate.productType.includes(id));
    const sameMaker = !piece.makerId.includes('unidentified') && piece.makerId === candidate.makerId;
    const score = (craft.length ? 4 : 0) + (material.length ? 2 : 0) + (region.length ? 2 : 0)
      + (type.length ? 1 : 0) + (sameMaker ? 3 : 0);
    return score ? [{product: candidate, craft, material, region, type, sameMaker, score}] : [];
  }).sort((a, b) => b.score - a.score).slice(0, 3);
}
