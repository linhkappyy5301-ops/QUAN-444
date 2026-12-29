// Khu phố • six lots on the quay. LD owns both purchases and the wallet,
// so a stale tab, failed save or imported account cannot split a payment.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.QPho143||!G.Q72Life)return;
 const shops=[
  {id:'food',name:'Quán cơm',art:'com-tam',stat:'hp',cost:120,up:1600,job:'Giao cơm',discount:120},
  {id:'bread',name:'Xe bánh mì',art:'banh-mi',stat:'hp',cost:700,up:4200},
  {id:'photo',name:'Tiệm ảnh',art:'bai-xe',stat:'atk',cost:180,up:2200,job:'Săn ảnh',discount:60},
  {id:'shop',name:'Sửa xe',art:'sua-xe',stat:'atk',cost:900,up:6400}
 ];
 const statName={hp:'Máu',atk:'Sát thương'};
 const cellNames=['A1','A2','A3','B1','B2','B3'];
 const money=n=>G.QTien999?.balance(n)??(n+' xu');
 const fmt=n=>'+'+Math.round(n*100)+'%';
 const valid=n=>Number.isInteger(n)&&n>=0&&n<6;
 function read(){
  const lots=Array(6).fill(null),used=new Set();
  if(LD.pho143?.v===1&&Array.isArray(LD.pho143.lots)){
   for(let i=0;i<6;i++){
    const b=LD.pho143.lots[i];
    if(b&&shops.some(s=>s.id===b.id)&&[1,2].includes(b.lv)&&!used.has(b.id)){
     lots[i]={id:b.id,lv:b.lv};used.add(b.id);
    }
   }
  }
  return lots;
 }
 const slot=(lots,i)=>lots.findIndex(b=>b?.id===shops[i].id);
 const row=i=>Math.floor(i/3);
 function pair(lots,i){
  const a=slot(lots,i),b=slot(lots,i^1);
  return a>=0&&b>=0&&(Math.abs(a-b)===3||row(a)===row(b)&&Math.abs(a-b)===1);
 }
 function buffs(lots){
  const score={hp:0,atk:0};
  for(let i=0;i<shops.length;i++){
   const lv=lots[slot(lots,i)]?.lv||0;
   score[shops[i].stat]+=lv+(i%2===0&&pair(lots,i)?1:0);
  }
  return {hp:Math.min(5,score.hp)/100,atk:Math.min(5,score.atk)/100};
 }
 const bonus=()=>buffs(read());
 function hint(){
  const b=bonus();
  return [b.hp&&'Máu '+fmt(b.hp),b.atk&&'Công '+fmt(b.atk)].filter(Boolean).join(' · ')||'Xây quán · +1% máu';
 }
 const eligible=s=>s.id==='food'?G.Q72Life.deliveries()>0:G.Q72Life.read().work86[0]>0;
 function jobTip(kind){
  const i=shops.findIndex(s=>s.job&&s.id===kind);
  if(i<0||slot(read(),i)>=0||eligible(shops[i]))return '';
  return shops[i].name+(kind==='food'?' miễn phí':' −'+money(shops[i].discount));
 }
 const asset='assets/saigon444/props/';
 const svg=(d,v='0 0 24 24')=>'<svg aria-hidden="true" viewBox="'+v+'" fill="currentColor"><path d="'+d+'"/></svg>';
 const icons={
  hp:svg('M12 22 2 12C-4 4 6-1 12 6 18-1 28 4 22 12Z'),
  atk:svg('M2 19 6 15 3 12 5 10 8 12 17 2 23 1 22 7 12 16 14 19 12 21 9 18 5 22Z'),
  coin:svg('M1 8 12 2 23 7 12 12ZM1 10 12 14 23 9 23 13 12 18 1 14ZM1 16 12 20 23 15 23 18 12 23 1 19Z'),
  back:svg('M10 2 12 5 6 10 23 9 23 14 6 14 12 19 10 22 0 12Z'),
  move:svg('M12 0 18 6H14V10H18V6L24 12 18 18V14H14V18H18L12 24 6 18H10V14H6V18L0 12 6 6V10H10V6H6Z'),
  plus:svg('M10 1 14 1 14 10 23 10 23 14 14 14 14 23 10 23 10 14 1 14 1 10 10 10Z')
 };
 // Keep the existing storefront art, fitting the darkroom's sign on its lintel.
 const darkroom='<svg viewBox="0 0 280 352" preserveAspectRatio="xMidYMax meet" aria-hidden="true" class="sign143"><g transform="rotate(-4 141 226)">'+
  '<path fill="#160f09" stroke="#bf7439" stroke-width="4" d="M38 180H234L246 253H33Z"/>'+
  '<path fill="#ecab56" d="M97 204H116L122 193H151L157 204H186V241H97Z"/>'+
  '<circle cx="141" cy="222" r="23" fill="#1a1612"/><circle cx="141" cy="222" r="15" fill="#9eba79"/>'+
  '<path d="M137 211 146 220 154 211 151 225 141 234 129 223Z" fill="#30523a"/>'+
  '<path d="M47 195H81M198 195H227M45 238H82M199 238H230" stroke="#8b3f29" stroke-width="6"/></g></svg>';
 function art(i){
  const s=shops[i];
  return '<span class="house143 '+s.id+'143" aria-hidden="true"><img alt="" draggable="false" src="'+asset+s.art+'.webp">'+(i===2?darkroom:'')+'</span>';
 }
 let shell,tiles,choices,which,where,move,receipt,committedAt=-Infinity;
 const q=selector=>shell.querySelector(selector);
 function prepare(){
  shell=D.createElement('dialog');
  shell.id='pho143';shell.setAttribute('aria-labelledby','phoName143');
  shell.innerHTML=`
   <header>
    <button type="button" id="phoBack143" aria-keyshortcuts="Escape">${icons.back} Về đảo</button>
    <h2 id="phoName143">Khu phố</h2>
    <div class="cash143">${icons.coin}<b></b></div>
   </header>
   <div class="dock143">
    <div class="left143">
     <section class="alley143" aria-label="Chọn ô đất">
      <div class="quay143" aria-hidden="true"></div>
      <div class="road143" aria-hidden="true"><img draggable="false" src="${asset}xe-may.webp" alt=""></div>
      <div class="lots143">${cellNames.map((_,i)=>'<button type="button" data-lot="'+i+'"></button>').join('')}</div>

     </section>
     <div class="stats143" aria-label="Thưởng cho đội khi săn quái"></div>
    </div>
    <section class="order143">
     <nav aria-label="Công trình">${shops.map((s,i)=>'<button type="button" data-shop="'+i+'">'+art(i)+'<b>'+s.name+'</b><small></small></button>').join('')}</nav>
     <div class="ticket143">
      <div class="name143"><h3></h3><span></span></div>
      <p class="help143" role="status"></p>
      <div class="actions143">
       <button type="button" id="phoMove143"></button>
       <button type="button" id="phoBuild143"></button>
      </div>
     </div>
    </section>
   </div>`;
  D.body.append(shell);
  tiles=[...shell.querySelectorAll('button[data-lot]')];
  choices=[...shell.querySelectorAll('button[data-shop]')];
  tiles.forEach((b,i)=>b.onclick=()=>chooseLot(i));
  choices.forEach((b,i)=>b.onclick=()=>chooseShop(i));
  q('#phoBack143').onclick=()=>shell.close();
  q('#phoMove143').onclick=()=>{
   const pos=slot(read(),which);
   if(pos<0)return;
   move=!move;where=pos;
   render();tiles[where].focus({preventScroll:true});
  };
  q('#phoBuild143').onclick=build;
  shell.addEventListener('close',()=>{
   if(shell.open)return;
   if(mode==='menu'&&!D.querySelector('dialog[open]'))G.Q72Life.open(true);
   const label=D.querySelector('#life72 [data-life=build143] small');
   if(label)label.textContent=hint();
  });
 }
 function chooseShop(i){
  const lots=read(),own=slot(lots,i);
  which=i;move=false;
  if(own>=0)where=own;
  else if(!valid(where)||lots[where])where=[1,0,2,4,3,5].find(j=>!lots[j]);
  render();
 }
 function chooseLot(i){
  const lots=read();
  where=i;
  if(!move){
   if(lots[i])which=shops.findIndex(s=>s.id===lots[i].id);
   else if(slot(lots,which)>=0){
    const preferred=which^1;
    const next=slot(lots,preferred)<0?preferred:shops.findIndex((_,j)=>slot(lots,j)<0);
    if(next<0){where=slot(lots,which);render('Chọn Dời để đổi chỗ.');return}
    which=next;
   }
  }
  render();
 }
 // Showing the before/after result and committing it use the same proposal.
 // Moving onto an occupied plot swaps both buildings in one free transaction.
 function plan(){
  const lots=read(),next=lots.slice(),s=shops[which],from=slot(lots,which);
  const level=lots[from]?.lv||0,own=level>0;
  const discounted=!own&&s.discount&&eligible(s);
  const price=move?0:own?s.up:s.cost-(discounted?s.discount:0);
  const ready=move?own&&where!==from:own?from===where&&level<2:!lots[where];
  if(ready){
   if(move)[next[from],next[where]]=[next[where],next[from]];
   else next[where]={id:s.id,lv:level+1};
  }
  return {s,lots,next,from,level,own,discounted,price,ready,after:buffs(next),before:buffs(lots)};
 }
 function updateTile(b,i,p){
  const {lots,next}=p,shop=next[i],idx=shops.findIndex(s=>s.id===shop?.id);
  const ghost=shop&&shop.id!==lots[i]?.id,selected=i===where;
  b.className=[shop?'built143':'vacant143',ghost?'ghost143':'',shop&&pair(next,idx)?'pair143':''].join(' ');
  b.setAttribute('aria-pressed',String(selected));
  b.setAttribute('aria-label',cellNames[i]+' · '+(lots[i]?shops.find(s=>s.id===lots[i].id).name+' · Cấp '+lots[i].lv:'Ô trống')+(ghost?' · Xem trước '+shops[idx].name:''));
  const state=idx+'/'+lots[i]?.lv+'/'+!!ghost;
  if(b.dataset.render===state)return;
  b.dataset.render=state;
  b.innerHTML=shop?art(idx)+'<span class="badge143">'+(ghost?'Xem trước':icons[shops[idx].stat]+' '+lots[i].lv)+'</span>':'<i>'+icons.plus+'</i>';
 }
 function render(msg=''){
  const p=plan(),{s,lots,next,own,level,before,after,discounted,ready,price}=p;
  const cost=price?money(price):'Miễn phí';
  const missing=price-LD.coins;
  const title=!move?own?'Nâng cấp':'Xây':lots[where]&&where!==p.from?'Đổi chỗ':'Dời tới đây';
  const action=q('#phoBuild143'),shift=q('#phoMove143');
  q('.cash143 b').textContent=money(LD.coins);
  q('.stats143').innerHTML=['hp','atk'].map(k=>'<span>'+icons[k]+statName[k]+' <b>'+fmt(before[k])+'</b>'+(before[k]!==after[k]?'<strong class="'+(before[k]>after[k]?'loss143':'')+'">→ '+fmt(after[k])+'</strong>':'')+'</span>').join('');
  tiles.forEach((b,i)=>updateTile(b,i,p));
  choices.forEach((b,i)=>{
   const lv=lots[slot(lots,i)]?.lv||0;
   b.setAttribute('aria-pressed',String(i===which));
   b.querySelector('small').innerHTML=icons[shops[i].stat]+(lv?'Cấp '+lv:'+1% '+(shops[i].stat==='hp'?'máu':'công'));
  });
  q('.name143 h3').textContent=s.name;
  q('.name143 span').textContent=move?'Dời chỗ':own?'Cấp '+level:discounted?'Đã giảm '+money(s.discount):'Ô '+cellNames[where];
  const paired=pair(next,which),mate=shops[which^1].name;
  const deal=s.id==='food'?'Giao cơm để xây miễn phí':'Săn ảnh giảm '+money(s.discount||0);
  const prompt=move&&where===p.from?'Chọn ô muốn dời tới':!own&&s.job&&!discounted?deal:
    paired?'Cạnh '+mate+' · +1% '+statName[s.stat].toLowerCase():
    slot(lots,which^1)>=0||own?'Đặt cạnh '+mate+' · +1% '+statName[s.stat].toLowerCase():'Chọn ô trên phố để xây';
  q('.help143').textContent=msg||prompt;
  shift.hidden=!own;shift.innerHTML=move?'Hủy':icons.move+' Dời';
  action.hidden=!move&&level===2;
  action.disabled=!ready||missing>0;
  action.innerHTML='<span>'+title+'</span><b>'+(!ready?'':cost)+'</b>';
  if(missing>0&&ready&&!msg)q('.help143').textContent='Thiếu '+money(missing)+' · '+(!own&&s.job&&!discounted?deal:'Nhận kèo kiếm tiền');
  if(!own&&!msg&&missing<=0&&!discounted&&!pair(next,which)&&!lots.some(Boolean)){
   q('.help143').textContent='Chọn ô'+(s.id==='food'?' · Giao cơm để xây miễn phí':s.job?' · '+deal:'');
  }
  receipt=JSON.stringify([which,where,move,lots,price,LD.coins]);
 }
 function build(){
  const now=performance.now();
  if(!shell.open||now-committedAt<550||mode!=='menu'||G.Q59Tap?.active)return;
  const p=plan();
  if(!p.ready||p.price>LD.coins||!Number.isSafeInteger(LD.coins))return;
  if(receipt!==JSON.stringify([which,where,move,p.lots,p.price,LD.coins])){render('Giá đã đổi. Xem lại trước khi xây.');return}
  const old=LD.pho143,wallet=LD.coins;
  LD.pho143={v:1,lots:p.next};LD.coins-=p.price;
  let saved=false;
  try{saved=ldSave()===true}catch{}
  if(!saved){
   if(old===undefined)delete LD.pho143;else LD.pho143=old;
   LD.coins=wallet;render('Chưa lưu được. Tải lại trước khi xây.');return;
  }
  committedAt=now;
  const message=move?'Đã dời · không mất phí':(p.own?'Đã nâng':'Đã xây')+' · '+statName[p.s.stat]+' '+fmt(p.after[p.s.stat]);
  move=false;render(message);tiles[where].focus({preventScroll:true});
  tiles[where].classList.add('done143');
  try{G.Q59Sound?.play('bell')}catch{}
 }
 function open(prefer){
  if(mode!=='menu'||G.Q59Tap?.active||G.Q444StreetHub?.active||G.Q72Life.read().run)return false;
  if(!shell)prepare();
  if(shell.open)return true;
  const i=shops.findIndex(s=>s.id===prefer),lots=read();
  const unbuilt=[0,2,1,3].find(j=>slot(lots,j)<0);
  where=1;chooseShop(i>=0?i:unbuilt??0);
  shell.classList.toggle('still143',!!G.Q4J?.state?.reduce);
  shell.showModal();tiles[where].focus({preventScroll:true});
  return true;
 }
 function key(e){
  if(!shell?.open||!shell.contains(D.activeElement))return false;
  e.stopImmediatePropagation();
  if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return true;
  e.preventDefault();
  const k=e.key,t=D.activeElement;
  if(k==='Escape'&&!e.repeat){if(move)q('#phoMove143').click();else shell.close()}
  else if((k==='Enter'||k===' ')&&!e.repeat&&t.matches('button'))t.click();
  else if(/^Arrow(Left|Right|Up|Down)$/.test(k)){
   const h=k==='ArrowLeft'||k==='ArrowRight',dir=k==='ArrowUp'||k==='ArrowLeft'?-1:1;
   const groups=[[q('#phoBack143')],tiles.slice(0,3),tiles.slice(3),choices.slice(0,2),choices.slice(2),
    [q('#phoMove143'),q('#phoBuild143')].filter(b=>!b.hidden&&!b.disabled)].filter(a=>a.length);
   const r=groups.findIndex(a=>a.includes(t)),line=groups[r];
   if(!line){tiles[where].focus();return true}
   const col=line.indexOf(t),next=h?line:groups[(r+dir+groups.length)%groups.length];
   next[h?(col+dir+line.length)%line.length:Math.min(col,next.length-1)].focus();
  }
  return true;
 }
 G.QPho143=Object.freeze({open,key,bonus,hint,jobTip});
})();
