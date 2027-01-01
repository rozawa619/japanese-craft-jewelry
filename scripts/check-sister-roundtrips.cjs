// Read-only live navigation. Run after both sites have deployed.
const fs=require('fs'),pw=require('@playwright/test'),assert=require('assert/strict');
const ids=Object.keys(require('../src/config/travel-guides.json')),S='https://soracraftjewelry.com',M='https://travel.soracraftjewelry.com';
assert.equal(ids.length,47);
fs.mkdirSync('artifacts',{recursive:true});
async function run(engine,width){
 const b=await pw[engine].launch(),rows=[];
 try{
 const c=await b.newContext({viewport:{width,height:890},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block',reducedMotion:'reduce'});
 await c.route('**/*',r=>[S,M].includes(new URL(r.request().url()).origin)&&!['image','media','font'].includes(r.request().resourceType())?r.continue():r.abort());
 const p=await c.newPage();p.setDefaultTimeout(12000);
 const verify=async (url,lang,target)=>{
 await p.waitForURL(url,{waitUntil:'domcontentloaded'});assert.equal(await p.locator('html').getAttribute('lang'),lang);
 assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),url);
 await p.locator('h1').first().waitFor();
 const link=p.locator('[data-service-switch] a');assert.equal(await link.getAttribute('href'),target);
 const r=await link.boundingBox();assert.ok(r&&r.x>=0&&r.y>=0&&r.y+r.height<=890&&r.x+r.width<=width+1&&r.height>=40);
 assert.ok(await link.evaluate(e=>{let r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));
 return link;
 };
 for(const l of ['ja','en'])for(const id of ids){
  const s=S+'/'+l+'/places/'+id+'/',m=M+'/'+l+'/region/'+id,act=width<600?'tap':'click';
  let a={l,id,engine,width};rows.push(a);
  try{await p.goto(s,{waitUntil:'domcontentloaded'});const first=await verify(s,l,m);await first[act]();let second=await verify(m,l,s);a.toTravel=true;await second[act]();await verify(s,l,m);a.toSora=true}
  catch(e){a.error=e.message.slice(0,170);console.error(l,id,width,a.error)}
  fs.writeFileSync('artifacts/sister-roundtrip-'+width+'.json',JSON.stringify(rows));
 }
 console.log(width,'roundtrips',rows.filter(x=>x.toSora).length);assert.equal(rows.filter(x=>x.toSora).length,94)
 }finally{await b.close()}
}
Promise.all([run('chromium',1440),run('chromium',412),run('webkit',390)]).catch(e=>{console.error(e);process.exitCode=1})
