// Quận 444 · Áp lực từ hạng C. Keep the simulation clock, dodge windows,
// allied cooldowns and telegraphed flight paths independent of enemy haste.
(()=>{
 'use strict';
 const G=globalThis;
 const table=LD_RANKS.map((rank,i)=>{
  const n=Math.max(0,i-2),pace=1.38**n;
  // Keep heavy hits survivable, even before the equipment damage reduction.
  // A perfect counter still hits much harder than an ordinary armour break.
  return Object.freeze({rank,force:pace,pace,recovery:pace,cap:.36+n*.073,breaker:1/1.31**n});
 });
 const profile=rank=>table[LD_RANKS.indexOf(rank)]||table[0];
 const challenge=q4Challenge,rows=new WeakMap();
 const practice=()=>G.Q80Training?.active||G.Q76Beat?.training;
 const current=()=>mode==='play'&&!practice()&&challenge()?profile(ldContract.rank):table[0];
 // S admits three chosen tiers. Apply the captain's shortfall to all party
 // attacks, including support and counter damage on either armour setting.
 const penalties=Array.from({length:3},(_,tiers)=>Array.from({length:6},(_,stats)=>
  Object.freeze({
   dealt:[1,.7,.45][tiers]*.92**stats,
   received:1+.16*tiers+.05*stats,
   extraCap:.04*tiers+.015*stats
  })));
 function readiness(i){
  const p=G.QRank992?.progress(i);
  if(!p)return penalties[0][0];
  return penalties[5-Math.max(3,p.count)][5-Math.max(0,Math.floor(p.stats))];
 }
 const dealt=()=>current().rank==='S'?readiness(chosen).dealt:1;
 G.QPressure992=Object.freeze({profile,readiness,dealt,breakScale:()=>current().breaker});
 q4Challenge=function(){
  const c=challenge();
  if(!c||practice())return c;
  const p=profile(c.rank);
  if(p.force===1)return c;
  const load=c.rank==='S'?readiness(chosen):penalties[0][0];
  if(!rows.has(c))rows.set(c,new Map());
  const cache=rows.get(c);
  if(cache.has(load))return cache.get(load);
  // q4Recovery only adds the bonus to the one normal tick. Scale their
  // sum. Do not change q4Scale, enemy HP, or the rate of story events.
  const row={...c,force:c.force*p.force*load.received,cap:Math.min(.82,p.cap+c.cap-.36+load.extraCap),
   recovery:(100+c.recovery)*p.recovery-100};
  cache.set(load,row);
  return row;
 };

 // Preserve shot range. The native swept collision handles walls and hits
 // even in a slow frame. A point-blank shot never gets an instant speedup.
 const fastShots=new WeakSet();
 function accelerateShot(q,pace){
  if(!q.enemy||!(q.life>0)||fastShots.has(q))return;
  fastShots.add(q);
  const v=Math.hypot(q.vx,q.vy);
  if(!v)return;
  const f=Math.max(1,Math.min(pace,(dist(q,player)-23)/(.245*v)));
  q.vx*=f;q.vy*=f;q.life/=f;
 }

 const move=moveO;
 moveO=function(o,dx,dy,r){
  if(o===player||!o||o.dead||o.lwSpawn>0||o.stun>0||o.frozen>0||o.qWarn||o.c80?.hold||
     o.jump||o.dash||o.ferry?.dash||o.ferry?.cast||o.bite64||o.cast||
     o.qAI&&o.qState!=='idle'||o.st&&!['move','track','idle'].includes(o.st)||
     o!==boss&&!enemies.includes(o)&&!o.meteor64||
     r===14&&o.dem==null||Math.abs(dx)+Math.abs(dy)>14)return move.apply(this,arguments);
  const p=current();
  if(p.pace===1)return move.apply(this,arguments);
  const d=Math.hypot(dx,dy);
  if(!d)return move.apply(this,arguments);
  // Clamp approach at contact and check collision every six world units.
  // Retreating and flanking still have the full movement budget.
  const toward=dx*(player.x-o.x)+dy*(player.y-o.y)>0;
  const gain=toward?Math.max(1,Math.min(p.pace,(dist(o,player)-26)/d)):p.pace;
  const steps=Math.ceil(d*gain/6);
  for(let k=0;k<steps;k++)move.call(this,o,dx*gain/steps,dy*gain/steps,r);
 };

 const warnings=new WeakSet();
 function bossClock(b,p,dt){
  if(!b?.awake||b.dead||b.stun>0||b.frozen>0||b.dash||b.jump||b.hide)return;
  const extra=dt*(p.recovery-1);
  if(b.action==='warn'){
   // Original radial attack announces for .85 s. Keep at least half a
   // second at S, with the same aim and exact telegraph.
   if(b.timer>.41)b.timer=Math.max(.41,b.timer-extra);
   return;
  }
  if(!b.ferry&&b.action!=='song')return;
  let busy=false;
  for(const f of G.Q4B.fx){
   if(f.caster!==b||f.done)continue;
   busy=true;
   if(f.hot||!f.dmg||f.t<=.54||f.follow||f.aim||f.go&&!b.ferry||warnings.has(f))continue;
   // Only standalone, nontracking strikes. Preserve the end of tracking,
   // delayed callbacks, the boss landing and every active hitbox.
   warnings.add(f);
   const cut=Math.min(f.t-.54,.095*(p.pace-1));
   f.t-=cut;f.t0-=cut;
   if(b.ferry?.cast===f)b.ferry.wait-=cut;
  }
  if(busy)return;
  // Native q4Recovery has already accelerated resting song bosses.
  if(b.ferry){
   if(!b.ferry.dash&&!b.ferry.cast&&b.ferry.wait>0)b.ferry.wait-=extra;
  }else if(b.st==='act'&&b.t>0)b.t-=extra;
 }
 const recover=q4Recovery;
 q4Recovery=function(dt,c){
  const p=current();
  if(p.pace>1&&dt>0&&player){
   for(const q of projectiles)accelerateShot(q,p.pace);
   for(const e of enemies){
    // Short ordinary flinches should not permanently stun-lock at S.
    // Freeze and deliberate crowd-control skills retain their full duration.
    if(e.dead||e.frozen>0||e.lwSpawn>0||e.c80?.hold)continue;
    if(e.stun>0&&e.stun<=.18)e.stun=Math.max(0,e.stun-dt*(p.recovery-1));
   }
   bossClock(boss,p,dt);
  }
  return recover.apply(this,arguments);
 };
})();
