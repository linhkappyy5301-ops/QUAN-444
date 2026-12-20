// Quận 444 · Luyện chiêu. The same descriptions feed the tree and preview.
// Tier and side are zero-based. A missing choice must never default to the left.
(()=>{
 'use strict';
 const G=globalThis;
 const pair=(a,b,c,d)=>[{name:a,desc:b},{name:c,desc:d}];
 const trees=[
  [ // Lê Duy
   pair('Xé thịt','Đòn đánh thường của Duy gây thêm 16% sát thương.',
        'Lao vồ','Khi đứng trên đất, đòn thường tự lao tới địch xa hơn 60 đơn vị.'),
   pair('Bộc phá','Đòn thứ ba trong chuỗi đánh thường mạnh thêm 45%.',
        'Da sắt','Đòn thứ ba đánh trúng giúp Duy miễn sát thương trong 0,4 giây.'),
   pair('Dấu răng','Đòn trúng trực tiếp từ U hoặc I gây thêm 35% sát thương.',
        'Chớp nhoáng','Giảm 25% thời gian hồi chiêu U và I.'),
   pair('Hút máu','Hồi 14 HP với mỗi địch bị hạ trực tiếp bằng U hoặc I, kể cả cú lao tới.',
        'Lì đòn','Khi máu dưới 50%, Duy nhận ít hơn 22% sát thương từ địch.'),
   pair('Quái tính','Trong dạng Quái, Duy gây thêm 35% sát thương.',
        'Kết liễu','Đánh địch còn tối đa 35% máu gây thêm 48% sát thương.')
  ],
  [ // Khứa Dũng
   pair('Ống kính thép','Đòn chụp ảnh gây thêm 18% sát thương.',
        'Tiết kiệm pin','Mỗi ảnh chụp trúng địch hồi 3 EN.'),
   pair('Chớp nhanh','Giảm 35% thời gian chờ giữa hai lần quét bằng E.',
        'Né sau máy','Quét trúng địch bằng E giúp Dũng miễn sát thương trong 0,4 giây.'),
   pair('Phim dài','Dị thể Dũng triệu hồi ở lại thêm 3 giây.',
        'Ảnh hộ thân','Dùng chiêu tốn EN tạo khiên đỡ 1 đòn trong 3 giây.'),
   pair('Phơi sáng','Dũng gây thêm 28% sát thương lên địch đã bị đánh dấu.',
        'Rửa ảnh','Dũng tự hạ một địch có dấu sẽ hồi 10 HP.'),
   pair('Bầy săn','Khi có dị thể triệu hồi, đồng đội và dị thể hỗ trợ đánh mạnh hơn 75%.',
        'Chụp đôi','Khi có dị thể triệu hồi, Dũng gây thêm 38% sát thương.')
  ],
  [ // Phương Linh
   pair('Dây cung mới','Mũi tên gây thêm 18% sát thương.',
        'Liên xạ','Rút ngắn 18% thời gian hồi đòn bắn thường.'),
   pair('Nhắm xa','Gây thêm 28% sát thương khi đánh địch cách Linh ít nhất 180 đơn vị.',
        'Giáp pha lê','Linh nhận ít hơn 16% sát thương từ địch.'),
   pair('Vỡ băng','Linh gây thêm 40% sát thương lên mục tiêu đang đóng băng.',
        'Phản quang','Linh gây thêm 28% sát thương khi đang có khiên.'),
   pair('Suối ngọc','Dùng chiêu tốn EN hồi 10 HP cho Linh.',
        'Đổi pha','Giảm 24% thời gian hồi chiêu U và I.'),
   pair('Sương giá','Cứ 3 mũi tên trúng cùng địch sẽ đóng băng 1,5 giây, với trùm là 0,6 giây.',
        'Trăng khuyết','Mỗi mũi tên trúng địch rút ngắn 0,6 giây chờ U và I.')
  ],
  [ // Thiện Tori
   pair('Mài dao','Thiện gây thêm 14% sát thương.',
        'Phi liên hoàn','Rút ngắn 18% thời gian hồi đòn phi dao.'),
   pair('Điểm huyệt','Gây thêm 27% sát thương lên địch có dấu dao hoặc dấu quét.',
        'Tĩnh tâm','Đánh trúng địch có dấu hồi 4 EN.'),
   pair('Nhẹ tay','Hoàn 8 EN sau mỗi lần dùng chiêu tốn EN.',
        'Vụt sáng','Giảm 23% thời gian hồi chiêu U và I.'),
   pair('Truy kích','Gây thêm 36% sát thương lên địch còn tối đa 40% máu.',
        'Thu dao','Thiện tự hạ địch có dấu sẽ hồi 12 HP.'),
   pair('Chim điện','Trong 3 giây sau khi dùng U, Thiện gây thêm 42% sát thương.',
        'Bóng chớp','Dùng I thành công giúp Thiện miễn sát thương trong 1,5 giây.')
  ],
  [ // Lâm Di Khang
   pair('Cánh lửa','Khang gây thêm 15% sát thương.',
        'Mưa bướm','Rút ngắn 18% thời gian hồi đòn phóng bướm.'),
   pair('Bùa lửa','Khang gây thêm 30% sát thương lên địch đang dính bướm.',
        'Bùa hộ thân','Khang nhận ít hơn 16% sát thương từ địch.'),
   pair('Đèn dầu','U gây thêm 42% sát thương trực tiếp.',
        'Đèn hồi hồn','Dùng U thành công hồi 12 HP cho Khang.'),
   pair('Mượn xác','Đòn đánh của xác sống do Khang gọi mạnh hơn 90%.',
        'Trả vía','Khi có xác sống hỗ trợ, Khang nhận ít hơn 32% sát thương từ địch.'),
   pair('Lửa chuyền','Đánh trúng địch dính bướm rút ngắn 0,7 giây chờ U và I.',
        'Hóa tro','Mỗi địch Khang tự hạ khi còn dính bướm hồi 12 HP.')
  ],
  [ // Dacol
   pair('Nanh bén','Dacol gây thêm 15% sát thương.',
        'Nhịp đôi','Rút ngắn 18% thời gian hồi đòn Nanh Bạc.'),
   pair('Cắn sâu','Mỗi dấu Nanh Bạc đang giữ tăng 9% sát thương, tối đa 27%.',
        'Lặng sóng','Dacol nhận ít hơn 16% sát thương từ địch.'),
   pair('Thu âm ngược','Hoàn 8 EN sau mỗi lần dùng chiêu tốn EN.',
        'Đảo phách','Giảm 23% thời gian hồi chiêu U và I.'),
   pair('Siết cổ','Siết Bóng đủ 3 dấu gây thêm 60% sát thương.',
        'Nhả bóng','Mỗi dấu được dùng khi Siết Bóng hồi 6 HP.'),
   pair('Ẩn sát','Đánh khi đang ẩn thân gây thêm 50% sát thương.',
        'Dư âm','Dùng I thành công tạo khiên đỡ 1 đòn trong 4 giây.')
  ]
 ];
 const choice=(i,k)=>G.Q78Phong?.choice?.(i,k)??-1;
 const left=k=>choice(active,k)===0, right=k=>choice(active,k)===1;
 const live=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&player&&party[active]?.hp>0&&
  !Q4.spec?.practice&&!G.Q59Tap?.active&&!G.Q76Beat?.training&&!G.Q80Training?.active&&!G.Q444StreetHub?.active;
 const ready=i=>active===i&&live();
 const q=G.Q444Next.state;
 let scope=null,thunderUntil=-1;
 const rushes=new WeakMap(),arrows=new WeakMap();
 Q4.onEnter.push(()=>{thunderUntil=-1});
 function heal(p,amount){
  if(p.hp<=0||p.hp>=p.maxhp||amount<=0)return;
  const n=Math.min(amount,p.maxhp-p.hp);
  p.hp+=n;hudAt=0;
  G.Q4J?.num(player.x,player.y,88,'+'+Math.ceil(n)+' HP','#96f6bd');
  if(!G.Q4J?.state?.reduce)ring(player.x,player.y,'#96f6bd',35,.24);
 }
 function restore(p,amount){p.energy=Math.min(100,p.energy+amount);hudAt=0}
 function recover(seconds){
  for(let i=0;i<2;i++)q.cool[i]=Math.max(0,q.cool[i]-seconds);
 }
 // Contact can happen later than the cast. Only the original rush may
 // produce the U kill, never a support kill while the player is moving.
 function during(context,perform){
  const saved=scope;scope=context;
  try{return perform()}finally{scope=saved}
 }
 function rush(r,perform){
  const c=rushes.get(r);rushes.delete(r);
  return during(c?.p===party[active]&&c?.actor===player&&active===0?c:null,perform);
 }
 const cast=G.Q59FX.skill;
 G.Q59FX.skill=function(index,perform,spec){
  if(!live()||!spec?.cost)return cast.apply(this,arguments);
  const i=active,p=party[i],context={i,p,index,actor:player,kills:0};
  const oldRush=q.rush,oldLeap=G.Q999?.leapToken;
  if(i===4&&index===0)context.tags=new Set([...enemies,boss].filter(e=>e?.curse72>0));
  if(i===5){
   context.bind=index===1&&!spec.sample;
   context.marks=G.QGhost.marks;
  }
  const ok=cast.call(this,index,()=>during(context,perform),spec);
  if(!ok||i!==active||p!==party[i]||p.hp<=0)return ok;
  if(i===0){
   if(q.rush&&q.rush!==oldRush)rushes.set(q.rush,{...context,delayed:true});
   const leap=G.Q999?.leapToken; // 9.9.9: Giáng Trảo chạm đất sau khi ra chiêu
   if(leap&&leap!==oldLeap)rushes.set(leap,{...context,delayed:true});
   if(right(2))q.cool[index]*=.75;
   // Native transformation costs are debited by cast() before this heal.
   if(context.kills)heal(p,14*context.kills);
  }else if(i===1){
   if(left(2)&&q.ally&&!spec.sample)q.ally.left+=3;
   if(right(2))shield=Math.max(shield,3);
  }else if(i===2){
   if(left(3))heal(p,10);
   if(right(3))q.cool[index]*=.76;
  }else if(i===3||i===5){
   if(left(2))restore(p,8);
   if(right(2))q.cool[index]*=.77;
   if(i===3){
    if(left(4)&&index===0)thunderUntil=elapsed+3;
    if(right(4)&&index===1)player.inv=Math.max(player.inv,1.5);
   }else{
    if(right(3)&&context.bind)heal(p,6*context.marks);
    if(right(4)&&index===1)shield=Math.max(shield,4);
   }
  }else if(i===4&&index===0&&right(2))heal(p,12);
  hudAt=0;
  return ok;
 };
 // Combat resolution is downstream of ×100 armour. Pass every valid hit
 // through the normal enemy logic, including immunity, flight and shields.
 function hit(fn,self,e,args,at){
  if(!e||e.dead||!(e.hp>0)||!(args[at]>0)||!live())return fn.apply(self,args);
  const i=active,p=party[i],own=args[at+1]!==false;
  if(!own){
   if(i===1&&left(4)&&q.ally)args[at]*=1.75;
   if(i===4&&left(3)&&G.Q72Duo?.allyAttacking)args[at]*=1.90;
   return fn.apply(self,args);
  }
  const ctx=scope?.p===p&&scope?.actor===player?scope:null;
  const mark=e.marked>0,tag=e.curse72>0||ctx?.tags?.has(e);
  const fin=!ctx&&G.Q4J?.state?.fin,rate=e.hp/(e.max||e.maxhp||e.hp);
  let mult=1;
  if(i===0){
   if(!ctx&&left(0))mult*=1.16;
   if(fin&&left(1))mult*=1.45;
   if(ctx&&left(2))mult*=1.35;
   if(over>0&&left(4))mult*=1.35;
   if(rate<=.35&&right(4))mult*=1.48;
  }else if(i===1){
   if(!ctx&&left(0))mult*=1.18;
   if(mark&&left(3))mult*=1.28;
   if(q.ally&&right(4))mult*=1.38;
  }else if(i===2){
   if(!ctx&&left(0))mult*=1.18;
   if(left(1)&&dist(player,e)>=180)mult*=1.28;
   if(left(2)&&e.frozen>0)mult*=1.40;
   if(right(2)&&shield>0)mult*=1.28;
  }else if(i===3){
   if(left(0))mult*=1.14;
   if(left(1)&&mark)mult*=1.27;
   if(left(3)&&rate<=.40)mult*=1.36;
   if(left(4)&&elapsed<thunderUntil)mult*=1.42;
  }else if(i===4){
   if(left(0))mult*=1.15;
   if(left(1)&&tag)mult*=1.30;
   if(left(2)&&ctx?.index===0)mult*=1.42;
  }else if(i===5){
   if(left(0))mult*=1.15;
   if(left(1))mult*=1+.09*(ctx?.marks??G.QGhost.marks);
   if(left(3)&&ctx?.bind&&ctx.marks===3)mult*=1.60;
   if(left(4)&&G.QGhost.veil>0)mult*=1.50;
  }
  args[at]*=mult;
  const before=e.hp,result=fn.apply(self,args);
  if(e.hp>=before||active!==i||party[i]!==p||p.hp<=0)return result;
  if(i===0){
   if(fin&&right(1))player.inv=Math.max(player.inv,.4);
   if(ctx&&e.dead&&left(3)){
    if(ctx.delayed)heal(p,14);
    else ctx.kills++;
   }
  }else if(i===1){
   if(!ctx&&right(0))restore(p,3);
   if(e.dead&&mark&&right(3))heal(p,10);
  }else if(i===2&&!ctx){
   if(left(4)&&!e.dead){
    const n=((arrows.get(e)||0)+1)%3;arrows.set(e,n);
    if(n===0){
     const freeze=(e===boss||e.meteor64) ? .6 : 1.5;
     e.frozen=Math.max(e.frozen||0,freeze);e.stun=Math.max(e.stun||0,freeze);
     if(!G.Q4J?.state?.reduce)ring(e.x,e.y,'#b3edff',44,.28);
    }
   }
   if(right(4))recover(.6);
  }else if(i===3&&mark){
   if(right(1))restore(p,4);
   if(right(3)&&e.dead)heal(p,12);
  }else if(i===4&&tag){
   if(left(4))recover(.7);
   if(right(4)&&e.dead)heal(p,12);
  }
  return result;
 }
 const priorHurt=hurt;
 hurt=function(n){
  if(n>0&&live()){
   if(active===0&&right(3)&&party[0].hp<party[0].maxhp*.5)n*=.78;
   if([2,4,5].includes(active)&&right(1))n*=.84;
   if(active===4&&right(3)&&G.Q72Duo.ally)n*=.68;
  }
  return priorHurt.call(this,n);
 };
 const period=basicPeriod95;
 basicPeriod95=function(c){
  const value=period(c);
  return active>=2&&c===party[active]&&right(0)&&live()?value*.82:value;
 };
 const check=scan;
 scan=function(){
  const start=ready(1)&&scanCD<=0;
  const result=check.apply(this,arguments);
  if(start&&ready(1)&&scanCD>0){
   if(left(1))scanCD*=.65;
   if(right(1)&&targets(player,160).some(e=>e.marked>0))player.inv=Math.max(player.inv,.4);
  }
  return result;
 };
 // Extend the existing collision-stepped approach, not the melee hitbox.
 const find=basicTarget75,press=attack;
 basicTarget75=function(i){
  const t=find.apply(this,arguments);
  if(t||i!==0||!ready(0)||!right(0)||!player.ground)return t;
  return targets(player,over>0?244:214).find(e=>!e.hide&&!e.lwSpawn&&G.Q80Combat.reachable(e));
 };
 attack=function(){
  const result=press.apply(this,arguments),s=G.Q444LivingWorld?.state?.pending;
  if(s?.mark&&s.i===0&&right(0)&&ready(0))s.stride=Math.max(s.stride,over>0?148:138);
  return result;
 };
 G.QBranch992=Object.freeze({trees,hit,rush});
})();
