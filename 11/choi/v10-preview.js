// Loaded only in the isolated reviewer. Do this before mua98, account creation,
// telemetry and every game script. Starting fresh must never require a reset.
(()=>{
 'use strict';
 if(typeof document==='undefined'||!document.defaultView)return;
 try {
  // Separate local namespace for the four-week draft, never the live save.
  const params=new URLSearchParams(location.search);
  const validTrial=/^[a-z0-9-]{1,48}$/i.test(params.get('trial')||'');
  // An incorrectly copied trial identifier must never fall back to the regular save.
  const fresh=params.get('fresh')==='1'||window.top!==window||params.has('trial')&&!validTrial;
  const trial=!fresh&&validTrial?params.get('trial'):'';
  let volatile=fresh;
  for(const key of ['localStorage','sessionStorage']){
   const prefix=trial?'mvs-trial-'+trial+'/':'mvs-10.25/',map=new Map();
   let backing=null;
   if(!fresh)try{
     const api=window[key];
     api.setItem(prefix+'test','ok');api.removeItem(prefix+'test');backing=api;
   }catch{volatile=true}
   const keys=()=>backing?Array.from({length:backing.length},(_,n)=>backing.key(n)).filter(k=>k?.startsWith(prefix)).map(k=>k.slice(prefix.length)):[...map.keys()];
   const facade=Object.freeze({
     get length(){return keys().length},key:i=>keys()[i]??null,
     getItem:k=>backing?backing.getItem(prefix+k):map.get(String(k))??null,
     setItem:(k,v)=>backing?backing.setItem(prefix+k,String(v)):map.set(String(k),String(v)),
     removeItem:k=>backing?backing.removeItem(prefix+k):map.delete(String(k)),
     clear(){for(const k of keys())this.removeItem(k)}
   });
   Object.defineProperty(window,key,{value:facade,configurable:true});
   if(window[key]!==facade)throw Error('Storage not isolated');
  }
  window.Q25Volatile=volatile;
  window.Q444Trial=trial;
  window.V10Preview=true;
  window.V10Private=document.currentScript.hasAttribute('data-art');
  if(window.V10Private)document.documentElement.setAttribute("data-masters","");
  document.documentElement.classList.add('preview10');
  // The preview is always a new guest. Never bring a public playtest token here.
  // Keep the build on reload so an older cached guest page cannot reload old scripts.
  const build=new URL(document.currentScript.src).searchParams.get('v');
  if(location.protocol!=='file:')history.replaceState(null,'',location.pathname+'?khach=1'+(build?'&v='+encodeURIComponent(build):'')+(trial?'&trial='+encodeURIComponent(trial):fresh?'&fresh=1':'')+(new URLSearchParams(location.search).get('touch')==='1'?'&touch=1':''));
 } catch(error){
  window.stop();
  document.open();document.write('<meta charset="utf-8"><p>Không thể tách dữ liệu thử. Hãy dùng trình duyệt khác.</p>');document.close();
 }
})();
