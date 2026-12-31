/* QUẬN 444 · 9.9.9 · TIỀN KIỂU RỈ SÉT
   Mã game vẫn đếm bằng "xu" (số nguyên, như save cũ). Trên màn hình, 1 xu = 10.000 đồng
   và đọc theo tiếng lóng: 10k = 10.000 · 1m = 1.000.000 · 1b = 1.000.000.000.
   Mọi chữ dạng "<số> xu" (trên trang hay vẽ lên canvas) tự đổi sang cách đọc mới,
   nên không phải sửa từng chỗ hiển thị trong hơn 40 module cũ. */
(()=>{
'use strict';
const G=globalThis;
if(G.QTien999)return;
const RATE=10000;
const trim=(x,d)=>{let s=x.toFixed(d);if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')};
function money(xu){
 const v=Math.round((+xu||0)*RATE),a=Math.abs(v),sign=v<0?'−':'';
 if(a<1e6)return sign+trim(a/1e3,a<1e4?1:0)+'k';
 if(a<1e9)return sign+trim(a/1e6,a<1e7?2:a<1e8?1:0)+'m';
 return sign+trim(a/1e9,a<1e10?2:1)+'b';
}
// "<số> xu" · số có thể có dấu chấm/phẩy ngăn nghìn. Không đụng chữ kiểu "xuất", "xuống".
const RX=/([+\-−]?)(\d{1,3}(?:[.,]\d{3})+|\d+)(\s*)(xu|XU|Xu)(?![\p{L}\d])/gu;
// Chữ "xu" đứng một mình (nhãn, câu nhắc) đổi thành "tiền". Chừa "xu hướng", "xu thế", "xu nịnh".
const BARE=/(^|[^\p{L}\d])(xu|Xu|XU)(?![\p{L}\d])(?!\s+(?:hướng|thế|nịnh|HƯỚNG|THẾ))/gu;
function convert(text){
 if(typeof text!=='string'||!/xu/i.test(text))return text;
 return text.replace(RX,(m,sg,num,sp,word)=>{
  const n=Number(num.replace(/[.,]/g,''));
  if(!Number.isFinite(n))return m;
  const out=money(n);
  return (sg==='+'?'+':sg?'−':'')+out;
 }).replace(BARE,(m,pre,w)=>pre+(w==='XU'?'TIỀN':w==='Xu'?'Tiền':'tiền'));
}
// Canvas: nhãn nổi, thông báo vẽ trên màn chơi.
for(const name of ['fillText','strokeText']){
 const P=CanvasRenderingContext2D.prototype,orig=P[name];
 P[name]=function(text,...rest){return orig.call(this,typeof text==='string'&&text.length<200?convert(text):text,...rest)};
}
// Trang: đổi chữ trong mọi nút, hộp thoại, HUD, kể cả khi module khác viết lại sau này.
function walk(node){
 if(node.nodeType===3){const t=node.nodeValue,c=convert(t);if(c!==t)node.nodeValue=c;return}
 if(node.nodeType!==1)return;
 const tag=node.tagName;
 if(tag==='SCRIPT'||tag==='STYLE'||tag==='TEXTAREA'||tag==='INPUT')return;
 for(let c=node.firstChild;c;c=c.nextSibling)walk(c);
}
const obs=new MutationObserver(list=>{
 for(const m of list){
  if(m.type==='characterData')walk(m.target);
  else for(const n of m.addedNodes)walk(n);
 }
});
function start(){walk(document.body);obs.observe(document.body,{subtree:true,childList:true,characterData:true})}
if(document.body)start();else addEventListener('DOMContentLoaded',start,{once:true});
// Preserve every unit of the stored balance in the purchase screens.
function balance(xu){
 const n=Math.round(+xu||0);
 if(Math.abs(n)<100)return money(n);
 return Math.abs(n)<100000?trim(n/100,2)+'m':trim(n/100000,5)+'b'
}
// Short form for headers. Prices and purchase screens keep every unit.
function gon(xu){const n=Math.round(+xu||0),a=Math.abs(n);return a<100?money(n):a<100000?trim(n/100,a<10000?1:0)+'m':trim(n/100000,a<1e6?2:1)+'b'}
G.QTien999=Object.freeze({money,balance,gon,convert,rate:RATE});
})();
