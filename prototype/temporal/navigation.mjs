// Breadth-first route across authored era/surface nodes.
export function route(nodes,edges,start,goal,allowed=()=>true){
 if(!Object.hasOwn(nodes,start)||!Object.hasOwn(nodes,goal))return null;
 const queue=[[start]],seen=new Set([start]);
 for(let i=0;i<queue.length;i++){
  const path=queue[i],last=path.at(-1);
  if(last===goal)return path;
  for(const edge of edges){
   if(edge.from!==last||seen.has(edge.to)||!Object.hasOwn(nodes,edge.to)||!allowed(edge,nodes[edge.to]))continue;
   seen.add(edge.to);queue.push([...path,edge.to]);
  }
 }
 return null;
}
