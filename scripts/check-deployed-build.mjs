import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdir,readdir,readFile,writeFile} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';

// Compare every generated file at its public URL, including non-canonical HTML,
// compiled assets and deployment markers. The expected input is a public build
// of the named application commit, made with the same settings as Pages.
const [applicationCommit,reportPath]=process.argv.slice(2);
assert.match(applicationCommit??'',/^[a-f0-9]{40}$/,'Pass the full application commit');
assert.ok(reportPath,'Pass a path for the JSON evidence');
const origin='https://rozawa619.github.io/japanese-craft-jewelry/';
const buildDirectory=resolve(process.env.VERIFY_BUILD_DIRECTORY||'dist');
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');

async function listFiles(directory=''){
 const entries=await readdir(join(buildDirectory,directory),{withFileTypes:true});
 const files=[];
 for(const entry of entries){
  const relative=directory?directory+'/'+entry.name:entry.name;
  if(entry.isDirectory())files.push(...await listFiles(relative));
  else {
   assert.ok(entry.isFile(),'Unexpected build entry '+relative);
   files.push(relative);
  }
 }
 return files;
}

async function compare(path){
 const bytes=await readFile(join(buildDirectory,path));
 const expected=sha256(bytes);
 const location=new URL(path.split('/').map(encodeURIComponent).join('/'),origin);
 assert.ok(location.href.startsWith(origin));
 location.searchParams.set('release',applicationCommit.slice(0,12));
 let result;
 for(let attempt=1;attempt<=3;attempt++){
  try {
   const response=await fetch(location,{redirect:'error',signal:AbortSignal.timeout(18000)});
   const actual=sha256(Buffer.from(await response.arrayBuffer()));
   result={status:response.status,match:response.status===200&&actual===expected};
   if(result.match)return {path,bytes:bytes.length,sha256:expected,status:response.status,match:true};
   result.actualSha256=actual;
  } catch(error){
   result={status:null,match:false,error:String(error)};
  }
  if(attempt<3)await wait(attempt*1200);
 }
 return {path,bytes:bytes.length,sha256:expected,...result};
}

const paths=(await listFiles()).sort();
assert.ok(paths.includes('sitemap.xml')&&paths.includes('ja/index.html')&&paths.includes('en/index.html'));
const startedAt=new Date().toISOString();
let cursor=0;
let finished=0;
const files=[];
await Promise.all(Array.from({length:12},async()=>{
 while(cursor<paths.length){
  const index=cursor++;
  const file=await compare(paths[index]);
  files[index]=file;
  if(!file.match)console.error('FILE MISMATCH',file);
  if(++finished%250===0)console.log('Compared '+finished+' / '+paths.length);
 }
}));
const counts={
 files:files.length,
 html:files.filter(file=>file.path.endsWith('.html')).length,
 webp:files.filter(file=>file.path.endsWith('.webp')).length,
 matchedPublicResponses:files.filter(file=>file.match).length,
 failures:files.filter(file=>!file.match).length
};
const report={
 applicationCommit,origin,startedAt,checkedAt:new Date().toISOString(),
 method:'SHA-256 of every generated file and the corresponding public GitHub Pages HTTPS response, including index.html files.',
 counts,files
};
await mkdir(dirname(resolve(reportPath)),{recursive:true});
await writeFile(reportPath,JSON.stringify(report,null,2)+'\n');
console.log('RELEASE FILES '+JSON.stringify(counts));
if(counts.failures)process.exitCode=1;
