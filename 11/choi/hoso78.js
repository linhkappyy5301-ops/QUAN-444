// Sổ tay giữ lịch sử săn. Vườn và Rửa ảnh trừ chung số mẫu đã dùng, không thay số loài đã quét.
(()=>{
 'use strict';
 const G=globalThis,key='qt444-album-v1',types=new Map(),drops=[];
 const add=(id,name,group,src,frame)=>types.set(id,{id,name,group,src,frame});
 for(const [id,name] of Object.entries({crawler:'Dị thể bò',fly:'Dị thể bay',bat:'Dơi ăng-ten',spit:'Ốc phun',pounce:'Chó sắt',zombie64:'Xác sống'}))
  add(id,name,'Đường phố',id==='crawler'?'assets/crawler.png':null,id==='zombie64'?'z0':id);
 for(const [id,v] of Object.entries(G.Q444Next.variants)){
  if(v.type==='boss')continue;
  add(id,v.name,v.special,v.art!=='crawler'?'assets/'+v.art+'.png':null,id);
 }
 for(const m of G.Q62Hem.list)add(m.id,m.name,'Hẻm đêm',m.src);
 for(const m of G.Q4SG.USABLE)add(m.id,m.name,'Phường Rỉ Sét',m.asset);
 // Keep live sightings separate from collected bottles, cards and summons.
 // Append before reading the album, so every previously found species survives.
 add('suat27','Suất Chót','Tinh anh · Rạp Ma Mị','v27/strangers/suat.webp');
 add('can27','Cân Thiếu','Trùm phụ · Bến Hàm Cá','v27/strangers/can.webp');
 const fieldKey='qt444-field81-v1',sightings=new Set(),field=G.Q81Atlas;
 for(const m of field?.list||[])add(m.id,m.name,field.terrain(m.theme).short,null,m.id);
 try{
  const ids=JSON.parse(Q98Save.local.getItem(fieldKey)||'[]');
  if(Array.isArray(ids))for(const id of ids)if(field&&Object.hasOwn(field.byId,id))sightings.add(id);
 }catch{}
 function read(){
  try{
   const raw=JSON.parse(Q98Save.local.getItem(key)||'{}');
   return Object.fromEntries(Object.entries(raw).filter(([id,n])=>types.has(id)&&Number.isSafeInteger(n)&&n>0));
  }catch{return {}}
 }
 const book=read(),wideAt=3,markAt=6;
 let species=Object.keys(book).length;
 // Quyền lợi suy ra từ số loài, không có giao dịch nhận thưởng để phát lại.
 const baseRange=()=>ldHas('photo')||ldHas('lens')?130:82;
 const range=()=>baseRange()+(species>=wideAt?40:0);
 function status(){
  const [threshold,next]=species<wideAt?[wideAt,'Hút vật chứng xa hơn']:
   species<markAt?[markAt,'Hạ quái đã đánh dấu để lấy mẫu mới']:[types.size,'Đủ bộ tiêu bản'];
  return {count:species,total:types.size,range:range(),threshold,next};
 }
 const odds=(id,marked)=>book[id]?0.32:marked&&species>=markAt?1:0.25;
 const collected=()=>Object.keys(book).reverse().map(id=>({...types.get(id),count:book[id]}));
 // The lifetime book is never depleted. Debit only a caller-supplied transactional
 // wallet: LD and the farm state must be saved together by the caller.
 const spent=(id,wallet)=>Number.isSafeInteger(wallet?.specimenSpent?.[id])&&wallet.specimenSpent[id]>0?wallet.specimenSpent[id]:0;
 // Hai boss Nhiễu Sóng lưu lượt quét trong hồ sơ riêng. Không thêm chúng vào
 // mẫu rơi thông thường hoặc tăng tổng số loài cần cho thành tích sổ tay.
 function scannedBoss(id){
  if(id!=='ho-kim-giay'&&id!=='tay-troi')return;
  const dem=G.Q4DEM,i=dem?.maps.findIndex(m=>m.monster===id);
  if(!(i>=0&&dem.book.scans&(1<<i)))return;
  return {id,name:dem.maps[i].boss,group:'Nhiễu Sóng',frame:id,src:'assets/tape/monsters/'+id+'.webp'};
 }
 const available=(id,wallet=LD)=>{
  if(!types.has(id)&&!scannedBoss(id))return 0;
  const w=wallet===LD?LD:{specimenSpent:wallet.specimenSpent,tbc1500:LD.tbc1500,review444:LD.review444};
  return G.QVi1500?.available(id,book[id],w)??Math.max(0,(book[id]||0)-spent(id,w));
 };
 const inventory=()=>[...new Set([...Object.keys(book),...known(),...(G.QVi1500?.photoSampleIds(LD)||[]),'ho-kim-giay','tay-troi'])]
  .map(id=>types.get(id)||scannedBoss(id)).filter(Boolean)
  .map(m=>({...m,count:available(m.id),total:book[m.id]||0}));
 const farmInventory=()=>Object.fromEntries(inventory().map(m=>[m.id,m.count]));
 function farmDebit(wallet,id,n=1){
  if(!wallet||wallet===LD||typeof wallet!=='object'||!Number.isSafeInteger(n)||n<=0||available(id,wallet)<n)return false;
  wallet.specimenSpent={...wallet.specimenSpent,[id]:spent(id,wallet)+n};
  return true;
 }
 const progress=list=>'Tiêu bản · '+list.length+'/'+types.size+' loài';
 const eligible=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&Q4.spec&&!Q4.spec.practice&&!Q4.spec.gate22&&!Q4.spec.arena999&&
  !ldContract.practice&&!ldContract.arena999&&!ldContract.gate22&&!G.Q18Practice?.active&&
  !G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q444StreetHub?.active&&!G.Q76Beat?.training;
 // Only decorative trails remain. There is never an outstanding reward.
 const pending=()=>false,inReach=pending;
 let receipt=null,expire=0,revealUntil=0;
 function dismiss(){
  clearTimeout(expire);receipt?.remove();receipt=null;revealUntil=0;
 }
 Q4.onEnter.push(()=>{drops.length=0;dismiss()});
 const photo=m=>m.src&&!G.Q14Beasts?.has(m.id)?'<img src="'+m.src+'" alt="">':'<canvas width="144" height="144" data-frame788="'+(m.frame||m.id)+'" aria-hidden="true"></canvas>';
 function celebrate(m,head,foot,total=1,first=false){
  G.Q79News?.clear();
  dismiss();
  const slip=receipt=document.createElement('aside');
  slip.id='print789';slip.setAttribute('role','status');
  if(first)slip.className='fresh789';
  slip.innerHTML='<div class="printPic789">'+photo(m)+'</div><div class="printLine789"><small></small><strong></strong><span></span></div><i aria-hidden="true">✓</i>';
  slip.querySelector('small').textContent=head+(total>1?'  +'+(total-1):'');
  slip.querySelector('strong').textContent=m.name;
  slip.querySelector('span').textContent=foot;
  document.body.append(slip);illustrate(slip);
  const duration=first?2050:1540;
  slip.style.setProperty('--life',duration+'ms');
  revealUntil=performance.now()+Math.min(duration-220,1320);
  expire=setTimeout(dismiss,duration);
  if(first&&!mute)G.Q59Sound?.play('pickup',active,{kind:'iron',count:1});
 }
 // Nhận diện hồ sơ sống mới bằng thay đổi của sổ gốc. Không tự ghi thẻ, XP hoặc tiến độ.
 function known(){
  return new Set([...G.Q444Next.scans(),...G.Q62Hem.seen,...Object.keys(G.Q4SG.state.seen),...sightings]);
 }
 // Record actual damage, including a lethal first hit. Each registry owns its
 // own save format. Never grant the underlying AI template of a street variant.
 const struck=new WeakSet();
 const identity=e=>e.hem62||e.sg||(e.infected64?'zombie64':e.qKind||e.type);
 function strike(e,own){
  if(!own||!eligible()||!e||e.lwSpawn||e.meteor64||e.ar||e.dead)return;
  const first=!struck.has(e);
  if(first||scanCD<=0){
   // A new target always gets its first mark. Sustained hits refresh the
   // active one on camera cooldown without shortening a longer skill mark.
   if(scanCD<=0)scanCD=G.QBranch992?.markDelay?.(!(e.marked>0))??.9;
   e.marked=Math.max(e.marked||0,5);
  }
  if(!first)return;
  struck.add(e);
  G.Q75?.scanned();
  const id=identity(e);
  let fresh=false,m=types.get(id);
  if(e.dem!=null){
   fresh=G.Q4DEM?.recordTarget(e.dem);
   const map=G.Q4DEM?.maps[e.dem];
   if(map)m={name:map.boss,src:'assets/tape/monsters/'+map.monster+'.webp'};
  }else if(e.sg)fresh=G.Q4SG.recordStreet(e.sg);
  else if(e.hem62)fresh=G.Q62Hem.record(e.hem62);
  else if(field?.byId[id]){
   if(!sightings.has(id)){
    fresh=true;sightings.add(id);
    try{Q98Save.local.setItem(fieldKey,JSON.stringify([...sightings]))}catch{}
   }
  }else if(!e.infected64&&e.qKind){
   // The renderer also uses 'mom' as a placeholder on song and story bosses.
   if(id==='mom'&&(e!==boss||e.song!=null||ldContract.song!=null||ldContract.a5||ldContract.dem))return;
   fresh=G.Q444Next.recordHit(e.qKind);
   if(id==='mom')m={id:'boss',name:'Mồm Cống',src:'assets/boss.png'};
  }
  // Recording a live encounter does not mean a specimen was recovered.
  // Use a brief combat label, preserving the celebration for actual first loot.
  if(fresh&&m)G.Q4J?.num(e.x,e.y,50,'HỒ SƠ MỚI','#9bddff',true);
 }
 function evidenceNotice(sample,count){
  const art=sample.name==='HOA HUYẾT'?types.get('hoa'):sample.name==='BÀO TỬ CỐNG'?types.get('bao'):null;
  celebrate({...art,name:sample.name,src:art?null:portraitURL72(1)},'Đã nhặt vật chứng','Nhiệm vụ · '+archive.length+' vật chứng',count);
 }
 // Commit the bottle at the instant of defeat, even across the map or on
 // the final frame of a room. Contact, animations and dialogue cannot pay twice.
 const hit=hitEnemy;
 hitEnemy=function(e){
  const living=e&&!e.dead&&e.hp>0&&e!==boss&&!e.meteor64&&!e.lwSpawn&&!e.ar&&e.dem==null;
  const r=hit.apply(this,arguments);
  if(!living||!e.dead||!eligible())return r;
  const id=identity(e);
  if(!types.has(id)||Math.random()>=odds(id,e.marked>0))return r;
  const fresh=!book[id];
  book[id]=Math.min(Number.MAX_SAFE_INTEGER,(book[id]||0)+1);
  if(fresh)species++;
  let foot='Sổ tay · '+species+'/'+types.size+' loài';
  if(fresh&&species===wideAt)foot='Mở khóa · Hút vật chứng xa hơn';
  if(fresh&&species===markAt)foot='Hạ quái còn dấu để lấy mẫu mới';
  try{Q98Save.local.setItem(key,JSON.stringify(book));if(fresh)G.QReview444?.specimenNew?.(id)}catch{foot='Chỉ giữ tới khi tải lại'}
  G.Q82?.event('scan',1);
  if(fresh)celebrate(types.get(id),species===types.size?'Đủ bộ tiêu bản!':'Tiêu bản mới!',foot,1,true);
  G.Q4J?.num(e.x,e.y,50,'+1 MẪU · '+types.get(id).name,'#9bddff',true);
  if(!G.Q4J?.state?.reduce&&!document.body.classList.contains('ui57-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   if(drops.length>=6)drops.shift();
   drops.push({id,x:e.x,y:e.y,type:'Dữ liệu',born:elapsed});
   burst(e.x,e.y,'#9bddff',8);
  }
  return r;
 };
 // Static objectives still require honest contact, before the exit check.
 const collectWorld=collect;
 collect=function(){
  if(mode!=='play')return;
  if(specimens.length&&eligible()&&player.z<65){
   const start=archive.length;
   for(const s of specimens)if(!s.got&&pickupReach1425(s))recordEvidence1425(s);
   if(archive.length>start){
    G.Q75?.scanned();
    evidenceNotice(archive[start],archive.length-start);
    G.Q59Sound?.play('pickup',active,{kind:'iron',count:archive.length});
   }
  }
  return collectWorld.apply(this,arguments);
 };
 function draw(queue,t){
  for(let i=drops.length-1;i>=0;i--){
   const d=drops[i],f=clamp((elapsed-d.born)/.42,0,1);
   if(f>=1){drops.splice(i,1);continue}
   const a=f*f,marker={...d,x:d.x+(player.x-d.x)*a,y:d.y+(player.y-d.y)*a};
   queue(marker.x,marker.y,()=>drawSample(marker,t));
  }
 }
 // Hai bản đồ đảo dùng các đòn gốc của q444-frontier, không dùng biến thể chiến đấu mới.
 const localNotes={
  suat27:['Diễn lại coi!','Đánh lặp hai đòn, ghế vỗ tay rồi chiếu lại từ sau lưng.','Lách ngang đường chiếu để nó tự ăn đòn.'],
  can27:['Bên tám lạng, bên nửa cân','Đánh một bên ba lần sẽ gây ngập phía đó.','Đổi bên cho kim về giữa, rồi đánh vào mặt kính.'],
  jammer:['Hút năng lượng','Vòng tím ghim vào chỗ bạn đứng.','Lướt ra ngoài hoặc hạ nguồn gây nhiễu.'],
  pounce:['Vồ giữ chân','Co chân, vệt sáng chĩa vào mục tiêu.','Né ngang. Nếu bị giữ, lướt để thoát.'],
  sniper:['Bắn tỉa','Vệt ngắm khóa thẳng vào bạn.','Đổi hướng lúc đường ngắm đứng yên.'],
  tank:['Thủ rồi nện','Đỡ đòn rồi nện trong vòng tròn.','Rời vòng, phản đòn sau cú nện.'],
  bao:['Bắn bào tử','Vệt ngắm ghim vào chỗ bạn đứng.','Bước ngang qua vệt, núp sau tường.']
 };
 function habitat(id){
  if(id==='suat27')return 'Kèo săn thường · Ải 1, đợt sau';
  if(id==='can27')return 'Kèo săn thường · Ải 2, đợt sau';
  if(field?.byId[id])return field.byId[id].place+' · kèo thường';
  const sg=G.Q4SG.MON[id];
  if(sg){
   const ranks=['F','E','D','C','B','A','S'];
   return 'Hẻm Khói 444, Bãi Xe Vô Chủ · từ '+ranks[Math.max(0,ranks.indexOf(sg.rank)-1)];
  }
  if(G.Q62Hem.byId[id]){
   const near={'ca-phe':'Phường Rỉ Sét','trieu-cuong':'Cống B3','hu-tieu':'Chợ đêm','banh-trang':'Chợ đêm','ba-gac':'Bến hàng'};
   return near[id]?near[id]+' · ải thường':'Trong hẻm · đợt sau ở ải thường';
  }
  if(id==='zombie64')return 'Ngoài phố · nơi có cư dân';
  // Danh sách gợi ý theo bảng địch thường. Đợt theo kịch bản có thể ở nơi khác.
  const cfg=G.Q80Director?.config;
  const zones=['Phường Rỉ Sét','Cống B3','Chợ đêm','Bến hàng'].filter((name,z)=>
   Q4_WEIGHT[z].some(([base])=>base===id||Q4_VARIANTS[z][base]?.includes(id)));
  if(cfg&&id!=='crawler')for(const [rank,rows] of Object.entries(cfg.ranks)){
   const quest=rows.find(r=>cfg.packs[r.first]?.[1]?.includes(id));
   if(quest)return zones[0]+' · Kèo '+rank+' “'+quest.name+'”';
  }
  if(cfg&&['fly','cot','loc','song'].includes(id))return zones.join(', ')+' · D trở lên';
  return zones.join(', ');
 }
 function profile(id){
  const m=types.get(id)||scannedBoss(id);if(!m)return;
  const sg=G.Q4SG.MON[id];
  let info=G.Q80Combat?.profile(id);
  if(sg||!info){
   const [label,tell,weak]=localNotes[sg?.aiArchetype||id]||['Theo dõi','Để ý vệt báo trên mặt đất.','Lướt ngang rồi đánh trả.'];
   info={label,tell,weak};
  }
  return {...m,...info,place:habitat(id),count:book[id]||0,available:available(id),chance:odds(id,false)};
 }
 function grid(list){
  const {count,threshold,next}=status();
  const hint=count===types.size?'Đã đủ bộ · Hút vật chứng xa hơn':count>=markAt?'Hạ quái còn dấu để lấy mẫu mới.':count+'/'+threshold+' loài · '+next;
  const guide='<button type="button" class="index80" data-file80="all"><span>'+hint+'</span><b>Tra cứu ›</b></button>';
  return '<div class="samples788">'+guide+(list.length?list.map(m=>
   '<article>'+photo(m)+'<div><small>'+m.group+'</small><b>'+m.name+'</b></div><strong title="Còn '+available(m.id)+' mẫu · Đã thu '+m.count+'">×'+available(m.id)+'</strong>'+
   '<button type="button" data-file80="'+m.id+'" aria-label="Xem hồ sơ '+m.name+', còn '+available(m.id)+' mẫu"></button></article>'
  ).join(''):'<p>Hạ quái. Mẫu rơi tự vào sổ.</p>')+'</div>';
 }
 function openFile(id){
  const ids=[...types.keys()],missing=ids.filter(k=>!book[k]),scans=known();
  let list=id==='all'&&missing.length?missing:ids;
  let index=Math.max(0,list.indexOf(id));
  const sheet=document.createElement('dialog');
  sheet.id='file80';sheet.setAttribute('aria-label','Hồ sơ dị thể');
  sheet.innerHTML='<header><b>Hồ sơ dị thể</b><button type="button" data-filter80>Còn thiếu</button><button type="button" data-done80>Đóng</button></header>'+
   '<section aria-live="polite"></section><footer><button type="button" data-step80="-1">‹ Trước</button><label><output></output><select aria-label="Chọn loài"></select></label><button type="button" data-step80="1">Sau ›</button></footer>';
  const filter=sheet.querySelector('[data-filter80]'),body=sheet.querySelector('section');
  const jump=sheet.querySelector('select');
  function choices(){
   jump.replaceChildren(...list.map(key=>new Option(types.get(key).name+(book[key]?'  ×'+book[key]:''),key)));
  }
  jump.onchange=()=>{index=jump.selectedIndex;paint()};
  filter.disabled=!missing.length;choices();
  function paint(){
   const key=list[index],m=profile(key),live=scans.has(key);
   jump.selectedIndex=index;
   const mark=m.count?'Đã thu ×'+m.count+' · còn '+m.available:live?'Đã quét · thiếu mẫu':'Chưa thu mẫu';
   const drop='Lọ xanh · '+(m.chance*100)+'%'+(!m.count&&species>=markAt?', còn dấu 100%':' khi hạ');
   filter.setAttribute('aria-pressed',String(list===missing));
   body.innerHTML='<div class="print80">'+photo(m)+'<small>'+mark+'</small></div>'+
    '<div class="notes80"><small>'+m.label+'</small><h2>'+m.name+'</h2>'+
    '<dl><dt>Thường gặp</dt><dd>'+m.place+'</dd><dt>Báo đòn</dt><dd>'+m.tell+'</dd>'+
    '<dt>Đối phó</dt><dd>'+m.weak+'</dd><dt>Tiêu bản</dt><dd>'+drop+'</dd></dl></div>';
   sheet.querySelector('output').textContent=(index+1)+' / '+list.length;
   illustrate(body);
  }
  filter.onclick=()=>{
   const current=list[index];list=list===ids?missing:ids;index=Math.max(0,list.indexOf(current));choices();paint();
  };
  for(const b of sheet.querySelectorAll('[data-step80]'))b.onclick=()=>{
   index=(index+Number(b.dataset.step80)+list.length)%list.length;paint();
  };
  sheet.querySelector('[data-done80]').onclick=()=>sheet.close();
  sheet.addEventListener('close',()=>sheet.remove(),{once:true});
  // keys59 điều hướng hộp thoại đang mở đầu tiên trong DOM.
  document.body.prepend(sheet);paint();sheet.showModal();
 }
 function illustrate(root){
  for(const button of root.querySelectorAll('[data-file80]'))button.onclick=()=>openFile(button.dataset.file80);
  for(const node of root.querySelectorAll('[data-frame788]')){
   const id=node.dataset.frame788;
   function place(){
    if(!node.isConnected)return;
    const image=G.Q14Beasts?.frame(id)||G.Q67Art.frame(id);
    if(!image)return;
    const k=Math.min(node.width/image.width,node.height/image.height);
    node.getContext('2d').drawImage(image,(node.width-k*image.width)/2,(node.height-k*image.height)/2,k*image.width,k*image.height);
    return true;
   }
   if(!place()&&!G.Q81Art?.ready?.(id,place)){
    const img=new Image();img.onload=place;img.src='assets/hem67/'+(id==='meteor'||id==='sos'?'night':'alley')+'.webp';
   }
  }
 }
 const archivePanel=showArchive;
 showArchive=function(){
  const out=archivePanel.apply(this,arguments),panel=document.getElementById('dialog'),list=collected();
  if(!G.Q59Tap?.active&&panel){
   panel.querySelector('.q4intro')?.insertAdjacentHTML('afterend','<details class="album788"><summary>Sổ tay · '+progress(list)+'</summary>'+grid(list)+'</details>');
   illustrate(panel);
  }
  return out;
 };
 G.Q78Album=Object.freeze({strike,evidenceRange:()=>eligible()?range():0,collected,available,inventory,farmSpecies:inventory,farmInventory,farmDebit,profile,status,progress,grid,illustrate,draw,inReach,pending,revealing:()=>performance.now()<revealUntil});
})();
