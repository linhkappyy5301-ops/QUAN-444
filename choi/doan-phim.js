// QUẬN 444 • Cắt trực tiếp từ Xác Thiên Thần và trailer Quá Tải Tại TXN ĐXN.
// Six columns of silent, pre-cut frames per reel. Advance by wall time so a
// dropped frame never stalls the fight or delays the last visual beat.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.Q444Cut||typeof Q4==='undefined')return;
 // frames, height, priority, repeat lockout (s), accent, caption
 const reels={
  horde:    [30,208,1, 50,'#ff7548','BẦY QUÁI ẬP TỚI'],
  danger:   [24,208,2, 75,'#ff4b50','RÁNG THỞ!'],
  boss:     [36,216,3, 24,'#ff6556','NÓ DẬY RỒI.'],
  transform:[30,208,4, 42,'#8afcbb','QUÁ TẢI!'],
  meteor:   [48,270,5, 22,'#9fecff','ĐỪNG BUÔNG TAY.'],
  victory:  [36,226,6, 20,'#fed180','CÒN SỐNG.']
 };
 const reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduce?.matches||G.Q4J?.state?.reduce;
 const clear=()=>mode==='play'&&ldAccepted&&!ldRewarded&&!D.hidden&&!quiet()&&party[active]?.hp>0&&
   !G.Q69Entry?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q444StreetHub?.active&&
   !D.querySelector('dialog[open]')&&!(typeof U4!=='undefined'&&U4.expanded);
 const src=k=>'assets/phim811/'+k+'.webp';
 const box=D.createElement('div'),film=D.createElement('canvas'),tag=D.createElement('b');
 box.id='q444Film';box.setAttribute('aria-hidden','true');
 box.append(film,tag);
 const pencil=film.getContext('2d',{alpha:false}),locks=new Map();
 let running=null,gate=0,job=0;
 function close(){
  if(!running)return;
  cancelAnimationFrame(job);running=null;
  box.remove();delete box.dataset.cut;
 }
 D.addEventListener('visibilitychange',()=>{if(D.hidden)close()});
 function valid(shot){
  return shot===running&&shot.room===Q4.spec&&shot.party===party&&clear()&&
   (shot.key!=='meteor'||G.Q64Meteor?.active)&&(shot.key!=='horde'||!Q4.clear);
 }
 function draw(shot,now){
  if(shot!==running)return;
  const [length,h]=reels[shot.key];
  const frame=Math.max(0,Math.floor((now-shot.start)/50));
  if(!valid(shot)||frame>=length){close();return}
  if(frame!==shot.frame){
   shot.frame=frame;
   pencil.drawImage(shot.im,frame%6*576,Math.floor(frame/6)*h,576,h,0,0,576,h);
  }
  job=requestAnimationFrame(t=>draw(shot,t));
 }
 function reveal(shot){
  if(shot!==running)return;
  const now=performance.now(),k=shot.key;
  const [length,h,,lock,tone,caption]=reels[k];
  if(!valid(shot)||now-shot.request>1250||shot.im.naturalWidth!==3456||shot.im.naturalHeight!==length/6*h){
   close();return;
  }
  locks.set(k,now+lock*1000);gate=now+7800;
  film.width=576;film.height=h;
  tag.textContent=caption;box.dataset.cut=k;
  box.classList.toggle('guardian',!!boss||k==='victory');
  box.style.setProperty('--ink',tone);
  box.style.setProperty('--duration',(length*50)+'ms');
  box.style.setProperty('--ratio','576 / '+h);
  (D.fullscreenElement||D.body).append(box);
  shot.start=now;
  // Let the original meteor chime, growl and combat impacts speak.
  if(k==='horde'&&typeof sound==='function')sound(135,.32,'triangle',.036);
  draw(shot,now);
 }
 function show(k){
  if(!Object.prototype.hasOwnProperty.call(reels,k)||!pencil||!clear())return false;
  const now=performance.now(),rank=reels[k][2];
  if(locks.get(k)>now||rank<3&&now<gate)return false;
  if(running&&rank<=reels[running.key][2])return false;
  close();
  const im=new Image(),shot=running={key:k,im,request:now,frame:-1,room:Q4.spec,party};
  im.decoding='async';im.src=src(k);
  im.decode().then(()=>reveal(shot)).catch(()=>{if(running===shot)close()});
  return true;
 }
 G.Q444Cut=show;
 // Warm only compressed assets, after a player has interacted. Never keep
 // six decoded reels in memory or request films on a data-saving connection.
 function warm(){
  D.removeEventListener('keydown',warm);D.removeEventListener('pointerdown',warm);
  if(quiet()||G.navigator?.connection?.saveData||/2g/.test(G.navigator?.connection?.effectiveType||''))return;
  const queue=['horde','transform','meteor','danger','boss','victory'];
  async function one(){
   if(quiet()||D.hidden||!queue.length)return;
   try{const res=await fetch(src(queue.shift()),{priority:'low',cache:'force-cache'});await res.blob()}catch{}
   if(queue.length)setTimeout(one,650);
  }
  setTimeout(one,1200);
 }
 D.addEventListener('pointerdown',warm,{passive:true});
 D.addEventListener('keydown',warm);
})();
