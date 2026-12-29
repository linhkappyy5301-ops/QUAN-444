// Quận 444 · Luyện chiêu. The same descriptions feed the tree and preview.
// Tier and side are zero-based. A missing choice must never default to the left.
(()=>{
 'use strict';
 const G=globalThis;
 const pair=(a,b,c,d)=>[{name:a,desc:b},{name:c,desc:d}];
 // 9.9.9d: mỗi tầng là hai lối chơi khác hẳn nhau, không còn kiểu "+% sát thương" đối "−% hồi chiêu".
 const trees=[
  [ // Lê Duy
   pair('Xé Thịt','Đòn thường làm địch chảy máu 3 giây (35% công mỗi giây, đánh tiếp làm mới).',
        'Lao Vồ','Khi đứng trên đất, đòn thường tự lao tới địch xa hơn 60 đơn vị.'),
   pair('Gai Phản','Bị đánh trúng thì QUÁI! lêDUY trả ngay 150% công vào kẻ gần nhất (chờ 1,5 giây).',
        'Đòn Hạ Gục','Đòn thứ ba mạnh thêm 50% và làm choáng địch thường 1 giây (trùm không bị choáng).'),
   pair('Dấu Răng','U/I khắc Dấu răng 6 giây. Đòn thường vào địch có dấu mạnh thêm 60% và hồi 2% máu.',
        'Chớp Nhoáng','Giảm 30% hồi chiêu U và I; mỗi lần ra chiêu hồi 20 EN.'),
   pair('Hút Hồn','Hạ bất kỳ địch nào cũng hồi 5% máu tối đa.',
        'Bất Khuất','Mỗi kèo 1 lần: khi gục ngã, QUÁI! lêDUY trụ lại với 1 HP và bất tử 2 giây.'),
   pair('Quái Tính','Dạng Quái kéo dài thêm 5 giây; mọi đòn trong dạng Quái mạnh thêm 30%.',
        'Hành Quyết','Đánh địch thường còn ≤15% máu là hạ gục ngay; trùm còn ≤30% máu chịu thêm 50%.')
  ],
  [ // Khứa Dũng
   pair('Ống Kính Thép','Cứ ảnh thứ 4 trúng địch nổ flash quanh mục tiêu: 60% công, choáng 0,5 giây.',
        'Tiết Kiệm Pin','Mỗi ảnh chụp trúng địch hồi 4 EN.'),
   pair('Chớp Nhanh','Giảm 35% thời gian chờ giữa hai lần quét bằng E.',
        'Phản Quang','Bị đánh trúng thì chớp flash, choáng địch quanh mình 1 giây (chờ 4 giây).'),
   pair('Phim Dài','Dị thể ở lại thêm 4 giây; khi còn dị thể, Dũng hồi 1% máu mỗi giây.',
        'Ảnh Hộ Thân','Dùng chiêu tốn EN tạo khiên đỡ 1 đòn trong 3 giây.'),
   pair('Phơi Sáng','Dũng gây thêm 35% sát thương lên địch đã bị đánh dấu.',
        'Rửa Ảnh','Hạ địch có dấu hồi 10 HP và dấu lan sang 2 địch gần.'),
   pair('Bầy Săn','Khi có dị thể triệu hồi, đồng đội và dị thể hỗ trợ đánh mạnh hơn 75%.',
        'Chụp Đôi','Mỗi ảnh trúng bắn thêm một ảnh phụ 45% công vào địch gần thứ hai.')
  ],
  [ // Phương Linh
   pair('Mưa Tên','Cứ mũi tên thứ 3 trúng địch tách thêm 2 mũi phụ (50% công) bay vào 2 địch gần.',
        'Liên Xạ','Rút ngắn 18% thời gian hồi đòn bắn thường.'),
   pair('Nhắm Xa','Gây thêm 35% sát thương khi đánh địch cách Linh ít nhất 180 đơn vị.',
        'Giáp Pha Lê','Nhận ít hơn 20% sát thương; bị đánh thì đóng băng kẻ gần nhất 1 giây (chờ 3 giây).'),
   pair('Vỡ Băng','Thêm 45% lên địch đóng băng; địch đóng băng gục nổ băng, đóng băng địch quanh 80.',
        'Khiên Phản Xạ','Khi khiên chặn một đòn, bắn trả 3 mũi pha lê (100% công) vào 3 địch gần.'),
   pair('Suối Ngọc','Dùng chiêu tốn EN hồi 10% máu cho Linh.',
        'Đổi Pha','Giảm 24% thời gian hồi chiêu U và I.'),
   pair('Sương Giá','Cứ 3 mũi tên trúng cùng địch sẽ đóng băng 1,5 giây, với trùm là 0,6 giây.',
        'Trăng Khuyết','Mỗi mũi tên trúng địch rút ngắn 0,6 giây chờ U và I.')
  ],
  [ // Thiện Tori
   pair('Dao Nảy','Phi dao trúng địch nảy sang 1 địch gần (tầm 160) với 60% công.',
        'Phi Liên Hoàn','Rút ngắn 18% thời gian hồi đòn phi dao.'),
   pair('Điểm Huyệt','Địch có dấu dao hoặc dấu quét chịu thêm 27% và khựng 0,3 giây mỗi lần trúng.',
        'Tĩnh Tâm','Đánh trúng địch có dấu hồi 4 EN.'),
   pair('Nhẹ Tay','Hoàn 12 EN sau mỗi lần dùng chiêu tốn EN.',
        'Phản Dao','Bị đánh trúng thì phi trả 2 dao (120% công) vào kẻ gần nhất (chờ 2 giây).'),
   pair('Truy Kích','Gây thêm 36% sát thương lên địch còn tối đa 40% máu.',
        'Thu Dao','Thiện tự hạ địch có dấu sẽ hồi 12 HP.'),
   pair('Chim Điện','Trong 3 giây sau khi dùng U, Thiện gây thêm 42% sát thương.',
        'Bóng Chớp','Dùng I thành công giúp Thiện miễn sát thương trong 1,5 giây.')
  ],
  [ // Lâm Di Khang
   pair('Bướm Lửa','Bướm đánh trúng làm địch cháy 3 giây (35% công mỗi giây).',
        'Mưa Bướm','Rút ngắn 18% thời gian hồi đòn phóng bướm.'),
   pair('Bùa Lửa','Khang gây thêm 30% sát thương lên địch đang dính bướm.',
        'Bùa Phản Phệ','Nhận ít hơn 16% sát thương; kẻ đánh Khang dính bướm và cháy 3 giây.'),
   pair('Đèn Dầu','U gây thêm 42% sát thương trực tiếp.',
        'Đèn Hồi Hồn','Dùng U thành công hồi 12 HP cho Khang.'),
   pair('Mượn Xác','Đòn đánh của xác sống do Khang gọi mạnh hơn 90%.',
        'Trả Vía','Khi có xác sống hỗ trợ, Khang nhận ít hơn 32% sát thương từ địch.'),
   pair('Lửa Chuyền','Đánh trúng địch dính bướm rút ngắn 0,7 giây chờ U và I.',
        'Hóa Tro','Hạ địch dính bướm hồi 12 HP và bướm lan sang 2 địch gần.')
  ],
  [ // Dacol
   pair('Nanh Độc','Nanh Bạc làm địch trúng độc 3 giây (35% công mỗi giây).',
        'Nhịp Đôi','Rút ngắn 18% thời gian hồi đòn Nanh Bạc.'),
   pair('Cắn Sâu','Mỗi dấu Nanh Bạc đang giữ tăng 9% sát thương, tối đa 27%.',
        'Lặng Sóng','Bị đánh khi đang giữ dấu Nanh Bạc: tiêu 1 dấu để chặn trọn đòn.'),
   pair('Thu Âm Ngược','Hoàn 8 EN sau mỗi lần dùng chiêu tốn EN.',
        'Đảo Phách','Giảm 23% thời gian hồi chiêu U và I.'),
   pair('Siết Cổ','Siết Bóng đủ 3 dấu gây thêm 60% sát thương.',
        'Nhả Bóng','Mỗi dấu được dùng khi Siết Bóng hồi 6 HP.'),
   pair('Ẩn Sát','Đánh khi đang ẩn thân gây thêm 50% sát thương.',
        'Dư Âm','Dùng I thành công tạo khiên đỡ 1 đòn trong 4 giây.')
  ]
 ];
 const choice=(i,k)=>G.Q78Phong?.choice?.(i,k)??-1;
 const left=k=>choice(active,k)===0, right=k=>choice(active,k)===1;
 const live=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&player&&party[active]?.hp>0&&
  !Q4.spec?.practice&&!G.Q59Tap?.active&&!G.Q76Beat?.training&&!G.Q80Training?.active&&!G.Q444StreetHub?.active;
 const ready=i=>active===i&&live();
 const live0=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&player&&!Q4.spec?.practice&&!G.Q59Tap?.active&&!G.Q76Beat?.training&&!G.Q80Training?.active;
 const q=G.Q444Next.state;
 let scope=null,thunderUntil=-1;
 const rushes=new WeakMap(),arrows=new WeakMap(),tooth=new WeakMap();
 let busy=0,shots=0,volley=0,toothHeal=-9,longFilm=null;
 const strong=e=>e===boss||e?.dem!=null||!!e?.meteor64;
 // Đòn phụ: own=false (không vỡ giáp, không tính chuỗi) trừ khi phản đòn trực tiếp.
 function hitAs(e,n,own=false){if(!e||e.dead||!(n>0))return;busy++;try{if(e===boss)hitBoss(n,own);else hitEnemy(e,n,own)}finally{busy--}}
 Q4.onEnter.push(()=>{thunderUntil=-1});
 function heal(p,amount,quiet){
  if(p.hp<=0||p.hp>=p.maxhp||amount<=0)return;
  const n=Math.min(amount,p.maxhp-p.hp);
  p.hp+=n;hudAt=0;
  if(quiet)return;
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
  if(!live()||!spec?.cost&&active!==0)return cast.apply(this,arguments); // 9.9.9d: Duy dạng quái trả bằng máu (cost 0)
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
   if(spec.contact)rushes.set(spec.contact,{...context,delayed:true});
   if(q.rush&&q.rush!==oldRush)rushes.set(q.rush,{...context,delayed:true});
   const leap=G.Q999?.leapToken; // 9.9.9: Giáng Trảo chạm đất sau khi ra chiêu
   if(leap&&leap!==oldLeap)rushes.set(leap,{...context,delayed:true});
   if(right(2)){q.cool[index]*=.70;restore(p,20);cut(i,2,1)}
  }else if(i===1){
   if(left(2)&&q.ally&&!spec.sample&&q.ally!==longFilm){q.ally.left+=4;longFilm=q.ally;cut(i,2,0)}
   if(right(2)){shield=Math.max(shield,3);cut(i,2,1)}
  }else if(i===2){
   if(left(3)){heal(p,p.maxhp*.10);cut(i,3,0)}
   if(right(3)){q.cool[index]*=.76;cut(i,3,1)}
  }else if(i===3||i===5){
   if(left(2)){restore(p,i===3?12:8);cut(i,2,0)}
   if(right(2)&&i===5){q.cool[index]*=.77;cut(i,2,1)} // Thiện tầng 3 phải giờ là Phản Dao
   if(i===3){
    if(left(4)&&index===0){thunderUntil=elapsed+3;cut(i,4,0)}
    if(right(4)&&index===1){player.inv=Math.max(player.inv,1.5);cut(i,4,1)}
   }else{
    if(right(3)&&context.bind){heal(p,6*context.marks);if(context.marks>0)cut(i,3,1)}
    if(right(4)&&index===1){shield=Math.max(shield,4);cut(i,4,1)}
   }
  }else if(i===4&&index===0&&right(2)){heal(p,12);cut(i,2,1)}
  hudAt=0;
  return ok;
 };
 // Combat resolution is downstream of ×100 armour. Pass every valid hit
 // through the normal enemy logic, including immunity, flight and shields.
 function hit(fn,self,e,args,at){
  if(!e||e.dead||!(e.hp>0)||!(args[at]>0)||!live())return fn.apply(self,args);
  const i=active,p=party[i],own=args[at+1]!==false;
  if(!own){
   let proc=-1;const hp=e.hp;
   if(i===1&&left(4)&&q.ally){args[at]*=1.75;proc=4}
   if(i===4&&left(3)&&G.Q72Duo?.allyAttacking){args[at]*=1.90;proc=3}
   const result=fn.apply(self,args);if(proc>=0&&e.hp<hp)cut(i,proc,0);return result;
  }
  const ctx=scope?.p===p&&scope?.actor===player?scope:null;
  const mark=e.marked>0,tag=e.curse72>0||ctx?.tags?.has(e);
  const fin=!ctx&&G.Q4J?.state?.fin,rate=e.hp/(e.max||e.maxhp||e.hp);
  let mult=1;const fired=[];const markCut=(t,s)=>fired.push([t,s]);
  if(i===0){
   if(fin&&right(1)){mult*=1.5;markCut(1,1)}
   if(!ctx&&left(2)&&(tooth.get(e)||0)>elapsed){mult*=1.6;markCut(2,0)}
   if(over>0&&left(4)){mult*=1.30;markCut(4,0)}
   if(right(4)){
    if(!strong(e)&&rate<=.15){args[at]=Math.max(args[at],e.hp*3+50);G.Q4J?.num(e.x,e.y,(e.z||0)+70,'HÀNH QUYẾT','#ff5a6e',true);markCut(4,1)}
    else if(strong(e)&&rate<=.30){mult*=1.5;markCut(4,1)}
   }
  }else if(i===1){
   if(mark&&left(3)){mult*=1.35;markCut(3,0)}
  }else if(i===2){
   if(left(1)&&dist(player,e)>=180){mult*=1.35;markCut(1,0)}
   if(left(2)&&e.frozen>0){mult*=1.45;markCut(2,0)}
  }else if(i===3){
   if(left(1)&&mark){mult*=1.27;markCut(1,0)}
   if(left(3)&&rate<=.40){mult*=1.36;markCut(3,0)}
   if(left(4)&&elapsed<thunderUntil){mult*=1.42;markCut(4,0)}
  }else if(i===4){
   if(left(1)&&tag){mult*=1.30;markCut(1,0)}
   if(left(2)&&ctx?.index===0){mult*=1.42;markCut(2,0)}
  }else if(i===5){
   if(left(1)){const marks=ctx?.marks??G.QGhost.marks;mult*=1+.09*marks;if(marks>0)markCut(1,0)}
   if(left(3)&&ctx?.bind&&ctx.marks===3){mult*=1.60;markCut(3,0)}
   if(left(4)&&G.QGhost.veil>0){mult*=1.50;markCut(4,0)}
  }
  args[at]*=mult;
  const frozen0=e.frozen>0,before=e.hp,result=fn.apply(self,args);
  if(e.hp>=before||active!==i||party[i]!==p||p.hp<=0)return result;
  for(const [t,s] of fired)cut(i,t,s);
  const basic=!ctx&&!busy&&!G.QTuyet999?.busy,T=G.QTuyet999;
  if(basic&&i>=2&&i<=5&&right(0))cut(i,0,1);
  busy++;
  try{
   if(i===0){
    if(basic&&left(0)&&!e.dead){T?.dot(e,{kind:'bleed',k:.35,dur:3});cut(i,0,0)}
    if(fin&&right(1)&&!e.dead&&!strong(e))e.stun=Math.max(e.stun||0,1);
    if(ctx&&left(2)&&!e.dead){tooth.set(e,elapsed+6);cut(i,2,0)}
    if(basic&&left(2)&&(tooth.get(e)||0)>elapsed&&elapsed-toothHeal>.3){toothHeal=elapsed;heal(p,p.maxhp*.02)}
    if(e.dead&&left(3)){heal(p,p.maxhp*.05);cut(i,3,0)}
   }else if(i===1){
    if(basic&&right(0)){restore(p,4);cut(i,0,1)}
    if(basic&&left(0)&&++shots%4===0){T?.smash(e.x,e.y,70,.6,'#fff6c9',{stun:.5,bits:10});cut(i,0,0)}
    if(basic&&right(4)){const o=targets(e,220).find(x=>x!==e);if(o){const n=(T?.unit(o,p.atk)||p.atk)*.45;hitAs(o,n);cut(i,4,1);try{ring(o.x,o.y,'#fff6c9',22,.2)}catch{}}}
    if(e.dead&&mark&&right(3)){heal(p,10);cut(i,3,1);for(const o of targets(e,200).filter(x=>x!==e).slice(0,2))o.marked=Math.max(o.marked||0,4)}
   }else if(i===2){
    if(basic&&left(4)&&!e.dead){
     const n=((arrows.get(e)||0)+1)%3;arrows.set(e,n);
     if(n===0){
      cut(i,4,0);const freeze=strong(e) ? .6 : 1.5;
      e.frozen=Math.max(e.frozen||0,freeze);e.stun=Math.max(e.stun||0,freeze);G.Q30He.tag(e);
      if(!G.Q4J?.state?.reduce)ring(e.x,e.y,G.Q30He.color('#b3edff'),44,.28);
     }
    }
    if(basic&&right(4)){recover(.6);cut(i,4,1)}
    if(basic&&left(0)&&++volley%3===0)for(const o of targets(e,260).filter(x=>x!==e).slice(0,2)){cut(i,0,0);hitAs(o,(T?.unit(o,p.atk)||p.atk)*.5);try{ring(o.x,o.y,'#dff4ff',20,.2)}catch{}}
    if(left(2)&&frozen0&&e.dead)T?.smash(e.x,e.y,80,.4,G.Q30He.color('#b3edff'),{freeze:1,bits:14});
   }else if(i===3){
    if(basic&&left(0)){const o=targets(e,160).find(x=>x!==e);if(o){cut(i,0,0);hitAs(o,(T?.unit(o,p.atk)||p.atk)*.6);try{ring(o.x,o.y,'#cfe6ff',18,.18)}catch{}}}
    if(mark&&left(1)&&!e.dead)e.stun=Math.max(e.stun||0,.3);
    if(mark&&right(1)){restore(p,4);cut(i,1,1)}
    if(mark&&right(3)&&e.dead){heal(p,12);cut(i,3,1)}
   }else if(i===4){
    if(basic&&left(0)&&!e.dead){T?.dot(e,{kind:'burn',k:.35,dur:3});cut(i,0,0)}
    if(tag&&left(4)){recover(.7);cut(i,4,0)}
    if(tag&&right(4)&&e.dead){heal(p,12);cut(i,4,1);for(const o of targets(e,200).filter(x=>x!==e).slice(0,2))o.curse72=Math.max(o.curse72||0,3)}
   }else if(i===5){
    if(basic&&left(0)&&!e.dead){T?.dot(e,{kind:'poison',k:.35,dur:3});cut(i,0,0)}
   }
  }finally{busy--}
  return result;
 }
 const priorHurt=hurt;
 const react={};
 const ready2=(k,cd)=>{if((react[k]||-99)+cd>elapsed)return false;react[k]=elapsed;return true};
 hurt=function(n){
  if(n>0&&live()){
   if(active===2&&right(1))n*=.80;
   if(active===4&&right(1))n*=.84;
   if(active===4&&right(3)&&G.Q72Duo.ally)n*=.68;
   // Lặng Sóng: tiêu 1 dấu Nanh Bạc chặn trọn đòn.
   if(active===5&&right(1)&&G.QGhost?.marks>0&&!(player.inv>0)&&!(player.dash>0)&&!(shield>0)&&player.z<=38){
    G.QGhost.spend?.(1);player.inv=.6;
    G.Q4J?.num(player.x,player.y,80,'LẶNG SÓNG','#7cf7c8',true);ring(player.x,player.y,'#7cf7c8',46,.3);cut(active,1,1);
    return;
   }
  }
  const c=party[active],hp0=c?.hp,sh0=shield,inv0=player?.inv||0,dash0=player?.dash||0;
  const result=priorHurt.call(this,n);
  if(!live()||!c||c!==party[active]||inv0>0||dash0>0)return result;
  const took=c.hp<hp0,blocked=sh0>0&&!(shield>0);
  if(took&&((active===2||active===4)&&right(1)))cut(active,1,1);
  if(took&&active===4&&right(3)&&G.Q72Duo.ally)cut(active,3,1);
  if(took||blocked){
   const near=targets(player,170)[0],T=G.QTuyet999;
   busy++;
   try{
    if(active===0&&left(1)&&near&&ready2('gai',1.5)){hitAs(near,c.atk*1.5,true);G.Q4J?.num(near.x,near.y,70,'GAI PHẢN','#ff7a6e',true);cut(active,1,0)}
    if(active===1&&right(1)&&ready2('flash',4)){T?.smash(player.x,player.y,130,.3,'#fff6c9',{stun:1,bits:16});cut(active,1,1)}
    if(active===2&&right(1)&&near&&ready2('pl',3)){near.frozen=Math.max(near.frozen||0,strong(near)?.4:1);near.stun=Math.max(near.stun||0,strong(near)?.4:1);G.Q30He.tag(near);ring(near.x,near.y,G.Q30He.color('#b3edff'),40,.3)}
    if(active===2&&right(2)&&blocked)for(const o of targets(player,320).slice(0,3)){cut(active,2,1);hitAs(o,c.atk,true);ring(o.x,o.y,'#dff4ff',26,.25)}
    if(active===3&&right(2)&&near&&ready2('dao',2)){hitAs(near,c.atk*1.2,true);hitAs(near,c.atk*1.2,true);G.Q4J?.num(near.x,near.y,70,'PHẢN DAO','#cfe6ff',true);cut(active,2,1)}
    if(active===4&&right(1)&&near&&ready2('phe',1)){near.curse72=Math.max(near.curse72||0,3);T?.dot(near,{kind:'burn',k:.35,dur:3})}
   }finally{busy--}
  }
  return result;
 };
 // Bất Khuất (Duy): mỗi kèo 1 lần trụ lại với 1 HP.
 let lastStand=null;
 const end=finish;
 finish=function(win){
  const c=party?.[active];
  if(!win&&live0()&&active===0&&right(3)&&c&&c.hp<=0&&lastStand!==ldContract){
   lastStand=ldContract;c.hp=1;player.inv=Math.max(player.inv||0,2);hudAt=0;
   G.Q4J?.num(player.x,player.y,100,'BẤT KHUẤT','#ffcf6a',true);ring(player.x,player.y,'#ffcf6a',90,.5);toast('BẤT KHUẤT · QUÁI! lêDUY trụ lại!');cut(active,3,1);
   return;
  }
  return end.apply(this,arguments);
 };
 // Quái Tính: dạng Quái thêm 5 giây.
 const evo=overload;
 overload=function(){const was=over,r=evo.apply(this,arguments);if(was<=0&&over>0&&active===0&&left(4)&&live()){over+=5;cut(active,4,0)}return r};
 for(const id of ['transform','tult'])try{const b=document.getElementById(id);if(b&&b.onclick===evo)b.onclick=overload}catch{}
 // Phim Dài: hồi máu khi còn dị thể.
 const tick0=update;
 update=function(dt){
  const r=tick0.apply(this,arguments);
  if(active===1&&left(2)&&q.ally&&live()&&dt>0&&dt<.2)heal(party[1],party[1].maxhp*.01*dt,true);
  return r;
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
   if(left(1)){scanCD*=.65;cut(active,1,0)}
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
  if(s?.mark&&s.i===0&&right(0)&&ready(0)){s.stride=Math.max(s.stride,over>0?148:138);cut(active,0,1)}
  return result;
 };
 // Presentation only. A short cut-in acknowledges a learned branch that actually activated.
 let cutContract=null,cutAt=-Infinity,cutTimer=0,cutNode=null;
 const cutSeen=new Map(),cutMotion=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 function cut(i,t,side){
  try{
   const D=document,skill=trees[i]?.[t]?.[side];
   if(!skill||i!==active||choice(i,t)!==side||!live()||D.hidden||D.querySelector('dialog[open]')||G.Q18Practice?.active||cutMotion?.matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still'))return false;
   if(cutContract!==ldContract){cutContract=ldContract;cutAt=-Infinity;cutSeen.clear()}
   const now=performance.now(),key=i+':'+t+':'+side;
   if(now-cutAt<1800||now-(cutSeen.get(key)??-Infinity)<5000)return false;
   const host=D.getElementById('viewport');if(!host)return false;
   cutAt=now;cutSeen.set(key,now);cutNode?.remove();
   const el=D.createElement('aside');el.id='branchCut1424';el.setAttribute('aria-hidden','true');el.dataset.branch=key;
   const src=G.QPortrait1421?.icon(i,over>0);
   if(src){const im=D.createElement('img');im.alt='';im.src=src;im.onerror=()=>im.remove();el.append(im)}
   const name=D.createElement('span');name.textContent=skill.name;el.append(name);host.append(el);cutNode=el;
   clearTimeout(cutTimer);cutTimer=setTimeout(()=>{el.remove();if(cutNode===el)cutNode=null},760);
   return true
  }catch{return false}
 }
 G.QBranch992=Object.freeze({trees,hit,rush,cut});
})();
