// Phông phố trong cảnh truyện có hai cỡ, cùng bố cục với tranh chơi.
// Chỉ tải khi cảnh cần. Chưa tải xong, máy ít bộ nhớ, hoặc hỏng thì dùng tranh gốc.
(()=>{
 'use strict';
 const PHO=new Set(['market','pho','drain','forge'].map(n=>'v10-private/'+n+'.webp'));
 const G=globalThis,CO=new Set([...PHO,'mx/stage/quay.webp','mx/stage/floodgate.webp',
  ...['duy','linh','dung','quai','duy-buon','linh-buon','dung-buon'].map(n=>'v10-private/team15/'+n+'.png')]);
 let nhip=0;const tay=matchMedia('(pointer:coarse)').matches; // điện thoại dùng phông cỡ vừa, nhẹ bộ nhớ hơn nhiều
 const kho=new Map(),it=(navigator.deviceMemory||8)<=2||new URLSearchParams(location.search).has('khongnet');
 // Phông to nặng: giữ hai tấm dùng gần nhất. Trả tấm nét nếu đã sẵn sàng, chưa thì gọi tải và trả null.
 G.Q40Net=path=>{
  if(it||typeof path!=='string')return null;
  // Các đường dẫn có và không có phiên bản dùng chung một bản nét.
  const cut=path.search(/[?#]/);if(cut>=0)path=path.slice(0,cut);
  if(!CO.has(path))return null;
  let k=kho.get(path);
  if(!k){const im=new Image();k={im,ok:false};kho.set(path,k);im.v10Inked=true;im.decoding='async';
   const file=path.replace(/^v10-private\/|\.\w+$/g,'').replace(/\//g,'-');
   const version=PHO.has(path)?1402:path.includes('-buon')?1360:1330;
   im.src='net40/'+(tay&&!path.includes('team15')?'nho-':'')+file+'.webp?v='+version;
   im.decode().then(()=>{k.ok=true},()=>{})}
  k.luc=++nhip;
  // Count pending decodes as well. A quick sequence of scene changes must
  // not leave several full-resolution plates resident after they decode.
  if(!path.includes('team15')){
   const plates=[...kho].filter(([p])=>!p.includes('team15'));
   if(plates.length>2){
    const [key,old]=plates.sort((a,b)=>a[1].luc-b[1].luc)[0];
    kho.delete(key);old.im.removeAttribute('src');
   }
  }
  return k.ok?k.im:null;
 };
})();
