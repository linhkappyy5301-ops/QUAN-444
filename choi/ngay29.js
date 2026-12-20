// Dedicated native dialog. Gameplay resumes only when the selected beat finishes.
(()=>{
 'use strict';
 const G=globalThis,B=G.Bang29,Q=G.Q29,D=document;
 const box=D.createElement('dialog');
 box.id='n29-scene';box.lang='vi';box.setAttribute('aria-labelledby','n29-title');
 box.innerHTML='<article><header><span>Quận 444</span><span></span></header><h2 id="n29-title" data-ink29="red"></h2><section aria-live="polite" aria-atomic="true"><b></b><p></p></section><nav></nav></article>';
 D.body.append(box);
 const el=t=>box.querySelector(t),bar=el('nav');
 let escape=null,offered=false,entered=-Infinity,owner=null;
 const close=()=>{escape=null;if(box.open)box.close()};
 const indexLabel=()=>Q?.active()?'Tuần '+(Q.index()+1)+' / 4':'Ngày thứ 29';
 function card(title,who,line,buttons,cancel,count=''){
  el('header span').textContent='Quận 444 · '+indexLabel();
  el('header span:last-child').textContent=count;
  el('h2').textContent=title;el('b').textContent=who;el('p').textContent=line;
  bar.replaceChildren();escape=cancel;
  buttons.forEach(([label,action,tone])=>{
   const b=D.createElement('button');b.type='button';b.textContent=label;
   if(tone)b.dataset[tone]='';
   b.onclick=()=>{if(box.open&&b.parentElement===bar&&performance.now()-entered>140)action()};
   bar.append(b);
  });
  if(!box.open)box.showModal();
  entered=performance.now();box.scrollTop=0;
  (bar.querySelector('[data-primary]')||bar.firstElementChild).focus({preventScroll:true});
 }
 box.addEventListener('cancel',e=>{e.preventDefault();escape?.()});
 G.addEventListener('keydown',e=>{
  if(!box.open)return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'){e.preventDefault();if(!e.repeat)escape?.();return}
  if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();
  if(['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();const a=[...bar.children],d=/Right|Down/.test(e.key)?1:-1;
   a[(a.indexOf(D.activeElement)+d+a.length)%a.length].focus();
  }
 },true);
 function play(id,done,review=false){
  let i=0;const [title,lines]=B[id];
  function step(){
   const [who,text]=lines[i],last=i===lines.length-1;
   const buttons=[];
   if(review)buttons.push(['Đóng',close]);
   if(i)buttons.push(['Trước',()=>{i--;step()}]);
   buttons.push([last?'Xong':'Tiếp',()=>{if(last)done();else{i++;step()}},'primary']);
   card(title,who||'Băng hiện trường',text,buttons,review?close:null,(i+1)+' / '+lines.length);
  }
  step();
 }
 // This same reader can be opened offline without loading the game or a profile.
 G.Bang29Reader=Object.freeze({play:(id,done=close)=>play(id,done,true),close});
 if(!Q)return;
 function repaint(){if(D.getElementById('life72')?.open)Q.paint()}
 function conflict(){
  card('Hồ sơ đã đổi','Chưa ghi đè','Đóng phần này và mở lại đảo để đọc đúng hồ sơ đang chơi.',[['Đóng',()=>{close();repaint()},'primary']],close);
 }
 function start(){
  if(!Q.start())return conflict();
  close();repaint();if(Q.active())arrive();else open();
 }
 function invite(){
  const w=Q.read().week,wait=Q.read().slot!==0;
  if(Q.read().n29!=null)return conflict();
  offered=true;
  card('Ngày thứ 29','Bốn tuần · 56 lượt',
   (wait?'Bắt đầu vào tuần '+(w+1)+'. Chơi hết tuần này như cũ. ':'Bắt đầu từ hôm nay. ')+
   'Cả nhóm có một tháng để thoát khỏi Mắt Xanh. Truyện có cảnh dân thường thiệt mạng. Xem lại bằng nút Truyện trên đảo.',
   [['Để sau',close],[wait?'Hẹn tuần tới':'Vào truyện',start,'primary']],close);
 }
 function open(){
  if(!Q.read()||Q.read().run)return;
  const a=Q.state();if(!a)return invite();
  if(Q.next()){close();return arrive()}
  const left=Math.max(0,56-Q.index()*14-Q.read().slot);
  const info=a.end?'Đã khép truyện. Tiếp tục chơi tự do trên hồ sơ này.':!Q.active()?'Truyện bắt đầu ở tuần '+a.start+'.':('Còn '+left+' lượt. '+(Q.index()===3?'Nhận kèo Băng cuối ở B3 từ đảo. ':'')+'Xem lại không tốn lượt.');
  const actions=[['Đóng',close,'primary']];
  for(const k of a.seen)if(Object.hasOwn(B,k))actions.push([B[k][0],()=>play(k,open,true)]);
  card('Kho băng',a.end?B[a.end][0]:'Ngày thứ 29',info,actions,close);
 }
 function finish(id){
  if(!Q.finish(id))return conflict();
  play(id,()=>{close();repaint()},true);
 }
 function confirm(id){
  const wipe=id==='erase';
  card(wipe?'Giải tỏa':'Chuyền máy','Chốt kết phim',
   wipe?'Toàn bộ cư dân còn lại sẽ chết. Không thể đổi kết phim sau khi xác nhận. Hồ sơ và trang bị được giữ nguyên.':'Người trong Quận sẽ tự quay tiếp. Những người đã chết vẫn mất. Sau khi chốt, kết phim này được lưu.',
   [['Quay lại',decision,'primary'],[wipe?'Xác nhận giải tỏa':'Trao máy',()=>finish(id),wipe?'danger':'choice']],decision);
 }
 function decision(){
  const n=Q.pop();
  card('Ở đầu dây bên kia','B3 · Đường truyền đã mở',
   'Trao máy cho người tự nguyện, hoặc về ngay bằng cách xóa '+(n==null?'hết':n.toLocaleString('vi-VN'))+' cư dân còn sống. Cả hai đường đều đưa đội về.',
   [['Chuyền máy',()=>confirm('pass'),'primary'],['Giải tỏa',()=>confirm('erase')]],null);
 }
 function arrive(){
  if(!Q.read()||Q.read().run||box.open||owner)return;
  if(!Q.state())return offered?undefined:invite();
  const k=Q.next();if(!k)return;
  if(k==='decision')return decision();
  if(k==='stay')return finish('stay');
  play(k,()=>{
   const ok=k==='siege'?Q.impact(null):Q.mark(k);
   if(!ok)return conflict();
   close();repaint();arrive();
  });
 }
 G.Q29Screen=Object.freeze({open,arrive});
 const tick=update;
 update=function(){
  const result=tick.apply(this,arguments);
  if(mode!=='play'||owner||box.open||!Q.read()?.run||!Q.active()||Q.index()!==2||Q.state().incident||
    !Q.state().seen.includes('radio')||areaTime<2||!G.Q29Burst?.ready())return result;
  if(areaTime<7&&!enemies.some(e=>!e.dead&&Math.hypot(e.x-player.x,e.y-player.y)<180))return result;
  owner=ldContract;mode='dialog29';clearKeys();
  const resume=()=>{
   close();owner=null;
   if(mode==='dialog29'){clearKeys();mode='play'}
  };
  function settled(r){
   if(!r.applied||owner!==ldContract||!Q.read()?.run){resume();return}
   if(!Q.impact(r.civilians)){resume();return}
   if(mode!=='play'||D.hidden){resume();return}
   mode='dialog29';clearKeys();
   play('after',()=>{Q.mark('after');resume()});
  }
  play('siege',()=>{
   close();
   if(owner!==ldContract||mode!=='dialog29'){resume();return}
   mode='play';clearKeys();
   if(!G.Q29Burst.begin(settled))resume();
  });
  return result;
 };
})();
