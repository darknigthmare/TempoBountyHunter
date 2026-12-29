// Engine-independent rules prototype; not a 3D game.
export const ERAS = ['past','present','future'];
export function shift(state, target, canOccupy) {
  if (!ERAS.includes(target)) return {ok:false,reason:'invalid-era',state};
  if (state.anchored) return {ok:false,reason:'anchored',state};
  if (target === state.era) return {ok:true,state};
  if (!canOccupy(target,state.position,state.up)) return {ok:false,reason:'blocked',state};
  return {ok:true,state:{...state,era:target}};
}
export function normalize(v) {
  if (!Array.isArray(v)||v.length!==3||!v.every(Number.isFinite)) throw new Error('invalid vector');
  const n=Math.hypot(...v); if(n<1e-8) throw new Error('zero vector');
  return v.map(x=>x/n);
}
export function gravity(state, up, canOccupy) {
  const axis=normalize(up);
  if (!canOccupy(state.era,state.position,axis)) return {ok:false,reason:'blocked',state};
  return {ok:true,state:{...state,up:axis}};
}
export function wave(world, changes, occupants, canOccupy) {
  const next={...world};
  for(const [sector,era] of Object.entries(changes)){
    if(!Object.hasOwn(world,sector)||!ERAS.includes(era)) return {ok:false,world,reason:'invalid-sector-or-era'};
    next[sector]=era;
  }
  for(const actor of occupants){
    if(Object.hasOwn(changes,actor.sector)&&!canOccupy(actor,next[actor.sector])) return {ok:false,world,reason:'occupied'};
  }
  return {ok:true,world:next};
}
