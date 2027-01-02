// Đảo 08 • same print and exact survey anchors as the overview.
(()=>{
 'use strict';
 const D=document,G=window,life=D.getElementById('life72'),isle=G.V10Island;
 if(!life||!isle)return;
 const dlg=D.createElement('dialog');
 dlg.id='zoom16';dlg.setAttribute('aria-labelledby','dest16');
 dlg.innerHTML='<div class="glass16"><canvas width="1600" height="900" aria-hidden="true"></canvas></div><section><button class="out16">‹ Về đảo</button><div class="note16"><strong id="dest16"></strong><small></small></div><button class="enter16">Đi vào →</button></section>';
 D.body.append(dlg);
 const q=s=>dlg.querySelector(s),print=q('canvas'),pen=print.getContext('2d'),enter=q('.enter16');
 const labels={
  team997:['Xếp đội','Chọn nhân vật'],fishmap444:['Bến Hàm Cá','Đi câu cá'],labmap444:['Vườn 444','Ươm dị thể và trồng cây'],goals:['Mục tiêu','Xem việc cần làm'],book:['Sổ tay','Lật xem những gì đã ghi lại'],
  forge:['Xưởng Sắt','Nâng chỉ số và luyện chiêu']
 };
 const glass=q('.glass16');
 let target,at,anim,stop21,detail,timer;
 const still=()=>G.Q4J?.state?.reduce||matchMedia('(prefers-reduced-motion:reduce)').matches||D.body.classList.contains('ui57-still');
 // 15.1 (chủ game): chạm một khu thì phóng to và dừng lại để ngắm bản đồ: không bảng tên trên bản đồ, không tự vào.
 // Chạm bất kỳ đâu lần nữa là vào. Tên khu và nút Đi vào ở đáy giữ nguyên.
 function fit(move){
  if(!dlg.open||!at)return;
  const w=dlg.clientWidth,h=dlg.clientHeight,[x,y]=at;
  const scale=Math.max(w/1600,h/900,Math.min(w,h*1.62)/555,h/545);
  const left=Math.min(0,Math.max(w-1600*scale,w*.5-x*scale)),top=Math.min(0,Math.max(h-900*scale,h*.445-y*scale));
  const to='translate('+left+'px,'+top+'px) scale('+scale+')';
  anim?.cancel();glass.style.transform=to;
  const source=isle.surface?.getBoundingClientRect();
  if(move&&source?.width&&!still()&&glass.animate){
   const from='translate('+source.left+'px,'+source.top+'px) scale('+source.width/1600+')';
   anim=glass.animate([{transform:from},{transform:to}],{duration:510,easing:'cubic-bezier(.23,.7,.2,1)'});
  }
  dlg.style.setProperty('--dx',(left+x*scale)+'px');dlg.style.setProperty('--dy',(top+y*scale)+'px');
 }
 function select(b){
  if(!b?.matches?.('#life72[open] .map87 .pier72')||dlg.open||b.disabled||b.closest('.landing93'))return false;
  const id=b.dataset.life,pair=labels[id];if(!pair)return false;
  at=isle.anchor(id);if(!at)return false;target=b;
  const pic=life.querySelector('.harbour10 img'),map=isle.surface;
  // Keep the original print beneath the animated transparent layer. Do not
  // flatten the 3200px plate to the 1600px animation grid on every frame.
  glass.style.filter=pic?getComputedStyle(pic).filter:'none';
  const paper=pic?.naturalWidth?pic.src:'../Art-direction/Dao-08.png';
  const show=url=>glass.style.backgroundImage='url("'+url+'")';
  show(paper);
  if(pic?.naturalWidth===1600&&G.V10Private&&(navigator.deviceMemory||8)>4&&
     !navigator.connection?.saveData&&Math.max(innerWidth,innerHeight)*devicePixelRatio>1100){
   const hi=detail=new Image();hi.decoding='async';
   hi.src='v10-private/island/plate.webp';
   hi.decode().then(()=>{if(detail===hi&&dlg.open)show(hi.src)},()=>{});
  }
  pen.clearRect(0,0,1600,900);
  if(map?.width)pen.drawImage(map,0,0,1600,900);
  q('strong').textContent=pair[0];q('small').textContent=pair[1];
  enter.setAttribute('aria-label','Vào '+pair[0]);
  dlg.dataset.dest=id;dlg.showModal();fit(true);mo=performance.now();
  stop21=G.Q21Isle?.inspect(dlg,print);
  enter.focus({preventScroll:true});
  if(typeof sound==='function')sound(204,.085,'sine',.021);
  return true;
 }
 function end(next){
  if(!dlg.open)return;
  clearTimeout(timer);timer=null;const b=target;target=null;anim?.cancel();stop21?.();stop21=null;dlg.close();
  glass.style.backgroundImage='';detail?.removeAttribute('src');detail=null;
  if(!b?.isConnected||!life.open)return;
  if(next)b.click();else b.focus({preventScroll:true})
 }
 let mo=0;
 dlg.onclick=e=>{
  if(e.target.closest('.out16'))return end(false);
  // Ngón tay chạm đúp lúc bản đồ còn đang bay tới thì chưa tính là vào.
  if(e.detail&&performance.now()-mo<(still()?120:420))return;
  end(true)
 };
 dlg.oncancel=e=>{e.preventDefault();end(false)};
 life.addEventListener('close',()=>end(false));
 life.addEventListener('click',e=>{
   if(e.isTrusted&&select(e.target.closest('button'))){e.stopImmediatePropagation();e.preventDefault()}
 },true);
 addEventListener('resize',()=>fit(false));
 function key(e){
  if(e.ctrlKey||e.metaKey||e.altKey)return true;
  e.stopImmediatePropagation();
  if(e.key==='Tab')return true;
  e.preventDefault();if(e.repeat)return true;
  if(e.key==='Escape')end(false);
  else if(e.key==='Enter'||e.key===' ')end(D.activeElement!==q('.out16'));
  else if(e.key.startsWith('Arrow'))(D.activeElement===enter?q('.out16'):enter).focus();
  return true
 }
 G.Q16Zoom=Object.freeze({select,key});
})();
