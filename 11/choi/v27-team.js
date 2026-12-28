// 10.27 · Bé Hồng & BRINGHEAVENTOYOU • actual party slots, drawing, training and branch effects.
// Team choices, discoveries, levels & Q82 receipts are still owned by the native save.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.Q27Team||chars[7]?.key!=='khoi')return;
 const id=i=>i===6?'hong':i===7?'khoi':null;
 const notes=i=>i===8?'Uni đọc bài Tarot. An là đạo diễn đang du học ở Mỹ. Q đổi người trong 9 giây, L phối hợp Director’s Cut.':i===9?'U gọi ba sao băng. Q thoát xác trong 9 giây, mở Tia xuyên và Tâm chấn. L gọi Mưa sao băng hoặc Đảo trọng lực khi thoát xác.':i===6?'U đặt ghế. Về ghế vào giây thứ tư để hồi Cắn bóng. Đúng hẹn ba lần để mở hàm áo mưa.':'Q đeo mặt nạ 16 phách. L tung cánh bốn phách, đánh xuyên cả hàng quái.';
 // The animated guest poses decode separately from their standing cels.
 // Until ready, keep the correct fighter and form at the same foot anchor.
 const loaded=im=>!!(im?.complete&&im.naturalWidth&&im.naturalHeight);
 function stillGuest(c,i,evo,scale,face,alpha,x=0,y=0){
  const base=assets[chars[i].normal],form=assets[chars[i].evo];
  const transformed=evo&&loaded(form),im=transformed?form:base;
  if(!loaded(im))return false;
  const sizes=G.Q27Scale,h=scale*(i===6?sizes.hong:transformed?sizes.mask:sizes.normal);
  const w=im.naturalWidth*h/im.naturalHeight;
  c.save();
  try{
   c.globalAlpha*=alpha??1;c.translate(x,y);c.scale(face<0?-1:1,1);
   c.drawImage(im,-w*.5,-h,w,h);
  }finally{c.restore()}
  return true;
 }
 const canAnimate=(i,evo)=>G.Q27Art?.canAnimate(i,evo);
 // The album, book and street camera all draw in local coordinates at the feet.
 const rig=G.Q73Rig;
 if(rig){
  const draw=rig.draw;
  rig.draw=function(c,o){
   const i=o?.i;
   if(!id(i))return draw.apply(this,arguments);
   if(!canAnimate(i,o.evo))return stillGuest(c,i,o.evo,(o.height||75)/75,o.face,o.alpha);
   const moving=!o.still&&['run','walk'].includes(o.move);
   G.Q27Art.puppet(c,i,0,0,(o.height||75)/75,o.face,moving,o.move==='jump',o.alpha??1,
    {t:o.still?0:o.time,power:+!!o.evo,phase:o.cycle,dash:+(o.move==='dash')});
   return true;
  }
 }
 const actor=actor57;
 actor57=function(i,o,t,q,pose,h,moving,alpha,isPlayer){
  if(!id(i))return actor.apply(this,arguments);
  const leader=isPlayer&&o===player&&i===active;
  const evo=leader?over>0:pose===chars[i].evo;
  if(canAnimate(i,evo))return G.Q27Art.draw(i,o,t,q,pose,h,moving,alpha,leader);
  return stillGuest(ctx,i,evo,1,o.face,alpha,q[0],q[1]);
 };
 function trial(i,opener){
  if((!id(i)&&i!==8&&i!==9)||!G.Q18Practice?.open||mode==='play')return false;
  return G.Q18Practice.open('original',()=>{if(opener?.isConnected)opener.focus({preventScroll:true})},i)
 }
 // All five rows use the same owned-level ledger as the original six.
 const tree=G.QBranch992.trees;
 const pair=(a,b,c,d)=>[{name:a,desc:b},{name:c,desc:d}];
 tree[6]=[
  pair('Hứng nước','Mỗi lần đánh trúng trả 2 EN.','Mưa hắt','Mục tiêu cách hơn 160 nhận thêm 26% sát thương.'),
  pair('Chui áo','Bé nhận ít hơn 18% sát thương.','Chừa phần','Dùng U trả 6 EN.'),
  pair('Đến giờ về','Mỗi lần dùng U hồi 4% máu.','Ngồi yên','Mỗi lần dùng I tạo khiên đỡ một đòn trong 2 giây.'),
  pair('Gấu áo','Địch còn dưới 40% máu nhận thêm 35% sát thương.','Bong bóng','Tự hạ một dị thể giúp rút 1 giây chờ U và I.'),
  pair('Hàm thứ hai','Mở hàm gây thêm 35% sát thương suốt dạng tiến hóa.','Đừng đi','Lúc mở hàm, Bé được hồi 25% máu và 45 EN.')
 ];
 tree[7]=[
  pair('Loa trầm','Mục tiêu gần hơn 130 nhận thêm 25% sát thương.','Lấy hơi','Mỗi lần đánh trúng trả 2 EN.'),
  pair('Nhịp lơi','Dùng một trong hai chiêu U hoặc I trả 8 EN.','Lọc tiếng','BRINGHEAVENTOYOU nhận ít hơn 17% sát thương.'),
  pair('Hợp âm','Đặt bè hồi ngay 7% máu.','Chân đế','Gọi đàn tạo khiên đỡ một đòn trong 3 giây.'),
  pair('Qua cầu','Trong lúc bay, gây thêm 32% sát thương.','Điệp khúc','Tự hạ một dị thể giúp rút 1,2 giây chờ U và I.'),
  pair('Hòa giọng','Trong lúc đeo mặt nạ, mỗi đòn trúng hồi 2% máu.','Hạ màn','Trong lúc đeo mặt nạ, BRINGHEAVENTOYOU gây thêm 35% sát thương.')
 ];
 const live=()=>id(active)&&mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&player&&party[active]?.hp>0&&
   !Q4.spec?.practice&&!G.Q59Tap?.active&&!G.Q76Beat?.training&&!G.Q80Training?.active&&!G.Q444StreetHub?.active;
 const left=n=>G.Q78Phong.choice(active,n)===0,right=n=>G.Q78Phong.choice(active,n)===1;
 function heal(frac){
  const p=party[active],before=p.hp;
  p.hp=Math.min(p.maxhp,before+Math.round(frac*p.maxhp));
  if(p.hp>before){G.Q4J?.num?.(player.x,player.y,80,'+'+Math.round(p.hp-before),'#91edbf');hudAt=0}
 }
 const chargeEN=n=>{const p=party[active];p.energy=Math.min(100,p.energy+n);hudAt=0};
 function cast(k){
  if(!live())return;
  if(active===6){
   if(k==='u'&&right(1))chargeEN(6);
   if(k==='u'&&left(2))heal(.04);
   if(k==='i'&&right(2))shield=Math.max(shield,2);
   if(k==='q'&&right(4)){heal(.25);chargeEN(45)}
  }else{
   if((k==='i'||k==='u')&&left(1))chargeEN(8);
   if(k==='u'&&left(2))heal(.07);
   if(k==='i'&&right(2))shield=Math.max(shield,3)
  }
 }
 const prevHurt=hurt;
 hurt=function(n){
  if(n>0&&live()&&(active===6?left(1):right(1)))arguments[0]*=active===6?.82:.83;
  return prevHurt.apply(this,arguments)
 };
 function hit(fn,scope,e,args,pos){
  if(!e||e.dead||!(e.hp>0)||!(args[pos]>0)||args[pos+1]===false||!live())return fn.apply(scope,args);
  const before=e.hp,p=party[active],rose=active===6;
  if(rose){
   if(right(0)&&dist(player,e)>160)args[pos]*=1.26;
   if(left(3)&&before/(e.max||e.maxhp||before)<.4)args[pos]*=1.35;
   if(left(4)&&over>0)args[pos]*=1.35
  }else{
   if(left(0)&&dist(player,e)<130)args[pos]*=1.25;
   if(left(3)&&player.z>38&&!player.ground)args[pos]*=1.32;
   if(right(4)&&over>0)args[pos]*=1.35
  }
  const r=fn.apply(scope,args);
  if(e.hp<before&&party[active]===p&&p.hp>0){
   if(rose?left(0):right(0))chargeEN(2);
   if(!rose&&left(4)&&over>0)heal(.02);
   if(right(3)&&(e.dead||e.hp<=0)){
    const cd=G.Q444Next.state.cool;
    for(let j=0;j<2;j++)cd[j]=Math.max(0,cd[j]-(rose?1:1.2))
   }
  }
  return r
 }
 const mob=hitEnemy,big=hitBoss;
 hitEnemy=function(e){return hit(mob,this,e,arguments,1)};
 hitBoss=function(){return hit(big,this,boss,arguments,0)};
 G.Q27Team=Object.freeze({trial,notes,cast,get id(){return id(active)}});
 const css=D.createElement('style');css.textContent=`
 #doi75 .zones75{grid-template-columns:repeat(5,minmax(0,1fr))}
 #doi75 .zones75 .wide75{grid-column:span 4;grid-template-columns:repeat(4,minmax(0,1fr))}
 #doi75 .zones75 .pair75{grid-column:span 2;grid-template-columns:repeat(2,minmax(0,1fr))}
 #doi75 .view75[data-epic=yes] .note75{color:#d4a6ff}
 #doi75 [data-hero="8"],#doi75 [data-hero="9"]{box-shadow:inset 0 -3px #ba80ed}
 #doi75 .street75[data-scene788="9"],#set72[data-scene788="9"]{background-image:url(mx/stage/quay.webp)}
 #doi75 .street75[data-scene788="8"],#set72[data-scene788="8"]{background-image:url(assets/ban71/z0a.webp)}
 .roster72 #zone72-0.trio72{grid-template-columns:repeat(4,minmax(0,1fr))}
 #doi75 .zones75 .zone75{min-width:0}
 #doi75 .zones75 .zone75 h3{overflow:hidden}
 #doi75 .try27{color:#fff1c3!important;padding:.12em .5em!important;background:#632716!important;border:1px solid #edb873!important;min-height:32px!important;margin-left:auto;font-size:1em!important;font-family:inherit!important}
 #forge16 nav,#book18 nav,#missions82 .spread82 .cast82{grid-template-columns:repeat(10,minmax(0,1fr))}
 #forge16 nav [data-i] img{max-width:52%}
 #doi75 [data-hero] span{font-size:min(1em,1.36vw)}
 #doi75 .street75[data-scene788="6"],#set72[data-scene788="6"]{background-image:url(assets/ban71/z2a.webp)}
 #doi75 .street75[data-scene788="7"],#set72[data-scene788="7"]{background-image:url(assets/ban71/z0a.webp)}
 body.tap59:not(.practice18) #tap59bar:not(.drill76){
  max-width:568px;grid-template-columns:minmax(66px,1fr) repeat(10,minmax(0,40px)) 62px;gap:4px;
 }
 @media(min-width:925px){
  body.tap59:not(.practice18):not(.u4touch) #tap59bar:not(.drill76){left:max(240px,calc(50% - 284px))}
 }
 @media(orientation:portrait){
  body.tap59.u4portrait:not(.practice18) #app #viewport #notice{top:calc(max(8px,var(--hh-safe-top)) + 139px)!important}
 }
 @media(max-width:535px) and (orientation:portrait){
  body.tap59.u4portrait:not(.practice18) #tap59bar:not(.drill76){
    grid-template-columns:repeat(10,minmax(0,1fr)) 48px;gap:2px
  }
  body.tap59.u4portrait:not(.practice18) #tap59bar:not(.drill76) .tap59chain{
    position:absolute;top:-50px;right:52px;width:108px
  }
 }
 @media(max-width:730px) and (orientation:landscape){
  body.tap59.u4land:not(.practice18) #tap59bar:not(.drill76){grid-template-columns:repeat(10,minmax(0,44px)) 56px;gap:3px}
  body.tap59.u4land:not(.practice18) #app #viewport #u4 #tap59bar:not(.drill76)>#beat76{display:none!important}
 }
 @media(orientation:portrait){
  #book18 nav{grid-template-columns:repeat(5,minmax(0,1fr))}
  #doi75 [data-hero] span{font-size:min(1em,3.2vw)}
  #doi75 .zones75 .zone75 h3{font-size:min(.9em,3vw)}
  #doi75 .zones75 .zone75 h3 svg{display:none}
  #forge16 nav [data-i] img{max-width:100%}
  #forge16 nav [data-i] b{font-size:min(.82em,2.95vw)}
 }
 @media(max-height:480px) and (orientation:landscape){
  #doi75 [data-hero] span{font-size:min(.98em,1.85vw)}
  #doi75 .try27{min-height:24px!important}
 }
 `;D.head.append(css)
})();
