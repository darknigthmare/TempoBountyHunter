import {ERAS} from './rules.mjs';
export function applyEvent(world,event){
 if(!event.id||!ERAS.includes(event.era)||!event.object||!Object.hasOwn(world.objects,event.object)) return {ok:false,world,reason:'invalid-event'};
 if(world.events.includes(event.id)) return {ok:true,world};
 const object=world.objects[event.object];
 if(object.anchored) return {ok:false,world,reason:'anchored'};
 const start=ERAS.indexOf(event.era);
 const states={...object.states};
 for(const era of ERAS.slice(start)) states[era]=event.value;
 return {ok:true,world:{...world,events:[...world.events,event.id],objects:{...world.objects,[event.object]:{...object,states}}}};
}
