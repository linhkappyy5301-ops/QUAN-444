// Evening recruitment. The island owns turns and receipts, the roster owns the unlock.
(()=>{
 'use strict';
 const G=globalThis,life=G.Q72Life;
 if(!life?.openDate||!G.Q75)return;
 const paths=Object.freeze([
  {label:'Tập né đòn',place:'Bờ kênh',art:'ghost/thuthiem',
   title:'Tập né đòn',gift:'Thẻ tập né',sound:2,
   text:'Mở Đội hình để chọn Phương Linh.',line:'Lướt ngang qua vùng báo đòn.'},
  {label:'Tập bắn cung',place:'Chợ đêm',art:'ban71/z2a',
   title:'Tập bắn cung',gift:'Thẻ tập bắn',sound:0,
   text:'Mở Đội hình để chọn Phương Linh.',line:'Giữ khoảng cách khi tấn công.'}
 ].map(Object.freeze));
 function status(){
  if(G.Q75.unlocked(2))return 'Phương Linh đã vào đội';
  const {slot,run}=life.read();
  if(run)return 'Hoàn thành kèo để mời Linh';
  if(slot===14)return 'Chờ tuần mới để mời Linh';
  return slot%2?'Có thể mời ngay · 1 lượt tối':'Hoàn thành một việc sáng rồi mời Linh tối nay';
 }
 function draw(dlg,{button,icon,esc,alert,day,invite,night,entry,weekEnd,recap}){
  const scene=entry&&paths[entry.path82],due=invite?.kind==='hero'&&invite.i===2;
  const stamp=scene?scene.place:night?'Buổi tối':'Sạp đá';
  const art=scene?.art||'ban71/'+(night?'z2a':'z2b');
  const title=scene?'Linh vào đội':night?'Chọn bài tập':'Mời Phương Linh';
  const dialog=scene?scene.line:night?'Chọn một bài tập để mở Phương Linh.':'Hoàn thành một việc sáng, sau đó quay lại đây vào buổi tối.';
  const reward=scene?scene.gift+(entry.signed?' · +1 dấu tuần':''):
   night?'Mở Linh · 1 lượt tối'+(due?' · +1 dấu tuần':''):'Chuẩn bị từ sáng để nhận thêm 1 dấu tuần khi mời Linh.';
  const back=scene?'':button('home',icon('back')+'<span>Về đảo</span>','henBack82','aria-label="Về đảo"');
  const first=scene?button('team82','Xếp đội ngay '+icon('crew'),'henYes82'):
   night?paths.map((p,i)=>button('outing82-'+i,esc(p.label)+icon('next'),i?'henAlt82':'henYes82')).join(''):
   button('plan82','Chuẩn bị đội hình · 1 lượt sáng'+icon('next'),'henYes82')+
   button('mission','Nhận kèo sáng','henAlt82');
  const next=scene?button('home',weekEnd?'Tổng kết tuần':'Về đảo','henAlt82'):'';
  const still=G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  dlg.innerHTML='<div class="hen82'+(scene?' henDone82':'')+(still?' henStill82':'')+'" data-screen="date82" style="--place82:url(assets/'+art+'.webp)">'+
   '<div class="henStage82"><div class="henSky82"></div>'+
    '<div class="henGround82" aria-hidden="true"><div><img src="v10-private/team15/duy.png" alt=""></div><div><img src="v10-private/team15/linh.png" alt=""></div></div>'+
    '<div class="henBar82">'+back+'<small>'+icon(night||scene?'moon':'sun')+esc(stamp)+'</small></div>'+
    (scene?'<p>'+esc(scene.text)+'</p>':'')+'</div>'+
   '<section class="henCard82" aria-live="polite">'+
    '<small class="henMeta82">'+(scene?'Đã mở nhân vật':esc(day)+' · '+(night?'Buổi tối':'Buổi sáng'))+'</small>'+
    '<h2 id="lifeTitle72">'+esc(title)+'</h2>'+
    '<div class="henVoice82">'+V10Talk.icon(2)+'<div><b>Phương Linh</b><p>'+esc(dialog)+'</p></div></div>'+
    '<div class="henPrize82">'+icon(scene?'book':night?'moon':'crew')+'<span>'+esc(reward)+'</span></div>'+
    (alert?'<small role="alert">'+esc(alert)+'</small>':'')+
    '<div class="henActions82">'+first+next+'</div>'+
    '</section></div>';
  dlg.querySelector('.henYes82').focus({preventScroll:true});
 }
 G.Q82Date=Object.freeze({open:life.openDate,status,paths,draw});
})();
