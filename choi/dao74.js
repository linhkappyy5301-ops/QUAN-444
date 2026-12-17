// Mắt đảo · a radio signal follows the painted streets, then the matching reply.
// Read the existing hint, never calculate or commit a turn here.
(()=>{
 'use strict';
 const dialog=document.getElementById('life72');
 if(!dialog||!globalThis.MutationObserver||!document.createElementNS||!globalThis.Q72Life)return;
 const svg='http://www.w3.org/2000/svg';
 // Coordinates match dao444.webp (1536 × 1024), beginning at the waterline.
 const eye=[[775,847],[787,765],[904,747],[952,670],[948,577],[861,517]];
 const east=[...eye.slice(0,-1),[990,533],[1006,477],[962,421],[1003,348],[1052,333],[1120,350]];
 const routes={
  local:[...east,[1195,289]],
  job:[[775,847],[713,757],[669,697],[626,651],[627,582],[526,461],[474,411],[441,345],[374,297],[342,245]],
  mission:[...eye,[826,464],[809,412],[804,270]],
  crew:[[775,847],[713,757],[634,730],[456,650],[376,629],[288,587],[272,521]],
  studio:[...eye,[982,541],[1140,538],[1240,526]],
  radio:[...east,[1189,309],[1250,229],[1251,38]]
 };
 function element(name,attrs){
  const el=document.createElementNS(svg,name);
  for(const k in attrs)el.setAttribute(k,attrs[k]);
  return el;
 }
 function trace(terrain,route){
  const sheet=element('svg',{'aria-hidden':'true',class:'wave74',viewBox:'0 0 1536 1024',preserveAspectRatio:'none',focusable:'false'});
  const points=route.map(p=>p.join(',')).join(' ');
  for(const cls of ['rim74','path74','pulse74']){
   sheet.append(element('polyline',{points,class:cls,pathLength:'100','vector-effect':'non-scaling-stroke'}));
  }
  route.forEach(([cx,cy],i)=>{
   if(i%2&&i!==route.length-1)return;
   const last=i===route.length-1;
   const dot=element('circle',{cx,cy,r:last?10:5.5,'vector-effect':'non-scaling-stroke'});
   dot.style.setProperty('--time74',(i/(route.length-1)*.87).toFixed(2)+'s');sheet.append(dot);
  });
  terrain.querySelector('.haze72')?.after(sheet);
 }
 function tag(el){
  if(!el)return;
  el.classList.add('heard74');
  el.setAttribute('aria-describedby','transmit74');
 }
 // Store only the label shown to the player and the next panel ID.
 // The dialog is rebuilt on a choice. A detour, close, or shift ends the trail.
 let link=null;
 dialog.addEventListener('click',e=>{
  const b=e.target.closest?.('[data-life]');
  if(!b||b.disabled)return;
  const hint=dialog.querySelector('.tuned72 .transmission72 p');
  if(hint&&b.matches('.echo72.pier72')){
   const quote=hint.textContent.match(/“(.+)”/);
   link=quote?{reply:quote[1],screen:b.dataset.life==='crew'?'crew':'story'}:null;
  }else if(link?.screen==='crew'&&b.classList.contains('heard74'))link.screen='story';
  else link=null;
 },true);
 function decorate(){
  const root=dialog.firstElementChild;
  if(!dialog.open||!root?.dataset?.screen){link=null;return}
  const screen=root.dataset.screen;
  if(screen!==link?.screen)link=null;
  if(link){
   const note=root.querySelector('.l72head small');
   if(!note)return;
   const target=screen==='crew'?root.querySelector('.l72crew button:focus'):
    [...root.querySelectorAll('.l72answer')].find(b=>b.querySelector('span')?.textContent===link.reply);
   if(target){
    note.id='transmit74';
    note.textContent=screen==='crew'?'Chạm người sáng lên':'Chọn câu sáng · +1 manh mối';
    tag(target);
   }else link=null;
   return;
  }
  if(screen!=='home')return;
  const box=root.querySelector('.terrain72'),bar=root.querySelector('.clues72'),msg=root.querySelector('.transmission72');
  if(!box||!bar||!msg)return;
  const active=root.classList.contains('tuned72');
  const count=bar.querySelectorAll('.marks72 .lit').length;
  const label=bar.querySelector('small');
  if(label)label.textContent=(active?'Quay lại':count===4?'Đã đủ':'Tìm manh mối')+' · '+count+'/4';
  const tip=(active?'Tắt gợi ý':'Tìm manh mối để đổi kết truyện Chủ nhật')+' · '+count+'/4 · Không tốn lượt';
  for(const b of root.querySelectorAll('[data-life="eye"]')){
   b.title=tip;b.setAttribute('aria-label',tip);
  }
  if(!active)return;
  const pin=root.querySelector('.echo72[data-life]');
  const key=pin?.dataset?.life?.split('-')[0];
  if(!routes[key])return;
  msg.id='transmit74';pin.setAttribute('aria-describedby',msg.id);
  const head=msg.querySelector('small');
  if(head&&!msg.matches('button'))head.textContent=pin.querySelector('strong')?.textContent||'Radio 444';
  trace(box,routes[key]);
 }
 new MutationObserver(decorate).observe(dialog,{childList:true,attributes:true,attributeFilter:['open']});
})();
