// Read-only simulation. No HTTP requests, URL output, approvals or catalog edits.
import {catalog} from '../src/lib/catalog.ts';
import {marketForLink, resolvePurchaseLink} from '../src/lib/purchase-placement.ts';
import {knownPurchaseEvidenceFor} from '../src/lib/purchase-evidence.ts';

const programId=process.argv[2] || 'a8-rakuten';
const program=catalog.programs.find(p=>p.id===programId);
if (!program) throw new Error('Unknown program ID');
let count=0, active=0;
for (const link of catalog.links) {
  if (link.programId!==program.id && (link.programId || !program.merchantIds.includes(link.merchantId))) continue;
  const product=catalog.products.find(p=>p.id===link.productId);
  if (!product || product.publishStatus!=='published') continue;
  count++;
  const placement=link.affiliatePlacement;
  const locales=(['ja','en'] as const).filter(locale=>resolvePurchaseLink(link,catalog,locale,true)?.sponsored);
  if (locales.length) active++;
  const evidence=knownPurchaseEvidenceFor(product.id);
  const owner=product.prefectureIds[0];
  const file='src/data/'+(owner?'prefectures/'+owner:'shared')+'/products/'+product.id+'.json';
  console.log([link.id, marketForLink(link,product), product.availability, evidence?.kind,
    link.programId===program.id ? link.applicationStatus : 'not-linked',
    link.affiliateUrl ? 'url-set' : 'url-missing', link.affiliateLinkVerifiedAt || 'date-missing',
    placement?.enabled ? 'enabled' : 'disabled',locales.join(',') || 'ordinary',file].join('\t'));
  if (placement?.enabled && link.applicationStatus==='approved' && program.applicationStatus==='approved' &&
      placement.locales.some(locale=>!locales.includes(locale))) {
    console.error('Requested placement blocked:',link.id);
    process.exitCode=1;
  }
}
console.log(program.id,program.applicationStatus,'allowed hosts:',program.affiliateAllowedHosts.length,
  'candidate links:',count,'eligible for custom-domain build:',active);
