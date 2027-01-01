// Vào phố · Roads and services are free. The two-boss hunt costs one shift.
(()=>{
 'use strict';
 const G=globalThis,D=document,$=id=>D.getElementById(id),art=G.QStreet99,snd=G.QBell99;
 const SAVE='qt444-chuyendo99',store=G.Q98Save.local;
 const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),touch=()=>matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
 const places=['Phố Ốc Vỏ Rỗng','Bến Hàm Cá','Bến Cửa Mang','Phường Rỉ Sét','Hẻm cơ khí'];
 const short=['Chợ đêm','Bến hàng','Bến Cửa Mang','Phường Rỉ Sét','Hẻm cơ khí'];
 const vista=[0,1,2,0,0],shrines=[-175,190,854,-175,-175];
 // A road on either edge, plus the ferry. The two rows of the old hub
 // remain connected even before the water crossing opens.
 const roads=[[3,1],[4,0],[1],[4,0],[1,3]];
 const gigs={
  2:{id:2,x:988,z:-52,h:68,title:'Ra bến',verb:'Ra bến',marker:'passage',road:true,sign:1,to:1,name:places[1],main:true},
  3:{id:3,x:190,z:-240,h:154,title:'Gõ chuông gọi đò',verb:'Vào miếu',marker:'shrine',main:true},
  4:{id:4,x:947,z:-65,h:130,title:'Qua sông',name:'Bến Cửa Mang · đò',verb:'Lên đò',marker:'passage',main:true},
  5:{id:5,x:260,z:-68,h:132,title:'Săn hai thủy quái',verb:'Nhận kèo',marker:'quest',main:true}
 };
 const locals=[
  [[1,-683,-97,'Cô Tư','rice'],[4,756,115,'Bạc','skin']],
  [[7,-653,-104,'Anh Đài','radio'],[9,-42,121,'Ông Băng','gear']],
  [[5,-726,-104,'Bà ve chai','scrap']],
  [[3,-570,-99,'Hỏa','hq'],[1,240,-122,'Cô Tư','rice'],[6,648,120,'Bé Tí','kid']],
  [[8,-615,-112,'Tín Vá Vỏ','upgrade'],[10,307,76,'Dì Hạnh','gear'],[2,712,-90,'Ông Ốc','mechanic']]
 ];
 // Street residents remember conversations locally. Only real calendar changes
 // unlock the next short story; no rewards, timers, shifts or stat changes.
 const NPC444=Object.freeze({
  'Cô Tư':{key:'co-tu',beats:[
   'Cô chừa một phần cơm cuối buổi. Đứa nào về trễ còn có cái nóng mà ăn.',
   'Có bữa phần cơm đó vơi phân nửa, mà ghế vẫn trống. Cô không hỏi ai ăn.',
   'Cô vẫn chừa cái ghế đó. Người hay quái cũng vậy, đói thì cứ vô ăn.'
  ],day:'Vừa nướng mẻ sườn mới. Đi đâu thì nhớ ăn cho no nghen.',night:'Cô còn đúng mấy phần cơm. Tối nay đi đâu về nhớ ghé nghen.'},
  'Bạc':{key:'bac',beats:[
   'Tui có miếng vải tự đổi hoa văn lúc nửa đêm. Chẳng dám cắt may cho ai.',
   'Hồi trước tui định bỏ miếng đó. Mây Băng nói cứ để nó kể xong chuyện của nó.',
   'Tui may nó thành một miếng vá, không bán. Có thứ đẹp vì không chịu giống ai.'
  ],day:'Mới lôi mấy bộ khỏi thùng. Lựa đồ hợp gu, đừng lựa theo người ta.',night:'Đèn vàng dễ làm màu vải lừa mắt. Tui để cái gương ra ngoài cho coi kỹ.'},
  'Anh Đài':{key:'anh-dai',beats:[
   'Tui nghe đài riết có khi quên cả giờ ăn. Giao cơm cứ gõ ba tiếng, tui nghe được.',
   'Đêm qua đài bắt được tiếng mình, đọc một câu tui chưa nói. Tui rút điện luôn.',
   'Tui mở lại đài. Nếu mai nghe được giọng mình nữa, tui sẽ thử hỏi nó một câu.'
  ],day:'Sáng thử loa một chút. Tui mở Radio 444 cho bà con nghe.',night:'Bến tối rồi. Bật Radio 444 nhỏ thôi, còn nghe tiếng nước.'},
  'Ông Băng':{key:'ong-bang',beats:[
   'Ông xếp đồ theo thứ tự, chứ hồi cần tìm mà bới hết kho thì hối hận không kịp.',
   'Mỗi hộp hư ông lau rồi dán dấu. Đồ nhỏ cũng có chỗ riêng, khỏi lạc.',
   'Trước khi đi săn, coi lại túi một lần. Đi về ông coi thiếu gì thì tính tiếp.'
  ],day:'Kho mới sắp xong. Coi lại đồ trước khi đi nghen.',night:'Ông gom đồ gần cửa rồi. Muốn coi kho thì qua đây.'},
  'Bà ve chai':{key:'ba-ve-chai',beats:[
   'Bà nhặt miếng sắt, cái lon. Người ta bỏ đi chớ chưa chắc hết xài được đâu.',
   'Bà có nhặt một tờ giấy ghi tên mình. Nét chữ y như hồi bà còn nhỏ.',
   'Bà thả chiếc đó xuống nước lại. Có thứ lượm được không nhất thiết phải giữ.'
  ],day:'Bà gom mấy chai bên mép bến. Con coi chừng dưới chân.',night:'Bà kéo giỏ tránh lối đò. Dưới bờ có thứ gì nhẹ nhẹ trôi qua.'},
  'Hỏa':{key:'hoa',beats:[
   'Tui trông ngõ trụ sở. Có đêm tui đếm thiếu một tiếng chân, cứ tưởng đội chưa về.',
   'Bữa đó ngoài cửa có một cái bóng đứng chờ, mà không có người.',
   'Tui để thêm cái đèn ở đó. Ai chưa tìm được đường về thì còn có ánh sáng.'
  ],day:'Đội tụ ở trụ sở. Cần đổi đội hình thì vô nghen.',night:'Tui coi ngõ tối nay. Đi đâu cũng chừa đường về nghen.'},
  'Bé Tí':{key:'be-ti',beats:[
   'Em nhặt nắp chai xếp thành đường phố tí hon. Cái tròn bự là chỗ xe quay đầu!',
   'Bữa nay em đổi hết mấy cái nắp đỏ qua một bên. Thành phố nhìn khác liền.',
   'Em chừa chỗ trống kế ngã tư. Mai coi người ta xây gì rồi em xếp tiếp.'
  ],day:'Em đang xếp nắp chai ở góc phố. Anh coi chừng dẫm lên nha!',night:'Xe đông, em dẹp nắp chai sát bờ rồi. Mai chơi tiếp.'},
  'Tín Vá Vỏ':{key:'tin',beats:[
   'Ốc nhìn y chang nhau mà cái ren lệch là hư cả máy. Đưa đây anh đối số trước.',
   'Cái máy hư trong xưởng cứ gõ hai tiếng lúc vắng người. Anh thử đáp lại một tiếng.',
   'Bữa nay máy im. Anh lại nhớ hai tiếng gõ đó. Chắc sửa xong cũng buồn chút.'
  ],day:'Anh đang so mã phụ tùng. Có gì cần rèn, cứ đưa qua.',night:'Xưởng còn sáng. Đừng đặt đồ sát chỗ nóng, anh lấy liền.'},
  'Dì Hạnh':{key:'di-hanh',beats:[
   'Bé mới ngủ. Ai đưa cà phê qua cứ nhắn tin thôi con, đừng gọi lớn.',
   'Bé ngủ mơ, cười hoài. Dì nhìn ra cửa sổ thấy trời có một màu khác hẳn.',
   'Dì chưa tìm ra màu đó trong đời thật. Bữa nào bé thức, dì hỏi nó có nhớ hông.'
  ],day:'Bé mới ngủ nghen. Muốn coi kho dì lấy nhẹ tay cho.',night:'Dì bớt đèn cho bé dễ ngủ. Cần đồ thì cứ nói nhỏ.'},
  'Ông Ốc':{key:'ong-oc',beats:[
   'Xe nào cũng có tiếng máy riêng. Nghe kỹ thì biết bữa nay nó chạy ổn hay không.',
   'Hẻm đông thì nhả ga, đừng cố lách. Đến chậm chút vẫn còn nguyên xe.',
   'Xe biết đường còn hơn người mới chạy. Đi mấy bữa thì con tự biết lúc nào nên dừng.'
  ],day:'Ông vừa coi bánh với thắng. Muốn xem xe thì ghé sát vô.',night:'Ông để xe chỗ có đèn. Muốn coi xe cứ lại, đừng đứng ngoài đường.'}
 });
 const npcIds444=new Set(Object.values(NPC444).map(x=>x.key));
 function cleanNpc444(value){
  const clean={};
  for(const k of npcIds444){
   const v=value?.[k];if(!v||!Number.isInteger(v.seen)||v.seen<0||v.seen>3||typeof v.last!=='string'||!/^\d{1,8}:\d{1,4}$/.test(v.last))continue;
   clean[k]={seen:v.seen,last:v.last};
  }
  return clean;
 }
 function npcTurn444(){
  const cal=G.Q72Life.read();return String(Math.max(0,Math.floor(Number(cal.week)||0)))+':'+String(Math.max(0,Math.floor(Number(cal.slot)||0)));
 }
 function npcGreeting444(p){
  const guild=NPC444[p.name];if(!guild)return 'Đi cẩn thận nghen!';
  const nu=G.QReview444?.snapshot()?.nu||0;
  const built=(g.town?.level||0)>0;
  if(guild.key==='co-tu'&&nu===4)return 'Nu về nhà rồi. Cô mừng quá, bữa nay gặp con lại thấy yên tâm.';
  if(guild.key==='hoa'&&s.stage===7)return 'Kèo dưới bến xong rồi hả? Về trụ sở nghỉ ngơi, tui coi ngõ cho.';
  if(guild.key==='be-ti'&&built)return 'Em thấy phố có nhà mới xây! Để em xếp thêm một cái nhà nắp chai.';
  if(guild.key==='ong-oc'&&G.QBike99?.owned())return g.day?'Xe máy của con còn đó. Ông coi xe thì cứ tấp vào.':'Tối đường khó nhìn. Bữa nay chạy xe chậm thôi con.';
  if(guild.key==='co-tu'&&typeof LD!=='undefined'&&(G.QReview444?.deliveryRice?.()??(LD.ship99?.rice||0))>0)return 'Cảm ơn con nghen, có con giao cơm cô đỡ chạy qua lại một mình.';
  return g.day?guild.day:guild.night;
 }
 function npcPlan444(p){
  const guild=NPC444[p.name];if(!guild)return {text:'Đi cẩn thận nghen!',fresh:false};
  const turn=npcTurn444(),v=s.npcStory444?.[guild.key]||{seen:0,last:''};
  const fresh=v.seen<guild.beats.length&&v.last!==turn;
  return {key:guild.key,turn,seen:v.seen,fresh,text:fresh?guild.beats[v.seen]:npcGreeting444(p)};
 }
 function npcChat444(p,after=()=>walk()){
  const plan=npcPlan444(p);
  say([[p.name,plan.text]],()=>{
   if(plan.fresh&&active()&&npcTurn444()===plan.turn){
    const prior=s.npcStory444?.[plan.key]||{seen:0,last:''};
    if(prior.seen===plan.seen&&prior.last!==plan.turn){
     s.npcStory444??={};s.npcStory444[plan.key]={seen:plan.seen+1,last:plan.turn};save();
    }
   }
   after();
  },p);
 }
 function npcOption444(p,after=()=>localTalk(p)){
  return ['npcStory444','Trò chuyện',()=>npcChat444(p,after)];
 }
 // Two residents with no stationary shop move a short distance between
 // day and evening. Their sprite AND talk target share this exact position.
 function npcPosition444(name,x,z,day,slot=0){
  if(name==='Bé Tí')return day?[x,z]:[x-104,z+18];
  if(name==='Bà ve chai')return slot%2===0?[x+76,z+9]:[x,z];
  return [x,z];
 }
 const label={rice:'Quán cơm',skin:'Trang phục',radio:'Trạm radio',gear:'Kho đồ',hq:'Trụ sở',upgrade:'Xưởng Sắt',kid:'Hỏi đường',mechanic:'Xem xe máy',scrap:'Hỏi chuyện',an:'Trạm săn'};
 const streets=[0,3,4,1,2];
 const openZone=n=>streets.includes(n)&&(n!==2||s.stage>=5);
 function zone(n){
  if(n===1&&s.stage===2)s.stage=3;
  g.zone=n;g.area=vista[n];g.day=n!==2&&!(G.Q72Life.read().slot%2);
 }
 function stamp(){return (g.zone===2?'0 giờ':g.day?'Buổi sáng':'Buổi tối')+'  ·  '+places[g.zone]}
 function travel(n,at=0){
  if(!openZone(n))return;
  g.longMount=false;zone(n);h.x=at>0?-815:at<0?818:-874;h.z=32;h.dir=at<0?-1:1;g.cut=true;
  walk();fx('chime')
 }
 // 14.7.9: the paper-boat hunt is gone (owner). `found` stays in old saves, unused.
 const route=n=>n<3?0:n<5?1:2;
 let storageOK=true;
 function read(){
  let v;
  try{v=JSON.parse(store.getItem(SAVE))}catch{storageOK=false}
  if(!v||![2,3,4,5,7].includes(v.stage))v={stage:2};
  if(!Number.isInteger(v.area)||v.area<0||v.area>4||v.area===2&&v.stage<5)v.area=route(v.stage);
  v.found=(v.found|0)&7;
  v.npcStory444=cleanNpc444(v.npcStory444);
  v.x=Number.isFinite(v.x)?clamp(v.x,-1030,1040):-874;
  v.z=Number.isFinite(v.z)?clamp(v.z,-245,235):24;v.dir=v.dir===-1?-1:1;
  return v;
 }
 function write(v){try{store.setItem(SAVE,JSON.stringify(v))}catch{storageOK=false}}
 let root,g,h,s,fromMap,raf,last,nextStep,lines,done,axis,stick,previous,frameReady,failed,notes,near,sceneGen=0;
 const held=new Set();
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
  stop();if(view!=='walk'&&view!=='menu'){g.longMount=false;g.cut=true}g.view=view;root.dataset.view=view;
  if(view!=='talk')g.look=null;
  $('doCard').hidden=view!=='menu';
  $('doHUD').hidden=view!=='walk';
  $('do99Next').hidden=!['talk','intro'].includes(view);
  if(view!=='menu')$('doPaper').replaceChildren();
  if(view==='walk')$('doCanvas').focus({preventScroll:true});
 }
 let addLocal;
 // The lab print is 343 × 184/327 world units across (phongB.door).
 // Its posts reach the back edge of the walkable quay. A sloped shoulder
 // guides both stick movement and ground taps around the two outer corners.
 const labGate={
  id:'lab444',x:-406,z:-213,h:154,marker:'service',name:'Khu ươm dị thể',verb:'Vào khu ươm',
  outside(x,pad){return Math.max(0,Math.abs(x-this.x)-97-pad)},
  edge(x,pad,clearance){return this.z+clearance-this.outside(x,pad)},
  // Approach the sidewalk gradually, then stay level while passing the gate.
  lane(x,z,pad,clearance){
   const u=clamp(this.outside(x,pad)/265,0,1);
   return z+(this.z+clearance-z)*(1-u*u*(3-2*u));
  }
 };
 function clearLab(p){
  const gate=g.labGate;
  if(!gate)return;
  const edge=g.ride?gate.edge(p.x,122,110):g.longMount?gate.edge(p.x,246,126):gate.edge(p.x,36,68);
  p.z=Math.max(p.z,edge);
 }
 // The two blocks share the same address order as the planner. The shrine
 // between them and both exits retain their original walk and tap targets.
 const sites=[-867,-682,-497,-312,34,278,524,772];
 // Extra concessions face the market across the road. Elsewhere the
 // first dock service stands west of the nursery, clear of the entrance.
 const outlets=[[-530,190,615],[-805,-99,590],[-435,-80,586],[-770,34,492],[-399,64,502]];
 function town(){
  const city=G.QPho143,lots=city?.read()||[],status=city?.status();
  g.stalls=[];g.outlets=[];g.town=status||{level:0,guards:[]};
  const build=$('doBuild');build.hidden=!status;
  if(!status)return;
  build.querySelector('small').textContent=g.zone?'Dịch vụ':status.ready?'Nhận quà':status.level?'Cấp '+status.level:'Mở hàng';
  build.classList.toggle('prize',!g.zone&&!!status.ready);
  for(const [area,row] of (status.services||[]).entries()){
   if(!openZone(area))continue;
   for(const [lot,b] of row.entries()){
    if(!b)continue;
    const item=city.services[area].find(v=>v.id===b.id);
    if(!item)continue;
    const site={marker:'lot',area,x:outlets[area][lot],z:area===0?288:-260,
     lot,id:b.id,art:item.art,lv:b.lv,name:item.name,verb:'Dịch vụ '+(lot+1)};
    if(area===g.zone)g.spots.push(site);
    g.outlets.push(site);
   }
  }
  for(const [lot,b] of lots.entries()){
   if(!b)continue;
   const index=city.shops.findIndex(v=>v.id===b.id);
   if(index<0)continue;
   const shop=city.shops[index];
   const site={marker:'lot',x:sites[lot],z:-260,lot,index,id:b.id,lv:b.lv,name:shop.name,verb:'Xem '+shop.name};
   g.stalls.push(site);
   if(g.zone===0)g.spots.push(site);
  }
  if(g.zone!==0)return;
  // Leave the front of A2 clear when Cô Tư's stall opens.
  if(lots[1]){
   for(const obj of [...g.spots,...g.npcs]){
    if((obj.index===1&&obj.kind==='citizen')||obj.id==='rice')obj.x=-590;
   }
  }
  const watch=g.stalls.find(b=>b.id==='watch');
  if(!watch)return;
  for(const guard of status.guards){
   // Bạc already runs the wardrobe here. Keep that interaction intact.
   const old=g.npcs.find(n=>n.index===guard.index);
   if(old){old.guard=true;continue}
   const x=watch.x+(guard.id==='oc'?-62:62);
   const z=Math.abs(x-(lots[1]?-590:-683))<75?60:-153;
   g.npcs.push({guard:true,kind:'citizen',index:guard.index,x,z,h:124});
   g.spots.push({id:'guards',marker:'service',name:guard.name,x,z,h:124,verb:'Canh phố'});
  }
 }
 function visitSite(lot,area){
  if(area!=null&&!openZone(area))return;
  zone(area??0);
  h.x=(area==null?sites[lot]:outlets[area][lot])-(area===0?85:53);
  h.z=18;h.dir=1;g.cut=true;walk();
  g.showLot=lot;g.showArea=area;g.showUntil=g.clock+3;
  if(!s.tipsOff&&storageOK){
   $('doTip').hidden=false;$('doTip').textContent='Chạm biển hiệu để xem và nâng cấp.';
  }
 }
 function openBuild(prefer,lot){
  if(!active()||g.view!=='walk'||$('pho143')?.open||!G.QPho143)return false;
  const city=G.QPho143,before=city.read(),generation=sceneGen;
  stop();
  city.open(prefer||(g.zone?'services':undefined),lot,g.zone);
  const panel=$('pho143');
  if(!panel?.open)return false;
  panel.addEventListener('close',()=>{
   if(!active()||generation!==sceneGen)return;
   const lots=city.read(),after=city.status();
   for(const [area,row] of (after.services||[]).entries()){
    if(!openZone(area))continue;
    const slot=row.findIndex((b,i)=>{
     const prior=g.town.services?.[area]?.[i];return b&&(b.id!==prior?.id||b.lv!==prior?.lv);
    });
    if(slot>=0){visitSite(slot,area);return}
   }
   let target=lots.findIndex((b,i)=>b&&(b.id!==before[i]?.id||b.lv!==before[i]?.lv));
   if(g.town.guards.length!==after.guards.length)target=lots.findIndex(b=>b?.id==='watch');
   if(target>=0)visitSite(target);else walk();
  },{once:true});
  return true;
 }
 function cast(){
  const here=g.zone,chapter=route(s.stage),onQuest=here===chapter&&s.stage!==7;
  g.npcs=[];g.spots=[];
  if(here===0&&G.QQuan1500)g.spots.push({...G.QQuan1500.SPOT});
  if(here===1&&G.QBen444?.enterFishing)g.spots.push({id:'fish444',x:45,z:-213,h:85,marker:'service',name:'Bến Hàm Cá · Câu cá',verb:'Đi câu'});
  g.labGate=here===1&&G.QBen444?.enterLab?labGate:null;
  if(g.labGate)g.spots.push(g.labGate);
  if(here===1&&G.QReview444)g.spots.push({id:'photoReview444',x:495,z:-200,h:85,marker:'service',name:'Âm bản · Phòng ảnh',verb:'Săn ảnh'});
  if(here===4&&G.QPumpReview444)g.spots.push({id:'pump444',x:-220,z:-200,h:85,marker:'service',name:'Xưởng Bơm 08',verb:'Vào xưởng'});
  if((here===0||here===3)&&G.QReview444?.snapshot().nu>=1&&G.QReview444.snapshot().nu<4)g.spots.push({id:'nu444',x:here===0?-440:420,z:118,h:85,marker:'service',name:'Nu · con hẻm',verb:'Tìm Nu'});
  // Services and destinations are independent from the hunt.
  if(onQuest)g.spots.push(g.goal=gigs[s.stage]);
  function regular(kind,x,z,height,name,key,index){
   g.npcs.push({kind,x,z,h:height,index});
   if(!onQuest||x!==g.goal.x||z!==g.goal.z)g.spots.push({marker:'service',x,z,h:height,id:key,name,verb:label[key]});
  }
  addLocal=regular;
  for(const [index,x,z,name,id] of locals[here]){const [nx,nz]=npcPosition444(name,x,z,g.day,G.Q72Life.read().slot);regular('citizen',nx,nz,index===6?96:132,name,id,index)}
  town();
  if(here===2&&s.stage===5)regular('an',260,-68,132,'Trạm săn','an');
  g.shrine=onQuest&&s.stage===3?g.goal:{marker:'shrine',x:shrines[here],z:-240,h:154,id:'shrine',name:'Miếu',verb:'Vào miếu'};
  if(g.shrine!==g.goal||!onQuest)g.spots.push(g.shrine);
  const gates=roads[here].map((to,i)=>({id:'gate',to,sign:i?1:-1,name:here===2?'Về '+places[to]:places[to],verb:here===2?'Lên đò':'Đi tới '+places[to],x:i?988:-969,z:i?-52:33,h:65,marker:'passage',road:here!==2,main:false}));
  if(here===1&&s.stage>=5)gates.push({id:'gate',to:2,sign:1,name:'Qua đò',verb:'Lên đò',x:905,z:142,h:65,marker:'passage',main:false});
  if(!onQuest){
   const direct=gates.find(p=>p.to===chapter)||gates.find(p=>roads[p.to].includes(chapter)||(chapter===2&&p.to===1))||gates[0];
   g.goal=direct;direct.main=true;direct.title='Đến '+short[direct.to];
  }
  for(const p of gates)if(!(onQuest&&((s.stage===2&&p.to===1)||(s.stage===4&&p.to===0))))g.spots.push(p);
  // A completed hunt remains available from the map.
  if(s.stage===7){
   g.goal.main=false;g.goal={id:'directory',title:'Dạo phố tự do',verb:'Bản đồ'};
  }
 }
 const ship=G.QShip99.attach({state:()=>g,walk,panel,go,save,travel,regular:(...args)=>addLocal(...args),places});
 function hints(){
  const tips={
   2:touch()?'Kéo cần hoặc chạm đường. Đi theo biển tên phố.':'WASD để đi · M mở Hoạt động',
   3:touch()?'Chạm miếu rồi gõ chuông.':'Nhấn Enter tới miếu rồi gõ chuông.',
   4:touch()?'Chạm dấu mũi tên để lên đò.':'Nhấn Enter để lên đò.',
   5:touch()?'Chạm dấu ! để xem kèo săn.':'Nhấn Enter tới trạm săn.'
  };
  const tip=$('doTip');tip.textContent=!storageOK?'Máy không lưu được tiến độ.':s.tipsOff?'':!s.streetLearn?(touch()?'Chạm đường để đi.':'WASD hoặc chạm đường · Hoạt động để chọn nơi chơi.'):s.streetLearn===1?'Đi theo biển tên phố · Chạm dấu ! để tương tác.':tips[s.stage]||'';
  tip.hidden=!tip.textContent;
 }
 function walk(stage=s.stage){
  s.stage=stage;cast();ship.cast();clearLab(h);set('walk');hints();
  if(ship.active()){const tip=$('doTip');tip.hidden=false;tip.textContent=ship.active().zone===g.zone?(g.ride?(touch()?'Kéo cần để lái · Chạm điểm đến':'QUÁI! lêDUY · Lái xe bằng cần hoặc WASD · Chạm điểm đến'):'Chạm tên đơn để tới khách · Bản đồ mở sổ ca'):'Ca đang dở ở '+places[ship.active().zone]+' · Mở Hoạt động';}
  $('doPlace').textContent=stamp();$('doTitle').textContent=g.goal.title;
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
  card.classList.remove('atlas991','cityAtlas444');card.innerHTML='<small></small><h2></h2><p></p><div></div>';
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
 function petMenu(){
  const r=G.QReview444,d=r.snapshot(),now=r.following(),list=r.registry.filter(p=>d.pets.includes(p.id)&&p.id!=='map-loc');
  const locked=r.registry.filter(p=>['u-mua','muc-am-ban','ham-sap'].includes(p.id)&&!d.pets.includes(p.id));
  panel(stamp(),'Thú đồng hành',now?'Đang đi cùng: '+(r.registry.find(p=>p.id===now)?.name||'Thú nuôi'):'Chọn một thú đã sở hữu. Theo bạn tới phố và kèo săn phù hợp.',[
   ...(d.nu<4?[['findNu444',d.nu===0?'Tìm Nu · Hỏi Cô Tư':'Tiếp tục tìm Nu',direct444(g.zone===3?3:0,d.nu===0?'rice':'nu444')]]:[]),
   ...list.map(p=>['pet-'+p.id,(now===p.id?'◆ ':'')+p.name+' · '+(p.skillName||''),()=>{if(r.follow(p.id))walk();else petMenu()}]),
   ...locked.map(p=>{const x=r.petProgress(p.id);return ['claim-'+p.id,x.ready?'Nhận '+p.name:p.name+' · Chưa mở',()=>{if(x.ready&&r.claimPet(p.id)){petMenu();return}panel(stamp(),p.name,x.text+' · '+p.skillEffect,[['petBack','Trở lại',petMenu]],petMenu)},x.ready?null:x.text]}),
   ...(now?[['petRest','Cho thú nghỉ',()=>{if(r.follow(null))walk();else petMenu()}]]:[]),['petBack','Về bản đồ',map]
  ],map);
 }
 // Activity shortcuts open the native destination immediately. The actual
 // street taps still go() on foot. Never shortcut a paid delivery in progress.
 function direct444(area,id,action){
  return ()=>{
   if(ship.active()){ship.book();return}
   if(!openZone(area)){panel('Chỉ đường','Chỗ này chưa mở','Tiếp tục cốt truyện để mở khu này.',[back],map);return}
   if(g.zone===area)walk();else travel(area);
   const target=g.spots.find(p=>p.id===id);
   if(!target){say([['Chỉ đường','Chỗ này chưa mở. Chọn hoạt động khác nhé.']],()=>walk());return}
   go(target);
   const arrival=g.dest;
   if(!arrival)return;
   clearLab(arrival);
   stop();h.x=arrival.x;h.z=arrival.z;h.running=false;g.cut=true;
   save();if(action)action(target);else interact(target);
  };
 }
 function map(page='act'){
  if(!['act','district','service'].includes(page))page='act';
  const built=g.stalls.length+g.outlets.length,mounted=!!g.longMount,pet=G.QReview444?.following();
  const m=ship.active();
  // [native id, concise action, existing action, location / requirement]
  const rows=[
   ...(G.QQuan1500?[['quan1500','Sạp Đồ Nghề',direct444(0,'quan1500'),G.QQuan1500.ready?'Có '+G.QQuan1500.total()+' món để bán':'Đi săn để có hàng']]:[]),
   ...(G.QBen444?.enterFishing?[['fish444','Câu cá',direct444(1,'fish444'),'Bến Hàm Cá']]:[]),
   ...(G.QBen444?.enterLab?[['lab444','Khu ươm dị thể',direct444(1,'lab444'),'Bến Hàm Cá · khu ươm']]:[]),
   ...(G.QReview444?[['photoReview444','Săn ảnh',direct444(1,'photoReview444'),'Bến Hàm Cá']]:[]),
   ...(G.QPumpReview444?[['pump444','Khai khoáng',direct444(4,'pump444'),'Hẻm cơ khí · Bơm 08']]:[]),
   m?['shipBook',m.ride!=null?'Chuyến đang chở':'Ca giao hàng',ship.book,'Mở lại ca đang dở']:
    ['shipVisit','Giao hàng',direct444(g.zone===3?3:0,'rice',()=>ship.visit()),QBike99.owned()?'Quán cơm · nhận đơn':'Quán cơm · cần xe máy'],
   ...(m?[]:[['rideRank','Đón khách',ship.rank,QBike99.owned()?'Chọn khách':'Hẻm cơ khí · cần xe máy']]),
   ...(G.QPho143?[['build444','Xây phố',()=>{walk();openBuild()},'Khu đang đứng']]:[]),
   ...(G.QReview444?[['petFollow','Thú đồng hành',petMenu,pet?(G.QPetFollow444?.name(pet)||'Đang đi cùng'):'Thú đã mở khóa']]:[])
  ];
  const areaNotes=['Giao hàng · Trang phục','Câu cá · Ươm quái · Săn ảnh','Đò · Săn thủy quái','Trụ sở · Quán cơm','Khai khoáng · Xe máy · Xưởng Sắt'];
  const districts=streets.map(n=>[
   'area'+n,places[n],()=>{if(openZone(n)){if(n===g.zone)walk();else travel(n)}},
   !openZone(n)?'Chưa mở · theo cốt truyện':n===g.zone?'Đang ở đây · '+areaNotes[n]:
    (n===(s.stage===2?1:route(s.stage))&&s.stage<7?'Có nhiệm vụ · ':'')+areaNotes[n],
   !openZone(n)
  ]);
  const services=[
   ['bikeShop',QBike99.owned()?'Xe máy của bạn':'Mua xe máy',ship.bike.locate,'Hẻm cơ khí · Ông Ốc'],
   ['shops','Người quen & dịch vụ',directory,'Kho đồ · Trang phục · Radio'],
   ['shrine','Miếu',direct444(g.zone,g.shrine.id),G.Q72Life.prayed99()?'Hôm nay đã nhận lộc':'Cầu bình an'],
   ...(built?[['lots','Công trình đã xây',buildings,built+' công trình · ghé thăm']]:[]),
   ...(G.Q444LongMachDraft?.owned()?[['longMount',mounted?'Xuống Long Mạch Con':'Cưỡi Long Mạch Con',()=>{
      walk();if(mounted){g.longMount=false;g.cut=true;return}
      if(!G.Q444LongMachDraft.canMount(h,g,!!ship.active())){const tip=$('doTip');tip.hidden=false;tip.textContent='Cần lêDUY mặc định · đường thoáng · không giao hàng';return}
      g.longMount=true;clearLab(h);g.cut=true;const tip=$('doTip');tip.hidden=false;tip.textContent='Long Mạch Con · đi đường rộng. Tới lối ra sẽ xuống thú.';
     },'Thú cưỡi · đường rộng']]:[]),
   ...(s.stage===7?[['replay','Săn lại thủy quái',hunt,'Bến Cửa Mang · tốn 1 buổi']]:[]),
   ['guide','Cách chơi',guide,'Đi phố · tương tác']
  ];
  const items=page==='district'?districts:page==='service'?services:rows;
  panel(stamp(),'Bạn muốn làm gì?',page==='district'?'Chọn phố để đến đó.':page==='service'?'Chọn dịch vụ bạn cần.':'Chọn hoạt động để đi tới nơi.',items.map(([id,title,act])=>[id,title,act]),()=>walk());
  const card=$('doPaper'),grid=card.lastElementChild;
  card.classList.add('atlas991','cityAtlas444');grid.classList.add('cityAtlasGrid444');
  const nav=D.createElement('nav');nav.className='cityAtlasTabs444';nav.setAttribute('aria-label','Chọn nhóm địa điểm');
  for(const [id,title] of [['act','Hoạt động'],['district','Các phố'],['service','Dịch vụ']]){
   const b=D.createElement('button');b.type='button';b.dataset.do='atlas-'+id;b.textContent=title;b.setAttribute('aria-pressed',String(id===page));
   b.onclick=()=>{fx('select');map(id);navNext(id)};
   nav.appendChild(b);
  }
  function navNext(id){$('doPaper').querySelector('[data-do="atlas-'+id+'"]')?.focus({preventScroll:true})}
  card.insertBefore(nav,grid);
  for(const [i,b] of [...grid.children].entries()){
   const [id,title,,sub,locked]=items[i],label=D.createElement('strong'),info=D.createElement('small');
   label.textContent=title;info.textContent=sub;b.replaceChildren(label,info);b.setAttribute('aria-label',title+' · '+sub);
   if(locked){b.disabled=true;b.dataset.locked='1'}
  }
  const foot=D.createElement('button');foot.type='button';foot.dataset.do='back';foot.textContent='Quay lại phố';foot.onclick=()=>walk();card.appendChild(foot);
  navNext(page);
 }
 function buildings(){
  panel('Quận 444','Phố của đội','Chọn một công trình để ghé thăm.',[
   ...streets.filter(z=>g.outlets.some(b=>b.area===z)).map(z=>['locals'+z,'Dịch vụ · '+short[z],()=>localShops(z)]),
   ...g.stalls.map(b=>['lot'+b.lot,b.name+' · Cấp '+b.lv,()=>visitSite(b.lot)]),
   ['places','Bản đồ',map],back],map);
  $('doPaper').classList.add('atlas991');
 }
 function localShops(area){
  const row=g.outlets.filter(b=>b.area===area);
  panel('Dịch vụ',places[area],'Chọn địa chỉ để đi thẳng tới quầy.',[
   ...row.map(b=>['outlet'+area+'-'+b.lot,'Ô '+(b.lot+1)+' · '+b.name+' · Cấp '+b.lv,()=>visitSite(b.lot,area)]),
   ['lots','Phố của đội',buildings],back],buildings);
 }
 function directory(){
  const shops=['rice','skin','radio','hq','upgrade','gear'];
  panel('Đảo Quận 444','Người quen','Chọn một địa chỉ để đến gặp người ở đó.',[
   ['nearResidents444','Cư dân quanh đây',nearResidents444],
   ...shops.map(key=>{
    const area=streets.find(n=>locals[n].some(v=>v[4]===key));
    return [key,label[key]+' · '+short[area],direct444(area,key)];
   }),['places','Bản đồ',map],back],map);
  $('doPaper').classList.add('atlas991');
 }
 function nearResidents444(){
  panel(places[g.zone],'Cư dân quanh đây','Chọn người bạn muốn gặp.',[
   ...locals[g.zone].map(([,x,z,name,id])=>['resident444-'+id,name+' · '+(label[id]||'Trò chuyện'),()=>{
    walk();go(g.spots.find(p=>p.name===name&&p.id===id));
   }]),
   ['residentsBack444','Dịch vụ & người quen',directory],back],directory);
 }
 function guide(){
  panel('Sổ tay   /   Dạo phố','Vào phố',
   'Kéo cần, chạm đường hoặc dùng WASD. Dấu ! trên đầu người là việc mới. Mũi tên dẫn qua khu kế bên. Đến gần rồi nhấn E hoặc chạm biểu tượng.\n\nXây phố (B) để mở công trình. Mỗi khu có ba ô Dịch vụ. Chạm biển hiệu để nâng cấp.\n\nĐi phố và cầu bình an miễn lượt. Mỗi ngày nhận lộc một lần ở bất kỳ miếu nào. Muốn đi săn, xem mức máu quái trước khi vào trận.',
   [['tips',s.tipsOff?'Bật gợi ý':'Ẩn gợi ý',()=>{s.tipsOff=!s.tipsOff;walk()}],['hard',(G.QHard991.enabled?'Thử thách Huyền Thoại':'Tiêu chuẩn')+' · Đổi',()=>{G.QHard991.set(!G.QHard991.enabled);guide()}],['places','Bản đồ',map],back],map);
 }
 function localTalk(p){
  // Shopping, errands and quest progression still use the original actions.
  // The story button is optional and never delays the primary service action.
  if(p.id==='mechanic'){
   ship.bike.shop();
   if(NPC444[p.name]){
    const row=$('doPaper')?.querySelector('[data-do=back]')?.parentElement;
    if(row){const b=D.createElement('button');b.type='button';b.dataset.do='npcStory444';b.textContent='Trò chuyện';b.onclick=()=>npcChat444(p,()=>localTalk(p));row.insertBefore(b,row.querySelector('[data-do=back]'))}
   }
   return;
  }
  if(/^ride[0-5]$/.test(p.id))return ship.offer(+p.id.slice(-1));
  if(/^ship[0-2]$/.test(p.id))return ship.hand(+p.id.slice(-1));
  if(p.id==='rice'&&ship.active())return ship.book();
  const service={skin:['Xem trang phục',()=>{ldHQ();G.Q444Skins.open(h.id)}],gear:['Mở kho',ldInventory],hq:['Về trụ sở',ldHQ],upgrade:['Vào xưởng',ldUpgrade]}[p.id];
  if(service){
   panel(places[g.zone],p.name,npcGreeting444(p),[
    ['openService',service[0],()=>{close(false);service[1]()}],...(NPC444[p.name]?[npcOption444(p)]:[]),back]);return;
  }
  if(p.id==='rice'&&G.QReview444){const n=G.QReview444.snapshot().nu;
   // Leave the Nu invitation and delivery entry visible on every relevant visit.
   panel('Quán cơm / '+places[g.zone],'Cô Tư',n===0?'Cô nghe mèo kêu bên hẻm. Tìm Nu giúp cô, cô gửi gói thức ăn.':n===4?((typeof LD!=='undefined'&&(G.QReview444?.deliveryRice?.()??(LD.ship99?.rice||0))>0)?'Cảm ơn con đã giao cơm nghen. Nu đang khỏe. Mắt mèo giúp tìm thuyền giấy.':'Nu về nhà rồi. Mắt mèo giúp tìm thuyền giấy còn ẩn.'): 'Nu đang đợi ở hẻm. Không cần đánh nhau.',
    [['shipperReview','Giao hàng',ship.visit],...(n===0?[['nu','Nhận việc tìm Nu',()=>{G.QReview444.nu('hoi');walk()}]]:[]),...(n===4?[['follow','Cho Nu đi cùng',()=>{G.QReview444.follow('nu');walk()}],['rest','Cho Nu nghỉ',()=>{G.QReview444.follow(null);walk()}]]:[]),npcOption444(p),back]);return;
  }
  if(p.id==='radio')G.Q444Score?.radioOnce?.();
  if(NPC444[p.name])return npcChat444(p);
  say([[p.name,p.id==='rice'?'Giao cơm có xu. Muốn luyện chiêu thì đi săn lấy tiêu bản nghen.':'Đi cẩn thận nghen!']],()=>walk(),p);
 }
 function atShrine(){
  const paid=G.Q72Life.prayed99();
  const ringing=g.zone===1&&s.stage===3;
  panel('Miếu   /   '+places[g.zone],'Bình an trên đường',paid?
   'Hôm nay đã nhận lộc. Sáng mai ghé lại nghen.':'Cầu bình an để nhận xu, tiêu bản hoặc cả hai. Mỗi ngày trong game có một lượt chung cho các miếu.',
   [...(ringing?[['ring','Gõ chuông gọi đò',()=>{notes=[];puzzle()}]]:[]),['pray',paid?'Đã nhận lộc hôm nay':'Cầu nguyện bình an',()=>{
    const r=G.Q72Life.pray99();
    if(!r.ok){
     say([['Ông từ',r.reason==='claimed'?'Hôm nay con đã nhận lộc rồi.':'Chưa lưu được phần lộc này. Về đảo kiểm tra lại hồ sơ nghen.']],()=>walk(),g.shrine);return
    }
    fx('bell');
    const prize=[r.coins?'+'+r.coins+' xu':'',r.gems?'+'+r.gems+' tiêu bản':''].filter(Boolean).join('  ·  ');
    say([['Lộc bình an   /   '+prize,'Đã cộng vào túi. Sáng mai có thể nhận lượt mới.']],()=>walk(),g.shrine);
   }],back]);
  const pray=$('doPaper').querySelector('[data-do=pray]');if(pray)pray.disabled=paid;
 }
 function puzzle(err=false){
  const sequence=['low','high','mid'],names={low:'Trầm',mid:'Giữa',high:'Bổng'};
  const opts=['low','mid','high'].map(n=>[n,names[n],()=>{
   fx(n);
   if(n!==sequence[notes.length]){notes=[];puzzle(true);return}
   notes.push(n);if(notes.length<3){puzzle();return}
   fx('chime');walk(4);
  },n]);
  panel('Miếu ven sông   /   '+(notes.length+1)+' trên 3','Chuông gọi đò',
    (err?'Thử lại · Trầm, Bổng, Giữa':'Gõ lần lượt Trầm, Bổng, Giữa')+'\n'+[0,1,2].map(i=>names[notes[i]]||'◇').join('     '),
    [...opts,back]);
 }
 function hunt(){
  const hard=G.QHard991.enabled;
  const lead=mode==='board'&&G.Q75.unlocked(chosen)?chosen:G.Q75.main;
  const ri=G.Q4H.drawRank();
  if(ri===6&&!G.QRank992.ready(lead)){
   panel('Kèo đặc biệt   /   Hạng S','Dưới lòng bến',
    'Chọn đội trưởng đã học 3 nhánh để nhận kèo S.',[['later','Để sau',()=>close()],back]);
   return;
  }
  const warn=ri===6&&!G.QRank992.progress(lead).max;
  panel('Kèo đặc biệt   /   1 buổi · 2 thủy quái','Dưới lòng bến',
   'Bốc trúng hạng '+LD_RANKS[ri]+(warn?' · Nên đủ 5 nhánh và Nâng cấp 5/5.':'')+'\n'+
   'Hạ Cá Nuốt Chuông ở B3 rồi đánh Long Đò dưới gốc đa.'+
   (hard?'\n\nThử thách Huyền Thoại. Đánh liên tiếp ba đòn vào cùng mục tiêu để phá giáp. Lướt đúng nhịp rồi phản đòn trong 2 giây.':'\n\n'+(touch()?'Giữ Đánh để ra đòn. Bấm Lướt tránh vùng đỏ.':'Giữ J để đánh. Nhấn K để lướt khỏi vùng đỏ.')),
   [['accept','Xuống B3 · Hạng '+LD_RANKS[ri],launch],['hard',hard?'Chuyển về Tiêu chuẩn':'Bật Thử thách Huyền Thoại',()=>{G.QHard991.set(!hard);hunt()}],['later','Ở lại trên bến',()=>walk()]]);
 }
 function launch(){
  save();close(false);
  if(!['menu','board'].includes(mode))menu();
  if(G.QRun99?.start())return;
  if(mode==='board')menu();
  enter(true);
  panel('Bến Cửa Mang','Chưa thể nhận kèo','Quay về đảo để kiểm tra lịch và hoàn tất buổi đang dở.',[['island','Về đảo',()=>close()],back]);
 }
 function interact(target){
  if((s.streetLearn||0)<2){s.streetLearn=2;save()}
  h.dir=target.x<h.x?-1:1;
  if(target.id==='rideStop')return ship.arrive();
  if(target.id==='photoReview444'){
   save();set('lab');snd.pause(true);
   const resume=()=>{if(active()&&g.view==='lab'){last=0;g.cut=true;set('walk');proximity();syncAudio()}};
   import(new URL('photo-review444.mjs?v=1504',document.baseURI).href).then(m=>{if(!active()||g.view!=='lab')return;if(!m.enter(resume))resume()}).catch(e=>{console.error('Âm bản review',e);resume()});return;
  }
  if(target.id==='quan1500'){
   save();set('lab');snd.pause(true);
   const resume=()=>{if(active()&&g.view==='lab'){last=0;g.cut=true;set('walk');proximity();syncAudio()}};
   if(!G.QQuan1500.enter(resume))resume();return;
  }
  if(target.id==='pump444'){
   save();set('lab');snd.pause(true);
   const resume=()=>{if(active()&&g.view==='lab'){last=0;g.cut=true;set('walk');proximity();syncAudio()}};
   if(!G.QPumpReview444.enter(resume))resume();return;
  }
  if(target.id==='nu444'){
   const d=G.QReview444.snapshot(),opts=[['nu',d.nu===1?'Gọi Nu':d.nu===2?'Cho Nu ăn':'Nhận nuôi Nu',()=>{const step=['','tim','cho-an','nhan-nu'][d.nu];if(G.QReview444.nu(step))walk();else say([['Nu','Chưa lưu được, thử lại nhé.']],()=>walk(),target)}],back];
   panel('Góc phố / Nu','Nu',d.nu===1?'Nghe một tiếng meo. Tìm Nu qua dấu vết, không cần đánh nhau.':d.nu===2?'Dùng gói thức ăn mèo cô Tư gửi.':'Nu đã tin bạn. Nhận nuôi và cho đi cùng. Tạo hình Nu đã duyệt; đang thử đi cùng trong build.',opts);return;
  }
  if(target.id==='fish444'){
   save();set('lab');snd.pause(true);
   const resume=()=>{if(active()&&g.view==='lab'){last=0;g.cut=true;set('walk');proximity();syncAudio()}};
   if(!G.QBen444.enterFishing(h.id,resume))resume();return;
  }
  if(target.id==='lab444'){
   save();set('lab');snd.pause(true);
   const resume=()=>{if(active()&&g.view==='lab'){last=0;g.cut=true;set('walk');proximity();syncAudio()}};
   if(!G.QBen444.enterLab(h.id,resume))resume();
   return;
  }
  if(target.extra){
   s.found|=1<<g.zone;fx('chime');walk();return;
  }
  if(target.marker==='lot'){openBuild(target.area==null?target.id:'services',target.lot);return}
  if(target.id==='guards'){openBuild('guards');return}
  if(target.road){crossRoad(target);return}
  if(target.id==='gate'){travel(target.to,target.sign);return}
  if(target.marker==='service'){localTalk(target);return}
  if(target.marker==='shrine'){atShrine();return}
  switch(target.id){
   case 2:s.stage=3;intro(1);break;
   case 4:s.stage=5;intro(2,true);break;
   case 5:hunt();break;
  }
 }
 // Connect each actual road to its reciprocal edge; walk() clears held input,
 // so a boundary cannot chain into another transition. Ferry remains explicit.
 function crossRoad(p){
  if(g.view!=='walk'||!p.road||!openZone(p.to))return false;
  const a=ship.active();
  if(a?.ride!=null&&!a.leg&&a.zone===g.zone&&p.to===1&&(!a.via||a.stopped)){
   ship.arrive();return true;
  }
  if(p.id===2&&s.stage===2){s.stage=3;intro(1);return true}
  const back=roads[p.to].indexOf(g.zone);
  const arrival=back<0?p.sign:back===0?1:-1;
  travel(p.to,arrival);
  return true;
 }
 function roadAtEdge(dx){
  if(!dx||g.view!=='walk')return false;
  const bounds=g.ride?QBike99.geometry.footprint:[-1030,1040,-245,235];
  const sign=Math.sign(dx),edge=sign<0?bounds[0]:bounds[1];
  if(Math.abs(h.x-edge)>22)return false;
  const p=g.spots.find(o=>o.road&&o.sign===sign&&Math.abs(h.z-o.z)<=118);
  return !!p&&crossRoad(p);
 }
 function go(p){
  if(g.view!=='walk'||!p)return;
  if(p.id==='directory'){map();return}
  if(g.longMount){g.longMount=false;g.cut=true}
  if(p.road){
   const bounds=g.ride?QBike99.geometry.footprint:[-1030,1040,-245,235];
   g.dest={x:p.sign<0?bounds[0]:bounds[1],z:p.z,spot:p};return;
  }
  if(p===g.labGate){
   // Stop at the front step, not beside or behind either post.
   g.dest={x:p.x,z:p.z+(g.ride?120:84),spot:p};return;
  }
  const side=p.x<-850?1:p.x>830?-1:-(Math.sign(p.x-h.x)||1);
  g.dest={x:clamp(p.x+side*(p.extra?26:p.marker==='shrine'||p.marker==='lot'?48:102),-1030,1040),z:clamp(p.z+(p.extra?0:46),-245,235),spot:p};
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
   const d=g.dest;if(g.ride){const b=QBike99.geometry.footprint;d.x=clamp(d.x,b[0],b[1]);d.z=clamp(d.z,b[2],b[3])}
   clearLab(d);
   x=d.x-h.x;z=d.z-h.z;
   if(Math.hypot(x,z)<Math.max(7,dt*(g.ride?380:320))){
    const ox=h.x,oz=h.z
    g.dest=null;h.x=d.x;h.z=d.z;h.running=false;
    if(ship.active()){ship.step(ox,oz);if(g.view!=='walk')return}
    if(d.spot)interact(d.spot);else proximity();return;
   }
  }
  const ox=h.x,oz=h.z,step=dt*(g.ride?378:g.longMount?350:295)/Math.max(1,Math.hypot(x,z));
  const bounds=g.ride?QBike99.geometry.footprint:g.longMount?[-880,890,-150,145]:[-1030,1040,-245,235];
  h.x=clamp(h.x+step*x,bounds[0],bounds[1]);h.z=clamp(h.z+step*z,bounds[2],bounds[3]);
  clearLab(h);
  if(ship.active()){ship.step(ox,oz);if(g.view!=='walk')return}
  if(g.longMount&&(Math.abs(h.x)>=878||!G.Q444LongMachDraft?.owned()||g.ride||ship.active())){g.longMount=false;g.cut=true}
  if(roadAtEdge(x))return;
  // A thumb pushing straight up wobbles sideways. Turn around only on a clear
  // sideways push, otherwise the hero and the camera flip back and forth.
  const across=x/Math.max(1e-6,Math.hypot(x,z));
  if(Math.abs(across)>(across*h.dir<0?.34:.07))h.dir=x>=0?1:-1;
  h.running=Math.abs(h.x-ox)+Math.abs(h.z-oz)>.001;
  if(h.running&&!s.streetLearn&&!ship.active()){s.streetLearn=1;hints();save()}
  if(h.running&&g.clock>nextStep){nextStep=g.clock+.218;fx('step')}
  proximity();
 }
 function animate(now){
  if(!active())return;
  // Travel in world time when rendering is slow, without letting a
  // suspended tab walk by itself. Manual inputs stay tightly bounded.
  const dt=Math.min(g.dest?.spot ? 0.32 : 0.12,Math.max(0,G.Q38Nhip((now-(last||now))/1000)));last=now;
  if(frameReady&&!D.hidden&&g.view!=='lab'&&!$('pho143')?.open){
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
   if(p.spot)go(p.spot);else if(g.longMount)g.dest={x:clamp(p.x,-880,890),z:clamp(p.z,-150,145)};else g.dest={x:clamp(p.x,-1030,1040),z:clamp(p.z,-245,235)};
  };
  $('do99Quest').onclick=()=>go(g.goal);$('doAct').onclick=()=>go(near||g.goal);
  $('doBuild').onclick=()=>openBuild(!g.zone&&g.town.ready?'milestones':undefined);
  $('doMap').onclick=map;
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
  if(!active()||g.view==='lab'||$('pho143')?.open||e.altKey||e.metaKey||e.ctrlKey||e.key==='Tab')return;
  const k=e.key.toLowerCase();
  if(g.view==='menu'&&k!=='escape'){
   if(e.type==='keydown'&&k.startsWith('arrow')){
    const btns=[...$('doPaper').querySelectorAll('button:enabled')],i=btns.indexOf(D.activeElement);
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
   else if(k==='b')openBuild();
   else if(k==='m')map();
   else if(k==='?')guide();
   else held.add(k);
  }else if(ok)advance();
 }
 // Island objectives and quick activities bypass the street entirely.
 // The only exception is the existing motorbike purchase / garage interaction.
 function nativeActivity444(key,island){
  const back=()=>{if(island&&mode==='menu'&&!D.querySelector('dialog[open]'))G.Q72Life.open(true)};
  const label=island?'‹ Về đảo':'‹ Menu',lead=mode==='board'&&G.Q75.unlocked(chosen)?chosen:G.Q75.main;
  if(key==='fish'||key==='lab')return G.QBen444?.[key==='fish'?'enterFishing':'enterLab'](lead,back,island?'island':'menu')||false;
  if(key==='pump')return G.QPumpReview444?.enter(back,island?'island':'menu')||false;
  if(key==='quan')return G.QQuan1500?.enter(back)||false;
  if(key!=='photo'&&key!=='ship')return false;
  if(key==='ship'&&!G.QBike99?.owned())return false;
  const waiting=D.createElement('dialog');waiting.id='activityDirect1504';waiting.setAttribute('aria-label','Đang mở khu hoạt động');
  const name=key==='photo'?'Săn ảnh':'Giao hàng';
  waiting.innerHTML='<p role="status">Đang mở '+name+'…</p><button type="button">'+label+'</button>';
  D.body.append(waiting);waiting.showModal();
  let cancelled=false;
  const cancel=()=>{cancelled=true;waiting.close();waiting.remove();back()};
  waiting.querySelector('button').onclick=cancel;
  waiting.addEventListener('cancel',e=>{e.preventDefault();cancel()});
  import(new URL((key==='photo'?'photo-review444.mjs':'shipper-review444.mjs')+'?v=1504',D.baseURI).href).then(mod=>{
   if(cancelled||!waiting.open)return;
   waiting.close();waiting.remove();
   if(mode!=='menu'||D.querySelector('dialog[open]')||!mod.enter(back)){back();return}
   const shell=D.querySelector('#'+(key==='photo'?'photoReview444':'shipperReview444')+' > div')?.shadowRoot;
   for(const id of ['cityReturn','briefReturn']){const b=shell?.getElementById(id);if(b){b.textContent=label;b.setAttribute('aria-label',label.replace('‹ ',''))}}
  }).catch(e=>{console.error('Mở khu trực tiếp',e);if(!cancelled){waiting.close();waiting.remove();back()}});
  return true;
 }
 function enter(island=false,prefer){
  if(active())return true;
  if(mode==='hq'&&ldAccepted&&ldRewarded)ldResetMenu();
  if(ldAccepted||G.Q59Tap?.active||!art||!D.body||D.querySelector('dialog[open]'))return false;
  if(String(prefer).startsWith('activity-')){
   const key=String(prefer).slice(9);
   if(['fish','lab','pump','photo','quan'].includes(key)||key==='ship'&&G.QBike99?.owned())return nativeActivity444(key,island===true);
  }
  fromMap=island===true;
  clearKeys();s=read();const lead=mode==='board'&&G.Q75.unlocked(chosen)?chosen:G.Q75.main;
  h={x:s.x,z:s.z,dir:s.dir,running:false,id:lead};
  g={clock:0,area:s.area,freeHero:lead,hero:h,spots:[],npcs:[],view:'loading',cut:true,reduce:!!G.Q4J?.state?.reduce||matchMedia('(prefers-reduced-motion:reduce)').matches};
  zone(s.area);last=nextStep=0;frameReady=failed=false;
  root=D.createElement('dialog');root.id='do99';root.setAttribute('aria-label','Vào phố');
  root.innerHTML=`
   <canvas id="doCanvas" tabindex="-1" aria-label="Phố ven sông. Đi bằng WASD hoặc chạm mặt đường."></canvas>
   <div id="doHUD" hidden>
    <header><button id="doExit" aria-label="Quay lại" title="Quay lại (Esc)">‹</button>
    <button id="do99Quest"><small id="doPlace"></small><strong id="doTitle"></strong></button>
    <button id="doMap" data-do="places" aria-label="Hoạt động và bản đồ khu phố">Hoạt động</button></header>
    <div id="doStick" aria-hidden="true"><i id="doKnob"></i></div>
    <button id="doTip" title="Ẩn gợi ý"></button>
    <button id="doBuild" aria-keyshortcuts="B" title="Xây phố (B)">${G.V10BuildMark?.()||''}<span>Xây phố<small></small></span></button>
    <button id="doAct">Tới mục tiêu</button>
   </div>
   <button id="do99Next" hidden>
    <span id="doOpening"><small id="doHour"></small><b id="doPlaceIntro"></b><i>Vào phố</i></span>
    <span id="doLines"><b id="doWho"></b><span id="doWords"></span><small>Tiếp  ◆</small></span>
    <span id="doSkip">Bỏ qua  ›</span>
   </button>
   <section id="doCard" hidden><article id="doPaper"></article></section>
   <div id="doLoading">Đang lên đèn…</div>`;
  D.body.appendChild(root);root.showModal();bind();set('loading');syncAudio();if(!mute)snd.start();
  const generation=++sceneGen;
  art.ready.then(()=>Promise.all([snd.ready?.(),active()&&generation===sceneGen&&art.warm?.(g)]).catch(()=>{})).then(()=>{
   if(!active()||generation!==sceneGen)return;
   frameReady=true;last=0;
   if(g.view==='loading'){
    if(prefer){s.started=true;walk();if(String(prefer).startsWith('activity-')){const key=String(prefer).slice(9),d={photo:[1,'photoReview444'],lab:[1,'lab444'],fish:[1,'fish444'],pump:[4,'pump444'],ship:[0,'rice'],bike:[4,'mechanic'],nu:[g.zone===3?3:0,(G.QReview444?.snapshot()?.nu||0)===0?'rice':'nu444']}[key];if(d){if(key==='nu'&&G.QReview444?.snapshot()?.nu===4)petMenu();else direct444(d[0],d[1],key==='ship'?()=>ship.visit():undefined)();}}else openBuild(prefer)}
    else if(!s.started){s.started=true;intro(0)}
    else walk();
   }
  },()=>{if(active()&&generation===sceneGen)badArt()});
  raf=requestAnimationFrame(animate);return true;
 }
 function close(backToMap=true){
  if(!active())return;
  save();stop();clearKeys();cancelAnimationFrame(raf);sceneGen++;snd.pause(true);
  if($('pho143')?.open)$('pho143').close();
  root.close();root.remove();root=null;art.rest?.();
  if(backToMap&&fromMap&&mode==='menu')G.Q72Life.open(true);
 }
 function onResult(won){
  const v=read();
  if(won&&v.stage===5)write({...v,stage:7,area:2,x:218,z:22,dir:1});
 }
 function invitation(){
  const v=read();
  return v.stage===7?'Dạo phố':v.stage===5?'Săn thủy quái':v.started?'Qua sông':'Dạo phố';
 }
 G.QDo99=Object.freeze({enter,close,openBuild,releaseInput:stop,onResult,invitation,
  firstClue:()=>G.Q72Life.clue99(),get active(){return active()},get riding(){return active()&&!!g.ride},
  get position(){return {x:h.x,y:h.z,z:h.z,zone:[1,3,3,0,2][g.zone],walking:h.running,remaining:g.dest?1:0}},
  get state(){return active()?{stage:s.stage,view:g.view,area:g.zone,found:s.found,hero:h.id,dir:h.dir,longMount:!!g.longMount}:read()},
  encounter:()=>G.QRun99?.encounter()||null
 });
 for(const k of ['keydown','keyup'])G.addEventListener(k,keyboard,true);
 G.addEventListener('blur',()=>{if(active()){stop();save()}});
 G.addEventListener('pagehide',()=>{if(active())save()});
 D.addEventListener('visibilitychange',()=>{if(active()){stop();syncAudio();save()}});
 // In combat the real HUD and boss tells keep priority over coaching.
 const lessons=[['u4attack','J','Giữ Đánh để đánh liên tục'],['u4dash','K','Lướt khỏi vùng đỏ trước khi nó sáng lên'],['u4attack','J','Đánh trúng quái để tự ghi hồ sơ']];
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
  if(mode!=='play'||D.querySelector('dialog[open]')){tip?.remove();return}
  if(!tip?.isConnected){
   tip=D.createElement('button');tip.id='doLesson';tip.title='Ẩn hướng dẫn';tip.onclick=()=>{learned=3;tip.remove()};
   showTip();D.body.appendChild(tip);
  }
 },260);
})();
