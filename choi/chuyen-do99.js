/* QUẬN 444 · Chuyến đò 0 giờ. Persistent side story, separate from the weekly cases.
 * Keep the 9.8 save namespace. A crossing never spends a shift, only the hunt does.
 */
(()=>{
 'use strict';
 const G=globalThis,D=document,$=id=>D.getElementById(id),art=G.QStreet99,snd=G.QBell99;
 const SAVE='qt444-chuyendo99',store=G.Q98Save.local;
 const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),touch=()=>matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
 const places=['Phố ốc Vĩnh Khánh','Bến Nhà Rồng','Bến bên kia','Tôn Đản','Hẻm cơ khí'];
 const short=['Chợ đêm','Bến hàng','Bến bên kia','Tôn Đản','Hẻm cơ khí'];
 const vista=[0,1,2,0,0],shrines=[-175,190,854,-175,-175];
 // A road on either edge, plus the ferry. The two rows of the old hub
 // remain connected even before the water crossing opens.
 const roads=[[3,1],[4,0],[1],[4,0],[1,3]];
 const gigs=[
  [-344,-58,132,'Gặp An đưa thư','Hỏi An','quest'],
  [435,-48,103,'Hỏi bé Mi đeo khăn đỏ','Hỏi Mi','quest'],
  [988,-52,68,'Ra bến Nhà Rồng','Ra bến','passage'],
  [190,-240,154,'Gõ chuông gọi đò','Vào miếu','shrine'],
  [947,-65,130,'Đón chuyến đò cuối','Lên đò','passage'],
  [260,-68,132,'Gặp An ở cửa cống B3','Nhận kèo','quest'],
  [630,-45,139,'Giao thư cho chú Bảy','Trao thư','quest'],
  [630,-45,139,'Nghe lại lời nhắn','Lời nhắn','service']
 ].map(([x,z,h,title,verb,marker],id)=>({x,z,h,title,verb,id,marker,main:true}));
 const locals=[
  [[1,-683,-97,'Cô Tư','rice'],[4,756,115,'Bạc','skin']],
  [[7,-653,-104,'Anh Đài','radio'],[9,-42,121,'Ông Sáu','gear']],
  [[5,-726,-104,'Bà ve chai','scrap']],
  [[3,-570,-99,'Hỏa','hq'],[1,240,-122,'Cô Tư','rice'],[6,648,120,'Bé Tí','kid']],
  [[8,-615,-112,'Tín Vá Vỏ','upgrade'],[10,307,76,'Dì Hạnh','gear'],[2,712,-90,'Ông Sáu','mechanic']]
 ];
 const label={rice:'Quán cơm',skin:'Trang phục',radio:'Trạm radio',gear:'Kho đồ',hq:'Trụ sở',upgrade:'Nâng cấp',kid:'Hỏi đường',mechanic:'Hỏi chuyện',scrap:'Hỏi chuyện',an:'Hỏi An',mi:'Hỏi Mi',bay:'Chú Bảy'};
 const streets=[0,3,4,1,2];
 const openZone=n=>streets.includes(n)&&(n!==2||s.stage>=5);
 function zone(n){
  if(n===1&&s.stage===2)s.stage=3;
  g.zone=n;g.area=vista[n];g.day=n!==2&&!(G.Q72Life.read().slot%2);
 }
 function stamp(){return (g.zone===2?'0 giờ':g.day?'Buổi sáng':'Buổi tối')+'  ·  '+places[g.zone]}
 function travel(n,at=0){
  if(!openZone(n))return;
  zone(n);h.x=at>0?-815:at<0?818:-874;h.z=32;h.dir=at<0?-1:1;g.cut=true;
  walk();fx('chime')
 }
 const boats=[
  [-60,99,'Bài tập làm văn của Mi, lớp Hai. “Ba con lái đò. Hễ ba về trễ, con gõ đũa vô chén cho ba nghe.”'],
  [-374,84,'Tờ báo mười năm trước. “Toàn bộ khách trên chuyến đò cuối đã vào bờ an toàn. Vẫn chưa tìm thấy người lái đò.”'],
  [-514,90,'Chữ của chú Bảy trên tấm vé cuối. “Bữa nay con Mi biết bơi rồi. Mai mốt chắc nó chèo đò giỏi hơn tui.”']
 ].map(([x,z,story],i)=>({x,z,story,extra:true,id:10+i}));
 const route=n=>n<3?0:n<5?1:2;
 let storageOK=true;
 function read(){
  let v;
  try{v=JSON.parse(store.getItem(SAVE))}catch{storageOK=false}
  if(!v||!Number.isInteger(v.stage)||v.stage<0||v.stage>7)v={stage:0};
  if(!Number.isInteger(v.area)||v.area<0||v.area>4||v.area===2&&v.stage<5)v.area=route(v.stage);
  v.found=(v.found|0)&7;v.ends=(v.ends|0)&3;
  v.x=Number.isFinite(v.x)?clamp(v.x,-1030,1040):-874;
  v.z=Number.isFinite(v.z)?clamp(v.z,-245,235):24;v.dir=v.dir===-1?-1:1;
  return v;
 }
 function write(v){try{store.setItem(SAVE,JSON.stringify(v))}catch{storageOK=false}}
 let root,g,h,s,fromMap,raf,last,nextStep,lines,done,axis,stick,previous,frameReady,failed,notes,near,sceneGen=0;
 const held=new Set(),count=()=>[1,2,4].filter(n=>s.found&n).length;
 const active=()=>!!root?.open;
 function save(){if(h&&s)write(Object.assign(s,{area:g.zone,x:h.x,z:h.z,dir:h.dir}))}
 function syncAudio(){if(D.hidden)last=0;snd.mute(!!mute);snd.pause(!active()||D.hidden)}
 function fx(name){if(!mute&&active()&&!D.hidden)snd.fx(name)}
 function stop(){
  held.clear();axis=[0,0];stick=null;
  if(h)h.running=false;
  if(g)g.dest=null;
  if($('doKnob'))$('doKnob').style.transform='';
 }
 function set(view){
  stop();g.view=view;root.dataset.view=view;
  if(view!=='talk')g.look=null;
  $('doCard').hidden=view!=='menu';
  $('doHUD').hidden=view!=='walk';
  $('do99Next').hidden=!['talk','intro'].includes(view);
  if(view!=='menu')$('doPaper').replaceChildren();
  if(view==='walk')$('doCanvas').focus({preventScroll:true});
 }
 function cast(){
  const here=g.zone,chapter=route(s.stage),onQuest=here===chapter;
  g.npcs=[];g.spots=[];
  // Ids 0–8 belong to story objectives. Everything else is available at will.
  if(onQuest)g.spots.push(g.goal=gigs[s.stage]);
  function regular(kind,x,z,height,name,key,index){
   g.npcs.push({kind,x,z,h:height,index});
   if(!onQuest||x!==g.goal.x||z!==g.goal.z)g.spots.push({marker:'service',x,z,h:height,id:key,name,verb:label[key]});
  }
  for(const [index,x,z,name,id] of locals[here])regular('citizen',x,z,index===6?96:132,name,id,index);
  if(here===0){
   regular('an',-344,-58,132,'An đưa thư','an');
   regular('mi',435,-48,103,'Bé Mi','mi');
  }
  if(here===1&&s.stage>=3)regular('an',742,-99,132,'An đưa thư','an');
  if(here===2){
   if(s.stage>=6)regular('bay',630,-45,139,'Chú Bảy','bay');
   else regular('an',260,-68,132,'An đưa thư','an');
  }
  g.shrine=onQuest&&s.stage===3?g.goal:{marker:'shrine',x:shrines[here],z:-240,h:154,id:'shrine',name:'Miếu',verb:'Vào miếu'};
  if(g.shrine!==g.goal||!onQuest)g.spots.push(g.shrine);
  if(here<3&&!(s.found&(1<<here)))g.spots.push(boats[here]);
  const gates=roads[here].map((to,i)=>({id:'gate',to,sign:i?1:-1,name:short[to],verb:'Qua '+short[to],x:i?988:-969,z:i?-52:33,h:65,marker:'passage',main:false}));
  if(here===1&&s.stage>=5)gates.push({id:'gate',to:2,sign:1,name:'Qua đò',verb:'Lên đò',x:905,z:142,h:65,marker:'passage',main:false});
  if(!onQuest){
   const direct=gates.find(p=>p.to===chapter)||gates.find(p=>roads[p.to].includes(chapter)||(chapter===2&&p.to===1))||gates[0];
   g.goal=direct;direct.main=true;direct.title='Đến '+short[direct.to];
  }
  for(const p of gates)if(!(onQuest&&((s.stage===2&&p.to===1)||(s.stage===4&&p.to===0))))g.spots.push(p);
  // No event sign after the hand-off. The journal and roads remain open.
  if(s.stage===7){
   g.goal.main=false;g.goal={id:'directory',title:'Dạo phố tự do',verb:'Bản đồ'};
  }
 }
 function hints(){
  const tips=touch()?['Kéo cần để đi. Chạm dấu ! để gặp An.','Thấy thuyền giấy thì chạm để đọc.','Chạm mũi tên để qua khu khác.']:['WASD di chuyển · Enter đi tới dấu !','Enter tới dấu ! · Đến gần thuyền giấy và nhấn E để đọc','Nhấn M xem đường · Enter đến bến'];
  const tip=$('doTip');tip.textContent=!storageOK?'Máy không lưu được tiến độ.':s.tipsOff?'':tips[s.stage]||'';
  tip.hidden=!tip.textContent;
 }
 function walk(stage=s.stage){
  s.stage=stage;cast();set('walk');hints();
  $('doPlace').textContent=stamp();$('doTitle').textContent=g.goal.title;
  $('doCount').textContent=count()+' / 3';
  $('do99Quest').setAttribute('aria-label',g.goal.title);
  near=undefined;proximity();save();
 }
 function intro(area,cross=false){
  zone(area);g.cut=true;h.x=-874;h.z=24;h.dir=1;cast();
  set('intro');g.intro=cross&&!g.reduce?-5.6:0;
  $('doPlaceIntro').textContent=places[area];$('doHour').textContent=(cross?'00:00':g.day?'SÁNG':'TỐI')+'    /    QUẬN 444';
  $('do99Next').classList.toggle('passage',g.intro<0);
  save();fx(cross?'splash':'chime');
 }
 function say(cards,cb,at=h){
  set('talk');g.look=at;lines=cards.slice();done=cb;advance();
 }
 function advance(){
  if(g.view==='intro'){g.cut=true;walk();return}
  if(g.view!=='talk')return;
  if(lines.length){
   const [who,msg]=lines.shift();
   $('doWho').textContent=who;$('doWords').textContent=msg;fx('page');
  }else{const cb=done;done=null;cb()}
 }
 function panel(tag,title,msg,options,back=()=>walk()){
  set('menu');previous=back;
  const card=$('doPaper');
  card.classList.remove('atlas991');card.innerHTML='<small></small><h2></h2><p></p><div></div>';
  card.querySelector('small').textContent=tag;card.querySelector('h2').textContent=title;
  card.querySelector('p').textContent=msg;
  for(const [id,label,act,note] of options){
   const b=D.createElement('button');b.type='button';b.textContent=label;
   b.dataset.do=id;if(note)b.dataset.note=note;
   b.onclick=()=>{if(!note)fx('select');act()};card.lastElementChild.appendChild(b);
  }
  card.scrollTop=0;card.querySelector('button')?.focus({preventScroll:true});
 }
 const back=['back','Trở lại',()=>walk()];
 function map(){
  const mark=n=>n===g.zone?'  ◆':n===(s.stage===2?1:route(s.stage))&&s.stage<7?'  !':'';
  const choices=streets.filter(openZone).map(n=>['area'+n,places[n]+mark(n),()=>{if(n===g.zone)walk();else travel(n)}]);
  panel(stamp(),'Bản đồ khu phố','Dấu ! chỉ nơi có việc. Chọn địa điểm để đi thẳng tới đó.',[
   ...choices,['shrine',G.Q72Life.prayed99()?'Miếu · Đã nhận lộc':'Miếu · Cầu bình an',()=>{walk();go(g.shrine)}],
   ['shops','Người quen & dịch vụ',directory],...(s.stage===7?[['replay','Săn lại hai thủy quái',hunt]]:[]),
   ['classic','Bốn khu phố · Bản đồ cũ',()=>{close(false);if(mode==='menu')ldHQ();G.Q444StreetHub.enterClassic()}],
   ['guide','Cách chơi',guide],back
  ]);
  $('doPaper').classList.add('atlas991');
 }
 function directory(){
  const shops=['rice','skin','radio','hq','upgrade','gear'];
  panel('Đảo Quận 444','Người quen','Chọn một địa chỉ để đến gặp người ở đó.',[
   ...shops.map(key=>{
    const area=streets.find(n=>locals[n].some(v=>v[4]===key));
    return [key,label[key]+' · '+short[area],()=>{travel(area);go(g.spots.find(p=>p.id===key))}];
   }),['places','Bản đồ',map],back],map);
  $('doPaper').classList.add('atlas991');
 }
 function guide(){
  panel('Sổ tay   /   Dạo phố','Chuyến đò 0 giờ',
   'Kéo cần, chạm đường hoặc dùng WASD. Dấu ! trên đầu người là việc mới. Mũi tên dẫn qua khu kế bên. Đến gần rồi nhấn E hoặc chạm biểu tượng.\n\nĐi phố và cầu bình an miễn lượt. Mỗi ngày nhận lộc một lần ở bất kỳ miếu nào. Muốn đi săn, xem mức máu quái trước khi vào trận.',
   [['tips',s.tipsOff?'Bật gợi ý':'Ẩn gợi ý',()=>{s.tipsOff=!s.tipsOff;walk()}],['hard',(G.QHard991.enabled?'Thử thách Huyền Thoại':'Tiêu chuẩn')+' · Đổi',()=>{G.QHard991.set(!G.QHard991.enabled);guide()}],['places','Bản đồ',map],back],map);
 }
 function localTalk(p){
  const lines={
   rice:'Ăn xong nhớ ghé phòng thu. Có bản thu với hai điểm tiếng tăm là đi diễn được. Kèo sau đánh mạnh hơn đó nghen!',
   kid:'Đi qua cái hẻm có tiếng hàn xì là tới chỗ anh Tín sửa đồ. Ghé miếu trước đi, hôm nay còn lộc đó.',
   radio:'…Tin từ Hội Thám Hiểm. Gom hai manh mối là đổi được kết vụ án. Đủ bốn, bà con mình có cơ hội tốt nhất tối Chủ nhật.',
   mechanic:'Để ý cái bóng dưới chân nó. Né ngang vệt sáng, đợi nó hụt đà rồi đánh một tràng cho bể giáp.',
   scrap:'Tui lượm đủ thứ dọc bến, trừ mấy cái thuyền giấy. Mở ra là nghe tiếng người ta kể chuyện.',
   an:s.stage>5?'Lá thư tới nơi chưa? Có người ngồi ở bến đợi lâu lắm rồi.':'Bé Mi ở đầu kia phố ốc đó. Có chi thì bấm vô dấu ! nghen.',
   mi:'Một tiếng trầm, một tiếng bổng, rồi về giữa. Gõ trúng nhịp đó là ba biết đường về.',
   bay:'Tui đi bao nhiêu bến, mà nhớ nhất cái quán ốc đầu đường.'
  };
  const service={skin:['Xem trang phục',()=>{ldHQ();G.Q444Skins.open(h.id)}],gear:['Mở kho',ldInventory],hq:['Về trụ sở',ldHQ],upgrade:['Vào xưởng',ldUpgrade]}[p.id];
  if(service){
   panel(places[g.zone],p.name,({skin:'Lựa bộ hợp gu đi. Mỗi bộ có một thử thách riêng.',gear:'Đồ đạc đội mình ở đây. Coi thiếu gì thì sắm trước khi xuống cống.',hq:'Cả đội đợi trong trụ sở. Về thay đội hình luôn hông?',upgrade:'Mới thay cái mỏ hàn. Đem thiết bị Sắt qua tui coi thử.'})[p.id],
    [['openService',service[0],()=>{close(false);service[1]()}],back]);return;
  }
  if(p.id==='radio')G.Q444Score?.radioOnce?.();
  say([[p.name,lines[p.id]||'Đi cẩn thận nghen!']],()=>walk(),p);
 }
 function atShrine(){
  const paid=G.Q72Life.prayed99();
  const ringing=g.zone===1&&s.stage===3;
  panel('Miếu   /   '+places[g.zone],'Bình an trên đường',paid?
   'Hôm nay đã nhận lộc. Sáng mai ghé lại nghen.':'Cầu bình an để nhận xu, tinh thể hoặc cả hai. Mỗi ngày trong game có một lượt chung cho các miếu.',
   [...(ringing?[['ring','Gõ chuông gọi đò',()=>{notes=[];puzzle()}]]:[]),['pray',paid?'Đã nhận lộc hôm nay':'Cầu nguyện bình an',()=>{
    const r=G.Q72Life.pray99();
    if(!r.ok){
     say([['Ông từ',r.reason==='claimed'?'Hôm nay con đã nhận lộc rồi.':'Chưa lưu được phần lộc này. Về đảo kiểm tra lại hồ sơ nghen.']],()=>walk(),g.shrine);return
    }
    fx('bell');
    const prize=[r.coins?'+'+r.coins+' xu':'',r.gems?'+'+r.gems+' tinh thể':''].filter(Boolean).join('  ·  ');
    say([['Lộc bình an   /   '+prize,'Một nén nhang cho người đi đường. Một nén cho người còn đợi. Lộc đã cất vào túi.']],()=>walk(),g.shrine);
   }],back]);
  const pray=$('doPaper').querySelector('[data-do=pray]');if(pray)pray.disabled=paid;
 }
 function memories(){
  const i=boats.findIndex((_,i)=>!(s.found&1<<i));
  const msg=boats.map((b,i)=>s.found&1<<i?b.story:'◇  '+places[i]).join('\n\n');
  const opts=[];
  if(i>=0&&openZone(i))opts.push(['search','Tìm thuyền ở '+places[i],()=>{
   if(i!==g.zone){zone(i);g.cut=true;h.x=-874;h.z=24}walk();go(boats[i])
  }]);
  panel('Ký ức   /   '+count()+' trên 3','Thuyền giấy',msg,opts.concat([back]));
 }
 function puzzle(err=false){
  const sequence=['low','high','mid'],names={low:'Trầm',mid:'Giữa',high:'Bổng'};
  const opts=['low','mid','high'].map(n=>[n,names[n],()=>{
   fx(n);
   if(n!==sequence[notes.length]){notes=[];puzzle(true);return}
   notes.push(n);if(notes.length<3){puzzle();return}
   say([['An','Có tiếng mái chèo! Mà… mình đâu có thấy ai chèo?']],()=>walk(4),g.goal);
  },n]);
  panel('Miếu ven sông   /   '+(notes.length+1)+' trên 3','Chuông gọi đò',
    (err?'Mi dặn gõ trầm, bổng, rồi về giữa.':'Còn nhớ ba tiếng Mi dặn không?')+'\n'+[0,1,2].map(i=>names[notes[i]]||'◇').join('     '),
    [...opts,back]);
 }
 function hunt(){
  const hard=G.QHard991.enabled;
  const lead=mode==='board'&&G.Q75.unlocked(chosen)?chosen:G.Q75.main;
  const lower=G.QRank992&&G.QRank992.ferryRank(lead)<ldRank();
  const warn=ldRank()===6&&G.QRank992&&!G.QRank992.progress(lead).max;
  panel('Kèo đặc biệt   /   1 buổi · 2 thủy quái','Dưới lòng bến',
   (lower?'Hạng A · Đội trưởng chọn 3 nhánh để mở kèo S.\n':warn?'Hạng S · Nên đủ 5 nhánh và Nâng cấp 5/5.\n':'')+
   'Hạ Cá Nuốt Chuông, xem manh mối rồi tìm Long Đò. Đưa thư cho chú Bảy khi nước rút.'+
   (hard?'\n\nThử thách Huyền Thoại. Đánh liên tiếp ba đòn vào cùng mục tiêu để phá giáp. Lướt đúng nhịp rồi phản đòn trong 2 giây.':'\n\n'+(touch()?'Giữ Đánh để ra đòn. Bấm Lướt tránh vùng đỏ.':'Giữ J để đánh. Nhấn K để lướt khỏi vùng đỏ.')),
   [['accept',lower?'Xuống B3 · Hạng A':'Xuống cống B3',launch],['hard',hard?'Chuyển về Tiêu chuẩn':'Bật Thử thách Huyền Thoại',()=>{G.QHard991.set(!hard);hunt()}],['later','Ở lại trên bến',()=>walk()]]);
 }
 function launch(){
  save();close(false);
  if(!['menu','board'].includes(mode))menu();
  if(G.QRun99?.start())return;
  if(mode==='board')menu();
  enter(true);
  panel('Bến bên kia','Chưa thể nhận kèo','Mốc truyện đã được giữ. Quay về đảo để kiểm tra lịch và hoàn tất buổi đang dở.',[['island','Về đảo',()=>close()],back]);
 }
 function decide(){
  panel('Bến bên kia   /   Lá thư của Mi','Chú muốn nhắn gì?',
   '“Nói với nó ba tới bến rồi. Mà khoan… nó còn giận ba hông?”',
   [['give','Dẫn chú về quán ốc',()=>finish(1)],['send','Gấp thư thành thuyền',()=>finish(2)],back]);
 }
 function finish(n){
  zone(n===1?0:1);g.cut=true;h.x=n===1?262:40;h.z=20;h.dir=1;
  if(n===1)g.npcs=[{kind:'bay',x:496,z:-42,h:140,dir:-1},{kind:'mi',x:393,z:-48,h:94}];
  else g.npcs=[{kind:'bay',x:212,z:-42,h:140,dir:-1}];
  say(n===1?[
   ['Chú Bảy','Mi! Sao con chưa vô nhà?'],
   ['Mi','Ba ngồi xuống đi. Tô ốc nguội con hâm lại được mà.'],
   ['An','Cái bóng đeo khăn đỏ vừa khít vào người cô chủ quán. Cổ ôm chú Bảy, tay còn cầm đôi đũa.']
  ]:[
   ['Chú Bảy','Ghi giùm tui mấy chữ. “Ba về tới bến rồi. Con ngủ ngon.”'],
   ['An','Thuyền trôi ngược nước, ghé đúng thềm quán ốc. Cô chủ quán áo đỏ cúi xuống nhặt.'],
   ['Mi','Ừa, con ngủ đây. Mai con tự chèo qua thăm ba.']
  ],()=>{
   s.ends|=n;s.stage=7;save();fx('win');
   panel('Chuyến đò 0 giờ   /   '+(s.ends===3?2:1)+' trong 2 kết',n===1?'Thêm một đôi đũa':'Ba tới bến rồi',
    (s.found===7?'Ba mảnh giấy ghép thành tấm ảnh. Chú Bảy ngồi rửa ốc. Mi kê chân lên ghế, tết tóc cho ba.':'Đêm nay, lần đầu sau mười năm, không còn tiếng gọi đò lúc nửa đêm.')+'\n\nThuyền giấy    '+count()+' / 3',
    [['back','Dạo phố tiếp',()=>walk()],['again','Nghe lời nhắn khác',()=>{zone(2);g.cut=true;h.x=526;walk();decide()}],['island','Trở về',()=>close()]]);
  },g.npcs[0]);
 }
 function interact(target){
  h.dir=target.x<h.x?-1:1;
  if(target.extra){
   s.found|=1<<g.area;save();fx('chime');cast();say([['Thuyền giấy    '+count()+' / 3',target.story]],()=>walk());return;
  }
  if(target.id==='gate'){travel(target.to,target.sign);return}
  if(target.marker==='service'&&target.id!==7){localTalk(target);return}
  if(target.marker==='shrine'){atShrine();return}
  switch(target.id){
   case 0:say([['An','Ê, bên Hội Thám Hiểm phải hông? Giao giùm tui lá thư này với.'],
    ['An','Người nhận là chú Bảy lái đò. Ở bến ai cũng nói chú mất tích mười năm rồi.'],
    ['An','Bé Mi nhờ gửi. Con bé đeo khăn quàng đỏ, đứng đợi bên quán ốc đó.']],()=>{
    panel('Sự kiện   /   Phố ốc Vĩnh Khánh','Chuyến đò 0 giờ','Nhận lá thư của Mi, tìm người lái đò mất tích. Chỉ tính một buổi khi xuống cống đánh hai thủy quái.',
     [['letter','Nhận đưa thư',()=>{fx('chime');walk(1)}],['later','Để lát nữa',()=>walk()]]);
   },target);break;
   case 1:say([['Bé Mi','Bữa đó ba chở hết khách vô bờ. Ba dặn con hâm tô ốc, lát ba về.'],
    ['Bé Mi','Mà con hâm hoài. Hâm tới lớn luôn rồi, ba chưa về nữa.'],
    ['Bé Mi','Qua miếu ở bến Nhà Rồng, nhớ gõ chuông giùm con. Trầm, bổng, rồi về giữa. Ba nghe là biết.']],()=>walk(2),target);break;
   case 2:s.stage=3;intro(1);break;

   case 4:s.stage=5;intro(2,true);break;
   case 5:say([['An','Đò qua tới đây rồi mà dưới chân mình còn tiếng chuông. Nghe kỹ đi.'],
    ['Giọng trong cống','Đủ khách rồi. Còn người lái… để lại đây.'],
    ['An','Tín bên đài vừa bắt được tín hiệu của chú Bảy dưới cống. Tui giữ đò, nhờ bên Hội kéo chú lên!']],hunt,target);break;
   case 6:say([['Chú Bảy','Cảm ơn nghen. Nó cứ gọi tên tui, làm tui quên mất giọng con Mi.'],
    ['Thư của Mi','Ba, con biết bơi rồi. Lần này ba cứ đứng yên. Để con qua đón ba.']],decide,target);break;
   case 7:decide();break;

  }
 }
 function go(p){
  if(g.view!=='walk'||!p)return;
  if(p.id==='directory'){map();return}
  const side=p.x<-850?1:p.x>830?-1:-(Math.sign(p.x-h.x)||1);
  g.dest={x:clamp(p.x+side*(p.extra?26:p.marker==='shrine'?48:102),-1030,1040),z:clamp(p.z+(p.extra?0:46),-245,235),spot:p};
 }
 function proximity(){
  let p=null,best=Infinity;
  for(const o of g.spots){
   const d=Math.hypot(h.x-o.x,(h.z-o.z)*.85);
   if(d<(o.extra?82:o.id==='gate'?72:128)&&d<best){p=o;best=d}
  }
  if(near!==p){near=p;$('doAct').textContent=p?(p.extra?'Nhặt thuyền':p.verb):s.stage===7?'Bản đồ':'Tới mục tiêu'}
 }
 function move(dt){
  const key=(a,b)=>+(held.has(a)||held.has(b));
  let x=key('d','arrowright')-key('a','arrowleft')+axis[0],z=key('s','arrowdown')-key('w','arrowup')+axis[1];
  if(x||z)g.dest=null;
  if(g.dest){
   const d=g.dest;x=d.x-h.x;z=d.z-h.z;
   if(Math.hypot(x,z)<Math.max(7,dt*320)){
    g.dest=null;h.x=d.x;h.z=d.z;h.running=false;
    if(d.spot)interact(d.spot);else proximity();return;
   }
  }
  const ox=h.x,oz=h.z,step=dt*295/Math.max(1,Math.hypot(x,z));
  h.x=clamp(h.x+step*x,-1030,1040);h.z=clamp(h.z+step*z,-245,235);
  if(Math.abs(x)>.07)h.dir=x>=0?1:-1;
  h.running=Math.abs(h.x-ox)+Math.abs(h.z-oz)>.001;
  if(h.running&&g.clock>nextStep){nextStep=g.clock+.218;fx('step')}
  proximity();
 }
 function animate(now){
  if(!active())return;
  // Travel in world time when rendering is slow, without letting a
  // suspended tab walk by itself. Manual inputs stay tightly bounded.
  const dt=Math.min(g.dest?.spot ? 0.32 : 0.12,Math.max(0,(now-(last||now))/1000));last=now;
  if(frameReady&&!D.hidden){
   g.clock+=dt;
   if(g.view==='intro'){
    g.intro+=dt;
    if(g.intro>=0)$('do99Next').classList.remove('passage');
    if(g.intro>=(g.reduce?.65:2.5))walk();
    }else if(g.view==='walk'){
    for(let left=dt;left>0&&g.view==='walk';left-=.05)move(Math.min(.05,left));
   }
   for(const npc of g.npcs)if(Math.abs(h.x-npc.x)>16)npc.dir=h.x<npc.x?-1:1;
   try{art.frame($('doCanvas'),g,dt);g.cut=false}
   catch(e){console.error(e);badArt()}
  }
  raf=requestAnimationFrame(animate);
 }
 function badArt(){
  failed=true;frameReady=false;
  panel('Quận 444','Cảnh chưa tải được','Mở lại game khi có mạng để tải cảnh. Bạn vẫn ghé được các khu phố cũ.',
   [['classic','Bốn khu phố',()=>{close(false);if(mode==='menu')ldHQ();G.Q444StreetHub.enterClassic()}],['home','Quay lại',()=>close()]],()=>close());
 }
 function bind(){
  const joy=$('doStick'),knob=$('doKnob'),deck=$('doCanvas');
  function setJoy(e){
   const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,
    k=Math.max(1,Math.hypot(dx,dy)),len=Math.min(r.width*.31,k);
   axis=k<6?[0,0]:[dx/k,dy/k];
   knob.style.transform='translate('+len*dx/k+'px,'+len*dy/k+'px)';
  }
  joy.onpointerdown=e=>{e.preventDefault();stick=e.pointerId;joy.setPointerCapture(stick);setJoy(e)};
  joy.onpointermove=e=>{if(stick===e.pointerId)setJoy(e)};
  joy.onlostpointercapture=joy.onpointercancel=joy.onpointerup=e=>{if(stick===e.pointerId){stick=null;axis=[0,0];knob.style.transform=''}};
  deck.onpointerdown=e=>{
   if(g.view!=='walk'||e.button!==0)return;
   const p=art.aim(deck,e.clientX,e.clientY);if(!p)return;
   if(p.spot)go(p.spot);else g.dest={x:clamp(p.x,-1030,1040),z:clamp(p.z,-245,235)};
  };
  $('do99Quest').onclick=()=>go(g.goal);$('doAct').onclick=()=>go(near||g.goal);
  $('doMem').onclick=memories;$('doMap').onclick=map;
  $('do99Next').onclick=advance;$('doTip').onclick=()=>{s.tipsOff=true;hints();save()};
  $('doExit').onclick=()=>close();
  root.oncancel=e=>{e.preventDefault();escape()};
  root.onpointerdown=()=>{if(!mute){syncAudio();snd.start()}};
 }
 function escape(){
  if(failed){close();return}
  if(g.view==='menu'){previous();return}
  if(g.view==='intro'||g.view==='talk'){walk();return}
  close();
 }
 function keyboard(e){
  if(!active()||e.altKey||e.metaKey||e.ctrlKey||e.key==='Tab')return;
  const k=e.key.toLowerCase();
  if(g.view==='menu'&&k!=='escape'){
   if(e.type==='keydown'&&k.startsWith('arrow')){
    const btns=[...$('doPaper').querySelectorAll('button')],i=btns.indexOf(D.activeElement);
    btns[(i+(k==='arrowup'||k==='arrowleft'?-1:1)+btns.length)%btns.length].focus();e.preventDefault();
   }
   e.stopImmediatePropagation();return;
  }
  e.preventDefault();e.stopImmediatePropagation();
  if(e.type==='keyup'){held.delete(k);return}
  if(e.repeat)return;
  if(k==='escape'){escape();return}
  const ok=['enter','e',' '].includes(k);
  if(ok&&D.activeElement?.matches('#doHUD button')&&D.activeElement.matches(':focus-visible')&&k!=='e'){D.activeElement.click();return}
  if(g.view==='walk'){
   if(ok)go(k==='enter'&&s.stage<7?g.goal:near||g.goal);
   else if(k==='m')map();
   else if(k==='?')guide();
   else held.add(k);
  }else if(ok)advance();
 }
 function enter(island=false){
  if(active())return true;
  if(mode==='hq'&&ldAccepted&&ldRewarded)ldResetMenu();
  if(ldAccepted||G.Q59Tap?.active||!art||!D.body||D.querySelector('dialog[open]'))return false;
  fromMap=island===true;
  clearKeys();s=read();const lead=mode==='board'&&G.Q75.unlocked(chosen)?chosen:G.Q75.main;
  h={x:s.x,z:s.z,dir:s.dir,running:false,id:lead};
  g={clock:0,area:s.area,hero:h,spots:[],npcs:[],view:'loading',cut:true,reduce:!!G.Q4J?.state?.reduce||matchMedia('(prefers-reduced-motion:reduce)').matches};
  zone(s.area);last=nextStep=0;frameReady=failed=false;
  root=D.createElement('dialog');root.id='do99';root.setAttribute('aria-label','Chuyến đò 0 giờ · Vào phố');
  root.innerHTML=`
   <canvas id="doCanvas" tabindex="-1" aria-label="Phố ven sông. Đi bằng WASD hoặc chạm mặt đường."></canvas>
   <div id="doHUD" hidden>
    <header><button id="doExit" aria-label="Quay lại" title="Quay lại (Esc)">‹</button>
    <button id="do99Quest"><small id="doPlace"></small><strong id="doTitle"></strong></button>
    <button id="doMem" aria-label="Ký ức thuyền giấy"><svg width="24" viewBox="0 0 40 24" fill="#ffdf9d"><path d="M1 9L15 13 21 1 26 11 39 7 30 22 10 22ZM16 14L28 20 34 11Z" fill-rule="evenodd"/></svg><span id="doCount"></span></button>
    <button id="doMap" data-do="places" aria-label="Bản đồ và bốn khu phố">Bản đồ</button></header>
    <div id="doStick" aria-hidden="true"><i id="doKnob"></i></div>
    <button id="doTip" title="Ẩn gợi ý"></button>
    <button id="doAct">Tới mục tiêu</button>
   </div>
   <button id="do99Next" hidden>
    <span id="doOpening"><small id="doHour"></small><b id="doPlaceIntro"></b><i>Chuyến đò 0 giờ</i></span>
    <span id="doLines"><b id="doWho"></b><span id="doWords"></span><small>Tiếp  ◆</small></span>
    <span id="doSkip">Bỏ qua  ›</span>
   </button>
   <section id="doCard" hidden><article id="doPaper"></article></section>
   <div id="doLoading">Đang lên đèn…</div>`;
  D.body.appendChild(root);root.showModal();bind();set('loading');syncAudio();if(!mute)snd.start();
  const generation=++sceneGen;
  art.ready.then(()=>{
   if(!active()||generation!==sceneGen)return;
   frameReady=true;
   if(g.view==='loading'){if(!s.started){s.started=true;intro(0)}else walk()}
  },()=>{if(active()&&generation===sceneGen)badArt()});
  raf=requestAnimationFrame(animate);return true;
 }
 function close(backToMap=true){
  if(!active())return;
  save();stop();clearKeys();cancelAnimationFrame(raf);sceneGen++;snd.pause(true);
  root.close();root.remove();root=null;
  if(backToMap&&fromMap&&mode==='menu')G.Q72Life.open(true);
 }
 function onResult(won){
  const v=read();
  if(won&&v.stage===5){
   Object.assign(v,{stage:6,area:2,x:218,z:22,dir:1});write(v);
   // Keep "Về đảo" (or the week summary) and the team picker. Replace
   // the HQ shortcut with the story destination only on this victory.
   const b=$('db1');
   if(b){
    b.textContent='TRAO THƯ';b.onclick=()=>{menu();enter(true)};
   }
  }
 }
 function invitation(){
  const v=read();
  return v.stage===6?'Trao thư':v.stage===7?'Dạo phố':v.stage===5?'Cống B3':v.started?'Đò 0 giờ':'Làm quen';
 }
 G.QDo99=Object.freeze({enter,close,releaseInput:stop,onResult,invitation,
  firstClue:()=>G.Q72Life.clue99(),get active(){return active()},
  get position(){return {x:h.x,y:h.z,z:h.z,zone:[1,3,3,0,2][g.zone],walking:h.running,remaining:g.dest?1:0}},
  get state(){return active()?{stage:s.stage,view:g.view,area:g.zone,found:s.found,hero:h.id}:read()},
  encounter:()=>G.QRun99?.encounter()||null
 });
 for(const k of ['keydown','keyup'])G.addEventListener(k,keyboard,true);
 G.addEventListener('blur',()=>{if(active()){stop();save()}});
 G.addEventListener('pagehide',()=>{if(active())save()});
 D.addEventListener('visibilitychange',()=>{if(active()){stop();syncAudio();save()}});
 // In combat the real HUD and boss tells keep priority over coaching.
 const lessons=[['attack','J','Giữ Đánh để đánh liên tục'],['dash','K','Lướt khỏi vùng đỏ trước khi nó sáng lên'],['tscan','E','Quét quái để ghi tiêu bản']];
 let tip,learned=0;
 function mark(id){
  if(!tip?.isConnected||id!==lessons[learned]?.[0])return;
  learned++;showTip();
 }
 function showTip(){
  const l=lessons[learned];
  if(!l){tip?.remove();return}
  tip.textContent=(touch()?'':l[1]+'  ·  ')+l[2]+'   ×';
 }
 for(const [id,key] of lessons){
  $(id)?.addEventListener('pointerdown',()=>mark(id),true);
  G.addEventListener('keydown',e=>{if(!e.repeat&&e.key.toUpperCase()===key)mark(id)},true);
 }
 let priorFight=false;
 setInterval(()=>{
  const activeRun=!!G.QRun99?.encounter();
  if(!activeRun){if(priorFight){tip?.remove();tip=null;priorFight=false}return}
  if(!priorFight){
   priorFight=true;const v=read();learned=v.trained||v.tipsOff?3:0;
  }
  if(learned===3){
   if(tip){tip.remove();tip=null;const v=read();v.trained=true;write(v)}
   return;
  }
  if(mode!=='play'||G.Q97Boss?.actor||D.querySelector('dialog[open]')){tip?.remove();return}
  if(!tip?.isConnected){
   tip=D.createElement('button');tip.id='doLesson';tip.title='Ẩn hướng dẫn';tip.onclick=()=>{learned=3;tip.remove()};
   showTip();D.body.appendChild(tip);
  }
 },260);
})();
