// 11.2 · Khung skin chuẩn. One standard for every wardrobe frame: measure the
// painted figure, then fit it whole. Feet share one line and bodies one height.
(()=>{
 'use strict';
 const G=globalThis,D=document,U=100,W=560,H=420,OX=280,OY=300;
 const FEET=.925,TOP=.15,SIDE=.94,BODY=.7;
 const seen=new Map();let pen=null;
 function probe(){
  if(!pen){const cv=D.createElement('canvas');cv.width=W;cv.height=H;pen=cv.getContext('2d',{willReadFrequently:true})}
  return pen;
 }
 // Bounds in body heights, relative to the soles. Null while art is loading.
 function measure(paint){
  const c=probe();let l=W,t=H,r=-1,b=-1;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.save();c.translate(OX,OY);
  let ok;try{ok=paint(c,U)}catch{ok=false}finally{c.restore()}
  if(ok===false)return null;
  let px;try{px=c.getImageData(0,0,W,H).data}catch{return null}
  for(let y=0,n=3;y<H;y++)for(let x=0;x<W;x++,n+=4)if(px[n]>40){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}
  return r<0?null:{l:(l-OX)/U,r:(r+1-OX)/U,t:(t-OY)/U,b:(b+1-OY)/U};
 }
 // Late art changes the outline, so look again a few times before trusting it.
 function bounds(key,paint){
  const now=performance.now(),old=seen.get(key);
  if(old&&(old.n>4||now<old.at))return old.box;
  const box=measure(paint),n=(old?.n||0)+(box?1:0);
  seen.set(key,{box:box||old?.box||null,n,at:now+(box?350*2**n:300)});
  return box||old?.box||null;
 }
 // A swing reaches further than the stand. Shrink a little to keep it whole.
 const union=(a,b)=>!a?b:!b?a:{l:Math.min(a.l,b.l),r:Math.max(a.r,b.r),t:Math.min(a.t,b.t),b:Math.max(a.b,b.b)};
 // Where a figure stands in a w × h cell. body: share of the cell one body takes.
 function place(box,w,h,{body=BODY,top=TOP,muc=1}={}){
  const floor=h*FEET,room=h*(FEET-top);
  if(!box)return {k:h*body*muc,x:w/2,y:floor};
  const k=Math.min(h*body*muc,w*SIDE/(box.r-box.l),room/(box.b-box.t));
  const pad=w*(1-SIDE)/2,x=Math.min(Math.max(w/2,pad-box.l*k),w-pad-box.r*k);
  // Tails and water may hang under the soles. Wings ride above them.
  return {k,x,y:floor-(box.b>0.02||box.b<-.08?box.b*k:0)};
 }
 function fitCanvas(cv){
  const d=Math.min(2,G.devicePixelRatio||1),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);
  if(w&&h&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}
 }
 // paint(c,height) draws the live pose at the soles. rest(c,height) is the still used to size it.
 // 13.4: người và hóa thân đứng cạnh nhau phải cùng một tỉ lệ. Dạng nào vướng tay, vướng cánh thì cả hai cùng nhỏ lại.
 // nhom: [{box,wide,w,h,body}] → mức thu chung, 1 là không thu.
 function chung(nhom,o={}){
  let m=1;
  for(const g of nhom){const q={...o,body:g.body||o.body||BODY},goc=g.h*q.body;
   let k=place(g.box,g.w,g.h,q).k;if(g.wide)k=Math.max(k*.7,Math.min(k,place(g.wide,g.w,g.h,q).k));m=Math.min(m,k/goc)}
  return m;
 }
 const mucChung=(cap,o)=>chung(cap.map(({cv,key,rest,swing,body})=>{fitCanvas(cv);const box=bounds(key,rest);return {box,wide:swing&&box?union(box,bounds(key+'~',swing)):null,w:cv.width,h:cv.height,body}}),o);
 function stage(cv,key,paint,rest,o={}){
  fitCanvas(cv);
  const c=cv.getContext('2d'),w=cv.width,h=cv.height,box=bounds(key,rest);
  let at=place(box,w,h,o);
  if(o.swing&&box){
   const wide=union(box,bounds(key+'~',o.swing)),fit=place(wide,w,h,o);
   if(o.muc?fit.k!==at.k:fit.k<at.k*.7){fit.k=o.muc?at.k:at.k*.7;fit.x=w/2;const pad=w*(1-SIDE)/2;fit.x=Math.max(pad-wide.l*fit.k,Math.min(w/2,w-pad-wide.r*fit.k))}
   fit.y=h*FEET-(box.b>.02||box.b<-.08?box.b*fit.k:0);at=fit;
  }
  c.clearRect(0,0,w,h);c.save();c.translate(at.x,at.y-(o.lift||0)*at.k);
  let ok;try{ok=paint(c,at.k)}catch(e){ok=false}finally{c.restore()}
  if(ok===false&&!box){
   c.save();c.fillStyle='#ffd481';c.textAlign='center';c.font=Math.round(h*.07)+'px BangDo444,sans-serif';
   c.fillText('Đang tải hình…',w/2,h*.55);c.restore();
  }
 }
 const reset=()=>seen.clear();
 D.addEventListener('q30skins',reset);
 G.Q30Khung=Object.freeze({stage,bounds,place,measure,reset,chung,mucChung});
})();
