// 13.3 · Bản nét của những tấm bị phóng to trong cảnh truyện (Real-ESRGAN, làm từ chính tranh gốc, không vẽ thêm).
// Chỉ tải khi cảnh cần. Chưa tải xong, máy ít bộ nhớ, hoặc hỏng thì dùng tranh gốc.
(()=>{
 'use strict';
 const G=globalThis,CO=new Set(['v10-private/market.webp','v10-private/pho.webp','v10-private/drain.webp','v10-private/forge.webp','mx/stage/quay.webp','mx/stage/floodgate.webp',
  ...['duy','linh','dung','quai','duy-buon','linh-buon','dung-buon'].map(n=>'v10-private/team15/'+n+'.png')]);
 let nhip=0;const tay=matchMedia('(pointer:coarse)').matches; // điện thoại dùng phông cỡ vừa, nhẹ bộ nhớ hơn nhiều
 const kho=new Map(),it=(navigator.deviceMemory||8)<=2||new URLSearchParams(location.search).has('khongnet');
 // Phông to nặng: giữ hai tấm dùng gần nhất. Trả tấm nét nếu đã sẵn sàng, chưa thì gọi tải và trả null.
 G.Q40Net=path=>{
  if(it||!CO.has(path))return null;
  let k=kho.get(path);
  if(!k){const im=new Image();k={im,ok:false};kho.set(path,k);im.v10Inked=true;im.decoding='async';im.src='net40/'+(tay&&!path.includes('team15')?'nho-':'')+path.replace(/^v10-private\/|\.\w+$/g,'').replace(/\//g,'-')+'.webp?v='+(path.includes('-buon')?1360:1330);
   im.decode().then(()=>{k.ok=true},()=>{})}
  k.luc=++nhip;
  if(k.ok&&!path.includes('team15')){const co=[...kho].filter(([p,v])=>v.ok&&!p.includes('team15'));if(co.length>2){co.sort((x,y)=>x[1].luc-y[1].luc);co[0][1].im.src='';kho.delete(co[0][0])}}
  return k.ok?k.im:null;
 };
})();
