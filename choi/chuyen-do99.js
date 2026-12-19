/* QUẬN 444 · Chuyến đò 0 giờ. Persistent side story, separate from the weekly cases.
 * Keep the 9.8 save namespace. A crossing never spends a shift, only the hunt does.
 */
(()=>{
 'use strict';
 const G=globalThis,D=document,$=id=>D.getElementById(id),art=G.QStreet99,snd=G.QBell99;
 const SAVE='qt444-chuyendo99',store=G.Q98Save.local;
 const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),touch=()=>matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
 const places=['Phố ốc Vĩnh Khánh','Bến Nhà Rồng','Bến bên kia'],hours=['23:41','23:55','00:00'];
 const gigs=[
  [-344,-58,136,'Tìm An áo vàng','Hỏi An'],
  [435,-48,102,'Hỏi cô bé áo đỏ','Hỏi Mi'],
  [980,-30,46,'Ra bến Nhà Rồng','Ra bến'],
  [190,-218,190,'Gõ chuông gọi đò','Gõ chuông'],
  [947,-65,130,'Đón chuyến đò cuối','Lên đò'],
  [260,-68,172,'Tìm cửa cống B3','Nhận kèo'],
  [630,-45,139,'Giao thư cho chú Bảy','Trao thư'],
  [630,-45,139,'Nghe lại lời nhắn','Lời nhắn']
 ].map(([x,z,h,title,verb],id)=>({x,z,h,title,verb,id}));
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
  if(!Number.isInteger(v.area)||v.area<0||v.area>route(v.stage))v.area=route(v.stage);
  v.found=(v.found|0)&7;v.ends=(v.ends|0)&3;
  v.x=Number.isFinite(v.x)?clamp(v.x,-1030,1040):-874;
  v.z=Number.isFinite(v.z)?clamp(v.z,-161,140):24;v.dir=v.dir===-1?-1:1;
  return v;
 }
 function write(v){try{store.setItem(SAVE,JSON.stringify(v))}catch{storageOK=false}}
 let root,g,h,s,fromMap,raf,last,nextStep,lines,done,axis,stick,previous,frameReady,failed,notes,near,sceneGen=0;
 const held=new Set(),count=()=>[1,2,4].filter(n=>s.found&n).length;
 const active=()=>!!root?.open;
 function save(){if(h&&s)write(Object.assign(s,{area:g.area,x:h.x,z:h.z,dir:h.dir}))}
 function syncAudio(){snd.mute(!!mute);snd.pause(!active()||D.hidden)}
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
  const an={kind:'an',x:-344,z:-58,h:132},mi={kind:'mi',x:435,z:-48,h:94};
  const bay={kind:'bay',x:630,z:-45,h:138};
  g.npcs=g.area===0?[an,mi]:g.area===1?[{...an,x:812,z:-85}]:s.stage>=6?[bay]:[{...an,x:260,z:-68}];
  g.spots=[g.goal];if(!(s.found&(1<<g.area)))g.spots.push(boats[g.area]);
 }
 function hints(){
  const tips=touch()?['Kéo cần để đi. Chạm dấu vàng để tự tới chỗ An.','Chạm thuyền giấy ven đường để đọc ký ức.','Chạm tên mục tiêu để tự tìm đường.']:['WASD hoặc phím mũi tên để đi · Enter để đến chỗ An','Chạm thuyền giấy ven đường hoặc đến gần và nhấn E','Nhấn Enter để tự tìm đường đến bến.'];
  const tip=$('doTip');tip.textContent=!storageOK?'Máy không lưu được tiến độ.':s.tipsOff?'':tips[s.stage]||'';
  tip.hidden=!tip.textContent;
 }
 function walk(stage=s.stage){
  s.stage=stage;
  const home=route(stage)===g.area;
  g.goal=home?gigs[stage]:{...gigs[g.area===0?2:4],id:8,title:'Trở lại '+places[route(stage)]};
  cast();set('walk');hints();
  $('doPlace').textContent=places[g.area]+'  ·  '+hours[g.area];
  $('doTitle').textContent=g.goal.title;
  $('doCount').textContent=count()+' / 3';
  $('do99Quest').setAttribute('aria-label',g.goal.title);
  near=undefined;proximity();save();
 }
 function intro(area,cross=false){
  g.area=area;g.cut=true;h.x=-874;h.z=24;h.dir=1;g.goal=gigs[s.stage];cast();
  set('intro');g.intro=cross&&!g.reduce?-5.6:0;
  $('doPlaceIntro').textContent=places[area];$('doHour').textContent=hours[area]+'    /    QUẬN 444';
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
  card.innerHTML='<small></small><h2></h2><p></p><div></div>';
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
  const choices=places.map((p,n)=>[String(n),p+(n===g.area?'  ◆':''),()=>{
   if(g.area!==n){g.area=n;g.cut=true;h.x=-874;h.z=24;h.dir=1}walk()
  }]).slice(0,route(s.stage)+1);
  panel('Đảo Quận 444   /   Bản đồ','Đi đâu tiếp?',route(s.stage)<2?'Theo dấu vàng để mở thêm bến.':'Muốn đổi đội, ghé Trụ sở trên đảo.',[
   ...choices,...(s.stage===7?[['replay','Săn lại ba trùm · 1 buổi',hunt]]:[]),['classic','Bốn khu phố · Quán & cửa hàng',()=>{close(false);if(mode==='menu')ldHQ();G.Q444StreetHub.enterClassic()}],
   ['guide','Cách chơi',guide],back
  ]);
 }
 function guide(){
  panel('Sổ tay   /   Đêm trên bến','Chuyến đò 0 giờ',
   'Kéo cần, chạm mặt đường hoặc dùng WASD để đi. Chạm dấu vàng hoặc nhấn Enter để tự tới chỗ hẹn. Đến gần thuyền giấy rồi nhấn E để đọc ký ức.\n\nDạo phố không tốn lượt. Kèo săn ở bến bên kia tốn một buổi. Đánh bằng J, lướt bằng K, quét bằng E, tiến hóa bằng Q.',
   [['tips',s.tipsOff?'Bật gợi ý':'Ẩn gợi ý',()=>{s.tipsOff=!s.tipsOff;walk()}],['places','Bản đồ',map],back],map);
 }
 function memories(){
  const i=boats.findIndex((_,i)=>!(s.found&1<<i));
  const msg=boats.map((b,i)=>s.found&1<<i?b.story:'◇  '+places[i]).join('\n\n');
  const opts=[];
  if(i>=0&&i<=route(s.stage))opts.push(['search','Tìm thuyền ở '+places[i],()=>{
   if(i!==g.area){g.area=i;g.cut=true;h.x=-874;h.z=24}walk();go(boats[i])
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
    (err?'Tiếng chuông tắt rồi. Gõ lại từ đầu nghen.':'Mi dặn gõ trầm, bổng, rồi về giữa.')+'\n'+[0,1,2].map(i=>names[notes[i]]||'◇').join('     '),
    [...opts,back]);
 }
 function hunt(){
  panel('Kèo đặc biệt   /   1 buổi · 3 chặng','Dưới lòng bến',
   'Cá Nuốt Chuông giữ cửa cống B3. Long Đò chặn lối dưới gốc đa. Qua được hai con đó, coi chừng kẻ gọi đúng tên mình.\n\n'+(touch()?'Giữ Đánh để ra đòn. Bấm Lướt tránh vùng đỏ.':'Giữ J để đánh. Nhấn K để lướt khỏi vùng đỏ.'),
   [['accept','Xuống cống B3',launch],['later','Ở lại trên bến',()=>walk()]]);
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
  g.area=n===1?0:1;g.cut=true;h.x=n===1?262:40;h.z=20;h.dir=1;
  if(n===1)g.npcs=[{kind:'bay',x:496,z:-42,h:140,dir:-1},{kind:'mi',x:393,z:-48,h:94}];
  else g.npcs=[{kind:'bay',x:212,z:-42,h:140,dir:-1}];
  say(n===1?[
   ['Chú Bảy','Mi! Sao con chưa vô nhà?'],
   ['Mi','Ba ngồi xuống đi. Tô ốc nguội con hâm lại được mà.'],
   ['An','Cái bóng áo đỏ vừa khít vào người cô chủ quán. Cổ ôm chú Bảy, tay còn cầm đôi đũa.']
  ]:[
   ['Chú Bảy','Ghi giùm tui mấy chữ. “Ba về tới bến rồi. Con ngủ ngon.”'],
   ['An','Thuyền trôi ngược nước, ghé đúng thềm quán ốc. Cô chủ quán áo đỏ cúi xuống nhặt.'],
   ['Mi','Ừa, con ngủ đây. Mai con tự chèo qua thăm ba.']
  ],()=>{
   s.ends|=n;s.stage=7;save();fx('win');
   panel('Chuyến đò 0 giờ   /   '+(s.ends===3?2:1)+' trong 2 kết',n===1?'Thêm một đôi đũa':'Ba tới bến rồi',
    (s.found===7?'Ba mảnh giấy ghép thành tấm ảnh. Chú Bảy ngồi rửa ốc. Mi kê chân lên ghế, tết tóc cho ba.':'Đêm nay, lần đầu sau mười năm, không còn tiếng gọi đò lúc nửa đêm.')+'\n\nThuyền giấy    '+count()+' / 3',
    [['back','Dạo phố tiếp',()=>walk()],['again','Nghe lời nhắn khác',()=>{g.area=2;g.cut=true;h.x=526;walk();decide()}],['island','Trở về',()=>close()]]);
  },g.npcs[0]);
 }
 function interact(target){
  h.dir=target.x<h.x?-1:1;
  if(target.extra){
   s.found|=1<<g.area;save();fx('chime');cast();say([['Thuyền giấy    '+count()+' / 3',target.story]],()=>walk());return;
  }
  switch(target.id){
   case 0:say([['An','Ê, bên Hội Thám Hiểm phải hông? Giao giùm tui lá thư này với.'],
    ['An','Người nhận là chú Bảy lái đò. Ở bến ai cũng nói chú mất tích mười năm rồi.'],
    ['An','Con bé áo đỏ nhờ gửi. Nó đứng chờ bên quán ốc từ hồi chập tối.']],()=>walk(1),target);break;
   case 1:say([['Bé Mi','Bữa đó ba chở hết khách vô bờ. Ba dặn con hâm tô ốc, lát ba về.'],
    ['Bé Mi','Mà con hâm hoài. Hâm tới lớn luôn rồi, ba chưa về nữa.'],
    ['Bé Mi','Qua miếu ở bến Nhà Rồng, nhớ gõ chuông giùm con. Trầm, bổng, rồi về giữa. Ba nghe là biết.']],()=>walk(2),target);break;
   case 2:s.stage=3;intro(1);break;
   case 3:notes=[];puzzle();break;
   case 4:s.stage=5;intro(2,true);break;
   case 5:say([['An','Đò qua tới đây rồi mà dưới chân mình còn tiếng chuông. Nghe kỹ đi.'],
    ['Giọng trong cống','Đủ khách rồi. Còn người lái… để lại đây.'],
    ['An','Nó giữ chú Bảy dưới cống. Tui giữ đò, nhờ bên Hội xuống kéo chú lên!']],hunt,target);break;
   case 6:say([['Chú Bảy','Cảm ơn nghen. Nó cứ gọi tên tui, làm tui quên mất giọng con Mi.'],
    ['Thư của Mi','Ba, con biết bơi rồi. Lần này ba cứ đứng yên. Để con qua đón ba.']],decide,target);break;
   case 7:decide();break;
   case 8:g.area=route(s.stage);h.x=-874;h.z=24;g.cut=true;walk();break;
  }
 }
 function go(p){
  if(g.view!=='walk'||!p)return;
  const side=p.x<-850?1:p.x>830?-1:-(Math.sign(p.x-h.x)||1);
  g.dest={x:clamp(p.x+side*(p.extra?26:102),-1030,1040),z:clamp(p.z+(p.extra?0:46),-160,139),spot:p};
 }
 function proximity(){
  const p=g.spots.find(o=>Math.hypot(h.x-o.x,(h.z-o.z)*.74)<(o.extra?99:146))||null;
  if(near!==p){near=p;$('doAct').textContent=p?(p.extra?'Nhặt thuyền':p.verb):'Tới mục tiêu'}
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
  h.x=clamp(h.x+step*x,-1030,1040);h.z=clamp(h.z+step*z,-161,140);
  if(Math.abs(x)>.07)h.dir=x>=0?1:-1;
  h.running=Math.abs(h.x-ox)+Math.abs(h.z-oz)>.001;
  if(h.running&&g.clock>nextStep){nextStep=g.clock+.218;fx('step')}
  proximity();
 }
 function animate(now){
  if(!active())return;
  const dt=Math.min(.078,(now-(last||now))/1000);last=now;
  if(frameReady&&!D.hidden){
   g.clock+=dt;
   if(g.view==='intro'){
    g.intro+=dt;
    if(g.intro>=0)$('do99Next').classList.remove('passage');
    if(g.intro>=(g.reduce?.65:2.5))walk();
   }else if(g.view==='walk')move(dt);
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
   if(p.spot)go(p.spot);else g.dest={x:clamp(p.x,-1030,1040),z:clamp(p.z,-161,140)};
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
   if(ok)go(near||g.goal);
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
  last=nextStep=0;frameReady=failed=false;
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
  get active(){return active()},
  get position(){return {x:h.x,y:h.z,z:h.z,zone:g.area===0?1:3,walking:h.running,remaining:g.dest?1:0}},
  get state(){return active()?{stage:s.stage,view:g.view,area:g.area,found:s.found,hero:h.id}:read()},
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
