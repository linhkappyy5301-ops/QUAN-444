// The mission book owns unlocks & loadouts. Combat never writes those balances.
// Slot indices follow the HUD and the game's original cooldown clock (U = 0).
(()=>{
 'use strict';
 const G=globalThis;
 const native=[
  ['Đột kích Huyết Sắt','Giáng Trảo'],
  ['Triệu hồi dị thể','Đổi dị thể'],
  ['Thạch Anh Trắng','Đổi tinh thể'],
  ['Ẩn mình','Xuyên ảnh'],
  ['Lên đèn','Gọi xác'],
  ['Mất Sóng','Siết Bóng'],['Chừa chỗ','Cắn bóng'],['Bè cho anh','Đàn rơi'],['Trăng giả','Tòa tháp'],['Hú sao băng','Sóng thạch']
 ];
 const base=(hero,index)=>native[hero]?.[index]||'';
 const samples=Object.freeze(Object.fromEntries([
  ['mom','Sóng ngầm','Sóng',26,8,150,'#a6ed95','Đẩy lùi và làm choáng quái xung quanh.'],
  ['randen','Siết mồi','Siết mồi',24,8,280,'#72e8d2','Trói địch tới 2,5 giây. Gây thêm 25% sát thương khi dấu còn sáng.'],
  ['meteor','Sao rơi','Sao rơi',34,12,350,'#ffc369','Giáng sao trúng địch gần nhất, gây sát thương lan.'],
  ['thanchet','Gặt hồn','Gặt hồn',30,10,230,'#cec1ff','Ưu tiên địch yếu máu. Hạ bằng chiêu này hồi 18 HP.'],
  ['hoa','Nở rộ','Nở rộ',28,10,165,'#ff7498','Hút 5 HP từ mỗi mục tiêu trúng đòn, tối đa 15 HP.']
 ].map(([sample,name,short,cost,cd,range,tone,desc])=>
  [sample,Object.freeze({sample,name,short,cost,cd,range,tone,desc})])));
 // The guided intro teaches Duy's actual rush even on a late-game replay.
 const locked=(hero,i)=>i===1&&(!!G.Q80Training?.active||!G.Q82?.hasSecond(hero));
 function sample(hero,i){
  if(G.Q80Training?.active||locked(hero,i))return null;
  const key=G.Q82?.equipped(hero,i);
  return typeof key==='string'&&Object.hasOwn(samples,key)?samples[key]:null;
 }
 // Linh and Dũng normally use I to switch and U to cast the selection.
 // With U replaced, I casts the current selection then advances on success.
 const cycle=(hero,i)=>i===1&&(hero===1||hero===2)&&!locked(hero,1)&&!sample(hero,1)
  &&(G.Q18Book?.id(hero,1)??'original')==='original'
  &&(!!sample(hero,0)||(G.Q18Book?.id(hero,0)??'original')!=='original');
 const eligible=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&
  !Q4.spec?.practice&&!G.Q59Tap?.active&&!G.Q76Beat?.training&&!G.Q80Training?.active&&!G.Q444StreetHub?.active;
 function record(i,s){
  // 9.9.9d: Duy dạng quái trả bằng máu; mọi lần ra chiêu thật đều tính. Chỉ bỏ qua nút đổi (Linh/Dũng, cost 0).
  if(!eligible()||s.cost===0&&active!==0)return;
  G.Q82?.event('skill',i);
  if(s.sample)G.Q82?.event('sample',s.sample);
 }
 function strike(e,n,ranged){
  const hp=e.hp;
  // Follow the same weak-point, cover, score, boss & kill pipeline as a
  // regular attack. Only ranged specimens reach a flyer at full altitude.
  if(e===boss)hitBoss(n,true);
  else hitEnemy(e,n,true,ranged?{vx:e.x-player.x,vy:e.y-player.y}:undefined);
  return e.hp<hp;
 }
 function heal(p,n){
  const add=Math.min(p.maxhp-p.hp,n);
  if(add<=0)return;
  p.hp+=add;hudAt=0;
  G.Q4J?.num(player.x,player.y,82,'+'+Math.ceil(add)+' HP','#8cf3c5');
 }
 function cast(s,p,spend){
  const id=s.sample;
  const ranged=id==='meteor'||id==='randen'||id==='thanchet';
  const list=targets(player,s.range).filter(e=>!e.hide&&!e.lwSpawn&&e.hp>0&&
    (ranged||G.Q80Combat.reachable(e,true)));
  if(!list.length){toast(s.name+' · Không có địch trong tầm');return false}
  const fraction=e=>e.hp/(e.max||e.maxhp||e.hp);
  const t=id==='thanchet'?list.reduce((a,b)=>fraction(a)<fraction(b)?a:b):list[0];
  const at=ranged?{x:t.x,y:t.y,z:t.z||0}:{x:player.x,y:player.y,z:0};
  const atk=p.atk*(over>0?1.16:1);
  spend();
  if(id==='mom'){
   for(const e of list){
    if(!strike(e,atk*1.44,false)||e.dead)continue;
    const big=e===boss||e.meteor64;
    e.stun=Math.max(e.stun||0,big ? .42 : 1.45);
    if(!big){
     const k=36/Math.max(1,dist(e,player));
     moveO(e,(e.x-player.x)*k,(e.y-player.y)*k,14);
    }
   }
  }else if(id==='randen'){
   if(strike(t,atk*1.68,true)&&!t.dead){
    t.stun=Math.max(t.stun||0,(t===boss||t.meteor64) ? .65 : 2.5);
    t.marked=Math.max(t.marked||0,3.5);
   }
  }else if(id==='meteor'){
   const splash=list.filter(e=>e!==t&&dist(e,t)<105&&visible(t,e));
   strike(t,atk*2.8,true);
   for(const e of splash)if(!e.dead)strike(e,atk*1.35,true);
   ring(at.x,at.y,G.Q59FX?.cosmetic?.(active)?.[0]||s.tone,105,.46);
  }else if(id==='thanchet'){
   if(strike(t,atk*(fraction(t)<=.35?3.8:1.9),true)&&t.dead)heal(p,18);
  }else if(id==='hoa'){
   let count=0;
   for(const e of list)if(strike(e,atk*1.27,false))count++;
   heal(p,Math.min(3,count)*5);
  }
  G.Q59FX?.specimen(s,at);
  burst(at.x,at.y,G.Q59FX?.cosmetic?.(active)?.[0]||s.tone,12);
  return true;
 }
 // Effects are queued by the existing hit clock. No DOM overlays or
 // independent timers. The reduced-motion path supplies a static phase.
 function paint(e,k){
  const id=e.spec.sample,tone=G.Q59FX?.cosmetic?.(e.i)?.[0]||e.spec.tone,turn=Math.PI*2,rise=(1-(1-k)**3);
  const line=(color,w)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()};
  const blade=(x,y,w,h,a)=>{
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(w,1);ctx.lineTo(0,h*.48);ctx.lineTo(-w,1);
   ctx.closePath();ctx.fillStyle=tone;ctx.fill();
   ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(-w,1);ctx.lineTo(0,h*.48);
   ctx.fillStyle='#31172799';ctx.fill();ctx.restore();
  };
  ctx.scale(IZOOM,IZOOM);
  if(id==='mom'){
   const r=rise*146;
   for(let j=0;j<2;j++){
    ctx.beginPath();ctx.ellipse(0,0,r*(1-j*.18),r*ID*(1-j*.18),0,0,turn);
    line(j?tone:'#ddffd6',4-2*j);
   }
   for(let j=0;j<12;j++){
    const a=j*turn/12;
    blade(Math.cos(a)*r,Math.sin(a)*r*ID,4,4+(1-k)*30,a*.13);
   }
  }else if(id==='randen'){
   for(let j=0;j<3;j++){
    ctx.beginPath();ctx.ellipse(0,-15-12*j,31-rise*11,10,j%2?.25:-.25,k*4,k*4+5.6);
    line('#152539',6);line(tone,2.5);
   }
   blade(18,-43,5,11,.65);
  }else if(id==='meteor'){
   const reach=164*(1-rise);
   ctx.beginPath();ctx.moveTo(56,-24-reach);ctx.lineTo(1,-14);
   line(tone,8);line('#fff3cb',2.5);
   for(let j=0;j<8;j++){
    const a=j*turn/8+.15;
    blade(rise*67*Math.sin(a),-22-rise*49*Math.cos(a),5,(j%2?15:22)*(1-k)+5,a);
   }
  }else if(id==='thanchet'){
   ctx.translate(0,-28);ctx.rotate(k*1.6-.9);
   ctx.beginPath();ctx.arc(0,0,44,-2.8,1.1);
   ctx.quadraticCurveTo(42,-38,-42,-14);
   ctx.fillStyle=tone;ctx.fill();line('#faf6ff',1.5);
   blade(12,1,3,47,.63);
  }else if(id==='hoa'){
   for(let j=0;j<10;j++){
    const a=j*turn/10+k*.5,r=(j%2?116:88)*(1-.75*k);
    blade(r*Math.sin(a),-22-r*ID*Math.cos(a),6,16,a+Math.PI);
   }
  }
 }
 G.Q82Combat=Object.freeze({base,samples,locked,sample,cycle,cast,record,paint});
})();
