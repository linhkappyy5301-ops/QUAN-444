// 11.1 · Vào cảnh và ăn mừng.
// A short close-up when a boss or a falling star arrives, and a proper welcome
// for every new teammate or outfit. Any key or tap ends the shot.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 const calm=()=>!!(G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')||matchMedia('(prefers-reduced-motion:reduce)').matches);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 // ---------- Close-up ----------
 let shot=null;const met=new WeakSet();
 const card=D.createElement('div');card.id='canh30';card.hidden=true;card.setAttribute('role','status');
 (D.getElementById('viewport')||D.body).append(card);
 const busy=()=>G.Q14Story?.active||G.Q14Train?.active||G.Q59Tap?.active||G.Q80Training?.active||G.Q444StreetHub?.active||U4.expanded||
  D.querySelector('dialog[open]')||Q4.spec?.practice||Q4.spec?.gate22||ldContract?.arena999||lost72;
 const tips={mom:'Lùi khi miệng nó sáng. Phản đòn lúc nó vừa phun xong.'};
 function facts(e,star){
  if(star)return {name:'Sao băng xé trời',tag:'Hạ trong 30 giây để lấy +'+(G.QTien999?.money(G.Q64Meteor.state.reward)||'thưởng')+'. Né vòng đỏ!',ink:'#ffe49a',h:46};
  const i=e.intro99,s=e.song!=null?G.Q4B?.SONGS?.[e.song]:null,dem=e.dem!=null;
  return {name:i?.name||s?.bn||(dem?e.name:'')||e.name||'Mồm Cống',tag:i?.tag||s?.epi||tips.mom,ink:i?.glow||i?.ink||s?.col||'#ff8a5c',h:(i?.h||s?.hgt||130)*.52};
 }
 function open(e,star=false){
  met.add(e);
  const f=facts(e,star);
  shot={e,star,t:0,h:f.h,len:calm()?1.7:star?3.2:2.5,z:calm()?1:star?1.7:2.05,room:Q4.R};
  card.innerHTML='<i></i><i></i><div style="--ink30:'+f.ink+'"><small>'+(star?'Sự kiện hiếm':'Trùm · Hạng '+esc(ldContract?.rank||'?'))+'</small><b>'+esc(f.name)+'</b><p>'+esc(f.tag)+'</p></div><em>'+(U4.touch?'Chạm để vào trận':'Phím bất kỳ để vào trận')+'</em>';
  card.className=star?'sao30':'';card.hidden=false;D.body.classList.add('lw-cinematic');
  clearKeys();G.Q59Sound?.play(star?'entry':'boss',active,{stage:Q4.idx});
 }
 // 14.7.9: chạm bỏ qua thì trận chạy tiếp ngay, còn máy quay lùi về trong 0,26 giây thay vì giật một khung.
 let rut=null;
 function close(cat){
  if(!shot)return;const f=!cat&&!calm()&&shot.led?focus():null;rut=f&&f.k>.02?{f,k:f.k,t:0,room:shot.room}:null;shot=null;card.hidden=true;D.body.classList.remove('lw-cinematic');clearKeys();
  if(player)player.inv=Math.max(player.inv||0,1);
 }
 // Menus stop the simulation. Retire the shot before its room goes away,
 // even if the player exits during the first few frames of a meteor.
 const resetBattle=reset;
 reset=function(){
  close(true);rut=null;
  return resetBattle.apply(this,arguments);
 };
 const step=update;
 update=function(dt){
  if(rut&&((rut.t+=dt)>=.26||rut.room!==Q4.R))rut=null;
  if(shot){
   shot.t+=dt;
   if(shot.t>=shot.len||mode!=='play'||shot.room!==Q4.R||shot.e.dead){close();return}
   if(!shot.star)return; // Hold the street still while the boss is on screen.
   player.inv=Math.max(player.inv||0,.5);clearKeys();dt*=.52;
  }
  const r=step.call(this,dt);
  if(!shot&&mode==='play'&&ldAccepted&&!ldRewarded&&player&&!busy()){
   const star=G.Q64Meteor?.state;
   if(star?.active&&star.phase==='fall'&&star.entity&&!star.story22&&!met.has(star.entity))open(star.entity,true);
   else if(boss&&!boss.dead&&!met.has(boss)&&areaTime>.55)open(boss);
   else{const d=enemies.find(e=>e.dem!=null&&!e.dead&&!e.lwSpawn&&!met.has(e));if(d&&areaTime>.55)open(d)}
  }
  return r;
 };
 const paint=G.Q30He.melt(draw);
 const glide=()=>{const u=shot.t,k=Math.min(1,u/.42),out=Math.min(1,Math.max(0,(shot.len-u)/.34));return (1-(1-k)**3)*(out*out*(3-2*out))};
 // The combat camera reads this and moves there. The crop below only serves
 // screens that camera does not own.
 function focus(){
  if(!shot&&rut){const u=1-rut.t/.26;return {...rut.f,k:rut.k*u*u*(3-2*u)}}
  if(!shot||shot.star)return null;
  shot.led=true;return {x:shot.e.x,y:shot.e.y,z:shot.h+(shot.e.z||0),h:shot.h/.52,zoom:calm()?1.2:shot.z+.09*shot.t,k:calm()?1:glide()};
 }
 draw=function(){
  if(shot)shot.led=false;
  const r=paint.apply(this,arguments);
  if(!shot||shot.z<=1||shot.led)return r;
  const box=u4CanvasBox();if(!box)return r;
  const u=shot.t,ease=glide();
  const z=1+(shot.z-1+.09*u)*ease,cv=ctx.canvas;
  const [px,py]=u4W2S(shot.e.x,shot.e.y,shot.h);
  const cx=(px-box.ox)/box.s/VW*cv.width,cy=(py-box.oy)/box.s/VH*cv.height;
  const w=cv.width/z,h=cv.height/z;
  const tx=cv.width/2+(cx-cv.width/2)*ease,ty=cv.height/2+(cy-cv.height*.03-cv.height/2)*ease;
  const sx=Math.max(0,Math.min(cv.width-w,tx-w/2)),sy=Math.max(0,Math.min(cv.height-h,ty-h/2));
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='copy';ctx.imageSmoothingEnabled=false;
  ctx.drawImage(cv,sx,sy,w,h,0,0,cv.width,cv.height);ctx.restore();
  return r;
 };
 card.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(shot?.t>.3)close()});

 // ---------- New teammate ----------
 const lines=['','Chụp được khoảnh khắc nào là giữ khoảnh khắc đó. Đi thôi mấy đứa!','Đi thì đi, nhưng nhớ tính đường về trước nha.','Thầy vô lớp rồi đó. Đứng thẳng lưng lên!','Đèn lồng còn cháy thì tui còn đi được.','Quận 222 gọi, tao bắt máy.','Bé đem theo cái ghế nha. Ai mỏi thì ngồi.','Tìm cho anh cái nhịp, còn lại để anh lo.'];
 const style=['','Đánh xa bằng máy ảnh. Gọi quái đã ghi ra đánh cùng.','Bắn cung giữ khoảng cách. Đóng băng quái, che chắn cả đội.','Ẩn mình rồi phi dao. Nhanh, đau, máu ít.','Đốt cả đám bằng lửa đèn. Gọi xác ra đỡ đòn.','Lướt liên tục, dồn dấu rồi siết. Hợp đánh trùm.','Đặt ghế, chạy ra, giật về. Kéo quái vào một chỗ.','Vừa đánh vừa hồi máu. Đứng gần bàn phím, đánh theo phách.'];
 const sheet=D.createElement('dialog');sheet.id='tuong30';sheet.setAttribute('aria-labelledby','tuongTen30');D.body.append(sheet);
 const queue=[];let timer=0;
 function confetti(host){
  if(calm())return;
  const cv=D.createElement('canvas');cv.className='giay30';cv.setAttribute('aria-hidden','true');host.append(cv);
  const w=cv.width=Math.min(1100,innerWidth),h=cv.height=Math.min(720,innerHeight),c=cv.getContext('2d');
  const ink=['#ef5a36','#ffd481','#b7f764','#8ce9d5','#fff1cc','#d49aff'];
  const bits=Array.from({length:U4.touch?60:120},(_,i)=>({x:w*(i%2?.04:.96),y:h*.72,vx:(i%2?1:-1)*(140+Math.random()*560),vy:-(260+Math.random()*640),s:4+Math.random()*7,r:Math.random()*6,v:(Math.random()-.5)*14,c:ink[i%6],k:Math.random()}));
  let last=performance.now(),age=0;
  (function run(now){
   const dt=Math.min(.04,(now-last)/1000);last=now;age+=dt;
   if(!cv.isConnected||age>4.2){cv.remove();return}
   c.clearRect(0,0,w,h);c.globalAlpha=Math.min(1,(4.2-age)/1.1);
   for(const b of bits){b.vy+=620*dt;b.vx*=1-1.1*dt;b.vy*=1-.5*dt;b.x+=b.vx*dt+Math.sin(age*5+b.k*9)*.8;b.y+=b.vy*dt;b.r+=b.v*dt;
    c.save();c.translate(b.x,b.y);c.rotate(b.r);c.scale(1,Math.abs(Math.cos(age*6+b.k*7))*.8+.2);c.fillStyle=b.c;c.fillRect(-b.s/2,-b.s*.3,b.s,b.s*.6);c.restore()}
   requestAnimationFrame(run);
  })(last);
 }
 function portrait(i){
  const figure=sheet.querySelector('figure'),art=G.QPortrait1421;
  // One slot, two people. Reuse the same standing art as the roster.
  if(i===8)figure.classList.add('duo30');
  for(const alt of i===8?[false,true]:[false]){
   const im=new Image();im.alt='';
   im.onerror=()=>{im.onerror=()=>im.remove();im.src=art.icon(i,alt)};
   im.src=art.stand(i,alt);figure.append(im);
  }
 }
 function show(){
  timer=0;
  if(!queue.length||sheet.open)return;
  const ok=['end','menu','hq','board','select'].includes(mode)&&!D.hidden&&!G.Q14Story?.active&&!G.Q14Train?.active&&!D.querySelector('dialog[open]:not(#life72)');
  if(!ok){timer=setTimeout(show,500);return}
  const i=queue.shift(),c=chars[i],kit=G.Q999?.desc?.[i]||[];
  sheet.style.setProperty('--ink30',c.color);
  sheet.innerHTML='<header><span>Gia nhập đội</span><b>'+G.Q75.count+' / '+chars.length+'</b></header><div class="than30"><figure><i aria-hidden="true"></i></figure><section>'+
   '<small>'+esc(c.role)+'</small><h2 id="tuongTen30">'+esc(c.name)+'</h2>'+
   (lines[i]?'<q>'+esc(lines[i])+'</q>':'')+(style[i]?'<p>'+esc(style[i])+'</p>':'')+
   '<ul>'+kit.map((k,j)=>'<li><kbd>'+(j?'I':'U')+'</kbd><div><b>'+esc(k.name)+'</b><span>'+esc(k.text.split('. ')[0].replace(/\.$/,''))+'.</span></div></li>').join('')+
   '<li><kbd>Q</kbd><div><b>'+esc(c.evolution)+'</b><span>Hóa thân khi đánh đầy thanh lực.</span></div></li><li><kbd>1</kbd><div><b>'+esc(c.support)+'</b><span>Chiêu khi đứng ở vị trí hỗ trợ.</span></div></li></ul></section></div>'+
   '<footer><button type="button" data-t30="team">Xếp vào đội</button><button type="button" data-t30="ok" class="chinh30">Quá đã, chơi tiếp</button></footer>';
  portrait(i);
  sheet.onclick=e=>{const b=e.target.closest('[data-t30]');if(!b)return;finish();if(b.dataset.t30==='team')G.Q75.openTeam(()=>{})};
  (D.fullscreenElement||D.body).append(sheet);clearKeys();sheet.showModal();
  sheet.querySelector('.chinh30').focus({preventScroll:true});
  confetti(sheet);G.Q59Sound?.play('bell');
 }
 function finish(){if(sheet.open)sheet.close();if(queue.length)timer=setTimeout(show,350)}
 sheet.addEventListener('cancel',e=>{e.preventDefault();finish()});
 function welcome(list){for(const i of list)if(i>0&&chars[i]&&!queue.includes(i))queue.push(i);if(queue.length&&!timer)timer=setTimeout(show,900)}
 const joined=()=>[...(LD.roster75?.joined||[])],done=ldComplete;
 ldComplete=function(){
  close();
  const before=joined(),r=done.apply(this,arguments);
  welcome(joined().filter(i=>!before.includes(i)));return r;
 };
 if(G.Q75?.restoredDung)welcome([1]);
 // The outfit reward already explains its moves. Give it the same party.
 const gift=D.getElementById('gift11');
 if(gift)new MutationObserver(()=>{if(gift.open&&!gift.querySelector('.giay30'))confetti(gift)}).observe(gift,{attributes:true,attributeFilter:['open']});
 function key(e){
  if(shot){
   e.preventDefault();e.stopImmediatePropagation();
   if(!e.repeat&&shot.t>.3&&!['Shift','Control','Alt','Meta','Tab'].includes(e.key))close();
   return true;
  }
  return false;
 }
 G.Q30Scene=Object.freeze({key,welcome,confetti,get active(){return !!shot},get focus(){return focus()},open});
})();
