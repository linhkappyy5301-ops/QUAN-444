// Sổ nhiệm vụ. All permanent unlocks, cooldown-independent equipment,
// quest receipts and the wallet travel together in the active save.
(()=>{
 'use strict';
 const G=globalThis,acc=G.Q77Acc,PRICE=180;
 const weekly=[
  {k:'win',n:3,t:'Thắng 3 hợp đồng',hint:'Đưa cả đội qua cổng cuối.',xu:110},
  {k:'skill',n:12,t:'Dùng chiêu 12 lần',hint:'Ra chiêu tốn năng lượng trong kèo.',xu:70},
  {k:'mark',n:6,t:'Hạ 6 quái còn dấu',hint:'Quét gần quái rồi đánh khi dấu còn sáng.',xu:90}
 ];
 const targets82={
  hoa:{name:'Hoa Huyết',rank:'S',art:'hoa',n:2,how:'Đánh dấu rồi hạ 2 con khi dấu còn sáng.',where:'Hẻm, chợ hoặc cống từ hạng E.'},
  mom:{name:'Mồm Cống',rank:'S',art:'boss',n:2,how:'Hạ trùm Mồm Cống 2 lần.',where:'Hợp đồng săn trùm hạng S.'},
  randen:{name:'Rắn Đen',rank:'S',art:'snake',n:2,how:'Hạ Rắn Đen 2 lần ở hạng S.',where:'Đĩa 444 · Rắn Đen Freestyle!'},
  meteor:{name:'Sao Băng',rank:'S+',art:'meteor',n:1,how:'Hạ Sao Băng trong 30 giây.',where:'Sao rơi trên phố từ hạng D.'},
  thanchet:{name:'Thần Chết Không Miệng',rank:'S+',art:'reaper',n:1,how:'Hạ trùm hạng S khi đang tiến hóa.',where:'Đĩa 444 · Thần Chết Không Có Miệng!'}
 };
 const ids=Object.keys(targets82);
 const number=(n,max=999999)=>Number.isSafeInteger(n)&&n>0?Math.min(n,max):0;
 const hero=i=>Number.isInteger(i)&&i>=0&&i<chars.length&&G.Q75.unlocked(i);
 const dayKey=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('/');
 function monday(){
  const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);
  return dayKey(d);
 }
 const old=LD.missions82||{},week=monday(),prior=old.tailor85;
 // A special specimen is a complete batch of n eligible kills. Keep the
 // partial batch on save, while one batch permanently unlocks its skill.
 const limit=id=>targets82[id].n*10;
 const s=LD.missions82={v:1,week,daily:old.daily,done:number(old.done),date:!!old.date,
  weeks:number(old.weeks),counts:weekly.map((w,i)=>week===old.week?number(old.counts?.[i],w.n):0),
  hunts:Object.fromEntries(ids.map(id=>[id,number(old.hunts?.[id],limit(id))])),
  second:chars.map((_,i)=>hero(i)&&old.second?.[i]===true),gear:[]};
 const hasSecond=i=>hero(i)&&s.second[i]===true;
 const got=id=>ids.includes(id)&&s.hunts[id]>=targets82[id].n;
 // v8.5. One catalogue for the wardrobe, rewards desk and equip checks.
 // Permanent milestones never use the wallet balance or consume a skill unlock.
 const batches=id=>Math.floor(s.hunts[id]/targets82[id].n);
 function samples(){
  let total=0,plus=0,kinds=0;
  for(const id of ids){
   const n=batches(id);
   if(n)kinds++;
   total+=n;
   if(targets82[id].rank==='S+')plus+=n;
  }
  return {total:Math.min(total,10),plus:Math.min(plus,5),kinds:Math.min(kinds,2)};
 }
 // This ledger belongs to the fresh season. No pre-reset ownership grants.
 const marks=s.tailor85={ultimate98:true,sea:number(prior?.sea,5)};
 const tiers=[
  ['Thường','#b8e0ae'],['Hiếm','#78d7ff'],['Sử thi','#d4a6ff'],
  ['Huyền thoại','#ffad54'],['Ultimate','#c4ff50']
 ];
 function port(){
  // A completed set is already in s.weeks. Never count this week's three
  // tasks twice, or combine partial sets across the Monday reset.
  const done=weekly.filter((w,i)=>s.counts[i]===w.n).length;
  return Math.min(15,3*s.weeks+(done===3?0:done))+marks.sea;
 }
 function moon(){
  const {total,plus,kinds}=samples();
  // Reserve five of ten slots for S+ and the final slot for diversity.
  return Math.min(total,5+plus,kinds===2?10:9);
 }
 const spring={3:'thien-dieu-xuan-ve',4:'tiet-thanh-minh'};
 const catalog=[
  ['hip-hop',0,0,3,'kèo','Xong 3 kèo Săn ảnh, Đào đá hoặc Làm thêm.',()=>G.Q72Life?.favors?.()],
  ['dung-may',1,0,4,'mẫu','Quét 4 tiêu bản trong hợp đồng.'],
  ['linh-bang',2,0,8,'viên','Nhặt 8 tinh thể trong hợp đồng.'],
  ['hac-hoa',0,1,2,'kèo','Duy dẫn đội thắng 2 hợp đồng.'],
  ['dung-hao',1,1,5,'chuyến','Giao cơm thành công 5 chuyến.',()=>G.Q72Life?.deliveries?.()],
  ['linh-hoa',2,1,18,'quái','Linh dẫn đội hạ 18 dị thể.'],
  ['qua-tai',0,2,16,'quái','Hạ 16 dị thể khi Duy đang hóa quái.'],
  ['dung-long',1,2,12,'quái','Dũng dẫn đội hạ 12 quái còn dấu quét.'],
  ['linh-loi',2,2,18,'lần','Linh ra chiêu tốn năng lượng 18 lần.'],
  ['anh-hung',0,3,3,'kèo','Duy thắng 3 kèo không trúng đòn.'],
  ['linh-hoang',2,3,4,'kèo','Linh dẫn đội thắng 4 kèo hạng D trở lên.'],
  ['bach-kim',5,3,3,'kèo','Dacol tiến hóa và thắng 3 kèo hạng C trở lên.'],
  [spring[3],3,3,1,'kèo S','Thiện dẫn đội thắng kèo hạng S.'],
  [spring[4],4,3,1,'kèo S','Khang dẫn đội thắng kèo hạng S.'],
  ['ben-cang',0,4,20,'mốc','Đủ 3 việc mỗi tuần. Duy dẫn đội.',port],
  ['trang-non',2,4,10,'mốc','Thu đủ tiêu bản. Tính cả mẫu lặp.',moon],
  ['xuan-ve',0,4,5,'kèo S','Duy dẫn đội và hóa quái mỗi kèo.']
 ];
 const bySkin=new Map(catalog.map(row=>[row[0],row]));
 for(const [id,,,need,,,read] of catalog)if(!read)marks[id]=number(prior?.[id],need);
 for(const id of Object.values(spring))if(!hero(bySkin.get(id)[1]))marks[id]=0;
 const wardrobeKeys=['names','dungNames','linNames','thienNames','khangNames','dacolNames'];
 function progress(row){
  const [id,,,need,,,read]=row;
  return number(read?read():marks[id],need);
 }
 function outfit(id){
  const row=bySkin.get(id);if(!row)return null;
  const [,who,tier,need,unit,text]=row,[rarity,tone]=tiers[tier];
  const have=progress(row),owned=have>=need;
  const names=G.Q444Skins?.[wardrobeKeys[who]];
  const goal=owned&&(who===3||who===4||tier===4)?names?.[id]?.[1]||text:text;
  let steps='';
  if(!owned&&id==='ben-cang')steps=Math.min(s.weeks,5)+'/5 tuần · Thắng '+marks.sea+'/5 kèo S';
  if(!owned&&id==='xuan-ve')steps='Thắng '+have+'/5 kèo S';
  if(!owned&&id==='trang-non'){
   const {total,plus,kinds}=samples();
   steps=total+'/10 mẫu · '+plus+'/5 S+ · '+kinds+'/2 loài';
  }
  return {id,hero:who,name:names?.[id]?.[0]||id,rarity,tier,tone,goal,have,need,owned,unit,steps};
 }
 const skin=id=>{const row=bySkin.get(id);return id==='original'||!!row&&progress(row)>=row[3]};
 const outfits=()=>catalog.map(([id])=>outfit(id));
 function countOutfits(key,n){
  let changed=false;
  function add(id,amount=1){
   const cap=bySkin.get(id)[3];
   if(marks[id]>=cap)return;
   marks[id]=Math.min(cap,marks[id]+amount);changed=true;
  }
  const run=G.Q75.trial;
  if(key==='scan')add('dung-may',n);
  if(key==='gem')add('linh-bang');
  if(!run)return changed;
  const lead=run.lead;
  if(key==='win'){
   const rank=LD_RANKS.indexOf(ldContract.rank);
   if(lead===0){
    add('hac-hoa');
    if(!run.hit)add('anh-hung');
    if(ldContract.rank==='S'){
     if(marks.sea<5){marks.sea++;changed=true}
     if(run.evolved)add('xuan-ve');
    }
   }
   if(lead===2&&rank>=2)add('linh-hoang');
   // Use the captain recorded at deployment, independent of active supports.
   if(spring[lead]&&hero(lead)&&ldContract.rank==='S')add(spring[lead]);
   if(lead===5&&rank>=3&&run.evolved)add('bach-kim');
  }
  if(key==='kill'&&lead===2)add('linh-hoa');
  if(key==='kill'&&lead===0&&active===0&&over>0)add('qua-tai');
  if(key==='mark'&&lead===1)add('dung-long');
  if(key==='skill'&&active===2)add('linh-loi');
  return changed;
 }

 const used=()=>s.second.filter(Boolean).length;
 const validSlot=(i,j)=>hero(i)&&(j===0||j===1&&hasSecond(i));
 s.gear=chars.map((_,i)=>{
  const a=old.gear?.[i];
  return a&&validSlot(i,a.slot)&&got(a.id)?{slot:a.slot,id:a.id}:null;
 });
 const equipped=(i,j)=>validSlot(i,j)&&s.gear[i]?.slot===j&&got(s.gear[i].id)?s.gear[i].id:null;
 const eligible=()=>ldAccepted&&ldContract&&Q4.spec&&!Q4.spec.practice&&!G.Q59Tap?.active&&
  !G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q444StreetHub?.active;
 const fighting=()=>mode==='play'&&!ldRewarded&&eligible();
 const newDay=()=>{
  const d=acc.daily;
  if(!d)return false;
  if(s.daily?.day!==d.day){
   // Count pre-update completed orders once without paying for them twice.
   if(!s.daily)s.done+=d.orders.filter(o=>o.done).length;
   s.daily={day:d.day,orders:d.orders,chest:d.chest};
   return true;
  }
  s.daily.orders=d.orders;
  return false;
 };
 function refresh(){
  const key=monday(),different=s.week!==key,day=newDay();
  if(different){s.week=key;s.counts=weekly.map(()=>0)}
  if(different||day)G.Q82UI?.changed();
 }
 const rows=()=>acc.daily?.orders.map(o=>({...acc.ORDERS.find(d=>d.id===o.id),have:o.have,done:o.done}))||[];
 const weekRows=()=>weekly.map((w,i)=>({...w,have:s.counts[i],done:s.counts[i]===w.n}));
 let storageError=false;
 function save(){
  storageError=ldSave()===false;
  if(!storageError)acc.reflect();
  return !storageError;
 }
 function notify(label){
  G.Q82UI?.changed();
  if(mode==='play')toast(label);
 }
 function award(r){
  LD.coins+=r.xu||0;LD.xp+=r.xp||0;LD.crystals+=r.cr||0;
 }
 function advance(key,n=1,hunt=null){
  acc.tick();refresh();
  const d=acc.daily,labels=[];
  const priorUnlocks=catalog.map(row=>progress(row)>=row[3]);
  let changed=countOutfits(key,n),newSpecimen=false;
  for(const o of d?.orders||[]){
   const def=acc.ORDERS.find(a=>a.id===o.id);
   if(o.done||def.k!==key)continue;
   changed=true;o.have=Math.min(def.n,o.have+n);
   if(o.have===def.n){
    o.done=true;s.done++;award(acc.ORDER_PAY);labels.push('Nhiệm vụ ngày · +50 xu · +20 XP');
    if(!d.chest&&d.orders.every(a=>a.done)){
     s.daily.chest=d.chest=true;award(acc.CHEST);labels[labels.length-1]='Đủ 3 việc · +170 xu · +20 XP · +1 tinh thể';
    }
   }
  }
  weekly.forEach((w,i)=>{
   if(w.k!==key||s.counts[i]>=w.n)return;
   changed=true;s.counts[i]=Math.min(w.n,s.counts[i]+n);
   if(s.counts[i]===w.n){
    s.done++;award(w);labels.push('Nhiệm vụ tuần · +'+w.xu+' xu');
    if(weekRows().every(x=>x.done)){
     s.weeks++;award({xu:120});
     labels.push('Xong tuần · Thưởng thêm 120 xu');
    }
   }
  });
  if(hunt&&s.hunts[hunt]<limit(hunt)&&(!got(hunt)||!skin('trang-non'))){
   changed=true;
   const h=targets82[hunt],first=!got(hunt),count=++s.hunts[hunt];
   newSpecimen=first&&got(hunt);
   labels.push(count%h.n?h.name+' · '+(count%h.n)+'/'+h.n:'Tiêu bản '+h.rank+' · '+h.name);
  }
  if(!changed)return;
  if(!save())return notify('Máy hết chỗ lưu · Tiến trình chỉ giữ trong phiên này');
  if(newSpecimen)G.Q444Cut?.('specimen');
  const gifts=catalog.flatMap(([id],i)=>!priorUnlocks[i]&&skin(id)?[outfit(id).name]:[]);
  if(gifts.length)labels.push('Mở trang phục · '+gifts.join(' · '));
  if(labels.length)notify(labels.at(-1));
 }
 // Hooked at the actual damage/settlement sites. Despawns, scene changes,
 // damage against corpses and add cleanup after a boss never count as hunts.
 const credited=new WeakSet(),bossClaims=new WeakSet();
 function defeat(e){
  if(!fighting()||!e?.dead||e.hp>0||e.lwSpawn||credited.has(e))return;
  credited.add(e);
  let id=null;
  if(e.meteor64&&G.Q64Meteor?.state?.entity===e&&G.Q64Meteor.state.phase==='won')id='meteor';
  else if(e===boss){
   if(ldContract.rank==='S'&&Q4.spec.boss&&!bossClaims.has(ldContract)){
    if(e.kind==='randen'&&ldContract.song===2)id='randen';
    else if(e.kind==='thanchet'&&ldContract.song===8&&over>0)id='thanchet';
    else if(e.qKind==='mom'&&e.song==null&&ldContract.song==null&&!ldContract.a5&&!ldContract.dem&&e.dem==null)id='mom';
    if(id)bossClaims.add(ldContract);
   }
  }else if(e.qKind==='hoa'&&enemies.includes(e)&&!e.hem62&&!e.sg&&!e.infected64&&e.dem==null&&e.marked>0)id='hoa';
  advance('kill',1,id);
  if(e.marked>0)advance('mark');
 }
 function event(k,n){
  if(k==='date'){
   if(!s.date&&hero(2)){s.date=true;save();G.Q82UI?.changed()}
  }else if(k==='win'){
   if(eligible()&&ldRewarded&&G.Q75.trial&&q4Final()&&ldReady()&&!credited.has(ldContract)){
    credited.add(ldContract);advance('win');
   }
  }else if(fighting()&&['scan','gem','skill'].includes(k))advance(k,k==='scan'&&Number.isInteger(n)&&n>0?n:1);
 }
 const resting=()=>['menu','hq','select','board','end'].includes(mode)&&!G.Q59Tap?.active;
 const buyable=i=>hero(i)&&!hasSecond(i)&&s.done>used()&&LD.coins>=PRICE;
 function unlock(i){
  if(!resting()||!buyable(i))return false;
  const previous=LD.coins;
  LD.coins-=PRICE;s.second[i]=true;
  if(!save()){LD.coins=previous;s.second[i]=false;return false}
  if(mode==='menu')ldBuildMenu();
  return true;
 }
 function equip(i,j,id){
  if(!resting()||!validSlot(i,j)||id!==null&&!got(id))return false;
  const previous=s.gear[i];
  s.gear[i]=id===null?null:{slot:j,id};
  if(!save()){s.gear[i]=previous;return false}
  return true;
 }
 G.Q82=Object.freeze({hasSecond,equipped,event,defeat,skin,outfit,outfits,refresh,got,rows,weekRows,hunts:targets82,
  price:PRICE,buyable,unlock,equip,resting,open:(...args)=>G.Q82UI?.open(...args),
  get state(){return s},get used(){return used()},get storageError(){return storageError}});
 // A weekly reset also works with a menu left open over Sunday midnight.
 G.addEventListener('focus',()=>{acc.tick();refresh()});
})();
