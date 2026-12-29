import test from 'node:test';
import assert from 'node:assert/strict';
import {start,step} from './mission.mjs';
test('complete integrated mission',()=>{let s=start();for(const a of [{type:'accept'},{type:'shift',era:'past'},{type:'repair'},{type:'move',to:'shaft'},{type:'gravity',up:[1,0,0]},{type:'shift',era:'future'},{type:'move',to:'archive'},{type:'scan',kind:'anchor'},{type:'scan',kind:'witness'},{type:'capture'},{type:'move',to:'shaft'},{type:'gravity',up:[0,1,0]},{type:'move',to:'lobby'},{type:'extract'}]){const r=step(s,a);assert.equal(r.ok,true,JSON.stringify(a));s=r.state;}assert.equal(s.contract.reward,500);});
test('blocked route and remote extraction',()=>{const s=start();assert.equal(step(s,{type:'move',to:'shaft'}).ok,false);assert.equal(step(s,{type:'extract'}).ok,false)});
