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
  if(c.due)return ['Giờ cuối đã điểm','Ra cổng: Bảy Móc, bản sao Quái Lê Duy, rồi Mắt Xanh.',btn('story-eye','Ra cổng',true)];
  if(p.id==='gate')return ['Hạ Bảy Móc','Tập đọc đòn miễn phí, rồi đấu thật.',actions(btn('story-drill','Đấu tập'),btn('story-gate','Đấu thật',true))];
  if(p.id==='copy')return ['Đối chứng bản sao','Đi cùng Linh và anh Dũng, đổi nhịp tấn công.',btn('story-copy','Đấu bản sao',true)];
  if(p.id==='first'&&!p.left)return [p.retry?'Trở lại cổng':'Mắt Xanh đã lộ mặt','Đã rèn +'+p.armor+'/72 máu. Thua trận thật lùi 2 ngày.',actions(btn('story-eyetry','Đấu tập'),btn('story-eye','Gặp Mắt Xanh',true))];
  if(p.id==='star'&&!p.left)return ['Đón sao băng','Né vòng đỏ, đánh trả khi Sao Băng rơi.',btn('mission','Nhận kèo săn',true)];
  const linh=G.Q75.unlocked(2),time=p.left?' Còn '+p.left+' buổi.':'';
  const copy={weeks:'Thắng kèo săn đầu tiên, rồi về đảo.',heart:'Thắng kèo, về đảo nghe chuyện.',star:'Săn quái, tập né để đón Sao Băng.',argue:'Hoàn thành một kèo để mở chuyện Hẻm Trên Cao.',chosen:'Cổng đã mở. Hoàn thành các buổi còn lại.',first:'Tiếp tục săn và rèn đội trước khi ra cổng.'};
  return [p.name,(copy[p.id]||p.todo)+time,actions(btn('mission',LD.completed===0?'Vào trận đầu tiên':'Nhận kèo',true),linh?btn('street99','Vào phố'):btn('lesson-ne','Tập né (tùy chọn)'))];
 };

 // ---- Nhà thám hiểm ------------------------------------------------------
 const safely=(f,other)=>{try{return f()??other}catch{return other}};
 const sum=a=>(a||[]).reduce((n,v)=>n+(+v||0),0);
 function features(){
  const T=G.Q75,review=safely(()=>G.QReview444.snapshot(),{}),city=safely(()=>G.QPho143.status(),{}),garden=safely(()=>G.QBen444.snapshot(),{});
  const stage=safely(()=>G.QDo99.state.stage,0),duel=safely(()=>JSON.parse(store.getItem('q444-arena999-v1')||'{}').played,0);
  const lab=(garden.ranch||[]).some(r=>r.species!=null||r.egg||r.goods)||(garden.inventory||[]).some(i=>i.type!=='seed'&&i.quantity>0);
  const hero=(i,name)=>({id:'nv'+i,title:'Mời '+name,note:T.condition(i),done:T.unlocked(i),state:T.progress(i).split(' · ')[0],go:'mission',cta:'Nhận kèo'});
  const trio=T.unlocked(1)&&T.unlocked(2);
  return [
   {id:'keo',title:'Thắng kèo đầu tiên',note:'Có xu và tiêu bản để mở mọi thứ còn lại.',done:LD.completed>0,go:'mission',cta:'Nhận kèo'},
   hero(2,'Linh'),
   {id:'cau',title:'Câu cá',note:'Bến Hàm Cá. Cá đem bán hoặc kho cơm.',done:sum(LD.ben444?.log)>0,go:'fishmap444',cta:'Ra bến'},
   {id:'vuon',title:'Vườn 444',note:'Trồng nấm, ấp trứng dị thể.',done:lab,go:'labmap444',cta:'Vào vườn'},
   {id:'com',title:'Giao cơm cho Cô Tư',note:'Việc kiếm xu đều nhất. Giao xong được xây quán.',done:!!(LD.ship99?.paid||review.shipper||city.level),go:'job-2',cta:'Ghé Cô Tư'},
   {id:'pho',title:'Xây quán đầu tiên',note:'Quán cho cả đội thêm máu và công.',done:city.level>0,go:'build-food',cta:'Xây quán'},
   hero(1,'Khứa Dũng'),
   {id:'anh',title:'Săn ảnh dị thể',note:'Chụp ở Bến Hàm Cá, rửa ảnh lấy thưởng.',done:Object.keys(review.photo?.receipts||{}).length>0,go:'job-0',cta:'Đi chụp'},
   {id:'bom',title:'Xưởng Bơm 08',note:'Đào thêm tiêu bản để rèn và luyện chiêu.',done:!!review.mine,go:'job-1',cta:'Xuống xưởng'},
   {id:'nu',title:'Nhận nuôi mèo Nu',note:'Cô Tư nghe tiếng mèo trong hẻm. Hỏi cô trước.',done:(review.pets||[]).includes('nu'),state:(review.nu||0)+'/4',go:'job-2',cta:'Hỏi Cô Tư'},
   {id:'xe',title:'Mua xe máy',note:'Ông Ốc bán ở Hẻm cơ khí. Có xe chạy nhanh hơn.',done:!!safely(()=>G.QBike99.owned(),false),go:'kham-xe',cta:'Xem xe'},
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
   {id:'mo',name:'Mở tính năng',have:all.filter(o=>o.done).length,all:all.length,rows:all.filter(o=>!o.done),why:'Mỗi việc mở thêm một chỗ chơi.'},
   {id:'do',name:'Trang phục',have:outfits.filter(o=>o.owned).length,all:outfits.length,rows:pick(/^skin-/),why:'Mặc bộ nào có chiêu của bộ đó.'},
   {id:'chieu',name:'Chiêu và chỉ số',have:safely(()=>G.Q78Phong.level(lead),0)+Math.min(5,LD.upgrades[lead]||0),all:10,rows:pick(/^(tree|skill|forge)-/),why:'Tính cho người đang dẫn đội.'},
   {id:'suu',name:'Sưu tầm',have:hunts.filter(([id])=>G.Q82.got(id)).length,all:hunts.length,rows:pick(/^(sample-|day$|week$|case$)/),why:'Tiêu bản hiếm và thưởng ngày, tuần.'}
  ];
 }
 const nextFeature=()=>features().find(o=>!o.done);
 // The island card and the compass show the same first step as this page.
 function task(){
  const o=exploring()&&nextFeature();
  return o?{id:'kham-'+o.id,tag:'Nhà thám hiểm',title:o.title,progress:o.state||'Chưa mở',advice:o.note,action:'kham:'+o.go,cta:o.cta}:null;
 }
 const pathBar=()=>'<div class="path1473" role="group" aria-label="Chọn cách chơi">'+[['truyen','Cốt truyện'],['kham','Nhà thám hiểm']]
  .map(([id,name])=>'<button type="button" data-go144="way-'+id+'" aria-pressed="'+(way===id)+'">'+name+'</button>').join('')+'</div>';
 function ask(){
  const side=(id,face,name,copy)=>'<button type="button" class="road1473" data-go144="way-'+id+'"><img alt="" src="portraits1421/'+face+'.webp"><span><b>'+name+'</b><small>'+copy+'</small></span></button>';
  return '<p>Bạn muốn chơi kiểu nào? Đổi lại lúc nào cũng được, không mất gì.</p>'+
   side('truyen','duy-evo','Tôi muốn chơi cốt truyện','Theo chuyện 28 ngày: săn quái, rèn đội, gặp Mắt Xanh rồi về nhà.')+
   side('kham','dung','Tôi là nhà thám hiểm','Mở hết Quận 444: câu cá, vườn, xây phố, xe máy, rồi trang phục, chiêu, đồ sưu tầm.');
 }
 function explorer(){
  const all=groups(),open=all.find(g=>g.rows.length),first=open?.rows[0];
  const row=o=>btn(o.go,'<span><b>'+o.title+'</b><small>'+o.note+'</small></span><em>'+(o.state||'Mở')+'</em>');
  return pathBar()+(first?'<article class="card144 next1473"><small>Nên làm ngay · '+open.name+'</small><h3>'+first.title+'</h3><p>'+first.note+'</p>'+btn(first.go,first.cta,true)+'</article>':'')+
   all.map(g=>{
    const rows=g.rows.filter(o=>o!==first),full=!g.rows.length;
    return '<details class="group1473"'+(g===open?' open':'')+'><summary><span>'+g.name+'</span><i class="bar1473" aria-hidden="true"><i style="width:'+Math.round(100*g.have/Math.max(1,g.all))+'%"></i></i><strong>'+g.have+'/'+g.all+'</strong></summary><p>'+(full?'Đã xong hết phần này.':g.why)+'</p>'+
     (rows.length?'<div class="links144">'+rows.map(row).join('')+'</div>':'')+'</details>';
   }).join('');
 }
 function goal(p,c){
  const [name,how,go]=next(p,c),done=!p||p.over;
  const chapter=done?'SAU BỐN TUẦN':'CHƯƠNG '+p.chapter+' / '+(p.total||9);
  const first=!!p&&p.id==='weeks'&&LD.completed===0;
  const brief=first?'Chọn kèo → Xếp đội → Vào trận.':how;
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
  return pathBar()+goal(p,c)+(free?'<div class="links144">'+link('way-kham','Còn '+free+' tính năng chưa mở','Câu cá, xây phố, trang phục, chiêu. Xem danh sách của nhà thám hiểm.')+'</div>':'');
 }
 function forge(p){
  const order=[0,2,1],open=i=>G.Q75.unlocked(i),lv=i=>Math.min(4,LD.upgrades[i]||0);
  const weak=order.filter(i=>open(i)&&lv(i)<4).sort((a,b)=>lv(a)-lv(b))[0],locked=order.find(i=>!open(i));
  const trio=order.map(i=>btn(open(i)?'forge-'+i:'mission','<img alt="" src="'+portraitURL72(i)+'"><b>'+names[i]+'</b><small>'+(open(i)?lv(i)+'/4':'Mở khóa')+'</small>')).join('');
  const top='<p>Rèn ba thành viên để có thêm tối đa <b>72 máu</b> khi đấu Mắt Xanh.</p><div class="trio144">'+trio+'</div>';
  const recruit=locked==null?'':link('mission','Mở '+names[locked],G.Q75.condition(locked));
  if(weak==null)return top+'<div class="links144">'+recruit+link('tab-0',p?'Đi tiếp câu chuyện':'Trở lại mục tiêu','Đã rèn đủ các thành viên hiện có.')+'</div>';
  const bill=ldForgePrice(weak),cash=bill.coins-LD.coins,gems=bill.crystals-LD.crystals;
  const need=gems>0?'Thiếu '+gems+' Tiêu bản. Ghé Bơm 08.':cash>0?'Thiếu '+G.QTien999.balance(cash)+' xu. Giao cơm để kiếm.':'Đủ vật liệu. Bấm rèn.';
  const pay=btn('forge-'+weak,'Rèn '+names[weak],cash<=0&&gems<=0);
  return top+card('Ưu tiên '+names[weak]+' · cấp '+lv(weak)+' → '+(lv(weak)+1),need,actions(pay,gems>0?btn('job-1','Xưởng Bơm',true):cash>0?btn('job-2','Giao cơm',true):''))+
   '<div class="links144">'+recruit+link('lesson-cay','Luyện chiêu','Thử chọn nhánh ở Xưởng Sắt.')+'</div>';
 }
 function city(){
  const s=G.QPho143.status(),n=s.guards.length;
  const [part,title,hint]=!s.level?['food','Xây Cơm sườn','Giao cơm trước để xây miễn phí.']:
   !s.shelter?['shelter','Xây Khu bảo hộ','Dân ở gần sẽ đánh phụ khi gặp quái.']:
   !s.watch?['watch','Dựng Chốt gác','Đặt cạnh Khu bảo hộ để tăng sức đội canh.']:
   !n?['guards','Thuê người canh','Chọn người, xem giá rồi bấm Thuê. Chỉ trả một lần.']:
   ['milestones','Xem mốc khu phố','Nâng Chốt gác lên cấp 3 rồi cấp 5 để thuê tối đa ba người.'];
  return '<p><b>Vào phố → Xây phố</b> · Cấp '+s.level+' · '+n+' người canh</p>'+
   card(title,hint,actions(btn('build-'+part,title,true),part==='food'?btn('job-2','Giao cơm'):btn('street99','Vào phố')))+
   '<div class="links144">'+link('build-services','Dịch vụ · 3 ô mỗi khu','Mở Gợi ý để chọn hướng xây cho 5 khu. Có thể xây trùng.')+'</div>'+
   '<details><summary>Chọn hướng xây nào?</summary>'+G.QGoi144.plans.map(x=>'<p><b>'+x.name+'</b> · '+x.desc+'</p>').join('')+'</details>'+
   '<div class="links144">'+[
    ['shelter','Khu bảo hộ','Dân đánh phụ khi có quái ở gần.'],
    ['watch','Chốt gác','Đặt cạnh Khu bảo hộ để đội canh mạnh hơn.'],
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
   if(id==='xe'){if(!G.QDo99?.enter(true,'activity-bike'))G.Q72Life.open(true)}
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
  else if(action==='job'){island('exit');const target=['photo','pump','ship'][+id];if(!target||!G.QDo99?.enter(true,'activity-'+target))G.Q72Life.open(true)}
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
