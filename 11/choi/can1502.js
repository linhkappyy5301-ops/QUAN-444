// Cần di chuyển cho những cảnh ngoài trận. Trục riêng cho từng cảnh,
// dùng cùng bán kính, vùng chạm, ngưỡng chạy và cách rê tâm như u4stick.
(()=>{
 'use strict';
 const css=`
 .zone1502{position:absolute;inset:0;z-index:4;pointer-events:none;touch-action:none;overflow:hidden;contain:layout paint}
 .zone1502 .stick1502{pointer-events:auto;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;
  position:absolute;display:block;width:calc(2.6 * var(--r1502));height:calc(2.6 * var(--r1502));border-radius:50%;opacity:.72;
  --gold1502:#e3b970;box-shadow:0 1px 10px #0009,inset 0 0 0 1px #dda96b88}
 .zone1502 .stick1502[hidden]{display:none!important}
 .zone1502 .stick1502[data-active="1"]{opacity:.96;pointer-events:none}
 .zone1502 .stick1502.sprint{--gold1502:#b1ffc4;box-shadow:0 0 13px #98db7799,inset 0 0 0 2px #c9eb7e}
 .zone1502 .ring1502,.zone1502 .knob1502,.zone1502 .ring1502::before,.zone1502 .ring1502::after,.zone1502 .knob1502::before{position:absolute;display:block;border-radius:50%;inset:0;pointer-events:none;content:''}
 .zone1502 .ring1502{background:radial-gradient(closest-side,#151e18d9 0 45%,#917344b4 46% 48%,#17241bae 49% 75%,#171d14a8 76% 80%,#b68b55cb 81% 84%,#1e2319d6 85% 91%,#b78e59c2 92% 94%,transparent 95%)}
 .zone1502 .ring1502::before{inset:3%;background:repeating-conic-gradient(from -1deg,var(--gold1502) 0 1.7deg,transparent 1.7deg 7.5deg);
  -webkit-mask:radial-gradient(closest-side,transparent 82%,#000 83% 88%,transparent 90%);mask:radial-gradient(closest-side,transparent 82%,#000 83% 88%,transparent 90%)}
 .zone1502 .ring1502::after{inset:1%;background:#ffedb7;clip-path:polygon(50% 0,57% 14%,50% 10%,43% 14%,50% 0,100% 50%,86% 57%,90% 50%,86% 43%,100% 50%,50% 100%,43% 86%,50% 90%,57% 86%,50% 100%,0 50%,14% 43%,10% 50%,14% 57%,0 50%,50% 0,0 50%,50% 100%,100% 50%)}
 .zone1502 .knob1502{inset:29%;background:radial-gradient(circle at 48% 32%,#4f613b,#1f3020 59%,#08120b);box-shadow:inset 0 0 0 2px #080c0fa8,inset 0 0 0 3px #fff3c669,0 3px 5px #020715bd}
 .zone1502 .knob1502::before{inset:19%;background:radial-gradient(circle,#101319 14%,var(--gold1502) 16% 24%,transparent 27%),conic-gradient(#fff6db 45deg,#bf7c37 45deg 90deg,#fff6db 90deg 135deg,#bf7c37 135deg 180deg,#fff6db 180deg 225deg,#bf7c37 225deg 270deg,#fff6db 270deg 315deg,#bf7c37 315deg);clip-path:polygon(50% 0,60% 32%,83% 17%,68% 40%,100% 50%,68% 60%,83% 83%,60% 68%,50% 100%,40% 68%,17% 83%,32% 60%,0 50%,32% 40%,17% 17%,40% 32%)}
 `;
 function mount(root,{onMove,onStart,enabled=()=>true,zone,bottom='16px',left='15px',tilt=1}){
  const doc=root.ownerDocument,win=doc.defaultView,layer=doc.createElement('div'),style=doc.createElement('style');
  style.textContent=css;layer.className='zone1502';layer.setAttribute('aria-hidden','true');
  layer.innerHTML='<div class="stick1502" data-active="0"><div class="ring1502"></div><div class="knob1502"></div></div>';
  root.append(style,layer);
  const stick=layer.firstElementChild,knob=stick.lastElementChild,life=new AbortController();
  let owner=null,ox=0,oy=0,r=46,rect=null,stopped=false;
  function home(){
   r=typeof u4StickR==='function'?u4StickR():Math.round(Math.max(36,Math.min(54,Math.min(win.innerHeight,win.innerWidth)*.118)));
   stick.style.setProperty('--r1502',r+'px');
   Object.assign(stick.style,{left:'max('+left+', env(safe-area-inset-left, 0px))',bottom:'max('+bottom+', env(safe-area-inset-bottom, 0px))',top:'auto',transform:'none'});
   knob.style.transform='none';stick.dataset.active='0';stick.classList.remove('sprint');
  }
  function reset(){
   if(stopped)return;
   const was=owner;owner=null;
   if(was!==null&&stick.hasPointerCapture(was))stick.releasePointerCapture(was);
   home();stick.hidden=!enabled();
   if(was!==null)onMove(0,0);
  }
  function refresh(){if(stopped)return;const hide=!enabled();if(stick.hidden!==hide)stick.hidden=hide;if(hide&&owner!==null)reset()}
  function move(e){
   if(owner!==e.pointerId)return;
   e.preventDefault();e.stopPropagation();
   if(!enabled()||e.pointerType==='mouse'&&!e.buttons){reset();return}
   let x=e.clientX-ox,y=e.clientY-oy,d=Math.hypot(x,y);
   if(d>r){x*=r/d;y*=r/d;d=r;ox=e.clientX-x;oy=e.clientY-y}
   stick.style.left=ox-rect.left+'px';stick.style.top=oy-rect.top+'px';
   knob.style.transform='translate('+x+'px,'+y+'px)';
   const m=d<Math.max(4,r*.10)?0:d/r,sy=y/tilt,k=m/(Math.hypot(x,sy)||1);
   stick.classList.toggle('sprint',m>.93);onMove(x*k,sy*k);
  }
  function down(e){
   if(e.button>0||!enabled()||owner!==null)return;
   const direct=stick.contains(e.target);
   if(!direct&&e.target.closest?.('a,button:not(.stationB),select,input,textarea,[role=button],[contenteditable=true]'))return;
   rect=layer.getBoundingClientRect();if(!rect.width||!rect.height)return;
   const x=e.clientX-rect.left,y=e.clientY-rect.top;
   if(!direct&&!(zone?zone(e,rect):rect.width<=rect.height?x<rect.width*.56&&y>rect.height*.5:x<rect.width*.45&&y>rect.height*.28))return;
   e.preventDefault();e.stopPropagation();
   const base=stick.getBoundingClientRect();
   ox=direct?base.left+base.width/2:e.clientX;oy=direct?base.top+base.height/2:e.clientY;
   onStart?.();owner=e.pointerId;stick.hidden=false;stick.dataset.active='1';
   stick.style.bottom='auto';stick.style.transform='translate(-50%,-50%)';
   try{stick.setPointerCapture(owner)}catch{}
   move(e);
  }
  function up(e){if(e.pointerId===owner){e.stopPropagation();reset()}}
  const listen=(node,key,fn)=>node.addEventListener(key,fn,{signal:life.signal,capture:true,passive:false});
  listen(root,'pointerdown',down);listen(win,'pointermove',move);
  for(const key of ['pointerup','pointercancel'])listen(win,key,up);
  listen(stick,'lostpointercapture',up);
  listen(win,'blur',reset);listen(win,'resize',reset);listen(doc,'visibilitychange',reset);
  home();refresh();
  return {reset,refresh,stop(){reset();stopped=true;life.abort();layer.remove();style.remove()}};
 }
 globalThis.QStick1502=Object.freeze({mount});
})();
