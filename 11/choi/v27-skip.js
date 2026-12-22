// One first-day shortcut. Use the same coordinator, team, combat and receipts as a normal hunt.
(()=>{
 'use strict';
 const G=globalThis,D=document,life=G.Q72Life,story=G.Q14Story,campaign=G.Q25Campaign,team=G.Q75;
 const cover=D.getElementById('titleScreen');
 if(G.Q27Skip||!cover||!life||!story||!campaign||!team?.launchReady)return;
 const first=()=>{
  const day=life.read(),clock=G.Q25Clock.read();
  return day.week===1&&day.slot===0&&!day.run&&!day.dig85&&!clock.finished&&!clock.last&&!clock.turn;
 };
 const button=D.createElement('button');
 button.id='skip27';button.type='button';
 button.title='Bỏ qua phim và tập đánh. Nhận một kèo hạng F, tính một buổi.';
 button.setAttribute('aria-label',button.title);
 button.innerHTML='<span>Bỏ qua<i> mở đầu</i></span><small><i>Vào </i>trận F · 1 buổi</small>';
 let launch=null;
 const regular=c=>c.rank==='F'&&!c.risk68&&!c.boss&&!c.practice&&!c.arena999&&!q4StoryRoute(c);
 function arrive(){
  button.remove();
  if(launch||mode!=='menu'||story.active||story.previewing||ldAccepted||!first())return false;
  G.QCompass991?.skip();
  // Never fake a tutorial win, unlock, receipt or a story checkpoint.
  const lead=team.unlocked(team.main)?team.main:0;
  if(!life.contract(lead))return false;
  let picks=ldOffers.filter(regular);
  if(!picks.length){ldBoard(true,'F');picks=ldOffers.filter(regular)}
  const c=picks.find(m=>m.mod==='thuong')||picks[0];
  if(!c)return mode==='board'; // Non-standard mission pack: retain the player's choice.
  launch=c;
  try{
   ldBrief(c);
   team.launchReady(c);
  }finally{launch=null}
  return mode!=='menu';
 }
 G.Q27Skip=Object.freeze({arrive,direct:c=>!!c&&launch===c});
 button.onclick=()=>{
  if(mode!=='menu'||story.active||story.previewing||D.querySelector('dialog[open]')||campaign.started()||!first())return;
  story.skipIntro(true);
  campaign.start();
  if(!arrive())life.open();
 };
 if(!campaign.started()&&first()){
  cover.append(button);
  // The story's own controls replace this shortcut once its first line is open.
  D.getElementById('start')?.addEventListener('click',()=>button.remove(),{once:true});
 }
 const style=D.createElement('style');
 style.textContent=`
 #titleScreen.ticket74 #skip27{
  --row27:max(3vw,calc(env(safe-area-inset-right) + 8px));
  position:absolute!important;inset:var(--cover-y) calc(var(--row27) + 157px) auto auto!important;
  box-sizing:border-box;width:clamp(134px,13vw,208px);min-width:0;min-height:47px;height:auto;
  z-index:8;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1px;
  padding:.35em .7em .4em;margin:0;isolation:isolate;transform:none;touch-action:manipulation;cursor:pointer;
  font:500 clamp(16px,1.43vw,24px)/1.15 BangDo444,sans-serif!important;letter-spacing:0;
  background:var(--q12-iron)!important;color:var(--q12-paper)!important;text-shadow:none!important;
  border:0;border-bottom:1px solid var(--q12-seam);border-radius:0;box-shadow:none;clip-path:var(--q12-edge)
 }
 #titleScreen.ticket74 #skip27 span{font:inherit;color:inherit}
 #titleScreen.ticket74 #skip27 i{font:inherit;color:inherit}
 #titleScreen.ticket74 #skip27 small{font:400 .86em/1.14 BangDo444,sans-serif;color:#edba7d}
 #titleScreen.ticket74 #skip27 .keyHint59{position:absolute!important;inset:7px 5px auto auto!important;transform:none!important}
 #titleScreen.ticket74 #skip27:is(:hover,:active,:focus-visible){box-shadow:inset 0 0 0 3px #ffda98!important}
 @media (max-width:659px){
  #titleScreen.ticket74:has(#skip27) .t57tools #share98{width:44px!important;padding:0!important}
  #titleScreen.ticket74:has(#skip27) .t57tools #share98 span{display:none!important}
  #titleScreen.ticket74 #skip27{right:calc(var(--row27) + 54px)!important}
  #titleScreen.ticket74 #skip27 .keyHint59{display:none!important}
 }
 @media (max-width:377px){
  #titleScreen.ticket74 #skip27{width:clamp(90px,calc(100vw - 228px),110px);padding-inline:.22em;align-items:center}
  #titleScreen.ticket74 #skip27 i{display:none}
  #titleScreen.ticket74 #skip27 small{font-size:.81em;white-space:nowrap}
  #titleScreen.ticket74 #skip27 small::first-letter{text-transform:uppercase}
 }
 @media (forced-colors:active){#titleScreen.ticket74 #skip27{clip-path:none;border:1px solid ButtonText}}
 @media (min-aspect-ratio:9/10){html[data-scene14=train] #train14 .speaker14{max-width:calc(100vw - 2 * var(--side) - 10em)}}
 `;
 D.head.append(style);
})();
