// Mắt Xanh đo bốn tuần trong truyện. Phiếu công vẫn dùng tuần thật trên đảo.
// A receipt is a paid island shift. Rewinding never touches that ledger.
(()=>{
 'use strict';
 const G=globalThis,D=G.document,KEY='qt444-q25-clock-v1',LIMIT=56;
 if(G.Q25Clock)return;
 const initial=()=>({turn:0,prior:0,rewinds:0,finished:false,reason:'',last:0,reset:-1});
 const bounded=(n,cap)=>Number.isSafeInteger(n)&&n>=0?Math.min(cap,n):0;
 let state=initial(),volatile=false;
 function sync(){
  if(volatile)return;
  try{
   const raw=G.Q98Save.local.getItem(KEY);
   if(!raw){state=initial();return}
   const x=JSON.parse(raw);
   if(!x||x.v!==1){state=initial();return}
   state={turn:bounded(x.turn,LIMIT),prior:bounded(x.prior,LIMIT),rewinds:bounded(x.rewinds,Number.MAX_SAFE_INTEGER),
    finished:x.finished===true,reason:typeof x.reason==='string'?x.reason.slice(0,64):'',
    last:bounded(x.last,Number.MAX_SAFE_INTEGER),reset:Number.isSafeInteger(x.reset)?x.reset:-1};
  }catch(e){if(e instanceof SyntaxError)state=initial();else volatile=true}
 }
 function snapshot(){
  const t=Math.min(55,state.turn),day=1+Math.floor(t/2);
  return {...state,day,weekday:1+(day-1)%7,week:1+Math.floor(t/14),shift:t%2?'Tối':'Sáng',
   left:LIMIT-state.turn,due:!state.finished&&state.turn===LIMIT};
 }
 function read(){sync();return snapshot()}
 function write(){
  if(!volatile)try{G.Q98Save.local.setItem(KEY,JSON.stringify({...state,v:1}))}catch{volatile=true}
  paint();
 }
 function move(delta,why){
  state.prior=state.turn;
  state.turn=Math.max(0,Math.min(LIMIT,state.prior+delta));
  if(delta<0)state.rewinds++;
  state.reason=why;
 }
 function step(won,meta={}){
  if(meta.arena999||meta.practice||meta.gate22||meta.preview||meta.result==='left'||meta.extra)return false;
  sync();
  // The same contract may settle several times across UI wrappers or reloads.
  const id=meta.id?.toString().match(/^(\d+)\/(\d+)$/);
  const week=meta.week??Number(id?.[1]),slot=meta.slot??Number(id?.[2]);
  const receipt=(week-1)*14+slot;
  if(!Number.isSafeInteger(week)||week<1||!Number.isInteger(slot)||slot<1||slot>14||
     !Number.isSafeInteger(receipt)||receipt<=state.last)return false;
  state.last=receipt;
  // Empty-handed digs still cost a shift. Only a lost hunt turns back one day.
  const loss=!won&&meta.kind!=='job'&&meta.result!=='dry';
  if(!state.finished&&state.turn<LIMIT)move(loss?-2:1,loss?'loss':meta.result||'win');
  else state.prior=state.turn;
  write();
  const {turn,prior}=state;
  G.Q25Campaign?.step?.({won,meta,turn,prior});
  return true;
 }
 function rewind(reason='showdown'){
  sync();
  if(state.finished||state.reset===state.last||!state.turn)return false;
  state.reset=state.last;
  move(-4,String(reason).slice(0,64));write();return true;
 }
 function finish(){
  sync();if(state.finished)return false;
  state.finished=true;state.reason='finished';write();return true;
 }
 function button(){
  return '<button type="button" id="clock25" data-life="clock25" aria-haspopup="dialog"><span>Cốt truyện</span><b></b></button>';
 }
 function paint(){
  const b=D?.getElementById('clock25');
  if(!b)return;
  const {day,left,week,shift,finished,due}=snapshot();
  const full=finished?'Hồ sơ truyện · Đã qua bốn tuần':due?'Đến cổng Mắt Xanh':
   'Lịch truyện riêng · Tuần '+week+'/4 · '+shift+' ngày '+day+'/28 · Còn '+left+' lượt · Thua kèo tua 1 ngày, không hoàn lượt Đảo';
  b.title=full;b.setAttribute('aria-label',full);
  b.dataset.due=String(!finished&&left<=4);
  const next=G.Q25Campaign?.plan?.();b.dataset.san=String(!!next&&!next.left&&!!next.go&&next.go!=='prizes');
  b.querySelector('b').textContent=finished?'Tự do':due?'Ra cổng':String(day).padStart(2,'0')+'/28';
 }
 // Run after the native first-week/new-week boat, the guided tour and any
 // existing modal. When another view replaces this one its request expires.
 let cleanup=null;
 function visit(dlg,receipt){
  cleanup?.();
  const root=dlg.querySelector('[data-screen="home"],[data-screen="wrap86"]');
  if(!root)return;
  if(receipt)step(receipt.result==='win',receipt);
  sync();paint();
  let frame=0;
  const observer=new MutationObserver(schedule);
  function schedule(){if(!frame)frame=requestAnimationFrame(check)}
  function stop(){observer.disconnect();cancelAnimationFrame(frame);cleanup=null}
  function check(){
   frame=0;
   if(!root.isConnected||!dlg.open)return stop();
   const busy=root.classList.contains('landing93')||root.querySelector('.week93,#tour788')||
    D.querySelector('dialog[open]:not(#life72),#tour788')||G.Q14Story?.active;
   if(busy)return;
   stop();
   G.Q25Campaign?.island?.();
  }
  cleanup=stop;
  observer.observe(root,{attributes:true,attributeFilter:['class'],childList:true});
  observer.observe(dlg,{attributes:true,attributeFilter:['open'],childList:true});
  observer.observe(D.body,{childList:true,attributes:true,attributeFilter:['open'],subtree:true});
  schedule();
 }
 G.Q25Clock=Object.freeze({read,step,rewind,finish,visit,button});
 if(!D)return;
 const css=D.createElement('style');
 css.textContent=`
 #life72 .home86 .skyline72:has(#clock25) .date72{margin-right:0}
 #life72 .home86 .skyline72 #clock25{
  flex:none;display:grid;place-items:center;position:relative;margin-right:auto;gap:0;
  width:clamp(58px,7.5vw,96px);padding:1px 4px;min-width:0;
  min-height:35px;height:clamp(36px,5.6dvh,48px);white-space:nowrap;
  color:var(--q12-paper);border:1px solid var(--q12-seam);border-radius:0;
  background:var(--q12-iron);box-shadow:none;text-shadow:none;line-height:1.05
 }
 #life72 #clock25>span:first-child{font-size:clamp(11px,min(1.25vw,2dvh),15px);font-weight:600;letter-spacing:.04em;text-transform:uppercase}
 #life72 #clock25>b{font-size:clamp(14px,min(1.6vw,2.65dvh),19px);color:#cce88a}
 #life72 #clock25[data-due=true]{background:var(--q12-paint)}
 #life72 #clock25[data-due=true]>b{color:white}
 #life72 #clock25:is(:hover,:focus-visible){border-color:white;outline:2px solid var(--q12-paper);outline-offset:1px}
 #life72 #clock25 .keyHint59{inset:0 auto auto 100%!important}
 @media(max-width:950px){
  #life72 .skyline72:has(#clock25) .week72,#life72 #clock25 .keyHint59{display:none!important}
  #life72 .home86 .skyline72 #clock25{margin-left:auto}
 }
 @media(max-width:365px){
  #life72 .home86 .skyline72:has(#clock25){gap:3px!important}
  #life72 .home86 .skyline72 #clock25{width:51px;padding:1px}
  #life72 .home86 .skyline72:has(#clock25) .shift72{font-size:12px!important}
 }
 `;
 D.head.append(css);
})();
