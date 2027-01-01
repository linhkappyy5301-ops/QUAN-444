// Bến Hàm Cá • P1. The island owns time, trust, the wallet and the six lots.
// A tide advances only with a landed catch or a deliberate change of watch.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 // One hatch slot for the existing profile. Both temperaments share the same receipt.
 const hatchID='ben444:v1:am-ban-01:ca-bong-kinh';
 const orderPay=150,filmPay=180;
 const fish=['Cá đối','Cá đèn','Cá kìm','Cá bóng kính'];
 const places=['Cọc gỗ','Mạn ghe','Chân đèn'];
 const bait=['Cơm nguội','Tép bạc','Mồi đèn'];
 const wares=[
  ['Cơm nguội',0,6,'Cá đối và Cua Rác. Hết ghé lấy thêm.'],
  ['Tép bạc',12,4,'Cá kìm, cá đèn, cá bóng kính và Đỉa Hút.'],
  ['Mồi đèn',28,3,'Chỉ cá đèn. Gọi xa gấp đôi khi thả sâu.'],
  ['Tre mật',0,1,'Cần gốc · Chỉ đổi màu.'],
  ['Đèn bến',84,1,'Sơn xanh ánh đèn · Chỉ đổi màu.']
 ];
 function gear(x){
  const g=x.gear||{};
  return {stock:[12,8,0].map((v,i)=>g.stock?.[i]===undefined?v:int(g.stock[i],99)),
   owns:g.owns===true,skin:g.owns===true&&g.skin===1?1:0,rev:int(g.rev,Number.MAX_SAFE_INTEGER)};
 }
 function issue(expected,item){
  return commit((a,w)=>{
   const g=a.gear;
   if(g.rev!==expected||g.rev===Number.MAX_SAFE_INTEGER)return false;
   const [,price,n]=wares[item];
   if(item<3){
    if((!item&&g.stock[0])||g.stock[item]+n>99)return false;
    g.stock[item]+=n;w.coins-=G.QReview444?.price(price)??price;
   }else{
    if(item===4&&!g.owns){w.coins-=G.QReview444?.price(price)??price;g.owns=true}
    g.skin=item-3;
   }
   g.rev++;return true;
  });
 }
 function useBait(expected,i){
  return commit(a=>{
   const g=a.gear;
   if(g.rev!==expected||g.rev===Number.MAX_SAFE_INTEGER||!g.stock[i])return false;
   g.stock[i]--;g.rev++;return true;
  });
 }
 const people=[
  ['ba',0,'Bếp than','Cho cô con cá đối. Thằng nhỏ hết tiền, mà nó còn ngồi chờ cơm.','Kho cá đối chung cá đèn. Phần nó cô ghi sổ… rồi xé.'],
  ['bay',0,'Đầu cầu','Chú xin con cá kìm. Bển thiếu cơm, chú lấy tiền xe sao đặng.','Qua chân đèn, canh nước tối. Cá bóng kính chỉ ăn tép.'],
  ['vy',1,'Nhà máy','Cho tui mượn con cá đèn. Họ tính tiền điện cái bến này ba năm rồi.','Dây điện chưa hề mắc. Đèn tắt, cái bóng dưới sông mới sáng.'],
  ['tin',1,'Trạm phát','Còn cơm cá kho hông? Đài tắt rồi. Có đứa vẫn đọc tên tui.','Ba đèn trên bờ. Đỏ đổi xanh, xanh đổi đỏ. Sai một nhịp là nó đọc lại.']
 ];
 const gifts=[0,2,1,4],goods=[...fish,'Cơm cá kho'];
 const shops=[['food','Quán cơm','Mỗi phần bán thêm 20%'],['photo','Tiệm ảnh','Tặng thêm 1 Tiêu bản khi rửa ảnh'],['shop','Sửa xe','Tời máy giúp kéo bớt 1 nhịp']];
 const built=id=>LD.pho143?.lots?.some(b=>b?.id===id);
 const money=n=>G.QTien999?.balance(n)??n+' xu';
 const int=(v,max=99999)=>Number.isSafeInteger(v)&&v>=0?Math.min(v,max):0;
 function read(){
  const x=LD.ben444?.v===1?LD.ben444:{};
  const bag=goods.map((_,i)=>int(x.bag?.[i],12));
  return {v:1,garden:G.QVuon444.recover(x.garden),gear:gear(x),bag,log:fish.map((_,i)=>int(x.log?.[i])),tide:int(x.tide),shift:int(x.shift,1),
   met:int(x.met,15),help:int(x.help,15),story:int(x.story,3),pet:int(x.pet,3),
   receipt:x.receipt===hatchID||int(x.pet,3)>0?hatchID:null,bold:x.bold===true,job:x.job===true,loads:int(x.loads),fed:int(x.fed),orders:int(x.orders,4),sold:int(x.sold,24)};
 }
 const total=a=>a.reduce((n,v)=>n+v,0);
 const clock=s=>(G.Q72Life.read().slot+s.shift+Math.floor(s.tide/4))%2;
 const rank=s=>total(s.log)>=8?3:total(s.log)>=3?2:1;
 const bagSize=s=>total(s.bag);
 const ready=(s,i)=>people[i][1]===clock(s);
 const completed=(s,i)=>!!(s.help&1<<i);
 const npc=i=>LD_NPCS.find(n=>n.id===people[i][0]);
 // One write, including LD.trust and LD.crystals. Never award on render.
 function commit(change){
  // ldSave also accepts a no-op identical write. A stale command must report failure.
  try{if(Q98Save.local.getItem(ldKey11)!==ldLast11)return false}catch{return false}
  const old={ben444:LD.ben444,coins:LD.coins,crystals:LD.crystals,trust:LD.trust,specimenSpent:LD.specimenSpent};
  const s=read(),wallet={coins:LD.coins,crystals:LD.crystals,trust:{...LD.trust},specimenSpent:{...LD.specimenSpent}};
  if(!change(s,wallet)||bagSize(s)>12||[...s.bag,wallet.coins,wallet.crystals].some(n=>!Number.isSafeInteger(n)||n<0))return false;
  if(G.QReview444)return G.QReview444.commitPatch({...wallet,ben444:s});
  Object.assign(LD,wallet,{ben444:s});
  try{if(ldSave())return true}catch{}
  Object.assign(LD,old);
  if(old.ben444===undefined)delete LD.ben444;
  return false;
 }
 // Adapter for a confirmed hatch only. Never debit on opening a quote or importing.
 function incubate(id,bold){
  if(id!==hatchID||typeof bold!=='boolean')return false;
  return commit((a,w)=>{
   if(a.story!==3||a.pet||a.receipt||w.crystals<1)return false;
   a.receipt=id;a.pet=1;a.bold=bold;a.fed=a.tide;w.crystals--;return true;
  });
 }
 const d=D.createElement('dialog');d.id='ben444';d.setAttribute('aria-label','Bến Hàm Cá');
 let view='home',shore=-560,hook=0,person=0,stop=null,pattern='',message='',blocked=0;
 let streetReturn=null,streetLead=0,streetMode='garden',streetOrigin='street';
 const fail='Chưa lưu được. Kiểm tra túi hoặc tải lại hồ sơ.';
 function go(page,note=''){if(page!=='rumor')pattern='';view=page;message=note;draw()}
 function save(fn,page,note){go(page,commit(fn)?note:fail)}
 function draw(){
  stop?.();stop=null;
  d.dataset.view=view;
  const s=read(),night=clock(s),level=rank(s),buttons=[];
  const head=D.createElement('header'),body=D.createElement('section'),foot=D.createElement('footer');
  head.innerHTML='<div><small>ĐỜI SỐNG 444  /  P1</small><h2>Bến Hàm Cá</h2></div><div>'+money(LD.coins)+'<br>'+LD.crystals+' Tiêu bản</div>';
  const btn=(id,label,run,off=false,cls='')=>{
   const b=D.createElement('button');b.type='button';b.dataset.ben=id;b.className=cls;b.innerHTML=label;b.disabled=off;
   b.onclick=()=>{if(!d.open||!d.contains(b)||b.disabled||performance.now()<blocked)return;run()};
   buttons.push(b);return b;
  };
  const link=(id,label,page)=>btn(id,label,()=>go(page));
  const close=btn('exit','Đóng',()=>d.close());head.append(close);buttons.pop();
  const back=btn('back',streetReturn?(streetMode==='fish'?((view==='home'||view==='fish')?(streetOrigin==='island'?'‹ Về đảo':streetOrigin==='menu'?'‹ Việc làm':'‹ Về bến'):'‹ Câu cá'):'‹ Khu ươm'):view==='home'?'Về đảo':'‹ Bến Hàm Cá',()=>streetReturn?(streetMode==='fish'?(view==='home'||view==='fish'?d.close():go('fish')):go('garden')):view==='home'?d.close():go('home'));buttons.pop();
  foot.append(back);
  const title=(name,desc)=>{body.innerHTML='<h3>'+name+'</h3><p>'+desc+'</p>'};
  const tip=night?'Đêm':'Sáng';
  const wait=()=>btn('wait',night?'Ngắm bình minh':'Đợi chạng vạng',()=>save(a=>{a.shift^=1;return true},view,'Đổi ca ở bến · Không tốn lượt đảo.'));
  function ask(id,label,fn,page,note){
   btn(id,label,()=>{
    const receipt=JSON.stringify([LD.ben444,LD.coins,LD.crystals,LD.upgrades,LD.pho143]);
    const prior=view;
    title('Xác nhận',label);
    const yes=btn('yes','Đồng ý',()=>{
     blocked=performance.now()+350;
     if(receipt!==JSON.stringify([LD.ben444,LD.coins,LD.crystals,LD.upgrades,LD.pho143]))return go(prior,'Túi đã đổi. Xem lại nhé.');

     if(page==='forge'){const ok=fn();if(ok)G.Q444SFX?.emit('lab.forge');go('photo',ok?'Đã rèn đội trưởng.':fail)}
     else if(page==='hatch'){const ok=fn();if(ok)G.Q444SFX?.emit('lab.hatch');go('photo',ok?note:fail)}
     else{const ok=commit(fn);if(ok){const event=id.startsWith('sell')?'lab.sell':id.startsWith('give')||id.startsWith('share')?'lab.gift':id.startsWith('cook')?'lab.cook':null;if(event)G.Q444SFX?.emit(event)}go(page,ok?note:fail)}
    },false,'primary');
    const no=btn('no','Giữ lại',()=>go(prior));
    const box=D.createElement('article');box.append(no,yes);body.append(box);no.focus();
   });
  }
  const hint=!s.log[0]?'Ra cọc gỗ. Thả cơm nguội phía trước đàn cá đối.':
   !completed(s,0)?'Gặp Cô Ba Sườn ca sáng, biếu một cá đối để học kho cá.':
   !completed(s,3)?'Kho cá đối với cá đèn câu bằng tép ở mạn ghe. Mời Tín ăn tối.':
   !completed(s,1)?'Câu cá kìm bằng tép ở cọc gỗ. Chú Bảy chờ lúc sáng.':
   !completed(s,2)?'Đem cá đèn đến nhà máy gặp Vy ca đêm.':
   !s.log[3]?'Đêm xuống, thả tép ở chân đèn để bắt cá bóng kính.':
   s.story<2?'Tới trạm phát đêm nay. Đối chiếu lời Tín với bóng đèn.':
   s.story===2?'Có một âm bản ướt. Đem tới Phòng Rửa Ảnh.':
   s.pet===0?'Ảnh thứ hai có dấu mang. Rèn đội trưởng hoặc ươm mầm.':
   s.pet<3?'Cho ăn sau một lần câu. Mầm cần hai bữa.':
   'Bến đã có bạn kéo lưới. Thử nhận chuyến hàng ở bếp.';
  if(view==='home'){
   title(tip+' · Nước '+(s.tide%4<2?'lên':'ròng'),hint);
   body.classList.add('pier');
   body.dataset.night=night;
   const quay=D.createElement('div');quay.className='harbour';
   quay.innerHTML='<span class="skiff"></span><span class="lamp"></span><span class="reflection"></span>';
   body.prepend(quay);
   link('fish','Đi câu<small>Tay cần '+level+' · '+total(s.log)+' con</small>','fish').className='primary';
   link('people','Người quen<small>'+people.filter((_,i)=>completed(s,i)).length+'/4 lời nhờ</small>','people');
   link('bag','Bếp & chợ<small>Giỏ '+bagSize(s)+'/12</small>','bag');
   link('rumor','Đèn dưới nước<small>'+['Chưa có tin','Đài nhiễu','Âm bản ướt','Đã rửa'][s.story]+'</small>','rumor');
   link('photo','Phòng Rửa Ảnh<small>'+(s.pet?['','Mầm','Cá non','Trưởng thành'][s.pet]:'Anh Dũng')+'</small>','photo');
   link('garden','Khu ươm dị thể<small>Trồng · Ủ mẫu · Nuôi</small>','garden');
   link('shops','Xây phố<small>Việc ở bến</small>','shops');
   const marks=[
    'M6 4h11v4h-3v10a5 5 0 1 1-10 0v-3l5 4M12 4V1',
    'M4 22v-5l5-3 5 3v5M6 8l3-3 3 3-1 4H7ZM16 4h4v5h-4M16 13l5 2v5',
    'M2 11h20L18 20H6ZM7 7l2-4M13 7l2-4M18 7l2-4',
    'M2 12l5-6h10l5 6-5 6H7ZM10 12l2-3 2 3-2 3ZM3 22l17-20',
    'M3 4h18v16H3ZM3 9h18M8 4v5M16 4v5M7 16l4-4 4 4 2-2',
    'M12 21V9M12 15Q1 15 3 4Q13 4 12 15M12 11Q12 1 21 3Q22 12 12 11',
    'M3 20V9l7-5v5l8-5v8h3v8ZM8 20v-5h5v5'
   ];
   buttons.forEach((b,i)=>b.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+marks[i]+'"/></svg>'));
   wait();
  }else if(view==='garden'){
   stop=G.QVuon444.mount(d,{read,street:!!streetReturn,backLabel:streetReturn?(streetOrigin==='island'?'Về đảo':streetOrigin==='menu'?'Menu':null):null,lead:streetReturn?streetLead:G.Q75.main,back:()=>streetReturn?d.close():go('home'),photo:()=>go('photo'),
    apply:(id,op,site,seed,choice)=>commit((a,w)=>G.QVuon444.action(a,id,op,site,seed,w,choice))?read():null});
   return;
  }else if(view==='fish'){
   if(bagSize(s)>=12){
    title('Giỏ đầy','Bán, nấu hoặc biếu bếp để có chỗ cho cá.');
    link('bag','Mở giỏ','bag');wait();
   }else{
    d.dataset.view='river';
    stop=G.QCau444.mount(d,{backLabel:streetReturn?(streetOrigin==='island'?'Về đảo':streetOrigin==='menu'?'Việc làm':null):null,lead:streetReturn?streetLead:G.Q75.main,night,level,places,fish,bait,hook,shore,winch:built('shop'),count:bagSize(s),
     wares:wares.map(([name,price,n,desc])=>[name,G.QReview444?.price(price)??price,n,desc]),gear:s.gear,balance:()=>LD.coins,
     transact:(rev,i,cast)=> (cast?useBait:issue)(rev,i)?read().gear:null,
     move:(x,b)=>{shore=x;hook=b},back:()=>streetReturn&&streetMode==='fish'?d.close():go('home'),bag:()=>go('bag'),
     shift:()=>save(a=>{a.shift^=1;return true},'fish','Đổi ca'),
     land:kind=>land(read(),kind)});
    return;
   }
  }else if(view==='people'){
   title('Người quen · '+tip,'Chọn một người để xem lịch và món họ thích.');
   people.forEach(([id,h,loc],i)=>btn('n'+i,'<img src="assets/npc-'+id+'.webp" alt="">'+npc(i).name+'<small>'+(h?'Đêm':'Sáng')+' · '+loc+(completed(s,i)?' ✓':'')+'</small>',()=>{person=i;go('talk')}));
   wait();
  }else if(view==='talk'){
   const i=person,[id,h,loc,first,after]=people[i],j=gifts[i],met=s.met&1<<i;
   title(npc(i).name+' · '+ldTrust(id)+'/10',!ready(s,i)?'Gặp ở '+loc+' ca '+(h?'đêm':'sáng')+'. Thích '+goods[j]+'.':completed(s,i)?after:first);
   if(ready(s,i)){
    if(!met)btn('meet','Chào hỏi',()=>save((a,w)=>{a.met|=1<<i;w.trust[id]=Math.min(10,ldTrust(id)+1);return true},view,'Đã làm quen.'));
    else if(!completed(s,i)&&s.bag[j])ask('give','Tặng 1 '+goods[j],(a,w)=>{
     if(completed(a,i)||!ready(a,i))return false;
     a.bag[j]--;a.help|=1<<i;w.trust[id]=Math.min(10,ldTrust(id)+2);
     if(i===3)a.story=1;
     return true},view,after);
    else if(!completed(s,i))link('need','Tìm '+goods[j],j===4?'bag':'fish');
   }else wait();
   link('people','Sổ người quen','people');
  }else if(view==='bag'){
   title('Giỏ '+bagSize(s)+'/12 · Sổ loài',fish.map((n,i)=>(s.log[i]?n+' ×'+s.log[i]:'?')).join(' · '));
   if(completed(s,0)&&s.bag[0]&&s.bag[1])ask('cook','Kho 1 cá đối + 1 cá đèn → 1 cơm cá kho',a=>{a.bag[0]--;a.bag[1]--;a.bag[4]++;return true},view,'Cơm nóng rồi. Để dành cho Tín Radio nhé.');
   else link('recipe',completed(s,0)?'Cần 1 cá đối + 1 cá đèn':'Học nấu từ Cô Ba',completed(s,0)?'fish':'people');
   goods.forEach((n,i)=>{
    const price=[12,23,20,34,built('food')?76:64][i];
    if(!s.bag[i])return;
    // Limited P1 buy orders. Keep a way to clear a full basket without printing money.
    if(s.sold>=24)ask('share'+i,'Biếu bếp 1 '+n+' · Chợ đã mua đủ 24 phần, không nhận xu',a=>{a.bag[i]--;return true},view,'Bếp đã nhận.');
    else ask('sell'+i,'Bán 1 '+n+' · +'+money(price)+'<small>Có '+s.bag[i]+' · Chợ mua thêm '+(24-s.sold)+'</small>',(a,w)=>{
     if(a.sold>=24)return false;
     a.sold++;a.bag[i]--;w.coins+=price;return true
    },view,'Đã bán · +'+money(price));
   });
   if(s.story===3&&s.orders<4){
    const j=[2,3,1,0][s.orders];
    if(s.bag[4]&&s.bag[j]>=2)ask('order','Giao 1 cơm + 2 '+fish[j]+' · +'+money(orderPay)+(s.orders?'':' và 1 Tiêu bản'), (a,w)=>{a.bag[4]--;a.bag[j]-=2;if(!a.orders)w.crystals++;a.orders++;w.coins+=orderPay;return true},view,'Đã giao chuyến '+(s.orders+1)+'/4.');
    else link('order','Chuyến '+(s.orders+1)+'/4 · cần 1 cơm + 2 '+fish[j],'fish');
   }
   link('fish','Ra câu','fish');
  }else if(view==='shops'){
   title('Từ phố ra bến','Dùng chung các lô trên đảo. Chọn để xem giá và vị trí trước khi xây.');
   shops.forEach(([id,name,effect])=>btn(id,(built(id)?'✓ ':'')+name+'<small>'+effect+'</small>',()=>{
    d.close();G.QPho143.open(id)
   }));
  }else if(view==='rumor'){
   title('Đèn dưới nước',s.story>=2?'Ghe giấy trôi ngược, chở một âm bản. Em đứng câu một mình. Sao trong ảnh có hai cái bóng?':hint);
   if(s.story===1&&s.help===15&&s.log[3]&&night){
    title('Đài nhiễu · '+pattern.length+'/3','Đảo màu từng đèn trên bờ. Gõ ba nhịp cho bóng nước.');
    const lights=D.createElement('div');lights.className='signal';
    for(const [i,c] of ['Đỏ','Xanh','Đỏ'].entries()){
     const v=pattern[i],shadow=v==='X'?'Xanh':v==='Đ'?'Đỏ':'?';
     lights.insertAdjacentHTML('beforeend','<span><b data-lamp="'+c+'">'+c+'</b><b data-lamp="'+shadow+'">'+shadow+'</b></span>');
    }
    body.append(lights);
    for(const c of ['Đỏ','Xanh'])btn(c,c,()=>{
     pattern+=c[0];
     if(pattern.length<3)return draw();
     const ok=pattern==='XĐX';pattern='';
     if(ok)save(a=>{a.story=2;return true},view,'Đèn trên bờ tắt. Dưới sông vẫn sáng.');
     else go(view,'Chỉ nghe tiếng nước. Thử đảo từng màu.');
    });
   }else if(s.story>=2)link('photo','Tới anh Dũng','photo');
   else{link('people','Tìm người quen','people');wait()}
  }else if(view==='photo'){
   head.querySelector('h2').textContent='Phòng tối';head.querySelector('small').textContent='ANH DŨNG · HỒ SƠ DỊ THỂ';
   const lead=G.Q75.main??0,p=ldForgePrice(lead),gems=built('photo')?3:2;
   title('Phòng tối · Anh Dũng',s.story<2?hint:s.story===2?'Rửa một lần · '+gems+' Tiêu bản và '+money(filmPay):'Cá bóng kính · Dùng chung Tiêu bản. Ươm xong có thể thiếu để rèn.');
   title('Hồ sơ dị thể','Tiêu bản rơi theo loài đã quét. Chọn loài ở bình ươm.');
   const seen=G.QVuon444.farmSpecies(),proofRows=['Đã quét '+seen.length+' loài','Có '+seen.reduce((n,m)=>n+m.count,0)+' Tiêu bản dùng được','Mẫu dùng để ươm cũng có thể dùng rửa thẻ bài.'];
   const proofBox=D.createElement('div');proofBox.className='benProof444';proofRows.forEach(row=>{const x=D.createElement('p');x.textContent=row;proofBox.append(x)});body.append(proofBox);
   btn('photoProofs','Mở máy ảnh · Chụp / rửa',()=>{if(!d.open)return;import(new URL('photo-review444.mjs?v=1504',D.baseURI).href).then(m=>{if(d.open)m.enter(()=>{if(d.open)go('photo')})}).catch(()=>go('photo','Chưa mở được máy ảnh. Thử lại.'))});
   if(s.story===2)btn('print','Rửa âm bản',()=>save((a,w)=>{if(a.story!==2)return false;a.story=3;w.crystals+=gems;w.coins+=filmPay;return true},view,'Đã nhận phim và công tìm đèn.'));
   if(s.story===3&&!s.pet){
    for(const bold of [false,true])if(LD.crystals)ask(bold?'bold':'calm','Ươm 1 Tiêu bản · '+(bold?'Nước xiết / Dạn':'Nước êm / Điềm'),()=>incubate(hatchID,bold),'hatch','Mầm đã bám vào vảy. Câu thêm rồi cho ăn.');
    if(!LD.crystals)link('bag','Hết Tiêu bản · kiếm thêm từ kèo săn','home');
   }
   if(s.pet){
    title(['','Mầm','Cá non','Trưởng thành'][s.pet]+' · '+(s.bold?'Dạn':'Điềm'),'Cá bóng kính · Âm bản Bến Hàm Cá. '+(s.pet<3?'Mỗi lần câu xong cho ăn một cá đối.':'Kéo lưới mỗi '+(s.bold?3:2)+' lần câu · thêm 1 '+fish[s.bold?1:0]+'.'));
    const tank=D.createElement('div');tank.className='nursery';
    tank.innerHTML='<svg viewBox="0 0 200 80" aria-hidden="true"><g transform="translate(100 40) scale('+[0,.38,.66,1][s.pet]+')"><path fill="#0b1615" stroke="#b7754c" stroke-width="3" d="M-45 0 -83 -23 -72 0 -85 21 -45 6 -8 23 17 19 52 7 60 -2 32 -17 0 -22 -18 -35 -16 -18Z"/><path fill="#a4472c" d="M-43 0 -4 -15 16 -14 5 0 19 16 -8 16Z"/><path fill="none" stroke="#d1ac76" stroke-width="3" d="M-30 -8 -21 9M-17 -10 -7 15M-5 -13 3 12M12 -15 23 -3 15 13M22 16Q47 33 74 12"/><circle cx="35" cy="-4" r="8" fill="#aeff65"/><path d="M33 -10 37 -10 36 2 33 2Z"/></g></svg>';
    body.append(tank);link('garden','Tới bể trong vườn · Chăm bằng nông sản','garden');
    if(s.pet<3){
     if(s.bag[0]&&s.tide>s.fed)ask('feed','Cho ăn 1 cá đối',a=>{if(a.fed>=a.tide||a.pet>=3)return false;a.pet++;a.fed=a.tide;a.bag[0]--;return true},view,s.pet===2?'Đã lớn. Có thể phụ kéo lưới.':'Cá non đã biết bơi.');
     else link('fish','Câu cá đối ở cọc gỗ','fish');
    }else btn('job',s.job?'Cho nghỉ · '+s.loads+' lượt tích lũy':'Giao việc kéo lưới',()=>save(a=>{a.job=!a.job;if(a.job)a.garden.follow=false;return true},view,'Đã đổi ca.'));
   }

  }
  if(message){const n=D.createElement('output');n.textContent=message;body.append(n)}
  const box=D.createElement('article');box.append(...buttons);body.append(box);
  const wrap=D.createElement('div');wrap.className='benSheet';wrap.append(head,body,foot);d.replaceChildren(wrap);buttons.find(b=>!b.disabled)?.focus({preventScroll:true});
 }
 function land(s,kind){
   let msg='Đã câu '+fish[kind]+'.';
   const ok=commit(a=>{
    if(!Number.isInteger(kind)||kind<0||kind>=fish.length||a.tide!==s.tide||bagSize(a)>=12)return false;
    a.bag[kind]++;a.log[kind]++;a.tide++;
    const next=G.QVuon444.externalStep(a,'catch:'+a.tide,'fish');
    if(next){a.garden=next.garden;msg+=' Vườn +1 nhịp.';}
    if(a.pet===3&&a.job&&++a.loads>=(a.bold?3:2)&&bagSize(a)<12){
     a.loads=0;a.bag[+a.bold]++;msg+=' Kéo lưới thêm 1 '+fish[+a.bold]+'.';
    }
    return true;
   });
   return {ok,text:ok?msg:fail,count:bagSize(read()),level:rank(read())};
 }
 // Explicit local playtest link only. No story flag or calendar mutation.
 const demo=new URL(performance.getEntriesByType('navigation')[0]?.name||location.href).searchParams.get('ben444')==='1';
 if(demo){
  const launch=D.createElement('button');launch.id='tryBen444';launch.textContent='Chơi thử · Bến Hàm Cá';
  D.getElementById('titleScreen').append(launch);
  launch.onclick=()=>{G.Q72Life.open(true);G.QBen444.open()};
 }
 d.onclose=()=>{if(d.open)return;stop?.();stop=null;pattern='';blocked=0;d.replaceChildren();d.remove();const done=streetReturn;streetReturn=null;streetMode='garden';streetOrigin='street';done?.()};
 d.addEventListener('keydown',e=>{e.stopPropagation();if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault()});
 G.QBen444=Object.freeze({incubate,hatchID,snapshot:()=>G.QVuon444.snapshot(read()),
  growFromHunt(id){
   if(!G.QVuon444.flowEnabled()||!LD.ben444?.garden||mode!=='play'||!ldAccepted||!ldRewarded||ldContract?.id!==id||!Q4.plan||Q4.idx!==Q4.plan.length-1||ldContract.practice||Q4.spec?.practice||ldContract.arena999||ldContract.gate22||G.Q444StreetHub?.active||G.QArena999?.active||G.Q59Tap?.active||G.Q80Training?.active||G.Q18Practice?.active||G.Q76Beat?.training)return false;
   return commit(a=>{const next=G.QVuon444.externalStep(a,id,'hunt');if(!next)return false;a.garden=next.garden;return true});
  },
  enterLab(lead,done,origin='street'){
   if(d.open||G.Q72Life.read().run||typeof done!=='function')return false;
   streetLead=lead;streetReturn=done;streetMode='garden';streetOrigin=origin;D.body.append(d);go('garden');d.showModal();return true;
  },
  enterFishing(lead,done,origin='street'){
   if(d.open||G.Q72Life.read().run||typeof done!=='function')return false;
   streetLead=lead;streetReturn=done;streetMode='fish';streetOrigin=origin;D.body.append(d);go('fish');d.showModal();return true;
  },
  match:(id,op,food,token)=>commit(a=>G.QVuon444.match(a,id,op,food,token)),
  open(){
  if(d.open||!D.getElementById('life72')?.open||G.Q72Life.read().run)return;
  D.body.append(d);shore=-560;hook=0;go('home');d.showModal();
 }});
})();
