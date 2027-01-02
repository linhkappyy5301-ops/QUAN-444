// One prologue per deployment. Delay the whole contract transaction, including
// wounds, timers and room hooks. Practice, walking the district and later rooms
// never call ldDeploy.
(()=>{
 'use strict';
 const G=globalThis,D=document,app=D.getElementById('app');
 if(!app||typeof ldDeploy!=='function'||!G.addEventListener||!D.addEventListener)return;
 const deploy=ldDeploy,held=new Set();
 let current=null,firstBrief=null;
 const firstKey='qt444-hunt-first-brief-v1';
 // No shift is spent before this acknowledgment. Returning profiles and
 // practice rooms never see it; first-time quick hunters cannot accidentally
 // bypass the essential controls by skipping the story film.
 function needsFirst(){
  if(!ldContract?.quick60||ldContract.practice||ldContract.arena999||ldContract.do99||LD.completed>0)return false;
  try{return G.Q98Save.local.getItem(firstKey)!=='seen'}catch{return true}
 }
 function showFirst(launch){
  if(firstBrief)return;
  const c=ldContract,hero=chosen,phase=mode;
  if(G.Q27Skip?.direct(c))introductions.add((G.Q72Life?.read?.().week||1)+'/'+hero);
  const d=D.createElement('dialog');firstBrief=d;d.id='firstHunt1458';d.setAttribute('aria-labelledby','fh1458Title');
  const touch=G.matchMedia('(pointer:coarse), (max-width:740px)').matches;
  const steps=touch?[['01','Di chuyển','Kéo cần / Tự đi'],['02','Tấn công','Giữ Đánh'],['03','Né nguy hiểm','Chạm » khi có vệt đỏ']]:[['01','Di chuyển','WASD / N tự đi'],['02','Tấn công','Giữ J'],['03','Né nguy hiểm','K khi có vệt đỏ']];
  d.innerHTML=`<style>
    #firstHunt1458{box-sizing:border-box;max-width:none;width:min(92vw,510px);max-height:92dvh;overflow:auto;margin:auto;padding:clamp(12px,3vw,22px);border:2px solid #a66b3b;color:#fff0d6;background:linear-gradient(#161b15e8,#1e130fef),url('assets/hem/grit.webp') center/210px;font:400 clamp(17px,2.5vw,21px)/1.25 BangDo444,sans-serif;box-shadow:inset 0 0 0 4px #422819,0 8px 30px #000a}
    #firstHunt1458::backdrop{background:#070604c9}#firstHunt1458 *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}#firstHunt1458 header{display:grid;grid-template-columns:minmax(0,1fr) min(19vw,82px);gap:7px;align-items:center;text-align:left;background:linear-gradient(110deg,#0b1711c0,#18291844);padding:6px 8px;margin:0 0 9px;border-block:1px solid #705735}#firstHunt1458 .fh1458portrait{width:100%;aspect-ratio:1;background:#0b1a11 url('v10-private/sau-pixel.png') 33.333% 0/400% 200%;border:1px solid #805e35;box-shadow:inset 0 0 0 2px #171e12}
    #firstHunt1458 small{color:#e4aa72;font:inherit;font-size:.8em}#firstHunt1458 h2{font:400 clamp(25px,5.9vw,38px)/1.24 ButDe444,BangDo444,sans-serif;margin:5px 0;color:#ffe2b0}#firstHunt1458 p{margin:5px 0 10px;color:#f8deb8;font:inherit}
    #firstHunt1458 .fh1458steps{display:grid;gap:5px}#firstHunt1458 article{display:grid;grid-template-columns:2em minmax(0,1fr);gap:.5em;align-items:center;min-height:49px;padding:5px 9px;margin:0;background:linear-gradient(#171a16e6,#2a211be9),url('assets/hem/grit.webp') center/170px;border:1px solid #654a30}#firstHunt1458 article>i{font-style:normal;color:#c9ee8e}#firstHunt1458 article b{display:block;color:#ffeac0;font:400 1em/1.1 ButDe444,BangDo444,sans-serif}#firstHunt1458 article span{display:block;font:inherit;font-size:.9em;line-height:1.32;color:#d7c19f}
    #firstHunt1458 footer{display:grid;grid-template-columns:auto minmax(0,1fr);gap:9px;margin-top:12px;padding:0;background:none;border:0}#firstHunt1458 button{min-height:44px!important;min-width:44px!important;font:400 1em/1.25 BangDo444,sans-serif;padding:7px 9px;border:1px solid #b7804d;background:#30271b;color:#ffe3b9;box-shadow:inset 0 0 0 2px #17130c;text-align:center}#firstHunt1458 .fh1458Go{background:linear-gradient(115deg,#a63d23eb,#732215e3),url('assets/hem/grit.webp') center/160px;color:#fff1c5}#firstHunt1458 button:focus-visible{outline:2px solid #f9de85;outline-offset:2px}
    @media (max-height:440px) and (min-aspect-ratio:3/2){#firstHunt1458{width:min(88vw,680px);padding:12px}#firstHunt1458 .fh1458steps{grid-template-columns:repeat(3,1fr)}#firstHunt1458 footer{margin-top:7px}#firstHunt1458 header{margin:0}#firstHunt1458 p{margin:4px 0}}
    </style><header><div><small>CHÚ SÁU · KÈO ĐẦU TIÊN</small><h2 id="fh1458Title">Kèo đầu tiên</h2><p>Chú nhắc từng bước. Thắng kèo rồi ra cổng nhận thưởng.</p></div><i class="fh1458portrait" aria-hidden="true"></i></header><section class="fh1458steps">${steps.map(([n,a,b])=>`<article><i>${n}</i><div><b>${a}</b><span>${b}</span></div></article>`).join('')}</section><footer><button type="button" data-back>Trở lại</button><button type="button" class="fh1458Go" autofocus>Vào trận</button></footer>`;
  const close=()=>{firstBrief=null;d.close();d.remove();clearKeys()};
  d.addEventListener('cancel',e=>{e.preventDefault();close()});
  d.querySelector('[data-back]').onclick=close;
  d.querySelector('.fh1458Go').onclick=()=>{
   const valid=ldContract===c&&chosen===hero&&mode===phase&&!ldAccepted;
   close();if(!valid)return;
   try{G.Q98Save.local.setItem(firstKey,'seen')}catch{}
   launch();
  };
  D.body.append(d);clearKeys();d.showModal();
 }


 // Invoked by the existing window capture listener before it handles shortcuts.
 // A held skip/action key must be released before it can control the hero.
 function key(e){
  if(firstBrief){e.stopImmediatePropagation();if(!['Tab','Enter',' ','Escape'].includes(e.key))e.preventDefault();return true}
  const code=e.code||e.key;
  if(!e.repeat)held.delete(code);
  if(!current&&!held.has(code))return false;
  e.preventDefault();e.stopImmediatePropagation();
  held.add(code);
  if(!e.repeat&&current){
   if(['Escape','Enter',' ','Space','Spacebar'].includes(e.key))skip(current);
   else if(e.key.toLowerCase()==='m')toggleMute();
  }
  return true;
 }
 G.addEventListener('keyup',e=>held.delete(e.code||e.key),true);
 G.Q69Entry={key,get active(){return !!current}};
 // Older mobile browsers can still deliver taps to an inert panel.
 if(!('inert' in app)){
  const block=e=>{if(current){e.preventDefault();e.stopImmediatePropagation()}};
  for(const type of ['pointerdown','click'])app.addEventListener?.(type,block,true);
 }

 function valid(r){
  return mode==='entry69'&&ldContract===r.contract&&chosen===r.hero&&!ldAccepted;
 }
 function finish(r){
  if(current!==r)return;
  if(r.raf!=null)G.cancelAnimationFrame(r.raf);
  const f=r.film;
  try{f?.stop?.()}catch(error){console.warn('Q69Film.stop',error)}
  if(f?.root?.isConnected)f.root.remove();
  const launch=valid(r);
  current=null;
  app.inert=r.inert;
  if(mode==='entry69')mode=r.before;
  clearKeys();
  if(launch){
   // Reset the game frame clock as well as the simulation clock. Skipping after
   // a background tab or a slow canvas should not spend a frame of protection.
   last=0;
   return r.launch();
  }
 }
 function skip(r){
  if(r===current&&!D.hidden)finish(r);
 }
 function tick(r,now){
  if(current!==r||r.paused||D.hidden)return;
  r.raf=null;
  if(!valid(r))return finish(r);
  if(r.stamp!==null)r.time+=Math.max(0,now-r.stamp)/1000;
  r.stamp=now;
  if(r.time>=r.film.duration)return finish(r);
  try{r.film.frame(r.time)}
  catch(error){console.warn('Q69Film.frame',error);return finish(r)}
  if(current===r)r.raf=G.requestAnimationFrame(r.step);
 }
 function pauseFrame(){
  const r=current;
  if(!r)return;
  r.paused=true;r.stamp=null;
  if(r.raf!=null)G.cancelAnimationFrame(r.raf);
  r.raf=null;
 }
 function resumeFrame(){
  if(current?.paused&&!D.hidden){
   current.paused=false;
   current.raf=G.requestAnimationFrame(current.step);
  }
 }
 D.addEventListener('visibilitychange',()=>D.hidden?pauseFrame():resumeFrame());
 // Switching windows on a desktop can leave the tab visible. Do not deploy
 // while the normal blur-to-pause handler is waiting for play mode.
 G.addEventListener('blur',pauseFrame);
 G.addEventListener('focus',resumeFrame);
 // Some mobile webviews resume touch before dispatching window.focus.
 D.addEventListener('pointerdown',resumeFrame,true);
 G.addEventListener('pagehide',pauseFrame);
 G.addEventListener('pageshow',resumeFrame);

 const introductions=new Set();
 ldDeploy=function(...args){
  if(current||firstBrief||G.Q59Tap?.active||G.Q444StreetHub?.active)return;
  if(needsFirst()){showFirst(()=>startEntry.apply(this,args));return;}
  return startEntry.apply(this,args);
 };
 function startEntry(...args){
  if(!ldContract||ldAccepted||!D.defaultView||!G.Q69Film?.start||!G.requestAnimationFrame)
   return deploy.apply(this,args);
  // Duy: ordinary hunts go from the briefing straight into play.
  // Keep the genuine campaign/preview sequences in Q14Story and Q25Lines,
  // and the one-time firstHunt1458 controls above.
  if(ldContract.quick60)return deploy.apply(this,args);
  const arrival=(G.Q72Life?.read?.().week||1)+'/'+chosen;
  if(G.Q27Skip?.direct(ldContract))introductions.add(arrival);
  if(introductions.has(arrival))return deploy.apply(this,args);
  const r=current={hero:chosen,contract:ldContract,before:mode,inert:app.inert,
   launch:()=>deploy.apply(this,args),time:0,stamp:null,raf:null,paused:false};
  mode='entry69';
  clearKeys();ldStopVoice();app.inert=true;
  try{
   // Keep mobile audio unlock inside the original click/key gesture.
   audioStart();
   const reduced=!!(G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
   const f=r.film=G.Q69Film.start({hero:r.hero,contract:r.contract,reduced});
   if(f?.root&&f.skip&&typeof f.frame==='function'&&Number.isFinite(f.duration)&&f.duration>0){
    introductions.add(arrival);
    f.skip.onclick=e=>{e?.stopPropagation();skip(r)};
    f.skip.focus({preventScroll:true});
    r.step=now=>tick(r,now);
    if(D.hidden)pauseFrame();
    else tick(r,G.performance.now());
    return;
   }
  }catch(error){console.warn('Q69Film.start',error)}
  return finish(r);
 }
})();
