// QUẬN 444 | Sáu người quen. Load after ghost.js in the 7.1 district.
(()=>{
 'use strict';
 const G=globalThis,world=G.Q444LivingWorld;
 if(G.QGhostResidents||!world||typeof Q4==='undefined'||!G.Signal61)return;
 const cast=[
  ['Cô Tư','Bán cơm tấm','Ăn đi con. Con nợ cô một hộp. Cô còn chờ con về trả.','Hồi 35 máu',62],
  ['Chú Bảy','Đợi khách','Chạy thẳng ra đầu hẻm. Chú chở người, khỏi chở xác nghen.','Tăng tốc chạy trong 20 giây',65],
  ['Tín Vá Vỏ','Sửa xe','Khóa khăn lỏng rồi. Tui siết lại. Giờ ông thử đấm coi!','Tăng 20% sát thương trong 12 giây',66],
  ['Bé Mi','Chờ mẹ ở chợ','Anh coi cái bóng! Nó chạy trước. Em đạp lên là con quái chậm lại.','Làm chậm bước quái thường trong 10 giây',51],
  ['Ông Sáu Băng','Bán băng cũ','Nghe mặt B đi con. Hồi thu câu này, con còn chưa biết hóa quái.','Nạp đầy thanh tiến hóa',61],
  ['Dì Hạnh','Quét đường','Dì quét mất dấu chân con rồi. Đi lẹ, năm giây thôi!','Ẩn thân 5 giây',63]
 ].map(([name,job,line,aid,height],i)=>({
  id:'g444-'+i,role:'resident',facing:'right',name,job,line,aid,height,
  asset:'assets/ghost/npc'+i+'.webp',renderHeight:height/.93,index:i
 }));
 const codes=new Map(cast.map(a=>[a.id,a]));
 const sprites=new Map();
 function spriteOf(a){
  if(!sprites.has(a)){const im=new Image();im.decoding='async';im.src=a.asset;sprites.set(a,im)}
  return sprites.get(a)
 }
 // Keep both familiar people in the neighbourhood. Repurpose their duplicate
 // appearances in the old city layout so a named person has only one address.
 function folk(rows){
  const local=rows.map(row=>row.slice());
  function seat(i,x,y){const a=cast[i];return [a.id,a.name,a.job,x,y,a.line]}
  const rider=local.findIndex(r=>r[0]==='chu-bay'),cook=local.findIndex(r=>r[0]==='co-tu');
  if(rider>=0)local[rider]=seat(2,258,829);
  if(cook>=0)local[cook]=seat(0,663,226);
  const bike=local.findIndex(r=>r[0]==='chu-bay'),bread=local.findIndex(r=>r[0]==='co-tu');
  if(bike>=0)local[bike]=seat(1,562,1120);
  if(bread>=0)local[bread]=seat(3,1581,528);
  local.push(seat(4,1427,825),seat(5,290,383));
  return local
 }
 function paint(c,a,x,y,face){
  const im=spriteOf(a);if(!im.naturalWidth)return;
  const h=a.height,w=Math.round(h*im.naturalWidth/im.naturalHeight);
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(face<0?-1:1,1);
  c.imageSmoothingEnabled=true;c.drawImage(im,-Math.round(w/2),-h,w,h);c.restore()
 }
 function drawHub(c,n,t){
  const a=codes.get(n.art);if(!a)return false;
  const p=G.Q444StreetHub?.position;
  const face=p&&dist(n,p)<130?p.x<n.x?-1:1:n.face;
  paint(c,a,n.x,n.y,face);return true
 }
 // Each ordinary street gives one optional favour. The choice belongs to the
 // current plan only and expires on exit. No currency, inventory or save writes.
 let pending=null,taken=false;
 const training=[],practice=()=>!!G.Q59Tap?.active;
 const isGhost=()=>party[active]?.key==='ghost'||active===5;
 const aidFor=a=>a.index===5&&!isGhost()?'Nhận khiên trong 5 giây':a.aid;
 LD_EFFECTS.tin444='VÁ VỎ';LD_EFFECTS.mi444='DÒ BÓNG';
 function grant(a){
  const p=party[active];if(!p)return;
  switch(a.index){
   case 0:p.hp=Math.min(p.maxhp,p.hp+35);break;
   case 1:ldBuff('speed',20);break;
   case 2:ldBuff('tin444',12);break;
   case 3:ldBuff('mi444',10);break;
   case 4:combatHits=Math.max(4,combatHits);charge=100;break;
   case 5:if(isGhost()&&G.QGhost?.hide)G.QGhost.hide(5);else shield=Math.max(shield,5);break;
  }
 }
 const hit=hitEnemy,big=hitBoss,move=moveO;
 hitEnemy=function(e,n,own=true,...args){
  return hit.call(this,e,own&&ldHas('tin444')?n*1.2:n,own,...args)
 };
 hitBoss=function(n,own=true,...args){
  return big.call(this,own&&ldHas('tin444')?n*1.2:n,own,...args)
 };
 moveO=function(o,dx,dy,...args){
  if(ldHas('mi444')&&o!==player&&o!==boss&&enemies.includes(o)){dx*=.67;dy*=.67}
  return move.call(this,o,dx,dy,...args)
 };
 function chat(a,close,demo){
  const canAid=demo||(!taken&&!q4Final());
  if(!canAid)return plain.call(G.Signal61,a,a.line,close);
  const aid=aidFor(a),text=demo?'SÂN TẬP':'HỖ TRỢ ẢI KẾ TIẾP';
  const accept=()=>{
   if(demo)grant(a);
   else {pending={a,plan:Q4.plan,next:Q4.idx+1};taken=true}
   close();toast((demo?'':'ẢI SAU · ')+aid.toUpperCase())
  };
  const note=demo&&[0,4].includes(a.index)?'Sân tập tự nạp máu và thanh tiến hóa.':aid;
  const body='<section class="witness61"><img alt="" src="'+a.asset+'"><div><small>'+a.job+'</small><p>'+a.line+'</p></div></section>';
  ldModal(a.name,text,body,[['NHẬN GIÚP ĐỠ<span class="benefit61">'+note+'</span>',accept],['ĐỂ SAU',play]],'encounter5');
 }
 const plain=G.Signal61.resident;
 G.Signal61.resident=function(a,line,close){
  if(!cast.includes(a))return plain.apply(this,arguments);
  return chat(a,close,false)
 };
 function enter(s,idx){
  training.length=0;taken=false;
  const gift=pending;pending=null;
  if(practice()&&s.practice){
   // Six observers on the free edges of the native Hẻm Khối 444 map.
   // They are deliberately outside L.npcs and cannot absorb practice attacks.
   const pos=[[345,244],[374,401],[744,407],[720,245],[525,614],[600,610]];
   for(const [i,[x,y]] of pos.entries()){
    const a=cast[i],p=clearAt(x,y,19)?{x,y}:freeNear(x,y);
    const b={...p,w:8,d:4,h:a.height,kind:'ghostGuest',solid:false,guest:a};
    training.push(b);buildings.push(b)
   }
   return
  }
  if(!ldAccepted||!ldContract||practice())return;
  if(idx>0&&gift?.plan===Q4.plan&&gift.next===idx)grant(gift.a);
  if(s.boss||s.z||s.dem||s.special||s.song!=null||ldContract.dem||ldContract.special||ldContract.a5||ldContract.song!=null)return;
  const live=world.state.npcs;
  const reserved=new Set(live.filter(b=>b.kind!=='lwNPC').map(b=>b.lw.actor.name));
  const free=live.filter(b=>b.kind==='lwNPC'&&b.record==null&&!b.shop);
  // Reuse the pathing, depth, interaction priority and infection rules for
  // ordinary walkers. The dedicated quest, shop and tape actors are untouched.
  const order=[2,3,4,5,0,1];
  for(let j=0;j<order.length&&free.length;j++){
   const a=cast[order[(idx*2+j)%order.length]];
   if(reserved.has(a.name))continue;
   const k=free.findIndex(b=>b.lw.actor.name===a.name);
   const b=free.splice(k>=0?k:0,1)[0];
   b.lw.actor=a;b.h=a.height;reserved.add(a.name)
  }
 }
 Q4.onEnter.push(enter);
 const draw=drawBuilding;
 drawBuilding=function(b,t){
  if(b.kind!=='ghostGuest')return draw.apply(this,arguments);
  if(!inView(b.x,b.y,100))return;
  const a=b.guest,[x,y]=pr(b.x,b.y);
  shadow3(b.x,b.y,a.height*.21);paint(ctx,a,x,y,player.x<b.x?-1:1);
  const d=dist(player,b);
  if(d<155){
   const close=d<63&&visible(player,b);
   label(b.x,b.y,(a.height+10)/(IZ*IZOOM),(close?(U4.touch?'NÓI · ':'E · '):'')+a.name,close?'#92f9dc':'#f0d69d',11)
  }
 };
 function visit(b){
  if(!b||mode!=='play'||!practice()||!training.includes(b)||dist(player,b)>=63||!visible(player,b))return false;
  world.cancelAttack();chat(b.guest,play,true);return true
 }
 const oldScan=scan,oldTap=u4Tap;
 scan=function(){
  if(practice()&&visit(u4Nearest(training.filter(b=>dist(player,b)<63&&visible(player,b)))))return;
  return oldScan.apply(this,arguments)
 };
 u4Tap=function(x,y){
  if(practice()&&mode==='play'){
   let best=27,choice=null;
   for(const b of training){
    const p=u4W2S(b.x,b.y,31),d=Math.hypot(p[0]-x,p[1]-y);
    if(d<best){best=d;choice=b}
   }
   if(choice){
    if(!visit(choice)&&u4Go(choice,()=>visit(choice)))u4Ping(x,y);
    return
   }
  }
  return oldTap.apply(this,arguments)
 };
 G.QGhostResidents={folk,drawHub,cast};
})();
