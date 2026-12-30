// Kho chiêu · independent preferences. Ownership and slot unlocks stay with Q82.
// The scoped preference store is memory-only in the private preview.
(()=>{
 'use strict';
 const G=window,D=document,key='q444-bo-chieu-v1',original='original',auto='auto';
 const names=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & U Nhi','Giấc Mơ Có Thật'];
 const hero=i=>Number.isInteger(i)&&i>=0&&i<names.length;
 const valid=j=>j===undefined||j===0||j===1;
 const field=j=>j===undefined?0:j+1;
 const room=G.V10Preview&&G.frameElement?.matches('#practice18 > iframe');
 // A sparring loadout belongs to one disposable iframe. Changing the clothes
 // during the fight must not change the initially borrowed set, or the parent.
 const guestHero=()=>G.Q18Practice?.hero??G.Q82?.outfit(G.Q18Practice?.id)?.hero??G.frameElement?.practice18?.hero;
 const current=i=>room?G.Q18Practice?.id||G.frameElement?.practice18?.id||original:G.Q16Skins?.current(i)||original;
 const available=i=>hero(i)&&(room?i===guestHero():!!G.Q75?.unlocked(i));
 const canEdit=i=>room?available(i):!!G.Q82?.resting();
 const second=i=>room?available(i):G.Q82.hasSecond(i);
 let choices=[];
 try{
  const saved=room?null:JSON.parse(G.Q98Save.local.getItem(key));
  if(Array.isArray(saved))choices=saved.slice(0,names.length);
 }catch{}
 // 13.8 · Mặc áo nào thì dùng chiêu áo đó. Bộ gắn tay đi kèm đúng cái áo đang mặc lúc gắn (ô thứ tư của dòng).
 // Dòng cũ không ghi áo thì bỏ qua: đó là chiêu còn sót từ áo trước.
 // Cache only immutable attribution. Progress may change during a session.
 const owners=new Map();
 function belongs(i,k){
  if(typeof k!=='string'||k===auto||k===original)return false;
  if(!owners.has(k)){
   const garment=G.Q82?.outfit(k);
   if(!garment)return false;
   owners.set(k,garment.hero)
  }
  return owners.get(k)===i
 }
 const owned=(i,k)=>k===auto||k===original||belongs(i,k)&&(room?available(i):G.Q82.skin(k));
 function preference(i,j){
  const row=choices[i],k=Array.isArray(row)&&(room||row[3]===current(i))?row[field(j)]:null;
  return owned(i,k)?k:auto
 }
 function id(i,j){
  if(!hero(i)||!valid(j))return original;
  if(!available(i)||!G.Q82||j===1&&!second(i))return original;
  if(!room&&j!==undefined&&G.Q82.equipped(i,j))return original;
  const k=preference(i,j);
  if(k!==auto)return k;
  const suit=current(i);
  return owned(i,suit)?suit:original
 }
 function set(i,k,j){
  const P=G.Q82;
  if(!available(i)||!valid(j)||!canEdit(i)||j===1&&!second(i)||!owned(i,k))return false;
  const next=choices.slice();
  next[i]=[undefined,0,1].map(slot=>j===undefined||j===slot?k:preference(i,slot));next[i].push(current(i));
  if(room){choices=next;return true}
  // Explicitly replacing a sampled slot removes only its binding, never the trophy.
  const sample=[0,1].find(slot=>(j===undefined||j===slot)&&P.equipped(i,slot));
  try{
   const store=G.Q98Save.local;
   store.setItem(key,JSON.stringify(next));
   if(sample!==undefined&&!P.equip(i,sample,null)){
    store.setItem(key,JSON.stringify(choices));return false
   }
  }catch{return false}
  choices=next;return true
 }
 // Vừa thay áo trong tủ: bỏ chiêu gắn tay và tiêu bản đang chiếm ô, để áo mới có đủ bộ của nó. Tiêu bản vẫn còn trong bộ sưu tập.
 function dress(i){
  if(room||!hero(i))return;
  for(const j of [0,1])if(G.Q82?.equipped(i,j))G.Q82.equip(i,j,null);
  if(!choices[i])return;
  const next=choices.slice();next[i]=null;choices=next;
  try{G.Q98Save.local.setItem(key,JSON.stringify(next))}catch{}
 }
 const style=k=>G.Q18Duy?.info?.(k)||G.Q18Crew?.info?.(k);
 const moveName=(i,k,j)=>k===original?G.Q82Combat.base(i,j):G.Q16FX.name(k,i,j?'ult':'skill');
 function name(i,j){
  const k=id(i,j);
  if(j===undefined)return G.Q82.outfit(k)?.name||'Bộ gốc';
  const sample=!room&&G.Q82.equipped(i,j);
  if(sample)return G.Q82Combat.samples[sample].name;
  if(k===original&&G.Q82Combat.cycle(i,j))return G.Q82Combat.base(i,0);
  return moveName(i,k,j)
 }
 let dlg,who,slot,pick,source,done;
 const q=s=>dlg.querySelector(s);
 const focus=el=>el?.focus({preventScroll:true});
 function build(){
  dlg=D.createElement('dialog');dlg.id='book18';dlg.setAttribute('aria-labelledby','titleBook18');
  dlg.innerHTML='<header><h2 id="titleBook18">Kho chiêu</h2><button data-back>Trở về</button></header>'+
   '<nav aria-label="Nhà thám hiểm">'+names.map((s,i)=>'<button data-person="'+i+'">'+(['Duy','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][i]||s)+'</button>').join('')+'</nav>'+
   '<div class="slots18" role="group" aria-label="Đổi chiêu">'+['Trọn bộ','U · Kỹ năng','I · Tuyệt kỹ'].map((s,n)=>'<button data-slot="'+n+'">'+s+'<small></small></button>').join('')+'</div>'+
   '<main><div class="choices18" role="group" aria-label="Nguồn chiêu"></div>'+
   '<section><div class="art18"><canvas width="280" height="268" aria-hidden="true"></canvas></div><div class="facts18"><h3></h3><div></div><p></p></div></section></main>'+
   '<footer><div role="status"></div><button data-apply></button></footer>';
  if(room){dlg.classList.add('trial18');q('nav').remove()}
  D.body.append(dlg);
  dlg.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   const t=b.dataset;
   if('back'in t)dlg.close();
   else if('person'in t)choose(+t.person,slot);
   else if('slot'in t)choose(who,[undefined,0,1][+t.slot],pick);
   else if('look'in t){pick=t.look;detail()}
   else if('apply'in t){
    if(!set(who,pick,slot)){q('[role=status]').textContent='Chưa lưu được. Kiểm tra lại điều kiện.';return}
    choose(who,slot,pick);
    q('[role=status]').textContent=room?'Đã gắn cho trận thử. Áo giữ nguyên.':who===1&&slot!==1&&id(1,0)!==original&&!available(4)?
     'Đã gắn. Muốn mời Khang, chọn lại ô U của bộ gốc.':'Đã đổi chiêu cho '+names[who]+'.';
    focus(q('[data-apply]'));G.Q59Sound?.play('bell');
   }
  };
  dlg.onclose=()=>{
   if(dlg.open)return;
   focus(source);source=null;
   const fn=done;done=null;fn?.()
  }
 }
 function choose(i,j,start){
  who=i;slot=j;
  if(!room)G.QKhu1436?.show(q('nav'),[...dlg.querySelectorAll('[data-person]')],i,n=>choose(n,slot));
  const list=G.Q82.outfits().filter(o=>o.hero===who).sort((a,b)=>Number(b.owned)-Number(a.owned));
  const suits=[{id:auto,name:room?'Theo bộ mượn':'Theo áo đang mặc',owned:true},{id:original,name:'Bộ gốc',owned:true},...list];
  pick=suits.some(o=>o.id===start)?start:preference(who,slot);
  for(const b of dlg.querySelectorAll('[data-person]'))b.setAttribute('aria-pressed',String(+b.dataset.person===i));
  for(const b of dlg.querySelectorAll('[data-slot]')){
   const n=+b.dataset.slot;
   b.setAttribute('aria-pressed',String(field(j)===n));
   const locked=!available(i)||n===2&&!second(i);
   b.querySelector('small').textContent=locked?'Chưa mở':name(i,[undefined,0,1][n]);
   if(n)G.QGlyph1392?.book(b,i,n-1,locked,!room&&G.Q82.equipped(i,n-1));
  }
  q('.choices18').innerHTML=suits.map(o=>'<button data-look="'+o.id+'">'+o.name+
    '<small>'+(!room&&!o.owned?'Khóa':o.id===preference(i,j)&&!(!room&&j!==undefined&&G.Q82.equipped(i,j))?'Đang dùng':'')+'</small></button>').join('');
  detail();
  const choices=q('.choices18');
  choices.scrollTop=q('.choices18 [aria-pressed=true]').offsetTop-choices.firstElementChild.offsetTop
 }
 function art(k){
  const cv=q('canvas'),c=cv.getContext('2d');
  c.clearRect(0,0,cv.width,cv.height);
  if(k!==original){G.Q16Skins.preview(cv,k);return}
  if(who>=6){
   const i=who,im=assets[chars[i].normal];
   const show=()=>{if(!dlg.open||i!==who||!im?.naturalWidth)return;
    const f=Math.min(255/im.naturalWidth,(i===6?178:225)/im.naturalHeight),w=im.naturalWidth*f,h=im.naturalHeight*f;
    c.drawImage(im,140-w/2,253-h,w,h)
   };
   if(im.complete)show();else im.addEventListener('load',show,{once:true});return
  }
  c.save();c.translate(140,253);
  G.Q73Rig.draw(c,{i:who,skin:original,move:'idle',still:true,evo:false,face:1,height:230});
  c.restore()
 }
 function detail(){
  const i=who,j=slot,k=pick===auto?current(i):pick;
  const garment=G.Q82.outfit(k),spec=style(k);
  for(const b of dlg.querySelectorAll('[data-look]'))b.setAttribute('aria-pressed',String(b.dataset.look===pick));
  const all=j===undefined,locked=!available(i),closed=j===1&&!second(i);
  const sample=[0,1].some(n=>(all||j===n)&&G.Q82.equipped(i,n));
  q('h3').textContent=garment?.name||names[i]+' · Gốc';
  q('.facts18 div').textContent=all?'U · '+moveName(i,k,0)+'  /  I · '+moveName(i,k,1):(j?'I':'U')+' · '+moveName(i,k,j);
  q('.facts18 p').textContent=spec?.[all?'passive':j?'ult':'skill']||(i>=6&&(all?G.Q27Team.notes(i):G.Q999.desc[i][j].text))||(all?'Giữ lối đánh ban đầu của '+names[i]+'.':'Chiêu gốc của '+names[i]+'.');
  art(k);
  const needsSummon=i===1&&j!==1&&k!==original&&!available(4);
  const message=room?(all?'Thử toàn bộ chiêu. Áo giữ nguyên.':'Chỉ thay ô '+(j?'I':'U')+' trong trận thử.'):
   locked?G.Q75.condition(i):closed?'Mở ô I trong mục Chiêu trước khi gắn.':
   !owned(i,pick)?garment?.steps||garment?.goal||'Cần mở trang phục.':
   sample?'Thay tiêu bản đang gắn. Mẫu vẫn còn trong bộ sưu tập.':
   needsSummon?'Muốn mời Khang, gắn Triệu hồi dị thể ở ô U của bộ gốc.':
   all&&!G.Q82.hasSecond(i)?'Ô I vẫn khóa. Giữ nguyên trang phục.':
   all?'Đổi cả nội tại, đánh thường và hai chiêu. Giữ nguyên trang phục.':'Chỉ thay ô '+(j?'I':'U')+'. Trang phục và các ô khác giữ nguyên.';
  q('[role=status]').textContent=message;
  const apply=q('[data-apply]');
  apply.disabled=locked||closed||!owned(i,pick)||!canEdit(i);
  apply.textContent=sample?'Gỡ mẫu và gắn':all?'Gắn cả bộ':j?'Gắn ô I':'Gắn ô U'
 }
 function open(i=0,j,start,back){
  if(dlg?.open||!hero(i)||!valid(j)||!canEdit(i))return false;
  if(!dlg)build();
  source=D.activeElement;done=back;
  dlg.showModal();choose(i,j,start);focus(q('.choices18 [aria-pressed=true]'));
  G.Q16Skins.ready.then(()=>{if(dlg.open)art(pick===auto?current(who):pick)});
  return true
 }
 G.addEventListener('keydown',e=>{
  if(!dlg?.open)return;
  e.stopImmediatePropagation();
  if(e.key==='Tab'||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Enter'||e.key===' ')return;
  e.preventDefault();
  if(e.key==='Escape'){dlg.close();return}
  if(!room&&/^[0-9]$/.test(e.key)){choose((+e.key+9)%10,slot);focus(q('[data-person="'+who+'"]'));return}
  if(/^[uij]$/i.test(e.key)){
   const n='jui'.indexOf(e.key.toLowerCase());
   choose(who,[undefined,0,1][n],pick);focus(q('[data-slot="'+n+'"]'));return
  }
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   const n=(field(slot)+(e.key==='ArrowLeft'?2:1))%3;
   choose(who,[undefined,0,1][n],pick);focus(q('[data-slot="'+n+'"]'));return
  }
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
   const list=[...dlg.querySelectorAll('[data-look]')];
   const next=list[(list.findIndex(b=>b.dataset.look===pick)+(e.key==='ArrowUp'?list.length-1:1))%list.length];
   next.click();next.focus();
  }
 },true);
 G.Q18Book=Object.freeze({open,id,set,name,dress})
})();
