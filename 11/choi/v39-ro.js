// 13.2 · Đánh nhau dễ nhìn: tên và thanh máu của quái đứng gần nhau thì tự xếp chồng lên trên, không đè nhau.
// Chỉ dời chỗ vẽ. Không đụng máu, đòn, vùng trúng.
(()=>{
 'use strict';
 const G=globalThis,S=G.Q59Size;
 if(!S||typeof mob25!=='function'||typeof label!=='function')return;
 let dang=null,nhac=null;const cho=[],W=38,H=24,BUOC=21;
 // Lần đầu một con quái viết tên hoặc vẽ thanh máu trong khung này thì giữ chỗ cho nó.
 function nang(x,y){
  if(nhac!==null)return nhac;
  let up=0;for(let i=0;i<5;i++){if(!cho.some(q=>Math.abs(q[0]-x)<W*1.7&&Math.abs(q[1]-(y-up))<H*.86))break;up+=BUOC}
  cho.push([x,y-up]);return nhac=up;
 }
 const doi=(up,f)=>{if(!up)return f();ctx.save();ctx.translate(0,-up);try{return f()}finally{ctx.restore()}};
 const mob=mob25;mob25=function(e){const a=dang,b=nhac;dang=e;nhac=null;try{return mob.apply(this,arguments)}finally{dang=a;nhac=b}};
 const bar=S.bar;S.bar=function(e,q,h){return doi(dang?nang(q[0],q[1]-h-9):0,()=>bar.apply(this,arguments))};
 const ten=label;label=function(x,y,z){
  if(!dang)return ten.apply(this,arguments);
  const q=pr(x,y,z);return doi(nang(q[0],q[1]+8),()=>ten.apply(this,arguments));
 };
 const ve=draw;draw=function(){cho.length=0;return ve.apply(this,arguments)};
 G.Q39Ro={get cho(){return cho}};
})();
