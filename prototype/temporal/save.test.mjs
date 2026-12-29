import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeSave,decodeSave} from './save.mjs';
test('round trip',()=>{const s={era:'future',events:['repair'],contract:{status:'captured'}};assert.deepEqual(decodeSave(encodeSave(s)).state,s)});
test('reject invalid JSON',()=>assert.equal(decodeSave('{').ok,false));
test('reject unknown version',()=>assert.equal(decodeSave('{"version":2,"state":{}}').ok,false));
