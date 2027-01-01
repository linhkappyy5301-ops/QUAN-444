// 14.2.1: display role is explicit. An icon may never be a complete standee
// or a baked-background legacy portrait. Permanent character IDs are unchanged.
(()=>{
 'use strict';
 const G=globalThis,normal=['duy','dung','linh','thien','khang','dacol','hong','heaven','u-nhi','dream'],
 evolved=['duy-evo','dung-evo','linh-evo','thien-evo','khang-evo','dacol-evo','hong-evo','heaven-evo','an','dream-evo'];
 const bodies=['v10-private/team15/duy.png','v10-private/team15/dung.png','v10-private/team15/linh.png','assets/duo72/thien.idle.webp','assets/duo72/khang.idle.webp','assets/ghost/idle.webp','v27/hong/stand.webp','v27/khoi/stand.webp','epic/uni-idle.webp','epic/slime-idle.webp'];
 const forms=['v10-private/team15/quai.png','assets/dung74/dung-evo.webp','assets/linh-evo.png','assets/duo72/thien.swallow.webp','assets/duo72/khang.ritual.webp','assets/ghost/evolve.webp','v27/hong/evolve.webp','v27/khoi/evolve.webp','epic/an-idle.webp','epic/spirit.webp'];
 const icon=(i,evo=false)=>i===4?(G.QKhangRig?.icon('original',evo)||'assets/khang-v3/'+(evo?'original-evo':'original')+'-icon.webp'):'portraits1421/'+(evo?evolved:normal)[i]+'.webp?v=1421';
 const stand=(i,evo=false)=>i===4?(G.QKhangRig?.stand('original',evo)||'assets/khang-v3/'+(evo?'original-evo':'original')+'-stand.webp'):(evo?forms:bodies)[i];
 // Actual stand height is a separate canon value, not an icon crop. UI
 // keeps the little child legible at 70%. Quái human 172, transformed 175.
 const scale=(i,evo=false)=>{
  if(i===8||i===9)return G.QEpicHeight(i,evo)/75;
  const base=G.QRooms1392?.scale?.(i)??[1,167/172,165/172,.977,.988,1,110/172,180/172][i]??1;
  return i===0&&evo?175/172:base;
 };
 const cache=new Map();
 function image(i,evo=false){
  const src=icon(i,evo);if(!cache.has(src)){const im=new Image();im.decoding='async';im.src=src;cache.set(src,im)}return cache.get(src)
 }
 let ready;
 const prepare=()=>ready??=Promise.allSettled([...normal.map((_,i)=>image(i).decode()),image(8,true).decode()]);
 function draw(cv,i,evo=false){
  const im=image(i,evo);if(!im.complete||!im.naturalWidth||!cv?.width||!cv.height)return false;
  const c=cv.getContext('2d');if(!c)return false;c.save();
  try{const w=cv.width,h=cv.height,n=Math.min(w,h);c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,(w-n)/2,(h-n)/2,n,n);return true}
  finally{c.restore()}
 }
 // The selection panel has 1, 2 or 3 cards by area. All areas use the
 // same square footprint, based on the widest (three-card) page.
 let panel=null,observer=null;
 function fitPicker(el){
  observer?.disconnect();panel=el;if(!el)return;
  function update(){
   if(!el.isConnected){observer?.disconnect();return}
   const zone=el.querySelector('.zone72:not([hidden])');if(!zone)return;
   const r=zone.getBoundingClientRect(),label=zone.querySelector('button strong')?.getBoundingClientRect();
   if(!r.width||!r.height)return;
   const pixels=Math.max(26,Math.floor(Math.min((r.width-16)/3*.90,r.height-(label?.height||24)-2)));
   el.style.setProperty('--portrait1421',pixels+'px')
  }
  observer=new ResizeObserver(update);observer.observe(el);requestAnimationFrame(update);
 }
 G.QPortrait1421=Object.freeze({icon,stand,scale,image,prepare,draw,fitPicker});
})();
