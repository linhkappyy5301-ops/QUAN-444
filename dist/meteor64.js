// SAO BĂNG XÉ TRỜI • a visitor, never a required wave or a story boss.
(()=>{
 'use strict';
 const G=globalThis, FALL=1.2, LIMIT=30, TAU=Math.PI*2;
 const headline='GIỜ SĂN SAO BĂNG BẮT ĐẦU';
 const runs=new WeakMap();
 let r=null;
 function ordinary(){
  const c=ldContract,s=Q4.spec;
  return !!(c&&ldAccepted&&!ldRewarded&&s&&player&&!c.dem&&!c.a5&&!c.special&&c.song==null&&
    !s.practice&&!s.dem&&s.song==null&&!G.Q59Tap?.active&&!G.Q444StreetHub?.active);
 }
 const live=()=>mode==='play'&&!document.hidden&&ordinary();
 const eligible=()=>live()&&!Q4.spec.z&&!Q4.spec.boss&&!boss&&party[active]?.hp>0;
 function leave(){
  if(!r)return;
  if(r.entity)r.entity.dead=true;
  if(r.spent)r.phase='left';
  r.active=false;r.entity=null;r.warn=r.strike=null;r.room=null;
 }
 Q4.onEnter.push(leave);
 const done=ldComplete;
 ldComplete=function(){leave();return done.apply(this,arguments)};
 function session(){
  const key=ldContract;
  if(!r||r.key!==key){
   leave();
   if(!runs.has(key)){
    const rank=clamp(ldContract.ri??LD_RANKS.indexOf(ldContract.rank),0,6),chance=(14+2*rank)/100;
    const rolled=Math.random()<chance;
    runs.set(key,{key,rank,chance,phase:rolled?'waiting':'quiet',delay:8+Math.random()*7,
     active:false,spent:false,entity:null,reward:16+4*rank,remaining:LIMIT,paid:false});
   }
   r=runs.get(key);
  }
  return r;
 }
 // Sample visible, walkable street around the hero. A blocked alley can defer arrival.
 function landing(){
  let best,score=-Infinity;
  for(const radius of [154,115,80,54]){
   for(let i=0;i<24;i++){
    const a=i*TAU/24,p={x:player.x+radius*Math.cos(a),y:player.y+radius*Math.sin(a)};
    if(!clearAt(p.x,p.y,18)||!visible(p,player)||dist(p,EXIT)<70)continue;
    if(![.25,.5,.75].every(k=>clearAt(player.x+k*(p.x-player.x),player.y+k*(p.y-player.y),16)))continue;
    const [x,y]=pr(p.x,p.y);
    if(x<45||x>VW-45||y<125||y>VH*.78)continue;
    const value=radius-Math.abs(y-VH*(VH>VW?.41:.51))*.64-
     (enemies.some(e=>!e.dead&&dist(e,p)<55)?120:0)-
     (G.Q444LivingWorld.state.npcs.some(n=>dist(n,p)<70)?80:0);
    if(value>score){score=value;best=p}
   }
  }
  return best;
 }
 function begin(){
  if(!eligible()||session().spent)return false;
  const p=landing();if(!p)return false;
  const hp=Math.round((450+85*r.rank)*clamp(q4Scale(),.9,1.25));
  Object.assign(r,{active:true,spent:true,phase:'fall',remaining:LIMIT,room:Q4.spec,
   age:0,cycle:0,rest:.85,entity:{...p,type:'meteor',name:'SAO BĂNG XÉ TRỜI',meteor64:true,
   max:hp,hp,hit:0,stun:0,marked:0,frozen:0,dead:false,awake:false}});
  sound(960,.56,'triangle',.05);sound(1460,.85,'sine',.026);
  return true;
 }
 function settle(won){
  const e=r.entity;
  if(!r.active||e.dead)return;
  e.dead=true;r.active=false;r.phase=won?'won':'fled';r.warn=r.strike=null;r.age=0;
  if(won&&!r.paid){
   r.paid=true;LD.coins+=r.reward;ldSave();
   burst(e.x,e.y,'#ffe99a',32);ring(e.x,e.y,'#88fff9',135,.52);
   for(const f of [523,784,1047])sound(f,.43,'sine',.035);
  }else sound(390,.5,'triangle',.04);
 }
 // Register only in combat queries. The objective list, minimap, kill quota,
 // drops, exit predicate and wave scheduler all retain their original roster.
 const available=()=>r?.phase==='hunt'&&r.room===Q4.spec&&r.active&&live()&&r.entity;
 const query=targets;
 targets=function(p,range){
  const list=query.apply(this,arguments),e=available();
  if(e&&dist(p,e)<range&&visible(p,e)){
   list.push(e);list.sort((a,b)=>dist(p,a)-dist(p,b));
  }
  return list;
 };
 const damage=hitEnemy;
 hitEnemy=function(e,n,own=true){
  if(!e?.meteor64)return damage.apply(this,arguments);
  if(e!==available()||e.dead||!Number.isFinite(n)||n<=0)return;
  const dealt=Math.min(e.hp,n*(e.marked>0?1.25:1));
  e.hp-=dealt;e.hit=.13;e.awake=true;
  if(own)combatCharge(16);
  burst(e.x,e.y,'#ffe99d',7);sound(234,.095,'triangle',.04);
  G.Q4J.num(e.x,e.y,92,String(Math.ceil(dealt)),'#fff1ae',true);
  if(e.hp<=0)settle(true);
 };
 const world=G.Q444LivingWorld,projectile=world.projectile;
 world.projectile=function(q){
  if(projectile.apply(this,arguments))return true;
  const e=available();
  if(!q.enemy&&e&&dist(e,q)<28&&visible(q,e)){
   q.life=0;hitEnemy(e,q.dmg);
   if(q.type==='scan')e.marked=3;
   if(q.type==='arrow'&&q.evo)e.frozen=1.2;
   return true;
  }
  return false;
 };
 function fight(dt){
  const e=r.entity;
  if(r.strike&&(r.strike.age+=dt)>.36)r.strike=null;
  for(const k of ['hit','marked','frozen','stun'])e[k]=Math.max(0,e[k]-dt);
  if(!e.awake)return;
  // Brief stagger resistance prevents a single repeating ice arrow from
  // permanently disabling the hunt. Ice still buys a longer dodge window.
  dt*=e.frozen ? .4 : e.stun ? .65 : 1;
  const hot=e.hp<=e.max*.5,d=dist(player,e);
  if(r.warn){
   const w=r.warn;w.left-=dt;
   if(w.left>0)return;
   r.warn=null;r.strike={...w,age:0};
   r.rest=1.52-.08*r.rank-(hot?.35:0);
   sound(92,.23,'sawtooth',.043);
   for(const p of w.points)burst(p.x,p.y,'#ffae67',9);
   if(visible(e,player)&&w.points.some(p=>dist(player,p)<=w.radius))hurt(w.nova?27:22);
   return;
  }
  r.rest=Math.max(0,r.rest-dt);
  if(d>440||!visible(e,player))return;
  if(d>62){
   const k=Math.min(d-62,dt*(55+4*r.rank+(hot?29:0)))/d;
   moveO(e,(player.x-e.x)*k,(player.y-e.y)*k,17);
  }
  if(r.rest)return;
  // Snapshot each impact point at the start of the tell. Never home on a dodge.
  const nova=!!(r.cycle++%2)&&d<116,points=[nova?{x:e.x,y:e.y}:{x:player.x,y:player.y}];
  if(!nova&&hot)for(const side of [-1,1]){
   const p={x:player.x+side*IX*93,y:player.y+side*IY*93};
   if(clearAt(p.x,p.y,8)&&visible(e,p))points.push(p);
  }
  const duration=(nova?1.26:1.1)-r.rank*.038-(hot?.1:0);
  r.warn={points,nova,radius:nova?103:hot?55:48,left:duration,duration};
  sound(nova?380:640,.18,'triangle',.028);
 }
 function tick(dt){
  if(!live())return;
  session();
  if(r.room&&r.room!==Q4.spec)leave();
  if(r.phase==='waiting'){
   r.delay-=dt;
   if(r.delay<=0&&eligible()&&areaTime>=2&&!Q4.clear&&!G.Q64Infection?.state?.seeded
     &&!U4.expanded&&!enemies.some(e=>!e.dead&&dist(e,player)<76)){
    if(!begin())r.delay=.65;
   }
   return;
  }
  if(!r.entity)return;
  r.age+=dt;
  if(!r.active){if(r.age>=2.5)r.entity=null;return}
  if(r.phase==='fall'){
   if(r.age+1e-8<FALL)return;
   dt=Math.max(0,r.age-FALL);r.age=dt;r.phase='hunt';
   const e=r.entity;
   burst(e.x,e.y,'#ffb454',29);ring(e.x,e.y,'#ffe497',122,.48);
   sound(73,.39,'sawtooth',.055);sound(140,.42,'triangle',.056);
   if(!G.Q4J.state.reduce)shake=Math.max(shake,.22);
  }
  r.remaining=Math.max(0,r.remaining-dt);
  if(r.remaining<1e-8){r.remaining=0;settle(false)}
  else fight(dt);
 }
 const step=update;
 update=function(dt){
  const playing=mode==='play'&&!document.hidden;
  const result=step.apply(this,arguments);
  if(playing&&dt>0)tick(dt);
  return result;
 };
 // Pixel brush. All geometry is projected from the same points used by combat.
 const gold='#ffb449',ice='#8bfbff',hot='#ff6360',white='#fff7d4',ink='#140f26';
 function box(x,y,w,h,color){
  ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
 }
 function gleam(x,y,n,c){
  box(x-1,y-n,2,2*n,c);box(x-n*.72,y-1,n*1.44,2,c);box(x-2,y-2,4,4,white);
 }
 function ellipse(x,y,a,b,color,width=1,fill){
  ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,TAU);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
 }
 function warning(w,fire){
  const f=fire?w.age/.36:1-w.left/w.duration;
  for(const p of w.points){
   const [x,y]=pr(p.x,p.y),radius=w.radius*IZOOM;
   ctx.save();
   if(fire){
    ctx.globalAlpha=1-f;
    light(x,y-18,100,'#ff92268a');
    for(let j=-3;j<=3;j++){
     const h=(124-Math.abs(j)*22)*(1-f);
     box(x+j*6-3,y-h,6,h,j===0?white:Math.abs(j)===1?gold:'#ff5d49ba');
    }
    ellipse(x,y,radius,radius*ID,white,3,'#ff753462');
   }else{
    ellipse(x,y,radius,radius*ID,ink,5,'#df244a42');
    ellipse(x,y,radius,radius*ID,hot,2.5);
    ellipse(x,y,radius*f,radius*f*ID,white,2,'#ff814a39');
    for(let j=0;j<8;j++){
     const a=TAU*j/8;
     box(x+Math.cos(a)*radius-2,y+Math.sin(a)*radius*ID-2,5,5,white);
    }
    gleam(x,y,8,gold);
   }
   ctx.restore();
  }
 }
 // One half of the black-glass mask, reflected about the vertical spine.
 const mask=[
  'i','ig','iw','iwg','iwgo','igvi','iova..i','igviaig',
  'iwgvigw','wwggowgvi','gggvogvioi','ovvvvvviooi','vvvavvviii',
  'aaaaaaaavi','iiiiiiiivi','wwwwwwigvi','wvvwwigvi','wwwigovi',
  'wwigovvi','iiovvvi','aavvgi','vivgi','vigoi','wgoi','wgi','goi','gi','i'
 ];
 function visitor(x,y,e,t){
  const mad=e.hp<=e.max/2,blink=e.hit>.05,frost=e.frozen>0;
  const accent=frost?ice:mad?hot:gold;
  const color={i:ink,g:accent,w:blink?'#fff':white,o:frost?'#4a9bc1':'#dc503d',v:blink?'#fc9671':'#483168',a:mad?'#ef527a':'#509fcf'};
  const pulse=G.Q4J.state.reduce?0:Math.sin(t*3.1),stretch=2.6;
  ellipse(x,y,32,13,'#d7965149',1,'#140c1ecc');
  ellipse(x,y,21,8,accent,1.5);
  const cy=y-53+pulse*4;
  light(x,cy,84,accent+'60');
  ctx.save();ctx.translate(Math.round(x),Math.round(cy));
  ctx.scale(stretch,stretch);
  // Floating diamond shards, an aperture that opens when the hunt turns.
  function shard(px,py,n,slant){
   for(let j=-n;j<=n;j++){
    const half=Math.floor((n-Math.abs(j))*.38),u=px+Math.round(j*slant);
    box(u-half-1,py+j,half*2+3,1,ink);
    if(Math.abs(j)<n){
     box(u-half,py+j,half*2+1,1,color.o);
     box(u-half,py+j,half+1,1,j<0?white:accent);
    }
   }
  }
  for(const s of [-1,1]){
   ctx.save();ctx.scale(s,1);
   const spread=mad?3:0;
   shard(14+spread,-3+pulse*2,10,-.55);
   shard(19+spread,2-pulse,7,-.88);
   shard(12+spread,9+pulse,6,.34);
   shard(6,13-pulse,5,.14);
   for(let i=0;i<mask.length;i++){
    const row=mask[i];
    for(let j=0;j<row.length;j++)if(color[row[j]])box(j,i-15,1,1,color[row[j]]);
   }
   ctx.restore();
  }
  const pupil=e.awake?mad?hot:ice:gold;
  box(-2,0,4,4,ink);box(-1,-1,2,5,pupil);box(-1,0,1,2,white);
  if(e.marked>0){box(-3,-18,6,1,ice);box(-2,-17,4,1,ice)}
  ctx.restore();
  for(let i=0;i<6;i++){
   const a=i*TAU/6+t*.83;
   gleam(x+Math.cos(a)*55,cy+Math.sin(a)*31+Math.cos(a)*13,3+i%3,accent);
  }
 }
 function fall(x,y,f){
  const dir=x>VW*.5?1:-1,dx=dir*Math.min(VW*.52,360),dy=y+36;
  const p=f*(.6+.4*f),a=x-dx*(1-p),b=y-dy*(1-p);
  ellipse(x,y,39,23,gold,2,'#ff942b34');ellipse(x,y,39*(1-f),23*(1-f),white,1);
  for(let i=54;i>=0;i--){
   const t=i/55,u=a-dx*t*.58,v=b-dy*t*.58,w=(1-t)*12;
   box(u-w,v-w,2*w+2,2*w+2,'#ff57342a');
   box(u-w*.62,v-w*.62,w*1.24+1,w*1.24+1,i>21?'#e2583fa8':gold);
   box(u-w*.24,v-w*.24,w*.48+1,w*.48+1,white);
   if(i%4===0)gleam(u+Math.sin(i*37)*30,v+(i%7)*4,3+i%5,i%3?gold:ice);
  }
  light(a,b,75,'#ffb533b0');gleam(a,b,29,white);
 }
 function impact(x,y,t){
  const f=Math.min(1,t/.73);ctx.save();ctx.globalAlpha=1-f;
  light(x,y-17,140,'#ffb83bac');ellipse(x,y,12+135*f,7+79*f,white,3);
  for(let i=0;i<38;i++){
   const a=i*2.39996,d=(58+13*(i%8))*f,z=(33+i%6*16)*4*f*(1-f);
   const u=x+d*Math.cos(a),v=y+d*ID*Math.sin(a)-z;
   const c=[hot,gold,white,ice][i%4];box(u,v,3+i%4,4+i%6,c);
   if(i%5===0)gleam(u,v,8,c);
  }
  ctx.restore();
 }
 function field(){
  const e=r.entity,[x,y]=pr(e.x,e.y),t=r.age;
  ctx.save();

  if(r.phase==='hunt'){
   if(r.warn)warning(r.warn,false);
   if(r.strike)warning(r.strike,true);
   if(t<.73)impact(x,y,t);
   visitor(x,y+42*Math.max(0,1-t*3.7),e,t);
  }
  if(r.phase==='won'&&t<.73)impact(x,y-30,t);
  if(r.phase==='fled'&&t<.74){
   ctx.globalAlpha=1-t/.74;visitor(x+190*t,y-570*t*t,e,t);
  }
  ctx.restore();
 }
 const person=drawPerson;
 drawPerson=function(i,o,t,isPlayer){
  if(isPlayer&&r?.entity&&r.phase!=='fall'&&live()&&r.room===Q4.spec)field();
  return person.apply(this,arguments);
 };
 function readout(){
  const e=r.entity,t=r.age,portrait=VH>VW;
  const accent=r.phase==='fled'?ice:r.remaining<=6||r.warn?hot:gold;
  const cx=Math.round(VW/2),y=Math.round(VH*(portrait?.56:.74));
  const intro=r.phase==='hunt'&&t<2.3&&!r.warn,fighting=r.phase==='hunt'&&!intro;
  const title=r.phase==='fall'?'SAO BĂNG XÉ TRỜI':intro?headline:
   r.phase==='won'?'HẠ SAO BĂNG  +'+r.reward+' XU':r.phase==='fled'?'HẾT GIỜ · SAO BĂNG ĐÃ BAY ĐI':
   r.warn?(r.warn.nova?'LÙI KHỎI VÒNG':'NÉ VỆT ĐỎ'):e.awake?'SAO BĂNG':'ĐÁNH ĐỂ SĂN';
  const small=U4.touch&&!portrait&&VH<460;
  const size=portrait?18:small?14:16;
  ctx.save();
  ctx.font='bold '+size+(intro||r.phase==='fall'?'px Hem444, Arial, sans-serif':'px Arial, sans-serif');
  ctx.textBaseline='middle';ctx.textAlign='center';
  const limit=small?310:Math.min(390,VW-26),w=fighting?(portrait?260:227):Math.min(limit,Math.ceil(ctx.measureText(title).width)+(intro?92:46));
  const x=Math.round(cx-w/2),h=size+17;
  ctx.globalAlpha=r.active?1:Math.min(1,(2.5-t)*3);
  box(x-2,y-h/2+2,w+4,h-4,ink);box(x,y-h/2,w,h,'#100f1bf7');
  box(x,y-h/2,3,h,accent);box(x+w-3,y-h/2,3,h,accent);
  const [mx,my]=pr(e.x,e.y),[px,py]=pr(player.x,player.y);
  if(r.active&&(mx<26||mx>VW-26||my<85||my>VH-33)){
   // Keep the heading in the existing banner when an auto-route leaves the visitor behind.
   ctx.save();ctx.translate(x+16,y-2);ctx.rotate(Math.atan2(my-py,mx-px));
   ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-6,7);ctx.lineTo(-3,0);ctx.lineTo(-6,-7);
   ctx.closePath();ctx.fillStyle=accent;ctx.fill();ctx.restore();
  }else gleam(x+16,y-2,8,accent);
  ctx.fillStyle=white;ctx.fillText(title,cx+(r.active&&r.phase==='hunt'?-16:6),y-2,w-(r.phase==='hunt'?87:38));
  if(r.phase==='hunt'){
   ctx.textAlign='right';ctx.fillStyle=accent;
   ctx.fillText(Math.ceil(r.remaining)+'s',x+w-11,y-2);
   box(x+7,y+h/2-6,w-14,4,'#4e3647');
   box(x+7,y+h/2-6,(w-14)*e.hp/e.max,4,e.frozen?ice:accent);
   for(let i=1;i<8;i++)box(x+7+(w-14)*i/8,y+h/2-6,1,4,ink);
  }
  ctx.restore();
 }
 const paint=draw;
 draw=function(){
  const result=paint.apply(this,arguments);
  if(r?.entity&&live()&&r.room===Q4.spec){
   // Keep the streak in the sky, in front of rooftops. The visitor itself
   // is painted below the hero so a close attack never hides the player.
   if(r.phase==='fall'){
    ctx.save();fall(...pr(r.entity.x,r.entity.y),r.age/FALL);ctx.restore();
   }
   if(!U4.expanded)readout();
  }
  return result;
 };
 G.Q64Meteor={get active(){return !!r?.active&&r.room===Q4.spec&&ordinary()},get state(){return r},force:begin};
})();
