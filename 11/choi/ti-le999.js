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
function tight(im){
 const src=im.getAttribute('src');
 if(!src||im.dataset.tl999===src)return;
 if(cache.has(src)){const u=cache.get(src);im.dataset.tl999=u;if(u!==src)im.src=u;return}
 if(!im.complete||!im.naturalWidth){im.addEventListener('load',()=>tight(im),{once:true});return}
 let u=src;
 try{
  const k=bounds(im),fw=k.r-k.l+1,fh=k.b-k.t+1;
  // Ảnh đã sát hình (ảnh gốc) giữ nguyên.
  if(fh>0&&fw>0&&(k.t>k.h*.015||k.h-1-k.b>k.h*.015||k.l>k.w*.04||k.w-1-k.r>k.w*.04)){
   const out=document.createElement('canvas');out.width=fw;out.height=fh;
   out.getContext('2d').drawImage(k.c,k.l,k.t,fw,fh,0,0,fw,fh);
   u=out.toDataURL('image/png');
  }
 }catch{u=src}
 cache.set(src,u);cache.set(u,u);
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
