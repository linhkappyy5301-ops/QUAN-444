// Phường Rỉ Sét · 15 optional investigations, with rewards saved in the active account.
(()=>{
'use strict';
if(!document.defaultView)return;
const rows=`Rạp Bóng Đôi|Chị Hồng Soát Vé|Nhện Âm Bản|Tơ giăng kín màn chiếu.|Tơ chỉ hiện ở khung có ghế trống.|Dừng ở khung ghế trống|Chiếu tiếp đoạn kết|Cách khống chế · Dừng ở khung ghế trống|Vé hàng ghế 4
Giặt Ủi Bờ Bao|Chú Lộc Khăn Bông|Hàm Xả Vải|Bọt phủ kín lồng giặt.|Độ ẩm càng cao, bọt càng nhiều.|Vắt kiệt bằng tay|Xả thêm một lượt|Cách khống chế · Vắt kiệt bằng tay|Cúc xà cừ
Đài Vọng Tinh|Bé Su Sao Chổi|Đồng Tử Nhật Thực|Chấm đen giữa ảnh mặt trời.|Tín hiệu lọt qua thấu kính ngoài.|Đậy vật kính lớn|Che mắt người quan sát|Cách khống chế · Đậy vật kính lớn|Mảnh kính tím
Thủy Sinh Ba Ngăn|Đạt Cá Dĩa|Cá Đèn Sỏi|Sỏi phát sáng ở ba bể cá.|Cả ba bể dùng chung một nguồn sáng.|Chắn sáng giữa các bể|Thả thêm sỏi|Cách khống chế · Chắn sáng giữa các bể|Sỏi phát quang
Miếu Nhang Vòng|Sơ Diệp|Khói Mượn Mặt|Mặt người hiện trong khói.|Cột khói chỉ đứng vững khi lặng gió.|Mở hai cửa đối diện|Khép kín cửa miếu|Cách khống chế · Mở hai cửa đối diện|Chuỗi hạt sứ
Bưu Cục Không Số|Tấn Phát Thư|Phong Bì Hút Giọng|Phong bì rung khi có âm thanh.|Đọc địa chỉ khiến âm lượng tăng.|Đóng dấu hoàn thư|Đọc to tên người nhận|Cách khống chế · Đóng dấu hoàn thư|Tem ngược
Hớt Tóc Hai Gương|Bác Râu Kẽm|Cò Kéo Song Sinh|Hai chiếc kéo chuyển động đối xứng.|Dị thể nhân đôi giữa hai mặt gương.|Xoay một gương vào tường|Lau sáng cả hai|Cách khống chế · Xoay một gương vào tường|Răng lược bạc
Tiệm Giờ Dư|Ông Quý Lên Cót|Rết Kim Phút|Mỗi phút xuất hiện thêm một đốt.|Kim dài điều khiển số đốt.|Tháo kim phút|Tháo kim giờ|Cách khống chế · Tháo kim phút|Bánh răng thứ 13
Vườn Treo Cô Út|Út Mầm|Lan Bắt Bóng|Hoa chỉ mọc trong bóng người.|Bóng càng dài, hoa càng khỏe.|Rọi đèn từ trên xuống|Hạ đèn sát mặt đất|Cách khống chế · Rọi đèn từ trên xuống|Hạt lan đen
Phòng Hát Số Âm|Hạ Nhung|Hổ Mang Hú Rít|Tiếng rít lan qua dây micro.|Âm thanh từ loa dội ngược vào đầu thu.|Xoay loa khỏi micro|Tăng âm lượng loa|Cách khống chế · Xoay loa khỏi micro|Đầu jack đồng
Trạm Lặn Bến Chìm|Kình Mũ Đồng|Neo Hà Bám|Hà bám chặt dây neo.|Lực căng càng lớn, hà bám càng chắc.|Nhả tời một nhịp|Siết tời hết cỡ|Cách khống chế · Nhả tời một nhịp|Móc neo con
Đội Chữa Cháy Kênh Câm|Đội phó Trâm|Trụ Nước Khát|Trụ cứu hỏa phình to.|Áp lực nước nuôi dị thể.|Khóa van cấp|Bơm thêm nước|Cách khống chế · Khóa van cấp|Khóa van đỏ
Áo Cưới Mưa Hồng|Lụa Cắt May|Cô Dâu Chưa Thử Áo|Váy cưới tự di chuyển.|Sợi chỉ sát sàn kéo cả bộ váy.|Tháo đường viền chân váy|Siết dây lưng|Cách khống chế · Tháo đường viền chân váy|Kim ghim ngọc
Lò Lân Hẻm Trúc|Bảo Địa|Lân Ăn Phách|Đầu lân rung theo trống.|Tiếng thứ ba kích hoạt cú vồ.|Đánh hai nhịp rồi nghỉ|Đánh đủ ba tiếng|Cách khống chế · Đánh hai nhịp rồi nghỉ|Chuông lân
Đĩa Than Mặt B|DJ Mực|Nhím Rãnh Đĩa|Đĩa nhạc lặp một câu.|Kim mắc ở vòng rãnh cuối.|Nhấc kim khỏi rãnh|Tăng tốc bàn xoay|Cách khống chế · Nhấc kim khỏi rãnh|Nhãn đĩa 444`.split('\n').map(s=>s.split('|'));
const extra=['Ảo thuật gia Kha','Bà Bông Đan Len','Gió Bánh Xe','Thầy Dò Âm','Mận Múa Rối'];
const clue=['Giữ nguyên khung đó.', 'Làm khô mà không cấp nước.', 'Chặn ánh sáng trước khi vào ống.', 'Ngắt ánh sáng nối các bể.', 'Tạo luồng gió xuyên qua phòng.', 'Trả về nơi gửi, giữ im lặng.', 'Cắt đường phản chiếu.', 'Vô hiệu hóa kim dài.', 'Làm bóng ngắn tối đa.', 'Đổi hướng phát âm.', 'Chùng dây trong chốc lát.', 'Ngắt nguồn nước.', 'Gỡ chỉ ở mép dưới.', 'Ngắt nhịp trước tiếng thứ ba.', 'Ngắt tiếp xúc giữa đĩa và kim.'];
const G=globalThis,D=document;
const gifts=[
 ['Máu nóng','Tự hạ quái thường hồi 4 HP','#ff9b89'],
 ['Mưa đá','Mỗi 4 đòn trúng quái thường, đóng băng 1 giây','#8fdaff'],
 ['Tụ điện','Mỗi lần lướt hoàn 6 EN','#a6f4bf']
];
const milestones=[1500,2000,2500,3000,4400];
const valid=n=>Number.isInteger(n)&&n>=0&&n<rows.length;
const validGift=n=>Number.isInteger(n)&&n>=0&&n<gifts.length;
const old=LD.hem78,done=new Set(Array.isArray(old?.done)?old.done.filter(valid):[]);
const save=LD.hem78={v:1,done:[...done],next:validGift(old?.next)?old.next:null,
 best:Number.isInteger(old?.best)&&old.best>=0&&old.best<=done.size?old.best:0};
// The coins and unique evidence always land in the same profile write.
function record(i){
 if(done.has(i))return 0;
 done.add(i);save.done=[...done];
 const amount=done.size%3===0?milestones[done.size/3-1]:0;
 LD.coins+=amount;ldSave();return amount
}
const artURL=k=>'assets/hem77/'+k+'.webp';
const badge=n=>String(n+1).padStart(2,'0');
const make=(tag,id,parent=D.body)=>{const e=D.createElement(tag);e.id=id;parent.appendChild(e);return e};
const box=make('dialog','h77');
box.setAttribute('aria-label','Sổ vật chứng');
let idx=0,room=null,prior='',page='story',flip=false,bonus=0,chosenGift=null;
let run=null,route=[],gridStart=0;
const compact=matchMedia('(orientation:portrait), (max-height:480px)');
compact.addEventListener?.('change',()=>{if(box.open&&page==='all'){gridStart=idx;render()}});
// Shuffle each group separately. Even when only one case remains it is offered first.
function shuffled(list){
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list
}
const newFirst=()=>shuffled(rows.map((_,i)=>i).filter(i=>!done.has(i))).concat(shuffled([...done]));
const nextCase=(i,delta=1)=>{
 for(let k=1;k<=rows.length;k++){
  const n=(i+delta*k+rows.length)%rows.length;
  if(!done.has(n)||done.size===rows.length)return n
 }
 return i
};
const playing=()=>run&&ldAccepted&&!ldRewarded&&ldContract===run.contract&&!G.Q59Tap?.active&&!G.Q444StreetHub?.active;
const has=n=>mode==='play'&&playing()&&run.gift===n&&party[active]?.hp>0;
const float=(txt,color)=>Q4J.num(player.x,player.y,86,txt,color,true);
G.Q78Hem=Object.freeze({
 offer,
 dash(){
  if(!has(2))return;
  const c=party[active];c.energy=Math.min(100,c.energy+6);float('+6 EN',gifts[2][2])
 },
 get active(){return playing()?run.gift:null}
});
const strike=hitEnemy;
hitEnemy=function(foe,damage,own=true){
 const hp=foe?.hp,wasAlive=own&&hp>0&&!foe.dead&&foe!==boss;
 const result=strike.apply(this,arguments);
 if(!wasAlive||!(foe.hp<hp))return result;
 if(has(0)&&foe.dead){
  const c=party[active],gain=Math.min(4,c.maxhp-c.hp);
  if(gain>0){c.hp+=gain;float('+'+Math.round(gain)+' HP',gifts[0][2])}
 }else if(has(1)&&++run.hits>=4){
  run.hits=0;
  // A finishing blow sends the ice to a nearby survivor instead of a corpse.
  const target=foe.dead?enemies.find(a=>!a.dead&&a!==boss&&a.hp>0&&dist(foe,a)<156&&!a.lwSpawn):foe;
  if(target){
   target.frozen=Math.max(target.frozen||0,1);target.stun=Math.max(target.stun||0,1);
   ring(target.x,target.y,gifts[1][2],48,.3);Q4J.num(target.x,target.y,70,'MƯA ĐÁ',gifts[1][2],true)
  }else run.hits=3
 }
 return result
};
Q4.onEnter.push((s,i)=>{
 D.querySelector('#route786 #perks77')?.remove();
 room=null;
 if(i===0)run=null;
 if(!ldAccepted||!ldContract||s?.practice||s?.do99||s?.arena999||s?.gate22||ldContract.gate22||boss?.gate22||
    (s?.boss&&Q4.plan.length===1)||G.Q59Tap?.active||G.Q444StreetHub?.active)return;
 if(i===0){
  route=newFirst();run={contract:ldContract,gift:save.next,hits:0,found:0};
  if(save.next!==null){save.next=null;ldSave()}
 }
 if(!playing()||!valid(route[i]))return;
 room={i:route[i],s,paid:false,pick:null,call:run.gift!==null};
});
const settle=ldComplete;
ldComplete=function(win){
 const r=playing()?run:null,before=LD.completed;
 // A player already on the exit can finish before the clear flag's first frame.
 if(r&&win&&ldReady())collectEvidence();
 const out=settle.apply(this,arguments);
 if(r&&ldRewarded){
  const grade=$('dialog').querySelector('.a5gradeR');
  if(grade&&room?.paid&&LD.completed>before&&q4Final()&&!boss?.gate22)
   grade.parentElement.after(perkRow(room,true));
  run=null;room=null;
  if(grade&&(r.found||done.size||save.next!==null)){
   const tail=save.next!==null?'Kèo tới · '+gifts[save.next][0]:goalText();
   const info=D.createElement('span');info.className='alleyResult78';
   info.textContent='Vật chứng '+done.size+'/15'+(r.found?' · +'+r.found+' mới':'')+'　'+tail;
   grade.appendChild(info)
  }
 }
 return out
};
function resetPage(n){idx=n;flip=Math.random()<.5;page='story';bonus=0;chosenGift=null}
function show(n){
 if(box.open||D.querySelector('dialog[open]'))return;
 prior=mode;mode='case77';clearKeys();u4Cancel();
 resetPage(n);render();box.showModal()
}
function close(){
 if(!box.open)return;
 box.close();mode=prior;clearKeys();last=0;
 if(mode==='menu')ldBuildMenu();
}
box.oncancel=e=>{e.preventDefault();close()};
const btn=(id,t,attr='')=>'<button type="button" data-a="'+id+'" '+attr+'>'+t+'</button>';
const art=(k,txt,action)=>btn(action,'<img alt="" src="'+artURL(k)+'"><span>'+txt+'</span>',
 'class="piece '+k[0]+(page===action?' sel':'')+'"');
const goalText=()=>done.size===15?'Đủ bộ vật chứng':'Thêm '+(3-done.size%3)+' vật chứng · +'+milestones[Math.floor(done.size/3)]+' xu';
function strip(){
 const count=done.size===15?3:done.size%3;
 return '<div class="trail78"><span class="marks78" aria-hidden="true">'+[0,1,2].map(i=>'<i class="'+(count>i?'on':'')+'"></i>').join('')+'</span>'+
  '<span>'+goalText()+'</span><b>'+(bonus?'+'+bonus+' xu':done.has(idx)&&page!=='all'?'✓ Đã phá án':'')+'</b></div>'
}
function atlas(){
 const small=compact.matches,limit=small?6:15;
 gridStart=small?Math.floor(Math.min(gridStart,14)/limit)*limit:0;
 const part=rows.slice(gridStart,gridStart+limit);
 const grid=part.map((v,k)=>{
  const i=gridStart+k;
  return btn(i,'<img alt="" src="'+artURL('b'+i)+'"><span>'+(done.has(i)?'✓ ':badge(i)+' ')+v[0]+'</span>'+(done.has(i)?'<small>'+v[8]+'</small>':''),done.has(i)?'class="solved"':'')
 }).join('');
 return '<div class="grid77">'+grid+'</div>'+(small?'<div class="pager78">'+btn('back','‹ Trước')+'<span>'+ (1+gridStart/6)+' / 3</span>'+btn('more','Sau ›')+'</div>':'')
}
// After three investigations, replay the evidence as a shuffled night shift.
// Only the best number of correct identifications persists. No costs or timer.
let calls=[],score=0,options=[],lead=0,missed=false;
function newCall(){
 const answer=calls[score];
 options=shuffled([answer,...shuffled(calls.filter(i=>i!==answer)).slice(0,2)]);
 lead=Math.random()<.5?3:4;page='calls'
}
function shift(){
 if(page==='report'){
  const id=missed?calls[score]:calls.at(-1);
  const title=missed?'Dị thể vừa rồi là '+rows[id][2]:'Đã nhận diện đủ '+calls.length+' dị thể!';
  return '<div class="receipt78"><img alt="" src="'+artURL('m'+id)+'"><div><strong>'+title+'</strong><p>'+
   (missed?rows[id][7]:'Hoàn tất lượt nhận diện.')+
   '</p></div></div><div class="label78">Trực đêm · '+score+'/'+calls.length+' đúng　/　Kỷ lục '+save.best+'</div>'+
   '<div class="actions78">'+btn('all','Sổ hẻm')+btn('shift','Trực lại ↻')+'</div>'
 }
 const r=rows[calls[score]];
 return '<div class="receipt78"><img src="'+artURL('n'+calls[score])+'" alt=""><div><strong>'+r[1]+'</strong><p>'+r[lead]+'</p></div></div>'+
  '<div class="label78" aria-live="polite">Cuộc gọi '+(score+1)+'/'+calls.length+' · Dị thể nào đang ở đó?</div>'+
  '<div class="suspects78">'+options.map(i=>art('m'+i,rows[i][2],'pick'+i)).join('')+'</div>'
}
function reward(r){
 const picked=chosenGift!==null;
 const line=picked?gifts[chosenGift][0]+' · Đã giữ cho kèo tới':'Chọn 1 trợ lực cho kèo tới';
 const choices=gifts.map(([name,desc,color],i)=>btn('gift'+i,'<b>'+name+'</b><small>'+desc+'</small>',
  'style="--ink:'+color+'" aria-pressed="'+(chosenGift===i)+'"'+(picked?' disabled':''))).join('');
 return '<div class="claim78"><div class="receipt78"><img src="'+artURL('m'+idx)+'" alt=""><div><strong>✓ '+r[8]+'</strong><p>'+r[7]+'</p></div></div>'+
  '<div class="label78" role="status">'+line+'</div><div class="gifts78">'+choices+'</div><div class="actions78">'+
  btn('next',done.size===15?'Xem hẻm khác':'Hẻm chưa khám phá →')+btn('play','Đánh nhanh')+'</div></div>'
}
function render(){
 const r=rows[idx],x=idx%5,choices=[btn('ok',r[5]),btn('bad',r[6])];
 if(flip)choices.reverse();
 let text=r[3],actions=btn('talk','Hỏi '+r[1])+btn('solve','Đọc dấu vết');
 if(page==='talk'){text=r[4];actions=btn('hint','Hỏi '+extra[x])+btn('solve','Đối phó')}
 if(page==='hint'){text=extra[x]+' · '+clue[idx];actions=btn('talk','Hỏi lại')+btn('solve','Đối phó')}
 if(page==='solve'){text='Chọn cách khống chế '+r[2]+'.';actions=choices.join('')}
 if(page==='bad'){text='Chưa được rồi. '+clue[idx];actions=btn('talk','Xem gợi ý')+btn('solve','Thử lại')}
 const deck=page==='all',ok=page==='ok',onShift=page==='calls'||page==='report';
 if(onShift){
  box.innerHTML='<div class="hwrap"><div class="htop">'+btn('all','‹ Sổ hẻm')+'<span>TRỰC ĐÊM　/　'+score+' ĐÚNG</span>'+btn('close','Đóng ×')+'</div>'+shift()+'</div>';
  box.scrollTop=0;return
 }
 const middle=deck?(done.size>=3?btn('shift','Trực đêm · Kỷ lục '+save.best):'<span>3 vụ mở Trực đêm</span>'):
  done.size>=3&&save.next===null?btn('shift','Trực đêm'):
  '<span>'+(save.next!==null?'Kèo tới · '+gifts[save.next][0]:'PHƯỜNG RỈ SÉT　/　'+badge(idx))+'</span>';
 const top=btn(deck?'story':'all',deck?'‹ Trở lại':'Sổ hẻm · '+done.size+'/15')+
  middle+btn('close','Đóng ×');
 const content=deck?atlas():ok?reward(r):
  '<div class="cast77">'+art('b'+idx,r[0],'story')+art('n'+idx,r[1],'talk')+art('n'+(15+x),extra[x],'hint')+art('m'+idx,r[2],'solve')+'</div><div class="talk77"><p aria-live="polite">'+text+'</p><div class="acts77">'+btn('prev','‹','aria-label="Hẻm trước"')+actions+btn('next','›','aria-label="Hẻm sau"')+'</div></div>';
 box.innerHTML='<div class="hwrap"><div class="htop">'+top+'</div>'+strip()+content+'</div>';
 box.scrollTop=0
}
box.onclick=e=>{
 const a=e.target.closest('button')?.dataset.a;if(!a||!box.open)return;
 if(a==='close')return close();
 if(a==='play'){close();$('life72Open').click();return}
 if(a==='shift'&&done.size>=3){
  calls=shuffled([...done]);score=0;missed=false;newCall()
 }else if(page==='calls'&&a.startsWith('pick')){
  missed=+a.slice(4)!==calls[score];
  if(!missed&&++score>save.best){save.best=score;ldSave()}
  sound(missed?156:550+score*22,.1,'sine',.036);
  if(missed||score===calls.length)page='report';else newCall()
 }else if(a==='all'){page='all';bonus=0;gridStart=idx}
 else if(a==='more'||a==='back'){gridStart=(gridStart+(a==='more'?6:12))%18}
 else if(a==='next'||a==='prev'||/^\d+$/.test(a)){
  resetPage(a==='next'?(page==='ok'?nextCase(idx):(idx+1)%15):a==='prev'?(idx+14)%15:+a)
 }else if(/^gift[0-2]$/.test(a)){
  if(page!=='ok'||chosenGift!==null)return;
  chosenGift=+a.slice(-1);
  save.next=chosenGift;ldSave();
  sound(880,.09,'sine',.03)
 }else if(a==='ok'){
  if(page!=='solve')return;
  page='ok';bonus=record(idx);
  sound(bonus?988:659,.12,'sine',.04)
 }else page=a;
 render()
};
G.addEventListener('keydown',e=>{
 if(!box.open)return;
 e.stopImmediatePropagation();
 if(e.key==='Escape'){e.preventDefault();close()}
},true);
G.Q77Hem=Object.freeze({
 get count(){return done.size+'/'+rows.length},
 open(){if(mode==='menu')show(Math.max(0,rows.findIndex((_,i)=>!done.has(i))))}
});
// Award evidence independently of the perk and the route. A fork can reopen.
function collectEvidence(){
 if(!room||room.s!==Q4.spec||room.paid||!playing()||boss?.gate22)return;
 room.paid=true;
 if(!done.has(room.i))run.found++;
 room.bonus=record(room.i)
}
function offer(fork){
 if(mode!=='route786'||q4Final()||!q4StageClear())return;
 collectEvidence();
 if(room?.paid&&room.s===Q4.spec&&playing()&&!boss?.gate22)
  fork.querySelector('footer').before(perkRow(room,false))
}
function perkRow(source,final){
 const perks=D.createElement('div'),pick=source.pick;
 perks.id='perks77';perks.setAttribute('role','group');
 const info=rows[source.i][8]+' · '+done.size+'/15'+(source.bonus?' · +'+source.bonus+' xu':'');
 const label=final?'Trợ lực kèo tới':'Trợ lực tùy chọn';
 const brief=['Hạ quái +4 HP','4 đòn đóng băng','Lướt +6 EN'];
 perks.setAttribute('aria-label',label);
 perks.innerHTML='<div role="status"><span>'+info+'</span><b>'+label+'</b></div>'+
  gifts.map(([name,desc,color],i)=>'<button type="button" id="perk77_'+i+'" data-gift="'+i+'" title="'+desc+
   '" aria-label="'+name+' · '+desc+'" style="--ink:'+color+'" aria-pressed="false"><b>'+name+'</b><span>'+brief[i]+'</span></button>').join('');
 // Keep the same element so that the summary's pager can hide and restore it.
 function selected(i){
  perks.querySelector('div>b').textContent='Đã chọn '+gifts[i][0];
  for(const b of perks.querySelectorAll('button')){
   b.disabled=true;b.setAttribute('aria-pressed',String(+b.dataset.gift===i))
  }
 }
 if(pick!==null)selected(pick);
 perks.onclick=e=>{
  const b=e.target.closest('button[data-gift]');
  if(!b||b.disabled||!perks.isConnected||source.pick!==null)return;
  const i=+b.dataset.gift;
  if(!validGift(i))return;
  if(final){
   if(mode!=='end'||!ldRewarded)return;
   save.next=i;ldSave()
  }else{
   if(mode!=='route786'||source!==room||!playing()||!perks.closest('dialog[open]'))return;
   run.gift=i;run.hits=0
  }
  source.pick=i;selected(i);
  sound(880,.09,'sine',.03)
 };
 return perks
}
function sync(){
 if(room&&!room.paid&&Q4.clear&&mode==='play')collectEvidence();
 if(room?.call&&mode==='play'&&playing()&&Q4.fade<=0){
  room.call=false;const g=gifts[run.gift];if(g)float(g[0].toUpperCase(),g[2])
 }
}
const tick=update;update=function(){if(box.open)return;const result=tick.apply(this,arguments);sync();return result};
})();
