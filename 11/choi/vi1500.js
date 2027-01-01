// Một lần ghi cho tiền, mẫu đã dùng, bộ bài và biên lai. Sổ quét vẫn là lịch sử săn.
(G=>{
 'use strict';
 const main='qt444-living-v1',album='qt444-album-v1',old='q444-card-prototype-v1';
 const ids=['com-suon-quy','ho-kim-giay','tay-troi'];
 const natural=n=>Number.isSafeInteger(n)&&n>=0;
 const count=n=>natural(n)?n:0;
 function check(ok){if(!ok)throw Error('Chưa thể đồng bộ ví. Mở lại từ Đảo 08.')}
 function add(a,b){check(natural(a)&&natural(b)&&natural(a+b));return a+b}
 // Research receipts are evidence of real accepted photographs, not kills,
 // and mint at most one specimen per ordinary species in this isolated pilot.
 const nurseryRoutes=Object.freeze({'cua-kim-sat':'research-cua1504','ma-ao-mua':'research-mua1504'});
 function photoSample(id,w){
  if(G.Q444Trial!=='gardenflow1504'||!Object.hasOwn(nurseryRoutes,id))return 0;
  const r=w?.review444?.photo?.receipts?.['photo444/'+id+'/nursery1504'];
  return r?.event==='photo.nursery'&&r.subject===id&&r.rare===true&&r.route===nurseryRoutes[id]&&
   typeof r.mission==='string'&&/^nursery1504-[0-9a-f]+-\d+$/.test(r.mission)&&typeof r.proof==='string'&&r.proof.length>0?1:0;
 }
 const photoSampleIds=w=>Object.keys(nurseryRoutes).filter(id=>photoSample(id,w));
 function available(id,found,w){
  const total=add(add(count(found),count(w?.tbc1500?.samples?.[id])),photoSample(id,w));
  return Math.max(0,total-count(w?.specimenSpent?.[id]));
 }
 function split(s){
  const {xu,tieu,tb,skin,...cards}=s;
  check(cards.v===1&&cards.co&&cards.tran&&cards.gd&&cards.bo&&Array.isArray(cards.dang)&&natural(cards.giay)&&natural(cards.hoa)&&natural(cards.rev));
  return cards;
 }
 // Luôn tính từ ví gốc khi đọc. Chỉ sau lần lưu thành công mới có dấu nhập trong chính ví đó.
 function importCards(w,store){
  if(Object.hasOwn(w,'tbc1500')){check(w.tbc1500?.v===1);return false}
  const raw=store.getItem(old);if(!raw)return false;
  const s=JSON.parse(raw),cards=split(s),samples={};
  for(const id of ids){const n=s.tieu?.[id]??0;check(natural(n));if(n)samples[id]=n}
  const coins=add(w.coins,s.xu);
  w.tbc1500={v:1,cards,samples};w.coins=coins;return true;
 }
 // Mỗi loài có ảnh đã nộp Dũng và mỗi mạch nhặt xong có một dấu cố định.
 // Cả hồ sơ cũ lẫn mới nhận một lần. Chụp lại, chỉ đập đá hoặc mở lại sảnh không sinh thêm.
 function materials(review){
  const result=new Map();
  for(const [key,r] of Object.entries(review?.photo?.receipts||{})){
   if(r?.event!=='photo.evidence'||typeof r.proof!=='string'||!r.proof)continue;
   const id=r.subject,valid=['cua-kim-sat','ma-ao-mua','ho-kim-giay'].includes(id)||r.rare===true&&['long-mach','long-mach-con','map-loc'].includes(id);
   if(valid&&key==='photo444/'+id+(r.rare===true?'/rare':'/base'))result.set('anh:'+id,'giay');
  }
  const ore=review?.mine?.ore;
  if(Array.isArray(ore))ore.slice(0,6).forEach((n,i)=>{if(n===3)result.set('mach:'+i,'hoa')});
  return result;
 }
 function open(store,make){
  let base=store.getItem(main),book=store.getItem(album);
  const w=JSON.parse(base),found=JSON.parse(book||'{}');
  check(w&&natural(w.coins)&&found&&typeof found==='object'&&!Array.isArray(found));
  const imported=importCards(w,store);
  const t=w.tbc1500||{v:1,samples:{}};
  let state=t.cards||split(make()),samples=t.samples||{},spent=w.specimenSpent||{};
  const stock=()=>Object.fromEntries(ids.map(id=>[id,available(id,found[id],{specimenSpent:spent,tbc1500:{samples},review444:w.review444})]));
  function current(){return store.getItem(main)===base&&store.getItem(album)===book}
  function commit(data){
   const raw=JSON.stringify(data);
   check(current());store.setItem(main,raw);base=raw;
  }
  const credited=new Set(Array.isArray(t.credited)?t.credited:[]);
  const oldSize=credited.size;
  for(const [id,kind] of materials(w.review444))if(!credited.has(id)){
   credited.add(id);state[kind]=add(state[kind],1);
  }
  if(imported||credited.size!==oldSize){
   w.tbc1500={v:1,cards:state,samples,credited:[...credited]};commit(w);
  }
  const read=()=>JSON.parse(JSON.stringify({...state,xu:w.coins,tb:count(w.crystals),tieu:stock(),skin:w.tbcSkins1500||[]}));
  function save(s,trade){
   check(s.rev===state.rev+1&&natural(s.xu)&&natural(s.tb)&&s.tb<=count(w.crystals));
   const cards=split(s),before=stock(),earned={...samples},used={...spent};
   if(!trade)check(s.tb===count(w.crystals)&&s.xu===w.coins&&s.giay===state.giay&&s.hoa===state.hoa);
   for(const id of ids){
    const n=s.tieu[id];check(natural(n));
    const delta=n-before[id];if(!trade)check(!delta);
    if(delta>0)earned[id]=add(count(earned[id]),delta);
    if(delta<0)used[id]=add(count(used[id]),-delta);
   }
   // Mô phỏng trên bản sao để lỗi ghi/đầy ổ không đổi số dư cả trong RAM.
   const next={...w,coins:s.xu,crystals:s.tb,specimenSpent:used,tbc1500:{v:1,cards,samples:earned,credited:[...credited]}};
   commit(next);Object.assign(w,JSON.parse(base));
   state=w.tbc1500.cards;samples=w.tbc1500.samples;spent=w.specimenSpent;
  }
  return Object.freeze({read,save,current,hunts:()=>w.tbcA144||null});
 }
 G.QVi1500=Object.freeze({open,importCards,available,photoSample,photoSampleIds,main,album,old});
})(globalThis);
