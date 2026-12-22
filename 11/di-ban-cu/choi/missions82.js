// One desk for the real calendar, permanent gifts and each leader's two keys.
(()=>{
 'use strict';
 const G=globalThis,D=document,P=G.Q82,C=G.Q82Combat,hero=i=>G.Q75.unlocked(i);
 const by=id=>D.getElementById(id),book=D.createElement('dialog');
 const tabs={day:'Hôm nay',week:'Tuần',prizes:'Phần thưởng',skills:'Chiêu',hunt:'Tiêu bản',film:'Phim'};
 const ids=Object.keys(P.hunts),count=()=>ids.filter(P.got).length;
 const cast=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol'];
 const full=['human-idle.png','motion/dung-idle.webp','motion/linh-idle.webp','duo72/thien.idle.webp','duo72/khang.idle.webp','ghost/idle.webp'];
 const weeklyOutfit='ben-cang';
 const cuts=['ban71/z2a','ghost/thuthiem','xuan-ve','ban71/z0a','film69/b3'];
 const glyph={
  kill:'M4 3l5 2 9 10-3 3L5 8zM14 19l5-5m-2 3 4 4M20 3l-4 2-3 3M4 21l6-6m-5-1 5 5',
  win:'M3 7h18v14H3zM8 7V3h8v4M3 12h18M10 12v3h4v-3',
  gem:'M3 9l5-6h8l5 6-9 12zM3 9h18M8 3l4 6 4-6M12 9v12',
  scan:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  skill:'M14 2 4 14h7l-1 8 10-13h-7z',
  mark:'M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0M12 1v6m0 10v6M1 12h6m10 0h6m-10 0h2',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
  check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5 5 19',
  gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C3 9 5 1 9 4Q12 6 12 9M12 9C21 9 19 1 15 4Q12 6 12 9',
  coin:'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9 9h6v6H9z',
  moon:'M20 15A9 9 0 1 1 9 4a8 8 0 0 0 11 11z',next:'M8 4l8 8-8 8',prev:'M16 4l-8 8 8 8',
  replay:'M3 4v6h6M3 10a9 9 0 1 1 1 8',roll:'M4 5v14l10-7zM18 5v14',stop:'M5 5h14v14H5z'
 };
 const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="'+glyph[k]+'"/></svg>';
 G.Q82Glyph=icon;
 const btn=(id,label,cls='',off=false,attrs='')=>'<button type="button" data-do="'+id+'" class="'+cls+'" '+(off?'disabled ':'')+attrs+'>'+label+'</button>';
 const face=i=>'<img src="'+portraitURL72(i)+'" alt="">';
 const actor=(i,cls='')=>'<img class="actor82 '+cls+'" alt="" src="'+((i===3&&G.Q995Jet?.standee())||'assets/'+full[i])+'">';
 const art=id=>id==='mom'?'<img alt="" src="assets/boss.png">':'<canvas width="320" height="320" data-frame788="'+P.hunts[id].art+'" aria-hidden="true"></canvas>';
 const beast='bao-luc-va-nghe-thuat';
 const preview=id=>'<canvas data-look82="'+id+'" width="'+(id===beast?420:250)+'" height="370" aria-hidden="true"></canvas>';
 const meter=(n,m)=>'<i class="track82" aria-hidden="true"><i style="width:'+Math.min(100,100*n/m)+'%"></i></i>';
 const label=(a,b)=>'<div class="label82"><b>'+a+'</b><span>'+b+'</span></div>';
 const action=(id,title,disabled=false)=>btn(id,title+(disabled?'':icon('next')),'go82',disabled);
 const hint={win:'Ra cổng cuối để nhận thưởng.',gem:'Nhặt tinh thể sáng dọc đường.',kill:'Tính quái hạ được trong hợp đồng.',scan:'Quét vật chứng hoặc lọ xanh.'};
 const next=()=>[2,1,3,4,5].find(i=>!hero(i));
 let pane='day',lead=0,specimen='hoa',prize='',owner=0,returnTo=null;
 book.id='missions82';book.setAttribute('aria-labelledby','title82');
 book.innerHTML='<header><h2 id="title82">Nhiệm vụ</h2><span id="purse82"></span>'+btn('close',icon('close'),'close82',false,'aria-label="Đóng"')+'</header>'+
  '<nav aria-label="Sổ nhiệm vụ">'+Object.entries(tabs).map(([k,t])=>btn(k,t,'',false,'data-pane="'+k+'"')).join('')+'</nav>'+
  '<div class="spread82"></div><div role="status" class="note82"></div>';
 D.body.append(book);
 const desk=book.querySelector('.spread82'),note=book.querySelector('.note82');

 const banner=(tag,title,media,subtitle,cta='',extra='')=>'<aside class="cover82 '+extra+'"><div class="shot82">'+media+'</div>'+
  '<div class="caption82"><small>'+tag+'</small><h3>'+title+'</h3><p>'+subtitle+'</p>'+cta+'</div></aside>';
 const page=html=>'<section class="sheet82">'+html+'</section>';
 const credits=()=>Math.max(0,Math.min(cast.length,P.state.done)-P.used);
 const payout=r=>'+'+r.xu+' xu'+(r.xp?' · '+r.xp+' XP':'')+(r.cr?' · '+r.cr+' tinh thể':'');
 function quests(w){
  const list=w?P.weekRows():P.rows(),done=list.filter(o=>o.done).length;
  const port=w&&P.outfit(weeklyOutfit),acc=G.Q77Acc;
  const full=done===3,chest=w?P.weekChest:acc.CHEST;
  const nextStep=!full?action('play','Đánh nhanh'):P.buyable(lead)?action('skills','Mở chiêu I'):
   !w&&P.weekRows().some(o=>!o.done)?action('week','Việc tuần'):action('prizes','Trang phục');
  const cover=w?banner('Trang phục · '+port.rarity,port.name,preview(weeklyOutfit),port.owned?'Đã có trong tủ đồ của Duy.':port.goal+'<br>'+port.steps,action('look0','Xem trang phục')):
   !hero(2)?banner('Mở nhân vật','Hẹn Phương Linh',actor(0,'duy82')+actor(2,'linh82'),G.Q82Date.status(),action('date','Hẹn đi chơi'),'meet82'):
   banner('Đội Xuân Về',cast[lead],actor(lead),P.hasSecond(lead)?'Cả hai ô chiêu đã mở.':P.buyable(lead)?'Đã đủ điều kiện mở chiêu thứ hai.':credits()&&LD.coins<P.price?'Còn thiếu '+(P.price-LD.coins)+' xu để mở chiêu I.':'Làm nhiệm vụ để mở chiêu thứ hai.',action('skills','Xếp chiêu'));
  return cover+page(label(w?'Tuần này':'Việc hôm nay',w?'0h thứ Hai · giờ máy':'0h mỗi ngày · giờ máy')+
   '<div class="list82">'+list.map(o=>'<article class="order82 '+(o.done?'done82':'')+'"><i>'+icon(o.done?'check':o.k)+'</i>'+
    '<div><strong>'+o.t+'</strong><p>'+(o.hint||hint[o.k])+'</p>'+meter(o.have,o.n)+'</div>'+
    '<div class="amount82"><b>'+(o.done?'Đã nhận':o.have+'/'+o.n)+'</b><small>'+payout(w?o:acc.ORDER_PAY)+'</small></div></article>').join('')+'</div>'+
    '<div class="chest82 '+(full?'done82':'')+'">'+icon('gift')+'<div><b>'+(full?'Đã nhận thưởng':(w?'Thưởng tuần':'Thưởng ngày')+' · '+done+'/3')+'</b><p>'+payout(chest)+'</p></div>'+
    nextStep+'</div>');
 }
 const captains=[0,1,2,3,4,5];
 const tally=list=>list.filter(row=>row.owned).length+'/'+list.length;
 function prizes(){
  // The wardrobe and this page read the same requirements. Only the selection
  // lives in this dialog, never a second copy of a player's rewards.
  const all=P.outfits(),of=i=>all.filter(o=>o.hero===i),list=of(owner);
  const team=prize==='team',h=next(),i=h??2;
  const shown=list.find(o=>o.id===prize)||list.find(o=>!o.owned)||list[0];
  if(!team)prize=shown.id;
  const {rarity,name,goal,have,need,owned,unit,tone}=shown;
  const progress=owned?(hero(owner)?'Đã mở vĩnh viễn':'Đã nhận · Cần mở '+cast[owner]):shown.steps||have+'/'+need+' '+unit;
  const cover=team?banner('Đồng đội · '+(h==null?'6/6':G.Q75.progress(i)),h==null?'Đủ 6 thành viên':cast[i],actor(i),
   h==null?'Cả đội đã sẵn sàng.':G.Q75.condition(i),h===2?action('date','Hẹn đi chơi'):action('team','Xem đội'),'dossier85'):
   banner(cast[owner]+' · '+rarity,name,preview(shown.id),goal,
    '<div class="progress85">'+icon(owned?'check':'lock')+progress+meter(have,need)+'</div>'+
    action('p-preview',owned&&hero(owner)?'Mở tủ đồ':'Xem thử'),'dossier85');
  const strip=captains.map((j,k)=>btn('p-hero-'+j,face(j)+'<span>'+['Duy','Dũng','Linh','Thiện','Khang','Dacol'][k]+'<small>'+tally(of(j))+'</small></span>',
   '',false,'aria-label="'+cast[j]+' · Đã mở '+tally(of(j))+'" aria-pressed="'+(j===owner)+'"')).join('');
  const cards=list.map(o=>btn('p-id-'+o.id,preview(o.id)+'<b>'+o.name+'</b><small>'+o.rarity+'</small>'+
    '<span>'+icon(o.owned?'check':'lock')+(o.owned?'Đã mở':o.have+'/'+o.need)+'</span>',
    'coat85'+(o.owned?' earned85':''),false,'style="--tint85:'+o.tone+'" aria-pressed="'+(o.id===prize)+'" '+
    'aria-label="'+o.name+' · '+o.rarity+' · '+(o.owned?'Đã mở':o.have+'/'+o.need)+'"')).join('');
  const profile=list.length<4?'<div class="profile85">'+actor(owner)+'<div><b>'+cast[owner]+'</b><p>'+
    (hero(owner)?chars[owner].role:G.Q75.condition(owner))+'</p></div></div>':'';
  const links=btn('p-team',icon('gift')+'Đồng đội · '+G.Q75.count+'/6','',false,'aria-pressed="'+team+'"')+
   btn('skills',icon('skill')+'Chiêu thứ hai · '+P.used+'/6');
  desk.style.setProperty('--glow85',team?'#f79767':tone);
  return cover+'<section class="rack85"><div class="owners85">'+strip+'</div>'+
   '<div class="coats85" data-count="'+list.length+'">'+cards+profile+'</div><div class="links85">'+links+'</div></section>';
 }
 function crew(){
  return '<div class="cast82">'+cast.map((name,i)=>btn('hero'+i,face(i)+(!hero(i)?icon('lock'):''),'',false,'aria-label="'+name+(hero(i)?'':' · Chưa mở')+'" aria-pressed="'+(lead===i)+'"')).join('')+'</div>';
 }
 function skills(){
  const joined=hero(lead),both=P.hasSecond(lead),ready=P.buyable(lead),earned=P.state.done>P.used;
  const advice=both?'Có thể dùng cả hai chiêu.':!earned?'Làm thêm 1 nhiệm vụ ngày hoặc tuần.':LD.coins<P.price?'Còn thiếu '+(P.price-LD.coins)+' xu.':'Đủ điều kiện mở chiêu thứ hai.';
  const body=[0,1].map(j=>{
   const id=P.equipped(lead,j),item=C.samples[id],locked=!joined||j===1&&!both;
   const swap=j===1&&(lead===1||lead===2)&&P.equipped(lead,0)&&both;
   return '<article class="order82 slot82 '+(locked?'lock82':'')+'"><i>'+(locked?icon('lock'):j?'I':'U')+'</i><div><small>Ô '+(j+1)+(locked?' · Khóa':id?' · '+P.hunts[id].name:swap?' · Tự đổi sau khi dùng':' · Mặc định')+'</small>'+
   '<strong>'+(item?.name||(swap?lead===1?'Triệu hồi dị thể':'Dùng tinh thể':C.base(lead,j)))+'</strong></div>'+
   (locked?'':btn(id?'clear':'hunt',id?'Gỡ mẫu':'Thay','mini82'))+'</article>';
  }).join('');
  return banner('Bộ chiêu',cast[lead],actor(lead),joined?advice:G.Q75.condition(lead),
   !joined&&lead===2?action('date','Hẹn đi chơi'):'')+
   page(label('Chọn nhân vật',joined?(both?'2/2 ô':'1/2 ô'):'Chưa gia nhập')+crew()+
    '<div class="list82">'+body+'</div><div class="chest82"><div>'+
    (!joined?'<b>Chưa mở nhân vật</b><p>'+G.Q75.progress(lead)+'</p>':both?'<b>Tiêu bản hiếm</b><p>Thay tối đa 1 chiêu.</p>':
     '<b>Còn '+credits()+' lượt mở</b><p>1 việc ngày hoặc tuần = 1 lượt.</p>')+
     '</div>'+(!joined?action('team','Xem đội'):both?action('hunt','Chọn mẫu'):action('unlock','Mở · '+P.price+' xu',!ready))+'</div>');
 }
 function hunt(){
  const id=specimen,t=P.hunts[id],item=C.samples[id],owned=P.got(id),n=P.state.hunts[id],worn=P.state.gear[lead]?.id===id;
  const repeat=owned&&!P.skin('trang-non')&&n<10*t.n;
  const cover=banner('Tiêu bản đặc biệt · '+t.rank,t.name,art(id),repeat?'Đã lưu · Mẫu tiếp theo '+(n%t.n)+'/'+t.n:owned?'Đã lưu vĩnh viễn':t.how,
   owned?'':meter(n,t.n)+'<small>'+n+' / '+t.n+'</small>','beast82');
  const strip='<div class="types82">'+ids.map(k=>btn('beast-'+k,art(k)+'<span>'+P.hunts[k].rank+'</span>'+ (P.got(k)?icon('check'):''),
    '',false,'aria-label="'+P.hunts[k].name+'" aria-pressed="'+(id===k)+'"')).join('')+'</div>';
  let options;
  if(owned){
   options='<div class="wear82">'+btn('skills',face(lead)+cast[lead]+' ›','who82')+
    (!hero(lead)?btn('skills','Đổi người','mini82'):[0,1].map(j=>btn(P.equipped(lead,j)===id?'clear':'put'+j,
     P.equipped(lead,j)===id?'Gỡ ô '+(j+1):j&&!P.hasSecond(lead)?icon('lock')+' Ô 2':'Gắn ô '+(j+1),'mini82',j===1&&!P.hasSecond(lead))).join(''))+'</div>';
  }else{
   const fixed=['mom','randen','thanchet'].includes(id);
   options='<div class="chest82"><div><b>'+t.where+'</b><p>'+(fixed?'Từ hạng A có thể nhận kèo S.':'Chỉ tính trong hợp đồng.')+'</p></div>'+
    (fixed?action('target','Săn hạng S',ldRank()<5):action('play','Nhận kèo'))+'</div>';
  }
  return cover+page(label('Bộ sưu tập',count()+' / '+ids.length+' loài')+strip+
   '<div class="effect82"><small>'+item.cost+' EN　·　Hồi '+item.cd+' giây</small><h3>'+item.name+'</h3><p>'+item.desc+'</p></div>'+options);
 }
 const foot=()=>pane==='prizes'?'Trang phục · '+tally(P.outfits())+' đã mở · Đủ điều kiện sẽ tự nhận.':
  pane==='day'||pane==='week'?'Làm hợp đồng · Tự nhận quà'+(P.used<cast.length?' · '+credits()+' lượt mở ô I':''):
  ({skills:'Mở riêng cho từng người. Chiêu đã mở được giữ vĩnh viễn.',hunt:'Mỗi người gắn 1 mẫu. Gỡ ra để lấy lại chiêu gốc.'})[pane];
 // Đài 444 is an opt-in edit of the footage. Browsing a tape never fires a
 // combat cue, advances the calendar or writes to the player's save.
 const chapters=['Mở ca','Truy đuổi','Quá tải','Sau trận'];
 const source=['Xác Thiên Thần','Quá Tải tại TXN ĐXN','Xác Thiên Thần × Quá Tải tại TXN ĐXN'];
 const reels=[
  ['morning','Bình minh','DẬY ĐI!',0],
  ['wire','Dò sóng','BẮT ĐƯỢC TÍN HIỆU!',2],
  ['route','Tấm bản đồ','ĐI ĐƯỜNG NÀY!',0],
  ['departure','Rời bến','LÊN ĐƯỜNG!',2],
  ['trace','Dấu vết đầu tiên','THẤY DẤU RỒI!',0],
  ['watch','Trong bóng tối','NÓ ĐANG RÌNH!',0],
  ['pursuit','Bám đuôi','CÓ ĐUÔI!',0],
  ['horde','Vỡ trận','BẦY QUÁI ẬP TỚI',0],
  ['fever','Liên hoàn','CHÁY MÁY!',2],
  ['danger','Hấp hối','RÁNG THỞ!',0],
  ['pulse','Nhịp máu','TIM ĐẬP DỒN',2],
  ['transform','Hóa quái','QUÁ TẢI!',2],
  ['meteor','Sao băng','ĐỪNG BUÔNG TAY.',1],
  ['boss','Đánh thức','NÓ DẬY RỒI.',1],
  ['embers','Cuồng nộ','NÓ NỔI ĐIÊN!',0],
  ['escape','Thoát vây','ĐƯỜNG THÔNG RỒI!',0],
  ['victory','Sống sót','CÒN SỐNG.',0],
  ['night','Phố lên đèn','ĐÊM XUỐNG RỒI',2],
  ['stage','Sân khấu','LÊN ĐÈN!',1],
  ['memory','Hồi ức','HẸN GẶP LẠI.',0]
 ];
 const num=n=>String(n+1).padStart(2,'0');
 const arrow=(id,key,label)=>btn(id,icon(key),'',false,'aria-label="'+label+'" title="'+label+'"');
 const studio=()=>'<section class="deck84" aria-label="Đài 444"><div class="freq84">Đài 444<i></i><span></span></div>'+
  '<div class="window84"><div class="tube84" aria-hidden="true"></div></div>'+
  '<div class="transport84">'+arrow('t-prev','prev','Cảnh trước')+btn('t-back',icon('replay')+'Xem lại')+
  arrow('t-next','next','Cảnh tiếp theo')+btn('t-auto','')+'</div></section>'+
  '<section class="chapters84" aria-label="Chọn cảnh"><div class="chapter84">'+arrow('t-left','prev','Hồi trước')+
  '<h3></h3>'+arrow('t-right','next','Hồi tiếp theo')+'</div>'+
  Array.from({length:5},(_,i)=>btn('t-go'+i,'<span></span><strong></strong><i></i>')).join('')+'</section>';
 let index=0,automatic=false,timer=0,detach=null,serial=0;
 const onAir=()=>book.open&&pane==='film';
 function eject(){
  ++serial;clearTimeout(timer);detach?.();detach=null;
 }
 function setAuto(enabled){
  automatic=enabled;
  const button=desk.querySelector('[data-do="t-auto"]');
  button.setAttribute('aria-pressed',String(enabled));
  button.innerHTML=enabled?icon('stop')+'Tắt tự phát':icon('roll')+'Xem liền';
 }
 function tune(n){
  eject();
  index=(n+reels.length)%reels.length;
  const chapter=Math.floor(index/5),[key,title,caption,credit]=reels[index];
  const ticket=serial,host=desk.querySelector('.tube84');
  desk.querySelector('.freq84 span').textContent=num(index)+' / '+reels.length;
  desk.querySelector('.chapter84 h3').textContent='Hồi '+(chapter+1)+' · '+chapters[chapter];
  desk.querySelectorAll('.chapters84 > button').forEach((row,j)=>{
   const i=chapter*5+j;
   row.querySelector('span').textContent=num(i);
   row.querySelector('strong').textContent=reels[i][1];
   row.setAttribute('aria-pressed',String(index===i));
  });
  note.textContent='Dựng từ '+source[credit];
  desk.classList.add('running84');
  function onEnd(){
   if(ticket!==serial||!onAir())return;
   desk.classList.remove('running84');
   if(!automatic)return;
   if(index===reels.length-1||D.hidden){setAuto(false);return}
   timer=setTimeout(()=>{if(ticket===serial&&automatic&&onAir()&&!D.hidden)tune(index+1)},450);
  }
  if(!G.Q84Film){host.textContent='Chưa tải được phim.';setAuto(false);onEnd();return}
  detach=G.Q84Film.mount(host,{key,tag:title.toUpperCase(),caption,manual:true,hold:true,onEnd});
 }
 function selectTape(code){
  if(code==='t-auto'){
   clearTimeout(timer);setAuto(!automatic);
   if(automatic)tune(index===reels.length-1?0:index);
  }else if(code==='t-left'||code==='t-right')tune(5*Math.floor(index/5)+(code==='t-left'?-5:5));
  else if(code.startsWith('t-go'))tune(5*Math.floor(index/5)+Number(code.at(-1)));
  else tune(index+(code==='t-next'?1:code==='t-prev'?-1:0));
 }
 D.addEventListener('visibilitychange',()=>{
  if(D.hidden&&automatic&&onAir()){clearTimeout(timer);setAuto(false)}
 });
 function render(message='',focus=''){
  if(!book.open)return;
  eject();automatic=false;
  book.dataset.page=pane;
  by('purse82').innerHTML=icon('coin')+LD.coins+' xu';
  for(const b of book.querySelectorAll('[data-pane]'))b.setAttribute('aria-pressed',String(b.dataset.pane===pane));
  if(pane==='film'){
   desk.innerHTML=studio();setAuto(false);note.classList.remove('good82');tune(index);
   book.querySelector('[data-pane="film"]').focus({preventScroll:true});return;
  }
  desk.classList.remove('running84');
  desk.style.setProperty('--street82','url(assets/'+cuts[Object.keys(tabs).indexOf(pane)]+'.webp)');
  desk.innerHTML=pane==='prizes'?prizes():pane==='skills'?skills():pane==='hunt'?hunt():quests(pane==='week');
  for(const cv of desk.querySelectorAll('[data-look82]'))G.Q444Skins.rewardPreview?.(cv,cv.dataset.look82,cv.dataset.look82===beast||cv.dataset.look82==='thien-menh-anh-hung'||cv.dataset.look82==='khong-ngay-tro-ve'||cv.dataset.look82==='en-sieu-thanh');
  G.Q78Album?.illustrate(desk);
  note.textContent=P.storageError?'Máy hết chỗ lưu. Chưa ghi được thay đổi.':message||foot();
  note.classList.toggle('good82',!!message);
  const target=[...book.querySelectorAll('button:enabled')].find(b=>b.dataset.do===focus);
  (target||book.querySelector('[data-pane="'+pane+'"]')).focus({preventScroll:true});
 }
 function open(where='day',i=chosen){
  if(!P.resting()||book.open||D.querySelector('dialog[open]'))return false;
  returnTo=D.activeElement;clearKeys();G.Q77Acc.tick();P.refresh();
  lead=hero(i)?i:0;pane=Object.hasOwn(tabs,where)?where:'day';
  specimen=P.state.gear[lead]?.id||ids.find(P.got)||ids[0];prize='';owner=captains.includes(lead)?lead:0;
  book.showModal();render();return true;
 }
 function changed(){
  D.body.classList.toggle('ready82',cast.some((_,i)=>P.buyable(i)));
  if(book.open&&!onAir())render();
 }
 function act(code){
  if(!book.open)return;
  if(onAir()&&code.startsWith('t-'))return selectTape(code);
  const exit=fn=>{book.close();clearKeys();fn()};
  if(code==='close')return book.close();
  if(code==='date')return exit(()=>G.Q82Date.open());
  if(code==='team')return exit(()=>selectHero());
  if(code==='play')return exit(()=>{audioStart();if(mode==='menu')G.Q60Quick.launch();else ldBoard(true)});
  if(code==='target'&&ldRank()>=5&&['mom','randen','thanchet'].includes(specimen)){
   return exit(()=>{
    audioStart();
    const c=specimen==='mom'?ldMake('S',0,S_CONTRACTS.find(x=>x[8]&&x[0].includes('Mồm Cống'))):
     G.Q4B.contract(specimen==='randen'?2:8,6);
    ldBrief(c);
   });
  }
  if(code==='look0')return exit(()=>G.Q444Skins.open(weeklyOutfit));
  if(code==='p-preview'){
   if(mode==='hq')return exit(()=>G.Q444Skins.open(prize));
   return G.Q444Skins.open(prize);
  }
  let msg='';
  if(Object.hasOwn(tabs,code))pane=code;
  if(code.startsWith('hero'))lead=+code.at(-1);
  if(code.startsWith('p-hero-')){owner=Number(code.slice(7));prize=''}
  if(code.startsWith('p-id-'))prize=code.slice(5);
  if(code==='p-team')prize='team';
  if(code.startsWith('beast-'))specimen=code.slice(6);
  if(code==='unlock'&&P.unlock(lead)){
   msg='Đã mở '+C.base(lead,1)+' cho '+cast[lead]+'.';G.Q59Sound?.play('bell');
  }
  if(code==='clear'&&P.equip(lead,P.state.gear[lead]?.slot,null))msg='Đã gỡ tiêu bản. Chiêu gốc đã trở lại.';
  if(code.startsWith('put')&&P.equip(lead,+code.at(-1),specimen)){
   msg='Đã gắn '+C.samples[specimen].name+' cho '+cast[lead]+'.';pane='skills';G.Q59Sound?.play('bell');
  }
  render(msg,code);
 }
 book.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b&&!b.disabled)act(b.dataset.do)});
 book.addEventListener('close',()=>{
  if(book.open)return;
  eject();automatic=false;
  clearKeys();if(!D.querySelector('dialog[open]')&&returnTo?.isConnected)returnTo.focus({preventScroll:true});
 });

 G.Q82UI=Object.freeze({open,changed});changed();
})();
