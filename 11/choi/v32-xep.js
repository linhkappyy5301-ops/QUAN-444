/* 11.4.1 · Bảng báo trong trận xếp thành cột, không đè lên nhau. Chỉ dời chỗ, không đổi nội dung. */
(()=>{
'use strict';
const D=document,ids=['lampRun993','beat792','bossbar','ldEffects','wire790','tc999','hpLive1393','ldRadio','q444SongName'],moved=new Map();
// Dời bằng lề để không đụng transform/translate mà các bảng đang dùng để canh giữa.
function put(e,y){const below=getComputedStyle(e).top==='auto'||e.style.top==='auto';e.style.marginTop=y&&!below?y+'px':'';e.style.marginBottom=y&&below?-y+'px':'';y?moved.set(e,y):moved.delete(e)}
function tidy(){
 if(D.hidden||typeof mode!=='string'||mode!=='play')return;
 const done=[],H=innerHeight;
 for(const id of ids){
  const e=D.getElementById(id);if(!e)continue;
  const was=moved.get(e)||0,r=e.getBoundingClientRect(),s=r.width&&getComputedStyle(e);
  if(!r.width||!r.height||s.visibility==='hidden'||+s.opacity<.05||r.top-was>H*.45){if(was)put(e,0);continue}
  let top=r.top-was;
  for(let k=0;k<ids.length;k++){const hit=done.find(o=>r.left<o.right&&r.right>o.left&&top<o.bottom+5&&top+r.height>o.top);if(!hit)break;top=hit.bottom+6}
  const y=Math.round(top-(r.top-was));
  if(Math.abs(y-was)>1)put(e,y);
  done.push({left:r.left,right:r.right,top,bottom:top+r.height});
 }
}
setInterval(tidy,180);
globalThis.Q32Xep=Object.freeze({tidy});
})();
