// 14.8 · Tay cầm nghe lời. Hai sửa nhỏ cho cảm giác bấm, không đổi sát thương,
// tầm đánh hay hồi chiêu.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.QTay1480||typeof targets!=='function'||typeof support!=='function')return;
 // 1. Đẩy cần về phía nào thì ưu tiên con ở phía đó. Buông cần thì như cũ: con gần
 //    nhất. Chỉ đổi thứ tự trong danh sách, nên rút lui vẫn bắn được con đuổi sau.
 const list=targets;let held=null;
 function stick(){
  const sx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,sy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y,m=Math.hypot(sx,sy);
  if(m<.38)return null;
  const dx=IX*sx-IY*sy,dy=IY*sx+IX*sy,d=Math.hypot(dx,dy)||1;return [dx/d,dy/d];
 }
 targets=function(p){
  const out=list.apply(this,arguments);
  if(p!==player||mode!=='play'||!out||out.length<2)return out;
  const s=stick();if(!s)return out;
  const score=new Map();
  for(const e of out){
   const d=dist(p,e)||1,c=((e.x-p.x)*s[0]+(e.y-p.y)*s[1])/d;
   score.set(e,d*(1+.75*(1-c))*(e===held?.86:1));
  }
  out.sort((a,b)=>score.get(a)-score.get(b));held=out[0];return out;
 };
 // 2. Bấm hỗ trợ sớm tối đa 0,22 giây trước khi hồi xong thì vẫn ra chiêu.
 const call=support,step=update;let wait=null;
 support=function(i){
  if(mode==='play'&&supportCD[i]>0&&supportCD[i]<=.22&&supports().includes(i)){wait={i,left:.26,who:player,spec:Q4.spec};return}
  return call.apply(this,arguments);
 };
 update=function(dt){
  const r=step.apply(this,arguments);
  if(wait){
   wait.left-=dt;
   if(mode!=='play'||wait.left<=0||wait.spec!==Q4.spec||wait.who!==player)wait=null;
   else if(!(supportCD[wait.i]>0)){const i=wait.i;wait=null;call(i)}
  }
  return r;
 };
 G.QTay1480=Object.freeze({stick,get waiting(){return wait?.i??null}});
})();
