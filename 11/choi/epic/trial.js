// Shareable practice link. Only the existing disposable iframe receives the loan.
(()=>{
 'use strict';
 const D=document,G=window;
 if(G.top!==G.self||!G.Q18Practice)return;
 const styles=D.createElement('style');
 styles.textContent=`
 #titleScreen #nav57 #trial139{color:#f7d7ff!important;background-color:#452450!important}
 #epic139{box-sizing:border-box;width:min(740px,96vw);max-width:96vw;max-height:94vh;max-height:94dvh;margin:auto;padding:clamp(10px,2vw,22px);
 background:repeating-linear-gradient(115deg,#ffffff04 0 1px,transparent 1px 9px),#181316;color:#f8e6c4;border:1px solid #aa8457;
 text-align:left;overflow:auto;overscroll-behavior:contain;box-shadow:0 15px 60px #000a}
 #epic139::backdrop{background:#090608d9}
 #epic139 :is(p,span,small,strong){font:500 15px/1.35 QUI,sans-serif!important;letter-spacing:0!important;text-transform:none!important}
 #epic139 header{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px}
 #epic139 h2,#epic139 h3{margin:0;color:#ffe6b7;font:700 clamp(22px,4vw,31px)/1.2 QGaiSat,sans-serif!important}
 #epic139 h2{color:#ebbdff}
 #epic139 section{display:grid;grid-template-columns:1fr 1fr;gap:12px}
 #epic139 article{--a:#ff9872;display:flex;flex-flow:column;min-width:0;padding:12px;
 background:radial-gradient(ellipse at 50% 27%,#88472c75,transparent 57%),#251c1c;border:1px solid #694539}
 #epic139 article+article{--a:#90ecd9;background:radial-gradient(ellipse at 50% 27%,#247e7a6b,transparent 57%),#142122;border-color:#375d5c}
 #epic139 img{display:block;width:100%;height:clamp(125px,31vh,229px);object-fit:contain;filter:drop-shadow(0 6px 5px #06030a88)}
 #epic139 h3{color:var(--a);font-size:clamp(21px,3.5vw,27px)!important;margin:6px 0}
 #epic139 p{margin:0 0 9px;color:#fff4db}
 #epic139 p:last-child{margin:10px 0 0;color:#dec8b2;text-align:center}
 #epic139 small{display:block;margin:auto 0 10px;color:#d5b1f3}
 #epic139 button{border:1px solid var(--a,#bc965c);background:#2a2020;color:#ffe6bc;
 font:700 19px/1.1 QGaiSat,sans-serif;min-height:42px;padding:6px 13px;cursor:pointer;touch-action:manipulation}
 #epic139 article button{background:var(--a);color:#191016}
 #epic139 button:focus-visible,#epic139 button:hover{outline:2px solid #fff;outline-offset:2px}
 @media(max-width:555px){
 #epic139 section{grid-template-columns:1fr;gap:8px}
 #epic139 article{display:grid;grid-template-columns:35% 1fr;gap:5px 10px;padding:10px}
 #epic139 article img{grid-row:1/5;align-self:center;height:150px}
 #epic139 :is(h3,p,small){margin:0}
 #epic139 :is(p,small){font-size:14px!important}
 }
 @media(max-height:510px) and (min-width:556px){
 #epic139{padding:8px 12px;max-height:98dvh}
 #epic139 header{margin-bottom:5px}
 #epic139 article{display:grid;grid-template-columns:32% 1fr;gap:5px 9px;padding:8px}
 #epic139 img{grid-row:1/4;align-self:center;height:108px}
 #epic139 article button{grid-column:1/3}
 #epic139 :is(h3,p,small){margin:0}
 #epic139 :is(p,small){font-size:13px!important}
 #epic139 h3{font-size:21px!important}
 #epic139 p:last-child{margin-top:6px}
 }`;
 D.head.append(styles);
 const lines=[
  ['duo','Uni dùng Tarot để đánh dấu và trói địch. Q gọi An cầm kiếm. L tung Director’s Cut.','Quét trúng và dùng chiêu trong 3 kèo thắng từ hạng D.'],
  ['slime-idle','L gọi Mưa sao băng. Q thoát khỏi lớp thạch, bắn tia và đổi L thành Đảo trọng lực.','Tiến hóa trong 3 kèo thắng từ hạng D.']
 ];
 function open(){
  if(D.getElementById('epic139')||Q18Practice.active||mode==='play')return;
  const dlg=D.createElement('dialog');dlg.id='epic139';dlg.setAttribute('aria-labelledby','epicTitle139');
  dlg.innerHTML='<header><h2 id="epicTitle139">Đấu thử · Sử thi</h2><button type="button">Về menu</button></header><section></section>'+
   '<p>J đánh · K né · U / I dùng chiêu · Q đổi dạng · L tuyệt chiêu<br>Sân tập không tính vào tiến độ mở khóa.</p><label style="display:flex;align-items:center;justify-content:center;gap:7px;padding:6px;color:#ffe6bb;font:16px/1.2 sans-serif"><input type="checkbox" id="full1393" style="width:19px;height:19px">Luyện như đi săn · tự nạp lực, tốn EN, L hồi 12 giây</label>';
  const close=()=>{dlg.close();dlg.remove()};
  dlg.oncancel=e=>{e.preventDefault();close()};
  dlg.querySelector('button').onclick=close;
  lines.forEach(([file,detail,task],j)=>{
   const i=8+j,card=D.createElement('article');
   card.innerHTML='<img alt="" src="epic/'+file+'.webp"><h3></h3><p></p><small></small><button type="button" data-try="'+i+'">Vào sân</button>';
   card.querySelector('h3').textContent=chars[i].name;
   card.querySelector('p').textContent=detail;
   card.querySelector('small').textContent=Q75.unlocked(i)?'Đã gia nhập đội':task+' · '+Q75.progress(i);
   const b=card.querySelector('button');
   b.setAttribute('aria-label','Đấu thử '+chars[i].name);
   b.onclick=()=>{close();Q18Practice.open('original',open,i,false,dlg.querySelector('#full1393').checked)};
   dlg.querySelector('section').append(card);
  });
  D.body.append(dlg);dlg.showModal();
 }
 D.addEventListener('DOMContentLoaded',()=>{
  const entry=D.createElement('button');entry.type='button';entry.id='trial139';
  entry.innerHTML='<svg class="brand12" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 L20 12 30 16 20 20 16 30 12 20 2 16 12 12Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>ĐẤU THỬ SỬ THI';
  entry.onclick=open;D.getElementById('nav57')?.append(entry);
  if(new URLSearchParams(location.search).get('thu')==='epic')open();
 },{once:true});
})();
