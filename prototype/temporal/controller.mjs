// Fixed-step reference controller. Conservative oriented capsule envelope vs AABBs.
export const RADIUS=.32, HALF_SEGMENT=.52, LIMIT=5.9, DT=1/120;
export const AXES=[[0,1,0],[1,0,0],[0,-1,0],[-1,0,0],[0,0,1],[0,0,-1]];
export const add=(a,b)=>a.map((v,i)=>v+b[i]);
export const scale=(a,s)=>a.map(v=>v*s);
export const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const norm=a=>Math.hypot(...a);
export const unit=a=>norm(a)>1e-9?scale(a,1/norm(a)):[0,0,0];
export const rotate=(v,axis,t)=>add(add(scale(v,Math.cos(t)),scale(cross(axis,v),Math.sin(t))),scale(axis,dot(axis,v)*(1-Math.cos(t))));
export const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
export function box(center,size){
 return {min:center.map((v,i)=>v-size[i]/2),max:center.map((v,i)=>v+size[i]/2)};
}
export function fits(p,up,boxes=[]){
 const e=up.map(v=>RADIUS+HALF_SEGMENT*Math.abs(v));
 if(p.some((v,i)=>!Number.isFinite(v)||Math.abs(v)+e[i]>LIMIT+1e-8))return false;
 return !boxes.some(b=>p.every((v,i)=>v+e[i]>b.min[i]+1e-8&&v-e[i]<b.max[i]-1e-8));
}
export function createController(){
 return {position:[-3,-LIMIT+RADIUS+HALF_SEGMENT,3],up:[0,1,0],forward:[0,0,-1],velocity:[0,0,0],grounded:true,turn:null};
}
export function look(s,yaw){return {...s,forward:unit(rotate(s.forward,s.up,yaw))};}
export function changeRail(s,boxes,wanted){
 if(s.turn||!s.grounded)return {ok:false,reason:'ground-required',state:s};
 const candidates=AXES.filter(a=>Math.abs(dot(a,s.up))<.01&&LIMIT+dot(a,s.position)<1.22)
 .sort((a,b)=>dot(a,s.position)-dot(b,s.position));
 const target=wanted?candidates.find(a=>dot(a,wanted)>.99):candidates[0];
 if(!target)return {ok:false,reason:'approach-rail',state:s};
 const axis=unit(cross(s.up,target));
 // Align capsule centre just inside the intersection of the two surface clearances.
 const targetDot=-LIMIT+RADIUS+HALF_SEGMENT+.003;
 const p=add(s.position,scale(target,targetDot-dot(target,s.position)));
 for(let i=0;i<=12;i++){
  const q=add(s.position,scale(add(p,scale(s.position,-1)),i/12));
  if(!fits(q,s.up,boxes))return {ok:false,reason:'rail-blocked',state:s};
 }
 for(let i=0;i<=24;i++)if(!fits(p,rotate(s.up,axis,Math.PI*i/48),boxes))return {ok:false,reason:'rail-blocked',state:s};
 return {ok:true,state:{...s,position:p,turn:{axis,target,fromUp:s.up,fromForward:s.forward,fromVelocity:s.velocity,elapsed:0,duration:.48}}};
}
function sweepAxis(p,vel,up,boxes,dt){
 let next=[...p],v=[...vel];
 // Resolve each world axis with conservative swept substeps and face sliding.
 for(let i=0;i<3;i++){
  const amount=v[i]*dt,n=Math.max(1,Math.ceil(Math.abs(amount)/.08));
  for(let j=0;j<n;j++){
   const q=[...next];q[i]+=amount/n;
   if(!fits(q,up,boxes)){v[i]=0;break;}next=q;
  }
 }
 return {position:next,velocity:v};
}
export function tick(s,input,boxes,dt=DT){
 if(s.turn){
  const t=s.turn,elapsed=Math.min(t.duration,t.elapsed+dt),ratio=elapsed/t.duration;
  const angle=Math.PI/2*(ratio*ratio*(3-2*ratio));
  const up=ratio===1?t.target:unit(rotate(t.fromUp,t.axis,angle));
  const forward=unit(rotate(t.fromForward,t.axis,angle));
  if(!fits(s.position,up,boxes))return {...s,turn:null,up:t.fromUp,forward:t.fromForward,velocity:[0,0,0]};
  return {...s,up,forward,velocity:rotate(t.fromVelocity,t.axis,angle),turn:ratio===1?null:{...t,elapsed},grounded:ratio===1};
 }
 const up=s.up,right=unit(cross(s.forward,up));
 const dir=add(scale(s.forward,clamp(input.forward||0,-1,1)),scale(right,clamp(input.side||0,-1,1)));
 const desired=scale(unit(dir),input.sprint?6:3.6);
 const vertical=dot(s.velocity,up),tangent=add(s.velocity,scale(up,-vertical));
 const blend=Math.min(1,dt*(s.grounded?15:4));
 const nextT=add(tangent,scale(add(desired,scale(tangent,-1)),blend));
 const jump=input.jump&&s.grounded;
 const v=add(nextT,scale(up,(jump?5.1:vertical)-11.8*dt));
 const result=sweepAxis(s.position,v,up,boxes,dt);
 const grounded=!fits(add(result.position,scale(up,-.055)),up,boxes)&&dot(v,up)<=0;
 return {...s,...result,grounded};
}
