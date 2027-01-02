// 13.2 · Mở game nhanh. Nạp TRƯỚC mọi file khác.
// Lúc khởi động game xin hơn 150 tấm hình (32 MB) cùng một lúc, dù màn đầu chỉ cần vài tấm.
// Ở đây hình xin trong lúc khởi động được xếp hàng: cần tới (hỏi, chờ giải mã, vẽ ra) thì tải ngay,
// còn lại tải dần từng ít một sau khi màn đầu xong. Không bỏ tấm nào.
(()=>{
 'use strict';
 const P=HTMLImageElement.prototype,D=document,own=k=>Object.getOwnPropertyDescriptor(P,k),src=own('src');
 if(!src?.set||new URLSearchParams(location.search).has('tailuon'))return;
 const cho=new Map();let khoiDong=true,dangTai=0,hen=0;const n={hoan:0,can:0,dan:0};
 function nha(im,vi){const u=cho.get(im);if(u===undefined)return false;cho.delete(im);n[vi]++;src.set.call(im,u);return true}
 Object.defineProperty(P,'src',{...src,
  get(){const u=cho.get(this);return u===undefined?src.get.call(this):new URL(u,D.baseURI).href},
  set(u){
   if(khoiDong&&typeof u==='string'&&u&&!/^(data|blob):/.test(u)&&!this.isConnected){if(!cho.has(this))n.hoan++;cho.set(this,u);return}
   cho.delete(this);src.set.call(this,u);
  }});
 // Có ai hỏi "xong chưa" sau lúc khởi động nghĩa là đang cần.
 for(const k of ['complete','naturalWidth','naturalHeight']){
  const d=own(k);Object.defineProperty(P,k,{...d,get(){if(cho.size&&cho.has(this)){if(!khoiDong)nha(this,'can');return k==='complete'?false:0}return d.get.call(this)}});
 }
 const giai=P.decode;if(giai)P.decode=function(){
  if(khoiDong&&cho.has(this))return new Promise((ok,hong)=>{const xong=()=>giai.call(this).then(ok,hong);this.addEventListener('load',xong,{once:true});this.addEventListener('error',()=>hong(new DOMException('ảnh hỏng','EncodingError')),{once:true})});
  nha(this,'can');return giai.apply(this,arguments)};
 const C=CanvasRenderingContext2D.prototype,ve=C.drawImage,hoa=C.createPattern;
 C.drawImage=function(im){if(cho.size&&cho.has(im)){nha(im,'can');return}return ve.apply(this,arguments)};
 C.createPattern=function(im){if(cho.size&&cho.has(im))nha(im,'can');return hoa.apply(this,arguments)};
 // 15.1 · Điện thoại giữ ít hình trong bộ nhớ: Safari bóp máy rồi đứng hình khi trang ăn quá nhiều.
 // Ở màn đầu chỉ mở hình của màn đầu; hình khác chỉ tải sẵn tệp nén vào kho trình duyệt, không giải nén.
 // Rời màn đầu thì mở dần phần còn lại. Ai cần đợi đủ hình mà còn ở màn đầu thì gọi Q39Tai.goi().
 const it=(()=>{try{return matchMedia('(pointer:coarse)').matches||innerWidth<=700}catch{return false}})();
 let roi=!it,am=false;const manDau=/\/?(island|team15|title|menu)\//;
 const gap=(im,u)=>manDau.test(u)||im.fetchPriority==='high'||im.isConnected;
 const duoc=(im,u)=>!it||roi||gap(im,u);
 function roiChua(){
  if(roi)return;const t=D.getElementById('titleScreen');
  if(typeof mode==='string'&&mode!=='menu'||t&&!t.offsetWidth||D.querySelector('dialog[open]')){roi=true;if(!hen&&!dangTai)dan()}else setTimeout(roiChua,350)
 }
 async function amSan(){
  if(am||navigator.connection?.saveData)return;am=true;
  for(const u of [...cho.values()]){
   while(D.hidden||typeof mode==='string'&&mode==='play')await new Promise(r=>setTimeout(r,1500));
   if(![...cho.values()].includes(u))continue;
   try{await (await fetch(new URL(u,D.baseURI),{priority:'low'})).arrayBuffer()}catch{return}
   await new Promise(r=>setTimeout(r,60));
  }
 }
 function dan(){
  hen=0;
  for(const im of cho.keys())if(im.isConnected)nha(im,'can');
  while(dangTai<(typeof mode==='string'&&mode==='play'?1:it?4:8)&&cho.size){ // 13.8: đang đánh thì chỉ tải nền một tấm, nhường máy cho trận
   let im=null;for(const x of cho.keys()){const u=cho.get(x);if(!duoc(x,u))continue;if(u.includes('/island/')){im=x;break}if(x.fetchPriority==='high'&&im?.fetchPriority!=='high'||!im)im=x} // tấm được đánh dấu gấp đi trước
   if(!im){if(!roi)roiChua();else amSan();break}
   dangTai++;
   const xong=()=>{im.removeEventListener('load',xong);im.removeEventListener('error',xong);dangTai--;if(!hen)hen=setTimeout(dan,typeof mode==='string'&&mode==='play'?400:30)};
   im.addEventListener('load',xong);im.addEventListener('error',xong);nha(im,'dan');
  }
  if(!cho.size){C.drawImage=ve;C.createPattern=hoa} // hết hàng chờ thì trả hàm gốc, không tốn gì lúc chơi
 }
 const bat=()=>{if(!hen&&!dangTai)hen=setTimeout(dan,200)};
 D.addEventListener('DOMContentLoaded',()=>{khoiDong=false;setTimeout(bat,12000);if(it)setTimeout(amSan,15000)}); // mạng quá chậm thì cũng không chờ mãi
 addEventListener('load',bat);
 globalThis.Q39Tai={n,goi(){roi=true;if(!hen&&!dangTai)dan()},get con(){return cho.size}};
})();
