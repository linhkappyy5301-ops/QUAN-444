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
 // Keep browsing separate from changes to the equipped loadout. The roster
 // replaces the catalogue in this same dialog, including on mobile Safari.
 let dlg,who,slot,pick,source,done,zone=0,unlockedOnly=false,rows=[];
 const q=s=>dlg.querySelector(s);
 const focus=el=>el?.focus({preventScroll:true});
 const label=(s,text)=>q(s).textContent=text;
 const icon=k=>G.Q82Glyph(k);
 const region=i=>G.Q75.regions.findIndex(a=>a.heroes.includes(i));
 const inRoster=()=>dlg.classList.contains('picking18');
 const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on));
 const selected=()=>q('.choices18 [aria-pressed=true]');
 const sourceId=(i,k)=>k===auto?(owned(i,current(i))?current(i):original):k;
 function build(){
  dlg=D.createElement('dialog');dlg.id='book18';dlg.setAttribute('aria-labelledby','titleBook18');
  dlg.innerHTML='<header class="mast18"><h2 id="titleBook18">Kho chiêu</h2><button data-back aria-keyshortcuts="Escape">'+icon('prev')+'Trở về</button></header>'+
   '<nav class="switch18" aria-label="Nhân vật">'+
   '<button data-step="-1" aria-label="Người trước" aria-keyshortcuts="PageUp">'+icon('prev')+'</button>'+
   '<button data-roster aria-controls="roster18" aria-expanded="false"><span><small></small><b></b></span><em>Đổi người</em></button>'+
   '<button data-step="1" aria-label="Người sau" aria-keyshortcuts="PageDown">'+icon('next')+'</button></nav>'+
   '<div class="slots18" role="group" aria-label="Đổi chiêu">'+['Trọn bộ','U · Kỹ năng','I · Tuyệt kỹ'].map((s,n)=>'<button data-slot="'+n+'" aria-keyshortcuts="'+'JUI'[n]+'">'+(n?'':icon('kill'))+'<b>'+s+'</b><small></small></button>').join('')+'</div>'+
   '<div class="index18"><div class="head18"><span class="count18"></span><button data-filter aria-pressed="false"><i>'+icon('check')+'</i>Đã mở</button></div>'+
   '<div class="choices18" role="group" aria-label="Danh sách chiêu"></div></div>'+
   '<div class="details18"><section class="facts18" aria-live="polite"><div class="stamp18" aria-hidden="true"></div>'+
   '<div class="names18"><h3></h3><div class="origin18"></div></div><p></p></section>'+
   '<footer class="confirm18"><div role="status"></div><button data-apply></button></footer></div>'+
   '<div id="roster18" hidden><div class="districts18"><h3>Khu vực</h3><div class="zones18" role="group" aria-label="Chọn khu"></div></div>'+
   '<div class="members18"><h3></h3><div class="people18" role="group" aria-label="Chọn người"></div></div></div>';
  if(room){dlg.classList.add('trial18');q('.switch18').remove();q('#roster18').remove()}
  else{
   q('.zones18').innerHTML=G.Q75.regions.map((r,n)=>'<button data-zone="'+n+'"><b>'+r.name+'</b><small>'+r.heroes.length+' người</small></button>').join('');
  }
  D.body.append(dlg);
  dlg.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled)return;
   const t=b.dataset;
   if('back'in t)back();
   else if('roster'in t)roster(true);
   else if('step'in t)step(+t.step);
   else if('zone'in t)showZone(+t.zone);
   else if('person'in t){const i=+t.person;roster(false);if(who!==i)choose(i,slot);focus(q('[data-roster]'))}
   else if('slot'in t)choose(who,[undefined,0,1][+t.slot],pick);
   else if('filter'in t){
    unlockedOnly=!unlockedOnly;
    if(unlockedOnly&&!owned(who,pick))pick=sourceId(who,preference(who,slot));
    paintList();
   }
   else if('look'in t){pick=t.look;detail();reveal()}
   else if('apply'in t){
    const chosen=pick===sourceId(who,auto)?auto:pick;
    if(!set(who,chosen,slot)){label('.confirm18 [role=status]','Chưa lưu được. Kiểm tra lại điều kiện.');return}
    choose(who,slot,pick);
    label('.confirm18 [role=status]',room?'Đã gắn cho trận thử.':who===1&&slot!==1&&id(1,0)!==original&&!available(4)?
     'Muốn mời Khang, gắn lại ô U của bộ gốc.':'Đã gắn cho '+names[who]+'.');
    focus(selected());G.Q59Sound?.play('bell');
   }
  };
  dlg.oncancel=e=>{e.preventDefault();back()};
  dlg.onclose=()=>{
   if(dlg.open)return;
   focus(source);source=null;
   const fn=done;done=null;fn?.()
  }
 }
 function back(){
  if(inRoster()){roster(false);focus(q('[data-roster]'))}
  else dlg.close();
 }
 function roster(on){
  if(room)return;
  dlg.classList.toggle('picking18',on);
  for(const el of dlg.querySelectorAll('.switch18,.slots18,.index18,.details18'))el.hidden=on;
  q('#roster18').hidden=!on;q('[data-roster]').setAttribute('aria-expanded',String(on));
  label('#titleBook18',on?'Chọn người':'Kho chiêu');
  if(on){showZone(region(who));focus(q('[data-zone="'+zone+'"]'))}
  else reveal();
 }
 function showZone(n){
  const regions=G.Q75.regions;
  zone=(n+regions.length)%regions.length;
  const r=regions[zone];
  for(const b of dlg.querySelectorAll('[data-zone]'))pressed(b,+b.dataset.zone===zone);
  label('.members18 h3',r.name);
  q('.people18').innerHTML=r.heroes.map(i=>'<button data-person="'+i+'" aria-keyshortcuts="'+(i+1)%10+'" aria-pressed="'+(i===who)+'">'+
   '<i>'+G.QGlyph1392.icon(i,'j')+'</i><b>'+names[i]+'</b>'+
   (i===who?icon('check'):available(i)?icon('next'):icon('lock'))+'</button>').join('');
 }
 function step(dir){
  const ids=G.Q75.regions.flatMap(r=>r.heroes);
  choose(ids[(ids.indexOf(who)+dir+ids.length)%ids.length],slot);
 }
 function choose(i,j,start){
  if(who!==i)unlockedOnly=false;
  who=i;slot=j;
  if(!room){
   label('[data-roster] small',G.Q75.regions[region(i)].name);
   label('[data-roster] b',names[i]);
  }
  // Auto and the worn outfit designate one source. Preserve the special
  // 'auto' preference on apply, instead of offering a second identical row.
  rows=[{id:original,name:'Bộ gốc'},...G.Q82.outfits().filter(o=>o.hero===i)]
   .map(o=>({...o,usable:owned(i,o.id)})).sort((a,b)=>Number(b.usable)-Number(a.usable));
  pick=sourceId(i,rows.some(o=>o.id===start)?start:preference(i,j));
  if(!owned(i,pick)||rows.every(o=>o.usable))unlockedOnly=false;
  for(const b of dlg.querySelectorAll('[data-slot]')){
   const n=+b.dataset.slot;
   pressed(b,field(j)===n);
   const locked=!available(i)||n===2&&!second(i);
   const status=locked?'Chưa mở':name(i,[undefined,0,1][n]);
   b.querySelector('small').textContent=status;
   b.setAttribute('aria-label',b.querySelector('b').textContent+' · '+status);
   b.title=status;
   if(n)G.QGlyph1392?.book(b,i,n-1,locked,!room&&G.Q82.equipped(i,n-1));
  }
  paintList()
 }
 function paintList(){
  const filtered=rows.filter(o=>!unlockedOnly||o.usable),k=sourceId(who,auto);
  const active=slot!==undefined&&!room&&G.Q82.equipped(who,slot)?null:sourceId(who,preference(who,slot));
  const filter=q('[data-filter]');
  filter.hidden=rows.every(o=>o.usable);pressed(filter,unlockedOnly);
  label('.count18',(slot===undefined?'Bộ chiêu':'Chiêu '+(slot?'I':'U'))+' · '+filtered.length);
  q('.choices18').innerHTML=filtered.map(o=>{
   const all=slot===undefined,using=o.id===active&&available(who)&&(slot!==1||second(who));
   const title=all?o.name:moveName(who,o.id,slot);
   const sub=all?moveName(who,o.id,0)+' · '+moveName(who,o.id,1):o.name;
   const tag=using?'Đang dùng':!o.usable?'Khóa':o.id===k&&k!==original?(room?'Đang mượn':'Đang mặc'):'';
   return '<button data-look="'+o.id+'" aria-keyshortcuts="Enter" class="'+(using?'using18':!o.usable?'locked18':'')+'">'+
    '<span><b>'+title+'</b><small>'+sub+'</small></span>'+
    '<em>'+(using?icon('check'):!o.usable?icon('lock'):'')+tag+'</em></button>';
  }).join('');
  detail();reveal()
 }
 function reveal(){
  const el=selected(),list=q('.choices18');if(!el||!list.clientHeight)return;
  const y=el.offsetTop,edge=y+el.offsetHeight;
  if(y<list.scrollTop)list.scrollTop=y;
  else if(edge>list.scrollTop+list.clientHeight)list.scrollTop=edge-list.clientHeight;
 }
 function detail(){
  const i=who,j=slot,k=pick,garment=G.Q82.outfit(k),spec=style(k);
  for(const b of dlg.querySelectorAll('[data-look]'))pressed(b,b.dataset.look===k);
  const all=j===undefined,locked=!available(i),closed=j===1&&!second(i);
  const sample=!room&&[0,1].some(n=>(all||j===n)&&G.Q82.equipped(i,n));
  const applied=!sample&&(all?[undefined,0,1]:[j]).every(n=>sourceId(i,preference(i,n))===k);
  const origin=garment?.name||'Bộ gốc';
  label('.names18 h3',all?origin:moveName(i,k,j));
  label('.origin18',all?'U · '+moveName(i,k,0)+'   /   I · '+moveName(i,k,1):origin);
  label('.facts18 p',spec?.[all?'passive':j?'ult':'skill']||(all?(i>=6?G.Q27Team.notes(i):'Giữ lối đánh ban đầu của '+names[i]+'.'):G.Q999.desc[i][j].text));
  // Render only the skill emblem. Never query a generic canvas: equipped
  // skills already own small independent canvases inside the U and I tabs.
  const stamp=q('.stamp18');stamp.replaceChildren();
  if(all||k===original)stamp.innerHTML=G.QGlyph1392.icon(i,all?'j':j?'i':'u');
  else G.Q59Verbs.icon({b:stamp,art:stamp},'@'+i+'|'+k+'|'+j);
  const needsSummon=i===1&&j!==1&&k!==original&&!available(4);
  const message=locked?G.Q75.condition(i):closed?'Mở ô I trong Nâng chiêu.':
   !owned(i,k)?garment?.steps||garment?.goal||'Cần mở trang phục.':
   sample?'Thay chiêu tiêu bản. Mẫu vẫn được giữ.':
   room?'Chỉ trong trận thử.':
   needsSummon?'Muốn mời Khang, gắn lại ô U của bộ gốc.':
   all&&!second(i)?'Ô I vẫn khóa.':
   all?'Đổi cả bộ, giữ trang phục.':'Chỉ đổi ô '+(j?'I.':'U.');
  label('.confirm18 [role=status]',message);
  const apply=q('[data-apply]');
  apply.disabled=locked||closed||!owned(i,k)||!canEdit(i)||applied;
  apply.textContent=locked?'Chưa có người':closed?'Ô I khóa':!owned(i,k)?'Chưa mở':applied?'Đang dùng':sample?'Gỡ mẫu và gắn':all?'Gắn cả bộ':j?'Gắn ô I':'Gắn ô U';
  q('.facts18').scrollTop=0;
 }
 function open(i=0,j,start,back){
  if(dlg?.open||!hero(i)||!valid(j)||!canEdit(i))return false;
  if(!dlg)build();
  source=D.activeElement;done=back;unlockedOnly=false;
  if(!room)roster(false);
  dlg.showModal();choose(i,j,start);focus(selected());
  return true
 }
 G.addEventListener('keydown',e=>{
  if(!dlg?.open)return;
  e.stopImmediatePropagation();
  if(e.key==='Tab'||e.ctrlKey||e.metaKey||e.altKey||e.key==='Enter'||e.key===' ')return;
  e.preventDefault();
  if(e.key==='Escape'){if(!e.repeat)back();return}
  if(!room&&/^[0-9]$/.test(e.key)){
   if(inRoster())roster(false);
   choose((+e.key+9)%10,slot);focus(q('[data-roster]'));return
  }
  const dir=e.key==='PageUp'||e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1;
  if(inRoster()){
   if(['PageUp','PageDown','ArrowLeft','ArrowRight'].includes(e.key)){
    showZone(zone+dir);focus(q('[data-zone="'+zone+'"]'))
   }else if(['ArrowUp','ArrowDown'].includes(e.key)){
    const list=[...dlg.querySelectorAll('[data-person]')],n=list.indexOf(D.activeElement);
    focus(list[n<0?(dir<0?list.length-1:0):(n+dir+list.length)%list.length]);
   }
   return
  }
  if(!room&&['PageUp','PageDown'].includes(e.key)){step(dir);focus(q('[data-roster]'));return}
  if(/^[uij]$/i.test(e.key)||e.key==='ArrowLeft'||e.key==='ArrowRight'){
   const n=e.key.startsWith('Arrow')?(field(slot)+dir+3)%3:'jui'.indexOf(e.key.toLowerCase());
   choose(who,[undefined,0,1][n],pick);focus(q('[data-slot="'+n+'"]'));return
  }
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
   const list=[...dlg.querySelectorAll('[data-look]')];
   const next=list[(list.indexOf(selected())+list.length+dir)%list.length];
   next.click();focus(next);
  }
 },true);
 G.Q18Book=Object.freeze({open,id,set,name,dress})
})();
