// 5.7 · Card artwork manifest.
(function(){
'use strict';
const W=typeof window!=='undefined'?window:globalThis;
const G=globalThis;
const canFetch=typeof fetch==='function'&&!(W.location&&W.location.protocol==='file:');

// ---------- 2. Thẻ bài: artwork + khung mới ----------
G.Q4THE=G.Q4THE||{the:{},khung:{}};
function useCards(j){try{if(!j||typeof j!=='object')return;const ok=f=>typeof f==='string'&&/^[\w.\-]+\.(webp|png|jpg|jpeg|avif)$/i.test(f);
 const out={the:{},khung:{}};for(const [k,f] of Object.entries(j.khung||{}))if(ok(f))out.khung[k]=f;
 for(const [id,v] of Object.entries(j.the||{}))if(v&&ok(v.art))out.the[id]={art:v.art,khung:out.khung[v.khung]?v.khung:null,focus:typeof v.focus==='string'&&/^[\d.% ]+$/.test(v.focus)?v.focus:''};
 G.Q4THE=out}catch(e){}}

if(canFetch){
 fetch('assets/the/danh-sach.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(useCards).catch(()=>{});
}
G.Q4A53={useCards};
})();
