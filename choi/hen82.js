// A first night out. The island owns turns and receipts, the roster owns the unlock.
(()=>{
 'use strict';
 const G=globalThis,life=G.Q72Life;
 if(!life?.openDate||!G.Q75)return;
 const paths=Object.freeze([
  {label:'Ra bờ kè uống trà tắc',place:'Bờ kè Tôn Đản',art:'ghost/thuthiem',
   title:'Hai ly trà tắc',gift:'Hai ống hút giấy',sound:2,
   text:'Duy tắt bộ đàm. Hai đứa đứng đếm tàu tới lúc đá tan hết.',
   line:'Mai em đi cùng. Chừa cho em chỗ bên tay trái anh nha.'},
  {label:'Dạo chợ đêm với Linh',place:'Chợ đêm',art:'ban71/z2a',
   title:'Một vòng chợ đêm',gift:'Viên thạch anh xanh',sound:0,
   text:'Mưa lộp bộp trên mái tôn. Linh gõ hai viên đá, Duy ngân theo.',
   line:'Mai em đem cung. Còn tối nay, anh hát nốt khúc đó cho em nghe đi.'}
 ].map(Object.freeze));
 function status(){
  if(G.Q75.unlocked(2))return 'Phương Linh đã vào đội';
  const {slot,run}=life.read();
  if(run)return 'Xong kèo rồi hẹn Linh';
  if(slot===14)return 'Sang tuần mới để hẹn Linh';
  return slot%2?'Có thể hẹn ngay · 1 lượt tối':'Hẹn tối nay sau 1 việc buổi sáng';
 }
 function draw(dlg,{button,icon,esc,alert,day,invite,night,entry,weekEnd,recap}){
  const scene=entry&&paths[entry.path82],due=invite?.kind==='hero'&&invite.i===2;
  const stamp=scene?scene.place:night?'Tan chợ':'Sạp đá';
  const art=scene?.art||'ban71/'+(night?'z2a':'z2b');
  const title=scene?'Linh vào đội':night?'Đi đâu tối nay?':'Hẹn Linh tối nay';
  const dialog=scene?scene.line:night?'Hai ly trà tắc, một ly ít đường. Anh tắt bộ đàm được một tối hông?':
   'Anh rảnh tối nay hông? Em gói xong mớ đá này là hết việc rồi.';
  const reward=scene?scene.gift+(entry.signed?' · +1 manh mối':''):
   night?'Mở Linh · 1 lượt tối'+(due?' · +1 manh mối':''):'Dành một tối đi chơi để mở Phương Linh.';
  const warn=night&&invite&&!due?(invite.kind==='mix'?'Sẽ lỡ buổi thu với ':'Sẽ lỡ hẹn với ')+invite.name+'.':'';
  const back=scene?'':button('home',icon('back')+'<span>Về đảo</span>','henBack82','aria-label="Về đảo"');
  const first=scene?button('team82','Xếp đội ngay '+icon('crew'),'henYes82'):
   night?paths.map((p,i)=>button('outing82-'+i,esc(p.label)+icon('next'),i?'henAlt82':'henYes82')).join(''):
   button('plan82','Phụ Linh gói đá · 1 lượt sáng'+icon('next'),'henYes82')+
   button('solo82','Trò chuyện trước','henAlt82');
  const next=scene?button('home',weekEnd?'Mở Radio 444':recap?'Tổng kết ngày':'Về đảo','henAlt82'):'';
  const still=G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  dlg.innerHTML='<div class="hen82'+(scene?' henDone82':'')+(still?' henStill82':'')+'" data-screen="date82" style="--place82:url(assets/'+art+'.webp)">'+
   '<div class="henStage82"><div class="henSky82"></div>'+
    '<div class="henGround82" aria-hidden="true"><div><img src="assets/human-idle.png" alt=""></div><div><img src="assets/motion/linh-idle.webp" alt=""></div></div>'+
    '<div class="henBar82">'+back+'<small>'+icon(night||scene?'moon':'sun')+esc(stamp)+'</small></div>'+
    (scene?'<p>'+esc(scene.text)+'</p>':'')+'</div>'+
   '<section class="henCard82" aria-live="polite">'+
    '<small class="henMeta82">'+(scene?'Đã mở nhân vật':esc(day)+' · '+(night?'Buổi tối':'Buổi sáng'))+'</small>'+
    '<h2 id="lifeTitle72">'+esc(title)+'</h2>'+
    '<div class="henVoice82"><img alt="" src="assets/linh-face.png"><div><b>Phương Linh</b><p>“'+esc(dialog)+'”</p></div></div>'+
    '<div class="henPrize82">'+icon(scene?'book':night?'moon':'crew')+'<span>'+esc(reward)+'</span></div>'+
    (warn?'<small class="henWarn82">'+esc(warn)+'</small>':'')+
    (alert?'<small role="alert">'+esc(alert)+'</small>':'')+
    '<div class="henActions82">'+first+next+'</div>'+
    '</section></div>';
  dlg.querySelector('.henYes82').focus({preventScroll:true});
 }
 G.Q82Date=Object.freeze({open:life.openDate,status,paths,draw});
})();
