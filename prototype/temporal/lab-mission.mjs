import {shift} from './rules.mjs';
import {advance} from './bounty.mjs';
import {applyEvent} from './causality.mjs';
import {box, fits, LIMIT, RADIUS, HALF_SEGMENT, dot} from './controller.mjs';
export const EDGE=LIMIT-RADIUS-HALF_SEGMENT;
export const GEOMETRY={
 past:[{p:[0,-3.9,-1],size:[2,4,2.2]},{p:[0,-1.7,-1],size:[2.5,.25,2.7]}],
 present:[{p:[0,-2.9,-1],size:[1.2,6,6]}],
 future:[{p:[-1.8,-3.8,-1.4],size:[2.8,4,1.2]},{p:[1.6,2,-1.8],size:[2.6,2.7,2]}]
};
export const OBSTACLES=Object.fromEntries(Object.entries(GEOMETRY).map(([e,items])=>[e,items.map(({p,size})=>box(p,size))]));
export const TERMINALS=[
 {id:'repair',era:'past',position:[-3,-EDGE,3],up:[0,1,0]},
 {id:'extract',era:'future',position:[-3,-EDGE,3],up:[0,1,0]},
 {id:'witness',era:'future',position:[EDGE,0,3],up:[-1,0,0]},
 {id:'target',era:'future',position:[2,EDGE,3],up:[0,-1,0]}
];
export function newMission(){
 return {era:'present',world:{events:[],objects:{lift:{states:{past:'off',present:'off',future:'off'}}}},contract:advance({status:'offered',target:'aster',prize:500},{type:'accept'}).contract};
}
export function localTerminal(m,s){
 return TERMINALS.find(t=>t.era===m.era&&Math.hypot(...s.position.map((v,i)=>v-t.position[i]))<1.38&&dot(s.up,t.up)>.95&&!(t.id==='target'&&m.contract.status!=='tracking'));
}
export function shiftMission(m,s,next){
 if(s.turn)return {ok:false,mission:m,reason:'turn-active'};
 if(m.contract.status==='captured'&&next!==m.era)return {ok:false,mission:m,reason:'prisoner-anchored'};
 const r=shift({era:m.era,position:s.position,up:s.up},next,(e,p,u)=>fits(p,u,OBSTACLES[e]));
 return r.ok?{ok:true,mission:{...m,era:r.state.era}}:{ok:false,mission:m,reason:r.reason};
}
export function interactAt(m,s){
 const no=reason=>({ok:false,mission:m,reason});
 const yes=(patch,reason)=>({ok:true,mission:{...m,...patch},reason});
 if(s.turn)return no('turn-active');
 if(m.contract.status==='complete')return no('already-complete');
 const t=localTerminal(m,s);if(!t)return no('no-terminal');
 const c=m.contract;
 if(t.id==='repair'){
  const r=applyEvent(m.world,{id:'lift-repair',era:'past',object:'lift',value:'on'});
  return r.ok?yes({world:r.world},'repaired'):no(r.reason);
 }
 if(t.id==='extract'){
  const r=advance(c,{type:'extract',subject:'aster',atAnchor:true});
  return r.ok?yes({contract:r.contract},'extracted'):no('prisoner-required');
 }
 if(m.world.objects.lift.states.future!=='on')return no('no-power');
 if(t.id==='witness'){
  const r=advance(c,{type:'evidence',id:'witness',kind:'witness',subject:'aster'});
  return r.ok?yes({contract:r.contract},'witness'):no(r.reason);
 }
 if(!c.evidence.some(e=>e.kind==='anchor')){
  const r=advance(c,{type:'evidence',id:'anchor',kind:'anchor',subject:'aster'});
  return r.ok?yes({contract:r.contract},'anchor'):no(r.reason);
 }
 const r=advance(c,{type:'capture',subject:'aster',restrained:true});
 return r.ok?yes({contract:r.contract},'captured'):no(r.reason);
}
