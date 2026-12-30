// QUẬN 444 · Ten local species. Simulation runs inside Q80Combat on the
// same clock as existing attacks. All targets live on the enemy's c80 state.
(()=>{
 'use strict';
 const G=globalThis,red='#ff8062',amber='#ffd36c',mint='#87ffbf',cyan='#83deff';
 const table={
  rac81:['Giáp rác','Đứng trên rác, cua đỡ được phần lớn sát thương.','Dụ cua ra chỗ sạch rồi đánh.',72,.78,'NÉ CÀNG'],
  hut81:['Hút EN','Dây tím rút năng lượng của bạn.','Đánh đỉa hoặc chạy xa để cắt dây.',172,.84,'ĐÁNH ĐỂ CẮT'],
  neo81:['Móc kéo','Móc trúng sẽ kéo bạn về phía nó.','Né ngang vệt móc hoặc núp sau tường.',210,1,'NÉ NGANG'],
  luoi81:['Quăng lưới','Vành lưới lan dần ra ngoài.','Nhảy qua viền đỏ hoặc lướt vào giữa.',152,.77,'NHẢY QUA VIỀN'],
  dieu81:['Lao hai lượt','Nó lao thẳng rồi quay về theo đường cũ.','Né sang bên và chờ nó bay về.',162,.87,'NÉ HAI LƯỢT'],
  loa81:['Sóng âm','Loa chĩa miệng về phía sắp phát sóng.','Đánh ngắt tiếng hoặc chạy ra sau loa.',162,.96,'ĐÁNH NGẮT'],
  sac81:['Tích điện','Trúng đòn, bình nạp điện rồi phóng ra quanh nó.','Chạm một đòn, lùi khỏi vòng điện.',58,.81,'LÙI RA'],
  cau81:['Dây điện','Đường dây đỏ sắp có điện.','Đánh trúng Cầu Chì hoặc tránh dây đỏ.',148,1.1,'ĐÁNH ĐỂ NGẮT'],
  xi81:['Vỏ nóng','Xỉ nóng đỡ đòn. Sau cú nện, nó nguội đi.','Dụ nó nện hụt rồi đánh lúc vỏ xanh.',89,.96,'CHỜ NGUỘI'],
  ren81:['Búa đôi','Búa nện hai điểm kế nhau.','Tránh cả hai vòng rồi đánh trả.',125,.89,'BÚA LẦN 1']
 };
 const notes=Object.create(null);
 for(const [id,[label,tell,weak]] of Object.entries(table))notes[id]=Object.freeze({label,tell,weak});
 const has=id=>!!notes[id],profile=id=>notes[id]||null;
 const casting=m=>m?.phase==='warn81'||m?.phase==='strike81';
 const busy=()=>enemies.some(e=>!e.dead&&casting(e.c80));
 const open=(a,b)=>Q76Danger.open(a,b);
 const aim=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
 const copy=o=>({x:o.x,y:o.y});
 const point=(o,a,d)=>({x:o.x+Math.cos(a)*d,y:o.y+Math.sin(a)*d});
 const progress=m=>clamp(1-m.time/m.total,0,1);
 const inTrash=e=>!!G.Q81Weather?.inPatch(e);
 const hardshell=(e,m)=>!e.frozen&&!m.open&&(m.id==='xi81'||m.id==='rac81'&&inTrash(e));
 function inStrip(a,b,o,w){
  const x=b.x-a.x,y=b.y-a.y,len=Math.hypot(x,y);
  if(!len)return dist(o,a)<=w;
  const u=((o.x-a.x)*x+(o.y-a.y)*y)/len;
  return u>=0&&u<=len&&Math.abs((o.x-a.x)*y-(o.y-a.y)*x)<=w*len;
 }
 // Limit pulls and dashes to the open component. Do not slide sideways if
 // a corner clips the committed line, or leap through even a thin obstacle.
 function limit(o,a,d,r){
  let p=copy(o);
  for(let n=1;n<=Math.ceil(d/6);n++){
   const q=point(o,a,Math.min(d,n*6));
   if(!clearAt(q.x,q.y,r))break;
   p=q;
  }
  return p;
 }
 function strikeAt(p,r,n){
  ring(p.x,p.y,red,r,.24);burst(p.x,p.y,amber,6);
  if(dist(player,p)<=r&&open(p,player))hurt(n);
 }
 function recover(e,m,api,secs=1.12){
  m.anchor=null;m.retry=secs+.68;
  api.expose(e,m,secs);
 }
 function hit(e,m,api){
  if(casting(m)&&(m.id==='hut81'||m.id==='loa81')){
   recover(e,m,api);
   m.said=0;api.say(e,'NGẮT ĐÒN',mint);
  }
  if(m.id==='sac81'&&!m.phase&&!m.retry&&!e.frozen)m.charged=2.5;
  if(!hardshell(e,m))return 1;
  api.say(e,m.id==='xi81'?'VỎ NÓNG':'GIÁP RÁC',amber);
  return m.id==='xi81'?.42:.34;
 }
 function begin(e,m,api){
  const spec=table[m.id],d=dist(e,player);
  if(m.retry||e.stun>0||m.age<.47||d>spec[3]&&!(m.charged>0&&d<220)||!open(e,player))return;
  // One new cast at a time. Existing hazards and staggered specials go first.
  if(api.crowded()||G.Q64Meteor?.active||G.Q80Streets?.current()?.hot||G.Q81Weather?.warning())return;
  m.face=aim(e,player);m.start=copy(e);m.second=false;m.connected=false;
  e.dir=IX*Math.cos(m.face)+IY*Math.sin(m.face)<0?-1:1;
  let duration=spec[4];
  switch(m.id){
   case 'neo81':m.end=limit(e,m.face,225,3);break;
   case 'dieu81':m.end=limit(e,m.face,Math.min(222,d+74),16);break;
   case 'sac81':
    m.radius=m.charged>0?103:52;
    if(m.charged>0)duration=1.18;
    m.charged=0;break;
   case 'cau81':{
    // A fixed stake remains at the marked point even if an ally moves.
    // Killing the linked ally before discharge also breaks the circuit.
    m.anchor=enemies.find(t=>t!==e&&!t.dead&&!t.lwSpawn&&!t.hide&&!t.c80?.wing&&
     dist(e,t)<208&&dist(e,t)>d+8&&inStrip(e,t,player,17)&&open(e,t));
    m.end=m.anchor?copy(m.anchor):limit(e,m.face,Math.min(202,d+58),3);
    break;
   }
   case 'ren81':{
    m.target=copy(player);
    const left=limit(player,m.face+Math.PI/2,78,7),right=limit(player,m.face-Math.PI/2,78,7);
    m.next=dist(left,player)>=dist(right,player)?left:right;
    if(dist(m.next,player)<42||!open(e,m.next))m.next=copy(e);
    break;
   }
  }
  api.advance(e,m,'warn81',duration);
  api.say(e,spec[5],amber);
  sound(190,.075,'triangle',.018);
 }
 function release(e,m,api){
  switch(m.id){
   case 'rac81':strikeAt(e,73,10);break;
   case 'xi81':
    strikeAt(e,96,12);api.say(e,'NGUỘI RỒI',cyan);
    return recover(e,m,api,1.85);
   case 'hut81':
    if(dist(e,player)<=182&&open(e,player)&&!player.dash&&!player.inv&&player.z<=38&&!shield){
     m.drain=0;api.advance(e,m,'strike81',1.7);
     return;
    }
    break;
   case 'neo81':
    if(inStrip(e,m.end,player,20)&&open(e,player)){
     const hero=party[active],hp=hero.hp;
     hurt(8);
     if(hero.hp>0&&hero.hp<hp&&mode==='play'){
      const to=limit(player,aim(player,e),clamp(dist(player,e)-43,0,72),16);
      player.x=to.x;player.y=to.y;
     }
    }
    break;
   case 'luoi81':return api.advance(e,m,'strike81',1.15);
   case 'dieu81':
    m.from=copy(e);m.to=m.second?m.start:m.end;m.connected=false;
    return api.advance(e,m,'strike81',Math.max(.17,dist(m.from,m.to)/445));
   case 'loa81':
    if(dist(e,player)<=175&&Math.cos(aim(e,player)-m.face)>=Math.cos(.62)&&open(e,player))hurt(12);
    break;
   case 'sac81':strikeAt(e,m.radius,11);break;
   case 'cau81':
    if(!m.anchor?.dead&&inStrip(e,m.end,player,18)&&open(e,player))hurt(12);
    break;
   case 'ren81':
    if(!open(e,m.target))break;
    strikeAt(m.target,53,10);
    if(!m.second&&mode==='play'){
     m.second=true;m.target=m.next;
     api.say(e,'BÚA LẦN 2',red);
     return api.advance(e,m,'warn81',.84);
    }
    break;
  }
  recover(e,m,api);
 }
 const net=m=>24+153*progress(m);
 function sustain(e,m,dt,api){
  if(m.id==='hut81'){
   if(dist(e,player)>182||!open(e,player)||player.dash||player.inv||shield||player.z>38)return recover(e,m,api);
   // Native regeneration continues. Always leave enough energy for a dash.
   const h=party[active];
   h.energy=Math.max(Math.min(h.energy,18),h.energy-34*dt);
   if((m.drain-=dt)<=0){m.drain=.62;api.say(e,'HÚT EN','#d7a2ff')}
  }
  if(m.id==='luoi81'&&!m.connected&&Math.abs(dist(e,player)-net(m))<=12&&open(e,player)){
   m.connected=true;hurt(10);
  }
  if(m.id==='dieu81'){
   const p=progress(m),x=m.from.x+(m.to.x-m.from.x)*p,y=m.from.y+(m.to.y-m.from.y)*p;
   if(!clearAt(x,y,16))return recover(e,m,api);
   e.x=x;e.y=y;
   if(!m.connected&&dist(e,player)<=25&&open(e,player)){m.connected=true;hurt(9)}
   if(m.time<=0&&!m.second){
    m.second=true;m.face=aim(e,m.start);e.dir*=-1;
    api.say(e,'QUAY LẠI',red);
    return api.advance(e,m,'warn81',.76);
   }
  }
  if(m.time<=0)recover(e,m,api);
 }
 function step(e,m,dt,api){
  // Use ordinary pursuit and pathfinding between casts. Reserve contact
  // damage for a visible release, including on the first frame in range.
  e.atk=3;
  if(m.charged>0)m.charged-=dt;
  if(m.phase==='open'){
   if(m.time<=0)api.advance(e,m,'',0);
  }else if(m.phase==='warn81'){
   if(m.id==='cau81'&&(m.anchor?.dead||e.marked>0))recover(e,m,api);
   else if(m.time<=0)release(e,m,api);
  }else if(m.phase==='strike81')sustain(e,m,dt,api);
  else begin(e,m,api);
 }
 function strip(a,b,w,k){
  const dir=aim(a,b),side=dir+Math.PI/2;
  const points=[point(a,side,w),point(b,side,w),point(b,side,-w),point(a,side,-w)];
  face(points,k);
  Q76Danger.ray(a.x,a.y,dir,dist(a,b),red,k);
 }
 function face(points,k){
  ctx.beginPath();
  for(let j=0;j<points.length;j++){
   const p=points[j],xy=pr(p.x,p.y,2);
   if(j)ctx.lineTo(...xy);else ctx.moveTo(...xy);
  }
  ctx.closePath();ctx.globalAlpha=.08+.16*k;ctx.fillStyle=red;ctx.fill();
  ctx.globalAlpha=.78;ctx.strokeStyle='#281322';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle=red;ctx.lineWidth=1.8;ctx.stroke();ctx.globalAlpha=1;
 }
 function draw(e,m,api){
  if(hardshell(e,m))api.arc(e,m,0,Math.PI,33,amber,3);
  if(m.open>0)api.arc(e,m,0,Math.PI*Math.min(1,m.open),31,mint,3);
  if(!casting(m))return;
  const k=progress(m),cast=m.phase==='warn81';
  switch(m.id){
   case 'rac81':Q76Danger.disc(e.x,e.y,73,red,k);break;
   case 'xi81':Q76Danger.disc(e.x,e.y,96,red,k);break;
   case 'sac81':Q76Danger.disc(e.x,e.y,m.radius,red,k);break;
   case 'hut81':
    Q76Danger.disc(e.x,e.y,182,'#d7a2ff',k,176);
    api.tether(e,player,cast?amber:'#ce8dff');break;
   case 'neo81':strip(e,m.end,20,k);break;
   case 'cau81':strip(e,m.end,18,k);break;
   case 'dieu81':strip(e,m.second?m.start:m.end,25,cast?k:1);break;
   case 'luoi81':{
    const r=net(m);
    if(cast)Q76Danger.disc(e.x,e.y,36,red,k,12);
    else Q76Danger.disc(e.x,e.y,r+12,red,1,r-12,true);
    break;
   }
   case 'loa81':{
    const pts=[e];
    for(let j=-8;j<=8;j++)pts.push(point(e,m.face+j*.62/8,175));
    face(pts,k);Q76Danger.ray(e.x,e.y,m.face,175,red,k);break;
   }
   case 'ren81':
    if(!m.second)Q76Danger.disc(m.next.x,m.next.y,53,amber,0,49);
    Q76Danger.disc(m.target.x,m.target.y,53,red,k);break;
  }
 }
 G.Q81AI=Object.freeze({has,profile,busy,step,hit,draw});
})();
