import {test} from 'node:test';
import assert from 'node:assert/strict';
import {listPageSize,pageWindow} from '../src/lib/list-pagination.ts';
test('eight items per page and correct final partial page',()=>{
 assert.equal(listPageSize,8);
 assert.deepEqual(pageWindow(365,1),{page:1,pages:46,start:0,end:8});
 assert.deepEqual(pageWindow(365,46),{page:46,pages:46,start:360,end:365});
});
test('clamps page number, including empty matches and malformed input',()=>{
 assert.deepEqual(pageWindow(0,999),{page:1,pages:1,start:0,end:0});
 assert.equal(pageWindow(365,1000).page,46);
 for(const n of [0,-1,1.5,NaN,Infinity])assert.equal(pageWindow(365,n).page,1);
});
test('every index appears exactly once across pages',()=>{
 for(const count of [0,1,7,8,9,365,1000]){
  const visited:number[]=[];
  for(let page=1;page<=pageWindow(count,1).pages;page++){
   const {start,end}=pageWindow(count,page);
   for(let i=start;i<end;i++)visited.push(i);
  }
  assert.deepEqual(visited,Array.from({length:count},(_,i)=>i));
 }
});
