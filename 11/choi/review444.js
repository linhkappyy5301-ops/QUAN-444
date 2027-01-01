// Isolated review candidate: shared life activity and noncombat unlock contract.
(()=>{'use strict';const G=globalThis,clone=x=>structuredClone(x);
 const newPets=Object.freeze({'u-mua':'pet:u-mua:first-v1','muc-am-ban':'pet:muc-am-ban:first-v1','ham-sap':'pet:ham-sap:first-v1'});
 const fresh=()=>({v:1,rev:0,mine:null,nu:0,pets:[],following:null,receipts:[],skinClaims:[],skillUses:[],photo:null,shipper:null,petGrants:{},petSkillDays:{}});
 const ownsNew=(x,id)=>Object.hasOwn(newPets,id)&&x?.petGrants?.[id]===newPets[id];
 const dayKey=()=>{const t=G.Q72Life?.read?.();return Number.isInteger(t?.week)&&t.week>=1&&Number.isInteger(t.slot)&&t.slot>=0&&t.slot<=14?t.week+':'+Math.min(6,Math.floor(t.slot/2)):null};
 // Shared delivery evidence. The two activity ports may use different
 // simulations, but a single island slot admits at most one new shift.
 // Only proven direct food deliveries count; no retrospective rewards.
 function directRiceTurns(shipper=LD.review444?.shipper){
  const logs=new Set((shipper?.log||[]).filter(x=>x&&typeof x.id==='string').map(x=>x.id));
  return [...new Set(Array.isArray(shipper?.riceTurns)?shipper.riceTurns:[])].filter(id=>typeof id==='string'&&/^shipper444:\d+:\d+$/.test(id)&&logs.has(id))
 }
 function deliveryRice(){return (Number.isSafeInteger(LD.ship99?.rice)&&LD.ship99.rice>=0?LD.ship99.rice:0)+directRiceTurns().length}
 function deliveryBlock(port){
  const life=G.Q72Life?.read?.();if(!life)return '';
  const id='shipper444:'+life.week+':'+life.slot,turn=life.week*16+life.slot;
  if(port==='direct'){
   const a=LD.ship99;
   if(a&&!a.paid)return 'Ca đang dở trong phố';
   if(a?.paid&&a.turn>=turn)return 'Đã chốt ca ở phố buổi này'
  }else if(port==='native'){
   const a=LD.review444?.shipper;
   if(a?.phase==='plan'||a?.phase==='street')return 'Ca đang dở ở Kiếm việc làm';
   if(a?.log?.some(x=>x.id===id))return 'Đã chốt ca ở Kiếm việc làm buổi này'
  }
  return ''
 }
 function photoProofs(photo){return Object.entries(photo?.receipts||{}).filter(([key,r])=>r?.event==='photo.evidence'&&typeof r.proof==='string'&&r.proof.length>0&&(['cua-kim-sat','ma-ao-mua','ho-kim-giay'].includes(r.subject)||r.rare===true&&['long-mach','long-mach-con','map-loc'].includes(r.subject))&&key==='photo444/'+r.subject+(r.rare===true?'/rare':'/base'))}
 function petProgress(id){
  if(id==='u-mua')return {ready:LD.ben444?.garden?.seen===true,text:LD.ben444?.garden?.seen===true?'Đã tạo biến dị':'Tạo biến dị một luống trong vườn'};
  if(id==='muc-am-ban'){const count=new Set(photoProofs(LD.review444?.photo).map(([,r])=>r.subject)).size;return {ready:count>=2,text:Math.min(2,count)+'/2 dị thể khác nhau có ảnh đã nộp Dũng'}}
  if(id==='ham-sap'){const count=Array.isArray(LD.review444?.mine?.ore)?LD.review444.mine.ore.slice(0,6).filter(x=>x===3).length:0;return {ready:count>=3,text:Math.min(3,count)+'/3 mạch khoáng đã khai thác ở Bơm 08'}}
  return {ready:false,text:''};
 }
 function recover(value){const d=fresh();if(value?.v!==1)return d;d.rev=Number.isSafeInteger(value.rev)&&value.rev>=0?value.rev:0;d.nu=[0,1,2,3,4].includes(value.nu)?value.nu:0;d.pets=Array.isArray(value.pets)?[...new Set(value.pets.filter(x=>['nu','ca-bong-kinh'].includes(x)))]:[];if(d.nu===4&&!d.pets.includes('nu'))d.pets.push('nu');
 // Permanent mount rights, distinct from rolling receipts and sprites.
 if(value.longMach444?.v===1&&value.longMach444.grant==='boss:long-mach:first-v1'){
  d.longMach444={v:1,grant:'boss:long-mach:first-v1'};d.pets.push('long-mach-con');
 }
 if(value.mapLoc444?.v===1&&value.mapLoc444.grant==='pet:map-loc:approved-origin-v1'){
  d.mapLoc444={v:1,grant:'pet:map-loc:approved-origin-v1'};d.pets.push('map-loc');
 }
 for(const id of Object.keys(newPets))if(ownsNew(value,id)){d.petGrants[id]=newPets[id];d.pets.push(id)}
 if(typeof value.petSkillDays?.muc==='string'&&/^\d+:[0-6]$/.test(value.petSkillDays.muc))d.petSkillDays.muc=value.petSkillDays.muc;
 d.following=d.pets.includes(value.following)?value.following:null;d.receipts=Array.isArray(value.receipts)?value.receipts.filter(x=>typeof x==='string').slice(-200):[];d.skinClaims=Array.isArray(value.skinClaims)?value.skinClaims.filter(x=>typeof x==='string').slice(-50):[];d.skillUses=Array.isArray(value.skillUses)?value.skillUses.filter(x=>typeof x==="string").slice(-100):[];d.photo=value.photo?.v===1?clone(value.photo):null;d.shipper=value.shipper?.v===1?clone(value.shipper):null;d.mine=value.mine&&Number.isSafeInteger(value.mine.rev)?clone(value.mine):null;return d}
 function snapshot(){const d=recover(LD.review444);if(LD.ben444?.pet===3&&!d.pets.includes('ca-bong-kinh'))d.pets.push('ca-bong-kinh');if(LD.ben444?.garden?.follow===true&&LD.ben444?.pet===3&&!d.following)d.following='ca-bong-kinh';return d}
 const has=id=>{const x=LD.review444;return id==='nu'?(x?.nu===4||(Array.isArray(x?.pets)&&x.pets.includes('nu'))):id==='ca-bong-kinh'?(LD.ben444?.pet===3||(Array.isArray(x?.pets)&&x.pets.includes(id))):id==='long-mach-con'?x?.longMach444?.v===1&&x.longMach444.grant==='boss:long-mach:first-v1':id==='map-loc'?x?.mapLoc444?.v===1&&x.mapLoc444.grant==='pet:map-loc:approved-origin-v1':ownsNew(x,id)};
 const following=()=>{const id=LD.review444?.following;return has(id)?id:LD.ben444?.pet===3&&LD.ben444?.garden?.follow?'ca-bong-kinh':null};
 function commitPatch(fields){
  try{if(Q98Save.local.getItem(ldKey11)!==ldLast11)return false}catch{return false}
  if(!fields||Object.keys(fields).some(k=>!['review444','ben444','coins','crystals','trust','ship99','bike99','pho143','specimenSpent','sapNghe1500'].includes(k)))return false;
  if('specimenSpent' in fields){
   const n=fields.specimenSpent,old=LD.specimenSpent||{};
   if(!n||typeof n!=='object'||Array.isArray(n))return false;
   for(const id of new Set([...Object.keys(old),...Object.keys(n)])){
    if(!/^[a-z0-9_-]{1,80}$/i.test(id)||['constructor','prototype','__proto__'].includes(id))return false;
    const prev=old[id]||0,next=n[id]||0,delta=next-prev;
    if(!Number.isSafeInteger(next)||next<prev||delta>0&&(!G.Q78Album||G.Q78Album.available(id)<delta))return false;
   }
  }
  if('ship99' in fields&&!G.QShip99?.valid(fields.ship99))return false;
  if('bike99' in fields&&!G.QBike99?.valid(fields.bike99))return false;
  if('pho143' in fields&&!G.QPho143?.validDistrict(fields.pho143))return false;
  for(const k of ['coins','crystals'])if(k in fields&&(!Number.isSafeInteger(fields[k])||fields[k]<0))return false;
  if('sapNghe1500' in fields&&(!G.QVuon444?.stallTransferValid?.(LD.ben444,fields.ben444,fields.sapNghe1500)||
   'coins' in fields&&fields.coins!==LD.coins||'crystals' in fields&&fields.crystals!==LD.crystals||
   'specimenSpent' in fields&&JSON.stringify(fields.specimenSpent)!==JSON.stringify(LD.specimenSpent||{})))return false;
  // Native city delivery has its own verified settlement adapter.
  const ship=fields.ship99,oldShip=LD.ship99;
  if(!fields.ben444&&G.QVuon444?.flowEnabled?.()&&oldShip&&!oldShip.paid&&ship?.paid&&ship.turn===oldShip.turn&&
   !ship.legacy&&!ship.cancelled&&Number.isSafeInteger(ship.pay)&&ship.pay>0){
   const next=G.QVuon444.externalStep(LD.ben444,'native:'+ship.turn,'ship',dayKey());if(next)fields.ben444=next;
  }
  // One equipped follower across city and lab, while existing work assignments stay separate.
  const b=fields.ben444;
  if(b){const d=fields.review444||snapshot();if(b.pet===3&&!d.pets.includes('ca-bong-kinh'))d.pets.push('ca-bong-kinh');const was=LD.ben444?.garden?.follow===true,now=b.garden?.follow===true;
   if(now&&!was&&b.pet===3)d.following='ca-bong-kinh';if(was&&!now&&d.following==='ca-bong-kinh')d.following=null;
   if(b.pet===3||fields.review444||was!==now)fields.review444=d;
  }else if(fields.review444&&LD.ben444?.pet===3&&LD.ben444.garden){const wants=fields.review444.following==='ca-bong-kinh';if(wants!==!!LD.ben444.garden.follow){const n=clone(LD.ben444);n.garden.follow=wants;if(wants)n.job=false;fields.ben444=n}}
  let old={};for(const k in fields)old[k]=LD[k];Object.assign(LD,fields);
  let saved=false;try{saved=!!ldSave()}catch{}
  if(saved){if('sapNghe1500' in fields)G.QQuan1500?.syncGardenStock();return true}
  for(const k in old)if(old[k]===undefined)delete LD[k];else LD[k]=old[k];return false;
 }
 function gardenActivity(id,before,after){
  if(!G.QVuon444?.flowEnabled?.()||!LD.ben444?.garden)return null;
  let proof=null,kind=null;
  const nursery=id.startsWith('photo:mission-complete:nursery1504-')||id.startsWith('photo:receipt:photo444/')&&id.endsWith('/nursery1504');
  const field=nursery?'focusNursery1504':'focus1457',a=before?.photo?.[field],b=after?.photo?.[field];
  if((id.startsWith('photo:receipt:')||id.startsWith('photo:mission-complete:'))&&a?.id&&b?.id===a.id&&
   a.status==='active'&&b.status==='done'&&b.proof&&after.photo.shots?.some(s=>s.uid===b.proof&&s.mission===b.id&&s.ok===true)){
   proof=b.id;kind='photo';
  }
  const d=before?.shipper,e=after?.shipper;
  if(id.startsWith('shipper:rev:')&&d?.phase==='street'&&e?.phase==='receipt'&&d.shiftId===e.shiftId&&
   e.log?.length===d.log?.length+1&&e.log.at(-1)?.id===e.shiftId&&e.orders?.some(o=>o.status==='done')){
   proof='direct:'+e.shiftId;kind='ship';
  }
  if(id.startsWith('mine:')&&Array.isArray(before?.mine?.ore)&&Array.isArray(after?.mine?.ore)){
   const i=after.mine.ore.findIndex((n,i)=>n===3&&before.mine.ore[i]===2);
   if(i>=0){proof='mach:'+i;kind='mine'}
  }
  return proof&&kind?G.QVuon444.externalStep(LD.ben444,proof,kind,dayKey()):null;
 }
 function change(id,mutate){const d=snapshot();if(typeof id!=='string'||!id||d.receipts.includes(id))return false;const w={coins:LD.coins,crystals:LD.crystals,trust:{...LD.trust}};
  // Mực Âm Bản rewards only a new, accepted native photo proof, once per game day.
  const key=id.startsWith('photo:receipt:photo444/')?id.slice('photo:receipt:'.length):null,prior=key&&d.photo?.receipts?.[key];
  if(!mutate(d,w))return false;
  if(key&&!prior&&d.following==='muc-am-ban'&&ownsNew(d,'muc-am-ban')&&photoProofs(d.photo).some(([k])=>k===key)){
   const today=dayKey();if(today&&d.petSkillDays.muc!==today&&Number.isSafeInteger(w.crystals+1)){d.petSkillDays.muc=today;w.crystals++}
  }
  // Apply the same once-only household tick in the verified job transaction.
  const garden=gardenActivity(id,LD.review444,d);
  d.rev++;d.receipts.push(id);d.receipts=d.receipts.slice(-200);return commitPatch({review444:d,...w,...(garden?{ben444:garden}:{})})
 }
 function claimPet(id){if(!Object.hasOwn(newPets,id)||has(id)||!petProgress(id).ready)return false;return change(newPets[id],d=>{if(ownsNew(d,id)||!petProgress(id).ready)return false;d.petGrants[id]=newPets[id];d.pets.push(id);return true})}
 // In bóng is a daily reprint of a NEW real valid photograph, never replay
 // an archived image or duplicate its evidence/collection receipt.
 function reprintable(d,uid,today){
  if(!today||typeof uid!=='string'||!uid||d.following!=='muc-am-ban'||!ownsNew(d,'muc-am-ban')||d.petSkillDays.muc===today)return false;
  const shot=Array.isArray(d.photo?.shots)?d.photo.shots.find(x=>x?.uid===uid):null;
  if(!shot||shot.capturedDay!==today||shot.ok!==true||shot.rare!==true)return false;
  const key='photo444/'+shot.id+'/rare';
  const old=photoProofs(d.photo).find(([k])=>k===key)?.[1];
  return !!old&&old.proof!==uid;
 }
 const canReprint=uid=>reprintable(snapshot(),uid,dayKey());
 function reprintPhoto(uid){const today=dayKey();if(!reprintable(snapshot(),uid,today))return false;
  return change('photo:muc:day:'+today,(d,w)=>{if(!reprintable(d,uid,today)||dayKey()!==today||!Number.isSafeInteger(w.crystals+1))return false;d.petSkillDays.muc=today;w.crystals++;return true});
 }
 function nu(step){const d=snapshot(),steps=['hoi','tim','cho-an','nhan-nu'];if(steps[d.nu]!==step)return false;return change('nu:v1:'+step,(n)=>{if(n.nu!==d.nu)return false;n.nu++;if(n.nu===4){n.pets.push('nu');n.following='nu'}return true})}
 function follow(id){const d=snapshot();if(id!==null&&!d.pets.includes(id))return false;if(d.following===id)return true;return change('follow:'+d.rev+':'+id,n=>{n.following=id;return true})}
 const benefits=()=>({rank:LD_RANKS[ldRank()],npcTrust:clone(LD.trust),shopDiscount:ldRank()>=5?.10:ldRank()>=4?.05:0,tier:ldRank()>=4?'Ưu tiên dịch vụ':'Dịch vụ cơ bản'});
 const price=n=>Math.max(0,Math.ceil(n*(1-benefits().shopDiscount)));
 function skill(id,kind,visit){const d=snapshot();if(id!=='nu'||kind!=='exploration'||d.following!==id||!d.pets.includes(id)||typeof visit!=='string'||!visit||visit.length>60)return false;const key='skill:nu:'+visit;if(d.skillUses.includes(key))return false;return change(key,n=>{if(n.skillUses.includes(key))return false;n.skillUses.push(key);n.skillUses=n.skillUses.slice(-100);return true})}
 // This is a private visual review of the actual art candidate, not canon before approval.
 const artPreview=true;const nuImage=new Image();if(artPreview)nuImage.src='review444/nu.png';
 function drawNu(c,x,y,heroHeight,dir,moving,ms){if(!artPreview||!nuImage.complete||!nuImage.naturalWidth)return;const base=dir<0?18:0,frame=moving?base+2+Math.floor(ms/110)%6:base+(Math.floor(ms/3210)%2),k=heroHeight*.22/154;c.save();c.translate(x,y);c.drawImage(nuImage,frame%6*384,Math.floor(frame/6)*224,384,224,-192*k,-200*k,384*k,224*k);c.restore()}

 G.QReview444=Object.freeze({snapshot,directRiceTurns,deliveryRice,deliveryBlock,following,commitPatch,change,nu,follow,claimPet,petProgress,dayKey,canReprint,reprintPhoto,benefits,price,skill,drawNu,artPreview,wallet:()=>({coins:LD.coins,crystals:LD.crystals}),cityLots:()=>clone(G.QPho143?.read()||LD.pho143?.lots||[]),registry:Object.freeze([{id:'nu',name:'Nu',kind:'đồng hành',role:'exploration',skillId:'mat-meo',skillName:'Mắt mèo',skillEffect:'Gợi ý hướng tới vật kỷ niệm còn ẩn, một lần mỗi ca ghé khu',origin:'Nhiệm vụ phố không chiến đấu',art:'Duy duyệt tạo hình Nu, chờ duyệt build',sale:false},{id:'ca-bong-kinh',name:'Cá bóng kính',kind:'đồng hành',role:'garden',skillId:'tuoi-nam',skillName:'Tưới nấm',skillEffect:'Cá trưởng thành phụ chăm vườn; dùng hook B',origin:'Ảnh và ươm ở Bến Hàm Cá',sale:false},{id:'u-mua',name:'Ú Mưa',role:'garden',skillId:'hung-suong',skillName:'Hứng sương',origin:'Tạo biến dị một luống trong vườn',skillEffect:'Tưới Nấm mang không cần bình · một lần mỗi ngày trong game',asset:'review444/rain.json',sale:false},{id:'muc-am-ban',name:'Mực Âm Bản',role:'specimen',skillId:'in-bong',skillName:'In bóng',origin:'Nộp ảnh của 2 dị thể khác nhau cho Dũng',skillEffect:'+1 tiêu bản mỗi ngày trong game khi nộp hoặc in bóng ảnh hợp lệ mới chụp',asset:'review444/negative.json',sale:false},{id:'ham-sap',name:'Hàm Sập',role:'combat',skillId:'khien-song-sat',skillName:'Khiên song sắt',origin:'Khai thác 3 mạch khoáng ở Bơm 08',skillEffect:'Giảm 10% một đòn trúng trong kèo PvE thông thường',asset:'review444/gate.json',sale:false},{id:'long-mach-con',name:'Long Mạch Con',role:'mount',lengthM:3.5,rideable:true,terrain:'land-wide',sale:false,skillId:'luot-dia-mach',skillName:'Lướt địa mạch',skillEffect:'Cưỡi đi nhanh trên đường rộng · báo vùng nguy hiểm khi đi săn',status:'Art đã duyệt · mở lần đầu thắng Long Mạch S'},{id:'map-loc',name:'Mập Lọc',role:'mount',lengthM:3,rideable:true,terrain:'water',sale:false,status:'Art đã duyệt · chưa mở điều kiện nhận hoặc đường nước'}]),skinRoutes:Object.freeze(['photo','garden','delivery','relationship','exploration'])});
})();
