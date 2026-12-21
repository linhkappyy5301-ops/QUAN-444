// Loaded only in the isolated reviewer. Do this before mua98, account creation,
// telemetry and every game script. Starting fresh must never require a reset.
(()=>{
 'use strict';
 if(typeof document==='undefined'||!document.defaultView)return;
 try {
  for(const key of ['localStorage','sessionStorage']){
   const map=new Map();
   const memory=Object.freeze({
    get length(){return map.size},key:i=>Array.from(map.keys())[i]??null,
    setItem:(k,v)=>map.set(String(k),String(v)),getItem:k=>map.get(String(k))??null,
    removeItem:k=>map.delete(String(k)),clear:()=>map.clear()
   });
   Object.defineProperty(window,key,{value:memory,configurable:true});
   if(window[key]!==memory)throw Error('Storage not isolated');
  }
  window.V10Preview=true;
  window.V10Private=document.currentScript.hasAttribute('data-art');
  if(window.V10Private)document.documentElement.setAttribute("data-masters","");
  document.documentElement.classList.add('preview10');
  // The preview is always a new guest. Never bring a public playtest token here.
  if(location.protocol!=='file:')history.replaceState(null,'',location.pathname+'?khach=1'+(new URLSearchParams(location.search).get('touch')==='1'?'&touch=1':''));
 } catch(error){
  window.stop();
  document.open();document.write('<meta charset="utf-8"><p>Không thể tách dữ liệu thử. Hãy dùng trình duyệt khác.</p>');document.close();
 }
})();
