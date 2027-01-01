// Shared keyboard navigation. No game loop polling. All activations use the original buttons.
(()=>{
 'use strict';
 if(typeof MutationObserver==='undefined'||!document.body||!document.querySelectorAll)return;
 const G=globalThis,doc=document,by=id=>doc.getElementById(id);
 const help=doc.createElement('dialog');help.id='guide59';help.setAttribute('aria-label','Điều khiển');
 const columns=[
  ['Điều hướng',['↑ ↓ ← →','Chọn mục'],['Enter','Xác nhận'],['Esc','Trở lại / Tạm dừng'],['Tab','Mục tiếp theo'],['?','Bảng phím'],['P','Tập chiêu khi chọn người']],
  ['Trên phố',['W A S D','Di chuyển'],['Shift','Giữ để chạy nhanh'],['Space','Nhảy'],['K','Lướt'],['G','Đổi kiểu đi'],['M','Bật / tắt âm thanh']],
  ['Giao chiến',['J','Giữ để đánh'],['U / R','Chiêu 1'],['I / V','Chiêu 2 sau khi mở'],['Q','Bấm khi nút hóa thân sáng'],['1 · 2','Gọi đồng đội'],['H','Túi trang bị'],['B','Hồ sơ dị thể']],
  ['Nhiệm vụ',['Enter · E','Tương tác / Vào cổng'],['Z · C','Qua ải · chọn tiếp tế'],['N · C','Xong kèo · Kèo tiếp / Đổi kèo'],['T','Bảng mục tiêu'],['↑ ↓ · Enter','Ghim mục tiêu trong bảng'],['N','Tự đi tới mục tiêu'],['X','Mở xác nhận rút lui']]
 ];
 const phone=[
  ['Dạo phố',['Kéo bên trái','Đi bộ'],['Kéo sát mép','Chạy'],['Chạm mặt đất','Tới điểm'],['Địa điểm','Tìm cửa hàng'],['Nhiệm vụ','Chọn nơi nhận việc']],
  ['Di chuyển',['↑','Nhảy'],['»','Lướt né'],['☰','Tạm dừng'],['Chạm mục tiêu','Mở bản đồ'],['Tự đi','Đi theo dấu']],
  ['Giao chiến',['Giữ Đánh','Nối đòn'],['Biểu tượng chiêu','Mở ô 2 ở Nhiệm vụ → Chiêu'],['Chân dung','Gọi hỗ trợ'],['Hóa thân','Chạm khi nút sáng'],['Lướt','Hủy cú đánh đang lấy đà']],
  ['Nhiệm vụ',['Đến gần','Tự nhặt lọ và vật chứng'],['Đánh trúng','Tự ghi hồ sơ quái'],['Chạm điểm ghim','Đổi mục tiêu'],['Qua ải','Chọn tiếp tế'],['Cổng mở','Đi vào để nhận thưởng']]
 ];
 let tab=0;
 help.innerHTML='<div class="h60cover"><img alt="" src="v10-private/team15/duy.png"><h2>Điều khiển</h2></div><nav aria-label="Nhóm điều khiển"></nav><section></section><button type="button" class="close60">Xong</button>';
 doc.body.appendChild(help);help.querySelector('.close60').onclick=()=>help.close();
 function page(n){
  tab=n;
  const touch=U4.touch,items=touch?phone:columns;
  help.querySelector('img').src=['v10-private/team15/duy.png','v10-private/team15/duy.png','v10-private/team15/quai.png','v10-private/team15/linh.png'][n];
  help.querySelector('h2').textContent=items[n][0];
  const nav=help.querySelector('nav');
  if(!nav.children.length){
   for(let j=0;j<4;j++){
    const b=doc.createElement('button');b.type='button';b.onclick=()=>page(j);nav.appendChild(b);
   }
  }
  Array.from(nav.children).forEach((b,j)=>{
   b.textContent=(touch?['Phố','Đi','Đánh','Việc']:['Menu','Đi','Đánh','Việc'])[j];
   b.setAttribute('aria-pressed',String(j===n));b.setAttribute('aria-label',items[j][0]);
  });
  const form=n===2&&duyForm994(mode==='play'||mode==='pause'?active:chosen);
  help.querySelector('section').innerHTML=items[n].slice(1).map(([key,label])=>{
   if(form&&key==='Q')label=form.name+' khi nút sáng';
   if(form&&key==='Hóa thân')key=form.name;
   return '<p><kbd>'+key+'</kbd><span>'+label+'</span></p>';
  }).join('')+
   (n===2?'<small>Tránh đánh trúng dân. Khi có người bị cắn, đánh xác sống để cứu họ.</small>':n===3?'<small>Săn sao băng trong 30 giây để nhận thêm xu. Hết giờ vẫn có thể về cổng.</small>':'');
 }
 function open(){
  if(help.open){help.close();return}
  const ingame=mode==='play'||mode==='pause';
  if(mode==='play')pause();
  page(ingame?2:0);clearKeys();help.showModal();
 }
 how=open;
 const exact={
  next30:'n',swap30:'c',perk77_0:'7',perk77_1:'8',perk77_2:'9',
  start:'1',life72Open:'2',tbcTitle444:'2',gardenTitle444:'3',prefs57:'4',skip27:'b',
  pick0:'1',pick1:'2',pick2:'3',pick3:'4',pick4:'5',pick5:'6',pick6:'7',pick7:'8',form72:'q',tap59start:'p',enterHero:'Enter',backSelect:'Escape',
  harder68:'k',story111:'t',ldOffer0:'1',ldOffer1:'2',ldOffer2:'3',demOrder:'n',ldRandom:'r',ldReroll:'l',ldHQ:'h',ldSwap:'Escape',
  hqMissions:'1',hqBag:'2',hqUpgrade:'3',train78btn:'6',hqCards:'4',hqFriends:'5',hqSkin:'s',hqHome:'Escape',
  'talk57-0':'d','talk57-1':'k','talk57-2':'l',a5tapes:'b',
  skinExit444:'Escape',skinApply444:'e',ldAI:'?',pauseAI:'?',pauseGrid:'g',a5retry:'r'
 };
 const show=b=>!b.disabled&&b.getAttribute('aria-disabled')!=='true'&&b.getClientRects().length>0&&getComputedStyle(b).visibility!=='hidden'&&!b.closest('[inert],[hidden],.hidden');
 const uiSel='button,summary,a[href],select,input:not([type=hidden]),[role=button],[tabindex="0"]';
 function current(){
  if(mode==='entry69'||mode==='case77'||mode==='route786'||by('tour788'))return null;
  // Opening the wardrobe from a draft creates a second modal. Route keys
  // to the foreground layer even though the team is first in DOM order.
  if(!help.open&&by('doi75')?.open&&by('skin444')?.open)
   return doc.activeElement?.closest('dialog[open]:not(#doi75)')||by('skin444');
  const native=help.open?help:by('mission991')?.open?by('mission991'):doc.querySelector('dialog[open]');
  if(native)return native;
  if(mode==='perk')return by('a5perk');
  if(mode==='tape')return doc.querySelector('.a5choices.on');
  if(mode==='play')return U4.expanded?by('u4list'):null;
  return mode==='menu'&&!by('titleScreen').classList.contains('hidden')?by('titleScreen'):by('dialog');
 }
 function read(root){
  const controls=[...root.querySelectorAll(uiSel)].filter(show);
  const map=new Map(),get=id=>controls.find(b=>b.id===id);
  const put=(key,b)=>{if(key&&b&&!map.has(key))map.set(key,b)};
  for(const b of controls)put(b.classList.contains('full791')?'f':b.id==='prefs57'&&!by('gardenTitle444')?'3':exact[b.id],b);
  // Each portrait keeps its number as the player changes regions.
  if(root.id==='doi75'){
   for(const b of controls){
    if(b.dataset.hero!=null)put('1234567890'[b.dataset.hero],b);
    if(b.dataset.seat!=null)put('qwe'[b.dataset.seat],b);
   }
   put('p',controls.find(b=>b.classList.contains('try27')));
   put('[',get('doi75Prev'));put(']',get('doi75Next'));
   put('d',get('doi75Dress'));put('t',get('doi75Aid'));put('s',get('doi75Confirm'));
  }
  let back=map.get('Escape');
  if(mode==='encounter5'&&root.querySelector('.benefit61')){
   put('z',get('db0'));put('c',get('db1'));
  }
  const db=controls.filter(b=>/^db\d+$/.test(b.id));
  if(!back){
   if(mode==='pause'&&!root.open)back=get('db0');
   else if(mode==='end')back=get('db0');
   else if(root.open)back=controls.find(b=>/^(XONG|ĐÓNG|TRỞ LẠI)/i.test(b.textContent.trim()));
   else back=db.slice().reverse().find(b=>/^(QUAY|TRỞ|VỀ|ĐỂ SAU|ĐI TIẾP|ĐÓNG|TIẾP TỤC|THÔI|HỦY|DỪNG ĐẤU|RỜI KHỎI|KHÔNG MUA)/i.test(b.textContent.trim()));
   put('Escape',back);
  }
  const def=get('next30')||get('enterHero')||get('start')||get('ldOffer0')||get('demOrder')||get('hqMissions')||get('q4a0')||get('db0')||controls[0];
  const used=new Set(map.values());
  let pool=root.id==='doi75'?'abcdefghijklmnopqrstuvwxyz':mode==='play'?'34567890':'1234567890abcdefghijklmnopqrstuvwxyz';
  if(root.querySelector('#train78'))pool=pool.replace(/[36]/g,'');
  for(const b of controls){
   // The manual owns its lesson keys. A positional shortcut here made E
   // activate the exercise regardless of the button printed on screen.
   if(used.has(b)||b.id.startsWith('area72-')||b.closest('.hoc1436'))continue;
   const key=[...pool].find(k=>!map.has(k));
   if(!key)break;
   put(key,b);
  }
  return {controls,map,def,back};
 }
 function clean(){
  for(const b of doc.querySelectorAll('.keyHint59'))b.remove();
 }
 const display=k=>k==='Escape'?'Esc':k==='Enter'?'↵':k.toUpperCase();
 let last=null,job=0;
 const lab15=['radar15','book15','film15','tapes15','radio15','echo15'];
 function mark(){
  job=0;
  const root=current();
  if(!root||root===help||by('gift11')?.open||by('book18')?.open||root.id==='tree992'||root.id==='forge16'||root.id==='show16'||root.id==='zoom16'||lab15.includes(root.id)||!doc.body.classList.contains('keyboard59')){
   clean();last=null;return;
  }
  const {map}=read(root);
  if(last!==root){clean();last=root}
  const members=new Set(map.values());
  for(const h of root.querySelectorAll('.keyHint59'))if(!members.has(h.parentElement))h.remove();
  for(const [k,b] of map){
   b.setAttribute('aria-keyshortcuts',k);
   if(b.matches('.a5opt,.a5card,select,input,a'))continue;
   const label=display(k);
   let h=b.querySelector(':scope > .keyHint59');
   if(!h){
    h=doc.createElement('kbd');h.className='keyHint59';h.setAttribute('aria-hidden','true');
    if(getComputedStyle(b).position==='static')b.classList.add('keyAnchor59');
    b.append(h);
   }
   if(h.dataset.k!==label)h.dataset.k=label;
  }
 }
 function schedule(){if(!job)job=requestAnimationFrame(mark)}
 function intent(){doc.body.classList.add('keyboard59');schedule()}
 function focus(b){
  if(!b)return;
  b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',inline:'nearest'});
 }
 function use(b){
  if(!b||!show(b))return;
  if(b.tagName==='SELECT'){focus(b);return}
  focus(b);if(!G.Q16Zoom?.select(b))b.click();schedule();
 }
 function walk(root,row,key,shift){
  const {controls,def}=row;
  if(!controls.length)return;
  const active=doc.activeElement;
  const step=key==='ArrowUp'||key==='ArrowLeft'||key==='Tab'&&shift?-1:1;
  let list=controls,from=active;
  if(root.id==='doi75'&&(key==='ArrowUp'||key==='ArrowDown')){
   const cards=controls.filter(b=>b.dataset.hero!=null);
   const rows=[controls.filter(b=>b.matches('.try27,#doi75Brief,#doi75Aid')),controls.filter(b=>b.dataset.seat!=null),
    controls.filter(b=>b.closest('.area75')),cards,controls.filter(b=>b.closest('footer'))].filter(line=>line.length);
   const i=rows.findIndex(line=>line.includes(active));
   if(i>=0){
    const next=rows[(i+step+rows.length)%rows.length];
    focus(next[Math.floor((rows[i].indexOf(active)+.5)*next.length/rows[i].length)]);return;
   }
  }
  if(root.id==='titleScreen'&&key!=='Tab'&&!active.matches('#full57')){
   list=controls.filter(b=>b.closest('#nav57'));from=list.includes(active)?active:root.querySelector('.hot57');
  }else if(root.classList.contains('selection')&&key!=='Tab'){
   const hs=controls.filter(b=>b.classList.contains('heroCard'));
   if(hs.length&&(!controls.includes(active)||hs.includes(active))){
    const next=hs[(Math.max(0,hs.findIndex(b=>b.classList.contains('chosen')))+step+hs.length)%hs.length];use(next);return;
   }
  }
  const index=list.indexOf(from);
  focus(index<0?(list.includes(def)?def:list[0]):list[(index+step+list.length)%list.length]);
 }
 function enter(row){
  const b=doc.activeElement;
  if(row.controls.includes(b)){
   if(b.matches('.heroCard.chosen'))return use(by('enterHero'));
   return use(b);
  }
  use(row.def);
 }
 function route(){
  const n=u4NavTarget();
  if(n?.t&&u4Go(n.t)){u4Expand(false);toast('TỰ ĐI TỚI · '+n.label.toUpperCase())}
  else toast('CHƯA CÓ ĐƯỜNG TỚI MỤC TIÊU');
 }
 const swallow=e=>{e.preventDefault();e.stopImmediatePropagation()};
 function inGame(k,e){
  if(G.Q76Beat?.training&&['j','r','i','u','q','l',' ','e','t','h','n','1','2','3','4','5','6','7','8','9','0'].includes(k)){swallow(e);return true}
  const p=G.Q59Tap?.active;
  if(U4.expanded&&(k==='Escape'||k==='t')){swallow(e);if(!e.repeat)u4Expand(false);return true}
  if(U4.expanded&&(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab','Enter'].includes(k)||/^[3-9]$/.test(k)))return false;
  if(k==='Escape'||k==='x'||k==='h'||k==='n'||k==='Enter'||k==='e'||k==='t'||p&&/^[03-9]$/.test(k)){
   swallow(e);if(e.repeat)return true;
   if(k==='Escape')pause();
   else if(k==='x')p?G.Q59Tap.exit():u4AskRetreat();
   else if(k==='t'&&!p)u4Expand(true);
   else if(k==='h'&&!p)u4UseKit();
   else if(k==='n'&&!p)route();
   else if(!p&&(k==='e'||k==='Enter'))u4Act();
   else if(p&&/^[03-9]$/.test(k))G.Q59Tap.swap(k==='0'?7:Number(k)-3);
   schedule();return true;
  }
  if(k==='k'&&!e.repeat)u4Cancel();
  return true;
 }

 window.addEventListener('keydown',e=>{
  // The garden and photo room listen on this same window in capture phase.
  // Let their listeners and native dialog defaults run, shielding shortcuts on
  // the document and window bubble phase. Leave keyup free to release held keys.
  const garden=by('ben444');
  if(by('photoReview444')?.open||(garden?.open&&garden.querySelector('.beds444'))){
   if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault();
   e.stopPropagation();return;
  }
  if(by('shipperReview444')?.open||by('pumpReview444')?.open)return;

  // A visible, focused team sheet owns navigation immediately. Background
  // story/training/coach transitions cannot steal keys from the top sheet.
  if(by('pho143')?.open&&G.QPho143?.key(e))return;
  const teamSheet=by('doi75');
  if(teamSheet?.open&&teamSheet.contains(doc.activeElement)&&!e.isComposing&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   const k=e.key.length===1?e.key.toLowerCase():e.key,row=read(teamSheet);
   const select=doc.activeElement?.id==='doi75Region';
   if(select&&['Enter',' ','ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(k)){e.stopImmediatePropagation();return}
   if(k==='Escape'){intent();swallow(e);if(!e.repeat)teamSheet.close();return}
   if(k==='Enter'||k===' '){intent();swallow(e);if(!e.repeat)enter(row);return}
   if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(k)){
    intent();swallow(e);walk(teamSheet,row,k,e.shiftKey);return
   }
   if(row.map.has(k)){intent();swallow(e);if(!e.repeat)use(row.map.get(k));return}
  }
  if(G.Q30Coach?.key(e)||G.Q30Scene?.key(e))return;
  if(G.QViec143?.key(e)){intent();swallow(e);return}
  if(by('gift11')?.open||by('book18')?.open)return;
  if(G.Q15Radar?.active||G.Q15Beasts?.active||G.Q15Radio?.active)return;
  if(by('film15')?.open)return
  if(lab15.some(id=>by(id)?.open))return;
  if(by('q14rush')?.open||G.Q14Story?.active||G.Q14Train?.active||G.Q14Fall?.active)return;
  if(by('tree992')?.open&&G.QTree992?.key(e))return;
  if(by('forge16')?.open&&G.Q16Forge?.key(e))return;
  if(by('zoom16')?.open&&G.Q16Zoom?.key(e))return;
  if(by('show16')?.open&&G.Q16Show?.key(e))return;
  // 7.7: text fields (account gate, transfer code) keep every key for typing.
  if(e.target?.matches?.('input[type=email],input[type=text],input:not([type]),textarea'))return;
  if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey){
   // Browser accelerators must never leak into the game's letter shortcuts.
   e.stopImmediatePropagation();return;
  }
  // The job grids own both axes. Route arrows before the title screen
  // and the generic dialog handler turn up/down into previous/next.
  if(e.key.startsWith('Arrow')){
   const grid=e.target?.closest?.('#life72[open] .earth79,#life72[open] .road79');
   if(grid?.onkeydown){intent();swallow(e);grid.onkeydown(e);return}
  }
  if(mode==='case77'||mode==='route786'||by('tour788'))return;
  if(G.Q80Training?.active&&G.Q80Training.key(e))return;
  if(G.Q69Entry?.key(e))return;
  const skip=mode==='board'&&by('skip71');
  if(skip?.isConnected&&!e.repeat){
   skip.click();
   if(['Enter',' ','Escape'].includes(e.key)){swallow(e);return}
  }
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(e.target?.id==='doi75Region'&&['Enter',' ','ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(k)){e.stopImmediatePropagation();return}
  if(e.target?.id==='scoreVolume63'&&/^Arrow|^Home$|^End$|^Page/.test(k)){e.stopImmediatePropagation();return}
  if(G.Q444StreetHub?.active)return;

  if(help.open){
   if(k==='Escape'||k==='?'||k==='/'){swallow(e);if(!e.repeat)help.close()}
   else if(['ArrowRight','ArrowLeft'].includes(k)){swallow(e);page((tab+(k==='ArrowRight'?1:3))%4)}
   else e.stopImmediatePropagation();
   return;
  }
  if(k==='?'||k==='/'||k==='F1'){swallow(e);if(!e.repeat)open();return}
  if(mode==='play'){
   // After clearKeys(), an old physical key can still auto-repeat. Wait
   // for a fresh down event before re-arming held movement or attacks.
   if(e.repeat&&!U4.expanded&&k!=='Tab'&&!keys[k]){swallow(e);return}
   if(k==='t'||k==='Tab'||U4.expanded)intent();
   if(inGame(k,e))return;
   U4.expandAt=Date.now();
  }
  const root=current();
  if(!root)return;
  if(mode==='tape'&&k==='Escape')return;
  if(mode==='dying')return;
  if(k==='Shift'||k==='CapsLock')return;
  intent();
  const row=read(root);
  // The short receipt collapses the swap button. Keep the C shortcut usable
  // and show the new offer so keyboard players can see what changed.
  if(k==='c'&&mode==='end'&&root.id==='dialog'){
   const swap=root.querySelector('.report143 #swap30:not([hidden]):enabled');
   if(swap){
    swallow(e);
    if(!e.repeat){swap.closest('details').open=true;use(swap)}
    return;
   }
  }
  // Let the island's cancel handler go back one screen before closing the map.
  if(k==='Escape'&&root.id==='life72'&&root.open){
   e.stopImmediatePropagation();
   if(e.repeat)e.preventDefault();
   return;
  }
  if(k==='Escape'){
   swallow(e);if(e.repeat)return;
   if(root.open){root.close();schedule();return}
   const exp=root.querySelector('details[open]');
   if(exp&&exp.contains(doc.activeElement)){exp.open=false;focus(exp.querySelector('summary'));schedule();return}
   if(row.back)use(row.back);
   else if(mode==='perk'&&G.Q4K?.pending){
    // Returning to the street defers a gate selection. The next gate interaction reoffers it.
    const a=G.Q4K;
    if(a.after){
     a.pending=false;a.offer=null;a.after=null;root.classList.add('hidden');clearKeys();
     const dx=player.x-EXIT.x,dy=player.y-EXIT.y,d=Math.hypot(dx,dy);
     const safe=freeNear(EXIT.x+(d?dx/d:-1)*74,EXIT.y+(d?dy/d:0)*74);
     Object.assign(player,safe);mode='play';toast('QUAY LẠI CỔNG ĐỂ CHỌN THẺ HỖ TRỢ');
    }else{a.pending=false;a.offer=null;a.contract=null;root.classList.add('hidden');ldAccepted=false;clearKeys();ldPrepare()}
   }else if(mode==='duelEnd5'&&row.controls.length)use(row.controls[row.controls.length-1]);
   else if(mode==='menu')focus(by('start'));
   return;
  }
  const arrows=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'];
  if(k==='Enter'||k===' '){
   swallow(e);
   if(!e.repeat)enter(row);
  }else if(arrows.includes(k)){
   swallow(e);
   const b=doc.activeElement;
   if(b.tagName==='SELECT'&&(k==='ArrowLeft'||k==='ArrowRight')){
    b.selectedIndex=(b.selectedIndex+(k==='ArrowRight'?1:-1)+b.options.length)%b.options.length;
    b.dispatchEvent(new Event('change',{bubbles:true}));return;
   }
   walk(root,row,k,e.shiftKey);
  }else if(row.map.has(k)){
   swallow(e);if(e.repeat)return;
   const action=row.map.get(k);
   // Room shortcuts point to a purchase. Only Enter or an explicit tap pays.
   if(action.closest('#train78'))focus(action);else use(action);
  }else if(k.length===1)e.stopImmediatePropagation();
 },true);
 // Key hints follow only panels being replaced, never per-frame HUD text.
 const mo=new MutationObserver(rows=>{
  if(!doc.body.classList.contains('keyboard59'))return;
  if(rows.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&!n.classList.contains('keyHint59'))))schedule();
 });
 for(const el of [by('dialog'),by('titleScreen'),by('settings57'),by('skin444'),by('u4list'),by('a5perk')]){
  if(el)mo.observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
 }
 doc.addEventListener('pointerdown',()=>{doc.body.classList.remove('keyboard59');clean()},true);
 doc.addEventListener('focusin',()=>{if(doc.body.classList.contains('keyboard59'))schedule()});
 const tracker=doc.querySelector('.u4pill');
 tracker?.setAttribute('aria-keyshortcuts','t n');
 help.addEventListener('close',schedule);
 for(const el of doc.querySelectorAll('dialog'))el.addEventListener('close',schedule);
 const offer=G.Q4K;
 if(offer&&typeof Q4!=='undefined')Q4.onEnter.push(()=>{if(offer.el)schedule()});
 const keyNames={u4attack:'j',u4dash:'k',u4jump:'Space',u4over:'q',u4bag:'h',u4act:'e Enter',u4menu:'Escape',
  u4sup0:'1',u4sup1:'2',u4run:'x',tap59hero0:'3',tap59hero1:'4',tap59hero2:'5',tap59hero3:'6',tap59hero4:'7',tap59hero5:'8',tap59hero6:'9',tap59hero7:'0',tap59exit:'x',
  pause:'Escape',mute:'m',archive:'b',scan:'e Enter',transform:'q',q4skill0:'r',q4skill1:'v',q4dossierBtn:'b'};
 for(const [id,k] of Object.entries(keyNames))by(id)?.setAttribute('aria-keyshortcuts',k);
 if(!U4.touch)intent();
 G.Q59Keys={open};
})();
