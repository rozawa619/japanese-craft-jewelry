export const productViews = {
  'editorial-images.json': 'editorialImage',
  'product-detail-images.json': 'detailImage',
  'product-buying-guides.json': 'buyingGuide',
  'product-stories.json': 'story',
  'selection-notes.json': 'selectionNotes',
};

export const generatedViews = new Set([
  'catalog.json', 'translations/ja.json', 'visits.json', 'purchase-evidence.json',
  'prefecture-regions-east.json', 'prefecture-regions-west.json', 'prefecture-region-maps.json',
  'prefecture-map-locations.json', 'region-choice-notes.json', ...Object.keys(productViews),
]);
