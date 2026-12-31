// Rewards are read from the live wardrobe. Practice and replay never lend a suit to the profile.
(()=>{
 'use strict';
 const G=window,D=document,P=G.Q82;
 if(G.top!==G||!P||!G.Q18Book||G.Q11Gifts)return;
 const eye='tong-dai-nua-dem',key='q444-cho-xem-ao-v1',store=G.Q98Save.local;
 const names=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol'];
 const ids=[...P.outfits().map(o=>o.id),eye];
 const owned=id=>id===eye?!!G.Q25Campaign?.owned():P.skin(id);
 // Existing collections are quiet. Only persist the unread queue, never a second ownership flag.
 const seen=new Set(ids.filter(owned));
 let pending=[],timer=0,scheduled=false,shown=null,evo=false;
 const alert=D.createElement('button');alert.id='gift11Alert';alert.type='button';alert.hidden=true;alert.setAttribute('aria-label','Xem trang phục mới');D.body.append(alert);
 try{
  const old=JSON.parse(store.getItem(key));
  if(Array.isArray(old))pending=[...new Set(old.filter(id=>seen.has(id)))];
 }catch{}
 function persist(){
  try{if(pending.length)store.setItem(key,JSON.stringify(pending));else store.removeItem(key)}catch{}
 }
 if(G.Q75.restoredDung&&!pending.includes('rap-deo-vai')){
  pending.push('rap-deo-vai');persist()
 }
 function check(){
  if(scheduled)return;
  scheduled=true;
  queueMicrotask(()=>{
   scheduled=false;
   const fresh=ids.filter(id=>!seen.has(id)&&owned(id));
   if(!fresh.length)return;
   for(const id of fresh){seen.add(id);pending.push(id)}
   persist();schedule();
  })
 }
 function schedule(){
  if(!pending.length||shown||timer||D.hidden)return;
  timer=G.setTimeout(refreshAlert,550);
 }
 const safe=()=>P.resting()&&!D.hidden&&!G.Q14Story?.active&&!G.Q14Story?.previewing&&
  !G.Q14Train?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q444StreetHub?.active&&
  !G.Q18Practice?.active&&!D.querySelector('dialog[open]:not(#life72),#tour788,#life72[open] .landing93,#life72[open] .week93');
 function refreshAlert(){
  timer=0;
  const eligible=!shown&&pending.length>0&&safe()&&!D.querySelector('dialog[open]')&&typeof mode!=='undefined'&&mode==='menu';
  alert.hidden=!eligible;alert.textContent='Đồ mới · '+pending.length;
  if(pending.length)schedule();
 }
 alert.onclick=()=>{if(!alert.hidden){alert.hidden=true;present()}};
 const dlg=D.createElement('dialog');
 dlg.id='gift11';dlg.setAttribute('aria-labelledby','gift11title');dlg.setAttribute('aria-describedby','gift11intro');
 dlg.innerHTML=`
  <header><span>TRANG PHỤC MỚI</span><b></b><small></small></header>
  <div class="reveal11">
   <figure><div class="rays11" aria-hidden="true"></div>
    <canvas width="390" height="404" aria-hidden="true"></canvas><span class="gift11Loading" role="status">Đang mở hồ sơ…</span>
    <button type="button" data-form></button>
   </figure>
   <section>
    <div class="wearer11"></div><h2 id="gift11title"></h2>
    <p id="gift11intro"></p>
    <div class="move11"><b>U</b><div><strong></strong><p></p></div></div>
    <div class="move11"><b>I</b><div><strong></strong><p></p></div></div>
   </section>
  </div>
  <footer><p></p><div><button type="button" data-next></button><button type="button" data-book></button></div></footer>`;
 const q=s=>dlg.querySelector(s),cv=q('canvas'),form=q('[data-form]'),next=q('[data-next]'),go=q('[data-book]');
 const moves=dlg.querySelectorAll('.move11');
 function draw(){
  if(!shown||!dlg.open)return;
  const id=shown.id;
  if(id!==eye){if(cv.width!==620)cv.width=620;G.Q16Skins.duo(cv,id)}
  else{
   const c=cv.getContext('2d');
   if(cv.width!==390)cv.width=390;
   c.clearRect(0,0,390,404);c.save();c.translate(188,380);
   try{G.Q27Skins.draw(c,{i:3,skin:id,height:355,move:'idle',still:true})}finally{c.restore()}
  }
  q('.gift11Loading').hidden=true;form.textContent=evo?'Xem dạng thường':'Xem tiến hóa';
 }
 function move(n,button,title,body){
  const row=moves[n];
  row.querySelector('b').textContent=button;
  row.querySelector('strong').textContent=title;
  row.querySelector('p').textContent=body;
 }
 function present(){
  timer=0;
  if(shown||!pending.length)return;
  if(!safe()||D.querySelector('dialog[open]'))return schedule();
  const id=pending[0],mx=id===eye;
  if(!owned(id)){pending.shift();persist();schedule();return}
  shown=mx?{id,name:'Tổng Đài Nửa Đêm',tone:'#9deb90',rarity:'Chợ Tắt Đèn'}:P.outfit(id);
  const i=shown.hero;
  evo=false;form.hidden=true;moves[1].hidden=mx;
  dlg.style.setProperty('--tint',shown.tone);
  dlg.classList.toggle('still11',!!G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still'));
  q('header b').textContent=shown.rarity;
  q('header small').textContent=pending.length>1?pending.length+' bộ mới':'QUẬN 444';
  q('.wearer11').textContent=mx?'Mắt Xanh':G.Q75.restoredDung&&id==='rap-deo-vai'?'Khứa Dũng đã gia nhập đội':names[i];
  q('h2').textContent=shown.name;
  if(mx){
   q('#gift11intro').textContent='Mắt Xanh dùng dây điện thoại để kéo hai dị thể vào cùng một đòn búa.';
   move(0,'O','Nối nhầm số','Nối hai dị thể rồi đổi chỗ chúng khi búa giáng. Trùm đứng nguyên và chịu chấn động.');
   q('footer p').textContent='Vào Chợ Tắt Đèn → Mắt Xanh để đổi riêng áo và chiêu O.';
   go.textContent='Mở Chợ Tắt Đèn';
  }else{
   const info=G.Q18Duy.info(id)||G.Q18Crew.info(id)||G.Q27Skins.kit(id);
   q('#gift11intro').textContent=info.passive;
   move(0,'U',G.Q16FX.name(id,i,'skill'),info.skill);
   move(1,'I',G.Q16FX.name(id,i,'ult'),info.ult);
   const lock=!G.Q75.unlocked(i)?'Chiêu dùng được khi '+names[i]+' vào đội.':!P.hasSecond(i)?'Ô I cần mở trong Nâng chiêu.':'Áo đang mặc vẫn giữ nguyên.';
   q('footer p').textContent='Xưởng Sắt → Kho chiêu. Chọn ô U hoặc I rồi bấm Gắn. '+lock;
   go.textContent='Mở Kho chiêu';
  }
  next.textContent='Đóng';q('.gift11Loading').hidden=false;
  (D.fullscreenElement||D.body).append(dlg);
  G.clearKeys?.();dlg.showModal();next.focus({preventScroll:true});
  G.Q16Skins.ready.then(()=>{if(shown?.id===id)draw()}).catch(()=>{if(shown?.id===id)q('.gift11Loading').textContent='Xem tạo hình trong Kho chiêu.'});
  G.Q59Sound?.play('bell');
 }
 function finish(open){
  if(!shown)return;
  const {id,hero}=shown;
  shown=null;pending.shift();persist();dlg.close();G.clearKeys?.();
  if(open){
   if(id===eye)G.Q27Skins.open(schedule,3);
   else G.Q18Book.open(hero,undefined,undefined,schedule); // không chọn sẵn, tránh lỡ tay thay cả bộ chiêu gốc
  }
  schedule()
 }
 form.onclick=()=>{evo=!evo;draw()};
 next.onclick=()=>finish(false);go.onclick=()=>finish(true);
 dlg.oncancel=e=>{e.preventDefault();finish(false)};
 G.addEventListener('keydown',e=>{
  if(!dlg.open)return;
  e.stopImmediatePropagation();
  if(e.repeat&&['Enter',' ','Escape'].includes(e.key))e.preventDefault();
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();(D.activeElement===next?go:next).focus()}
 },true);
 D.addEventListener('visibilitychange',schedule);
 D.addEventListener('click',e=>{if(!shown&&e.target!==alert){alert.hidden=true;schedule()}},true);
 D.addEventListener('close',schedule,true);
 G.Q11Gifts=Object.freeze({check});
 schedule();
})();
