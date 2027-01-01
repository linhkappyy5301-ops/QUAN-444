// Lối về reads the campaign's own clock. Opening a destination never buys a
// level, hires a guard, starts a paid shift, or writes a second quest log.
// The player picks a road: the story, or exploring. The choice only reorders
// what is suggested; every state below is read from the game's own saves.
(()=>{
 'use strict';
 const G=globalThis,D=document,by=id=>D.getElementById(id);
 const panel=D.createElement('dialog');
 panel.id='dan144';panel.setAttribute('aria-labelledby','title144');D.body.append(panel);
 const wayKey='qt444-loi-ve-v1',store=G.Q98Save.local;
 let way='';try{way=store.getItem(wayKey)||''}catch{}
 if(!['truyen','kham'].includes(way))way='';
 const exploring=()=>way==='kham';
 const choose=v=>{way=v;try{store.setItem(wayKey,v)}catch{}G.QCompass991?.refresh?.()};
 const tabs=()=>[exploring()?'Khám phá':'Đi tiếp','Rèn đội','Khu phố','Tập thử'],names=['Duy','Dũng','Linh'];
 const island=k=>by('life72')?.querySelector('[data-life="'+k+'"]')?.click();
 const btn=(cmd,title,main=false)=>'<button type="button" data-go144="'+cmd+'"'+(main?' class="hot144"':'')+'>'+title+'</button>';
 const actions=(...items)=>'<div class="row144">'+items.join('')+'</div>';
 const link=(cmd,title,note)=>btn(cmd,'<span><b>'+title+'</b><small>'+note+'</small></span><i aria-hidden="true">›</i>');
 const card=(title,copy,buttons)=>'<div class="card144"><h3>'+title+'</h3><p>'+copy+'</p>'+buttons+'</div>';
 const next=(p,c)=>{
  if(!p)return ['Cả đội đã về nhà','Khám phá quận hoặc xem lại câu chuyện.',btn('clock25','Xem lại truyện',true)];
  if(p.id==='set')return ['Hai lựa chọn','Thử nhánh còn lại để mở đường về.',btn('story-eye','Thử nhánh còn lại',true)];
  if(p.id==='home')return [p.name,p.todo,btn('story-home',p.cta,true)];
  if(c.due)return ['Giờ cuối đã điểm','Ra cổng: Bảy Móc, bản sao QUÁI! lêDUY, rồi Mắt Xanh.',btn('story-eye','Ra cổng',true)];
  if(p.id==='gate')return ['Hạ Bảy Móc','Tập đọc đòn miễn phí, rồi đấu thật.',actions(btn('story-drill','Đấu tập'),btn('story-gate','Đấu thật',true))];
  if(p.id==='copy')return ['Đối chứng bản sao','Đi cùng Linh và anh Dũng, đổi nhịp tấn công.',btn('story-copy','Đấu bản sao',true)];
  if(p.id==='first'&&!p.left)return [p.retry?'Trở lại cổng':'Mắt Xanh đã lộ mặt','Đã rèn +'+p.armor+'/72 máu. Thua trận thật lùi 2 ngày.',actions(btn('story-eyetry','Đấu tập'),btn('story-eye','Gặp Mắt Xanh',true))];
  if(p.id==='star'&&!p.left)return ['Đón sao băng','Né vòng đỏ, đánh trả khi Sao Băng rơi.',btn('mission','Nhận kèo săn',true)];
  const linh=G.Q75.unlocked(2),time=p.left?' Còn '+p.left+' buổi.':'';
  const copy={weeks:'Thắng kèo lấy xu và tiêu bản. Thắng 2 kèo để Linh vào đội.',heart:'Săn quái lấy nguyên liệu, dùng xu và tiêu bản rèn đội cho kèo sau.',star:'Săn quái, tập né để đón Sao Băng.',argue:'Hoàn thành một kèo để mở chuyện Hẻm Trên Cao.',chosen:'Cổng đã mở. Hoàn thành các buổi còn lại.',first:'Tiếp tục săn và rèn đội trước khi ra cổng.'};
  return [p.name,(copy[p.id]||p.todo)+time,actions(btn('mission',LD.completed===0?'Vào trận đầu tiên':'Nhận kèo',true),linh?btn('street99','Vào phố'):btn('lesson-ne','Tập né (tùy chọn)'))];
 };

 // ---- Nhà thám hiểm ------------------------------------------------------
 const safely=(f,other)=>{try{return f()??other}catch{return other}};
 const arr=a=>Array.isArray(a)?a:[];
 const sum=a=>arr(a).reduce((n,v)=>n+(+v||0),0);
 // Use settled actions, not the mere existence of a save object, as evidence.
 // These are hints, not quests: no unlock, grant, new timer or price is introduced.
 function features(){
  const T=G.Q75,review=safely(()=>G.QReview444.snapshot(),{}),garden=safely(()=>G.QBen444.snapshot(),{});
  const stage=safely(()=>G.QDo99.state.stage,0),duel=safely(()=>JSON.parse(store.getItem('q444-arena999-v1')||'{}').played,0);
  const lab=arr(garden.ranch).some(r=>r.egg||r.count>0||r.goods>0)||!!garden.album?.mutated||
   arr(LD.ben444?.garden?.plots).some(Boolean)||arr(garden.inventory).some(i=>['nam-mang','la-gi'].includes(i.id)&&i.type!=='seed'&&i.quantity>0);
  const rice=safely(()=>G.Q72Life.deliveries(),0)>0,ship=rice||arr(review.shipper?.log).some(r=>r?.n>0)||!!(LD.ship99?.paid&&arr(LD.ship99?.orders).some(o=>o?.done));
  const bike=!!safely(()=>G.QBike99.owned(),false),bikePrice=safely(()=>G.QBike99.price(),Infinity);
  const deliveredPhoto=Object.values(review.photo?.receipts||{}).some(r=>r?.event==='photo.evidence'&&typeof r.proof==='string'&&r.proof.length>0);
  const ore=arr(review.mine?.ore).filter(n=>n===3).length,food=!!safely(()=>G.QPho143.read().some(l=>l?.id==='food'),false);
  const cards=LD.tbc1500?.cards||safely(()=>JSON.parse(store.getItem('q444-card-prototype-v1')||'null'),null);
  const played=Number(cards?.thang||0)+Number(cards?.thua||0)+Number(cards?.hoaTran||0)>0;
  const stall=G.QQuan1500,stallReady=!!stall?.ready,stallOpened=!!stall?.opened;
  const foodCost=safely(()=>G.QPho143.shops.find(l=>l.id==='food').cost,Infinity);
  const hero=(i,name)=>({id:'nv'+i,title:'Mời '+name,note:T.condition(i),done:T.unlocked(i),state:T.progress(i).split(' · ')[0],go:'mission',cta:'Nhận kèo'});
  const trio=T.unlocked(1)&&T.unlocked(2);
  return [
   {id:'keo',title:'Thắng kèo đầu tiên',note:'Xu và tiêu bản dùng chung để rèn đội. Đồ nghề từ quái còn bán được.',done:LD.completed>0,go:'mission',cta:'Nhận kèo'},
   hero(2,'Linh'),
   ...(stall?[{id:'sap',title:'Thử Sạp Đồ Nghề',note:stallReady?'Dùng đồ nhặt từ quái giúp cư dân. Bán đủ món cần, xóm gửi đồ hỗ trợ kèo săn sau.':'Săn quái lấy ít nhất '+stall.N.least+' đồ nghề để mở sạp.',done:stallOpened,available:stallReady,go:stallReady?'job-quan':'mission',cta:stallReady?'Mở sạp':'Nhận kèo'}]:[]),
   hero(1,'Khứa Dũng'),
   {id:'cau',title:'Câu cá',note:'Bán cá lấy xu hoặc nấu cơm, tặng cư dân ở bến.',done:sum(LD.ben444?.log)>0,go:'fishmap444',cta:'Đi câu'},
   {id:'anh',title:'Săn ảnh dị thể',note:'Nộp ảnh cho anh Dũng. Mỗi loài mới có giấy ảnh rửa thẻ ở Đấu bài.',done:deliveredPhoto,go:'job-0',cta:'Đi chụp'},
   {id:'bom',title:'Khai thác 1 mạch ở Bơm 08',note:'Nhặt hết vỉa đá lấy hóa chất rửa thẻ. Pha khoáng để hỗ trợ săn, ươm hoặc xây phố.',done:ore>0,state:ore+'/6 mạch',go:'job-1',cta:'Đào đá'},
   {id:'vuon',title:'Chăm vườn hoặc ươm dị thể',note:'Nấm mang hồi máu khi săn. Mẫu đã quét đem ươm trong bình hoặc dùng rửa thẻ.',done:lab,go:'labmap444',cta:'Vào vườn'},
   {id:'bai',title:'Thử Tiêu Bản Chiến',note:'Ảnh, khoáng và mẫu săn là vật liệu để rửa thẻ. Đấu bài dùng chung ví xu.',done:played,go:'kham-bai',cta:'Đấu bài'},
   {id:'xe',title:'Mua xe máy',note:LD.coins>=bikePrice?'Dùng xu mua xe máy để mở việc giao hàng.':'Săn quái, bán đồ hoặc câu cá gom xu để mua xe.',done:bike,available:LD.coins>=bikePrice,go:'kham-xe',cta:'Xem xe'},
   {id:'com',title:'Giao hàng',note:bike?'Giao cơm để có xu và mở quán miễn phí.':'Cần xe máy của QUÁI! lêDUY để nhận đơn.',done:ship,available:bike,go:'job-2',cta:'Nhận đơn'},
   {id:'pho',title:'Xây quán đầu tiên',note:rice?'Cơm đã giao: xây Cơm sườn miễn phí, ghép với Xe bánh mì cho cả đội thêm máu.':'Giao cơm trước để mở quán miễn phí, hoặc dùng xu để xây.',done:food,available:rice||LD.coins>=foodCost,go:'build-food',cta:'Xây quán'},
   {id:'nu',title:'Nhận nuôi mèo Nu',note:'Cô Tư nghe tiếng mèo trong hẻm. Hỏi cô trước.',done:(review.pets||[]).includes('nu'),state:(review.nu||0)+'/4',go:'kham-nu',cta:(review.nu||0)===0?'Hỏi Cô Tư':'Tìm Nu'},
   {id:'dau',title:'Đấu trường',note:'3 đấu 3, không tốn lượt trong ngày.',done:duel>0,go:'kham-dau',cta:'Vào đấu'},
   {id:'song',title:'Qua sông săn thủy quái',note:'Mở Bến Cửa Mang. Đi từ bến trong phố.',done:stage>=7,state:Math.max(0,Math.min(4,stage-2))+'/4',go:'street99',cta:'Vào phố'},
   ...(trio?[hero(3,'Thiện Tori'),hero(4,'Lâm Di Khang'),hero(5,'Dacol')]:[])
  ];
 }
 const plans=()=>safely(()=>G.QPlan991.list(),[]).filter(o=>o.id!=='story');
 function groups(){
  const all=features(),list=plans(),pick=re=>list.filter(o=>re.test(o.id)).slice(0,3)
   .map(o=>({id:o.id,title:o.title,note:o.advice,state:o.progress,go:'plan:'+o.id,cta:o.cta,task:o}));
  const outfits=safely(()=>G.Q82.outfits(),[]),lead=G.Q75.main,hunts=Object.entries(safely(()=>G.Q82.hunts,{}));
  return [
   {id:'mo',name:'Trải nghiệm',have:all.filter(o=>o.done).length,all:all.length,rows:all.filter(o=>!o.done).sort((a,b)=>Number(a.available===false)-Number(b.available===false)),why:'Mỗi việc bổ sung nguyên liệu hay lợi thế cho việc khác.'},
   {id:'do',name:'Trang phục',have:outfits.filter(o=>o.owned).length,all:outfits.length,rows:pick(/^skin-/),why:'Mặc bộ nào có chiêu của bộ đó.'},
   {id:'chieu',name:'Chiêu và chỉ số',have:safely(()=>G.Q78Phong.level(lead),0)+Math.min(5,LD.upgrades[lead]||0),all:10,rows:pick(/^(tree|skill|forge)-/),why:'Tính cho người đang dẫn đội.'},
   {id:'suu',name:'Sưu tầm',have:hunts.filter(([id])=>G.Q82.got(id)).length,all:hunts.length,rows:pick(/^(sample-|day$|week$|case$)/),why:'Tiêu bản hiếm và thưởng ngày, tuần.'}
  ];
 }
 const nextFeature=()=>features().find(o=>!o.done&&o.available!==false);
 // The island card and the compass show the same first step as this page.
 function task(){
  const o=exploring()&&nextFeature();
  return o?{id:'kham-'+o.id,tag:'Nhà thám hiểm',title:o.title,progress:o.state||'Chưa mở',advice:o.note,action:'kham:'+o.go,cta:o.cta}:null;
 }
 const pathBar=()=>'<div class="path1473" role="group" aria-label="Chọn cách chơi">'+[['truyen','Cốt truyện'],['kham','Nhà thám hiểm']]
  .map(([id,name])=>'<button type="button" data-go144="way-'+id+'" aria-pressed="'+(way===id)+'">'+name+'</button>').join('')+'</div>';
 function ask(){
  const side=(id,face,name,copy)=>'<button type="button" class="road1473" data-go144="way-'+id+'"><img alt="" src="portraits1421/'+face+'.webp"><span><b>'+name+'</b><small>'+copy+'</small></span></button>';
  return '<p>Muốn chơi kiểu nào? Đổi lúc nào cũng được.</p>'+
   side('truyen','duy-evo','Tôi muốn chơi cốt truyện','28 ngày săn quái để tìm đường về nhà.')+
   side('kham','dung','Tôi là nhà thám hiểm','Câu cá, xây phố, sưu tầm áo và chiêu.');
 }
 function explorer(){
  const all=groups(),open=all.find(g=>g.rows.some(o=>o.available!==false)),first=open?.rows.find(o=>o.available!==false);
  const row=o=>btn(o.go,'<span><b>'+o.title+'</b><small>'+o.note+'</small></span><em>'+(o.state||'Mở')+'</em>');
  return pathBar()+(first?'<article class="card144 next1473"><small>Nên làm ngay · '+open.name+'</small><h3>'+first.title+'</h3><p>'+first.note+'</p>'+btn(first.go,first.cta,true)+'</article>':'')+
   all.map(g=>{
    const rows=g.rows.filter(o=>o!==first),full=!g.rows.length;
    return '<details class="group1473"><summary><span>'+g.name+'</span><i class="bar1473" aria-hidden="true"><i style="width:'+Math.round(100*g.have/Math.max(1,g.all))+'%"></i></i><strong>'+g.have+'/'+g.all+'</strong></summary><p>'+(full?'Đã xong hết phần này.':g.why)+'</p>'+
     (rows.length?'<div class="links144">'+rows.map(row).join('')+'</div>':'')+'</details>';
   }).join('')+'<details><summary>Việc này giúp việc kia ra sao?</summary><p>Săn quái → xu, tiêu bản và đồ nghề.</p><p>Bán đồ hoặc làm nghề → xu, vật liệu và thú đồng hành.</p><p>Rèn đội, xây phố, ươm dị thể → lợi thế cho kèo săn kế.</p></details>'+(G.QHem1480?.page()||'');
 }
 function goal(p,c){
  const [name,how,go]=next(p,c),done=!p||p.over;
  const chapter=done?'SAU BỐN TUẦN':'CHƯƠNG '+p.chapter+' / '+(p.total||9);
  const first=!!p&&p.id==='weeks'&&LD.completed===0;
  const brief=first?'Chọn kèo → Xếp đội → Vào trận. Thắng lấy xu và mẫu.':how;
  const rhythm=p?.id==='gate'||p?.id==='copy'?'gate':p?.id==='first'&&!p.left||c.due?'eye':p?.id==='star'&&!p.left?'star':done?'after':'hunt';
  // Keep secondary actions (practice / city / replay) available, but pull
  // them out of the primary call so the next step feels like play, not admin.
  const secondary=go.match(/<button[^>]*>(?:(?!<\/button>)[\s\S])*?<\/button>/g)||[];
  const hot=secondary.find(x=>x.includes('class="hot144"'))||secondary[0]||go;
  const optional=secondary.filter(x=>x!==hot);
  return '<article class="now144 wayHero442 playWay444" data-rhythm="'+rhythm+'"><div class="playWayArt444" aria-hidden="true"></div><div class="wayLead444"><span class="wayKicker442">'+chapter+'</span><h3>'+(first?'Vào trận đầu tiên':name)+'</h3><p>'+brief+'</p><div class="wayAction442">'+hot+'</div></div></article>'+
   (optional.length?'<details class="wayOptional444"><summary>Muốn chuẩn bị thêm?</summary><div>'+optional.join('')+'</div></details>':'')+
   '<button class="wayStory442" data-go144="clock25" type="button"><span>Xem cốt truyện</span><small>'+ (done?'Xem lại hành trình.':'Ngày '+c.day+'/28 · Còn '+c.left+' buổi')+'</small></button>'+
   (done?'':'<details><summary>Quy tắc 28 ngày</summary><p>Mỗi ngày 2 buổi. Thua kèo lùi 1 ngày; thua trùm truyện lùi 2 ngày. Vẫn có thể thử lại.</p></details>');
 }
 function road(p,c){
  if(!way)return ask();
  if(exploring())return explorer();
  const free=features().filter(o=>!o.done).length;
  return pathBar()+goal(p,c)+(free?'<div class="links144">'+link('way-kham','Còn '+free+' việc để khám phá','Xem danh sách thám hiểm.')+'</div>':'');
 }
 function forge(p){
  const order=[0,2,1],open=i=>G.Q75.unlocked(i),lv=i=>Math.min(4,LD.upgrades[i]||0);
  const weak=order.filter(i=>open(i)&&lv(i)<4).sort((a,b)=>lv(a)-lv(b))[0],locked=order.find(i=>!open(i));
  const trio=order.map(i=>btn(open(i)?'forge-'+i:'mission','<img alt="" src="'+portraitURL72(i)+'"><b>'+names[i]+'</b><small>'+(open(i)?lv(i)+'/4':'Mở khóa')+'</small>')).join('');
  const top='<p>Rèn cả ba: thêm tối đa <b>72 máu</b> khi đấu Mắt Xanh.</p><div class="trio144">'+trio+'</div>';
  const recruit=locked==null?'':link('mission','Mở '+names[locked],G.Q75.condition(locked));
  if(weak==null)return top+'<div class="links144">'+recruit+link('tab-0',p?'Đi tiếp câu chuyện':'Trở lại mục tiêu','Đã rèn đủ các thành viên hiện có.')+'</div>';
  const bill=ldForgePrice(weak),cash=bill.coins-LD.coins,gems=bill.crystals-LD.crystals;
  const bike=!!G.QBike99?.owned?.();
  const need=gems>0?'Thiếu '+gems+' Tiêu bản. Đi săn lấy thêm.':cash>0?'Thiếu '+G.QTien999.balance(cash)+' xu. '+(bike?'Giao cơm để kiếm.':'Săn quái hoặc bán đồ nghề để kiếm.'):'Đủ vật liệu. Bấm rèn.';
  const pay=btn('forge-'+weak,'Rèn '+names[weak],cash<=0&&gems<=0);
  return top+card('Ưu tiên '+names[weak]+' · cấp '+lv(weak)+' → '+(lv(weak)+1),need,actions(gems>0?btn('mission','Săn quái',true):cash>0?btn(bike?'job-2':'mission',bike?'Giao cơm':'Săn quái',true):pay))+
   '<div class="links144">'+recruit+link('lesson-cay','Luyện chiêu','Thử chọn nhánh ở Xưởng Sắt.')+'</div>';
 }
 function city(){
  const s=G.QPho143.status(),n=s.guards.length;
  const rice=G.Q72Life.deliveries()>0,bike=!!G.QBike99?.owned?.();
  const [part,title,hint]=!s.level?['food','Xây Cơm sườn',rice?'Đã giao cơm, xây quán miễn phí.':'Có thể dùng xu xây ngay, hoặc giao cơm để mở miễn phí.']:
   !s.shelter?['shelter','Xây Khu bảo hộ','Dân ở gần sẽ đánh phụ khi gặp quái.']:
   !s.watch?['watch','Dựng Chốt gác','Đặt cạnh Khu bảo hộ để tăng sức đội canh.']:
   !n?['guards','Thuê người canh','Chọn người, xem giá rồi bấm Thuê. Chỉ trả một lần.']:
   ['milestones','Xem mốc khu phố','Nâng Chốt gác lên cấp 3 rồi cấp 5 để thuê tối đa ba người.'];
  return '<p><b>Vào phố → Xây phố</b> · Cấp '+s.level+' · '+n+' người canh</p>'+
   card(title,hint,actions(btn('build-'+part,title,true),part==='food'?(rice?'':bike?btn('job-2','Giao cơm'):btn('mission','Kiếm xu từ kèo')):btn('street99','Vào phố')))+
   '<div class="links144">'+link('build-services','Dịch vụ · 3 ô mỗi khu','Mở Gợi ý để chọn hướng xây.')+'</div>'+
   '<details><summary>Chọn hướng xây nào?</summary>'+G.QGoi144.plans.map(x=>'<p><b>'+x.name+'</b> · '+x.desc+'</p>').join('')+'</details>'+
   '<div class="links144">'+[
    ['shelter','Khu bảo hộ','Dân đánh phụ khi có quái ở gần.'],
    ['watch','Chốt gác','Cạnh Khu bảo hộ, đội canh mạnh hơn.'],
    ['guards','Đội canh phố','Dựng Chốt gác rồi thuê người bảo vệ.'],
    ['hq','Trụ sở Xuân Về','Đỡ đòn đầu mỗi kèo, tăng sức dân và đội canh.'],
    ['cafe','Cà phê','Hồi năng lượng, tốt hơn khi cạnh Trụ sở.'],
    ['milestones','Mốc khu phố','Xem sức mạnh và thưởng khi xây thêm.']
   ].filter(x=>x[0]!==part).map(([id,t,d])=>link('build-'+id,t,d)).join('')+'</div>';
 }
 function explore(){
  const labels=['Né, đánh trả, hóa thân','Kèo, công tuần, truyện','Xếp đội, đồ, đấu trường','Rèn, chiêu, tiêu bản','Ảnh, đào, cơm, tờ rơi','Xây, bài tập thẻ, săn trùm'];
  const icons=['danh','cong','goi','cay','tieu','the'];
  return '<p>Tập từng thao tác. <b>Không tốn lượt hoặc vật phẩm.</b></p><div class="learn144">'+
   G.QThu1436.groups.map(({name,lessons},i)=>btn('lesson-'+lessons[0],(G.Q30Coach?.icon(icons[i])||'')+'<b>'+name+' · '+lessons.length+'</b><small>'+labels[i]+'</small>')).join('')+'</div>';
 }
 function paint(i){
  const p=G.Q25Campaign.plan(),c=G.Q25Clock.read(),done=!p||p.over;
  panel.innerHTML='<header><small>'+(done?'Đã qua bốn tuần':'Ngày '+c.day+'/28 · Còn '+c.left+' buổi')+'</small>'+
   '<h2 id="title144">'+'LỐI VỀ'+'</h2><button type="button" data-go144="close" aria-label="Đóng">×</button></header>'+
   '<nav aria-label="Lối về">'+tabs().map((t,j)=>'<button type="button" aria-pressed="'+(i===j)+'" data-go144="tab-'+j+'">'+t+'</button>').join('')+'</nav>'+
   '<section aria-label="'+tabs()[i]+'">'+[road,forge,city,explore][i](p,c)+'</section>';
  if(panel.open)panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 }
 function open(){
  if(panel.open||!by('life72')?.open||!by('life72').querySelector('.home86'))return false;
  const host=D.fullscreenElement||D.body;
  if(panel.parentNode!==host)host.append(panel);
  paint(0);panel.showModal();return true;
 }
 panel.onclick=e=>{
  const cmd=e.target.closest('button')?.dataset.go144;if(!cmd)return;
  if(cmd.startsWith('way-')){choose(cmd.slice(4));paint(0);panel.querySelector('section').scrollTop=0;return}
  if(cmd.startsWith('tab-'))return paint(+cmd.slice(4));
  run(cmd);
 };
 // Shared by this page and by the island's task card.
 function run(cmd){
  const [action,id]=cmd.split('-');
  // A place chosen from this list no longer waits for its introduction.
  G.QDanDuong?.open(['build','job','kham'].includes(action)?'street99':action);
  if(panel.open)panel.close();
  if(action==='close')return;
  if(cmd.startsWith('plan:')){const o=plans().find(o=>o.id===cmd.slice(5));if(o)G.QCompass991.go(o);return}
  if(action==='kham'){
   island('exit');
   if(id==='xe'||id==='nu'){if(!G.QDo99?.enter(true,'activity-'+(id==='xe'?'bike':'nu')))G.Q72Life.open(true)}
   else if(id==='bai'){if(!ldGoCards1500())G.Q72Life.open(true)}
   else by('arena999Open')?.click();
   return;
  }
  if(action==='lesson'){
   island('guide92');
   D.querySelector('#hd78guide[open] #hd78tab-demo')?.click();
   const host=D.querySelector('#hd78guide[open] .body78');
   if(host)G.QThu1436.mount(host,id);
  }else if(action==='story')G.Q25Campaign.go(id);
  else if(action==='forge')G.Q16Forge.open(+id,'stats');
  else if(action==='job'){island('exit');const target=id==='quan'?'quan':['photo','pump','ship'][+id];if(!target||!G.QDo99?.enter(true,'activity-'+target))G.Q72Life.open(true)}
  else if(action==='build'){
   island('exit');
   if(!G.QDo99?.enter(true,id))G.Q72Life.open(true);
  }else if(action==='prizes'){
   island('exit');
   const restore=()=>{if(mode==='menu'&&!D.querySelector('dialog[open]'))G.Q72Life.open(true)};
   if(G.Q82.open('prizes'))by('missions82').addEventListener('close',restore,{once:true});else restore();
  }else island(cmd);
 }
 function hint(root){
  const dock=root.querySelector('[data-life=dan144]');if(!dock)return;
  dock.setAttribute('aria-haspopup','dialog');
  const sub=dock.querySelector('small'),mine=task();if(sub&&mine)sub.textContent=mine.title;
  const label=sub?.textContent||'Chưa biết làm gì?';
  dock.setAttribute('aria-label','Lối về · '+label);dock.title=label;
 }
 G.QDan144=Object.freeze({open,hint,task,run,get way(){return way}});
})();
