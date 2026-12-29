// Immutable contract state; engine adapter must authenticate evidence and actions.
export function advance(contract,action){
 const fail=reason=>({ok:false,reason,contract});
 const done=patch=>({ok:true,contract:{...contract,...patch}});
 if(contract.status==='offered'&&action.type==='accept')return done({status:'tracking',evidence:[]});
 if(contract.status==='tracking'&&action.type==='evidence'){
  if(!action.id||!action.subject||!['anchor','witness','archive','echo'].includes(action.kind))return fail('invalid-evidence');
  if(contract.evidence.some(e=>e.id===action.id))return fail('duplicate-evidence');
  return done({evidence:[...contract.evidence,{id:action.id,subject:action.subject,kind:action.kind}]});
 }
 if(contract.status==='tracking'&&action.type==='capture'){
  const kinds=new Set(contract.evidence.filter(e=>e.subject===action.subject).map(e=>e.kind));
  if(action.subject!==contract.target||!kinds.has('anchor')||kinds.size<2)return fail('identity-unverified');
  if(!action.restrained)return fail('not-restrained');
  return done({status:'captured',prisoner:action.subject});
 }
 if(contract.status==='captured'&&action.type==='extract'){
  if(!action.atAnchor||action.subject!==contract.prisoner)return fail('invalid-extraction');
  return done({status:'complete',reward:contract.prize});
 }
 return fail('invalid-transition');
}
