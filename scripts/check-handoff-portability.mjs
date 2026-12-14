/** Verify the Git handoff without private originals or the creator's workspace. */
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import assert from 'node:assert/strict';import {execFileSync}from'node:child_process';import {fileURLToPath}from'node:url';
import {assertPlainPath}from'./lib/source-export.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>JSON.parse(fs.readFileSync(path.resolve(root,p),'utf8')),hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const preflight=process.argv.includes('--preflight'),withDist=process.argv.includes('--dist');assert.ok(preflight||withDist,'Use --preflight or --dist');
const state=read('docs/handoff-status.json'),assets=read('docs/handoff-assets.json');
const report={checkedAt:new Date().toISOString(),mode:preflight?'fresh-clone-preflight':'built-output-and-handoff',node:process.version,sourceCommit:execFileSync('git',['-c','safe.directory='+root,'rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),productionApplication:state.production.applicationCommit,checks:[],failures:[]};
const run=(name,fn)=>{try{report.checks.push({name,status:'passed',detail:fn()})}catch(e){report.failures.push({name,message:e.stack||String(e)});report.checks.push({name,status:'failed'})}};
run('Entry, current state and every required source are Git-contained',()=>{
 const {specification,verificationReport,activeSiteImplementationTask}=state.handoff;
 assert.equal(activeSiteImplementationTask,null);
 assert.ok(state.completedSpecifications.includes(specification),specification);
 const developmentPaths=['guide','specificationIndex','markdownGuide','aiHandoff','requirements','design','tasks','validation','chatgptHandoffReport','chatgptConnectorReport']
  .map(field=>state.developmentWorkflow?.[field]).filter(file=>file!==undefined);
 const requirements='specs/'+specification+'/requirements.md';
 const siteSpec=fs.existsSync(path.resolve(root,requirements))?requirements:'specs/'+specification+'/spec.md';
 const required=[
  state.entryPoint,'AGENTS.md','docs/ai-handoff.md','docs/setup.md','docs/handoff-assets.md','docs/verification-guide.md',
  siteSpec,verificationReport,state.assets.latestVerifiedOriginals,...Object.values(state.sourceOfTruth),
  ...developmentPaths,
  ...(state.production.githubPagesFileManifest?[state.production.githubPagesFileManifest]:[]),
 ];
 for(const file of new Set(required)){
  assert.ok(fs.existsSync(path.resolve(root,file)),file);
  execFileSync('git',['-c','safe.directory='+root,'ls-files','--error-unmatch','--',file],{cwd:root,stdio:'pipe'});
 }
 return {entry:state.entryPoint,completedSiteSpecification:specification,pendingSiteBatch:false};
});
run('All three proof copies preserve the exact published bytes',()=>{const copies=assets.assets.filter(a=>a.gitCopy);assert.equal(copies.length,3);for(const a of copies){assert.match(a.gitCopy,/^docs\/delivery-proofs\/[a-z0-9.-]+\.json$/);const p=path.resolve(root,a.gitCopy);assert.equal(fs.statSync(p).size,a.bytes);assert.equal(hash(p),a.sha256)}return{proofs:copies.length,release:assets.release.url}});
if(preflight)run('Fresh clone has no private environment or dependency/original folders',()=>{const absent=['node_modules','dist','.astro','.env','.env.local','.env.production','.env.production.local','artifacts/runtime','generated-originals'];const presence=Object.fromEntries(absent.map(p=>[p,fs.existsSync(path.resolve(root,p))]));for(const[p,exists]of Object.entries(presence))assert.equal(exists,false,p+' must be absent before installation');const delivery=fs.existsSync(path.resolve(root,'../japanese-craft-jewelry-delivery'));assert.equal(delivery,false,'No sibling delivery may supply hidden inputs');return{presence,siblingDelivery:delivery}});
run('Handoff points to the current application and deployment evidence',()=>{
 const current=read('docs/deployment-results.json');
 const prod=state.production;
 for(const key of ['version','applicationCommit','githubPagesFileManifest','verification','outputManifest']){
  assert.equal(prod[key],current[key],'Stale production.'+key);
 }
 assert.equal(prod.report,current.verification,'Stale production.report');
 assert.equal(prod.buildArtifact.id,current.buildArtifact.id,'Stale Pages artifact');
 assert.equal(prod.buildArtifact.headSha,current.applicationCommit,'Wrong artifact commit');
 assert.equal(prod.actions.id,current.actions.id,'Stale Pages run');
 assert.equal(state.verification.ci,current.actions.url,'Stale Pages verification');
 assert.equal(state.verification.customCi,current.customDomain.verificationRun,'Stale custom verification');
 assert.equal(state.verification.dualHostHttp,current.outputManifest,'Stale public response evidence');
 return {applicationCommit:prod.applicationCommit,artifactId:prod.buildArtifact.id};
});
if(withDist)run('Every generated file matches the published app baseline',()=>{
 const {applicationCommit,version,actions,githubPagesFileManifest,outputManifest}=state.production;
 const manifestPath=githubPagesFileManifest??outputManifest;
 const missingBaseline='Set production.githubPagesFileManifest to the full GitHub Pages SHA-256 manifest for the deployed app. A live spot-check report cannot provide a full comparison.';
 assert.equal(typeof manifestPath,'string',missingBaseline);
 const baseline=read(manifestPath);
 assert.ok(Array.isArray(baseline.files)&&baseline.files.length>0,missingBaseline);
 if(githubPagesFileManifest){
  assert.equal(baseline.profile,'github-pages','Expected a GitHub Pages build manifest');
  assert.equal(baseline.applicationCommit,applicationCommit,'Manifest belongs to a different deployed app');
  assert.equal(baseline.version,version,'Manifest belongs to a different deployed version');
  assert.equal(baseline.source?.actionsRunId,actions.id,'Manifest belongs to a different GitHub Pages run');
 }else if(baseline.applicationCommit){
  assert.equal(baseline.applicationCommit,applicationCommit,'Legacy manifest belongs to a different deployed app');
 }

 const expected=new Map();
 for(const file of baseline.files){
  assert.match(file.path,/^[a-z\d_.-]+(?:\/[a-z\d_.-]+)*$/i,'Invalid manifest path');
  assert.ok(file.path.split('/').every(part=>part!=='.'&&part!=='..'),'Invalid manifest path: '+file.path);
  assert.match(file.sha256,/^[a-f\d]{64}$/,'Invalid SHA-256: '+file.path);
  assert.ok(!expected.has(file.path),'Duplicate manifest path: '+file.path);
  expected.set(file.path,file.sha256);
 }

 const dist=path.resolve(root,'dist');
 assertPlainPath(dist);
 const actual=new Set();
 function walk(dir){
  for(const item of fs.readdirSync(dir,{withFileTypes:true})){
   const absPath=path.join(dir,item.name);
   if(item.isDirectory())walk(absPath);
   else{
    assert.ok(item.isFile(),'Expected a regular build file: '+absPath);
    actual.add(path.relative(dist,absPath).split(path.sep).join('/'));
   }
  }
 }
 walk(dist);
 const missing=[...expected.keys()].filter(file=>!actual.has(file));
 const extra=[...actual].filter(file=>!expected.has(file));
 assert.ok(!missing.length&&!extra.length,`Build file set differs (missing ${missing.length}: ${missing.slice(0,4).join(', ')}; extra ${extra.length}: ${extra.slice(0,4).join(', ')}). Use the GitHub Pages build settings from docs/setup.md.`);
 for(const [file,sha256] of expected)assert.equal(hash(path.resolve(dist,file)),sha256,'Build SHA-256 differs: '+file);
 return {
  files:actual.size,
  html:[...actual].filter(file=>file.endsWith('.html')).length,
  webp:[...actual].filter(file=>file.endsWith('.webp')).length,
  allSha256Match:true,
  baseline:manifestPath,
 };
});
report.status=report.failures.length?'failed':'passed';report.summary={checks:report.checks.length,passed:report.checks.filter(c=>c.status==='passed').length,failed:report.failures.length};
const relative=process.env.CHECK_HANDOFF_REPORT_PATH||'artifacts/checks/handoff-'+(preflight?'preflight':'output')+'.json';assert.match(relative,/^(?:docs|artifacts)\/[a-zA-Z0-9_./-]+\.json$/);assert.ok(!relative.split('/').includes('..'));const target=path.resolve(root,relative);assert.ok(target.startsWith(root+path.sep));assertPlainPath(target);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(report,null,2)+'\n');console.log('HANDOFF_RESULT '+JSON.stringify(report));if(process.env.GITHUB_ACTIONS==='true')console.log('::notice title=Git handoff result::'+JSON.stringify(report).replaceAll('%','%25').replaceAll('\r','%0D').replaceAll('\n','%0A'));if(report.failures.length)process.exitCode=1;
