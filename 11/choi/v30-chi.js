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
 // Mộc bản chỉ đường · 120 × 72. Paint in layers, from the skyline to
 // the moving parts. No SVG ids (two plates can exist at the same time).
 const ink='#1b1311',paper='#ffebba',brass='#dd9749',rust='#ce4428',jade='#9ceacc',lime='#c8f463',iron='#384a44',none='none';
 const path=(d,f=none,s=ink,w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const line=(d,s=paper,w=2)=>path(d,none,s,w);
 const dot=(x,y,r,f,s=ink,w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const place=(x,y,k,b)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+b+'</g>';
 const move=(name,b)=>'<g class="chi-'+name+'">'+b+'</g>';
 const skyline=path('M1 57V32h8V19h5v17l12-7v15h12v9h49V34l12-5v9h6V17h6v13h8v29z','#293e35',none)+
  line('M1 17Q14 34 33 19M94 14q13 14 25 7M7 18h9m87-2h10','#514b34',1.4)+
  line('M7 42h3m3 0h3m-9 5h3m96-8h3m2 0h2m-7 5h3M1 60h118','#936336',1.6)+
  path('M1 4h118v64H1z',none,'#7d603d',1)+line('M1 16V4h12m94 0h12v12M1 56v12h12m94 0h12V56',brass)+
  line('M2 11l6-6m104 0 6 6M2 61l6 6m104 0 6-6M19 64h22m3 0h3m27 0h4m3 0h20','#986c41',1.2);
 const svg=body=>'<svg viewBox="0 0 120 72" aria-hidden="true" class="tranh30" stroke-linecap="round" stroke-linejoin="round">'+skyline+body+'</svg>';
 const glint=(x,y,k=1)=>place(x,y,k,path('M0-9 2-2 8 0 2 2 0 9-2 2-8 0-2-2Z',paper,none));
 const arrow=path('M-18-3H0v-7L15 0 0 10V3h-18Z',lime)+line('M-15-1H2',paper,1.5);
 const scarf=path('M-8 28Q-17 22-27 26l5 3-7 6 21-3Q2 39 11 31l-1-5Z',rust)+line('M-23 28l11 1m5 1 8 2 7-3','#ffaf59',1.5);
 const duyFace=path('M-11 10H11l1 11-6 7H-5l-9-9Z','#f3bb7e')+
  path('M-12 19l-5-6 5-1-4-6 8 1-1-5 7 3L4 0v4l11-1-4 6 5 3-9 2 1-5-12 7 2-5Z','#362825')+
  line('M-10 9l6-1m-4 5 7-6M4 7l6-2','#d59158',1.5)+
  path('M-9 17l8-1M-2 16l7-1v7h-7ZM5 17h3m0-2 6-1v7H8Z',paper,ink,2.4)+line('M2 17v3m10-4v3M3 25l4-1',ink,1.5);
 const duy=path('M-7 39l-8 12 5 4 11-9 6 9h11l-1-4-6-1-3-13Z','#855632')+line('M-13 50l3 3M7 53h8',paper,1.3)+
  path('M-7 28l-6 15 22 1-1-14Z','#727347')+line('M-8 40H9m-6-7-2 8',brass)+
  path('M-9 30l-8 7 4 5 9-6m12-4 5 6 5-5','#737248')+dot(-14,42,3,paper)+dot(17,34,3,paper)+scarf+duyFace;
 const mask=path('M-14 21-23 12l8-1-4-10 12 5-1-9 12 7Q23 6 21 21L15 31H-5Z',iron,ink,3)+
  path('M-7 12 0 6q16 2 19 13L1 18Z','#6b8a39')+line('M-3 11 5 15l10-1',lime,3)+
  path('M-5 20 20 21l-6 8H0Z',ink)+path('M-3 21l4 6 3-6 3 7 4-6 2 6 4-6Z',paper,none)+
  dot(-10,16,4,brass)+dot(-10,16,1,ink,none)+line('M-14 7l4 2m-4 13 6 4',brass)+
  line('M4 4Q19-17 29 8',ink,4)+line('M4 4Q19-17 29 8',brass)+path('M25 7l5 8 4-9Z',lime);
 const beast=path('M8 1 2-9l13 4 6-10 2 12 9-3-4 10 7 7-12 2-4 9-8-7-8 3-4-9Z','#934832')+
  path('M15 0 2-6l-14 4-9 10 22 1-12 5 16 2 12-7Z',iron)+
  path('M-15 8l3 5 3-5 3 4 4-5Z',paper,none)+line('M-6 0l6 2 5-4','#ff6540',3)+
  dot(16,4,7,brass)+dot(16,4,3,ink)+line('M-11-2l9-3m11 2 5-3',paper,1.5)+line('M9 10l-7 12 7 2m10-11 8 9h-7',brass,3);
 const streak=move('trail',line('M9 36l31-3M16 44l34-3M28 50l23-3',jade));
 const sparks=move('spark',glint(22,22)+glint(96,38,.85)+glint(32,47,.55));
 const casework=path('M47 22V13h26v9',none,brass,5)+path('M30 20h60l4 38H26Z','#834124',ink,3)+
  path('M28 21h64v17l-32 7-32-7Z','#ad5c31')+line('M32 25h56M37 23v34m46-34v34',brass,3)+
  dot(37,40,3,paper)+dot(83,40,3,paper);
 const card=path('M-15-21h30v42h-30Z','#d4a468')+path('M-11-17h22v34h-22Z',paper,'#825734',1)+
  line('M-6-11H6M-6-6H4M-6-1H6M-6 5H0','#713a24')+dot(5,9,6,rust)+line('M2 9l2 2 4-5',paper);
 const cards='<g transform="translate(35 37) rotate(-25)">'+card+'</g><g transform="translate(85 37) rotate(25)">'+card+'</g>'+move('lift',place(60,34,1.16,card));
 const eye=path('M-31 0Q0-30 31 0 0 30-31 0Z',lime,ink,3)+dot(0,0,12,'#79a333')+
  path('M0-11Q9 0 0 11-9 0 0-11',ink)+dot(-4,-5,3,paper,none);
 const lock=path('M43 34V23a16 16 0 0 1 32 0',none,ink,10)+line('M43 34V23a16 16 0 0 1 32 0',brass,5)+
  path('M35 28h49v29H35Z',brass,ink,3)+line('M40 33h39M40 52h39M42 39l-3 4m5 0-3 4m37-8-3 4m5 0-3 4',paper)+dot(59,40,6,ink)+line('M59 41v7',ink,5);
 const art={
  di:svg(move('walk',place(41,8,1,duy))+move('point',place(89,38,1,arrow))),
  danh:svg(move('recoil',place(87,37,.88,beast))+move('strike',place(35,9,.95,duy))+
   move('cut',path('M48 18Q79 22 78 56L65 43Q64 27 48 18Z',paper,rust))+move('spark',glint(69,38,1.3))),
  ne:svg(path('M5 55Q33 43 57 55 33 68 5 55Z','#942b1f','#ff6435')+line('M24 51l13 8m-12 0 12-8',paper)+streak+move('dash',place(85,8,.92,duy))),
  quet:svg(place(54,32,1.1,beast)+line('M38 11H26v12m58-12h12v12M38 58H26V46m58 12h12V46',jade,3)+move('scan',line('M21 44h80',lime,2.4))),
  chieu:svg(move('lift',path('M36 59 46 35 30 39 60 11l-2 12 28-14-14 23 17-2-35 32 3-17Z','#397a6d',jade,2.5)+
   path('M38 41 67 8l-5 21h15L46 63l8-22Z',paper))+sparks),
  hoa:svg(sparks+move('rise',place(53,23,1.13,place(0,1,1,scarf)+mask))),
  goi:svg(place(27,25,.83,scarf+duyFace)+move('rise',place(77,18,1.15,
   dot(-11,7,9,'#49342c')+path('M-13 30Q-24 8-7 2 16-4 16 24L8 32Z','#43302b')+
   path('M-9 16Q3 11 5 7l8 8-2 10-10 4-9-6Z','#f5be8a')+dot(1,18,5,paper)+dot(11,17,4,paper)+line('M2 17v2m10-3v2M4 24h4',ink)+
   path('M-4 29 6 27l8 8H-12Z',iron)+path('M17 9Q30 24 16 36L20 22Z','#58848c',jade)))+glint(53,21)),
  tui:svg(casework+move('pulse',dot(60,39,17,rust)+path('M56 27h8v8h8v8h-8v8h-8v-8h-8v-8h8Z',paper,none))),
  tieu:svg(move('lift',path('M49 13h22v13Q98 56 69 60H51Q22 56 49 26Z','#19544d',jade,3)+
   path('M42 39Q53 34 64 39L78 36Q88 59 60 57 33 59 42 39Z','#87cd73',none)+
   path('M46 10h28v10H46Z',brass)+line('M50 18l4-6m3 6 4-6m3 6 4-6','#8e5129',1.5)+line('M51 13h18m-17 15-6 7',paper)+dot(62,32,3,jade,none)+dot(53,47,4,paper,none)+dot(67,50,3,paper,none))+sparks),
  cong:svg(path('M28 60V12h61v48H75V26H42v34Z','#765035',ink,3)+line('M33 56V17h51v39M29 32h12m35 0h12M29 50h12m35 0h12',brass)+
   path('M41 59V25h35v34Z','#326458',jade)+dot(58,18,10,brass)+place(58,18,.35,eye)+move('point',place(60,42,1.12,arrow))),
  trum:svg(path('M6 19 36 26 23 9 50 21 60 8 70 21 97 9 84 26 114 19 91 42H29Z','#96522c',brass)+
   path('M14 48Q60-12 106 48L85 56 60 62 35 56Z',iron,ink,3)+line('M34 29l5-4m1 1 5-4m40 7-5-4m-1 1-5-4M46 54l8 3m12 0 8-3',brass)+
   dot(18,45,10,brass)+dot(102,45,10,brass)+
   dot(18,45,4,ink)+dot(102,45,4,ink)+move('blink',place(60,40,1.09,eye))),
  sao:svg(move('fall',path('M99 7 82 28 93 26Q61 70 39 57 15 30 76 13l-7 11Z',rust,brass)+
   path('M43 31 75 23 59 40l16-6-23 18Z',paper,none)+dot(44,44,16,'#69342c',ink,3)+path('M44 30 48 39 58 40 50 47 52 57 44 51 35 56 37 47 30 40 40 39Z',brass,none))+sparks),
  the:svg(cards),
  bup:svg(path('M32 42h62l-9 9H67l8 10H41l8-11H38Z',iron)+line('M35 44h53M46 59h24',brass)+
   move('forge',line('M28 37 75 18',ink,11)+line('M28 37 75 18','#b56134',6)+
   path('M58 15 81 6 93 32 69 41Z','#b8905e',ink,3)+line('M62 17l16-6M69 29l16-7M71 34l16-7',paper))+move('spark',glint(94,34)+glint(53,36,.7))),
  gio:svg(dot(60,14,8,ink,brass,3)+dot(60,39,26,brass)+dot(60,39,21,paper)+
   line('M60 21v4m18 14h-4M60 57v-4M42 39h4M60 39l10 5',ink,3)+move('tick',line('M60 39V22',rust,3))+dot(60,39,3,ink)),
  mo:svg(move('rise',lock)+sparks),
  kho:svg(casework+move('lift',dot(60,39,16,brass)+place(60,39,.52,eye))),
  anh:svg(path('M25 22h19l7-9h18l7 9h19v35H25Z',iron,brass,3)+line('M25 32h70M32 19h7',brass,3)+
   dot(60,38,22,brass)+dot(60,38,18,ink)+move('blink',place(60,38,.55,eye))+move('spark',glint(87,23,1.3))),
  cay:svg(line('M60 51V29M32 21v14h56V21',brass,4)+dot(32,20,10,iron,brass)+dot(88,20,10,iron,brass)+
   dot(60,52,11,ink,brass)+glint(60,52,.85)+glint(32,20,.65)+glint(88,20,.65)+move('rise',dot(60,19,13,rust,brass)+glint(60,19,1.12))),
  boc:svg(move('turn',line('M30 17Q2 39 34 53m-1-10 3 11-14 3M90 55q28-22-4-36m1 10-3-11 14-3',jade,3))+place(60,36,1.2,card))
 };
 const near=r=>enemies.some(e=>!e.dead&&dist(e,player)<r);
 let walked=0,px=0,py=0,mark0=null;
 // when → show, done → clear. Order is priority.
 const fight=[
  ['cong','Qua cổng',()=>k('Bấm <kbd>N</kbd> tới cổng.','Chạm Ra cổng.'),()=>Q4.clear,()=>!Q4.clear,'#guideGo60'],
  ['di','Di chuyển',()=>k('<kbd>WASD</kbd> để đi.','Kéo cần bên trái.'),()=>areaTime>.4,()=>walked>90,'#u4stick'],
  ['danh','Đánh',()=>k('Đến gần, giữ <kbd>J</kbd> để đánh.','Đến gần, giữ <kbd>ĐÁNH</kbd>.'),()=>near(300)&&S.seen.di,()=>kills>mark0.kills,'#u4attack'],
  ['ne','Né',()=>'Thấy vệt đỏ? '+k('Bấm <kbd>K</kbd>','Chạm <kbd>LƯỚT</kbd>')+' để né.',()=>near(190)&&S.seen.danh,()=>player.dash>0,'#u4dash'],
  ['quet','Hồ sơ quái',()=>'Đánh trúng quái là tự ghi hồ sơ.',()=>near(150)&&S.seen.ne,()=>enemies.some(e=>e.marked>0)||kills>mark0.kills,'#u4attack'],
  ['tieu','Tiêu bản',()=>'Đến gần lọ để tự nhặt. Mẫu quái rơi tự về túi.',()=>S.seen.danh&&!near(220)&&crystals.some(c=>!c.got),()=>totalCrystals>mark0.gem],
  ['chieu','Chiêu',()=>k('Bấm <kbd>U</kbd> để ra chiêu.','Chạm ô chiêu trên nút Đánh.'),()=>near(230)&&kills>=2&&G.Q444Next?.state?.cool[0]<=0,()=>G.Q444Next.state.cool[0]>0||active!==0&&G.Q444Next.state.cool[active]>0,'#q4skill0'],
  ['tui','Túi cứu thương',()=>k('Bấm <kbd>H</kbd>','Chạm nút túi')+' hồi 35 máu (1 lần/kèo).',()=>ldGear==='medkit'&&!ldKitUsed&&party[active].hp<party[active].maxhp*.5,()=>ldKitUsed,'#u4bag'],
  ['hoa','Hóa thân',()=>k('Nút sáng rồi! Bấm <kbd>Q</kbd>','Chạm nút đang sáng')+' để hóa thân.',()=>G.QHoa1437?.ready?.()??(charge>=100&&combatHits>=4&&over<=0),()=>over>0,'#u4over'],
  ['goi','Gọi đồng đội',()=>k('Bấm <kbd>1</kbd> hoặc <kbd>2</kbd>','Chạm chân dung')+' để gọi hỗ trợ.',()=>near(230)&&supports().length>0&&S.seen.ne,()=>supportCD.some(n=>n>0),'#u4sup0'],
  ['trum','Đánh trùm',()=>'Né đòn trùm, rồi phản công.',()=>boss&&!boss.dead&&boss.awake,()=>false],
  ['sao','Sao băng',()=>'Săn sao băng trong 30 giây hoặc đi tiếp.',()=>G.Q64Meteor?.state?.active&&G.Q64Meteor.state.phase==='hunt',()=>!G.Q64Meteor?.state?.active]
 ];
 // [id, is it on screen, steps: selector · picture · title · text]
 const dlg=id=>by(id)?.open?by(id):null;
 const pages=[
  ['truyen2',()=>dlg('life72')?.querySelector('.home86:not(.landing93)'),[
   ['#clock25','cong','Cốt truyện','Gặp Mắt Xanh trong 28 ngày. Chạm để xem chương này.'],
   ['.case86','the','Việc cần làm','Làm theo mục này để mở chương kế.']]],
  ['sotruyen2',()=>{const d=dlg('story25');return d?.classList.contains('so30')?d:null},[
   ['.nay','cong','Chương đang mở','Xong mục tiêu và đủ buổi sẽ mở chương kế.'],
   ['.luat30 summary','gio','Luật thế giới','Thắng tiến 1 buổi. Thua lùi 1 ngày, thua trùm truyện lùi 2 ngày. Giữ đồ và xu.']]],
  ['dao2',()=>dlg('life72')?.querySelector('.home86:not(.landing93)'),[
   ['[data-life=mission],[data-life=board]','the','Nhận kèo','Một kèo tốn 1 buổi. Mỗi tuần có 14 buổi.'],
   ['[data-life=crew],[data-life=jobs23]','gio','Việc lẻ','Chụp ảnh, đào đá, giao cơm hoặc phát tờ rơi.'],
   ['[data-life=hq]','bup','Trụ sở','Xếp đội, rèn chỉ số, luyện chiêu, thay trang phục.']]],
  ['keo',()=>mode==='board'&&by('ldOffer0')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['#ldOffer0','the','Ba hồ sơ','F dễ nhất. Hạng càng cao, thưởng càng lớn.'],
   ['#harder68','trum','Kèo khó hơn','Thưởng cao hơn. Thua mất xu và thiếu máu ở lượt sau.'],
   ['#draw87','boc','Bốc lại','Đổi kèo miễn phí.']]],
  ['brief',()=>mode==='brief'&&by('db0')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.goals60','tieu','Mục tiêu','Làm đủ mấy ô này rồi ra cổng là thắng.'],
   ['#db0','cong','Xếp đội','Đổi người và trang phục trước khi vào trận.']]],
  ['doi',()=>!dlg('skin444')&&!dlg('dossier75')&&dlg('doi75'),[
   ['.seats75','goi','Ba vị trí','Bạn cầm người dẫn. Gọi thêm 2 hỗ trợ khi cần.'],
   ['.zones75','goi','Chọn người','Chọn ô rồi chọn người theo khu. Chạm khóa để xem cách mở.']]],
  ['ket',()=>mode==='end'&&by('next30')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.a5grade','trum','Điểm trận','Nối đòn, né khéo và thắng nhanh để tăng thưởng.'],
   ['#next30','cong','Kèo tiếp','Chơi tiếp ngay hoặc đổi kèo.']]],
  ['viec',()=>dlg('life72')?.querySelector('[data-screen=jobs23]'),[
   ['.payslips23','gio','Bốn nghề','Khách sộp trả thêm 40%, đổi mỗi buổi.'],
   ['.docket23','the','Công tuần','Săn hoặc làm việc lẻ. Đủ 4 dấu thì nhận công.']]],
  ['photo',()=>dlg('life72')?.querySelector('[data-screen=photo]'),[
   ['.lens79','anh','Săn ảnh','Chụp khi quái vào khung. Hụt mất 3 giây.'],
   ['.dong30','gio','Đồng hồ','Lần chạm đầu bắt đầu tính giờ. Chụp nhanh và chuẩn để đạt S.']]],
  ['mine',()=>dlg('life72')?.querySelector('[data-screen=mine]'),[
   ['.earth79','bup','Đào B3','Số trên ô là bước tới tiêu bản. Chỉ tính ngang và dọc.']]],
  ['rice',()=>dlg('life72')?.querySelector('[data-screen=rice]'),[
   ['.road79','di','Giao cơm',()=>k('Dùng phím mũi tên tới ô sáng rồi nhấn Enter.','Đến ô sáng rồi bấm Giao cơm.')+' Hạng cao có giới hạn số bước.']]],
  ['leaf',()=>dlg('life72')?.querySelector('[data-screen=leaf]'),[
   ['.walk79','goi','Phát tờ rơi','Đưa đúng khách. Hạng cao khách sẽ đổi chỗ.']]],
  ['tru',()=>mode==='hq'&&by('hqMissions')&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['#hqUpgrade','bup','Nâng cấp','Tăng máu và công cho người đang chọn. Tốn tiền và tiêu bản.'],
   ['#train78btn','chieu','Luyện chiêu','Nâng chiêu U, I và chọn nhánh luyện.'],
   ['#hqSkin','hoa','Trang phục','Vượt thử thách để mở áo và chiêu mới.'],
   ['#hqBag','kho','Kho đồ','Mỗi kèo có sẵn 1 túi. Dưới 40% máu, túi tự hồi 35 máu.']]],
  ['ren2',()=>dlg('forge16'),[
   ['#strike16','bup','Nâng chỉ số','Bấm lần đầu xem giá. Bấm lần nữa để rèn.'],
   ['[data-path=skills]','chieu','Nâng chiêu','Tăng cấp chiêu U và I.'],
   ['[data-path=tree]','cay','Nhánh luyện','Mỗi tầng chọn một trong hai nhánh để đổi lối đánh.'],
   ['[data-path=book]','hoa','Kho chiêu','Đổi chiêu lấy từ các bộ áo đã mở.']]],
  ['chieu2',()=>{const d=dlg('tree992');return d?.classList.contains('k9on')?d:null},[
   ['.k9card:not(.locked)','chieu','Thẻ chiêu','Cấp 3 đổi cách đánh. Cấp 5 mở tuyệt chiêu.'],
   ['[data-k9^=up]','bup','Nâng cấp chiêu','Dùng xu và tiêu bản để tăng sức chiêu.'],
   ['[data-k9=unlock]','mo','Mở ô chiêu 2','Làm nhiệm vụ ngày hoặc tuần lấy lượt, rồi dùng xu để mở I.']]],
  ['nhanh2',()=>{const d=dlg('tree992');return d&&!d.classList.contains('k9on')&&d.dataset.k9open?d:null},[
   ['.next992,.tier992','cay','Nhánh luyện','Chạm xem tác dụng. Chọn 1 trong 2 nhánh.'],
   ['#treeLearn992','cay','Học nhánh','Học bằng tiêu bản. Đổi nhánh miễn phí.']]],
  ['kho2',()=>dlg('book18')?.matches('.picking18')?null:dlg('book18'),[
   ['.slots18','chieu','Chọn ô chiêu','Đổi cả bộ, hoặc đổi riêng chiêu U hay chiêu I.'],
   ['.choices18','hoa','Tìm chiêu','Bật Đã mở để lọc danh sách. Chạm một dòng để xem chiêu.'],
   ['[data-apply]','bup','Gắn chiêu','Gắn chiêu và giữ nguyên áo.']]],
  ['ao2',()=>dlg('skin444'),[
   ['.skinWho444','goi','Chọn người','Chọn khu ở trên, rồi chọn người muốn thay áo.'],
   ['.skinChoices444','hoa','Chọn trang phục','Bấm để xem trước cả hai dạng. Áo còn khóa sẽ ghi cách mở.'],
   ['#skinApply444','hoa','Mặc áo','Bấm nút này thì áo mới được thay.']]],
  ['tuido2',()=>mode==='inventory'&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.ldEquip','kho','Kho đồ','Xem đồ đang có. Mỗi kèo đã kèm túi cứu thương.']]],
  ['mang2',()=>mode==='prepare'&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.pack60,.ldEquip','kho','Cứu thương','Túi cứu thương đi kèm mỗi kèo.']]],
  ['chon2',()=>mode==='select'&&!D.querySelector('dialog[open]')&&by('dialog'),[
   ['.map72','goi','Chọn người dẫn','Đây là người bạn điều khiển trong trận.'],
   ['#bench75','goi','Xếp đội','Chọn thêm hai người hỗ trợ để gọi ra khi cần.']]],
  ['muc2',()=>dlg('life72')?.querySelector('[data-screen=goals]'),[
   ['[data-goal80]','cong','Mục tiêu dài hơi','Bấm một ô để game dẫn tới đúng chỗ cần làm.'],
   ['[data-life=quests82]','the','Nhiệm vụ','Việc ngày, việc tuần và cách mở trang phục nằm ở đây.']]],
  ['nvviec2',()=>{const d=dlg('missions82');return ['day','today','week'].includes(d?.dataset.page)?d:null},[
   ['.list82','the','Việc ngày, việc tuần','Việc ngày đổi lúc 0 giờ. Việc tuần đổi thứ Hai.'],
   ['.chest82','kho','Quà nhiệm vụ','Quà tự vào túi khi làm đủ 3 việc.']]],
  ['nvthuong2',()=>{const d=dlg('missions82');return d?.dataset.page==='prizes'?d:null},[
   ['.owners85','goi','Chọn người','Mỗi người có danh sách trang phục riêng.'],
   ['.coats85','mo','Cách mở trang phục','Bấm một bộ để xem phải làm gì và đã làm tới đâu.']]],
  ['nvchieu2',()=>{const d=dlg('missions82');return d?.dataset.page==='skills'?d:null},[
   ['.cast82','goi','Chọn người','Mỗi người có bộ chiêu riêng.'],
   ['.slot82:not(.lock82)','chieu','Chiêu đang gắn','Bấm Thay để đổi chiêu cho ô này.'],
   ['.lock82','mo','Ô chiêu 2','Mở bằng xu và lượt từ nhiệm vụ ngày hoặc tuần.']]],
  ['nvtieu2',()=>{const d=dlg('missions82');return d?.dataset.page==='hunt'?d:null},[
   ['.types82','tieu','Tiêu bản đặc biệt','Chạm xem 5 loài hiếm. Thu mẫu để gắn chiêu.'],
   ['.effect82','chieu','Tác dụng','Chiêu nhận được khi gắn tiêu bản này.']]]
 ];
 const box=D.createElement('div');box.id='chi30';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-live','polite');
 const tip=D.createElement('div');tip.id='mach30';tip.hidden=true;tip.setAttribute('role','status');(by('viewport')||D.body).append(tip);
 let page=null,now=null,shown=0,rest=0,replayPages=false;
 // Full-screen lessons are always available from Settings. Inline cues stay live.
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
  const lessons={truyen2:['truyen','muc'],sotruyen2:['truyen','gio'],dao2:['keo','photo','doi'],keo:['keo','boss','keo'],brief:['quet','doi'],doi:['goi','doi'],ket:['danh','ket'],viec:['rice','dau'],photo:['photo','photo'],mine:['mine'],rice:['rice'],leaf:['leaf'],tru:['ren','chieu','ao','tui'],ren2:['ren','ky','cay','kho'],chieu2:['chieu','ky','mo'],nhanh2:['cay','cay'],kho2:['kho','ao','kho'],ao2:['doi','ao','ao'],tuido2:['tui'],mang2:['tui'],chon2:['doi','goi'],muc2:['truyen','muc'],nvviec2:['dau','muc'],nvthuong2:['doi','ao'],nvchieu2:['doi','kho','mo'],nvtieu2:['mau','mau']};
  const demo=lessons[p.id]?.[p.n];
  if(demo&&G.QThu1436){
   const h=box.querySelector('.hinh30');G.QThu1436.mini(h,demo);
   const play=D.createElement('button');play.type='button';play.dataset.c30='try';play.textContent='Thử';
   play.onclick=e=>{
    e.stopPropagation();const section=box.querySelector('section');section.classList.add('thuong1436');
    let mount=section.querySelector('.tai1436');
    if(!mount){
     mount=D.createElement('div');mount.className='tai1436';section.prepend(mount);G.QThu1436.stop(h);G.QThu1436.mount(mount,demo);
     play.textContent='Quay lại'
    }else{G.QThu1436.stop(mount);drawPage()}
   };
   box.querySelector('footer').insertBefore(play,box.querySelector('[data-c30=go]'));
  }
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
  // The paused choice owns its keys; generic Escape must not close it and strand the match.
  if(mode==='blessChoice'){
   const box=by('phuoc999');
   if(!box?.open)return false;
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();return true}
   if(/^[345]$/.test(e.key)){
    e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)box.querySelector('[aria-keyshortcuts="'+e.key+'"]')?.click();return true
   }
   // Retain native Tab/Enter/Space and the game's visible dialog navigation.
   if(['Tab','Enter',' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return false;
   e.preventDefault();e.stopImmediatePropagation();return true
  }
  if(!page)return deepKey(e);
  if(e.target.closest?.('.hoc1436')&&e.key!=='Escape')return false;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return true;
  if(e.key==='Escape')closePage(true);
  else if(e.key.toLowerCase()==='t'){S.off=1;closePage(true)}
  else if(['Enter',' ','ArrowRight','ArrowDown'].includes(e.key))advance();
  else if(['ArrowLeft','ArrowUp'].includes(e.key)&&page.n){page.n--;drawPage()}
  return true;
 }
 const timedOut=new Set();
 function endTip(ok){if(!now)return;if(ok){S.seen[now[0]]=1;save()}D.querySelectorAll('.tro30').forEach(e=>e.classList.remove('tro30'));now=null;tip.hidden=true;rest=performance.now()+(ok?900:400)}
 // One clear next control, without a modal, moving focus, or blocking exploration.
 let next1424=null;
 function guideNext(){
  // Native dialogs enter the top layer in opening order, not DOM order.
  const open=[...D.querySelectorAll('dialog[open]')];
  const focus=D.activeElement?.closest('dialog[open]');
  const hit=D.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('dialog[open]');
  const top=focus||hit||open.at(-1);
  let target=null;
  if(!page&&!D.hidden&&!blocked()){
   if(top?.id==='eye104'&&top.dataset.phase==='ready')target=by('go104');
   else if(top?.id==='doi75')target=by('doi75Confirm');
   else if(top?.id==='life72'){
    const home=top.querySelector('.home86:not(.landing93)');
    if(home){const s=G.Q72Life.read(),fresh=!LD.completed&&!s.slot&&s.week<=1;
     const card=home.querySelector('.guide143');
     target=home.querySelector('[data-due143]')||(!fresh&&card?.dataset.step143!=='mission'&&card?.querySelector('.act143'))||home.querySelector('[data-life=mission]')}
   }else if(!top&&mode==='board'&&!by('dialog')?.classList.contains('aux60')){
    const offers=[...D.querySelectorAll('#dialog .mission60[data-kind87=hunt]')].filter(visible30);
    target=offers.sort((a,b)=>['F','E','D','C','B','A','S','S+'].findIndex(r=>a.classList.contains('rank'+r))-['F','E','D','C','B','A','S','S+'].findIndex(r=>b.classList.contains('rank'+r)))[0];
   }else if(!top&&mode==='brief')target=by('db0');
   else if(!top&&mode==='end')target=by('a5retry')||(!by('next30')?.hidden&&by('next30'))||by('db0');
   else if(!top&&mode==='menu')target=by('start');
  }
  if(!target||!visible30(target)||target.closest('[inert]'))target=null;
  if(next1424===target)return;
  next1424?.classList.remove('next1424');next1424=target;target?.classList.add('next1424');
 }
 function tick(){
  guideNext();
  const t=performance.now();
  if(page){const over=[...D.querySelectorAll('dialog[open]')].at(-1);if(!box.isConnected||!page.on()||page.on()!==page.root||over&&!over.contains(page.root)&&over.compareDocumentPosition(page.root)&2)closePage();return}
  if(!enabled()||D.hidden||blocked()){if(now)endTip(false);return}
  if(mode==='play'&&player&&ldAccepted&&!ldRewarded&&!D.querySelector('dialog[open]')){
   // The timed hunt already owns the centre strip, including its result.
   // Resume any unfinished lesson once the strip has cleared.
   const meteor=G.Q64Meteor?.state;
   if(meteor?.entity&&meteor.room===Q4.spec&&!meteor.story22){if(now)endTip(false);return}
   if(!replayPages&&G.Q60Quick?.guided){if(now)endTip(false);return}
   const d=Math.hypot(player.x-px,player.y-py);if(d<80)walked+=d;px=player.x;py=player.y;
   if(now&&now[0]!=='cong'&&Q4.clear)endTip(false);
   if(now){
    let ok=false;try{ok=now[4]()}catch{}
    if(!ok&&now[0]==='hoa'&&!now[3]()){endTip(false);return}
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
   tip.classList.toggle('gon1424',!replayPages);tip.innerHTML='<div class="hinh30">'+art[l[0]]+'</div><div><b>'+l[1]+'</b><p>'+l[2]()+'</p></div>';tip.hidden=false;
   if(!replayPages&&['di','danh','ne','quet','cong','hoa','tieu','goi','chieu'].includes(l[0]))tip.classList.add('ve1436');
   else tip.classList.remove('ve1436');
   if(l[5]&&touch())D.querySelector(l[5])?.classList.add('tro30');
   return;
  }
  if(now)endTip(false);
  if(t<rest||!replayPages)return;
  for(const [id,on,steps] of pages){
   if(S.seen[id])continue;let root;try{root=on()}catch{}
   if(!root)continue;
   const top=[...D.querySelectorAll('dialog[open]')].at(-1);
   if(top&&!top.contains(root))continue;
   openPage(id,on,steps);return;
  }
 }
 setInterval(()=>{try{tick()}catch(e){console.warn('Q30Coach',e)}},180);
 addEventListener('resize',()=>{if(page&&!box.querySelector('.tai1436'))drawPage()});
 function replay(){replayPages=true;timedOut.clear();closePage();S={off:0,seen:{}};save();rest=0}
 const sheet=by('settings57');
 if(sheet){
  const b=D.createElement('button');b.type='button';b.id='xemlai30';b.className='secondary';
  const label=()=>{b.textContent=S.off?'Bật lại hướng dẫn':'Xem lại hướng dẫn từ đầu'};label();
  b.onclick=()=>{replay();b.textContent='Đã bật hướng dẫn từng màn.'};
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
   if(b.closest('.hoc1436')||b.getAttribute('aria-keyshortcuts')||b.querySelector('kbd,.keyHint59'))continue;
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
 G.Q30Coach=Object.freeze({icon:id=>art[id],key,enabled,replay,badge,topOf,pages:pages.map(p=>p[0]),fight:fight.map(f=>f[0]),get page(){return page?.id||''},get tip(){return now?.[0]||''},get seen(){return S.seen}});
})();
