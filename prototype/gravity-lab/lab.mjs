import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import {ERAS} from '../temporal/rules.mjs';
import {GEOMETRY,OBSTACLES,TERMINALS,newMission,localTerminal,shiftMission,interactAt} from '../temporal/lab-mission.mjs';
import {createController,tick,look,changeRail,DT,dot,cross,unit,scale,add} from '../temporal/controller.mjs';

const $=id=>document.getElementById(id);
let renderer;
try { renderer=new T.WebGLRenderer({antialias:true}); }
catch { $('error').hidden=false;$('error').textContent='WebGL indisponible sur cet appareil. Le laboratoire nécessite un navigateur de bureau compatible.';throw Error('WebGL unavailable'); }
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)); renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=T.SRGBColorSpace; renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15;
document.body.prepend(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(73,innerWidth/innerHeight,.035,65);
scene.background=new T.Color(0x0c1820);
scene.add(new T.HemisphereLight(0xb9dcec,0x3c4651,1.02));
const light=new T.PointLight(0xe4f6ff,40,30,1.4);scene.add(light);
const ambient=new T.PointLight(0x96bac3,45,30,1.4);ambient.position.set(0,0,-4);scene.add(ambient);
const vec=a=>new T.Vector3(...a);
const groups={},obstacles=OBSTACLES;
const colors=[0x8da7b0,0x6a6e78,0x485b55];
const material=(color,roughness=.68,metalness=.2,emissive=0x000000,emissiveIntensity=0)=>new T.MeshStandardMaterial({color,roughness,metalness,emissive,emissiveIntensity});
const railmat=material(0x558d8a,.55,.35,0x4abcc0,1.0), trim=material(0x253b43,.5,.5), dark=material(0x111e25,.72,.3), silver=material(0xa6b1b2,.45,.65);
function meshBox(parent,p,size,mat){
 const m=new T.Mesh(new T.BoxGeometry(...size),mat);m.position.copy(vec(p));parent.add(m);
 return m;
}
function textPanel(text,sub){
 const cv=document.createElement('canvas');cv.width=512;cv.height=160;const c=cv.getContext('2d');
 c.fillStyle='#102029';c.fillRect(0,0,512,160);c.strokeStyle='#4aa6a1';c.lineWidth=4;c.strokeRect(4,4,504,152);
 c.fillStyle='#a5e1d6';c.font='bold 34px monospace';c.fillText(text,24,64);c.fillStyle='#c2d0d5';c.font='22px monospace';c.fillText(sub,24,112);
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
 return new T.Mesh(new T.PlaneGeometry(2.5,.78),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));
}
function orientToFace(obj,up){
 // Local label +Z normal is mapped to interior-facing direction.
 obj.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),vec(up));
}
const surfaces=[['SOL',[0,1,0]],['MUR OUEST',[1,0,0]],['PLAFOND',[0,-1,0]],['MUR EST',[-1,0,0]],['MUR NORD',[0,0,1]],['MUR SUD',[0,0,-1]]];
for(const [i,era] of ERAS.entries()){
 const g=new T.Group();groups[era]=g;scene.add(g);g.visible=false;
 const wall=material(colors[i],.8,.22), alternate=material([0x657d85,0x4b515d,0x374b45][i],.9,.12);
 // Six interior faces, each assembled from panel modules with recessed seams.
 for(const [name,n] of surfaces){
  const axis=n.findIndex(v=>v!==0), d=[0,1,2].filter(v=>v!==axis);
  const center=scale(n,-6), size=[12,12,12];size[axis]=.2;meshBox(g,center,size,wall);
  for(let u=-4.5;u<=4.5;u+=3)for(let v=-4.5;v<=4.5;v+=3){
   const p=scale(n,-5.91), sz=[2.92,2.92,2.92];p[d[0]]=u;p[d[1]]=v;sz[axis]=.025;
   meshBox(g,p,sz,((u+v+9)/3)%2?wall:alternate);
  }
  for(const a of [-5.66,5.66])for(const dim of d){
   const p=scale(n,-5.86), sz=[11.6,11.6,11.6];p[dim]=a;sz[axis]=.025;sz[dim]=.20;meshBox(g,p,sz,railmat);
  }
  const label=textPanel(name, 'RAIL / G · '+['2184','2247','2318'][i]);
  label.position.copy(vec(scale(n,-5.83))); orientToFace(label,n);g.add(label);
 }
 // Central geometry changes substantially while the safe perimeter remains continuous.
 GEOMETRY[era].forEach(({p,size},j)=>meshBox(g,p,size,[i===0?silver:alternate,trim][j%2]));
 if(i===1)for(let y=-4;y<0;y+=1)meshBox(g,[.62,y,-1],[.08,.12,5.8],railmat);
 if(i===2)for(let j=0;j<4;j++)meshBox(g,[-2.8+j*.5,-4.8,-2.3],[.22,.13,.95],silver);
 for(let j=0;j<5;j++)meshBox(g,[0, -5.83,-4.6+j*1.1],[2,.04,.04],trim);
}
function terminal(id,color,label,sub){
 const {era,position:p,up}=TERMINALS.find(t=>t.id===id);
 const root=new T.Group();root.position.copy(vec(p));root.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vec(up));groups[era].add(root);
 const m=material(color,.4,.6,color,.65);
 meshBox(root,[0,-.66,0],[.85,.18,.7],trim);meshBox(root,[0,-.46,0],[.57,.27,.5],dark);meshBox(root,[0,-.26,0],[.48,.13,.4],m);
 const board=textPanel(label,sub);board.position.set(0,.05,-1.12);board.scale.setScalar(.60);root.add(board);
 return root;
}
terminal('repair',0x57b8d5,'RELAIS','E / restaurer');
terminal('extract',0x64e2ab,'EXTRACTION','E / livrer');
terminal('witness',0xf1ba65,'ARCHIVE','E / témoignage');
const fugitive=terminal('target',0xe9a962,'ASTER','E / identifier');
const body=new T.Group();body.position.set(.66,-.20,0);fugitive.add(body);
meshBox(body,[0,.15,0],[.4,.62,.27],silver);meshBox(body,[0,.63,0],[.28,.25,.25],dark);meshBox(body,[0,.65,.14],[.22,.055,.03],railmat);
for(const x of [-.13,.13])meshBox(body,[x,-.32,0],[.13,.36,.15],trim);

const escort=new T.Group();meshBox(escort,[0,0,0],[.29,.49,.26],silver);meshBox(escort,[0,.36,0],[.24,.22,.21],dark);scene.add(escort);escort.visible=false;
let s,mission,msg,pitch,acc,last,halted=false;
const keys=new Set();
function reset(){
 s=createController();mission=newMission();pitch=0;acc=0;last=performance.now();
 body.visible=true;escort.visible=false;msg='Passe dans le passé (1) et restaure le relais.';
 showEra();
}
function showEra(){
 const {era}=mission;
 for(const e of ERAS)groups[e].visible=e===era;
 $('era').textContent=({past:'PASSÉ',present:'PRÉSENT',future:'FUTUR'})[era];
 light.color.set(({past:0xd9f4ff,present:0xffd0ac,future:0xc2ffe8})[era]);
}
function currentTerminal(){return localTerminal(mission,s);}
function interact(){
 const r=interactAt(mission,s);mission=r.mission;
 msg=({
 'turn-active':'Attends la fin du transfert gravitationnel.',
 'already-complete':'Mandat terminé.',
 'no-terminal':'Approche un terminal identifié.',
 'repaired':'Relais restauré : la preuve future est disponible.',
 'no-power':'Archive hors tension : restaure le relais dans le passé.',
 'witness':'Témoignage confirmé. Rejoins Aster au plafond.',
 'duplicate-evidence':'Preuve déjà enregistrée.',
 'anchor':'Signature collectée. Il faut deux preuves puis E pour la capture.',
 'identity-unverified':'Identité insuffisamment vérifiée.',
 'captured':'Aster immobilisé. Retourne au sol vers l’extraction future.',
 'extracted':'Contrat terminé : +500 CR.',
 'prisoner-required':'Extraction : prisonnier requis.'
 })[r.reason]??'Interaction refusée.';
 if(r.reason==='captured'){body.visible=false;escort.visible=true;}
 if(r.reason==='extracted')escort.visible=false;
}
function doShift(next){
 const r=shiftMission(mission,s,next);mission=r.mission;
 if(r.ok){showEra();msg='Époque synchronisée. Élan conservé.';}
 else msg=({'turn-active':'Attends la fin du transfert gravitationnel.','prisoner-anchored':'Prisonnier ancré : reste dans cette époque.'})[r.reason]??'Transition refusée : volume occupé.';
}
function rail(){
 const r=changeRail(s,obstacles[mission.era]);if(r.ok){s=r.state;msg='Transfert gravitationnel en cours.';}
 else msg=r.reason==='approach-rail'?'Approche la bande lumineuse près d’une jonction.':r.reason==='ground-required'?'Stabilise les bottes avant le transfert.':'Jonction obstruée.';
}
function lock(){renderer.domElement.requestPointerLock?.()?.catch?.(()=>{});}
$('start').onclick=lock;renderer.domElement.onclick=lock;
document.addEventListener('pointerlockchange',()=>{$('start').textContent=document.pointerLockElement===renderer.domElement?'Visée active':'Activer la visée';if(!document.pointerLockElement)keys.clear();});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement!==renderer.domElement||s.turn)return;s=look(s,-e.movementX*.002);pitch=T.MathUtils.clamp(pitch-e.movementY*.002,-1.3,1.3);});
document.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();if([' ','arrowleft','arrowright','arrowup','arrowdown'].includes(k))e.preventDefault();
 keys.add(k);if(e.repeat)return;
 if(['1','2','3'].includes(k))doShift(ERAS[Number(k)-1]);
 if(k==='g')rail();if(k==='e')interact();if(k==='r')reset();
});
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
function update(dt){
 if(!s.turn){
  const yaw=(Number(keys.has('arrowleft'))-Number(keys.has('arrowright')))*dt*1.8;
  if(yaw)s=look(s,yaw);
  pitch=T.MathUtils.clamp(pitch+(Number(keys.has('arrowup'))-Number(keys.has('arrowdown')))*dt*1.4,-1.3,1.3);
 }
 const wasTurning=Boolean(s.turn);
 s=tick(s,{forward:Number(keys.has('z')||keys.has('w'))-Number(keys.has('s')), side:Number(keys.has('d'))-Number(keys.has('a')||keys.has('q')),sprint:keys.has('shift'),jump:keys.has(' ')},obstacles[mission.era],dt);
 if(wasTurning&&!s.turn)msg='Bottes stabilisées sur la nouvelle surface.';
 if(mission.contract.status==='captured'){
  escort.visible=true;escort.position.copy(vec(add(s.position,scale(s.forward,-.92))));escort.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vec(s.up));
 }
}
function display(){
 const {era,world,contract}=mission;
 const up=vec(s.up),forward=vec(s.forward),right=vec(unit(cross(s.forward,s.up))),view=forward.clone().applyAxisAngle(right,pitch);
 camera.position.copy(vec(add(s.position,scale(s.up,.59)))); camera.up.copy(up);camera.lookAt(camera.position.clone().add(view));
 light.position.copy(camera.position);
 $('axis').textContent='AXE LOCAL : '+(s.turn?'TRANSFERT':surfaces.find(([,n])=>dot(n,s.up)>.98)?.[0]??'VARIABLE');
 $('fill').style.width=s.turn?100*s.turn.elapsed/s.turn.duration+'%':s.grounded?'100%':'20%';
 const proof=contract.evidence?.length??0;
 $('proof').textContent='PREUVES '+proof+'/2 · '+(contract.status==='captured'?'PRISONNIER ANCRÉ':contract.status==='complete'?'+500 CR':'ENQUÊTE');
 $('objective').textContent=contract.status==='complete'?'Mandat terminé':contract.status==='captured'?'Retour au sol / extraction future':world.objects.lift.states.future!=='on'?'Restaurer le relais au passé':!contract.evidence.some(e=>e.kind==='witness')?'Futur / archive sur le mur est':proof<2?'Futur / signature au plafond':'Futur / capturer Aster';
 const t=currentTerminal();$('prompt').textContent=(t&&!s.turn?'[E] '+({repair:'Relais',witness:'Témoignage',target:proof<2?'Identifier Aster':'Capturer Aster',extract:'Extraction'}[t.id])+'  —  ':'')+msg;
 document.body.dataset.era=era;document.body.dataset.gravity=s.up.map(x=>x.toFixed(3)).join(',');document.body.dataset.position=s.position.map(x=>x.toFixed(3)).join(',');document.body.dataset.grounded=String(s.grounded);document.body.dataset.contract=contract.status;document.body.dataset.proof=String(proof);document.body.dataset.repaired=String(world.objects.lift.states.future==='on');
 renderer.render(scene,camera);
}
reset();
function frame(now){if(halted)return;acc+=Math.min(.10,(now-last)/1000);last=now;while(acc>=DT){update(DT);acc-=DT;}display();requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();halted=true;$('error').hidden=false;$('error').textContent='Contexte graphique perdu. Recharge la page.';});
