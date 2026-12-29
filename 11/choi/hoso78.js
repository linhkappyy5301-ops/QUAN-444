// Tiêu bản rơi chỉ đi vào Sổ tay. Không ghi vào bộ bài, vật chứng hay danh sách triệu hồi.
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
  const [threshold,next]=species<wideAt?[wideAt,'Quét lọ xanh xa hơn']:
   species<markAt?[markAt,'Hạ quái đã đánh dấu để lấy mẫu mới']:[types.size,'Đủ bộ tiêu bản'];
  return {count:species,total:types.size,range:range(),threshold,next};
 }
 const odds=(id,marked)=>book[id]?0.08:marked&&species>=markAt?1:0.25;
 const collected=()=>Object.keys(book).reverse().map(id=>({...types.get(id),count:book[id]}));
 const progress=list=>'Tiêu bản · '+list.length+'/'+types.size+' loài';
 const eligible=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&Q4.spec&&!Q4.spec.practice&&
  !G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q444StreetHub?.active&&!G.Q76Beat?.training;
 const pending=()=>!!drops.length&&!!eligible();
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
 function normalScan(args){
  if(!eligible()||scanCD>0)return normal.apply(null,args);
  const n=archive.length,before=known(),bits=G.Q4DEM?.book.scans||0;
  const result=normal.apply(null,args);
  if(mode!=='play'||scanCD<=0)return result;
  if(field&&sightings.size<field.list.length&&enemies.some(e=>field.byId[e.qKind])){
   const prev=sightings.size;
   for(const e of targets(player,160)){
    if(e.marked>0&&e.hp>0&&field.byId[e.qKind])sightings.add(e.qKind);
   }
   if(sightings.size!==prev)try{Q98Save.local.setItem(fieldKey,JSON.stringify([...sightings]))}catch{}
  }
  const fresh=[...known()].filter(k=>!before.has(k)).map(k=>types.get(k)).filter(Boolean);
  const changed=(G.Q4DEM?.book.scans||0)&~bits;
  for(const [i,m] of (G.Q4DEM?.maps||[]).entries())if(changed&(1<<i))fresh.push({name:m.boss,src:'assets/tape/monsters/'+m.monster+'.webp'});
  if(!before.has('mom')&&G.Q444Next.scans().includes('mom'))fresh.push({name:'Mồm Cống',src:'assets/boss.png'});
  const count=archive.length-n;
  if(count>0)evidenceNotice(archive[n],count,fresh);
  else if(fresh.length)celebrate(fresh[0],'Hồ sơ mới','Đã ghi nhận dị thể',fresh.length,true);
  return result;
 }
 function evidenceNotice(sample,count,fresh){
  const art=sample.name==='HOA HUYẾT'?types.get('hoa'):sample.name==='BÀO TỬ CỐNG'?types.get('bao'):null;
  celebrate({...art,name:sample.name,src:art?null:portraitURL72(1)},fresh?'Đã quét vật chứng':'Đã nhặt vật chứng',
   fresh?.length?'Hồ sơ mới · '+fresh[0].name:'Nhiệm vụ · '+archive.length+' vật chứng',count+(fresh?.length||0),!!fresh?.length);
 }
 const hit=hitEnemy;
 hitEnemy=function(e){
  const living=e&&!e.dead&&e.hp>0&&e!==boss&&!e.meteor64&&e.dem==null;
  const marked=e?.marked>0;
  const r=hit.apply(this,arguments);
  if(!living||!e.dead||!eligible())return r;
  const id=e.hem62||e.sg||(e.infected64?'zombie64':e.qKind||e.type);
  if(!types.has(id)||Math.random()>=odds(id,marked))return r;
  // Một lọ cho mỗi loài tại cùng một điểm. Không tạo thêm vật cản.
  if(!drops.some(d=>d.id===id&&dist(d,e)<38)){
   drops.push({id,x:e.x,y:e.y,type:'Dữ liệu'});
   G.Q4J?.num(e.x,e.y,50,'TIÊU BẢN','#9bddff',true);
  }
  return r;
 };
 const sweep=()=>Q4.clear&&q4StageClear();
 // Nới tầm cho lọ xanh riêng. Vật chứng ưu tiên trong đúng tầm của quét gốc.
 const close=d=>dist(player,d)<range()&&visible(player,d);
 const inReach=()=>pending()&&(sweep()||drops.some(close));
 const normal=scan;
 scan=function(){
  if(!inReach()||specimens.some(d=>!d.got&&dist(player,d)<baseRange()&&visible(player,d))||U4.ctxKind==='talk')return normalScan(arguments);
  if(scanCD>0)return;
  const all=sweep(),take=drops.filter(d=>all||close(d));
  if(!take.length)return;
  // A bottle must not consume a scan aimed at a live enemy. Use the real
  // scan for its mark, cooldown and contract credit, never credit the bottle.
  const live=targets(player,160).some(e=>!e.dead&&e.hp>0&&!e.meteor64);
  if(live){
   normalScan(arguments);
   if(mode!=='play'||scanCD<=0)return;
  }else scanCD=.65;
  storeBottles(take,true);
  if(!live){ring(player.x,player.y,'#9bddff',range(),.45);sound(625,.2,'triangle')}
 };
 function storeBottles(take,scanned){
  const fresh=take.find(d=>!book[d.id]),main=fresh||take[0];
  for(const d of take){
   book[d.id]=Math.min(Number.MAX_SAFE_INTEGER,(book[d.id]||0)+1);
   drops.splice(drops.indexOf(d),1);
   burst(d.x,d.y,'#9bddff',10);
  }
  const previous=species,count=species=Object.keys(book).length;
  let foot='Sổ tay · '+count+'/'+types.size+' loài';
  if(previous<wideAt&&count>=wideAt)foot='Mở khóa · Quét lọ xanh xa hơn';
  if(previous<markAt&&count>=markAt)foot='Mở khóa · Đánh dấu để lấy mẫu mới';
  try{Q98Save.local.setItem(key,JSON.stringify(book))}catch{foot='Chỉ giữ tới khi tải lại'}
  globalThis.Q82?.event('scan',take.length);
  const tag=fresh?(count===types.size?'Đủ bộ tiêu bản!':'Loài mới'):(scanned?'Đã quét':'Đã nhặt')+' · ×'+book[main.id];
  celebrate(types.get(main.id),tag,foot,take.length,!!fresh);
 }
 // Resolve contact before the exit check. Do not call scan(): it can open a
 // shop, consume the scan cooldown, stun a monster or sweep a cleared room.
 const collectWorld=collect;
 collect=function(){
  if(mode!=='play')return;
  if((drops.length||specimens.length)&&eligible()&&!ldContract.practice&&!ldContract.arena999&&
     !ldContract.gate22&&!G.Q18Practice?.active&&player.z<65){
   const start=archive.length;
   for(const s of specimens)if(!s.got&&pickupReach1425(s))recordEvidence1425(s);
   if(archive.length>start){
    G.Q75?.scanned(); // Mission evidence counts as before. Album bottles never recruit.
    evidenceNotice(archive[start],archive.length-start);
    G.Q59Sound?.play('pickup',active,{kind:'iron',count:archive.length});
   }
   if(drops.some(pickupReach1425))storeBottles(drops.filter(pickupReach1425),false);
  }
  return collectWorld.apply(this,arguments);
 };
 function draw(queue,t){
  if(!pending())return;
  for(const d of drops)queue(d.x,d.y,()=>{
   drawSample(d,t);
   if(!Q4.clear){
    ctx.save();label(d.x,d.y,dist(d,player)<47?98:45,'ALBUM','#9bddff',11);ctx.restore();
   }
  });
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
  const m=types.get(id);if(!m)return;
  const sg=G.Q4SG.MON[id];
  let info=G.Q80Combat?.profile(id);
  if(sg||!info){
   const [label,tell,weak]=localNotes[sg?.aiArchetype||id]||['Theo dõi','Để ý vệt báo trên mặt đất.','Quét ở gần để làm choáng.'];
   info={label,tell,weak};
  }
  return {...m,...info,place:habitat(id),count:book[id]||0,chance:odds(id,false)};
 }
 function grid(list){
  const {count,threshold,next}=status();
  const hint=count===types.size?'Đã đủ bộ · Quét lọ xanh tầm xa':count>=markAt?'Hạ loài còn thiếu khi có dấu quét để lấy mẫu.':count+'/'+threshold+' loài · '+next;
  const guide='<button type="button" class="index80" data-file80="all"><span>'+hint+'</span><b>Tra cứu ›</b></button>';
  return '<div class="samples788">'+guide+(list.length?list.map(m=>
   '<article>'+photo(m)+'<div><small>'+m.group+'</small><b>'+m.name+'</b></div><strong>×'+m.count+'</strong>'+
   '<button type="button" data-file80="'+m.id+'" aria-label="Xem hồ sơ '+m.name+', '+m.count+' mẫu"></button></article>'
  ).join(''):'<p>Chạy tới lọ xanh để tự nhặt. Dọn xong ải có thể quét các lọ còn lại từ xa.</p>')+'</div>';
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
   const mark=m.count?'Đã thu ×'+m.count:live?'Đã quét · thiếu mẫu':'Chưa thu mẫu';
   const drop='Lọ xanh · '+(m.chance*100)+'%'+(!m.count&&species>=markAt?', có dấu quét 100%':' khi hạ');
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
 G.Q78Album=Object.freeze({collected,profile,status,progress,grid,illustrate,draw,inReach,pending,revealing:()=>performance.now()<revealUntil});
})();
