import test from 'node:test';
import assert from 'node:assert/strict';
import {createController,tick,changeRail,DT} from './controller.mjs';
import {newMission,shiftMission,interactAt,OBSTACLES,localTerminal} from './lab-mission.mjs';
test('complete spatial contract floor → wall → ceiling → floor',()=>{
 let m=newMission(),s=createController();
 const shift=era=>{const r=shiftMission(m,s,era);assert.ok(r.ok,r.reason);m=r.mission;};
 const interact=reason=>{const r=interactAt(m,s);assert.equal(r.reason,reason);assert.ok(r.ok);m=r.mission;};
 const run=(input,steps)=>{for(let i=0;i<steps;i++)s=tick(s,input,OBSTACLES[m.era],DT);};
 const move=(side,axis,sign,value)=>{let i=0;while(sign*s.position[axis]<sign*value&&i++<1200)run({side},1);assert.ok(i<1200,JSON.stringify(s));run({},16);};
 const rail=target=>{const r=changeRail(s,OBSTACLES[m.era],target);assert.ok(r.ok,r.reason);s=r.state;run({},75);assert.deepEqual(s.up,target);};
 shift('past');interact('repaired');shift('future');
 move(1,0,1,4.85);rail([-1,0,0]);move(1,1,1,-.35);interact('witness');
 move(1,1,1,4.85);rail([0,-1,0]);move(1,0,-1,2.45);interact('anchor');interact('captured');
 assert.equal(shiftMission(m,s,'past').reason,'prisoner-anchored');
 move(-1,0,1,4.85);rail([-1,0,0]);move(-1,1,-1,-4.85);rail([0,1,0]);move(-1,0,-1,-2.45);interact('extracted');
 assert.equal(m.contract.reward,500);assert.equal(interactAt(m,s).reason,'already-complete');
});
test('terminal requires correct surface and era',()=>{
 let m=newMission();let s=createController();
 assert.equal(localTerminal(m,s),undefined);
 m=shiftMission(m,s,'past').mission;assert.equal(localTerminal(m,s).id,'repair');
 assert.equal(localTerminal(m,{...s,up:[1,0,0]}),undefined);
});
test('causal power required for future evidence',()=>{
 const m={...newMission(),era:'future'},s={...createController(),position:[5.06,0,3],up:[-1,0,0]};
 assert.equal(interactAt(m,s).reason,'no-power');
});
test('blocked temporal geometry retains mission and velocity',()=>{
 const m={...newMission(),era:'past'},s={...createController(),position:[0,-4,1.6],velocity:[1,2,3]};
 const r=shiftMission(m,s,'present');assert.equal(r.ok,false);assert.equal(r.mission,m);assert.deepEqual(s.velocity,[1,2,3]);
});
