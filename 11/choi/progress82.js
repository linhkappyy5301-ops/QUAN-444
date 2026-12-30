// Sổ nhiệm vụ. All permanent unlocks, cooldown-independent equipment,
// quest receipts and the wallet travel together in the active save.
(()=>{
 'use strict';
 const G=globalThis,acc=G.Q77Acc,PRICE=2500; // 9.9.9: mở chiêu 2 = 25m
 const weekly=[
  {k:'win',n:3,t:'Thắng 3 hợp đồng',hint:'Đưa cả đội qua cổng cuối.',xu:1500},
  {k:'skill',n:12,t:'Dùng 12 chiêu tốn EN',hint:'Đổi chiêu miễn phí không tính.',xu:900},
  {k:'mark',n:6,t:'Hạ 6 quái còn dấu',hint:'Đánh trúng là có dấu trong 5 giây.',xu:1200}
 ];
 const weekChest={xu:2500};
 const targets82={
  hoa:{name:'Hoa Huyết',rank:'S',art:'hoa',n:2,how:'Đánh trúng rồi hạ 2 con khi dấu còn sáng.',where:'Hẻm, chợ hoặc cống từ hạng E.'},
  mom:{name:'Mồm Cống',rank:'S',art:'boss',n:2,how:'Hạ trùm Mồm Cống 2 lần.',where:'Hợp đồng săn trùm hạng S.'},
  randen:{name:'Rắn Đen',rank:'S',art:'snake',n:2,how:'Hạ Rắn Đen 2 lần ở hạng S.',where:'Đĩa 444 · Rắn Đen Freestyle!'},
  meteor:{name:'Sao Băng Xé Trời',rank:'S+',art:'meteor',n:1,how:'Hạ trong 30 giây trên phố.',where:'Sao rơi trên phố từ hạng D.'},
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
 const marks=s.tailor85={ultimate98:true,legend982:true,sea:number(prior?.sea,5)};
 const tiers=[
  ['Thường','#b8e0ae'],['Hiếm','#78d7ff'],['Sử thi','#d4a6ff'],
  ['Huyền thoại','#ffad54'],['Ultimate','#c4ff50'],['S+','#ffdb80']
 ];
 // Take the better streak, never the sum. Island pay slips are distinct from
 // real Monday checklists and confer no extra wallet or skill rewards here.
 function bankedWeeks(){
  return Math.min(4,Math.max(s.weeks,number(G.Q72Life?.fullStamps25?.())));
 }
 function port(){return 3*bankedWeeks()+marks.sea}
 function moon(){
  const {total,plus,kinds}=samples();
  // Reserve five of ten slots for S+ and the final slot for diversity.
  return Math.min(total,5+plus);
 }
 const legends={
  guard:'anh-hung',fury:'bao-luc-va-nghe-thuat',ice:'linh-hoang',
  knife:'thien-dieu-xuan-ve',lantern:'tiet-thanh-minh',bind:'bach-kim'
 };
 // Six distinct wins. The lamp chain counts direct strikes, not J.combo
 // (which counts kills and would make a 20-chain impossible in most rooms).
 const fate='thien-menh-anh-hung',doom='khong-ngay-tro-ve';
 // The two endings issue independent ownership receipts. Challenge counters
 // still describe real feats, even if the reward was earned at the gate first.
 const priorStory=old.story25?.v===1?old.story25:null;
 const story=s.story25={v:1,rush:priorStory?.rush===true,hold:priorStory?.hold===true};
 const awarded=id=>id===doom?story.rush:id===fate&&story.hold;
 const lamps=[
  // 9.9.9b: không còn điều kiện "không trúng đòn"; các mốc nhẹ hơn.
  ['Tia lửa','Nối 8 đòn trúng đích',a=>a.best>=8],
  ['Gương sáng','Phản đòn thành công 1 lần',a=>a.counters>=1],
  ['Bừng lên','Ra chiêu U hoặc I 2 lần (tốn máu hay EN đều tính)',a=>a.casts>=2],
  ['Rực cháy','Nối 14 đòn trúng đích',a=>a.best>=14],
  ['Bất khuất','Phản đòn 2 lần và ra chiêu U hoặc I 2 lần',a=>a.counters>=2&&a.casts>=2],
  ['Bình minh','Nối 12 đòn và phản đòn 2 lần',a=>a.best>=12&&a.counters>=2]
 ];
 const lamps993=Object.freeze(lamps.map(a=>a[1]));
 // A separate S+ path. Accumulate only actions in Duy's transformed body,
 // across every Q in this hunt. Check remaining HP at the actual exit.
 const curses=[
  ['Đói khát','Đánh trúng 10 đòn',a=>a.hits>=10],
  ['Hiến tế','Ra chiêu U hoặc I 2 lần trong dạng quái (tốn máu cũng tính)',a=>a.casts>=2],
  ['Báo oán','Đánh trúng 12 đòn và phản đòn 1 lần',a=>a.hits>=12&&a.counters>=1],
  // 9.9.9: Máu Sắt hút máu tới 25%, nên bỏ điều kiện thắng khi còn ít máu; thay bằng 1 lần phản đòn.
  ['Tận diệt','Đánh trúng 20 đòn, ra chiêu U/I 3 lần và phản đòn 1 lần',
   a=>a.hits>=20&&a.casts>=3&&a.counters>=1]
 ];
 const curses994=Object.freeze(curses.map(a=>a[1]));
 // Én Siêu Thanh. A hunt banks one sortie, independently of Thiên Điểu.
 const jet='en-sieu-thanh';
 const sorties=[
  {name:'Dao khuất',knives:2,counters:0,hits:0},
  {name:'Lách sóng',knives:0,counters:2,hits:0},
  {name:'Phá âm',knives:0,counters:1,hits:14},
  {name:'Tàng hình',knives:2,counters:2,hits:18}
 ];
 const sorties995=Object.freeze(sorties.map(a=>[
  a.clean&&'không bị trúng đòn',a.knives&&'phi dao trúng từ Ẩn mình '+a.knives+' lần',
  a.counters&&'phản đòn '+a.counters+' lần',a.hits&&'đánh trúng '+a.hits+' đòn ở dạng chim'
 ].filter(Boolean).join(', ').replace(/^./,c=>c.toUpperCase())));
 const catalog=[
  ['lan-go-cua',0,2,1,'người','Mở QUÁI! lêDUY để nhận áo Chợ Tắt Đèn.',()=>+hero(0)],
  ['rap-deo-vai',1,2,1,'người','Mở Khứa Dũng để nhận áo Chợ Tắt Đèn.',()=>+hero(1)],
  ['dieu-ca-nguoc-gio',2,2,1,'người','Mở Phương Linh để nhận áo Chợ Tắt Đèn.',()=>+hero(2)],
  ['hip-hop',0,0,3,'kèo','Hoàn tất 3 hồ sơ ảnh hoặc ca giao cơm trong phố.',()=>G.Q72Life?.favors?.()],
  ['dung-may',1,0,3,'mẫu','Thu 3 vật chứng hoặc mẫu quái rơi trong hợp đồng.'],
  ['linh-bang',2,0,6,'lọ','Nhặt 6 tiêu bản trong hợp đồng.'],
  ['hac-hoa',0,1,2,'kèo','QUÁI! lêDUY dẫn đội thắng 2 hợp đồng.'],
  ['dung-hao',1,1,4,'chuyến','Giao cơm thành công 4 chuyến.',()=>G.Q72Life?.deliveries?.()],
  ['linh-hoa',2,1,14,'quái','Linh dẫn đội hạ 14 dị thể.'],
  ['qua-tai',0,2,12,'quái','Hạ 12 dị thể khi QUÁI! lêDUY đang hóa quái.'],
  ['dung-long',1,2,9,'quái','Dũng dẫn đội hạ 9 quái còn dấu.'],
  ['linh-loi',2,2,14,'lần','Linh ra chiêu tốn năng lượng 14 lần.'],
  [legends.guard,0,3,2,'dị bản','Hoàn thành tuyến Rách Dị Bản. Quyền sở hữu cũ được giữ nguyên.'],
  [legends.fury,0,3,2,'kèo S','QUÁI! lêDUY dẫn đội, hóa quái và đạt Frenzy ×4.'],
  [legends.ice,2,3,2,'kèo S','Linh dẫn đội, hạ 2 quái đang đóng băng.'],
  [legends.bind,5,3,2,'kèo S','Dacol dẫn đội, tiến hóa và Siết Bóng đủ 3 dấu.'],
  [legends.knife,3,3,2,'kèo S','Thiện dẫn đội, 1 lần phi dao trúng từ Ẩn mình.'],
  [jet,3,3,sorties.length,'phi vụ','Én Siêu Thanh · Cánh phản lực plasma'],
  [legends.lantern,4,3,2,'kèo S','Khang dẫn đội, Lên đèn trúng quái dính bướm khi còn xác.'],
  ['ben-cang',0,4,12,'mốc','Công tuần hoặc việc tuần. Hoặc giúp 4 người ở bến, câu 3 con mỗi loài và nuôi Cá bóng kính trưởng thành.',port],
  ['trang-non',2,4,6,'mốc','Thu đủ tiêu bản. Tính cả mẫu lặp.',moon],
  ['xuan-ve',0,4,2,'kèo S','QUÁI! lêDUY dẫn đội và hóa quái mỗi kèo.'],
  [fate,0,5,lamps.length,'đèn','Ánh đèn hy vọng · Hóa thân sáu tay'],
  [doom,0,5,curses.length,'lời nguyền','Đọa quỷ · Giáp gai và đuôi lưỡi hái']
 ];
 const bySkin=new Map(catalog.map(row=>[row[0],row]));
 // The rematch uses this exact first collection. Future outfits (including
 // the Eye's own outfits) must never take an unlocked ending away.
 const firstSet=Object.freeze([
  'hac-hoa','hip-hop','qua-tai',legends.guard,legends.fury,'ben-cang','xuan-ve',fate,doom,
  'dung-may','dung-hao','dung-long',
  'linh-bang','linh-hoa','linh-loi',legends.ice,'trang-non',
  legends.knife,jet,legends.lantern,legends.bind
 ]);
 // Only full, issued 9.8.0/1 receipts carry over. Old D/C wins cannot
 // stand in for an S challenge, and e.g. 2/3 clean wins must not become 2/2.
 // A migrated receipt is stored in the same season and survives reloading.
 const oldCaps={[legends.guard]:3,[legends.ice]:4,[legends.bind]:3,[legends.knife]:1,[legends.lantern]:1};
 for(const [id,who,tier,need,,,read] of catalog){
  if(read)continue;
  const count=prior?.[id];
  if(id===fate||id===doom)marks[id]=count<=need?number(count,need):0;
  else if(tier!==3)marks[id]=number(count,need);
  else if(!hero(who)||!Number.isSafeInteger(count)||count<=0)marks[id]=0;
  // 9.9.9: mốc skin S trở lên giảm. Tiến độ cũ vượt mốc mới được tính là đã đủ.
  else if(prior.legend982===true)marks[id]=Math.min(count,need);
  else marks[id]=prior.ultimate98===true&&count===oldCaps[id]?need:0;
 }
 const wardrobeKeys=['names','dungNames','linNames','thienNames','khangNames','dacolNames'];
 function progress(row){
  const [id,,,need,,,read]=row;
  const normal=number(read?read():marks[id],need);
  const lived=id==='ben-cang'&&LD.ben444?.v===1&&Array.isArray(LD.ben444.log)&&LD.ben444.log.slice(0,4).every(n=>n>=3)&&LD.ben444.help===15&&LD.ben444.pet===3;
  return lived?need:normal;
 }
 function outfit(id){
  const row=bySkin.get(id);if(!row)return null;
  const [,who,tier,need,unit,text]=row,[rarity,tint]=tiers[tier];
  const have=progress(row),storyAward=awarded(id),owned=storyAward||have>=need;
  const names=G.Q444Skins?.[wardrobeKeys[who]];
  const tone=tier===5||id===jet?names?.[id]?.[2]||tint:tint;
  let goal=owned&&(who===3||who===4||tier===4)?names?.[id]?.[1]||text:text;
  let steps=!owned&&tier===3?'Thắng '+have+'/'+need+' kèo S':'';
  if(id===fate&&!owned){
   steps=have+'/'+need+' đèn · '+lamps[have][0];
   goal='QUÁI! lêDUY dẫn kèo S · Thử thách Huyền Thoại, hóa quái. '+lamps993[have]+'.';
  }
  if(id===doom&&!owned){
   steps=have+'/'+need+' lời nguyền · '+curses[have][0];
   const task=curses994[have];
   goal='QUÁI! lêDUY dẫn kèo S · Thử thách Huyền Thoại. Khi hóa quái, '+task[0].toLowerCase()+task.slice(1)+'.';
  }
  if(id===jet&&!owned){
   steps=have+'/'+need+' phi vụ · '+sorties[have].name;
   goal='Thiện dẫn kèo S · Thử thách Huyền Thoại. '+(have===3?'2 dao ẩn, 2 phản đòn, 18 đòn dạng chim':sorties995[have])+'.';
  }
  if(!owned&&id==='ben-cang')steps=have+'/'+need+' mốc · '+bankedWeeks()+' tuần · '+marks.sea+'/5 kèo S';
  if(!owned&&id==='xuan-ve')steps='Thắng '+have+'/'+need+' kèo S';
  if(!owned&&id==='trang-non'){
   const {total,plus,kinds}=samples();
   steps=Math.min(total,need)+'/'+need+' mẫu · '+Math.min(plus,1)+'/1 S+';
  }
  return {id,hero:who,name:names?.[id]?.[0]||id,rarity,tier,tone,goal,have,need,owned,unit,steps,storyAward};
 }
 const skin=id=>{const row=bySkin.get(id);return id==='original'||!!row&&(awarded(id)||progress(row)>=row[3])};
 const outfits=()=>catalog.map(([id])=>outfit(id));
 function collection(){
  const missing=firstSet.filter(id=>!skin(id)),total=firstSet.length;
  return {count:total-missing.length,total,full:missing.length===0,missing};
 }
 // Called only after the first story boss has actually been defeated.
 // Never infer the route from a stake, an equipped outfit or a film.
 function grant(branch){
  if((branch!=='rush'&&branch!=='hold')||G.Q14Story?.previewing||G.Q14Train?.active||
    G.Q59Tap?.active||G.Q18Practice?.active||G.Q80Training?.active||
    G.frameElement?.matches('#practice18 > iframe,#hem111 > iframe'))return null;
  const id=branch==='rush'?doom:fate;
  const {name,owned}=outfit(id),granted=!owned;
  story[branch]=true;
  const saved=save();
  if(granted)G.Q82UI?.changed();
  return {id,name,branch,granted,owned:true,saved};
 }
 // Record only landed actions during this attempt. Nothing here is saved
 // until the canonical contract win, even if a daily reward triggers a save.
 let feat;
 Q4.onEnter.push((room,i)=>{
  if(i===0){
   feat={contract:ldContract,knife:0,ice:0,lantern:0,bind:0,beat0:G.Q76Beat?.count||0};
   if(ldContract?.rank==='S'&&G.QHard991?.multiplier===80&&
      !room?.practice&&eligible()&&!ldRewarded){
    const lead=G.Q75.trial?.lead;
    if(lead===0&&marks[fate]<lamps.length)feat.lamp={index:marks[fate],chain:0,best:0,counters:0,casts:0,at:-Infinity,hits:0};
    if(lead===0&&marks[doom]<curses.length)feat.curse={index:marks[doom],hits:0,casts:0,counters:0,at:-Infinity};
    if(lead===3&&marks[jet]<sorties.length)feat.flight={index:marks[jet],hits:0,counters:0,at:-Infinity};
   }
  }
 });
 function lampForRun(){
  return feat?.contract===ldContract&&G.QHard991?.multiplier===80&&
    feat?.lamp?.index===marks[fate]?feat.lamp:null;
 }
 function curseForRun(){
  return feat?.contract===ldContract&&G.QHard991?.multiplier===80&&
    feat?.curse?.index===marks[doom]?feat.curse:null;
 }
 function flightForRun(){
  return feat?.contract===ldContract&&G.QHard991?.multiplier===80&&
    feat?.flight?.index===marks[jet]?feat.flight:null;
 }
 function chain(a){
  return G.Q4J.state.hits===a.hits&&elapsed-a.at<2.8?a.chain:0;
 }
 // hiem991 emits once for a damaging player hit. An area attack can hit
 // several targets at once but contributes only one beat to this combo.
 function strike993(counter){
  // The blow that kills Cá Nuốt Chuông opens the clue before hitBoss
  // returns. Count it even though the game has already paused for dialogue.
  if(ldRewarded||!eligible())return;
  if(active===3){
   const a=flightForRun();
   if(!a)return;
   if(counter)a.counters++;
   if(over>0&&elapsed-a.at>=.08){a.at=elapsed;a.hits++}
   return;
  }
  if(active!==0||(!feat?.lamp&&!feat?.curse))return;
  const c=over>0&&curseForRun();
  if(c){
   if(counter)c.counters++;
   if(elapsed-c.at>=.08){c.at=elapsed;c.hits++}
  }
  const a=lampForRun();if(!a)return;
  if(counter)a.counters++;
  if(elapsed-a.at<.08)return;
  a.chain=chain(a)+1;a.best=Math.max(a.best,a.chain);
  a.at=elapsed;a.hits=G.Q4J.state.hits;
 }
 function lampProgress(run){
  const a=lampForRun();
  if(!a||run?.lead!==0||ldContract.rank!=='S')return null;
  const {index,best,counters,casts}=a,{hit,evolved}=run;
  const progress={index,chain:chain(a),best,counters,casts,hit,evolved};
  progress.met=evolved&&lamps[index][2](progress);
  return progress;
 }
 function curseProgress(run){
  const a=curseForRun();
  if(!a||run?.lead!==0||ldContract.rank!=='S')return null;
  const {index,hits,casts,counters}=a,duy=party[0];
  const hpPct=duy?.maxhp>0?Math.ceil(100*duy.hp/duy.maxhp):0;
  const progress={index,hits,casts,counters,hpPct,evolved:run.evolved,inForm:active===0&&over>0};
  progress.met=run.evolved&&curses[index][2](progress);
  return progress;
 }
 function flightProgress(run){
  const a=flightForRun();
  if(!a||run?.lead!==3||ldContract.rank!=='S')return null;
  const {index,hits,counters}=a,{hit,evolved}=run,knives=feat.knife;
  const progress={index,hits,counters,knives,hit,evolved,inForm:active===3&&over>0};
  const goal=sorties[index],missed=goal.clean&&hit;
  progress.met=!missed&&knives>=goal.knives&&counters>=goal.counters&&
   (!goal.hits||evolved&&hits>=goal.hits);
  const tally=(prefix,n,need)=>need?prefix+' '+Math.min(n,need)+'/'+need:'';
  progress.label=missed?'Đã trúng đòn':progress.met?'Thắng để ghi mốc':[
   tally('Dao',knives,goal.knives),tally('Phản',counters,goal.counters),
   tally('Chim',hits,goal.hits)
  ].filter(Boolean).join(' · ');
  return progress;
 }
 function technique(name){
  // A final empowered knife can open B3's evidence before collide returns.
  if(!(fighting()||name==='knife'&&mode==='clue99'&&!ldRewarded&&eligible())||
     ldContract.rank!=='S'||feat?.contract!==ldContract)return;
  const challenge=bySkin.get(legends[name]);
  if(challenge?.[1]===active&&G.Q75.trial?.lead===active)feat[name]++;
 }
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
   if(lead===0)add('hac-hoa');
   if(ldContract.rank==='S'&&hero(lead)){
    if(lead===0){
     if(marks.sea<5){marks.sea++;changed=true}
     if(run.evolved)add('xuan-ve');
     // 11.0 — Anh Hùng được trao sau Rách Dị Bản.
     if(run.evolved&&G.Q4J.state.maxCombo>=4)add(legends.fury);
     if(lampProgress(run)?.met)add(fate);
     if(curseProgress(run)?.met)add(doom);
    }
    if(feat?.contract===ldContract){
     if(lead===2&&feat.ice>=2)add(legends.ice);
     if(lead===3&&feat.knife>=1)add(legends.knife);
     if(lead===3&&flightProgress(run)?.met)add(jet);
     if(lead===4&&feat.lantern)add(legends.lantern);
     if(lead===5&&run.evolved&&feat.bind)add(legends.bind);
    }
   }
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
 const eligible=()=>ldAccepted&&ldContract&&Q4.spec&&!Q4.spec.practice&&!Q4.spec.gate22&&!Q4.spec.arena999&&!G.Q59Tap?.active&&
  !ldContract.practice&&!ldContract.arena999&&!ldContract.gate22&&!G.Q18Practice?.active&&
  !G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q444StreetHub?.active;
 const fighting=()=>mode==='play'&&!ldRewarded&&eligible();
 let init=true;
 function refresh(){
  const d=acc.daily,key=monday(),different=s.week!==key;
  if(different){s.week=key;s.counts=weekly.map(()=>0)}
  if(!d)return;
  const day=s.daily?.day!==d.day;
  let changed=different||day||s.daily?.chest!==d.chest;
  if(init){
   // Recover missing skill credits on older saves. Completed sets are
   // already in weeks. Never replay their wallet rewards on load.
   const partial=weekly.filter((w,i)=>old.counts?.[i]===w.n).length;
   const receipts=day&&Array.isArray(s.daily?.orders)?s.daily.orders:d.orders;
   const earned=3*s.weeks+(partial===weekly.length?0:partial)+receipts.slice(0,3).filter(o=>o?.done===true).length;
   const total=Math.max(s.done,used(),number(earned));
   if(total!==s.done||old.week!==key)changed=true;
   s.done=total;init=false;
  }
  if(day)s.daily={day:d.day};
  s.daily.orders=d.orders;s.daily.chest=d.chest;
  if(changed){save();G.Q82UI?.changed()}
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
 function advance(key,n=1,hunt=null,marked=false){
  acc.tick();refresh();
  const d=acc.daily,labels=[],rewards={xu:0,xp:0,cr:0};
  function award(r){
   rewards.xu+=r.xu||0;rewards.xp+=r.xp||0;rewards.cr+=r.cr||0;
  }
  const priorUnlocks=catalog.map(([id])=>skin(id));
  let changed=countOutfits(key,n);
  if(marked)changed=countOutfits('mark',1)||changed;
  for(const o of d?.orders||[]){
   const def=acc.ORDERS.find(a=>a.id===o.id);
   if(o.done||def.k!==key)continue;
   changed=true;o.have=Math.min(def.n,o.have+n);
   if(o.have===def.n){
    o.done=true;s.done++;award(acc.ORDER_PAY);labels.push('Việc ngày');
    if(!d.chest&&d.orders.every(a=>a.done)){
     s.daily.chest=d.chest=true;award(acc.CHEST);labels[labels.length-1]='Đủ việc ngày';
    }
   }
  }
  weekly.forEach((w,i)=>{
   if((w.k!==key&&!(marked&&w.k==='mark'))||s.counts[i]>=w.n)return;
   changed=true;s.counts[i]=Math.min(w.n,s.counts[i]+n);
   if(s.counts[i]===w.n){
    s.done++;award(w);labels.push('Việc tuần');
    if(weekRows().every(x=>x.done)){
     s.weeks++;award(weekChest);labels[labels.length-1]='Đủ việc tuần';
    }
   }
  });
  if(hunt&&s.hunts[hunt]<limit(hunt)&&(!got(hunt)||!skin('trang-non'))){
   changed=true;
   const h=targets82[hunt],count=++s.hunts[hunt];
   labels.push(count%h.n?h.name+' · '+(count%h.n)+'/'+h.n:'Tiêu bản '+h.rank+' · '+h.name);
  }
  if(!changed)return;
  // One marked defeat can finish both boards. Commit both receipts,
  // the combined payout and any unlocks in a single save.
  LD.coins+=rewards.xu;LD.xp+=rewards.xp;LD.crystals+=rewards.cr;
  if(!save())return notify('Máy hết chỗ lưu · Tiến trình chỉ giữ trong phiên này');
  if(rewards.xu)labels.push('+'+rewards.xu+' xu');
  if(rewards.xp)labels.push('+'+rewards.xp+' XP');
  if(rewards.cr)labels.push('+'+rewards.cr+' tiêu bản');
  const gifts=catalog.flatMap(([id],i)=>!priorUnlocks[i]&&skin(id)?[outfit(id).name]:[]);
  if(gifts.length)labels.push('Mở trang phục · '+gifts.join(' · '));
  if(labels.length)notify(labels.join(' · '));
 }
 // Hooked at the actual damage/settlement sites. Despawns, scene changes,
 // damage against corpses and add cleanup after a boss never count as hunts.
 const credited=new WeakSet(),bossClaims=new WeakSet();
 function defeat(e,own=false){
  if(!fighting()||!e?.dead||e.hp>0||e.lwSpawn||credited.has(e))return;
  credited.add(e);
  if(own&&active===2&&e.frozen>0)technique('ice');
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
  advance('kill',1,id,e.marked>0);
 }
 function event(k,n){
  if(k==='date'){
   if(!s.date&&hero(2)){s.date=true;save();G.Q82UI?.changed()}
  }else if(k==='win'){
   if(eligible()&&ldRewarded&&G.Q75.trial&&q4Final()&&ldReady()&&!credited.has(ldContract)){
    credited.add(ldContract);advance('win');
   }
  }else if(fighting()&&['scan','gem','skill'].includes(k)){
   if(k==='skill'&&active===0&&(n===0||n===1)){
    const a=lampForRun();if(a)a.casts++;
    const c=over>0&&curseForRun();if(c)c.casts++;
   }
   advance(k,k==='scan'&&Number.isInteger(n)&&n>0?n:1);
  }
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
  // Applying a costume removes borrowed skills from that actor. Do not
  // permit purchases or equipping a new sample in the mission draft.
  const dressing=id===null&&mode==='brief'&&G.Q75Team?.active&&!G.Q59Tap?.active;
  if((!resting()&&!dressing)||!validSlot(i,j)||id!==null&&!got(id))return false;
  const previous=s.gear[i];
  s.gear[i]=id===null?null:{slot:j,id};
  if(!save()){s.gear[i]=previous;return false}
  return true;
 }
 G.Q25Awards=Object.freeze({grant,collection,grantHero11(){if(!G.Q11?.complete())return false;marks[legends.guard]=2;save();G.Q82UI?.changed();return true}});
 G.Q82=Object.freeze({hasSecond,equipped,event,defeat,technique,skin,outfit,outfits,refresh,got,rows,weekRows,hunts:targets82,
  lamps993,strike993,get lampRun993(){return fighting()?lampProgress(G.Q75.trial):null},
  curses994,get curseRun994(){return fighting()?curseProgress(G.Q75.trial):null},
  sorties995,get flightRun995(){return fighting()?flightProgress(G.Q75.trial):null},
  price:PRICE,weekChest,buyable,unlock,equip,resting,open:(...args)=>G.Q82UI?.open(...args),
  get state(){return s},get used(){return used()},get storageError(){return storageError}});
 // A weekly reset also works with a menu left open over Sunday midnight.
 G.addEventListener('focus',()=>{acc.tick();refresh()});
})();
