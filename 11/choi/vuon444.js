// Local B pilot. The legacy island clock and the pooled wallet stay with LD.
(()=>{
 'use strict';
 const G=globalThis,clamp=(v,l,h)=>Math.min(h,Math.max(l,v)),num=(v,n=1e8)=>Number.isSafeInteger(v)?clamp(v,0,n):0;
 const crops=['Nấm mang','Lá gỉ'],ids=['nam-mang','la-gi'],water=['Cạn','Ngọt','Lợ'];
 const sites=[[-450,'Bơm ngọt'],[-220,'Vòm râm'],[15,'Bãi sáng'],[250,'Bơm lợ'],[490,'Bể kính']];
 const prices=[12,15],effects=['Hồi 12% máu tối đa','Giảm 20% mức chậm do địa hình'];
 // Private, isolated pilot: no change to ordinary saves or the approved
 // calendar. Only committed work after the garden was fed/watered can help.
 const flowKinds=Object.freeze({hunt:'Thắng kèo săn',photo:'Nộp ảnh',ship:'Chốt ca giao hàng',mine:'Nhặt khoáng',fish:'Câu được cá'});
 const flowEnabled=()=>G.Q444Trial==='gardenflow1504';
 const flowDay=v=>typeof v==='string'&&/^\d+:[0-6]$/.test(v);
 function flowRead(v){return v?.v===1?{v:1,day:flowDay(v.day)?v.day:null,used:num(v.used,2),
  last:Object.hasOwn(flowKinds,v.last)?v.last:null,seen:Array.isArray(v.seen)?[...new Set(v.seen.filter(x=>typeof x==='string'&&x.length<=220))].slice(-96):[]}:null}
 const seedStock=[3,3],seedMax=12,canMax=4,plotSites=[1,2,7,8,9,10,11,12],penSites=[17,18,19],tubeSites=[21,22,23],ranchIDs=['cua-kim-sat','ma-ao-mua','ho-kim-giay'],ranchNames=['Cua Kìm Sắt','Ma Áo Mưa','Hổ Kim Giây'],ranchGoods=['Mảnh càng sắt','Dịch màng mưa','Vụn kim giây'],ranchPrices=[18,23,28];
 const plotIndex=site=>plotSites.indexOf(site),penIndex=site=>penSites.indexOf(site),tubeIndex=site=>tubeSites.indexOf(site),habitat=i=>i%2;
 const validProof=(key,i)=>key==='photo444/'+ranchIDs[i]+'/base'||key==='photo444/'+ranchIDs[i]+'/rare';
 const validSpecies=id=>typeof id==='string'&&id.length<=80&&/^[a-zA-Z0-9_-]+$/.test(id)&&!['constructor','prototype','__proto__'].includes(id);
 const farmSpecies=()=>G.Q78Album?.farmSpecies?.()||G.Q78Album?.inventory?.()||[];
 const speciesName=id=>farmSpecies().find(m=>m.id===id)?.name||G.Q78Album?.profile?.(id)?.name||ranchNames[ranchIDs.indexOf(id)]||id||'Chưa có dị thể';
 const capacity=b=>2+(b?.level||1),available=id=>G.Q78Album?.available?.(id)||0;
 const eligibleSpecies=b=>farmSpecies().filter(m=>!b.species||m.id===b.species).sort((a,b)=>Number(b.count>0)-Number(a.count>0)||a.name.localeCompare(b.name,'vi'));
 const petRoster=()=>{const r=G.QReview444?.snapshot?.();return (G.QReview444?.registry||[]).filter(x=>r?.pets?.includes(x.id)&&x.role!=='mount')};
 function fillPlots(g){for(let i=0;i<8;i++)if(!g.plots[i]){const j=g.plots.findIndex((b,j)=>j>=8&&b);if(j>=0){g.plots[i]=g.plots[j];g.plots[j]=null}}}
 
 function recover(raw){
  const x=raw?.v===1?raw:{},flow=flowRead(x.flow1504);
  const value={v:1,rev:num(x.rev),growTurn:num(x.growTurn??x.rev),can:num(x.can,2),canLeft:num(x.canLeft??(x.can?1:0),canMax),follow:x.follow===true,seen:x.seen===true,
   ...(flow?{flow1504:flow}:{}),
   doseUsed:num(x.doseUsed,4),boostUsed:num(x.boostUsed,2),
   rainDay:typeof x.rainDay==='string'&&/^\d+:[0-6]$/.test(x.rainDay)?x.rainDay:null,packed:ids.map((_,i)=>num(x.packed?.[i],99)),matchSeq:num(x.matchSeq),active:x.active===1||x.active===2?x.active:0,
   stock:ids.map((_,i)=>num(x.stock?.[i],99)),seeds:seedStock.map((v,i)=>num(x.seeds?.[i]??v,seedMax)),
   ranch:penSites.map((_,i)=>{
    const b=x.ranch?.[i],cur=b?.schema===3,old=b?.schema===2,used=old?[...new Set((Array.isArray(b.used)?b.used:[]).filter(key=>validProof(key,i)))]:[];
    const oldEgg=old&&b.egg&&used.includes(b.egg.proof)&&[1,2].includes(b.egg.stage);
    const level=cur?Math.max(1,num(b.level,3)):1;
    const count=cur?num(b.count,2+level):old?Math.min(num(b.count,3),Math.max(0,used.length-(oldEgg?1:0))):0;
    const sp=cur&&validSpecies(b.species)?b.species:old&&(count||oldEgg)?ranchIDs[i]:null;
    const egg=sp&&(oldEgg||cur&&b.egg?.species===sp&&[1,2].includes(b.egg.stage))?{species:sp,stage:b.egg.stage,due:num(b.egg.due)}:null;
    return {schema:3,species:sp||null,level,count:sp?count:0,due:cur||old?num(b.due):0,fed:(cur||old)&&count>0&&b.fed===true,goods:num(b?.goods,99),legacyCount:cur||old?num(b.legacyCount,3):num(b?.count,3),egg};

   }),
   plots:Array.from({length:12},(_,i)=>{
    const b=x.plots?.[i];
    return b&&[0,1].includes(b.kind)?{kind:b.kind,stage:num(b.stage,3),due:num(b.due)}:null;
   })};fillPlots(value);return value;
 }
 // A candidate, not a write. The work transaction owns the save. The
 // source adapters only call this after validating a new completion proof.
 function externalStep(base,id,kind,day=G.QReview444?.dayKey?.()){
  if(!flowEnabled()||base?.v!==1||!base.garden||!Object.hasOwn(flowKinds,kind)||!flowDay(day)||
   typeof id!=='string'||!id||id.length>200)return null;
  const g=recover(base.garden),f=flowRead(g.flow1504)||{v:1,day:null,used:0,last:null,seen:[]};
  const key=kind+':'+id;
  if(f.seen.includes(key)||(f.day===day&&f.used>=2)||g.rev>=1e8||g.growTurn>=1e8)return null;
  // No advance for empty beds, seedlings without water, dry eggs or an
  // unfed pen. A mature item cannot turn an unrelated job into free ticks.
  if(!g.plots.some(q=>q?.stage===1&&q.due>g.growTurn)&&
   !g.ranch.some(q=>q.egg?.stage===2&&q.egg.due>g.growTurn||q.count&&q.fed&&q.due>g.growTurn))return null;
  g.growTurn++;g.rev++;
  for(const q of g.plots)if(q?.stage===1&&q.due<=g.growTurn)q.stage=2;
  if(f.day!==day){f.day=day;f.used=0}f.used++;f.last=kind;f.seen.push(key);f.seen=f.seen.slice(-96);
  g.flow1504=f;
  return {...base,garden:g};
 }
 const tx=g=>'ben444:garden:v1:'+String(g.rev+1);
 const rainToday=g=>{const r=G.QReview444,day=r?.dayKey();return day&&r.following()==='u-mua'&&g.rainDay!==day?day:null};
 // Bơm 08 giữ tổng đã pha. Lưu số đã dùng cùng giao dịch túi đồ hoặc bình ươm.
 const doses=g=>Math.max(0,num(LD.review444?.mine?.heals,4)-num(g?.doseUsed,4));
 const boost=g=>num(LD.review444?.mine?.incubator,2)>num(g?.boostUsed,2);
 function snapshot(s){
  const g=s.garden;
  return {version:1,nextTransaction:tx(g),wallet:{coins:LD.coins,crystals:LD.crystals},album:{developed:s.story===3,mutated:g.seen},inventory:ids.flatMap((id,i)=>[
   {type:'produce',id,quantity:g.stock[i]},{type:'consumable',id,quantity:g.packed[i]},{type:'seed',id,quantity:g.seeds[i]}]).concat(doses(g)?[{type:'consumable',id:'tuy-den',quantity:doses(g)}]:[]),
   match:{effectSpec:g.active===1?{kind:'healMax',fraction:.12,trigger:'onceOnStart'}:g.active===2?{kind:'terrainSlow',penaltyMultiplier:.80,until:'matchEnd'}:null,sequence:g.matchSeq,active:g.active?ids[g.active-1]:null,effect:g.active?effects[g.active-1]:null},
   week:G.Q72Life.read().week,rep:G.Q72Life.read().rep,relationships:Object.entries(LD.trust||{}).map(([id,trust])=>({id,trust})),
   ranch:g.ranch.map((b,i)=>({...b,speciesName:speciesName(b.species),capacity:capacity(b)})),time:{unit:'garden-action',value:g.growTurn,tide:s.tide,slot:G.Q72Life.read().slot},pet:{stage:s.pet,following:g.follow,receipt:s.receipt}};
 }
 // Native consumption bridge. Only a newer match sequence can consume a portion.
 function match(s,id,op,food,token){
  const g=s.garden,k=ids.indexOf(food);
  if(id!==tx(g)||g.rev>=1e8||!Number.isSafeInteger(token)||token<1||token>1e8)return false;
  if(op==='use'){
   // Live bag uses a single persisted transaction, no stale active lock on reload.
   // Historical pilot start/end state is retained until a real new use.
   if(token<=g.matchSeq)return false;
   if(food==='tuy-den'){
    if(!doses(g))return false;
    g.doseUsed++;
   }else{
    if(k<0||!g.packed[k])return false;
    g.packed[k]--;
   }
   g.active=0;g.matchSeq=token;
  }else if(op==='start'){
   if(g.active||token<=g.matchSeq||k<0||!g.packed[k])return false;
   g.packed[k]--;g.active=k+1;g.matchSeq=token;
  }else if(op==='end'){
   if(!g.active||token!==g.matchSeq)return false;
   g.active=0;
  }else return false;
  g.rev++;return true;
 }
 function action(s,id,op,site,seed,wallet,choice){
  const g=s.garden,i=plotIndex(site),b=g.plots[i],p=penIndex(site),pen=g.ranch[p],ti=tubeIndex(site),tank=g.ranch[ti];
  if(id!==tx(g)||g.rev>=1e8||!(['ranch-sell','ranch-send'].includes(op)?[0,1,2]:[0,1]).includes(seed))return false;
  const drain=()=>{if(--g.canLeft<=0){g.canLeft=0;g.can=0}};
  switch(op){
   case 'pump':{
    if(site!==0&&site!==3)return false;
    const kind=site===0?1:2;
    if(g.can===kind&&g.canLeft===canMax)return false;
    g.can=kind;g.canLeft=canMax;break;
   }
   case 'sow':
    if(i<0||b||!g.seeds[seed]||g.stock[seed]>97)return false;
    g.seeds[seed]--;g.plots[i]={kind:seed,stage:0,due:0};break;
   case 'rain':{
    const day=rainToday(g);if(!day||!b||b.kind!==0||b.stage!==0)return false;
    g.rainDay=day;b.stage=1;b.due=g.growTurn+1+(habitat(i)===b.kind?1:2);break;
   }
   case 'water':case 'help':{
    if(!b||b.stage!==0)return false;
    const helper=op==='help';
    if(helper?!(s.pet===3&&g.follow&&b.kind===0):g.can!==b.kind+1)return false;
    if(!helper)drain();
    b.stage=1;b.due=g.growTurn+1+(habitat(i)===b.kind?1:2);break;
   }
   case 'mutate':
    if(!b||b.stage!==2||g.can!==(b.kind?1:2)||habitat(i)!==b.kind)return false;
    drain();b.stage=3;g.seen=true;break;
   case 'pick':
    if(!b||b.stage<2||g.stock[b.kind]+(b.stage===3?2:1)>99)return false;
    g.stock[b.kind]+=b.stage===3?2:1;g.seeds[b.kind]=Math.min(seedMax,g.seeds[b.kind]+1);g.plots[i]=null;fillPlots(g);break;
   case 'seed-buy':
    if(site!==5||!wallet||wallet.coins<5||g.seeds[seed]>=seedMax)return false;
    wallet.coins-=5;g.seeds[seed]++;break;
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
   case 'incubate-ranch':{
    if(!tank||tank.count>=capacity(tank)||tank.egg||!validSpecies(choice)||tank.species&&tank.species!==choice||!eligibleSpecies(tank).some(m=>m.id===choice)||!wallet)return false;
    if(!G.Q78Album?.farmDebit?.(wallet,choice,1))return false;
    tank.species=choice;tank.egg={species:choice,stage:1,due:0};break;
   }
   case 'ranch-upgrade':{
    if(!pen?.species||!pen.count||pen.level>=3||!wallet||!G.Q78Album?.farmDebit?.(wallet,pen.species,pen.level+1))return false;
    pen.level++;break;
   }
   case 'nourish-ranch':
    if(!tank?.egg||tank.egg.stage!==1||!g.stock[ti%2])return false;
    g.stock[ti%2]--;tank.egg.stage=2;tank.egg.due=g.growTurn+3;
    if(boost(g)){g.boostUsed++;tank.egg.due--}break;
   case 'hatch-ranch':
    if(!tank?.egg||tank.egg.stage!==2||tank.egg.due>g.growTurn||tank.count>=capacity(tank))return false;
    tank.count++;tank.egg=null;break;
   case 'ranch-feed':
    if(!pen?.count||pen.fed||g.stock[p%2]<1)return false;
    g.stock[p%2]--;pen.fed=true;pen.due=g.growTurn+3;break;
   case 'ranch-collect':
    if(!pen?.count||!pen.fed||pen.due>g.growTurn||pen.goods+pen.count>99)return false;
    pen.goods+=pen.count;pen.fed=false;pen.due=0;break;
   case 'ranch-sell':{
    const j=seed;
    if(site!==20||!g.ranch[j]?.goods||!wallet||!Number.isSafeInteger(wallet.coins+ranchPrices[j]))return false;
    g.ranch[j].goods--;wallet.coins+=ranchPrices[j];break;
   }
   case 'ranch-send':{
    const j=seed,pen=g.ranch[j];
    if(!flowEnabled()||site!==20&&site!==penSites[j]||!pen?.goods||!wallet||Object.hasOwn(wallet,'sapNghe1500'))return false;
    const next=G.QQuan1500?.stageGardenTransfer(pen.species);if(!next)return false;
    pen.goods--;wallet.sapNghe1500=next;break;
   }
   case 'feed':
    if(site!==4||![1,2].includes(s.pet)||!g.stock[s.pet-1])return false;
    g.stock[s.pet-1]--;s.pet++;s.fed=s.tide;break;
   case 'follow':
    if(site!==4||s.pet!==3)return false;
    g.follow=!g.follow;if(g.follow)s.job=false;break;
   default:return false;
  }
  g.rev++;if(!["sell","pack","ranch-send"].includes(op))g.growTurn++;for(const q of g.plots)if(q?.stage===1&&q.due<=g.growTurn)q.stage=2;
  return true;
 }
 // Re-run the exact transfer on a clone for validation; QReview owns the
 // atomic save and no other call can independently credit the stall.
 function stallTransferValid(before,after,stall){
  if(!flowEnabled()||before?.v!==1||after?.v!==1||!before.garden||!after.garden)return false;
  for(let j=0;j<3;j++){
   const trial={garden:recover(before.garden)},w={coins:LD.coins,crystals:LD.crystals};
   if(action(trial,tx(trial.garden),'ranch-send',20,j,w)&&
    JSON.stringify(trial.garden)===JSON.stringify(after.garden)&&JSON.stringify(w.sapNghe1500)===JSON.stringify(stall))return true;
  }
  return false;
 }
 function mount(d,o){
  d.dataset.view='garden';
  d.innerHTML='<canvas class="beds444" tabindex="0" aria-label="Khu ươm dị thể · Kéo cần bên trái hoặc dùng WASD để đi."></canvas><div class="gh444"><button data-ben="back">‹ '+(o.backLabel||(o.street?'Phố':'Bến'))+'</button><b></b><button data-ben="focus">Nhìn gần</button><button data-ben="lab">Phòng tối</button></div><div class="route444"></div><div class="gardentools"><output aria-live="polite"></output><div><button data-ben="seed"></button><button data-ben="do"></button><button data-ben="alt"></button><button data-ben="buy" hidden>Mua giống · 5 xu</button><button data-ben="extra" hidden></button></div></div>';
  const $=key=>d.querySelector('[data-ben="'+key+'"]'),cv=d.querySelector('.beds444'),c=cv.getContext('2d'),tip=d.querySelector('output');
  let state=o.read(),g=state.garden,seed=0,ranchChoice=0,site=-1,t=0,alive=true,lock=0,msg='',until=0,main='',alt='',extra='';
  $('back').onclick=o.back;$('lab').onclick=()=>room.visit(24);
  function show(text){msg=text;until=t+1.65}
  function ui(){
   const i=plotIndex(site),b=g.plots[i],p=penIndex(site),pen=g.ranch[p],ti=tubeIndex(site),tank=g.ranch[ti];
   let line='',label='',other='',bonus='';main='';alt='';extra='';
   if(site<0){line=flowEnabled()?(g.flow1504?.day===G.QReview444?.dayKey?.()&&g.flow1504.last?flowKinds[g.flow1504.last]+' · Vườn đã lớn thêm một nhịp. Hôm nay '+g.flow1504.used+'/2 nhịp.':'Chăm trước, rồi đi săn hoặc làm việc để cây và dị thể lớn thêm (2 nhịp/ngày).'):'Kéo cần bên trái để đi. Thả tay để dừng.';label=''}
   else if(site===6){line='Cửa ra · '+(o.backLabel?'Về '+o.backLabel:(o.street?'Về phố':'Về bến'));label='Ra ngoài';main='exit'}
   else if(site===24){line='Anh Dũng · Hồ sơ đã quét và rửa ảnh.';label='Vào phòng tối';main='photo'}
   else if(site===25){const pets=petRoster(),following=G.QReview444?.following?.();line=pets.length?(pets.length+' pet đã mở · '+(pets.find(p=>p.id===following)?.name||'Chưa có pet đi theo')):'Chưa có pet · Mở đồng hành từ nhiệm vụ và bến cá.';label='Chọn pet';if(pets.length)main='choose-pet'}
   else if(ti>=0){
    line='Bình ươm '+(ti+1)+(tank.species?' · '+speciesName(tank.species):' · Trống');
    if(!tank.egg){label='Chọn dị thể';if(tank.count<capacity(tank)){main='choose-species';line+=' · Dùng Tiêu bản đã quét.'}else{line+=' · Chuồng đã đầy.';label='Tới chuồng';main='to-pen'}}
    else if(tank.egg.stage===1){line+=' · Cần 1 '+crops[ti%2]+' làm dinh dưỡng.';label=boost(g)?'Nuôi · Tinh vọng −1 lượt':'Bổ sung dinh dưỡng';if(g.stock[ti%2])main='nourish-ranch'}
    else if(tank.egg.due<=g.growTurn){line+=' · Đã phát triển đủ.';label='Nở · Đưa về chuồng';main='hatch-ranch'}
    else {line+=' · Còn '+(tank.egg.due-g.growTurn)+' lượt chăm.';label='Đang ươm'}
   }else if(site===20){
    const j=ranchChoice;
    line='Mẫu nuôi '+speciesName(g.ranch[j].species)+' ×'+g.ranch[j].goods+' · '+G.QTien999.money(ranchPrices[j])+'/món';
    label='Bán 1';if(g.ranch[j].goods){main='ranch-sell';const quote=G.QQuan1500?.gardenQuote(g.ranch[j].species);if(quote){line+=' · Sạp: '+quote.name+(quote.can?'':' (đầy)');if(quote.can){alt='ranch-send';other='Gửi Sạp'}}}
   }else if(p>=0){
    line='Chuồng '+(p+1)+(pen.species?' · '+speciesName(pen.species):' · Trống')+' · '+pen.count+'/'+capacity(pen);
    if(!pen.count){line+=' · Chọn loài đã quét ở bình ươm.';label='Tới bình ươm';main='to-tube'}
    else if(pen.fed){if(pen.due<=g.growTurn){line+=' · Có mẫu nuôi';label='Thu sản phẩm';main='ranch-collect'}else{line+=' · Còn '+(pen.due-g.growTurn)+' lượt chăm';label='Đang nghỉ'}}
    else{line+=' · Ăn '+crops[p%2];label='Cho cả chuồng ăn';if(g.stock[p%2])main='ranch-feed';if(pen.count<capacity(pen)){alt='to-tube';other='Tới bình ươm'}}
   if(p>=0&&pen?.species&&pen.count&&pen.level<3){bonus='Nâng chuồng · '+(pen.level+1)+' mẫu';if(available(pen.species)>=pen.level+1)extra='ranch-upgrade'}
   if(p>=0&&pen?.goods){const quote=G.QQuan1500?.gardenQuote(pen.species);if(quote){line+=' · Hàng ×'+pen.goods;if(quote.can){alt='ranch-send';other='Gửi Sạp'}else line+=' · Sạp đầy'}}
   }else if(site===5){
    line=crops[seed]+' ×'+g.stock[seed]+' · '+effects[seed]+' · Đã gói '+g.packed[seed]+' · Túi đồ khi săn (1 món/kèo)';
    label='Bán 1 · '+G.QTien999.money(prices[seed]);other='Gói 1';
    if(g.stock[seed]){main='sell';if(g.packed[seed]<99)alt='pack'}else if(g.seeds[seed]<seedMax){if(LD.coins>=5)main='seed-buy';label='Mua giống · 5 xu';other=''}
    if(g.seeds[seed]<seedMax&&!alt&&g.stock[seed]){alt='seed-buy';other='Mua giống · 5 xu'}
   }
   else if(site===0||site===3){
    const v=site===0?1:2;
    line=site===0?'Nấm mang ưa nước ngọt và bóng râm.':'Lá gỉ ưa nước lợ và ánh đèn.';
    if(g.can===v&&g.canLeft===canMax){label='Đã đầy';line+=' Mang tới luống.'}
    else{main='pump';label=g.can?'Đổi nước':'Bơm nước'}
   }else if(site===4){
    if(!state.pet){line='Cá bóng kính · Rửa âm bản ở phòng anh Dũng để ươm.';main='photo';label='Tới phòng ảnh'}
    else if(state.pet<3){
     const k=state.pet-1;line=(k?'Cá non':'Mầm')+' cần 1 '+crops[k]+'.';label='Cho ăn';
     if(g.stock[k])main='feed';else line+=' Trồng thức ăn ở luống.';
    }else{line='Cá trưởng thành · Có thể tưới nấm bên bạn.';main='follow';label=g.follow?'Về bể':'Đi theo'}
   }else if(!b){
    line=crops[seed]+' · '+(seed===habitat(i)?'Hợp đất.':'Chậm thêm 1 lượt.')+' Cần nước '+water[seed+1].toLowerCase()+'.';
    if(g.stock[seed]>97){line='Kho gần đầy. Đổi giống.';label='Gieo'}else if(!g.seeds[seed]){line='Hết giống · Ghé kho nông sản.';label='Tới kho';main='to-store'}else{main='sow';label='Gieo'}
   }else if(!b.stage){
    line=crops[b.kind]+' · Cần nước '+water[b.kind+1].toLowerCase()+'.';label='Tưới';
    if(g.can===b.kind+1)main='water';else line+=' Ghé '+sites[b.kind?3:0][1]+'.';
    if(g.follow&&state.pet===3&&!b.kind){alt='help';other='Nhờ cá'}else if(!b.kind&&rainToday(g)){alt='rain';other='Ú Mưa · Tưới'}
   }else if(b.stage===1){
    line='Còn '+(b.due-g.growTurn)+' lượt · '+(flowEnabled()?'Chăm luống hoặc hoàn tất ca bên ngoài.':'Bơm nước hoặc chăm luống bên.');label='Đang lớn';
   }else{
    main='pick';label='Hái ×'+(b.stage===3?2:1);line=crops[b.kind]+(b.stage===3?' · Hai miệng cùng thở.':' đã chín.');
    if(b.stage===2&&b.kind===habitat(i)){
     line+=' Thử nước '+water[2-b.kind].toLowerCase()+' để biến dị.';
     if(g.can===2-b.kind){alt='mutate';other='Đổi dòng'}
    }
   }
   for(const [k,v] of [['do',label],['alt',other],['extra',bonus],['seed',site===20?'Đổi sản phẩm':site===5?'Đổi món':crops[seed]+' ×'+g.seeds[seed]]])if($(k).textContent!==v)$(k).textContent=v;
   $('seed').hidden=!(i>=0||site===5||site===20);$('do').hidden=!label;$('alt').hidden=!alt;$('do').disabled=!main;$('extra').hidden=!bonus;$('extra').disabled=!extra; $('buy').hidden=site!==5||g.seeds[seed]>=seedMax||!g.stock[seed]; $('buy').disabled=LD.coins<5;
   const status=site===5?('Kho · '+G.QTien999.balance(LD.coins)):'Bình '+water[g.can]+(g.can?' '+g.canLeft+'/'+canMax:'')+' · Nấm '+g.stock[0]+' · Lá '+g.stock[1];
   const h=d.querySelector('b');if(h.textContent!==status)h.textContent=status;
   if(tip.textContent!==(t<until?msg:line))tip.textContent=t<until?msg:line;
  }
  function openPicker(kind,slot){
   if(d.dataset.picking==='1')return;
   const pet=kind==='pet',rows=pet?petRoster():eligibleSpecies(g.ranch[slot]);
   const sheet=document.createElement('dialog');sheet.id='farmSpecies444';sheet.dataset.kind=kind;sheet.setAttribute('aria-label',pet?'Chọn pet':'Chọn dị thể đã quét');
   sheet.innerHTML='<header><div><small class="farmIndex444"></small><b></b></div><button type="button" data-close aria-label="Đóng">×</button></header><p aria-live="polite"></p><section></section><footer><button type="button" data-prev aria-label="Trang trước">‹</button><span></span><button type="button" data-next aria-label="Trang sau">›</button></footer>';
   let page=0;const title=sheet.querySelector('header b'),body=sheet.querySelector('section'),info=sheet.querySelector('footer span'),msg=sheet.querySelector('p'),close=()=>{d.dataset.picking='';if(sheet.open)sheet.close();sheet.remove();};
   sheet.querySelector('.farmIndex444').textContent=pet?'HỒ SƠ ĐỒNG HÀNH':'TỦ TIÊU BẢN / BÌNH 0'+(slot+1);
   title.textContent=pet?'Chọn pet':'Chọn dị thể';
   const pages=Math.max(1,Math.ceil(rows.length/4));
   function draw(){
    body.replaceChildren();info.textContent=(page+1)+' / '+pages;sheet.querySelector('[data-prev]').disabled=page===0;sheet.querySelector('[data-next]').disabled=page>=pages-1;
    if(!rows.length){const empty=document.createElement('p');empty.textContent=pet?'Chưa có pet.':'Chưa quét được dị thể nào. Đi săn và thu Tiêu bản trước.';body.append(empty)}
    for(const [index,m] of rows.slice(page*4,page*4+4).entries()){
     const b=document.createElement('button');b.type='button';b.className='farmChoice444';b.dataset.serial=String(page*4+index+1).padStart(2,'0');
     if(!pet){if(m.src&&!G.Q14Beasts?.has(m.id)){const img=new Image();img.src=m.src;img.alt='';b.append(img)}else{const cv=document.createElement('canvas');cv.width=144;cv.height=144;cv.dataset.frame788=m.frame||m.id;b.append(cv)}}
     else{const cv=document.createElement('canvas');cv.width=144;cv.height=116;b.append(cv);const pen=cv.getContext('2d'),atlas={'u-mua':'rain','muc-am-ban':'negative','ham-sap':'gate',nu:'nu'}[m.id];
      if(atlas){const im=new Image();im.onload=()=>{if(!cv.isConnected)return;const box={nu:[15,30,318,179],rain:[88,88,211,216],negative:[67,18,243,260],gate:[61,132,314,177]}[atlas];const [sx,sy,cw,ch]=box,k=Math.min(144/cw,116/ch);pen.drawImage(im,sx,sy,cw,ch,(144-cw*k)/2,(116-ch*k)/2,cw*k,ch*k)};im.src='review444/'+atlas+'.png'}
      else{pen.fillStyle='#a6dd93';pen.beginPath();pen.ellipse(68,63,34,18,0,0,Math.PI*2);pen.fill();pen.fillStyle='#ac7142';pen.beginPath();pen.moveTo(39,63);pen.lineTo(9,38);pen.lineTo(13,83);pen.closePath();pen.fill();pen.fillStyle='#141c16';pen.beginPath();pen.ellipse(92,59,6,8,0,0,Math.PI*2);pen.fill()}}

     const label=document.createElement('b');label.textContent=m.name;const count=document.createElement('small');
     count.textContent=pet?(G.QReview444?.following?.()===m.id?'Đang đi theo':'Gọi đi theo'):(m.count?'×'+m.count+' Tiêu bản':'Hết Tiêu bản');
     b.append(label,count);b.disabled=!pet&&m.count<1;b.onclick=()=>{close();if(pet){const want=G.QReview444?.following?.()===m.id?null:m.id;if(G.QReview444?.follow?.(want)){state=o.read();g=state.garden;room.react?.('pet-follow',25);show(want?m.name+' đi theo bạn.':'Pet về khu nghỉ.');ui()}else show('Chưa đổi được pet.')}else run('incubate-ranch',m.id)};
     body.append(b);
    }
    if(!pet)G.Q78Album?.illustrate?.(body);
    msg.textContent=pet?'Chọn pet đã mở. Bấm lại để cho nghỉ.':'Dùng 1 Tiêu bản của loài đã quét để ươm.';
   }
   sheet.querySelector('[data-close]').onclick=close;sheet.querySelector('[data-prev]').onclick=()=>{if(page>0){page--;draw()}};sheet.querySelector('[data-next]').onclick=()=>{if(page<pages-1){page++;draw()}};sheet.oncancel=e=>{e.preventDefault();close()};sheet.onclose=()=>{d.dataset.picking='';sheet.remove()};document.body.append(sheet);d.dataset.picking='1';sheet.showModal();draw();
  }
  function run(op,choice){
   if(!op||performance.now()<lock||!alive)return;
   if(op==='exit')return o.back();
   if(op==='photo')return o.photo();
   if(op==='choose-species')return openPicker('species',tubeIndex(site));
   if(op==='choose-pet')return openPicker('pet',0);
   if(op==='to-pen')return room.visit(penSites[tubeIndex(site)]);
   if(op==='to-tube')return room.visit(tubeSites[penIndex(site)]);
   if(op==='to-store')return room.visit(5);
   const before=g.plots[plotIndex(site)],next=o.apply(tx(g),op,site,['ranch-sell','ranch-send'].includes(op)?(site===20?ranchChoice:penIndex(site)):seed,choice);
   if(!next){show('Chưa lưu được. Kiểm tra kho hoặc tải lại.');return}
   lock=performance.now()+320;state=next;g=state.garden;room.react?.(op,site);
   if(op==='help')show('Cá tưới nấm. Bình vẫn còn nguyên.');
   if(op==='rain'){show('Ú Mưa hứng sương tưới Nấm. Bình vẫn nguyên.');G.QPetFollow444?.react('u-mua')}
   if(op==='mutate')show('Ống nước đập hai nhịp. Luống mọc thêm một đầu.');
   if(op==='pick')show('+'+(before.stage===3?2:1)+' '+crops[before.kind]+' · Giữ lại giống.');
   if(op==='feed')show(state.pet===3?'Cá đã lớn. Gọi nó đi cùng.':'Cá non mở mắt. Bữa sau ăn Lá gỉ.');
   if(op==='help')room.water();
   if(op==='incubate-ranch')show('Tiêu bản đã được đưa vào bình.');
   if(op==='nourish-ranch')show('Mầm dị thể bắt đầu phát triển.');
   if(op==='hatch-ranch')show('Dị thể đã nở, chuyển đến khu nuôi.');
   if(op==='ranch-upgrade')show('Chuồng đã được mở rộng.');
   if(op==='ranch-feed')show('Cả chuồng đang tiêu hóa.');
   if(op==='ranch-collect')show('Đã nhập sản phẩm dị thể vào kho.');
   if(op==='seed-buy')show('Đã mua 1 giống '+crops[seed]+'.');
   if(op==='ranch-sell')show('Đã bán một sản phẩm.');
   if(op==='ranch-send')show('Đã gửi 1 món sang Sạp. Nhận công khi bán.');
   if(op==='pack')show('Đã gói 1 '+crops[seed]+'. Mở Túi đồ khi săn.');
   if(op==='sell')show('Đã bán 1 '+crops[seed]+' · +'+G.QTien999.money(prices[seed]));
   if(G.Q444SFX)G.Q444SFX.emit('garden.'+op);else G.QBell99?.fx(['pump','help','water'].includes(op)?'splash':'chime');ui();
  }
  $('do').onclick=()=>run(main);$('alt').onclick=()=>run(alt);$('extra').onclick=()=>run(extra);
  $('buy').onclick=()=>run('seed-buy');$('seed').onclick=()=>{if(site===20)ranchChoice=(ranchChoice+1)%3;else seed=1-seed;until=0;ui()};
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
  const room=G.QFarm1445.mount(d,{...o,state:()=>state,grow,fish,exit:o.back,clear:()=>{if(until){until=0;ui()}},seed:()=>$('seed').click(),use:isAlt=>run(isAlt?alt:main),
   ui:(i,time)=>{const dirty=i!==site||!t||(t<until&&time>=until);site=i;t=time;if(dirty)ui()}});
  return ()=>{alive=false;delete d.dataset.picking;const sheet=document.getElementById('farmSpecies444');if(sheet?.open)sheet.close();sheet?.remove();room.stop()};
 }
 G.QVuon444=Object.freeze({recover,action,match,mount,snapshot,doses,flowEnabled,externalStep,stallTransferValid,plotSites,penSites,tubeSites,ranchIDs,ranchNames,ranchGoods,speciesName,capacity,farmSpecies,petRoster});
})();
