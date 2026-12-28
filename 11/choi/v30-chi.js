// 11.1 · Chỉ đường. One short illustrated lesson, the first time each part of
// the game is actually in front of the player. In a fight it never pauses and
// clears itself when the action is done. Also the keyboard safety net.
(()=>{
 'use strict';
 const G=globalThis,D=document,KEY='q444-chi-duong-v1',store=G.Q98Save.local,by=id=>D.getElementById(id);
 let S={off:0,seen:{}};
 try{const a=JSON.parse(store.getItem(KEY));if(a?.seen)S={off:a.off?1:0,seen:a.seen};delete S.seen.ren;delete S.seen.nhiem}
 catch{}
 const save=()=>{try{store.setItem(KEY,JSON.stringify(S))}catch{}};
 // Players who already know the street only meet what is new.
 if(!store.getItem(KEY)){if((LD.completed||0)>=3)for(const k of ['di','danh','ne','quet','tieu','cong','dao2','keo','brief','doi'])S.seen[k]=1;save()}
 const touch=()=>!!U4.touch,k=(pc,phone)=>touch()?phone:pc;
 const svg=(body,extra='')=>'<svg viewBox="0 0 120 72" aria-hidden="true" class="tranh30 '+extra+'">'+body+'</svg>';
 const man=(x,y=0,c='#f3dfb4')=>'<g transform="translate('+x+' '+y+')" fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="18" r="6" fill="'+c+'"/><path d="M0 26v16M0 30l-9 7M0 30l9 7M0 42l-7 14M0 42l7 14"/></g>';
 const beast=(x,y=0)=>'<g transform="translate('+x+' '+y+')"><path d="M-13 56C-18 36-10 24 0 24s18 12 13 32l-6-5-7 5-7-5z" fill="#d9502f"/><path d="M-10 27l-4-9 9 5M10 27l4-9-9 5" fill="#d9502f"/><circle cx="-4" cy="35" r="2.6" fill="#ffe9a8"/><circle cx="5" cy="35" r="2.6" fill="#ffe9a8"/></g>';
 const art={
  di:svg('<g class="a-di">'+man(34)+'</g><path class="a-chay" d="M54 40h40m-10-9 10 9-10 9" fill="none" stroke="#b7f764" stroke-width="5" stroke-linecap="round"/>'),
  danh:svg(man(32)+beast(86)+'<path class="a-nhay" d="M50 20q26 14 14 40" fill="none" stroke="#fff1cc" stroke-width="6" stroke-linecap="round"/>'),
  ne:svg('<ellipse class="a-nhay" cx="38" cy="58" rx="26" ry="9" fill="#ff3b3066" stroke="#ff5a4a" stroke-width="3"/>'+man(38,0,'#f3dfb455')+'<g class="a-luot">'+man(38)+'</g>'),
  quet:svg(man(30)+beast(88)+'<circle class="a-vong" cx="30" cy="38" r="18" fill="none" stroke="#79ebd0" stroke-width="4"/><path d="M75 16h-7v9M101 16h7v9M75 64h-7v-9M101 64h7v-9" fill="none" stroke="#79ebd0" stroke-width="3"/>'),
  chieu:svg(man(30)+beast(90)+'<path class="a-nhay" d="M44 36l22-16-6 14 14-3-22 20 6-13z" fill="#ffd481"/>'),
  hoa:svg('<path class="a-nhay" d="M60 6c18 18 26 28 22 44-3 12-12 18-22 18s-19-6-22-18C34 36 52 30 60 6z" fill="#d9502f"/>'+man(60,4)),
  goi:svg(man(28)+'<g class="a-roi">'+man(66,0,'#addfff')+'</g>'+beast(98)),
  tui:svg(man(38)+'<g class="a-nhay"><rect x="70" y="22" width="32" height="26" rx="4" fill="#fff1cc"/><path d="M86 27v16M78 35h16" stroke="#d9502f" stroke-width="6"/></g>'),
  tieu:svg(man(30)+'<g class="a-roi"><path d="M80 18h14v6l5 7v22H75V31l5-7z" fill="#72e5ac"/></g>'),
  cong:svg('<g class="a-di">'+man(34)+'</g><path d="M76 62V18q14-12 28 0v44z" fill="#b7f76433" stroke="#b7f764" stroke-width="4"/><path class="a-chay" d="M52 42h18m-7-7 7 7-7 7" fill="none" stroke="#b7f764" stroke-width="5"/>'),
  trum:svg(man(22)+'<g transform="translate(82 -18) scale(1.45)">'+beast(0)+'</g><path class="a-nhay" d="M38 60h34" stroke="#ff5a4a" stroke-width="7"/>'),
  sao:svg('<g class="a-roi"><path d="M92 8 62 40" stroke="#ffe49a" stroke-width="6"/><circle cx="58" cy="44" r="10" fill="#ffb449"/></g>'+man(26)),
  the:svg('<g fill="#f3dfb4"><rect x="12" y="14" width="28" height="44" rx="3"/><rect class="a-nhac" x="46" y="10" width="28" height="48" rx="3" fill="#ffd481"/><rect x="80" y="14" width="28" height="44" rx="3"/></g><path d="M52 24h16M52 32h16M18 28h16M86 28h16" stroke="#7a3a22" stroke-width="3"/>'),
  bup:svg('<path d="M30 62h60M38 52h40l8-14H34z" fill="#c0884b"/><g class="a-dap"><path d="M56 10h30v12H56z" fill="#f3dfb4"/><path d="M70 22v18" stroke="#f3dfb4" stroke-width="5"/></g>'),
  gio:svg('<circle cx="60" cy="37" r="27" fill="none" stroke="#f3dfb4" stroke-width="5"/><path class="a-quay" d="M60 37V18" stroke="#ef5a36" stroke-width="5" stroke-linecap="round"/><path d="M60 37h12" stroke="#f3dfb4" stroke-width="5" stroke-linecap="round"/>')
 };
 const near=r=>enemies.some(e=>!e.dead&&dist(e,player)<r);
 let walked=0,px=0,py=0,mark0=null;
 // when → show, done → clear. Order is priority.
 const fight=[
  ['di','Di chuyển',()=>k('Giữ <kbd>W A S D</kbd> để đi. Thêm <kbd>Shift</kbd> để chạy.','Kéo cần bên trái để đi. Kéo sát mép để chạy.'),()=>areaTime>.4,()=>walked>90,'#u4stick'],
  ['danh','Đánh',()=>k('Lại gần rồi giữ <kbd>J</kbd>. Đội trưởng tự nhắm con gần nhất.','Lại gần rồi giữ <kbd>ĐÁNH</kbd>. Đội trưởng tự nhắm con gần nhất.'),()=>near(300)&&S.seen.di,()=>kills>mark0.kills,'#u4attack'],
  ['ne','Né',()=>'Vệt đỏ là chỗ sắp trúng đòn. '+k('Bấm <kbd>K</kbd>','Chạm <kbd>LƯỚT</kbd>')+' để lướt ra.',()=>near(190)&&S.seen.danh,()=>player.dash>0,'#u4dash'],
  ['quet','Quét',()=>k('Bấm <kbd>E</kbd>','Chạm <kbd>QUÉT</kbd>')+' gần quái hoặc vật chứng. Quái khựng lại, ăn thêm 25% sát thương.',()=>(near(150)||!!closestSample)&&S.seen.ne,()=>scanCD>0,'#u4act'],
  ['tieu','Tiêu bản',()=>'Đi ngang lọ phát sáng để nhặt. Dùng để rèn đồ và luyện chiêu.',()=>S.seen.danh&&!near(220)&&crystals.some(c=>!c.got),()=>totalCrystals>mark0.gem],
  ['chieu','Chiêu',()=>k('Bấm <kbd>U</kbd> để ra chiêu. Tốn năng lượng, có hồi chiêu.','Chạm ô chiêu trên nút Đánh. Tốn năng lượng, có hồi chiêu.'),()=>near(230)&&kills>=2&&G.Q444Next?.state?.cool[0]<=0,()=>G.Q444Next.state.cool[0]>0||active!==0&&G.Q444Next.state.cool[active]>0,'#q4skill0'],
  ['tui','Túi cứu thương',()=>k('Bấm <kbd>H</kbd>','Chạm nút túi')+' hồi 35 máu. Mỗi kèo dùng một lần.',()=>ldGear==='medkit'&&!ldKitUsed&&party[active].hp<party[active].maxhp*.5,()=>ldKitUsed,'#u4bag'],
  ['hoa','Hóa thân',()=>'Đầy lực rồi! '+k('Bấm <kbd>Q</kbd>','Chạm nút hóa thân')+' để hóa thân trong '+(active===8||active===9?9:13)+' giây.',()=>charge>=100&&combatHits>=4&&over<=0,()=>over>0,'#u4over'],
  ['goi','Gọi đồng đội',()=>k('Bấm <kbd>1</kbd> hoặc <kbd>2</kbd>','Chạm chân dung')+' để đồng đội nhảy vào ra chiêu.',()=>near(230)&&supports().length>0&&S.seen.ne,()=>supportCD.some(n=>n>0),'#u4sup0'],
  ['cong','Qua cổng',()=>k('Bấm <kbd>N</kbd> để tự đi ra cổng sáng.','Giữ thanh mục tiêu để tự đi ra cổng sáng.')+' Thưởng tính khi bạn ra tới nơi.',()=>Q4.clear,()=>!Q4.clear,'.u4pill'],
  ['trum','Đánh trùm',()=>'Chờ trùm ra đòn hụt rồi mới lao vô. Để dành hóa thân cho lúc này.',()=>boss&&!boss.dead&&boss.awake,()=>false],
  ['sao','Sao băng',()=>'Có 30 giây để hạ sao băng lấy tiền. Không hạ cũng không sao, cứ đi tiếp.',()=>G.Q64Meteor?.state?.active&&G.Q64Meteor.state.phase==='hunt',()=>!G.Q64Meteor?.state?.active]
 ];
 // [id, is it on screen, steps: selector · picture · title · text]
 const dlg=id=>by(id)?.open?by(id):null;
 const pages=[
  ['truyen2',()=>dlg('life72')?.querySelector('.home86:not(.landing93)'),[
   ['#clock25','cong','Cốt truyện','Đích đến là gặp Mắt Xanh trong 28 ngày. Bấm vào đây để xem chương hiện tại và luật thế giới.'],
   ['.case86','the','Việc cần làm','Luôn chỉ bước tiếp theo của truyện. Đội còn yếu thì nó giao bài luyện trước.']]],
  ['sotruyen2',()=>{const d=dlg('story25');return d?.classList.contains('so30')?d:null},[
   ['.nay','cong','Chương đang mở','Làm đúng việc ghi ở đây là truyện đi tiếp. Chương sau tự mở khi đủ buổi.'],
   ['.luat30 summary','gio','Luật thế giới','Thắng thì đi tới một buổi. Thua kèo lùi một ngày, thua trùm truyện lùi hai ngày. Tiền và đồ vẫn giữ.']]],
  ['dao2',()=>dlg('life72')?.querySelector('.home86:not(.landing93)'),[
   ['[data-life=mission],[data-life=board]','the','Nhận kèo','Chỗ kiếm tiền chính. Mỗi kèo tốn một buổi. Một tuần có 14 buổi.'],
   ['[data-life=crew],[data-life=jobs23]','gio','Việc lẻ','Chụp ảnh, đào đá, giao cơm, phát tờ rơi. Làm giỏi thì lên hạng F tới S.'],
   ['[data-life=hq]','bup','Trụ sở','Xếp đội, rèn chỉ số, luyện chiêu, thay trang phục.']]],
  ['keo',()=>mode==='board'&&by('ldOffer0')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['#ldOffer0','the','Ba hồ sơ','Chữ cái là độ khó, F dễ nhất, S khó nhất. Màu càng sáng thì càng khó và thưởng càng lớn.'],
   ['#harder68','trum','Kèo khó hơn','Thưởng cao hơn, nhưng thua thì mất tiền và vào lượt sau thiếu máu.'],
   ['#draw87','quet','Bốc lại','Không ưng thì bốc lại. Miễn phí.']]],
  ['brief',()=>mode==='brief'&&by('ready792')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.goals60','tieu','Mục tiêu','Làm đủ mấy ô này rồi ra cổng là thắng.'],
   ['#ready792','cong','Vào trận','Dùng đội và đồ hiện tại. Muốn đổi thì bấm nút bên cạnh.']]],
  ['doi',()=>dlg('doi75'),[
   ['.seats75','goi','Ba vị trí','Một người dẫn do bạn điều khiển. Hai người hỗ trợ, gọi ra khi cần.'],
   ['.zones75','the','Chọn người','Bấm vị trí trước, rồi bấm người muốn đưa vào. Có ổ khóa thì bấm để xem cách mở.']]],
  ['ket',()=>mode==='end'&&by('next30')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.a5grade','trum','Hạng đêm nay','Nối đòn dài, ít dính đòn, xong nhanh thì hạng cao và được thưởng thêm.'],
   ['#next30','cong','Kèo tiếp','Vào thẳng kèo mới, khỏi về đảo. Không ưng thì bấm Đổi kèo khác.']]],
  ['viec',()=>dlg('life72')?.querySelector('[data-screen=jobs23]'),[
   ['.payslips23','gio','Bốn nghề','Mỗi nghề có hạng riêng. Khách sộp trả hơn 40%, đổi mỗi buổi.'],
   ['.docket23','the','Công tuần','Đủ 4 dấu là lãnh thêm một khoản lớn. Kèo săn hay việc lẻ đều được dấu.']]],
  ['photo',()=>dlg('life72')?.querySelector('[data-screen=photo]'),[
   ['.lens79','quet','Săn ảnh','Quái chạy qua lại. Chụp đúng lúc nó vào khung nét đứt. Hụt mất 3 giây.'],
   ['.dong30','gio','Đồng hồ','Chạy từ lúc bạn bấm lần đầu. Xong sớm, không hụt thì được hạng S.']]],
  ['mine',()=>dlg('life72')?.querySelector('[data-screen=mine]'),[
   ['.earth79','bup','Đào B3','Một ô có tiêu bản. Sau mỗi nhát, game báo còn cách mấy bước. Chéo không tính.']]],
  ['rice',()=>dlg('life72')?.querySelector('[data-screen=rice]'),[
   ['.road79','di','Giao cơm',()=>k('Đi bằng phím mũi tên tới ô sáng, rồi Enter để giao.','Chạm từng ô để đi tới ô sáng, rồi bấm Giao cơm.')+' Hạng cao có giới hạn số bước.']]],
  ['leaf',()=>dlg('life72')?.querySelector('[data-screen=leaf]'),[
   ['.walk79','goi','Phát tờ rơi','Đọc tờ rơi, tìm đúng khách cần nó. Hạng cao khách đổi chỗ liên tục.']]],
  ['tru',()=>mode==='hq'&&by('hqMissions')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['#hqUpgrade','bup','Nâng cấp','Tăng máu và công cho người đang chọn. Tốn tiền và tiêu bản.'],
   ['#train78btn','chieu','Luyện chiêu','Nâng cấp chiêu U, I và chọn nhánh luyện cho người đang chọn.'],
   ['#hqSkin','hoa','Trang phục','Mỗi bộ có thử thách riêng. Mở ra là được chiêu mới để gắn vào ô U, I.'],
   ['#hqBag','tui','Kho đồ','Mua giày, áo giáp, ống kính. Chọn một món trước khi vào trận.']]],
  ['ren2',()=>dlg('forge16'),[
   ['#strike16','bup','Nâng chỉ số','Bên trên là máu, công trước và sau khi rèn. Bấm hai lần để rèn, lần đầu chưa trừ tiền.'],
   ['[data-path=skills]','chieu','Nâng chiêu','Vào đây để tăng cấp chiêu U và I. Khác với nâng chỉ số.'],
   ['[data-path=tree]','the','Nhánh luyện','Mỗi tầng chọn một trong hai nhánh để đổi lối đánh.'],
   ['[data-path=book]','hoa','Kho chiêu','Đổi chiêu lấy từ các bộ áo đã mở.']]],
  ['chieu2',()=>{const d=dlg('tree992');return d?.classList.contains('k9on')?d:null},[
   ['.k9card:not(.locked)','chieu','Thẻ chiêu','Tên chiêu, phím bấm, năng lượng và thời gian hồi. Cấp 3 đổi cách đánh, cấp 5 thành tuyệt chiêu.'],
   ['[data-k9^=up]','bup','Nâng cấp chiêu','Bấm để tăng cấp, tốn tiền và tiêu bản. Cấp càng cao, chiêu càng mạnh.'],
   ['[data-k9=unlock]','sao','Mở ô chiêu 2','Làm xong một việc ngày hoặc tuần thì có lượt mở, trả thêm ít xu là dùng được chiêu I.']]],
  ['nhanh2',()=>{const d=dlg('tree992');return d&&!d.classList.contains('k9on')&&d.dataset.k9open?d:null},[
   ['.next992,.tier992','the','Nhánh luyện','Mỗi tầng chọn một trong hai nhánh. Bấm vào nhánh để đọc tác dụng trước.'],
   ['#treeLearn992','bup','Học nhánh','Chọn nhánh xong thì bấm nút này để học, tốn tiêu bản. Sau này đổi nhánh miễn phí.']]],
  ['kho2',()=>dlg('book18'),[
   ['.slots18','chieu','Chọn ô chiêu','Đổi cả bộ, hoặc đổi riêng chiêu U hay chiêu I.'],
   ['.choices18','hoa','Chọn nguồn chiêu','Mỗi bộ áo có chiêu riêng. Mở được áo nào thì dùng được chiêu của áo đó.'],
   ['[data-apply]','bup','Gắn chiêu','Bấm để dùng bộ vừa chọn. Trang phục đang mặc vẫn giữ nguyên.']]],
  ['ao2',()=>dlg('skin444'),[
   ['.skinWho444','goi','Chọn người','Chọn khu ở trên, rồi chọn người muốn thay áo.'],
   ['.skinChoices444','hoa','Chọn trang phục','Bấm để xem trước cả hai dạng. Áo còn khóa sẽ ghi cách mở.'],
   ['#skinApply444','cong','Mặc áo','Bấm nút này thì áo mới được thay.']]],
  ['tuido2',()=>mode==='inventory'&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.ldEquip','tui','Kho đồ','Bấm vào món để mua. Trước mỗi trận mới chọn mang món nào.']]],
  ['mang2',()=>mode==='prepare'&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.pack60,.ldEquip','tui','Chọn một món','Mỗi trận chỉ mang một món. Chưa chắc thì cứ lấy túi cứu thương.']]],
  ['chon2',()=>mode==='select'&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.map72','the','Chọn người dẫn','Đây là người bạn điều khiển trong trận.'],
   ['#bench75','goi','Xếp đội','Chọn thêm hai người hỗ trợ để gọi ra khi cần.']]],
  ['muc2',()=>dlg('life72')?.querySelector('[data-screen=goals]'),[
   ['[data-goal80]','cong','Mục tiêu dài hơi','Bấm một ô để game dẫn tới đúng chỗ cần làm.'],
   ['[data-life=quests82]','the','Nhiệm vụ','Việc ngày, việc tuần và cách mở trang phục nằm ở đây.']]],
  ['nvviec2',()=>{const d=dlg('missions82');return ['day','today','week'].includes(d?.dataset.page)?d:null},[
   ['.list82','the','Việc ngày, việc tuần','Việc ngày đổi lúc 0 giờ. Việc tuần đổi thứ Hai.'],
   ['.chest82','tieu','Rương thưởng','Làm xong hết danh sách thì mở được rương.']]],
  ['nvthuong2',()=>{const d=dlg('missions82');return d?.dataset.page==='prizes'?d:null},[
   ['.owners85','goi','Chọn người','Mỗi người có danh sách trang phục riêng.'],
   ['.coats85','hoa','Cách mở trang phục','Bấm một bộ để xem phải làm gì và đã làm tới đâu.']]],
  ['nvchieu2',()=>{const d=dlg('missions82');return d?.dataset.page==='skills'?d:null},[
   ['.cast82','goi','Chọn người','Mỗi người có bộ chiêu riêng.'],
   ['.slot82:not(.lock82)','chieu','Chiêu đang gắn','Bấm Thay để đổi chiêu cho ô này.'],
   ['.lock82','sao','Ô chiêu 2','Làm xong một việc ngày hoặc tuần thì có lượt mở, trả thêm ít xu là xong.']]],
  ['nvtieu2',()=>{const d=dlg('missions82');return d?.dataset.page==='hunt'?d:null},[
   ['.types82','tieu','Tiêu bản đặc biệt','Năm loài hiếm, bắt được thì gắn làm chiêu. Bấm từng loài để xem.'],
   ['.effect82','chieu','Tác dụng','Chiêu nhận được khi gắn tiêu bản này.']]]
 ];
 const box=D.createElement('div');box.id='chi30';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-live','polite');
 const tip=D.createElement('div');tip.id='mach30';tip.hidden=true;tip.setAttribute('role','status');(by('viewport')||D.body).append(tip);
 let page=null,now=null,shown=0,rest=0;
 const enabled=()=>!S.off;
 const blocked=()=>G.Q14Story?.active||G.Q14Train?.active||G.Q14Fall?.active||G.Q59Tap?.active||G.Q80Training?.active||G.Q76Beat?.training||G.Q444StreetHub?.active||
  G.Q30Scene?.active||by('tour788')||by('gift11')?.open||by('tuong30')?.open||by('story25')?.open&&!by('story25').classList.contains('so30')||by('q25lines')||by('hang999')?.open||by('mission991')?.open||G.Q18Practice?.active;
 const find=(root,sel)=>[...(root?.querySelectorAll?.(sel)||[])].find(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
 function closePage(all){
  if(!page)return;
  if(all!==undefined)S.seen[page.id]=1;save();
  try{box.hidePopover?.()}catch{}
  box.hidden=true;box.remove();const back=page.focus;page=null;rest=performance.now()+500;
  if(back?.isConnected)back.focus({preventScroll:true});
 }
 function drawPage(){
  const p=page,root=p.on();if(!root){closePage();return}
  while(p.n<p.steps.length&&!find(root,p.steps[p.n][0]))p.n++;
  // Nothing to point at yet (screen still arriving): try again later, do not call it seen.
  if(p.n>=p.steps.length){if(p.lit)closePage(true);else closePage();return}
  p.lit=true;
  const [sel,pic,title,text]=p.steps[p.n],el=find(root,sel);
  const last=!p.steps.slice(p.n+1).some(s=>find(root,s[0]));
  el.scrollIntoView({block:'nearest',inline:'nearest'});
  const r=el.getBoundingClientRect(),pad=6,x=Math.max(4,r.left-pad),y=Math.max(4,r.top-pad),w=Math.min(innerWidth-4,r.right+pad)-x,h=Math.min(innerHeight-4,r.bottom+pad)-y;
  box.innerHTML='<div class="lo30" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px"></div><section><div class="hinh30">'+art[pic]+'</div><div><h3>'+title+'</h3><p>'+(typeof text==='function'?text():text)+'</p></div>'+
   '<footer><button type="button" data-c30="off">Tắt hướng dẫn'+(touch()?'':' <kbd>T</kbd>')+'</button><button type="button" data-c30="go" class="chinh30">'+(last?'Hiểu rồi':'Tiếp')+(touch()?'':' <kbd>↵</kbd>')+'</button></footer></section>';
  const s=box.querySelector('section'),b=s.getBoundingClientRect(),m=10;
  const spots=[[r.left+r.width/2-b.width/2,y+h+m],[r.left+r.width/2-b.width/2,y-b.height-m],[x+w+m,r.top+r.height/2-b.height/2],[x-b.width-m,r.top+r.height/2-b.height/2]];
  const fit=spots.find(([a,c])=>c>=m&&c+b.height<=innerHeight-m&&a+b.width<=innerWidth-m&&a>=-b.width*.5&&(a>=m||c>=y+h||c+b.height<=y))||[innerWidth-b.width-m,innerHeight-b.height-m];
  s.style.left=Math.max(m,Math.min(innerWidth-b.width-m,fit[0]))+'px';s.style.top=Math.max(m,Math.min(innerHeight-b.height-m,fit[1]))+'px';
 }
 function openPage(id,on,steps){
  const root=on(),host=root.closest('dialog[open]')||D.fullscreenElement||D.body;
  page={id,on,steps,n:0,focus:D.activeElement,root};
  host.append(box);box.hidden=false;
  if(box.showPopover){box.popover='manual';try{box.showPopover()}catch{}}
  drawPage();
 }
 function advance(){if(!page)return;page.n++;drawPage()}
 box.addEventListener('click',e=>{
  e.stopPropagation();const b=e.target.closest('[data-c30]');
  if(b?.dataset.c30==='off'){S.off=1;closePage(true)}else if(b||e.target===box)advance();
 });
 for(const t of ['pointerdown','pointerup','touchstart'])box.addEventListener(t,e=>e.stopPropagation());
 // Workshop screens swallow keys of their own (arrows, Enter, J U I C and
 // digits). Give their remaining buttons letters that those screens never use.
 const deep=['forge16','tree992','book18','gift11','radio15','echo15','film15','book15','tapes15'];
 const spare='qwertyopasdfghklzxvbnm';
 function mark(r){
  const list=buttons(r);let i=0;const taken=new Set(list.map(b=>b.dataset.k30).filter(Boolean));
  for(const b of list){
   if(b.dataset.k30||b.getAttribute('aria-keyshortcuts'))continue;
   while(i<spare.length&&taken.has(spare[i]))i++;
   if(i>=spare.length)break;
   b.dataset.k30=spare[i++];b.classList.add('phim30');if(getComputedStyle(b).position==='static')b.classList.add('neo30');
  }
 }
 function deepKey(e){
  const r=topOf();
  if(!r||!deep.includes(r.id)||e.ctrlKey||e.metaKey||e.altKey)return false;
  D.body.classList.add('phimmo30');mark(r);
  if(e.repeat||!/^[a-z]$/i.test(e.key))return false;
  const b=r.querySelector('[data-k30="'+e.key.toLowerCase()+'"]');
  if(!b||!visible30(b))return false;
  e.preventDefault();e.stopImmediatePropagation();b.click();setTimeout(()=>{if(r.open)mark(r)},60);return true;
 }
 setInterval(()=>{if(touch()||!D.body.classList.contains('keyboard59')&&!D.body.classList.contains('phimmo30'))return;const r=topOf();if(r&&deep.includes(r.id)){D.body.classList.add('phimmo30');mark(r)}},400);
 function key(e){
  // The speed-run blessing appears mid-fight, so it answers to 3 · 4 · 5.
  if(!page&&mode==='play'&&!e.repeat&&/^[345]$/.test(e.key)&&!D.querySelector('dialog[open]')){
   const b=by('phuoc999')?.querySelector('[aria-keyshortcuts="'+e.key+'"]');
   if(b){e.preventDefault();e.stopImmediatePropagation();b.click();return true}
  }
  if(!page)return deepKey(e);
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return true;
  if(e.key==='Escape')closePage(true);
  else if(e.key.toLowerCase()==='t'){S.off=1;closePage(true)}
  else if(['Enter',' ','ArrowRight','ArrowDown'].includes(e.key))advance();
  else if(['ArrowLeft','ArrowUp'].includes(e.key)&&page.n){page.n--;drawPage()}
  return true;
 }
 const timedOut=new Set();
 function endTip(ok){if(!now)return;if(ok){S.seen[now[0]]=1;save()}D.querySelectorAll('.tro30').forEach(e=>e.classList.remove('tro30'));now=null;tip.hidden=true;rest=performance.now()+(ok?900:400)}
 function tick(){
  const t=performance.now();
  if(page){const over=[...D.querySelectorAll('dialog[open]')].at(-1);if(!box.isConnected||!page.on()||page.on()!==page.root||over&&!over.contains(page.root)&&over.compareDocumentPosition(page.root)&2)closePage();return}
  if(!enabled()||D.hidden||blocked()){if(now)endTip(false);return}
  if(mode==='play'&&player&&ldAccepted&&!ldRewarded&&!D.querySelector('dialog[open]')){
   const d=Math.hypot(player.x-px,player.y-py);if(d<80)walked+=d;px=player.x;py=player.y;
   if(now){
    let ok=false;try{ok=now[4]()}catch{}
    if(ok)endTip(true);else if(t-shown>(['trum','sao'].includes(now[0])?5200:13000)){
     if(['trum','sao'].includes(now[0]))endTip(true);
     else {timedOut.add(now[0]);endTip(false)}
    }
    return;
   }
   if(t<rest)return;
   const l=fight.find(a=>{if(S.seen[a[0]]||timedOut.has(a[0]))return false;try{return a[3]()}catch{return false}});
   if(!l)return;
   now=l;shown=t;mark0={kills,gem:totalCrystals};if(l[0]==='di')walked=0;
   tip.innerHTML='<div class="hinh30">'+art[l[0]]+'</div><div><b>'+l[1]+'</b><p>'+l[2]()+'</p></div>';tip.hidden=false;
   if(l[5]&&touch())D.querySelector(l[5])?.classList.add('tro30');
   return;
  }
  if(now)endTip(false);
  if(t<rest)return;
  for(const [id,on,steps] of pages){
   if(S.seen[id])continue;let root;try{root=on()}catch{}
   if(!root)continue;
   const top=[...D.querySelectorAll('dialog[open]')].at(-1);
   if(top&&!top.contains(root))continue;
   openPage(id,on,steps);return;
  }
 }
 setInterval(()=>{try{tick()}catch(e){console.warn('Q30Coach',e)}},180);
 addEventListener('resize',()=>{if(page)drawPage()});
 function replay(){timedOut.clear();closePage();S={off:0,seen:{}};save();rest=0}
 const sheet=by('settings57');
 if(sheet){
  const b=D.createElement('button');b.type='button';b.id='xemlai30';b.className='secondary';
  const label=()=>{b.textContent=S.off?'Bật lại hướng dẫn':'Xem lại hướng dẫn từ đầu'};label();
  b.onclick=()=>{replay();b.textContent='Đã bật. Hướng dẫn hiện khi bạn vào từng chỗ.'};
  (sheet.querySelector('section,form,.set57body')||sheet).append(b);
  new MutationObserver(()=>{if(sheet.open)label()}).observe(sheet,{attributes:true,attributeFilter:['open']});
 }

 // ---------- Keyboard safety net ----------
 // Every screen keeps its own shortcuts. This only answers what nobody took:
 // digits and letters press a visible button, arrows walk between buttons.
 const pool='1234567890qwertyuiopasdfghjklzxcvbnm';
 const visible30=b=>!b.disabled&&b.getClientRects().length&&getComputedStyle(b).visibility!=='hidden'&&!b.closest('[hidden],[inert]');
 const topOf=()=>[...D.querySelectorAll('dialog[open]')].at(-1)||D.querySelector('#tour788,#sau106');
 const buttons=r=>[...r.querySelectorAll('button,a[href],summary,[role=button]')].filter(visible30);
 function badge(r){
  const list=buttons(r),used=new Set(list.map(b=>b.getAttribute('aria-keyshortcuts')).filter(Boolean).flatMap(s=>s.toLowerCase().split(' ')));
  let i=0;
  for(const b of list){
   if(b.getAttribute('aria-keyshortcuts')||b.querySelector('kbd,.keyHint59'))continue;
   while(i<pool.length&&used.has(pool[i]))i++;
   if(i>=pool.length)break;
   b.dataset.k30=pool[i++];b.classList.add('phim30');if(getComputedStyle(b).position==='static')b.classList.add('neo30');
  }
 }
 addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target?.matches?.('input,textarea,select'))return;
  const r=topOf();if(!r)return;
  D.body.classList.add('phimmo30');badge(r);
  if(e.key.startsWith('Arrow')||e.key==='Tab'){
   const list=buttons(r);if(!list.length)return;e.preventDefault();
   const back=['ArrowLeft','ArrowUp'].includes(e.key)||e.shiftKey,at=list.indexOf(D.activeElement);
   list[(at+(back?-1:1)+list.length)%list.length]?.focus();return;
  }
  const b=r.querySelector('[data-k30="'+(/^[a-z0-9]$/i.test(e.key)?e.key.toLowerCase():'-')+'"]');
  if(b&&visible30(b)){e.preventDefault();b.click()}
 });
 addEventListener('pointerdown',()=>D.body.classList.remove('phimmo30'),true);
 G.Q30Coach=Object.freeze({key,enabled,replay,badge,topOf,pages:pages.map(p=>p[0]),fight:fight.map(f=>f[0]),get page(){return page?.id||''},get tip(){return now?.[0]||''},get seen(){return S.seen}});
})();
