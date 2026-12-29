const VERSION=1;
export function encodeSave(state){
 return JSON.stringify({version:VERSION,state});
}
export function decodeSave(raw){
 try{
 const data=JSON.parse(raw);
 if(data.version!==VERSION||!data.state||typeof data.state!=='object'||Array.isArray(data.state))return {ok:false,reason:'invalid-save'};
 return {ok:true,state:data.state};
 }catch{return {ok:false,reason:'invalid-json'}}
}
