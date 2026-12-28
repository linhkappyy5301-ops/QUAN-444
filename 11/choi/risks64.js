// QUẬN 444 · Đổi máu lấy sức, thay phim và cung thủ tầm xa.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.Q64Risks||!G.Q59FX||!G.Q444Next)return;
 const tuning=Object.freeze({transform:12,rush:6,claw:8,bonus:1.25,shots:Infinity,reload:2.2,duyATK:26,linhHP:78,linhATK:32});
 // Set base values once, before the selector, reset() and the ordinary +7/+2
 // upgrade path. Later memory picks and room transitions keep their own numbers.
 chars[0].atk=tuning.duyATK;
 Object.assign(chars[2],{hp:tuning.linhHP,atk:tuning.linhATK});
 const practice=()=>!!G.Q59Tap?.active;
 const beast=()=>active===0&&over>0;
 const price=i=>!practice()&&beast()&&!G.Q82Combat?.locked(active,i)?(i===0?tuning.rush:i===1?tuning.claw:0):0;
 function affordable(c,cost){
  if(!cost||c.hp>=cost+1)return true;
  toast('Cần ít nhất '+(cost+1)+' HP');
  return false;
 }
 function pay(c,cost,key){
  // This is a cast cost. Do not consume a shield, invoke hurt(), or break a
  // clean-room streak. The successful action owns the only debit.
  const before=c.hp;
  c.hp=Math.max(1,before-cost);
  G.Q1393HP?.record(c,before,key);
  G.Q4J?.num(player.x,player.y,81,'−'+cost+' HP','#ff9b86');
  hudAt=0;
 }
 const evolve=overload;
 overload=function(){
  const c=party[active];
  const cost=mode==='play'&&c&&active===0&&!practice()&&over<=0&&charge>=100&&combatHits>=4?tuning.transform:0;
  if(cost&&!affordable(c,cost))return false;
  const result=evolve.apply(this,arguments);
  if(cost&&over>0)pay(c,cost,'Q');
  return result;
 };
 for(const id of ['transform','tult'])if($(id)?.onclick===evolve)$(id).onclick=overload;
 // All input paths, including the public useSkill API, run through this gate.
 const cast=G.Q59FX.skill;
 G.Q59FX.skill=function(i,perform){
  const c=party[active],cost=mode==='play'&&c?price(i):0;
  if(cost&&!affordable(c,cost))return false;
  const moving=active===0&&typeof U4!=='undefined'&&!!U4.path;
  const ok=cast.apply(this,arguments);
  if(ok&&cost)pay(c,cost,i===0?'U':'I');
  if(ok&&moving&&!U4.path)G.Q60Quick?.interrupted?.();
  return ok;
 };
 // Apply the multiplier at damage time. This also covers delayed rush hits,
 // without mutating attack stats or amplifying summons and other support.
 const mobHit=hitEnemy,bossHit=hitBoss;
 const damage=(n,own)=>own&&beast()?n*tuning.bonus:n;
 hitEnemy=function(e,n,own=true){return mobHit.call(this,e,damage(n,own),own)};
 hitBoss=function(n,own=true){return bossHit.call(this,damage(n,own),own)};

 // elapsed is the game's combat clock. Pause freezes it, slow motion slows it,
 // and moving to another room does not reset it.
 let owner,ammo,readyAt;
 function refill(){owner=party[1];ammo=tuning.shots;readyAt=0}
 function film(){
  if(owner!==party[1]||readyAt&&elapsed+1e-7>=readyAt)refill();
  return ammo;
 }
 const build=buildParty;
 buildParty=function(){
  if(practice()||owner!==party[1])refill();
  return build.apply(this,arguments);
 };
 const beginAttack=attack;
 attack=function(){
  if(active===1&&mode==='play'&&!film())return;
  return beginAttack.apply(this,arguments);
 };
 // Called by living-world at contact, only after the camera actually fired.
 function shot(i){
  if(mode!=='play'||i!==1||active!==1||!film())return;
  if(!--ammo)readyAt=elapsed+tuning.reload;
  hudAt=0;
 }
 function reloadLeft(){return film()?0:Math.max(0,readyAt-elapsed)}
 function caption(){
  if(film())return typeof U4!=='undefined'&&U4.touch?'CHỤP':'CHỤP LIÊN TỤC';
  return 'NẠP '+(Math.ceil(reloadLeft()*10)/10).toFixed(1).replace('.',',')+'s';
 }

 const info=u4SkillInfo;
 u4SkillInfo=function(id){
  const d=info.apply(this,arguments);
  if(!d)return d;
  if(id==='attack'&&active===0)d.rows.push('Tự áp sát địch gần nhất khi đứng trên mặt đất.');
  if(id==='attack'&&active===1)d.rows.push('Chụp liên tục, không cần nạp phim');
  if(active===0&&id==='over'){
   d.rows[1]=EVOTIME+' s · Đòn thường ×2,25 · Tốc độ ×1,16';
   if(!practice())d.rows.push((duyForm994(0)?.name||'Hóa quái')+' −12 HP · Chiêu 1 −6 HP'+(G.Q82Combat?.locked(0,1)?'':' · Chiêu 2 −8 HP'));
  }
  if(id==='attack'&&beast()){
   const atk=Math.round(party[0].atk*(1+buffs.length*.19)*1.8*tuning.bonus);
   d.rows[0]='Sát thương '+atk+' · '+chars[0].evolution+' ×2,25';
  }
  return d;
 };
 const render=updateHUD;
 updateHUD=function(){
  const result=render.apply(this,arguments);
  if(!player||!party[active])return result;
  const camera=active===1,attackKey=$('u4attack'),pc=$('heroStatus');
  const label=camera?caption():active===3?(over>0?(G.Q995Jet?.worn()?'SIÊU THANH':'ÉN CHỚP'):'PHI DAO'):active===4?'THẢ BƯỚM':active===5?'NANH '+(G.QGhost?.marks||0)+'/3':'ĐÁNH';
  const sub=attackKey?.querySelector('small');
  if(sub&&sub.textContent!==label)sub.textContent=label;
  if(attackKey){
   attackKey.classList.toggle('reloading64',camera&&!film());
   attackKey.setAttribute('aria-label',camera||active>=3?label:'Đánh');
  }
  pc?.classList.toggle('film64',camera);
  if(camera&&pc)pc.textContent=pc.textContent.replace(' HP',' HP · '+label);
  if(active===0&&!practice()&&over<=0&&charge>=100&&combatHits>=4){
   const low=party[0].hp<tuning.transform+1,action=duyForm994(0)?.upper;
   $('transform').textContent=low?'Q · CẦN 13 HP':'Q · '+(action||'HÓA QUÁI')+' −12 HP';
   const q=$('u4over')?.querySelector('small');
   if(q)q.textContent=low?'CẦN 13':action||'−12 HP';
   // Keep the HP charge legible beside the fill gauge on a narrow screen.
   if(action&&$('u4name'))$('u4name').textContent=action+(low?' · CẦN 13 HP':' · −12 HP');
  }
  if(beast())$('transform').textContent=(duyForm994(0)?.upper||'QUÁI')+' ×2,25 · '+Math.ceil(over)+'s';
  for(let i=0;i<2;i++){
   const b=$('q4skill'+i),cost=price(i);
   if(!b)continue;
   const text=cost?(party[0].hp<cost+1?'Cần '+(cost+1):'−'+cost)+' HP':'';
   if(b.dataset.blood64!==text){
    b.dataset.blood64=text;
    b.setAttribute('aria-label',cost?G.Q444Next.skillSpec(i).name+' · '+text:
     i?(G.Q82Combat?.locked(active,1)?'Chiêu 2 đang khóa':'Kỹ năng phụ I hoặc V'):'Kỹ năng đặc biệt U hoặc R');
   }
  }
  return result;
 };
 G.Q64Risks=Object.freeze({tuning,price,shot,get ammo(){return film()},get reload(){return reloadLeft()}});
})();
