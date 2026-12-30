// Lối về reads the campaign's own clock. Opening a destination never buys a
// level, hires a guard, starts a paid shift, or writes a second quest log.
(()=>{
 'use strict';
 const G=globalThis,D=document,by=id=>D.getElementById(id);
 const panel=D.createElement('dialog');
 panel.id='dan144';panel.setAttribute('aria-labelledby','title144');D.body.append(panel);
 const tabs=['Đi tiếp','Rèn đội','Khu phố','Tập thử'],names=['Duy','Dũng','Linh'];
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
   '<nav aria-label="Lối về">'+tabs.map((t,j)=>'<button type="button" aria-pressed="'+(i===j)+'" data-go144="tab-'+j+'">'+t+'</button>').join('')+'</nav>'+
   '<section aria-label="'+tabs[i]+'">'+[goal,forge,city,explore][i](p,c)+'</section>';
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
  const [action,id]=cmd.split('-');
  if(action==='tab')return paint(+id);
  panel.close();
  if(action==='close')return;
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
 };
 function hint(root){
  const dock=root.querySelector('[data-life=dan144]');if(!dock)return;
  dock.setAttribute('aria-haspopup','dialog');
  const sub=dock.querySelector('small');const label=sub?.textContent||'Chưa biết làm gì?';
  dock.setAttribute('aria-label','Lối về · '+label);dock.title=label;
 }
 G.QDan144=Object.freeze({open,hint});
})();
