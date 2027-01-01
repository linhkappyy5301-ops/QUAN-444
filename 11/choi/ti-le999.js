/* 9.9.9c · Tỉ lệ chiều cao nhân vật.
   Một bảng duy nhất cho cả trong trận lẫn giao diện. Đơn vị: chiều cao QUÁI! lêDUY dạng người = 1.
   Bộ ba trong giao diện tính từ đế giày tới đỉnh đầu: Duy 172, Dũng 167, Linh 165.
   Thiện, Khang, Dacol cùng lấy đế giày làm mốc. Phụ kiện không làm co người.
   - Trong trận: bọc actor57, phóng nhỏ/lớn quanh bàn chân để skin cao đúng bằng bản gốc.
   - Giao diện: ảnh đứng của skin được cắt sát hình (bỏ khoảng trống trong suốt) như ảnh gốc,
     nên khung nào đang chia tỉ lệ theo nhân vật cũng hiện skin đúng cỡ. Chỉ đổi kích thước vẽ, không vẽ lại art. */
(()=>{
'use strict';
const G=globalThis;
const RATIO=[1,167/172,165/172,.977,.988,1,G.Q20Clock.height(6,false)/75,180/172,G.QEpicHeight(8)/75,G.QEpicHeight(9)/75];
const BASE=75; // px, Duy dạng người trong trận
const NAMES=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & U Nhi','Giấc Mơ Có Thật'];
// Chiều cao đo được (đỉnh đầu → đế giày, px) của tư thế đứng trong trận, trước khi chỉnh.
// [dạng người, dạng tiến hóa]. Đo bằng tests/ti-le999.cjs.
const MEAS=[
 {original:[75,84],'hac-hoa':[74,83],'hip-hop':[74,83],'qua-tai':[74,84],'anh-hung':[74,83],'ben-cang':[80,86],
  'thien-menh-anh-hung':[74,83],'khong-ngay-tro-ve':[74,0],'bao-luc-va-nghe-thuat':[74,83],'xuan-ve':[74,83]},
 {original:[70,84],'dung-may':[71,85],'dung-hao':[71,85],'dung-long':[71,85]},
 {original:[72,82],'linh-bang':[73,82],'linh-hoa':[73,82],'linh-hoang':[73,82],'linh-loi':[73,82],'trang-non':[73,82]},
 {original:[75],'thien-dieu-xuan-ve':[76],'en-sieu-thanh':[72]},
 {original:[78],'tiet-thanh-minh':[78]},
 {original:[76],'bach-kim':[75]}
];
// Dạng tiến hóa: giữ cỡ của dạng tiến hóa gốc. 0 = cố ý to hơn (gai, đuôi của Không Ngày Trở Về).
function skinOf(i){
 const S=G.Q444Skins;if(!S)return 'original';
 try{return [S.current,S.currentDung,S.currentLinh,S.currentGuest?.(3),S.currentGuest?.(4),S.currentDacol][i]||'original'}catch{return 'original'}
}
function factor(i,pose){
 const row=MEAS[i];if(!row)return 1;
 // 10.16 tailors all skins on one rig. Never apply the archived
 // sheet corrections to this rig (e.g. the 80px Bến Cảng coat).
 // 14.7.9: khung trận vẽ Dũng 70/75 nên thấp hơn cả Linh (72/75),
 // còn dạng tiến hóa 84/75 thì cao hơn cả Quái Thể (76/75). Cả hai về đúng 1m67: dạng tiến hóa giữ nguyên thân hình, chỉ thêm đồ (chủ game, 1/1/2027).
 if(G.Q16Skins&&i===1)return BASE*RATIO[1]/(pose==='dung-evo'?84:70);
 if(G.Q16Skins)return i<3?1:BASE*RATIO[i]/[75,78,75][i-3];
 const id=skinOf(i),m=row[id]||row.original;
 if(i>2)return BASE*RATIO[i]/m[0];
 const evo=i===0?String(pose).startsWith('duy-'):pose===(['','dung-evo','linh-evo'][i]);
 if(!evo)return BASE*RATIO[i]/m[0];
 if(!m[1])return 1;
 return row.original[1]/m[1];
}
// Hệ số dưới 1,5% bỏ qua để sprite không bị nội suy vô ích.
function scale(i,pose){const f=factor(i,pose);return Math.abs(f-1)<.015?1:f}
if(typeof actor57==='function'){
 const inner=actor57;
 actor57=function(i,o,t,q,pose,h,...rest){
  const f=scale(i,pose);
  if(f===1)return inner.call(this,i,o,t,q,pose,h,...rest);
  ctx.save();ctx.translate(q[0],q[1]);ctx.scale(f,f);ctx.translate(-q[0],-q[1]);
  try{return inner.call(this,i,o,t,q,pose,h,...rest)}finally{ctx.restore()}
 };
}

// ---------- Ảnh đứng trên giao diện ----------
const SEL='#room57 .mate57 img,img#figure72,img#doi75Figure';
const cache=new Map();
function bounds(im){
 const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
 const d=g.getImageData(0,0,w,h).data,rows=new Uint16Array(h),cols=new Uint16Array(w);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){rows[y]++;cols[x]++}
 // Bỏ vài điểm ảnh lạc (viền ô bên cạnh trong atlas).
 let t=0,b=h-1,l=0,r=w-1;
 while(t<h&&rows[t]<2)t++;while(b>t&&rows[b]<2)b--;while(l<w&&cols[l]<2)l++;while(r>l&&cols[r]<2)r--;
 return {c,w,h,t,b,l,r};
}
/* Trụ sở. Coordinates use a trimmed standing cel 300 units high, x from
   the horizontal centre. Adjust hats and hair with the skull. Keep the
   temple/face area rigid, fade into the collar and leave equipment fixed.
   [neck X, chin Y, head scale, reach left, reach right]. Default trio
   and unlisted cels retain the native animated cut. */
const cutsHQ={
 0:{
   'anh-hung':[13,82,1.12,50,43], 'bao-luc-va-nghe-thuat':[13,82,1.12,50,43],
   'ben-cang':[22,91,1.035,50,62], 'hac-hoa':[13,82,1.12,50,43],
   'hip-hop':[13,82,1.12,50,43], 'khong-ngay-tro-ve':[10,82,1.13,65,40],
   'lan-go-cua':[9,88,1.035,64,42], 'qua-tai':[9,82,1.115,56,43],
   'thien-menh-anh-hung':[13,82,1.12,57,44], 'xuan-ve':[13,82,1.12,53,44]
 },
 1:{
   'dung-hao':[11,101,.855,73,51], 'dung-long':[15,99,.865,59,57],
   'dung-may':[8,98,.88,45,55,8], 'rap-deo-vai':[28,101,.89,51,63,12,true]
 },
 2:{
   'dieu-ca-nguoc-gio':[11,91,.977,70,51], 'linh-bang':[2,93,.95,57,53],
   'linh-hoa':[6,97,.90,58,50], 'linh-hoang':[0,92,.964,60,53],
   'linh-loi':[0,94,.94,67,53], 'trang-non':[2,94,.94,67,53]
 },
 3:{original:[-1,99,.85,71,59],'en-sieu-thanh':[2,95,.92,68,56],'thien-dieu-xuan-ve':[3,92,.95,64,55]},
 5:{original:[1,100,.855,68,50],'bach-kim':[0,96,.9,70,52]},
 7:{original:[-1,103,.84,67,67]},
 8:{original:[0,68,1.355,0,0,0,false,true]}
};
function roomCut(im){
 const slot=im.closest('#room57 .mate57');
 if(!slot)return null;
 const i=Number(slot.id.split('-')[1]);
 const id=G.Q16Skins?.current(i)||'original';
 // A delayed wardrobe request may still be showing the default drawing.
 if(id!=='original'&&!im.getAttribute('src').startsWith('data:'))return null;
 return cutsHQ[i]?.[id]||null;
}
function fitHead(k,[cx,chin,s,left,right,fall=26,roof=false,cards=false]){
 const w=k.r-k.l+1,h=k.b-k.t+1,u=h/300,px=w/2+cx*u,py=chin*u;
 const dy=roof?0:Math.round(py*(s-1)),out=document.createElement('canvas');

 // Leave room on both sides for U Nhi’s long hair. Her cards stay in
 // front of the hair at their native position, without scaling the hand.
 const pad=cards?Math.ceil(19*w/159):0,ow=w+2*pad;
 out.width=ow;out.height=h+dy;
 const g=out.getContext('2d'),cut=Math.min(h,Math.ceil(cards?h*108/268:py+36*u));
 // Bottom pixels are copied once, without resampling. Only the head region
 // uses inverse sampling. Premultiply alpha for clean transparent ink edges.
 g.drawImage(k.c,k.l,k.t+cut,w,h-cut,pad,cut+dy,w,h-cut);
 const src=k.c.getContext('2d').getImageData(k.l,k.t,w,cut).data;
 const top=g.createImageData(ow,cut+dy),dst=top.data;
 const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 for(let y=0;y<cut+dy;y++){
  const ry=y-dy-py,fy=ease((35-ry/u)/35);
  for(let x=-pad;x<w+pad;x++){
   const rx=x-px,fx=ease(1+((rx<0?left:right)-Math.abs(rx)/u)/fall);
   const scale=1+fy*fx*(1/s-1);
   let X=px+rx*scale,Y=py+ry*scale;
   if(cards){
    const row=(y-dy)*268/h,col=x*159/w;
    const edge=98+Math.max(0,row-47)*.33;
    if((row>=42&&col>=edge)||col>=110){X=x;Y=y-dy}
    else{
     const f=ease((row-52)/(col<42?50:30));
     const anchor=w*71/159;
     X=anchor+(x-anchor)*(1/s+f*(1-1/s));
     Y=py+ry*(1/s+f*(1-1/s));
     if(X>=97*w/159){X=x;Y=y-dy}
    }
   }
   if(X<-.5||X>=w-.5||Y<-.5||Y>=cut-.5)continue;
   const a=Math.max(0,X|0),b=Math.max(0,Y|0),t=Math.max(0,X-a),v=Math.max(0,Y-b);
   const p=(b*w+a)*4,q=a+1<w?p+4:p,d=b+1<cut?w*4:0;
   const A=(1-t)*(1-v)*src[p+3],B=t*(1-v)*src[q+3],C=(1-t)*v*src[p+d+3],D=t*v*src[q+d+3];
   const alpha=A+B+C+D,index=(y*ow+x+pad)*4;
   if(alpha<=0)continue;
   for(let j=0;j<3;j++)dst[index+j]=(src[p+j]*A+src[q+j]*B+src[p+d+j]*C+src[q+d+j]*D)/alpha;
   dst[index+3]=alpha;
  }
 }
 g.putImageData(top,0,0);
 return out.toDataURL('image/png');
}

function tight(im){
 const src=im.getAttribute('src');
 if(!src||im.dataset.tl999===src)return;
 const profile=roomCut(im);
 const key=profile?'room:'+profile+'|'+src:src;
 if(cache.has(key)){const u=cache.get(key);im.dataset.tl999=u;if(u!==src)im.src=u;return}
 if(!im.complete||!im.naturalWidth){im.addEventListener('load',()=>tight(im),{once:true});return}
 let u=src;
 try{
  const k=bounds(im),fw=k.r-k.l+1,fh=k.b-k.t+1;
  // Match the original trim rule exactly. Preserve even a one-pixel
  // margin below the boots when the source is already tightly framed.
  const trim=fh>0&&fw>0&&(k.t>k.h*.015||k.h-1-k.b>k.h*.015||k.l>k.w*.04||k.w-1-k.r>k.w*.04);
  if(profile&&fh>0&&fw>0)u=fitHead(trim?k:{c:k.c,l:0,t:0,r:k.w-1,b:k.h-1},profile);
  else if(trim){
   const out=document.createElement('canvas');out.width=fw;out.height=fh;
   out.getContext('2d').drawImage(k.c,k.l,k.t,fw,fh,0,0,fw,fh);
   u=out.toDataURL('image/png');
  }
 }catch{u=src}
 cache.set(key,u);cache.set(u,u);
 im.dataset.tl999=u;if(u!==src)im.src=u;
}
function scan(root){
 if(root.matches?.(SEL))tight(root);
 root.querySelectorAll?.(SEL).forEach(tight);
}
function start(){
 scan(document);
 new MutationObserver(list=>{
  for(const m of list){
   if(m.type==='attributes'){if(m.target.matches?.(SEL))tight(m.target)}
   else for(const n of m.addedNodes)if(n.nodeType===1)scan(n);
  }
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});

G.QTiLe999=Object.freeze({RATIO,NAMES,BASE,MEAS,factor,scale,skinOf,tight,
 cm:(i,evo=false)=>i===6?110:Math.round(172*(i===8||i===9?G.QEpicHeight(i,evo)/BASE:RATIO[i]))});
})();
