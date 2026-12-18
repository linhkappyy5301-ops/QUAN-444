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
 const old=LD.missions82||{},week=monday();
 const s=LD.missions82={v:1,week,daily:old.daily,done:number(old.done),date:!!old.date,
  weeks:number(old.weeks),counts:weekly.map((w,i)=>week===old.week?number(old.counts?.[i],w.n):0),
  hunts:Object.fromEntries(ids.map(id=>[id,number(old.hunts?.[id],targets82[id].n)])),
  second:chars.map((_,i)=>hero(i)&&old.second?.[i]===true),gear:[]};
 const hasSecond=i=>hero(i)&&s.second[i]===true;
 const got=id=>ids.includes(id)&&s.hunts[id]>=targets82[id].n;
 const skin=id=>id==='ben-cang'?s.weeks>=1:id==='trang-non'?ids.filter(got).length>=2:false;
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
  let changed=false,newSpecimen=false;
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
     labels.push(s.weeks===1?'Trang phục mới · Đêm Bến Cảng':'Xong tuần · Thưởng thêm 120 xu');
    }
   }
  });
  if(hunt&&!got(hunt)){
   changed=true;
   const h=targets82[hunt];s.hunts[hunt]++;
   newSpecimen=got(hunt);
   labels.push(newSpecimen?'Tiêu bản '+h.rank+' · '+h.name:h.name+' · '+s.hunts[hunt]+'/'+h.n);
  }
  if(!changed)return;
  if(!save())return notify('Máy hết chỗ lưu · Tiến trình chỉ giữ trong phiên này');
  if(newSpecimen)G.Q444Cut?.('specimen');
  if(labels.length)notify(labels.at(-1));
 }
 // Hooked at the actual damage/settlement sites. Despawns, scene changes,
 // damage against corpses and add cleanup after a boss never count as hunts.
 const credited=new WeakSet();
 function defeat(e){
  if(!fighting()||!e?.dead||e.hp>0||e.lwSpawn||credited.has(e))return;
  credited.add(e);
  let id=null;
  if(e.meteor64)id='meteor';
  else if(e===boss){
   if(ldContract.rank==='S'&&Q4.spec.boss){
    if(e.kind==='randen'&&ldContract.song===2)id='randen';
    else if(e.kind==='thanchet'&&ldContract.song===8&&over>0)id='thanchet';
    else if(e.qKind==='mom'&&e.song==null&&ldContract.song==null&&!ldContract.a5&&!ldContract.dem&&e.dem==null)id='mom';
   }
  }else if(e.qKind==='hoa'&&!e.hem62&&!e.sg&&!e.infected64&&e.dem==null&&e.marked>0)id='hoa';
  advance('kill',1,id);
  if(e.marked>0)advance('mark');
 }
 function event(k,n){
  if(k==='date'){
   if(!s.date&&hero(2)){s.date=true;save();G.Q82UI?.changed()}
  }else if(k==='win'){
   if(eligible()&&ldRewarded)advance('win');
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
 G.Q82=Object.freeze({hasSecond,equipped,event,defeat,skin,refresh,got,rows,weekRows,hunts:targets82,
  price:PRICE,buyable,unlock,equip,resting,open:(...args)=>G.Q82UI?.open(...args),
  get state(){return s},get used(){return used()},get storageError(){return storageError}});
 // A weekly reset also works with a menu left open over Sunday midnight.
 G.addEventListener('focus',()=>{acc.tick();refresh()});
})();
