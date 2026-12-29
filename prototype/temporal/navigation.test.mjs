import test from 'node:test';
import assert from 'node:assert/strict';
import {route} from './navigation.mjs';
const nodes={a:{era:'present',surface:'floor'},b:{era:'past',surface:'floor'},c:{era:'past',surface:'wall'},d:{era:'future',surface:'ceiling'}};
const edges=[{from:'a',to:'b',kind:'shift'},{from:'b',to:'c',kind:'gravity'},{from:'c',to:'d',kind:'shift'},{from:'c',to:'a',kind:'shift'}];
test('route across eras and surfaces',()=>assert.deepEqual(route(nodes,edges,'a','d'),['a','b','c','d']));
test('blocked transition prevents route',()=>assert.equal(route(nodes,edges,'a','d',e=>e.kind!=='gravity'),null));
test('cycle terminates',()=>assert.equal(route(nodes,edges,'d','a'),null));
test('invalid goal',()=>assert.equal(route(nodes,edges,'a','z'),null));
