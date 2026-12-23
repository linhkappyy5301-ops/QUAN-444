// QUẬN 444 · Bốn Kẻ Lạ. Guest encounters live for exactly one real hunting run.
// One authored reinforcement slot, independent of the mission quota and story boss.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.Q27Strangers||typeof Q4==='undefined')return;
 const {min,max,sin,cos,abs,atan2,hypot,PI,floor}=Math;
 const paper='#ffe6a5',gold='#efb552',pink='#ff8d71',mint='#9be0bb',dark='#160e0a';
 const media=matchMedia('(prefers-reduced-motion:reduce)'),quiet=()=>G.Q4J?.state?.reduce||media.matches;
 const actors=[['lai','Dì Chín Lai',70],['xep','Ba Xếp',75],['suat','Suất Chót',94],['can','Cân Thiếu',135]]
 .map(([id,name,h])=>{const img=new Image();img.src='v27/strangers/'+id+'.webp';return {id,name,h,img}});
 Q4_EN.suat27={ai:1,hp:71,name:'SUẤT CHÓT'};
 Q4_EN.can27={ai:1,hp:108,name:'CÂN THIẾU'};
 const live=()=>!!(scene&&scene.room===Q4.spec&&scene.run===ldContract&&ldAccepted&&!ldRewarded&&
  !G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q14Train?.active&&!G.Q444StreetHub?.active);
 const off=(p,s,d)=>({x:p.x+s*IX-d*IY,y:p.y+s*IY+d*IX});
 const side=(a,b)=>(a.x-b.x)*IX+(a.y-b.y)*IY;
 const {open,disc,ray}=G.Q76Danger;
 const pos=a=>pr(a.x,a.y);
 const echoing=new WeakSet();
 const stats={shield:0,echo:0,replay:0,flood:0,scale:0};
 let scene=null,run=null;
 // A resident stands a step or two from START. Test actual collision and line of
 // sight, keeping the plank out of walls, the gate and the route's interactables.
 function corner(){
  let best=null,weight=Infinity;
  const stuff=[...crystals,...specimens,...heals,...ldLocations,...(G.Q80Director?.state?.task?.steps||[]),...(G.Q444LivingWorld?.state?.npcs||[])];
  for(const r of [95,113,132,82,75,67])for(const d of [-.44,.6,-1,1.1,0,1.57,-1.57,2.2,-2.2,3.14]){
    const p=off(START,r*cos(d),r*sin(d));
    if(!clearAt(p.x,p.y,18)||!open(START,p))continue;
    const penalty=stuff.some(a=>dist(a,p)<52)?75:0;
    const w=abs(100-r)+abs(d)*12+penalty+(!clearAt(p.x,p.y,31)?50:0);
    if(w<weight){best=p;weight=w}
  }
  return best;
 }
 // Miss a hunt, meet a different visitor. Preserve named opening pairs,
 // card objectives and infected / optional pursuer spawns.
 function place(i){
  const id=i?'can27':'suat27',protectedType=id=>id==='zombie64'||id==='mai'||id==='nhieu'||id==='kim'||id==='vo';
  for(let k=Q4.waves.length-1;k>=0;k--){
   const wave=Q4.waves[k];
   for(let j=wave.length-1;j>=0;j--)if(!protectedType(wave[j])){wave[j]=id;return id}
  }
  const lead=G.Q80Director?.state?.fixed;
  if(!lead&&Q4.spawns.length>1){
   const a=Q4.spawns.slice().reverse().find(s=>!protectedType(s.type));
   if(a){a.type=id;delete a.sg;return id}
  }
  // Leave protected targets alone. If the ordinary wave is entirely scripted,
  // introduce an unseen visitor as one additional reinforcement.
  if(!(LD.met27 & (4<<i))&&Q4.waves.length){
   Q4.waves[Q4.waves.length-1].push(id);return id
  }
  return null;
 }
 function enter(s,i){
  scene=null;
  const c=ldContract;
  if(!c||!ldAccepted||ldRewarded||!s||s.practice||s.boss||s.dem||s.special||s.arena999||
    s.song!=null||c.gate22||c.arena999||q4StoryRoute(c)||c.do99||i>1||G.Q14Train?.active||
    G.Q59Tap?.active||G.Q80Training?.active||G.Q444StreetHub?.active)return;
  if(i===0||!run||run.plan!==Q4.plan){
    const seed=[...String(c.id||c.title)].reduce((n,s)=>(n*33+s.charCodeAt(0))>>>0,444);
    run={plan:Q4.plan,guard:false,seed,first:!(LD.completed>0)};
  }
  const code=(run.seed+i*5)%12;
  const spot=(run.first||!(LD.met27 & (1<<i))||code<8)?corner():null;
  const resident=spot&&{...spot,i,used:false,contact:-6};
  scene={run:c,room:s,hero:run,npc:resident,t:0,power:0,ready:false,next:0,windows:[],guardAt:-2,
   slot:(run.first||!(LD.met27 & (4<<i))||code%3!==1||s.theme===(i?'ca':'rap88'))&&place(i)};
 }
 Q4.onEnter.push(enter);
 function favour(n,s){
  LD.met27=(LD.met27||0)|(1<<n.i);
  n.used=true;n.contact=s.t;
  if(n.i===0){s.hero.guard=true;toast('Dì Chín Lai · “Để dì vá cái bóng. Nó đỡ giùm con một đòn.”')}
  else{s.ready=true;toast('Ba Xếp · “Em cứ đánh. Anh nối hai đầu hẻm cho!”')}
  sound(n.i?443:741,.19,'triangle',.045);ring(n.x,n.y,n.i?mint:gold,50,.38);
 }
 const damage=hurt;
 hurt=function(n){
  if(n>0&&live()&&mode==='play'&&scene.hero.guard&&!shield&&!player.dash&&!player.inv&&player.z<=38){
    scene.hero.guard=false;scene.guardAt=scene.t;stats.shield++;
    player.inv=.66;ring(player.x,player.y,gold,65,.35);sound(297,.18,'triangle',.045);
    G.Q4J?.num(player.x,player.y,79,'BÓNG ĐỠ ĐÒN',paper);return;
  }
  return damage.apply(this,arguments)
 };
 function duet(e,dmg,s){
  if(!s.ready&&s.power<=0||s.t<s.next||e.meteor64||e.dem!=null||!enemies.includes(e))return;
  if(s.ready){s.power=3;s.ready=false;G.Q4J?.num(player.x,player.y,83,'NỐI HẺM · 3s',mint)}
  const targets=enemies.filter(m=>m!==e&&!m.dead&&!m.hide&&m.hp>0&&!(m.lwSpawn>0)&&!m.c80?.buried&&
   !m.meteor64&&m.dem==null&&dist(player,m)<490);
  const other=targets.sort((a,b)=>dist(b,player)-dist(a,player))[0]||(!e.dead?e:null);
  if(!other)return;
  s.next=s.t+.33;
  const pt={x:e.x,y:e.y};
  s.windows.push({at:s.t,a:pt,b:other});
  // The borrowed hit never repeats into a second window or builds combo.
  echoing.add(other);
  try{hitEnemy(other,min(other.max*.095,max(1,dmg*.46)),false)}
  finally{echoing.delete(other)}
  sound(621,.1,'triangle',.019);stats.echo++;
 }
 const spawn=q4Enemy;
 q4Enemy=function(id){
  const e=spawn.apply(this,arguments);
  if(id!=='can27'&&id!=='suat27')return e;
  if(live())LD.met27=(LD.met27||0)|(id==='can27'?8:4);
  e.stray27={i:id==='can27'?3:2,at:0,cool:1.1,tilt:0,op:0,walk:0,moving:false,
   act:null,hit:-2,family:'',last:-2,extra:null,head:-2,next:0};
  return e;
 };
 function warn(e,k,span,shape){
  const u=e.stray27;
  u.act={k,span,time:span,...shape};
  if(k==='echo'||k==='flood')sound(k==='echo'?370:109,.17,'triangle',.05);
 }
 function counter(e,shot){
  const u=e.stray27;
  if(!u||u.at-u.hit<.16||u.op>0||e.dead||e.frozen>0||e.lwSpawn>0)return;
  u.hit=u.at;
  if(u.i===2){
   const f=shot?.type||((player.attack>0||atkCD>0)?'swing':'move');
   if(u.act||u.at<u.next){u.family='';return}
   if(u.family===f&&u.at-u.last<=2.6&&dist(player,e)>5&&open(e,player)){
    const a=atan2(e.y-player.y,e.x-player.x);
    let dx=65,b;
    do{b={x:player.x-dx*cos(a),y:player.y-dx*sin(a)};dx-=10}
    while(dx>0&&(!clearAt(b.x,b.y,3)||!open(player,b)));
    if(!open(b,e))b={x:player.x,y:player.y};
    u.family='';warn(e,'echo',.94,{a,...b,len:dist(b,e)+7});
   }else{u.family=f;u.last=u.at}
   return;
  }
  if(u.act?.k==='flood')return;
  const sign=shot&&Number.isFinite(shot.vx)?(shot.vx*IX+shot.vy*IY>0?-1:1):(side(player,e)<0?-1:1);
  u.tilt+=sign;
  if(!u.tilt){
   u.op=1.75;u.act=null;u.cool=1.6;
   G.Q4J?.num(e.x,e.y,146,'HỞ KÍNH',mint);sound(852,.21,'triangle',.028);
  }else if(abs(u.tilt)>=3){
   warn(e,'flood',.97,{...off(e,sign*95,0),r:119,sign});
  }
 }
 const hit=hitEnemy;
 hitEnemy=function(e,n,own=true,shot){
  if(!e||e.dead||!live()||!own||echoing.has(e)||!(n>0))return hit.apply(this,arguments);
  const u=e.stray27,openGlass=u?.i===3&&u.op>0,prev=e.hp,s=scene,prior=e.stun;
  if(openGlass)arguments[1]=n*1.4;
  const out=hit.apply(this,arguments);
  if(e.hp<prev&&s===scene&&mode==='play'){
   // A repeating J combo deals its normal knockback and armour break, but
   // its automatic third-hit stagger cannot silence both signature tells.
   // Explicit stun, scan, freeze and any longer interruption remain intact.
   if(u&&G.Q4J?.state?.fin&&!e.frozen&&!(e.lwSpawn>0)&&e.stun<=.601)e.stun=max(prior,.12);
   if(openGlass){
    u.op=0;u.cool=1.5;stats.scale++;u.head=u.at;
    burst(e.x,e.y,mint,7);sound(177,.24,'triangle',.04);
    if(!e.dead)hitEnemy(e,e.max*.13,false);
   }else if(u)counter(e,shot);
   duet(e,prev-max(0,e.hp),s);
  }
  return out;
 };
 function result(e,u,w,p){
  u.act=null;u.cool=1.8;u.head=u.at;u.next=u.at+1.32;
  if(w.k==='echo'){
   stats.replay++;
   const dx=p.x-w.x,dy=p.y-w.y,along=dx*cos(w.a)+dy*sin(w.a),width=abs(dx*sin(w.a)-dy*cos(w.a));
   const contact=along>=-6&&along<=w.len&&width<=22&&!p.dash&&p.z<38&&!p.inv&&open(p,w);
   if(contact)hurt(12);
   else if(open(e,w)&&dist(e,w)<=w.len+65){
    G.Q4J?.num(e.x,e.y,111,'PHẢN CHIẾU',mint);hitEnemy(e,e.max*.19,false)
   }
   u.extra={...w,end:u.at+.17};sound(227,.16,'triangle',.044);
  }else{
   const flood=w.k==='flood';
   if(flood){u.tilt=0;stats.flood++}
   if(dist(w,p)<w.r&&open(e,p))hurt(flood?15:u.i===3?12:9);
   ring(w.x,w.y,flood?mint:pink,w.r,.31);sound(flood?82:121,.13,'triangle',.032);
  }
 }
 const ai=q4AI;
 q4AI=function(e,p,dt){
  const u=e.stray27;
  if(!u)return ai.apply(this,arguments);
  u.at+=dt;u.moving=false;
  if(e.lwSpawn>0||e.frozen>0||e.stun>.18){
   if(u.act?.k==='flood')u.tilt=0;
   u.act=null;u.family='';u.cool=max(.55,u.cool);return true;
  }
  const d=dist(e,p),glass=u.i===3;
  if(u.act){
   const w=u.act;
   if((w.time-=dt)<=0)result(e,u,w,p);
   return true;
  }
  u.op=max(0,u.op-dt);
  if(u.op>0||e.stun>0)return true;
  u.cool-=dt;
  if(d>368||!open(e,p))return true;
  e.dir=side(p,e)<0?-1:1;
  if(d>(glass?87:59)){
   const n=min((glass?65:95)*dt,d-52),x=e.x,y=e.y;
   moveO(e,(p.x-x)*n/d,(p.y-y)*n/d,16);
   const moved=hypot(x-e.x,y-e.y);u.moving=moved>.1;u.walk+=moved*.077;
  }else if(u.cool<=0){
   warn(e,'hit',glass?.79:.66,{x:e.x,y:e.y,r:glass?107:79});
   u.family='';
  }
  return true;
 };
 const before=update;
 update=function(dt){
  const now=gameTime,result=before.apply(this,arguments);
  if(!live()||mode!=='play'||gameTime<=now)return result;
  const d=min(gameTime-now,.1),s=scene,n=s.npc;
  s.t+=d;s.power=max(0,s.power-d);s.windows=s.windows.filter(a=>s.t-a.at<.46);
  if(n&&!n.used&&dist(n,player)<52&&open(player,n))favour(n,s);
  return result;
 };

 function line(x,y,X,Y,col,w=1){
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()
 }
 function plate(x,y,s,col){
  if(G.Q38Sang?.hoan(()=>plate(x,y,s,col)))return;
  ctx.save();ctx.font='14px BangDo444, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(s).width+13;
  x=clamp(x,w/2+4,VW-w/2-4);
  ctx.fillStyle='#1b100cde';ctx.fillRect(x-w/2,y-10,w,20);
  ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.restore()
 }
 function portal(q,k){
  const [x,y]=pos(q);ctx.save();ctx.translate(x,y-29);
  ctx.globalAlpha=sin(k*PI);
  ctx.fillStyle='#120d09';ctx.fillRect(-13,-20,26,37);
  for(const side of [-1,1]){
   const r=side*(15+sin(k*PI)*8);line(r,-19,r,17,gold,4);
   for(let i=0;i<4;i++)line(side*13,i*8-14,r,i*8-14,mint,1.6);
  }
  line(-16,-20,16,-20,paper,3);line(-16,17,16,17,gold,2);
  ctx.restore()
 }
 function drawCitizen(s){
  const n=s.npc,{img,h,name}=actors[n.i];
  if(!img.naturalWidth)return;
  const [x,y]=pos(n),w=h*img.width/img.height,t=quiet()?0:floor(24*s.t)/24;
  const engaged=s.t-n.contact,near=dist(n,player)<50,face=side(player,n)<0?-1:1;
  const busy=enemies.some(e=>!e.dead&&dist(n,e)<(e.type==='can27'?129:84));
  if(n.used&&engaged>1.3)return;
  ctx.save();shadow3(n.x,n.y,18);ctx.translate(x,y);
  if(near&&n.used)ctx.globalAlpha=.38;
  if(busy)ctx.globalAlpha=.26;
  if(n.used)ctx.globalAlpha*=min(1,(1.3-engaged)*2.5);
  ctx.scale(face,1);ctx.imageSmoothingEnabled=true;
  if(!quiet())ctx.rotate(.018*sin(t*3.8)+(engaged<.7?.12*sin(engaged/.7*PI):0));
  ctx.drawImage(img,-w/2,-h,w,h);
  if(!n.i){
   for(let i=0;i<3;i++){
    const y=-h*.62+sin(t*3+i)*3;
    line(w*.39-3,y+i*5,w*.39+3,y+i*5-2,paper,1);
   }
  }else{
   for(let i=0;i<3;i++){
    const v=(t*.94+i*.33)%1;ctx.globalAlpha=(busy?.13:.85)*sin(v*PI);
    line(w*.39+5*v,-h*.7-16*v,w*.39+5*v,-h*.7-16*v-7,gold,1.2);
    line(w*.39+5*v,-h*.7-16*v,w*.39+5*v-2,-h*.7-16*v+1,paper,3);
   }
  }
  ctx.restore();
  if(busy)return;
  if(!n.used)plate(x,y-h-14,name+' · Tới gần',paper);
  else if(engaged<1.02)plate(x,y-h-14,n.i?'Đánh để nối hẻm':'Bóng đỡ đòn',mint);
  if(!n.i&&engaged<.65){
   const [px,py]=pos(player);
   ctx.save();ctx.setLineDash([5,4]);line(x+face*17,y-41,px,py,gold,1.7);ctx.restore();
  }
 }
 const oldQ=G.h77queue;
 G.h77queue=function(add){
  oldQ?.apply(this,arguments);
  if(!live())return;
  const s=scene,n=s.npc;
  if(n&&(!n.used||s.t-n.contact<1.3))add(n.x,n.y,()=>drawCitizen(s));
  for(const w of s.windows){
   const k=(s.t-w.at)/.46;
   add(w.a.x,w.a.y+3,()=>portal(w.a,k));
   add(w.b.x,w.b.y+4,()=>portal(w.b,k));
  }
  if(s.hero.guard||s.power>0||s.t-s.guardAt<.5)add(player.x,player.y+2,()=>{
   const [x,y]=pos(player),d=s.t-s.guardAt;
   ctx.save();ctx.translate(x,y);
   if(s.hero.guard||d<.5){
    if(!s.hero.guard)ctx.globalAlpha=1-d*2;
    for(let i=-1;i<2;i++)line(i*9-2,3,i*9+2,-3,gold,2.4);
   }
   if(s.power>0){
    ctx.strokeStyle=mint;ctx.lineWidth=2.5;ctx.beginPath();
    ctx.ellipse(0,2,28,11,0,-PI/2,2*PI*s.power/3-PI/2);ctx.stroke();
   }
   ctx.restore();
  });
 };
 function warning(u){
  const w=u.act||(u.extra?.end>u.at&&u.extra);
  if(!w)return;
  const k=1-w.time/w.span;
  if(w.k==='echo'){
   ray(w.x,w.y,w.a,w.len,pink,k);
   const dest={x:w.x+cos(w.a)*w.len,y:w.y+sin(w.a)*w.len};
   const [x,y]=pos(w),[a,b]=pos(dest),angle=atan2(b-y,a-x);
   ctx.save();ctx.translate(x,y);
   if(w.time<=0)line(0,-24,a-x,b-y-24,paper,5);
   else {
    ctx.globalAlpha=.14+.09*k;line(0,0,a-x,b-y,pink,34);
    ctx.globalAlpha=1;
    ctx.translate(0,-10);ctx.rotate(angle);
    ctx.fillStyle=dark;ctx.fillRect(-13,-8,20,16);
    line(-10,-6,-10,6,pink,3);line(5,-6,5,6,paper,5);
   }
   ctx.restore();
  }else disc(w.x,w.y,w.r,w.k==='flood'?'#60dfc1':pink,k);
 }
 // Local hinges follow original rivets. A moving dial is cut from the very
 // same drawing. Keep the click timing visible with motion reduction on.
 const joints={
  hands:[
   [28,178,[-2,-2,235,-2,235,79,182,83,145,95,54,199,-2,202]],
   [420,196,[252,-2,452,-2,452,212,402,212,323,141,299,124,294,92,252,74]]
  ],
  chains:[
   [75,162,[-3,169,85,173,116,239,173,313,173,373,-3,373]],
   [610,249,[461,412,564,301,605,258,670,261,670,503,470,503]]
  ]
 };
 function articulations(img,u,w,h,t,glass){
  const pieces=glass?joints.chains:joints.hands;
  function path(a){
   ctx.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)ctx.lineTo(a[i],a[i+1]);ctx.closePath()
  }
  const chirp=u.act?.k==='echo'?sin((1-u.act.time/u.act.span)*2*PI):0;
  ctx.save();ctx.translate(-w/2,-h);ctx.scale(w/img.width,h/img.height);
  ctx.save();ctx.beginPath();ctx.rect(-1,-1,img.width+2,img.height+2);
  for(const [,,a] of pieces)path(a);
  ctx.clip('evenodd');ctx.drawImage(img,0,0);ctx.restore();
  let sign=1;
  for(const [x,y,a] of pieces){
   const a0=glass?-u.tilt*.055+.078*sin(t*4+sign*.55):sign*(.046*sin(t*4)+max(-.27,chirp*.28));
   ctx.save();ctx.translate(x,y);ctx.rotate(quiet()?0:a0);ctx.translate(-x,-y);
   ctx.beginPath();path(a);ctx.clip();ctx.drawImage(img,0,0);ctx.restore();
   ctx.fillStyle='#9d7148';ctx.beginPath();ctx.arc(x,y,glass?6:8,0,2*PI);ctx.fill();
   sign=-sign;
  }
  if(glass){
   ctx.save();ctx.translate(346,212);ctx.beginPath();ctx.arc(0,0,71,0,2*PI);ctx.clip();
   ctx.rotate(u.tilt*.42-.78+(u.op>0?0:.035*sin(t*4)));ctx.drawImage(img,-346,-212);ctx.restore();
   if(u.op>0){ctx.strokeStyle=mint;ctx.lineWidth=8;ctx.beginPath();ctx.arc(346,212,75,0,2*PI);ctx.stroke()}
  }
  ctx.restore();
 }
 function foe(e){
  const u=e.stray27,{name,img,h}=actors[u.i],glass=u.i===3;
  const w=h*img.width/img.height,[x,y]=pos(e);
  const stage=quiet()?0:floor(u.at*24)/24,angle=u.act?1-u.act.time/u.act.span:0;
  const cast=u.at-u.head,lunge=cast<.35?sin(PI*cast/.35):0;
  const sway=u.moving&&!quiet()?sin(u.walk):0;
  const rise=glass?8+sin(3.6*stage)*3:abs(sway)*3;
  const cover=G.Q59Size?.alpha(e,[x,y],h)??1;
  ctx.save();shadow3(e.x,e.y,glass?39:21);warning(u);
  ctx.translate(x,y-rise);
  ctx.globalAlpha=cover*clamp(1-(e.lwSpawn||0)/(e.lwTotal||1),.1,1);
  if(!quiet()&&e.hit>.035&&floor(e.hit*24)%2)ctx.globalAlpha*=.58;
  ctx.imageSmoothingEnabled=true;
  if(!quiet()){
   ctx.rotate(glass?u.tilt*.065+sin(stage*3.6)*.025+(u.op>0?.22:0):.053*sway+e.dir*(lunge*.25-angle*.135));
   ctx.translate(e.dir*(lunge*9-angle*4),sin(stage*5)-lunge*5);
  }
  ctx.save();
  if(!glass)ctx.scale(e.dir<0?-1:1,1);
  articulations(img,u,w,h,stage,glass);
  if(!glass&&u.act?.k==='echo'){
   for(const sign of [-1,1])for(let i=0;i<3;i++){
    const r=8+angle*12,a=(i-1)*.46-.5;
    line(r*cos(a)*sign,-h-1+r*sin(a),(r+6)*cos(a)*sign,-h-1+(r+6)*sin(a),paper,1.9)
   }
  }
  ctx.restore();ctx.restore();
  const width=glass?81:57,y0=y-h-rise-10;
  const label=u.act?({echo:'Né ngang!',flood:'Nước dâng!',hit:glass?'Dằn cân':'Vỗ tay'})[u.act.k]:
   u.op>0?'Đập kính!':u.tilt?'Đổi bên':name;
  ctx.save();ctx.globalAlpha=.94;
  ctx.fillStyle=dark;ctx.fillRect(x-width/2-2,y0-2,width+4,8);
  ctx.fillStyle=e.frozen>0?'#a1eaff':u.op>0?mint:'#df6a4d';
  ctx.fillRect(x-width/2,y0,width*clamp(e.hp/e.max,0,1),4);
  if(glass)for(let i=-3;i<=3;i++){ctx.fillStyle=i===u.tilt?paper:'#805643';ctx.fillRect(x+i*10-2,y0+7,4,3)}
  plate(x,y0-14,label,u.act?pink:u.op>0?mint:paper);
  ctx.restore();
 }
 const original=mob25;
 mob25=function(e,t){
  if(e?.stray27&&actors[e.stray27.i].img.naturalWidth)return foe(e);
  return original.apply(this,arguments);
 };
 G.Q27Strangers=Object.freeze({get state(){return live()?scene:null},get stats(){return {...stats}},get ready(){return actors.every(a=>a.img.naturalWidth>0)}});
})();

