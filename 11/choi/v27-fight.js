// QUẬN 444 · Chiếc ghế đỏ & bàn phím sứ. One physics clock for notes, hit tests,
// sprites and the two timing windows. The live contract owns health and score.
(()=>{
'use strict';
const G=globalThis,D=document,N=G.Q444Next,notes=G.Q27Notes;
if(!N||G.Q27Fight)return;
const {abs,min,max,cos,sin,hypot,PI}=Math,TAU=2*PI,B=.625,LIFT=4*B;
const sat=f=>max(0,min(1,f)),ease=f=>sat(f)**2*(3-2*sat(f)),dec=(x,dt)=>x-dt>1e-8?x-dt:0;
const pos=o=>({x:o.x,y:o.y}),rose='#ff669c',jade='#91e9d4',ink='#1c100c',bone='#ffebbe',brass='#d6a65b';
const doc=id=>D.getElementById(id),reduced=()=>!!(G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still'));
const hero=()=>active===6?'hong':active===7?'khoi':null;
const live=()=>!!(mode==='play'&&player&&party[active]?.hp>0&&hero());
const atk=()=>party[active].atk*(1+buffs.length*.19);
const level=j=>clamp(G.Q999?.level?.(active,j)||1,1,5);
const boost=j=>G.Q999?.skillMul?.(active,j)||1;
const seconds=(j,t)=>t*(1-.05*(level(j)-1));
const locked=j=>j===1&&!G.Q82?.hasSecond(active);
const ready=()=>charge>=100&&combatHits>=4&&over<=0;
const available=e=>e&&!e.dead&&!e.hide&&e.hp>0&&!e.lwSpawn&&!e.c80?.buried;
const heavy=e=>e===boss||e.meteor64||e.dem!=null;
const around=(o,r)=>targets(o,r).filter(available);
const side=(o,e)=>IX*(e.x-o.x)+IY*(e.y-o.y)<0?-1:1;
function axis(o,e){
 const d=e&&dist(o,e);
 if(d>.0001)return {x:(e.x-o.x)/d,y:(e.y-o.y)/d};
 // A zero component is valid. Falling back one axis at a time deflects
 // untargeted shots after a dash or after the previous enemy disappears.
 const x=player.dx||0,y=player.dy||0,len=hypot(x,y);
 if(len>.0001&&(IX*x+IY*y)*player.face>=0)return {x:x/len,y:y/len};
 return {x:IX*player.face,y:IY*player.face};
}
function toward(o,v,r){return {x:o.x+v.x*r,y:o.y+v.y*r}}
function stopAt(o,v,r){
 let p=pos(o);
 for(let j=1;j<=Math.ceil(r/10);j++){
   let n=toward(o,v,min(r,j*10));if(!clearAt(n.x,n.y,2))break;p=n;
 }
 return p;
}
function touches(a,b,e,r){
 const x=b.x-a.x,y=b.y-a.y,l=x*x+y*y;
 const u=l?sat(((e.x-a.x)*x+(e.y-a.y)*y)/l):0;
 const p={x:a.x+u*x,y:a.y+u*y};
 return dist(e,p)<r+(e===boss?32:0)&&visible(p,e);
}
function damage(e,n,stun=0,own=true,ranged=false,from=player){
 if(mode!=='play'||!available(e))return false;
 const hp=e.hp;
 if(e===boss)hitBoss(n,own);
 else hitEnemy(e,n,own,ranged?{vx:e.x-from.x,vy:e.y-from.y}:undefined);
 if(!(e.hp<hp))return false;
 if(stun&&!e.dead)e.stun=max(e.stun||0,stun*(heavy(e)?.28:1));
 return true;
}
function heal(n){
 const c=party[active],delta=min(c.maxhp-c.hp,n);
 if(delta<=0||c.hp<=0)return;
 c.hp+=delta;hudAt=0;
 G.Q4J?.num?.(player.x,player.y,81,'+'+delta+' HP',jade);
}
// State never leaves the current room. A swap, death, retry or new mission
// cannot bring a chair, a pending impact or an airborne player into a new map.
let s=null,aids=[];
const valid=()=>!!(s&&s.actor===player&&s.member===party[active]&&s.map===Q4.R&&s.id===hero()&&s.contract===ldContract);
function reset(){
 if(s?.flight&&s.actor){Object.assign(s.actor,{z:0,vz:0,jumps:0,ground:true})}
 s=null;aids.length=0;notes?.hush();
}
function get(){
 if(!valid()){
  reset();
  if(!hero()||!player)return null;
  // The HUD and both guest puppets share the engine's transformation clock.
  // A room reset between two paints must not show a stale mask or jaw.
  s={actor:player,member:party[active],map:Q4.R,contract:ldContract,id:hero(),t:0,beat:0,get power(){return over},flight:0,height:0,wings:0,bite:0,flash:0,action:'',next:0,last:-1,
    on:0,flowCD:0,chair:null,post:null,echo:0,promises:0,encore:false,coda:0,pad:null,drops:[],fx:[],shots:[]};
 }
 return s;
}
Q4.onEnter.push(reset);
function fx(kind,o,life,extra={}){s.fx.push({kind,...pos(o),age:0,life,...extra})}
function pose(k,span=.25){
 s.action=k;s.start=s.t;s.span=span;s.flash=1;player.attack=span;
 G.Q27Team?.cast?.(k);
}
function tone(start,end,len=.13,vol=.03,type='triangle',wait=0){
 const a=audio();if(mute||!a||D.hidden)return;
 vol*=G.Q140Mix?.side(a,'lead')??1;
 const o=a.createOscillator(),m=a.createGain(),now=a.currentTime+wait;
 o.type=type;o.frequency.setValueAtTime(start,now);o.frequency.exponentialRampToValueAtTime(end,now+len);
 m.gain.setValueAtTime(.0001,now);m.gain.exponentialRampToValueAtTime(vol,now+.007);
 m.gain.exponentialRampToValueAtTime(.0001,now+len);o.connect(m);m.connect(a.destination);
 o.onended=()=>{o.disconnect();m.disconnect()};o.start(now);o.stop(now+len+.005);
}
function chime(hz){tone(hz,hz*.986,.37,.082,'sine');tone(hz*2.63,hz*2.6,.08,.026,'sine')}
function snap(){tone(216,30,.19,.034,'sawtooth');tone(110,36,.38,.124,'sine')}
function audio(){const c=G.Q4Music?._M?.ctx;return c?.state==='running'?c:typeof ac!=='undefined'&&ac?.state==='running'?ac:null}
function sung(k,yes=false){if(!mute)notes?.fx(k,over>0,yes)}
// Crossfade the backing score while BRINGHEAVENTOYOU plays. Never persist a volume change.
const score=G.Q444Score,baseLevel=score?.level;
if(baseLevel)score.level=function(){
 const v=baseLevel.apply(this,arguments);return notes?.playing&&live()&&active===7&&!D.hidden?v*.078:v;
};
function voice(){
 if(!notes||!live()||active!==7||D.hidden||mute){if(notes?.playing)notes.hush();return}
 const clock=audio();if(!clock)return;
 if(!notes.playing){notes.resume(clock);s.next=max(s.next,Math.ceil((s.t-.04)/B))}
 const level=baseLevel?baseLevel.call(score):.46;
 notes.mute(false,min(.6,level*1.12));
 if(s.t+.066>=s.next*B){notes.schedule(s.next,max(0,s.next*B-s.t),over>0);s.next++}
}
D.addEventListener('visibilitychange',()=>{if(D.hidden)notes?.hush()});
// Tempo bonuses are awarded once per beat and never to automatic hold-repeat.
function accent(repeat){
 const i=Math.round(s.beat);
 if(repeat||s.last===i||abs(s.t-i*B)>.114)return false;
 s.last=i;s.on++;if(over<=0)gainCharge(10);
 fx('chord',player,.32,{z:s.height});return true;
}
function shoot(kind,origin,foe,n,pierce,echo=false,reverse=false){
 const dir=axis(origin,foe);if(reverse){dir.x*=-1;dir.y*=-1}
 const z=echo?14:(kind==='rain'?G.Q27Scale.hong*.46:36)+(player.z||0);
 s.shots.push({kind,...pos(origin),dir,n,pierce,echo,z,z0:z,age:0,left:echo?380:525,
    seen:new Set(),aim:reverse?null:foe,length:max(50,foe?dist(origin,foe):250)});
}
function advance(f,dt){
 const step=min(f.left,dt*(f.kind==='rain'?595:710)),a=pos(f),n=Math.ceil(step/10);
 for(let j=0;j<n;j++){
  let p=toward(f,f.dir,step/n);if(!clearAt(p.x,p.y,2))return false;
  f.x=p.x;f.y=p.y;
 }
 f.left-=step;f.age+=dt;
 const u=sat((525-f.left)/f.length);
 f.z=f.z0+((f.aim?.z||0)+30-f.z0)*u+(f.kind==='rain'?sin(u*PI)*32:0);
 for(const e of around(a,step+43)){
  if(f.seen.has(e)||!touches(a,f,e,f.echo?19:26))continue;
  f.seen.add(e);
  if(damage(e,f.n,0,true,true,a)){
   fx(f.kind==='rain'?'drip':'thump',e,.26,{z:(e.z||0)+25});
   if(!f.pierce)return false;
  }
 }
 return f.left>0;
}
function jab(repeat=false){
 const c=party[active];
 if(atkCD>.001||player.dash>0||c.energy<5)return false;
 const t=around(player,500)[0],p=over>0;
 if(!t&&repeat)return false;
 get();if(t)player.face=side(player,t);
 c.energy-=5;pose('j',.195);
 const base=basicPeriod95(c)*.84;
 if(s.id==='hong'){
   atkCD=base*(p?.68:1);
   shoot('rain',player,t,atk()*(p?1.25:.96),p);
   tone(460,1060,.105,.046);
 }else{
   const good=accent(repeat);atkCD=base*(s.flight?.87:1);
   const mult=(p?1.32:1)*(good?1.42:1);
   if(t&&dist(player,t)<103&&damage(t,atk()*.72*mult,good?.28:.13))fx('thump',t,.29,{z:30});
   shoot('bass',player,t,atk()*.91*mult,p||s.flight>0);sung('j',good);
 }
 return true;
}
function bite(a,b,r,scale=1.0,boosted=true){
 const power=over>0;
 s.bite=1;s.bitAt=s.t;
 const n=atk()*(power?3.42:2.46)*scale*(boosted?boost(1):1);
 for(const e of around(a,dist(a,b)+r)){
   if(touches(a,b,e,r))damage(e,n,.58);
 }
 fx('maw',a,.49,{end:pos(b),r,power});
 snap();
}
const within=()=>s.chair&&s.chair.age>=3-1e-7&&s.chair.age<=4+1e-7;
function returnChair(){
 const a=pos(player),b=s.chair,due=within(),r=87;
 if(!clearAt(b.x,b.y,16)){s.chair=null;toast('Ghế đã bị dời');return}
 player.x=b.x;player.y=b.y;player.vx=player.vy=player.dash=0;player.inv=max(player.inv,.44);
 if(typeof u4Cancel==='function')u4Cancel();
 if(typeof U4!=='undefined')U4.step=null;
 s.chair=null;s.post=pos(b);s.echo=1.45;
 const path=visible(a,b);
 for(const e of around(b,dist(a,b)+r)){
  if(!touches(path?a:b,b,e,r))continue;
  if(!heavy(e)){
   let d=dist(e,b),delta=max(0,d-44),steps=Math.ceil(delta/8);
   if(steps){let x=(b.x-e.x)*delta/d/steps,y=(b.y-e.y)*delta/d/steps;
    for(let i=0;i<steps;i++)moveO(e,x,y,16)}
  }
  damage(e,atk()*.79*boost(0),.62);
 }
 fx('recall',a,.44,{end:pos(b),good:due});tone(164,830,.22,.09);
 if(!due)return;
 s.promises++;chime(785);tone(987,984,.27,.064,'sine',.104);
 const nativeI=!locked(1)&&!G.Q82Combat?.sample(active,1);
 if(nativeI)N.state.cool[1]=0;
 if(s.promises>=3){
  s.promises=0;s.encore=charge>=100||over>0;
  charge=100;combatHits=max(combatHits,4);
  toast(s.encore?'Lần há miệng sau cắn hai lần!':'Ba lần đúng hẹn · Đầy phép');
 }else toast('Đúng hẹn '+s.promises+'/3'+(nativeI?' · Cắn quanh ghế ngay!':''));
}
function hongSkill(i){
 if(!i){
   if(s.chair)return returnChair();
   s.chair={...pos(player),age:0};s.echo=0;chime(262);tone(315,87,.14,.064);return;
 }
 const power=over>0;
 if(s.chair){
   const v=axis(player,s.chair),b=stopAt(player,v,dist(player,s.chair));player.face=side(player,s.chair);
   bite(player,b,power?95:61);
 }else if(s.echo>0){
   bite(s.post,s.post,power?196:147,1.26);s.echo=0;
 }else{
   const t=around(player,power?272:220)[0],v=axis(player,t);
   if(t)player.face=side(player,t);
   bite(player,stopAt(player,v,power?214:139),51);
 }
}
function khoiSkill(i){
 const p=over>0,good=accent(false);
 if(!i)s.pad={...pos(player),start:Math.floor(s.beat),n:atk()*(.66+(good?.4:0))*boost(0)};
 else{
   const t=around(player,485)[0],q=t||stopAt(player,axis(player,null),210);
   if(t)player.face=side(player,t);
   const drop=a=>s.drops.push({...pos(a),age:0,power:p,n:atk()*(p?4.16:2.75)*(good?1.35:1)*boost(1)});
   drop(q);if(p&&s.pad&&dist(q,s.pad)>80)drop(s.pad);
 }
 sung(i?'i':'u',good);
}
function spec(i=0){
 const id=hero(),p=over>0;
 if(!id)return null;
 const sample=G.Q82Combat?.sample(active,i);
 if(sample)return {...sample,cd:seconds(i,sample.cd)};
 const back=id==='hong'&&valid()&&s.chair;
 const chairCD=N.state.cool[0]>.001&&valid()&&s.lastChairCD?s.lastChairCD:back?seconds(0,p?1.2:2.9):.28;
 let o=id==='hong'?[
   {name:back?'Trở về':'Chừa chỗ',short:back?'Về ghế':'Đặt ghế',cost:back?0:14,cd:chairCD,
    desc:back?'Kéo địch về ghế. Khi đèn thứ tư sáng, về đúng hẹn để hồi Cắn bóng.':'Đặt ghế rồi nhấn lại để trở về. Đủ ba lần đúng hẹn nạp đầy phép.'},
   {name:'Cắn bóng',short:'Cắn',cost:20,cd:seconds(1,p?.92:2.35),desc:'Cắn dọc đường về ghế. Trong 1,45 giây sau khi trở về sẽ cắn thành vòng.'}
 ]:[
   {name:'Bè cho anh',short:'Đặt bè',cost:16,cd:seconds(0,B*(p?5:7)),desc:'Bàn phím đánh phụ bốn phách. Đứng gần để hồi máu.'},
   {name:'Đàn rơi',short:'Đàn rơi',cost:22,cd:seconds(1,B*(p?4:6)),desc:'Sau một phách, đàn ống nện vào vùng đã đánh dấu. Mặt nạ gọi thêm đàn tại bè ở xa.'}
 ];
 const a=o[i];
 if(locked(i))return {...a,cost:0,cd:0,locked:true,desc:'Mở tại Xưởng Sắt → Nâng chiêu'};
 return a;
}
function skill(i){
 get();const a=spec(i),c=party[active];
 if(a.locked){toast('Mở chiêu thứ hai ở Xưởng Sắt');return false}
 if(N.state.cool[i]>.001||player.dash>0)return false;
 if(c.energy<a.cost){toast('Thiếu năng lượng');return false}
 function pay(){N.state.cool[i]=a.cd;c.energy-=a.cost;pose(i?'i':'u',i?.32:.24)}
 if(a.sample){
   if(!G.Q82Combat.cast(a,c,pay))return false;
 }else{
   pay();
   if(s.id==='hong'){
    if(!i)s.lastChairCD=a.cd;
    hongSkill(i)
   }else khoiSkill(i);
 }
 G.Q82Combat?.record?.(i,a);G.Q75?.action?.('skill',active);G.Q59Verbs?.refresh();
 return true;
}
function transform(){
 if(!ready())return false;
 get();charge=combatHits=0;
 const mask=active===7;
 over=mask?16*B:6;
 if(!G.Q82Combat?.sample(active,1))N.state.cool[1]=0;
 if(mask&&!G.Q82Combat?.sample(active,0))N.state.cool[0]=0;
 player.inv=max(player.inv,.62);pose('q',.54);
 if(mask){
   s.wings=max(.34,s.wings);sung('q',true);
   fx('chord',player,.62,{z:s.height});
   for(const e of around(player,168))damage(e,atk()*1.52,.42);
 }else{
   bite(player,player,160,1,false);chime(523);
   if(s.encore){s.coda=.44;s.codaAt=pos(s.chair||s.post||player);s.encore=false}
 }
 G.Q75?.action?.('evolve',active);
 return true;
}
function launch(){
 get();if(active!==7||s.flowCD>.001||s.flight>0)return false;
 const c=party[active];if(c.energy<18){toast('Flow State · Cần 18 EN');return false}
 c.energy-=18;s.flight=LIFT;s.flowCD=8;s.startZ=player.z||0;
 s.wings=max(.16,s.wings);
 pose('l',.38);sung('l',accent(false));
 fx('lift',player,.55);
 player.dash=0;player.jumps=2;player.ground=false;player.vz=0;
 if(!G.Q59Tap?.active&&ldAccepted&&!ldRewarded&&ldContract)G.Q82?.event?.("skill");
 return true;
}
function act(k){
 if(!live())return false;
 if(k==='j')return jab();
 if(k==='k')return dash();
 if(k==='q')return transform();
 if(k==='l')return launch();
 if(k==='u'||k==='i')return skill(+('i'===k));
 return false;
}
function support(i){
 if(mode!=='play'||!player||!(i===6||i===7))return false;
 const h=i===6,r=h?210:175,from=pos(player);
 const l=around(player,r);
 if(h){
  for(const e of l)damage(e,party[6].atk*1.92,.84,false,true);
  snap();
 }else{
  for(const e of l)damage(e,party[7].atk*1.14,.45,false,true);
  heal(16);chime(659);tone(988,988,.22,.07,'sine',.116);
 }
 aids.push({kind:h?'maw':'pad',...from,end:from,r,age:0,life:h?.49:.93,actor:player});
 return true;
}
function airborne(dt){
 const phase=LIFT-s.flight,rise=ease(phase/.32),fall=ease(s.flight/.37);
 s.wings=max(over>0?.57:0,fall*ease((phase+.13)/.34));
 s.height=fall*((69+(reduced()?0:4*sin(phase*PI/B)))*rise+s.startZ*(1-rise));
 const p=player;
 p.z=s.height/(IZ*IZOOM);p.vz=580*dt;
 p.jumps=s.flight?2:0;p.ground=!s.flight;
 if(!s.flight){p.vz=0;fx('lift',player,.38)}
}
function pulse(i){
 const a=s.pad;if(!a||i<=a.start||i>a.start+4)return;
 const t=around(a,380)[0],p=over>0;
 shoot('bass',a,t,a.n*(p?1.35:1),p,true);
 if(p)shoot('bass',a,t,a.n,true,true,true);
 if(dist(player,a)<=120&&visible(player,a))heal(4);
 fx('chord',a,.36,{z:-12});
 if(i===a.start+4)s.pad=null;
}
function step(dt){
 if(!s)return;
 const i=Math.floor(s.beat),p=over;
 s.t+=dt;s.beat=s.t/B;
 s.flash=s.span?sat(1-(s.t-s.start)/s.span):0;
 s.bite=s.bitAt==null?0:sat(1-(s.t-s.bitAt)/.48);
 s.fx=s.fx.filter(f=>(f.age+=dt)<f.life);
 if(s.id==='khoi'){
   s.flowCD=dec(s.flowCD,dt);voice();
   if(i!==Math.floor(s.beat))pulse(i+1);
   if(s.flight>0){s.flight=dec(s.flight,dt);airborne(dt)}
   else s.wings=p?min(ease((10-p+.1)/.46),ease(p/.43))*(.57+.4*ease((p-8.8)/.6)):0;
   s.drops=s.drops.filter(f=>{
     f.age+=dt;
     if(!f.hit&&f.age>=B){
       f.hit=true;sung('hit');
       for(const e of around(f,f.power?180:135))damage(e,f.n,.7,true,true,f);
     }
     return f.age<2*B;
   });
 }else{
   s.echo=dec(s.echo,dt);
   if(s.chair){
     const old=s.chair.age;s.chair.age+=dt;
     for(let j=1;j<4;j++)if(old<j&&s.chair.age>=j)chime([262,330,392,659][j]);
   }
   if(s.coda&&(s.coda=dec(s.coda,dt))<=0){
     bite(s.codaAt,s.codaAt,160,1,false);chime(658);
   }
 }
 s.shots=s.shots.filter(f=>advance(f,dt));
}
const oldUpdate=update,oldDash=dash,oldAttack=attack,oldJump=jump,oldOver=overload,oldPace=pace72;
attack=function(held=false){
 if(!live())return oldAttack.apply(this,arguments);
 if(G.Q13Feel?.lateJab(held))return false;
 return jab(held);
};
overload=function(){return live()?transform():oldOver.apply(this,arguments)};
dash=function(){
 if(!live())return oldDash.apply(this,arguments);
 get();const before=dashCD;
 oldDash.apply(this,arguments);
 if(before>0||dashCD<=0)return false;
 pose('k',.17);
 if(active===7)sung('k');else tone(320,90,.16,.054);
 return true;
};
jump=function(){if(live()&&valid()&&s.flight>0)return;return oldJump.apply(this,arguments)};
pace72=function(){return oldPace.apply(this,arguments)*(valid()&&s.flight>0?1.32:1)};
update=function(dt){
 if(!valid()&&s)reset();
 if(live()){
   get();step(dt);
   if(mode!=='play')return;
 }else if(notes?.playing)notes.hush();
 if(aids.length&&mode==='play')aids=aids.filter(f=>f.actor===player&&(f.age+=dt)<f.life);
 // Native enemy hit stop can delay the district clock. Keep these two
 // rhythm kits' recovery and power on the same clock as the audible bells.
 const before=live()?s:null,old0=N.state.cool[0],old1=N.state.cool[1],oldPower=over;
 const r=oldUpdate.apply(this,arguments);
 if(valid()){
   if(before===s){
    for(let i=0;i<2;i++){
      const n=i?old1:old0;
      if(n>0&&N.state.cool[i]>0&&N.state.cool[i]<=n&&!G.Q82Combat?.sample(active,i))
        N.state.cool[i]=min(N.state.cool[i],dec(n,dt));
    }
    if(oldPower>0&&over>0&&over<=oldPower)over=dec(oldPower,dt);
   }
   if(s.flight>0){player.z=s.height/(IZ*IZOOM);player.vz=0;player.ground=false;player.jumps=2}
   hud();
 }
 return r;
};
// Thirty-two-pixel ink shapes and the old red stool are projected from the
// world-space hit volumes. Paint inside the native map's depth queue.
const c=ctx;
function poly(points,fill,edge,width=1){
 c.beginPath();c.moveTo(points[0],points[1]);
 for(let j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
 if(fill){c.closePath();c.fillStyle=fill;c.fill()}
 if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke()}
}
function oval(x,y,w,h,line,fill,width=1.3){
 c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
 if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
}
function point(x,y,r,col){
 poly([x,y-r*1.8,x+r*.28,y-r*.32,x+r,y,x+r*.27,y+r*.34,x,y+r*1.8,x-r*.28,y+r*.31,x-r,y,x-r*.27,y-r*.36],col);
}
function floor(o,r,edge,fill,w){
 const [x,y]=pr(o.x,o.y);oval(x,y,r*IZOOM,r*ID*IZOOM,edge,fill,w);
}
function diamonds(x,y,count,good,tone){
 c.save();c.translate(x,y);
 for(let j=0;j<4;j++){
  const q=(j-1.5)*10;
  poly([q-3.8,0,q,-4,q+3.8,0,q,4],j<count?good?bone:tone:ink,ink,2.35);
  poly([q-3.7,0,q,-3.8,q+3.7,0,q,3.8,q-3.7,0],null,j<count?tone:'#b19668',1.1)
 }
 c.restore();
}
function chair(a){
 const [x,y]=pr(a.x,a.y),[u,v]=pr(player.x,player.y),yes=within();
 c.save();
 if(visible(a,player)&&hypot(u-x,v-y)>40){
  c.setLineDash([6,6]);c.lineDashOffset=reduced()?0:-16*s.t;
  poly([x,y,u,v],null,yes?'#fff1cf':'#ff6a9f9e',yes?2.6:1.3);c.setLineDash([]);
 }
 c.translate(x,y);
 c.save();c.scale(.67,.67);
 oval(0,0,24,6,yes?bone:rose,'#190c11cf',yes?2:1.5);
 poly([-11,-22,10,-22,14,0,9,0,6,-10,-6,-10,-9,0,-14,0],'#ae2a1a',ink,1.5);
 poly([-11,-21,-8,-24,9,-24,13,-21,10,-18,-11,-18],'#df4a30',ink,1.4);
 poly([-8,-22,7,-22],null,'#f7ae73');poly([-11,-17,-13,-3],null,'#fb633d',1.4);
 c.fillStyle='#501019';c.fillRect(-7,-17,13,4);
 c.restore();
 diamonds(0,-26,min(4,1+Math.floor(a.age)),yes,rose);
 if(yes)point(0,-40,4.5,bone);
 c.restore();
}
function pad(o,q){
 const [x,y]=pr(o.x,o.y),v=abs(sin(PI*q));
 c.save();floor(o,o.r||120,'#85d8c991','#182e2626');
 oval(x,y,54,13,brass,'#140f09e9',2);
 for(let i=-6;i<=6;i++){
  const z=1-(i/7)**2,b=x+i*7.4;
  const lit=((i+6)%4===Math.floor(q)%4);
  poly([b-3,y-z*10,b+3,y-z*10,b+4,y+z*8,b-3,y+z*8],lit?jade:'#ecd5a0',ink,.9);
  if(i%3){c.fillStyle=ink;c.fillRect(b-4,y-z*10,3,z*10)}
 }
 oval(x,y,59+v*6,15+v*5,'#bfffe1c0');c.restore();
}
function maw(f){
 const [a,b]=pr(f.x,f.y),[x,y]=pr(f.end.x,f.end.y),p=f.age/f.life;
 const w=hypot(x-a,y-b),k=1-ease((p-.73)/.27);
 const size=sin(PI*sat(p*1.8)),h=reduced()?17:14+size*34;
 const many=clamp(Math.ceil((w+f.r*1.2)/12),10,45),length=w+f.r*1.45;
 c.save();c.globalAlpha*=k;
 if(w<3)floor(f,f.r,rose,'#b019433e',1.8);
 c.translate((a+x)*.5,(b+y)*.5);c.rotate(Math.atan2(y-b,x-a));
 c.translate(0,-8);
 oval(0,0,length*.51,h*.79,rose,'#320820d8',2);
 for(let v of [1,-1])for(let i=0;i<many;i++){
  const u=(i+(v===1?.32:.75))/many,l=(u-.5)*length;
  const side=Math.sqrt(max(0,1-(u*2-1)**2)),dy=h*side*v*.82;
  const gap=length/many*.47,spike=side*(i%4===2?1.25:.93)*(13+4*abs(sin(i*7)));
  poly([l-gap,dy+4*v,l-gap,dy,l+2,dy-spike*v,l+gap,dy,l+gap,dy+4*v],bone,ink,1.4);
  poly([l-gap,dy+4*v,l,dy+6*v,l+gap,dy+4*v],null,i%4?rose:'#fff3cf',2.5);
 }
 c.restore();
}
function shot(f){
 const [x,y]=pr(f.x,f.y,f.z),[a,b]=pr(f.x-16*f.dir.x,f.y-16*f.dir.y,f.z);
 c.save();c.translate(x,y);c.rotate(Math.atan2(y-b,x-a));
 if(f.kind==='rain'){
  poly([-17,0,1,-5,6,-2,6,2,1,5],rose,ink,2);poly([-9,-.5,2,-3,4,0],bone);
  if(f.pierce)point(3,0,4,bone);
 }else{
  const u=f.echo?.63:1;c.scale(u,u);
  for(let i=0;i<3;i++){
   c.beginPath();c.arc(-5-i*7,0,11+i*4,-1.02,1.02);
   c.lineWidth=4.4;c.strokeStyle=ink;c.stroke();
   c.lineWidth=2.5;c.strokeStyle=f.pierce?jade:bone;c.stroke();
  }
  point(-2,0,f.pierce?5:3,f.pierce?bone:jade);
 }
 c.restore();
}
function effect(f){
 if(f.kind==='maw')return maw(f);
 const p=f.age/f.life,[x,y]=pr(f.x,f.y),v=reduced()?.7:p;
 c.save();
 c.globalAlpha*=1-p*p;
 if(f.kind==='pad')pad(f,p*4);
 else if(f.kind==='recall'){
  const [a,b]=pr(f.end.x,f.end.y);
  poly([x,y-14,a,b-14],null,ink,6);
  poly([x,y-14,a,b-14],null,rose,3.3);
  poly([x,y-14,a,b-14],null,bone,1);
  for(let i=1;i<=5;i++)point(x+(a-x)*i/6,y+(b-y)*i/6-14,i%2?4:7,bone);
 }else if(f.kind==='lift'||f.kind==='chord'){
  const z=y-(f.z||0)-(f.kind==='lift'?0:25);
  oval(x,z,25+61*v,6+13*v,jade,null,2);
  for(let i=0;i<9;i++){
   const a=TAU*i/9;
   point(x+(30+v*30)*cos(a),z-9+15*sin(a)-v*(32+17*sin(i*13)),3.4,i%3?bone:jade);
  }
 }else{
  for(let i=0;i<6;i++){
   const a=TAU*i/6;
   point(x+(7+v*14)*cos(a),y-f.z+(8+v*19)*sin(a),3.7,i%2?bone:f.kind==='drip'?rose:jade);
  }
 }
 c.restore();
}
function marker(){
 const [x,y]=pr(player.x,player.y),q=s.beat%1;
 if(s.id==='hong'){
   if(s.echo>0&&s.post)floor(s.post,over>0?196:147,'#ff6a9996','#ff457711');
   if(s.chair){
    diamonds(x,y+19,min(4,1+Math.floor(s.chair.age)),within(),rose);
    for(let i=0;i<3;i++)oval(x+(i-1)*7,y+27,2,2,ink,i<s.promises?rose:'#7d604d');
   }
 }else{
   c.save();c.translate(x,y+20);
   for(let i=0;i<4;i++){
    const l=(i-1.5)*13,b=i===(Math.floor(s.beat)%4);
    c.fillStyle=ink;c.fillRect(l-6,-3,12,8);c.fillStyle=b?jade:'#a37c48';
    c.fillRect(l-5,b?-3:0,10,b?7:3);
   }
   c.fillStyle=abs(q-.5)>.32?bone:'#41ab97';c.fillRect(-25,6,50*q,1.9);
   if(s.flight>0){
    const h=s.height;
    poly([0,-20,0,-20-h],null,'#abc7a577',1.25);
    for(let i=-1;i<=1;i+=2)point(i*14*sin(s.t*3)+i*13,-24-h*((s.t*1.7+i*.27+1)%1),2.15,bone);
   }
   c.restore()
 }
}
const previousQueue=G.h77queue;
G.h77queue=function(add){
 previousQueue?.apply(this,arguments);
 const addTo=(a,fn,z=0)=>add(a.x-IY*z,a.y+IX*z,fn);
 for(const a of aids)if(a.actor===player)addTo(a,()=>effect(a),3);
 if(!valid())return;
 if(s.chair)addTo(s.chair,()=>chair(s.chair),-5);
 if(s.pad)addTo(s.pad,()=>pad(s.pad,s.beat),-3);
 for(const d of s.drops)addTo(d,()=>{
   const [x,y]=pr(d.x,d.y);
   c.save();floor(d,d.power?180:135,d.power?jade:brass,'#32180e2a',1.4);
   c.translate(x,y);c.scale(.82,.78);c.globalAlpha*=.93;
   G.Q27Organ?.(c,0,0,.8,d.age,'drop',d.power);c.restore()
 },5);
 for(const f of s.fx)addTo(f,()=>effect(f),7);
 for(const f of s.shots)addTo(f,()=>shot(f),12);
 addTo(player,marker,24);
};
const style=D.createElement('style');
style.textContent=`
#app #viewport #u4 #q4skills #flow27[hidden]{display:none!important}
#app #viewport #u4 #q4skills #flow27:not([hidden]){
 position:absolute!important;top:0!important;right:calc(100% + 8px)!important;left:auto!important;
 min-width:0!important;width:74px!important;max-width:74px!important;height:100%!important;padding:3px!important;
 display:flex!important;align-items:center;justify-content:center;gap:2px;
 border:1px solid #bd9a64!important;box-shadow:inset 0 0 0 2px #191109,inset 0 0 0 3px #9176488a!important;
 background:var(--grain444,none),linear-gradient(150deg,#34463b,#18130c)!important;
 color:#91e9d4;pointer-events:auto;touch-action:none;cursor:pointer;
}
#app #viewport #u4 #q4skills #flow27 svg{width:26px;height:30px;flex-shrink:0;pointer-events:none}
#app #viewport #u4 #q4skills #flow27 span{font:clamp(13px,1.6vw,17px)/1 DeMoc16,sans-serif!important;color:#ffdc93;pointer-events:none}
#app #viewport #u4 #q4skills #flow27:disabled{filter:grayscale(.5)}
body.u4touch #app #viewport #u4 #q4skills #flow27:not([hidden]){
 right:152px!important;top:auto!important;bottom:128px!important;
 height:56px!important;width:50px!important;flex-direction:column;gap:0;
 border-radius:14px!important;box-sizing:border-box;
}`;
D.head.appendChild(style);
const wing=D.createElement('button');
wing.type='button';wing.id='flow27';wing.hidden=true;wing.setAttribute('aria-keyshortcuts','L');
wing.title='Flow State · L · 18 EN · Bay bốn phách, tăng tốc và đánh xuyên hàng.';
wing.setAttribute('aria-label',wing.title);
wing.innerHTML='<svg viewBox="0 0 36 31" aria-hidden="true"><path fill="#ffebbe" d="M1 3L15 12V16L4 11ZM35 3L21 12V16L32 11ZM4 13L15 18V21L7 19ZM32 13L21 18V21L29 19ZM7 21L15 23V26L10 25ZM29 21L21 23V26L26 25Z"/><path fill="#94e3d0" d="M18 2L21 14 18 29 15 14Z"/></svg><span>L</span>';
doc('q4skills').appendChild(wing);
wing.onclick=e=>{e.preventDefault();e.stopPropagation();act('l')};
G.addEventListener('keydown',e=>{
 if(!live()||active!==7||e.ctrlKey||e.metaKey||e.altKey||U4.expanded||e.key.toLowerCase()!=='l')return;
 if(e.isComposing||D.hidden||G.Q444StreetHub?.active||e.target?.closest?.('input,textarea,select,[contenteditable],dialog[open]'))return;
 e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)act('l');
},true);
function hud(){
 const show=live()&&active===7;
 if(wing.hidden===show)wing.hidden=!show;
 if(!live())return;
 if(show){
  const state=valid()?s:null,cd=state?.flowCD||0,flight=state?.flight||0;
  const disabled=cd>.001||party[active].energy<18;
  if(wing.disabled!==disabled)wing.disabled=disabled;
  const a=flight>0?Math.ceil(flight/B)+' ♫':cd>.001?Math.ceil(cd)+'s':U4.touch?'Bay':'L · Bay';
  if(wing.lastChild.textContent!==a)wing.lastChild.textContent=a;
 }
 const b=doc('u4over'),p=doc('transform'),name=show?'Bring Heaven to You':'Há miệng',short=show?'MẶT NẠ':'HÁ MIỆNG';
 if(b){
  if(b.getAttribute('aria-label')!==name)b.setAttribute('aria-label',name);
  const u=b.querySelector('small');if(ready()&&u&&u.textContent!==short)u.textContent=short;
  if(over>0){const k=sat(over/(show?10:6));b.style.setProperty('--cd',1-k);doc('u4stat')?.style.setProperty('--chg',k*100+'%')}
 }
 if(p&&ready()&&p.textContent!=='Q · '+short)p.textContent='Q · '+short;
}
const oldHUD=updateHUD,oldInfo=u4SkillInfo;
updateHUD=function(){
 const r=oldHUD.apply(this,arguments);
 if(notes?.playing&&(!live()||active!==7||mute))notes.hush();
 hud();return r
};
u4SkillInfo=function(key){
 if(!hero())return oldInfo.apply(this,arguments);
 const kh=active===7,he=kh?'Phỉ Thúy':'Pháp sư';
 if(key==='attack')return {he,name:kh?'Đấm bass':'Mưa ngược',rows:[
  'Tầm 500 · 5 EN · Giữ J để tự đánh.',
  kh?'Bấm đúng phách để tăng sát thương và nạp lực.':'Tia mưa hồng xuyên địch khi mở hàm.',
  kh?'L · Flow State · Bay bốn phách.':'Đặt ghế, bấm lại khi đèn thứ tư sáng.'
 ]};
 if(key==='over')return {he,name:kh?'Bring Heaven to You':'Há miệng',rows:[
  'Nạp đầy lực và đánh trúng bốn lần.',
  kh?'Đeo mặt nạ 16 phách, đấm xuyên và đánh bè hai phía.':'Mở hàm sáu giây. Hồi Cắn bóng và tăng tầm.',
  kh?'Đàn rơi nện thêm tại bàn phím ở xa.':'Ba hẹn đúng giờ nạp đầy phép.'
 ]};
 return oldInfo.apply(this,arguments);
};
const oldLoad=loadLevel;
loadLevel=function(){reset();return oldLoad.apply(this,arguments)};
const oldPause=pause;
pause=function(){notes?.hush();return oldPause.apply(this,arguments)};
const oldMute=toggleMute;
toggleMute=function(){const r=oldMute.apply(this,arguments);if(mute)notes?.hush();return r};
G.Q27Fight=Object.freeze({spec,act,support,reset,get state(){return valid()?s:null}});
})();
