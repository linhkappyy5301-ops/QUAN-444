// Local B pilot. The legacy island clock and the pooled wallet stay with LD.
(()=>{
 'use strict';
 const G=globalThis,clamp=(v,l,h)=>Math.min(h,Math.max(l,v)),num=(v,n=1e8)=>Number.isSafeInteger(v)?clamp(v,0,n):0;
 const crops=['Nấm mang','Lá gỉ'],ids=['nam-mang','la-gi'],water=['Cạn','Ngọt','Lợ'];
 const sites=[[-450,'Bơm ngọt'],[-220,'Vòm râm'],[15,'Bãi sáng'],[250,'Bơm lợ'],[490,'Bể kính']];
 const prices=[16,21],effects=['Hồi 12% máu tối đa','Giảm 20% mức chậm do địa hình'];
 const seedStock=[3,3];
 function recover(raw){
  const x=raw?.v===1?raw:{};
  return {v:1,rev:num(x.rev),growTurn:num(x.growTurn??x.rev),can:num(x.can,2),follow:x.follow===true,seen:x.seen===true,
   rainDay:typeof x.rainDay==='string'&&/^\d+:[0-6]$/.test(x.rainDay)?x.rainDay:null,packed:ids.map((_,i)=>num(x.packed?.[i],99)),matchSeq:num(x.matchSeq),active:x.active===1||x.active===2?x.active:0,
   stock:ids.map((_,i)=>num(x.stock?.[i],99)),seeds:seedStock.map((v,i)=>num(x.seeds?.[i]??v,3)),
   plots:[0,1].map(i=>{
    const b=x.plots?.[i];
    return b&&[0,1].includes(b.kind)?{kind:b.kind,stage:num(b.stage,3),due:num(b.due)}:null;
   })};
 }
 const tx=g=>'ben444:garden:v1:'+String(g.rev+1);
 const rainToday=g=>{const r=G.QReview444,day=r?.dayKey();return day&&r.following()==='u-mua'&&g.rainDay!==day?day:null};
 function snapshot(s){
  const g=s.garden;
  return {version:1,nextTransaction:tx(g),wallet:{coins:LD.coins,crystals:LD.crystals},album:{developed:s.story===3,mutated:g.seen},inventory:ids.flatMap((id,i)=>[
   {type:'produce',id,quantity:g.stock[i]},{type:'consumable',id,quantity:g.packed[i]},{type:'seed',id,quantity:g.seeds[i]}]),
   match:{effectSpec:g.active===1?{kind:'healMax',fraction:.12,trigger:'onceOnStart'}:g.active===2?{kind:'terrainSlow',penaltyMultiplier:.80,until:'matchEnd'}:null,sequence:g.matchSeq,active:g.active?ids[g.active-1]:null,effect:g.active?effects[g.active-1]:null},
   week:G.Q72Life.read().week,rep:G.Q72Life.read().rep,relationships:Object.entries(LD.trust||{}).map(([id,trust])=>({id,trust})),
   time:{unit:'garden-action',value:g.growTurn,tide:s.tide,slot:G.Q72Life.read().slot},pet:{stage:s.pet,following:g.follow,receipt:s.receipt}};
 }
 // Native consumption bridge. Only a newer match sequence can consume a portion.
 function match(s,id,op,food,token){
  const g=s.garden,k=ids.indexOf(food);
  if(id!==tx(g)||g.rev>=1e8||!Number.isSafeInteger(token)||token<1||token>1e8)return false;
  if(op==='use'){
   // Live bag uses a single persisted transaction, no stale active lock on reload.
   // Historical pilot start/end state is retained until a real new use.
   if(token<=g.matchSeq||k<0||!g.packed[k])return false;
   g.packed[k]--;g.active=0;g.matchSeq=token;
  }else if(op==='start'){
   if(g.active||token<=g.matchSeq||k<0||!g.packed[k])return false;
   g.packed[k]--;g.active=k+1;g.matchSeq=token;
  }else if(op==='end'){
   if(!g.active||token!==g.matchSeq)return false;
   g.active=0;
  }else return false;
  g.rev++;return true;
 }
 function action(s,id,op,site,seed,wallet){
  const g=s.garden,i=site-1,b=g.plots[i];
  if(id!==tx(g)||g.rev>=1e8||![0,1].includes(seed))return false;
  switch(op){
   case 'pump':{
    if(site!==0&&site!==3)return false;
    const kind=site===0?1:2;
    if(g.can===kind)return false;
    g.can=kind;break;
   }
   case 'sow':
    if(![0,1].includes(i)||b||!g.seeds[seed]||g.stock[seed]>97)return false;
    g.seeds[seed]--;g.plots[i]={kind:seed,stage:0,due:0};break;
   case 'rain':{
    const day=rainToday(g);if(!day||!b||b.kind!==0||b.stage!==0)return false;
    g.rainDay=day;b.stage=1;b.due=g.growTurn+1+(i===b.kind?1:2);break;
   }
   case 'water':case 'help':{
    if(!b||b.stage!==0)return false;
    const helper=op==='help';
    if(helper?!(s.pet===3&&g.follow&&b.kind===0):g.can!==b.kind+1)return false;
    if(!helper)g.can=0;
    b.stage=1;b.due=g.growTurn+1+(i===b.kind?1:2);break;
   }
   case 'mutate':
    if(!b||b.stage!==2||g.can!==(b.kind?1:2)||i!==b.kind)return false;
    g.can=0;b.stage=3;g.seen=true;break;
   case 'pick':
    if(!b||b.stage<2||g.stock[b.kind]+(b.stage===3?2:1)>99)return false;
    g.stock[b.kind]+=b.stage===3?2:1;g.seeds[b.kind]++;g.plots[i]=null;break;
   case 'sell':case 'pack':
    if(site!==5||!g.stock[seed]||!wallet)return false;
    if(op==='pack'){
     if(g.packed[seed]>=99)return false;
     g.packed[seed]++;
    }else{
     if(!Number.isSafeInteger(wallet.coins+prices[seed]))return false;
     wallet.coins+=prices[seed];
    }
    g.stock[seed]--;break;
   case 'feed':
    if(site!==4||![1,2].includes(s.pet)||!g.stock[s.pet-1])return false;
    g.stock[s.pet-1]--;s.pet++;s.fed=s.tide;break;
   case 'follow':
    if(site!==4||s.pet!==3)return false;
    g.follow=!g.follow;if(g.follow)s.job=false;break;
   default:return false;
  }
  g.rev++;if(!["sell","pack"].includes(op))g.growTurn++;for(const q of g.plots)if(q?.stage===1&&q.due<=g.growTurn)q.stage=2;
  return true;
 }
 function mount(d,o){
  d.dataset.view='garden';
  d.innerHTML='<canvas class="beds444" tabindex="0" aria-label="Phòng ươm. WASD hoặc chạm sàn để đi."></canvas><div class="gh444"><button data-ben="back">‹ '+(o.street?'Phố':'Bến')+'</button><b></b><button data-ben="focus">Nhìn gần</button><button data-ben="lab">Ảnh · Dũng</button></div><div class="route444"></div><div class="gardentools"><output aria-live="polite"></output><div><button data-ben="seed"></button><button data-ben="do"></button><button data-ben="alt"></button></div></div>';
  const $=key=>d.querySelector('[data-ben="'+key+'"]'),cv=d.querySelector('.beds444'),c=cv.getContext('2d'),tip=d.querySelector('output');
  let state=o.read(),g=state.garden,seed=0,site=-1,t=0,alive=true,lock=0,msg='',until=0,main='',alt='';
  $('back').onclick=o.back;$('lab').onclick=o.photo;
  function show(text){msg=text;until=t+1.65}
  function ui(){
   const b=g.plots[site-1];
   let line='',label='',other='';main='';alt='';
   if(site<0){line='Chạm thiết bị để đi tới · WASD hoặc chạm sàn.';label=''}
   else if(site===6){line='Cửa ra · '+(o.street?'Bến Hàm Cá':'Về bến');label='Ra ngoài';main='exit'}
   else if(site===5){
    line=crops[seed]+' ×'+g.stock[seed]+' · '+effects[seed]+' · Đã gói '+g.packed[seed]+' · Túi đồ khi săn (1 món/kèo)';
    label='Bán 1 · '+G.QTien999.money(prices[seed]);other='Gói 1';
    if(g.stock[seed]){main='sell';if(g.packed[seed]<99)alt='pack'}
   }
   else if(site===0||site===3){
    const v=site===0?1:2;
    line=site===0?'Nấm mang ưa nước ngọt và bóng râm.':'Lá gỉ ưa nước lợ và ánh đèn.';
    if(g.can===v){label='Đã đầy';line+=' Mang tới luống.'}
    else{main='pump';label=g.can?'Đổi nước':'Bơm nước'}
   }else if(site===4){
    if(!state.pet){line='Cá bóng kính · Rửa âm bản ở phòng anh Dũng để ươm.';main='photo';label='Tới phòng ảnh'}
    else if(state.pet<3){
     const k=state.pet-1;line=(k?'Cá non':'Mầm')+' cần 1 '+crops[k]+'.';label='Cho ăn';
     if(g.stock[k])main='feed';else line+=' Gieo ở '+sites[k+1][1]+'.';
    }else{line='Cá trưởng thành · Có thể tưới nấm bên bạn.';main='follow';label=g.follow?'Về bể':'Đi theo'}
   }else if(!b){
    line=crops[seed]+' · '+(seed===site-1?'Hợp đất.':'Chậm thêm 1 lượt.')+' Cần nước '+water[seed+1].toLowerCase()+'.';
    if(g.stock[seed]>97)line='Kho gần đầy. Đổi giống.';else main='sow';label='Gieo';
   }else if(!b.stage){
    line=crops[b.kind]+' · Cần nước '+water[b.kind+1].toLowerCase()+'.';label='Tưới';
    if(g.can===b.kind+1)main='water';else line+=' Ghé '+sites[b.kind?3:0][1]+'.';
    if(g.follow&&state.pet===3&&!b.kind){alt='help';other='Nhờ cá'}else if(!b.kind&&rainToday(g)){alt='rain';other='Ú Mưa · Tưới'}
   }else if(b.stage===1){
    line='Còn '+(b.due-g.growTurn)+' lượt · Bơm nước hoặc chăm luống bên.';label='Đang lớn';
   }else{
    main='pick';label='Hái ×'+(b.stage===3?2:1);line=crops[b.kind]+(b.stage===3?' · Hai miệng cùng thở.':' đã chín.');
    if(b.stage===2&&b.kind===site-1){
     line+=' Thử nước '+water[2-b.kind].toLowerCase()+' để biến dị.';
     if(g.can===2-b.kind){alt='mutate';other='Đổi dòng'}
    }
   }
   for(const [k,v] of [['do',label],['alt',other],['seed',site===5?'Đổi món':crops[seed]+' ×'+g.seeds[seed]]])if($(k).textContent!==v)$(k).textContent=v;
   $('seed').hidden=![1,2,5].includes(site);$('do').hidden=!label;$('alt').hidden=!alt;$('do').disabled=!main;
   const status=site===5?('Kho · '+G.QTien999.money(LD.coins)):'Bình '+water[g.can]+' · Nấm '+g.stock[0]+' · Lá '+g.stock[1];
   const h=d.querySelector('b');if(h.textContent!==status)h.textContent=status;
   if(tip.textContent!==(t<until?msg:line))tip.textContent=t<until?msg:line;
  }
  function run(op){
   if(!op||performance.now()<lock||!alive)return;
   if(op==='exit')return o.back();
   if(op==='photo')return o.photo();
   const before=g.plots[site-1],next=o.apply(tx(g),op,site,seed);
   if(!next){show('Chưa lưu được. Kiểm tra kho hoặc tải lại.');return}
   lock=performance.now()+320;state=next;g=state.garden;
   if(op==='help')show('Cá tưới nấm. Bình vẫn còn nguyên.');
   if(op==='rain'){show('Ú Mưa hứng sương tưới Nấm. Bình vẫn nguyên.');G.QPetFollow444?.react('u-mua')}
   if(op==='mutate')show('Ống nước đập hai nhịp. Luống mọc thêm một đầu.');
   if(op==='pick')show('+'+(before.stage===3?2:1)+' '+crops[before.kind]+' · Giữ lại giống.');
   if(op==='feed')show(state.pet===3?'Cá đã lớn. Gọi nó đi cùng.':'Cá non mở mắt. Bữa sau ăn Lá gỉ.');
   if(op==='help')room.water();
   if(op==='pack')show('Đã gói 1 '+crops[seed]+'. Mở Túi đồ khi săn.');
   if(op==='sell')show('Đã bán 1 '+crops[seed]+' · +'+G.QTien999.money(prices[seed]));
   if(G.Q444SFX)G.Q444SFX.emit('garden.'+op);else G.QBell99?.fx(['pump','help','water'].includes(op)?'splash':'chime');ui();
  }
  $('do').onclick=()=>run(main);$('alt').onclick=()=>run(alt);
  $('seed').onclick=()=>{seed=1-seed;until=0;ui()};
  const black='#100f13',gold='#f4b35b',mint='#a8ec87',rust='#9c442a';
  function poly(fill,...p){
   c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
   c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=black;c.lineWidth=1.8;c.stroke();
  }
  function line(color,n,...p){
   c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
   c.strokeStyle=color;c.lineWidth=n;c.stroke();
  }
  function oval(x,y,a,b,color){
   c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  function glow(x,y,r,col){
   const light=c.createRadialGradient(x,y,0,x,y,r);
   light.addColorStop(0,col);light.addColorStop(1,col.slice(0,7)+'00');oval(x,y,r,r,light);
  }
  function fish(x,y,k,sign=1){
   c.save();c.translate(x,y);c.scale(sign*k,k);
   glow(0,0,44,'#70ffc16a');
   poly('#bf5428',-14,0,-30,-11,-26,0,-30,9);
   poly('#1a3936',-19,0,-6,-9,-8,-17,3,-10,15,-7,23,0,8,8,-8,7);
   for(let j=-9;j<6;j+=5)line('#dc8751',2,j,-6,j+3,5);
   oval(12,-2,4,4,mint);line(black,1.5,12,-5,12,1);c.restore();
  }
  function grow(kind,stage,x,q){
   c.save();c.translate(x,0);const k=[.28,.6,1,1.16][stage];
   c.scale(k,k);c.rotate(.047*Math.sin(q*2+x));
   const tint=stage===3?'#9de7fe':kind?'#ff7340':mint;
   if(stage>=2)glow(0,-31,49,tint+'66');
   if(!kind){
    poly('#ceaa78',-11,0,-5,-18,-10,-36,6,-36,4,-21,12,0);
    line('#513424',2,4,-1,0,-17,-5,-28);
    poly('#6b301e',-29,-27,-19,-40,-9,-53,4,-55,22,-42,31,-31,6,-24,-12,-24);
    poly(tint,-28,-29,-11,-36,5,-33,29,-31,9,-25,-15,-25);
    for(let i=-19;i<=19;i+=6)line('#2b2824',1.4,i,-30,i*.7,-25);
    oval(-7,-43,5,4,tint);oval(-6,-43,2,4,black);oval(7,-44,2,2,gold);
   }else{
    for(let i=-2;i<=2;i++){
     c.save();c.rotate(i*.44);const h=63-Math.abs(i)*8;
     poly(i%2?'#bc442d':'#522a23',0,0,-11,-27,-7,-h+11,0,-h,10,-29);
     line(tint,2,0,0,0,-h+5);line(gold,1,0,-24,7,-36);c.restore();
    }
   }
   if(stage===3){oval(0,-64,8,8,black);oval(0,-64,6,5,tint);oval(0,-64,2,5,black)}
   c.restore();
  }
  const room=G.QPhongB.mount(d,{...o,state:()=>state,grow,fish,exit:o.back,clear:()=>{if(until){until=0;ui()}},seed:()=>$('seed').click(),use:isAlt=>run(isAlt?alt:main),
   ui:(i,time)=>{const dirty=i!==site||!t||(t<until&&time>=until);site=i;t=time;if(dirty)ui()}});
  return ()=>{alive=false;room.stop()};
 }
 G.QVuon444=Object.freeze({recover,action,match,mount,snapshot});
})();
