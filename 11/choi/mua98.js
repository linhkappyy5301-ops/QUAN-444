// Mùa 98. A distinct save space, including guest data, account snapshots and
// restart backups. Old tabs may still write their own keys. No destructive
// storage.clear(), no reliance on a one-shot flag or on tab ordering.
(()=>{
 'use strict';
 const prefix='q98/';
 function scope(storage){
  function keys(){
   const list=[];
   for(let i=0;i<storage.length;i++){
    const k=storage.key(i);
    if(k?.startsWith(prefix))list.push(k.slice(prefix.length));
   }
   return list;
  }
  return Object.freeze({
   getItem:k=>storage.getItem(prefix+k),
   setItem:(k,v)=>storage.setItem(prefix+k,v),
   removeItem:k=>storage.removeItem(prefix+k),
   keys
  })
 }
 const local=scope(localStorage),session=scope(sessionStorage);
 // Previous profiles retain only the information needed for the account
 // picker. Never copy an active session, rewards, or a player snapshot.
 function directory(){
  const accounts=Object.create(null);
  try{
   const old=JSON.parse(localStorage.getItem('qt444-tk77-v1')||'null');
   for(const [id,a] of Object.entries(old?.accounts||{})){
    if(!a||typeof a.name!=='string'||(id!=='khach'&&!id.includes('@')))continue;
    accounts[id]={name:a.name,email:id==='khach'?'':id,created:Number(a.created)||0,last:Number(a.last)||0};
   }
  }catch{}
  return {cur:null,accounts}
 }
 globalThis.Q98Save=Object.freeze({local,session,directory,season:98});
})();
