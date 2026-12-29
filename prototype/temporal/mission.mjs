import {shift,gravity} from './rules.mjs';
import {applyEvent} from './causality.mjs';
import {advance} from './bounty.mjs';
export function start(){return {actor:{era:'present',position:[0,0,0],up:[0,1,0],health:100,ammo:12},world:{events:[],objects:{lift:{states:{past:'off',present:'off',future:'off'}}}},contract:{status:'offered',target:'aster',prize:500},location:'lobby'};}
export function step(s,a){
 const fail=reason=>({ok:false,reason,state:s});
 const ok=patch=>({ok:true,state:{...s,...patch}});
 if(a.type==='shift'){const r=shift(s.actor,a.era,era=>s.location!=='shaft'||era!=='present');return r.ok?ok({actor:r.state}):fail(r.reason);}
 if(a.type==='repair'){if(s.location!=='lobby'||s.actor.era!=='past')return fail('repair-unavailable');const r=applyEvent(s.world,{id:'lift-repair',era:'past',object:'lift',value:'on'});return ok({world:r.world});}
 if(a.type==='move'){
 const allowed={lobby:['shaft'],shaft:['lobby','archive'],archive:['shaft']};
 if(!allowed[s.location].includes(a.to))return fail('no-route');
 if(a.to==='shaft'&&s.actor.era==='present')return fail('blocked');
 if(a.to==='archive'&&(s.actor.up[0]!==1||s.world.objects.lift.states[s.actor.era]!=='on'))return fail('requires-wall-and-lift');
 return ok({location:a.to});}
 if(a.type==='gravity'){if(s.location!=='shaft')return fail('no-gravity-rail');const r=gravity(s.actor,a.up,()=>true);return ok({actor:r.state});}
 if(a.type==='scan'){if(s.location!=='archive')return fail('no-evidence');if(!['anchor','witness'].includes(a.kind))return fail('invalid-scan');a={type:'evidence',id:a.kind,kind:a.kind,subject:'aster'};}
 if(a.type==='capture'){if(s.location!=='archive')return fail('target-absent');a={type:'capture',subject:'aster',restrained:true};}
 if(a.type==='extract'){if(s.location!=='lobby')return fail('no-extraction');a={type:'extract',subject:'aster',atAnchor:true};}
 const r=advance(s.contract,a);return r.ok?ok({contract:r.contract}):fail(r.reason);
}
