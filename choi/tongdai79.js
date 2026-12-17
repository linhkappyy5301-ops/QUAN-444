// Đài 444. Chỉ đọc kết quả đã chốt, không phát thưởng hay giữ lượt.
(()=>{
 'use strict';
 const G=globalThis,doc=document;
 const portrait=n=>'assets/npc-'+n.id+'.webp';
 let current=null,expiry;
 function clear(){
  clearTimeout(expiry);current?.el.remove();current=null;
 }
 const playing=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&!Q4.spec?.practice&&!G.Q59Tap?.active&&!G.Q444StreetHub?.active;
 function card(host,id,tone,photo,tag,title,line,ms){
  const el=doc.createElement('aside');
  el.className='air790 '+tone+(G.Q4J?.state?.reduce?' still790':'');
  el.id=id;el.setAttribute('role','status');
  el.style.setProperty('--life790',ms+'ms');
  const sprite=!photo.includes('/');
  el.innerHTML='<div aria-hidden="true">'+(sprite?'<canvas width="144" height="144"></canvas>':'<img alt="">')+'</div><section><small></small><strong></strong><span></span></section>';
  if(sprite)el.querySelector('canvas').dataset.frame788=photo;
  else el.querySelector('img').src=photo;
  el.querySelector('small').textContent=tag;
  el.querySelector('strong').textContent=title;
  el.querySelector('span').textContent=line;
  host.append(el);
  if(sprite)G.Q78Album.illustrate(el);
  return el;
 }
 function send(kind,tone,photo,tag,title,line,ms=3000){
  if(!playing()||U4.expanded||doc.hidden||doc.getElementById('print789'))return;
  if(current?.kind==='meteor'&&kind!=='meteor')return;
  clear();
  const el=card(doc.body,'wire790',tone,photo,tag,title,line,ms);
  el.dataset.news=kind;
  current={el,kind,room:Q4.spec};
  expiry=setTimeout(clear,ms);
 }
 function meteor(phase,reward,seconds){
  if(phase==='fall')send('meteor','fire790','meteor','Đài 444  /  Khẩn','Sao Băng Xé Trời','Săn trong '+seconds+' giây · +'+reward+' xu',2050);
  if(phase==='won')send('meteor','gold790','meteor','Săn thành công','Bắt được sao!','Đã nhận +'+reward+' xu',2500);
  if(phase==='fled')send('meteor','','meteor','Hết giờ săn','Sao đã vụt qua','Tiếp tục hợp đồng',2500);
 }
 // Đợt phục kích được quyết định khi dựng phòng. Chờ dựng xong mới báo.
 function route(id,bonus){
  const room=Q4.spec;
  queueMicrotask(()=>{
   if(room!==Q4.spec)return;
   const prize=' · +'+bonus+' xu nếu thắng';
   switch(id){
    case 'hunters':send('route','fire790','pounce','Phục kích','Thợ săn trở mặt','Có 2 con đang chờ sẵn!');break;
    case 'drain':send('route','fire790','pounce','Đường cống','Có phục kích!','Nghe tiếng chân dưới cống');break;
    case 'radio':send('route','','assets/npc-tin.webp','Bắt sóng 04:44','“Đừng tin tiếng rao.”','+35 biến hình'+prize);break;
    case 'rescue':send('route','','sos','Đã đưa ra khỏi hẻm','Cứu được cư dân','+15 HP'+prize);break;
    case 'shadow':send('route','gold790','assets/q444/foe-mai.png','Đã hạ dị thể hiếm','Mai Sắt dị biến','+'+bonus+' xu nếu thắng kèo');break;
   }
  });
 }
 Q4.onEnter.push((room,i)=>{
  clear();
  const c=ldContract;
  if(i!==0||!c)return;
  queueMicrotask(()=>{
   if(room!==Q4.spec||ldContract!==c||current||!playing())return;
   const n=ldNPC(c.npc);
   send('contract','gold790',portrait(n),'Đã nhận kèo  /  Hạng '+c.rank,n.name,c.subtitle||c.title,2600);
  });
 });
 function island(dlg,s){
  const stage=dlg.querySelector('.l72scene'),e=s.journal.at(-1);
  if(!stage||!e)return;
  const d=G.Q72Days,who=({job:d.jobs,hero:d.heroes,local:d.locals})[e.kind]?.[e.index];
  const ms=2750;
  let el;
  if(who){
   const count=s.bonds[e.kind+e.index];
   const foot=e.signed?'Giữ hẹn · +1 manh mối':e.missed?'Lỡ hẹn với '+e.missed:
    'Lần gặp thứ '+count+(e.choice==='bond'||count===2?' · +1 tiếng tăm':'');
   el=card(stage,'bond790',e.signed?'gold790':'',who.face,'Thân tình +1',who.name,foot,ms);
  }else if(e.kind==='mix'){
   const m=s.mix;
   el=card(stage,'bond790','gold790','assets/npc-tin.webp','Đã thu  /  Đài 444',d.tracks[m.track].title,
    m.witness?'Có lời chứng · '+m.witness:'Chờ phát sóng Chủ nhật',ms);
  }
  if(el)setTimeout(()=>el.remove(),ms);
 }
 function trust(c,before,after){
  const p=[...doc.querySelectorAll('#dialog p')].find(node=>node.textContent.startsWith('Tin cậy '));
  if(!p)return;
  const n=ldNPC(c.npc),end='/10',text=p.textContent;
  const tail=text.slice(text.indexOf(end)+end.length);
  p.classList.add('trust790');
  p.style.setProperty('--old790',before/10);
  p.style.setProperty('--new790',after/10);
  p.innerHTML='<img alt=""><span><strong></strong><b></b><i aria-hidden="true"></i><small></small></span>';
  p.querySelector('img').src=portrait(n);
  p.querySelector('strong').textContent=n.name;
  p.querySelector('b').textContent='Tin cậy +'+(after-before)+' · '+after+'/10';
  const deal=LD_LOCATIONS.some(l=>l.npc===c.npc&&l.cost>0)?' · Giảm 15% tại quầy của khách':'';
  p.querySelector('small').textContent=[before<3&&after>=3?'Mở tin mật'+deal:'',tail.replace(/^ · /,'')].filter(Boolean).join(' · ');
 }
 const finish=ldComplete;
 ldComplete=function(){
  clear();
  const c=ldContract,old=c&&ldTrust(c.npc);
  const result=finish.apply(this,arguments);
  if(c&&mode==='end'&&ldTrust(c.npc)>old)trust(c,old,ldTrust(c.npc));
  return result;
 };
 G.Q79News=Object.freeze({meteor,route,island,clear,showing:k=>current?.kind===k});
})();
