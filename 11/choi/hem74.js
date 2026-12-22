// Phường Rỉ Sét · The first of the folded ferry tickets seen at the end of a fight.
// No input handlers or new frames in the game loop. Chơi ngay works throughout.
(()=>{
 'use strict';
 const doc=document, by=id=>doc.getElementById(id);
 const title=by('titleScreen'), main=by('start'), quick=by('life72Open');
 if(typeof MutationObserver==='undefined'||!title?.ownerDocument||!main?.ownerDocument||!quick||quick.hidden)return;
 const scene=title.querySelector('.scene58'), badge=main.querySelector('.quickPlay60');
 const label=main.querySelector('small'), island=by('life72');
 if(!scene||!badge||!label||!island||title.classList.contains('ticket74'))return;
 title.classList.add('ticket74');
 // Use the validated in-memory calendar. No duplicate save key or wall clock.
 const initial=label.textContent, days=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'];
 function date(){
  const s=globalThis.Q72Life?.read?.();
  if(!s)return;
  label.textContent=s.slot===14?'Tổng kết tuần':!s.slot&&s.week===1?initial:
   (s.slot%2?'Tối ':'Sáng ')+days[s.slot>>1];
 }
 date();
 island.addEventListener('close',date);
 {
  const calendar=new MutationObserver(()=>{
   if(!title.classList.contains('hidden')&&!by('overlay').classList.contains('hidden'))date();
  });
  for(const root of [title,by('overlay')])calendar.observe(root,{attributes:true,attributeFilter:['class']});
 }
 const svg=paths=>'<svg viewBox="0 0 48 32" aria-hidden="true" focusable="false">'+paths+'</svg>';
 badge.innerHTML=svg('<path fill="#ec8643" d="M1 16 46 1 31 16 44 26 16 20Z"/>'+
  '<path fill="#fff3bf" d="M1 16 38 7 28 17 47 29 12 20Z"/>'+
  '<path fill="#bb5832" d="M1 16 28 17 17 24Z"/>');
 quick.insertAdjacentHTML('afterbegin',svg('<path fill="currentColor" d="M3 14H18L26 1H40L29 12H46L19 32L25 19H3ZM7 7H17L14 11H7Z"/>'));
 // Project the street and the real button once, in title-local CSS pixels.
 // Use layout coordinates for the artwork so arrive67 zoom does not skew them.
 function launch(){
  if(doc.hidden||doc.body.classList.contains('ui57-still')||
     globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches||
     !title.animate||!title.offsetWidth||island.open||doc.querySelector('dialog[open]'))return;
  const sw=scene.offsetWidth,sh=scene.offsetHeight,W=title.clientWidth,H=title.clientHeight;
  const r=title.getBoundingClientRect(),b=badge.getBoundingClientRect();
  if(!sw||!sh||!b.width||!b.height)return;
  const x=f=>Math.max(.11*W,Math.min(.90*W,scene.offsetLeft+f*sw));
  const y=f=>Math.max(.15*H,Math.min(.86*H,scene.offsetTop+f*sh));
  const endX=b.left-r.left+b.width/2,endY=b.top-r.top+b.height/2;
  const size=Math.max(44,Math.min(84,H*.1,W*.126));
  const paper=doc.createElement('div');
  paper.className='flight74';paper.setAttribute('aria-hidden','true');
  paper.style.width=size+'px';
  paper.innerHTML=svg('<g class="wing74"><path d="M2 16 43 1 31 16 46 25 18 19Z" fill="#e89049"/>'+
    '<path d="M14 13 30 7" stroke="#884b2c" stroke-dasharray="1.5 1.5"/></g>'+
    '<path fill="#ab4229" d="M2 16 30 16 17 24Z"/>'+
    '<g class="fold74"><path d="M2 16 41 6 28 17 47 29 12 20Z" fill="#fff6c4"/>'+
    '<path d="M14 16 24 14M31 10 26 16 34 21" stroke="#cf562f" stroke-width="1.8" fill="none"/></g>');
  // [x,y,scale,angle,bank]. Turn up under the lamp, then tuck the wings to land.
  const route=[
   [x(.574),y(.667),.09,121,-1],[x(.60),y(.541),.26,136,-1],
   [x(.64),y(.48),.44,127,-1],[x(.685),y(.31),.65,88,-.38],
   [x(.625),y(.255),.78,-2,1],[x(.530),y(.375),1,-33,1],
   [endX+(x(.53)-endX)*.57,endY-(H*.055),.8,-12,1],
   [endX+b.width*.7,endY-b.height*.42,.54,-22,1],
   [endX-b.width*.56,endY+b.height*.22,.45,-102,-.27],[endX,endY,b.width/size,-180,-1]
  ];
  // Sample the curve once; the compositor owns the flight from here.
  const frames=[];
  for(let i=0;i<route.length-1;i++){
   const A=route[Math.max(0,i-1)],B=route[i],C=route[i+1],D=route[Math.min(route.length-1,i+2)];
   for(let k=0;k<8;k++){
    const t=k/8,q=t*t;
    const [u,v,s,a,roll]=B.map((z,j)=>z+.5*((C[j]-A[j])*t+
     (2*A[j]-5*z+4*C[j]-D[j])*q+(3*z-A[j]-3*C[j]+D[j])*q*t));
    frames.push({transform:'translate('+u+'px,'+v+'px) translate(-50%,-50%) rotate('+a+'deg) scale('+s+','+s*roll+')',opacity:i?1:t});
   }
  }
  frames.push({transform:'translate('+endX+'px,'+endY+'px) translate(-50%,-50%) rotate(-180deg) scale('+b.width/size+','+(-b.width/size)+')',opacity:1});
  title.append(paper);
  const fly=paper.animate(frames,{duration:3790,delay:650,easing:'cubic-bezier(.32,.08,.64,.96)',fill:'both'});
  title.classList.add('flying74');
  const watch=new MutationObserver(()=>{
   if(doc.body.classList.contains('ui57-still')||title.classList.contains('hidden')||
    by('overlay').classList.contains('hidden')||doc.querySelector('dialog[open]'))stop();
  });
  for(const el of [title,by('overlay'),doc.body])watch.observe(el,{attributes:true,attributeFilter:['class']});
  for(const dlg of doc.querySelectorAll('dialog'))watch.observe(dlg,{attributes:true,attributeFilter:['open']});
  function stop(){
   watch.disconnect();fly.onfinish=null;fly.cancel();paper.remove();
   title.classList.remove('flying74');
   window.removeEventListener('resize',stop);doc.removeEventListener('visibilitychange',stop);
  }
  window.addEventListener('resize',stop);doc.addEventListener('visibilitychange',stop);
  fly.onfinish=stop;
 }
 // Share the existing shop/visor lighting cue. Never wait on a second download.
 if(title.classList.contains('wake72'))launch();
 else if(!doc.body.classList.contains('ui57-still')){
  const wait=new MutationObserver(()=>{
   if(title.classList.contains('hidden')||title.classList.contains('wake72'))wait.disconnect();
   if(title.classList.contains('wake72'))launch();
  });
  wait.observe(title,{attributes:true,attributeFilter:['class']});
 }
})();
