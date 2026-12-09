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
 const required=[
  state.entryPoint,'AGENTS.md','docs/ai-handoff.md','docs/setup.md','docs/handoff-assets.md','docs/verification-guide.md',
  'specs/'+specification+'/spec.md',verificationReport,state.assets.latestVerifiedOriginals,...Object.values(state.sourceOfTruth),
 ];
 for(const file of new Set(required)){
  assert.ok(fs.existsSync(path.resolve(root,file)),file);
  execFileSync('git',['-c','safe.directory='+root,'ls-files','--error-unmatch','--',file],{cwd:root,stdio:'pipe'});
 }
 return {entry:state.entryPoint,completedSiteSpecification:specification,pendingSiteBatch:false};
});
run('All three proof copies preserve the exact published bytes',()=>{const copies=assets.assets.filter(a=>a.gitCopy);assert.equal(copies.length,3);for(const a of copies){assert.match(a.gitCopy,/^docs\/delivery-proofs\/[a-z0-9.-]+\.json$/);const p=path.resolve(root,a.gitCopy);assert.equal(fs.statSync(p).size,a.bytes);assert.equal(hash(p),a.sha256)}return{proofs:copies.length,release:assets.release.url}});
if(preflight)run('Fresh clone has no private environment or dependency/original folders',()=>{const absent=['node_modules','dist','.astro','.env','.env.local','.env.production','.env.production.local','artifacts/runtime','generated-originals'];const presence=Object.fromEntries(absent.map(p=>[p,fs.existsSync(path.resolve(root,p))]));for(const[p,exists]of Object.entries(presence))assert.equal(exists,false,p+' must be absent before installation');const delivery=fs.existsSync(path.resolve(root,'../japanese-craft-jewelry-delivery'));assert.equal(delivery,false,'No sibling delivery may supply hidden inputs');return{presence,siblingDelivery:delivery}});
if(withDist)run('Every generated file matches the published app baseline',()=>{const baseline=read(state.production.outputManifest),dist=path.resolve(root,'dist'),actual=[];function walk(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,item.name);assert.equal(item.isSymbolicLink(),false);if(item.isDirectory())walk(p);else if(item.isFile())actual.push(path.relative(dist,p).split(path.sep).join('/'));}}walk(dist);assert.deepEqual(actual.sort(),baseline.files.map(f=>f.path).sort());for(const f of baseline.files){assert.ok(!f.path.split('/').includes('..'));assert.equal(hash(path.resolve(dist,f.path)),f.sha256,f.path)}return{files:actual.length,html:actual.filter(p=>p.endsWith('.html')).length,webp:actual.filter(p=>p.endsWith('.webp')).length,allSha256Match:true,baseline:state.production.outputManifest}});
report.status=report.failures.length?'failed':'passed';report.summary={checks:report.checks.length,passed:report.checks.filter(c=>c.status==='passed').length,failed:report.failures.length};
const relative=process.env.CHECK_HANDOFF_REPORT_PATH||'artifacts/checks/handoff-'+(preflight?'preflight':'output')+'.json';assert.match(relative,/^(?:docs|artifacts)\/[a-zA-Z0-9_./-]+\.json$/);assert.ok(!relative.split('/').includes('..'));const target=path.resolve(root,relative);assert.ok(target.startsWith(root+path.sep));assertPlainPath(target);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,JSON.stringify(report,null,2)+'\n');console.log('HANDOFF_RESULT '+JSON.stringify(report));if(process.env.GITHUB_ACTIONS==='true')console.log('::notice title=Git handoff result::'+JSON.stringify(report).replaceAll('%','%25').replaceAll('\r','%0D').replaceAll('\n','%0A'));if(report.failures.length)process.exitCode=1;
