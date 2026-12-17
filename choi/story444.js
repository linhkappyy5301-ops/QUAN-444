'use strict';
// QUẬN 444 · Alpha 5 "ÂM BẢN" — cốt truyện kể bằng các cuộn băng VHS / camera an ninh.
// BẢN NHÁP CỐT TRUYỆN: mọi lời thoại nằm trong mảng TAPES bên dưới để chủ dự án sửa trực tiếp.
// Lưu riêng ở localStorage 'qt444-story-v1' (không đổi cấu trúc save chính qt444-living-v1; chỉ trừ tinh thể
// khi tên người được gọi về trong lúc chơi: quét tiêu bản, hạ boss; 7.8.4 bỏ nút "Trả ký ức" ở trụ sở). Không có giọng đọc hay tổng hợp tiếng nói: chỉ chữ trên màn hình.
// Cú pháp lời thoại: {chữ hiện|chữ thật} = chữ chớp nhiễu · [[...]] = bị bôi đen · *...* = nhấn mạnh ·
// {{pop}} {{lost}} {{returned}} {{main}} {{good}} {{night}} = số liệu thật của người chơi.
(function(){
const KEY='qt444-story-v1',POP0=4444,GOOD=24,RETURN_BOSS=2;
const ESC=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.max(0,Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const pad=n=>String(n).padStart(2,'0');
const S0=()=>({v:1,seen:[],flags:{},lost:0,returned:0,base:null,lastN:0,boss:0,path:'',endings:[],mem:[],trail:[]});
let S=S0();
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&typeof r==='object'){const d=S0();
 if(Array.isArray(r.seen))d.seen=[...new Set(r.seen.filter(n=>Number.isInteger(n)&&n>=0&&n<16))];
 if(r.flags&&typeof r.flags==='object')for(const [k,v] of Object.entries(r.flags))if(/^[a-z0-9]{1,16}$/.test(k)&&v)d.flags[k]=1;
 for(const k of ['lost','returned','lastN','boss'])if(Number.isFinite(r[k]))d[k]=Math.max(0,Math.floor(r[k]));
 if(Number.isFinite(r.base))d.base=Math.max(0,Math.floor(r.base));
 d.path=r.path==='nho'||r.path==='giao'?r.path:'';
 if(Array.isArray(r.endings))d.endings=[...new Set(r.endings.filter(x=>x==='trang'||x==='den'))];
 if(Array.isArray(r.mem))d.mem=r.mem.filter(x=>typeof x==='string').slice(-12);
 // Only store keys into the encounter catalogue, never player-provided text.
 if(Array.isArray(r.trail))d.trail=r.trail.filter(a=>Array.isArray(a)&&a.length===3&&
   a.every(Number.isInteger)&&a[0]>=0&&a[0]<=10&&a[1]>=0&&a[1]<3&&a[2]>=0&&a[2]<2).slice(-16);
 S=d}}catch(e){}
// Người chơi cũ: cốt truyện tính từ lúc cập nhật, không bắt chơi lại.
if(S.base==null)S.base=(typeof LD!=='undefined'&&LD.completed)||0;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
save();
const flag=n=>!!S.flags[n];
const nights=()=>Math.max(0,(LD.completed||0)-(S.base||0));
const pop=()=>POP0-Math.max(0,S.lost-S.returned);
const goodNeed=()=>Math.max(1,Math.min(GOOD,S.lost||GOOD));
// Keep the earned ending eligible even if the final contract itself discovers more lost memories.
const isGood=()=>S.path==='nho'&&(!!S.flags.finalgood||S.endings.includes('den')||S.returned>=goodNeed());

// ---------- Người nói ----------
const WHO={
 duy:{n:'LÊ DUY',c:'#b7f764',img:'assets/human-face.png',alt:'assets/duy-face.png'},
 dung:{n:'KHỨA DŨNG',c:'#66dfd0',img:'assets/dung-face.png',alt:portraitURL72(1,true)},
 linh:{n:'PHƯƠNG LINH',c:'#a7d8ff',img:'assets/linh-face.png',alt:'assets/linh-evo-face.png'},
 tin:{n:'TÍN RADIO',c:'#f2c14e',img:'assets/npc-tin.webp'},
 mai:{n:'MAI KÍNH GỈ',c:'#ff7a5c',img:'assets/npc-mai.webp'},
 minh:{n:'MINH LƯU TRỮ',c:'#e3cfa4',img:'assets/npc-minh.webp'},
 ban:{n:()=>flag('ban')?'BAN GIẢI TỎA':'BAN ĐIỀU PHỐI',c:'#f0ebe0',icon:'◉'},
 radio:{n:'TẦN SỐ 444',c:'#f2c14e',icon:'≋'},
 mom:{n:'MỒM CỐNG',c:'#fa9e83',img:'assets/boss.png',crop:1},
 sys:{n:'',c:'#d9c6a2'}
};
// Tên cư dân (hư cấu) cho bản điểm danh, sổ đen và tên trên nền đất.
const NAMES=['Nguyễn Văn Tư','Trần Thị Sáu','Lê Văn Bảy','Huỳnh Thị Hai','Phạm Văn Út','Võ Thị Mười','Đặng Văn Năm','Bùi Thị Tám','Đỗ Văn Chín','Hồ Thị Ba','Ngô Văn Hòa','Dương Thị Lan','Lý Văn Tâm','Trương Thị Thảo','Mai Văn Lộc','Châu Thị Hạnh','Tạ Văn Phát','Lâm Thị Cúc','Quách Văn Sang','Kiều Thị Nga','Vương Văn Đức','Phan Thị Hằng','Tô Văn Khải','La Thị Bông'];
// Ký ức trả về: [chủ nhân, điều họ nhớ lại]
const MEMS=[['Bà Sáu bán xôi','cái radio cải lương lúc bốn giờ sáng'],['Ông Bảy sửa đồng hồ','ba trăm cái đồng hồ tích tắc cùng lúc'],['Cô Hai vé số','xấp vé số ướt mưa vẫn bán hết'],['Bé Út bán kẹo kéo','tiếng kéo cắt kẹo leng keng'],['Chú Tư thợ rèn','tiếng búa lúc sáu giờ sáng'],['Anh Năm xe ôm đêm','đĩa cơm sườn bốn giờ, thêm mỡ hành'],['Chị Thảo tiệm may','một người đứng đợi dưới mưa'],['Ông Hai giữ xe','tờ năm ngàn gấp tư trong túi áo'],['Dì Ba tạp hóa','con mèo mướp ngủ trên bao gạo'],['Chú Hòa tiệm ảnh','cuộn phim chưa rửa trong ngăn kéo'],['Cô giáo Lan tầng 4','đồ phơi trên sân thượng chưa kịp lấy'],['Thằng Bin nhà góc','hộp bi ve đếm hoài không đủ trăm'],['Bà Chín thợ may','sợi chỉ đỏ quấn ba vòng trên kim'],['Anh Tâm bảo vệ','viên đá cuội nhặt ở Vũng Tàu'],['Ông Mười ngư phủ','ánh đèn câu mực ngoài khơi'],['Hai chị em nhà số 12','chiếc xe đạp mini sơn lại ba lần'],['Người chèo đò bến Bình Đông','gió sông nửa đêm, mùi dầu máy'],['Thằng Tí xóm trọ','đôi dép mới bị giật mất'],['Cô Út bán chè','chén chè đậu đỏ để phần'],['Ông Ba hớt tóc','cái ghế xoay kêu cót két']];
const FRAG=['mùi nhang muỗi trong phòng trọ tầng ba','tiếng dép lê kéo qua hành lang lúc khuya','ổ bánh mì năm ngàn, thêm pa-tê','tiếng mẹ gọi về ăn cơm','con mèo mướp nằm trên yên xe','vết bút chì đo chiều cao trên khung cửa','cây quạt trần kêu cót két','tiếng mưa trên mái tôn như ai gõ cửa','bài karaoke vọng qua vách','tờ lịch bóc dở ngày 14','tiếng chuông xe kem buổi trưa','ly cà phê sữa đá đọng nước trên bàn nhựa','tiếng xe rác lúc ba giờ sáng','chùm chìa khóa có cái móc hình con cá','tấm ảnh cưới phai màu trên tường','tiếng cờ tướng gõ dưới gốc cây'];
const OBJ=['NỒI CƠM ĐIỆN?','QUẠT MÁY?','GHẾ GỖ?','RADIO CŨ?','XE ĐẠP MINI?','ĐỒNG HỒ TREO TƯỜNG?','ÁO MƯA VÀNG?','ẤM NHÔM?','ĐÈN DẦU?','BÌNH THỦY?'];
// Lời nhắn của Ban trên hồ sơ hợp đồng, càng về sau càng lạ.
const BAN_MSG=[
 ['Chúc đội làm việc an toàn. Nhớ nộp đủ tinh thể.','Ban Điều Phối cảm ơn sự tận tụy của các bạn.','Tinh thể là tài sản của Ban. Không giữ lại.','Dị thể không có tên. Đừng đặt tên cho chúng.'],
 ['Đừng đếm. Đếm không giúp gì.','Tần số 444 không phải đài chính thức. Đừng nghe.','Ảnh chụp trong quận hay bị lỗi. Đừng rửa.','Dân số chỉ là con số. Con số thì thay đổi.'],
 ['Người Giữ Tên là dị thể nguy cấp. Hạ nó.','Mỗi tinh thể nộp về là một sự giải phóng.','Tên của các bạn đã có trong sổ. Đừng lo.','Đội Kính Gỉ không còn là đối tác. Đừng tin họ.'],
 ['Bạn vẫn đang xem à?','Nộp băng. Nộp băng. Nộp băng.','04:44 không bao giờ hết.','Chúng tôi biết bạn đang cầm máy.']
];
const L=(who,text,o)=>[who,text,o||{}];

// ---------- 8 CUỘN BĂNG (bản nháp, sửa thoải mái) ----------
const TAPES=[
{id:0,code:'BĂNG 0',name:'04:44',cam:'CAM 01 · ĐẦU HẺM 444',bg:'hem',ts:0,need:()=>false,
 unlock:'Mỗi hợp đồng hoàn thành có thể gửi về một cuộn băng mới.',
 lines:[
 L('sys','Tôn Đản. Trời vừa đổ mưa. Khứa Dũng kê máy lên yên xe, lùi ba bước cho đủ mặt cả đội.'),
 L('duy','Thử tiếng nha. Một, hai… Dũng, bữa nào nhạc tao lên đài, nhớ quay lại giùm tao.'),
 L('dung','Ông nói lại câu đó đi. Tui bấm lộn qua chụp hình rồi.'),
 L('linh','Khoan. Anh Duy nghe cái loa bên kia đường kìa.'),
 L('sys','“Một, hai… Dũng, bữa nào nhạc tao lên đài…”',{fx:'static'}),
 L('duy','…Tao còn chưa hát mà.'),
 L('linh','Tín Radio vừa gửi hợp đồng. Nhiễu sóng. Tiền công đủ thuê phòng thu một buổi đó anh.')
]},
{id:1,code:'BĂNG 1',name:'ẢNH LỖI',cam:'CAM 07 · TIỆM RỬA ẢNH',bg:'dark',ts:7,need:n=>n>=1,
 unlock:'Tinh thể giờ thì thầm ký ức khi bạn nhặt.',end(){S.flags.anh=1},
 lines:[
 L('sys','Tiệm rửa ảnh của chú Hòa. Đèn đỏ. Mùi thuốc hiện hình.'),
 L('dung','Duy. Lại đây coi. Con dị thể tụi mình hạ đêm qua…'),
 L('dung','…lên ảnh thành cái nồi cơm điện.',{fx:'photos',arg:1}),
 L('duy','Phim mày hỏng rồi.'),
 L('dung','Phim tao chưa hỏng bao giờ. Tấm này nè: con bò trên mái tôn. Lên ảnh là cái quạt máy.',{fx:'photos',arg:2}),
 L('dung','Còn tấm dưới cống. Lên ảnh là cái ghế gỗ. Ghế của bà nội nhà ai đó.',{fx:'photos',arg:3}),
 L('linh','Chắc tại đèn neon trong hẻm làm lệch màu. Tui đọc báo thấy người ta nói vậy.'),
 L('dung','Lệch màu thì lệch màu. Chứ cái ghế không có mọc nanh, Linh.'),
 L('duy','Kệ đi. Ban trả xu theo tinh thể, đâu có trả theo ảnh.',{glitch:1}),
 L('sys','Duy cười. Nhưng không nhìn lại mấy tấm ảnh lần thứ hai.',{fx:null}),
 L('dung','Tao giữ âm bản. Lỡ sau này có ai hỏi.')
]},
{id:2,code:'BĂNG 2',name:'ĐIỂM DANH',cam:'CAM 12 · TRẠM PHÁT THANH 444',bg:'radio',ts:12,need:n=>n>=2,
 unlock:'Bản điểm danh dân số hiện ở trụ sở và menu. Tần số 444 điểm danh mỗi hợp đồng.',end(){S.flags.dem=1},
 lines:[
 L('sys','Trạm phát thanh trên nóc chung cư Khu A. Tín Radio trực ca đêm.'),
 L('tin','Đúng 4 giờ 44 mỗi đêm, tần số 444 tự phát một danh sách. Không ai đọc. Nó tự phát.'),
 L('tin','Tôi gọi nó là bản điểm danh.',{fx:'roll',arg:1}),
 L('radio','…Nguyễn Văn Tư… Trần Thị Sáu… Lê Văn Bảy… Huỳnh Thị Hai… Phạm Văn Út…'),
 L('linh','Tui có chép lại. Đêm đầu tiên là 4.444 cái tên. Tui đếm ba lần.'),
 L('linh','Đêm nay còn {{pop}}.',{fx:'roll',arg:2}),
 L('duy','Thiếu {{lost}} người? Ai vậy?'),
 L('linh','Tui… không nhớ. Tui biết là thiếu. Mà không nhớ được là ai.'),
 L('dung','Để tao chụp lại cái danh sách. Có hình mới… ủa. Máy chụp ra toàn trang trắng.'),
 L('tin','Đừng chụp. Đừng ghi. Chỉ nghe thôi. Ghi lại thì {nó|Ban} biết.'),
 L('duy','"Nó" là ai?'),
 L('tin','…'),
 L('sys','Tín Radio tắt máy. Cuộn băng hết ở đây.',{fx:null})
]},
{id:3,code:'BĂNG 3',name:'TIỀN ÂM PHỦ',cam:'CAM 03 · CHỢ ĐÊM TÔN ĐẢN',bg:'market',ts:3,need:n=>n>=3,
 unlock:'Nhìn kỹ tiền công trong sổ lệnh.',end(){S.flags.vang=1},
 lines:[
 L('sys','Chợ Đêm Tôn Đản, sạp cuối dãy bạt đỏ. Mai Kính Gỉ hẹn gặp. Dặn đi một mình.'),
 L('mai','Ba đứa bây làm cho Ban bao lâu rồi? Đưa tao coi tiền công.'),
 L('duy','Xu thật mà. Tao mua đồ tiệm sửa xe bằng xu này hoài.',{fx:'coins',arg:1}),
 L('mai','Ừ. Giờ nhìn qua kính đỏ của tao.'),
 L('sys','Qua kính đỏ, đồng xu là giấy tiền vàng mã. Loại người ta đốt cho người đã khuất.',{fx:'coins',arg:2}),
 L('dung','Ủa… rằm nào tao cũng đốt cái này cho ông nội tao mà.'),
 L('mai','Ban trả tụi bây bằng tiền âm phủ. Còn tụi bây nộp cho nó cái gì? Tinh thể. Mà tinh thể là cái gì?'),
 L('linh','Chị biết thì nói luôn đi.'),
 L('mai','Tao không biết. Tao chỉ biết đội Kính Gỉ nghỉ. Từ đêm nay tụi tao săn tự do, không nộp cho ai hết.'),
 L('duy','Còn vài hợp đồng nữa thôi. Đủ tiền là tao nghỉ.'),
 L('linh','Ông nghe chưa? Mình đang làm cho ai vậy?',{choice:{t:9,def:1,hint:'Im lặng cũng là một lựa chọn',opts:[
  {label:'HỎI THẲNG BAN ĐIỀU PHỐI',set:'hoi',lines:[L('ban','Câu hỏi của đội đã được ghi nhận. Cảm ơn. Vui lòng nộp tinh thể.'),L('duy','Nó… không trả lời. Nó chỉ cảm ơn.')]},
  {label:'GIẤU ĐI, LÀM TIẾP',set:'giau',lines:[L('duy','Làm tiếp. Biết đâu Mai nói xạo để giành mối.'),L('linh','…Tui ghi lại câu này của ông đó, Duy.')]}]}}),
 L('sys','Đội Kính Gỉ không bao giờ nhận lệnh từ sổ lệnh nữa.',{fx:null})
]},
{id:4,code:'BĂNG 4',name:'NGƯỜI GIỮ TÊN',cam:'CAM 09 · CỐNG NGẦM B3',bg:'b3',ts:9,need:n=>n>=5||(n>=4&&S.boss>=1),
 unlock:'Từ đêm nay, mỗi tiêu bản quét được và mỗi boss bị hạ trong hợp đồng thắng sẽ gọi một cái tên về lại bản điểm danh.',end(){S.flags.ten=1},
 lines:[
 L('sys','Máy ghi âm của Dũng, rớt lại trong cống B3 sau trận với Mồm Cống.',{fx:'wave',arg:1}),
 L('dung','Tao bật chậm lại bốn lần. Mày nghe đi.'),
 L('mom','…bà Sáu bán xôi… ông Bảy sửa đồng hồ… cô Hai vé số… bé Út bán kẹo kéo…',{fx:'wave',arg:2}),
 L('linh','Đó là… tên trong bản điểm danh.'),
 L('dung','Nó không gào. Nó đọc tên. Đọc hoài, đọc hoài, cho khỏi quên.'),
 L('duy','Tụi mình hạ nó. Tụi mình nhặt tinh thể của nó. Rồi đem nộp cho Ban.'),
 L('linh','Tinh thể là ký ức. Của người ta. Mình nộp một viên, quận quên một người.'),
 L('duy','Tao nộp bao nhiêu viên rồi, Linh?'),
 L('linh','{{lost}}.'),
 L('dung','Mồm Cống đâu phải quái. Nó là cuốn sổ điểm danh cuối cùng còn sót lại.'),
 L('duy','Vậy còn tụi mình là cái gì?',{glitch:1}),
 L('sys','Từ đêm nay, ký ức trong tinh thể sẽ hiện tên chủ nhân của nó.',{fx:null})
]},
{id:5,code:'BĂNG 5',name:'SỔ ĐEN',cam:'CAM 02 · KHO HỒ SƠ CỦA BAN',bg:'dossier',ts:2,need:n=>n>=6&&n>S.lastN,
 unlock:'Còn hai cuộn băng.',end(){S.flags.so=1},
 lines:[
 L('sys','Minh Lưu Trữ mở kho hồ sơ của Ban. Lần đầu tiên cho người ngoài vào.'),
 L('minh','Mỗi viên tinh thể các cậu nộp đều được ghi vào đây. Có tên. Có đêm. Có dấu đỏ.',{fx:'ledger',arg:1}),
 L('minh','Dấu đỏ ghi: ĐÃ GIẢI TỎA.'),
 L('linh','Giải tỏa… như giải tỏa nhà?'),
 L('minh','Như giải tỏa nhà. Người ta dọn đi. Rồi không ai nhớ chỗ đó từng có ai ở.'),
 L('minh','Trang cuối có ba cái tên chưa đóng dấu.',{fx:'ledger',arg:2}),
 L('dung','Ha. Ít ra cũng ghi đúng chính tả tên tao.'),
 L('minh','Còn tấm ảnh này kẹp trong sổ. Ai chụp?',{fx:'photo4',arg:1}),
 L('dung','Tao đứng trong hình mà. Đâu phải tao chụp.'),
 L('linh','Ba đứa mình đứng đây hết. Vậy ai cầm máy?'),
 L('sys','Có ai đó đã nhìn tụi mình từ đầu.',{fx:'photo4',arg:2}),
 L('sys','…đúng không?',{fx:'big',arg:'BẠN?'})
]},
{id:6,code:'BĂNG 6',name:'BAN GIẢI TỎA',cam:'CAM 00 · VĂN PHÒNG BAN',bg:'office',ts:0,need:n=>n>=8&&n>S.lastN,
 unlock:'Hợp đồng cuối BĂNG CUỐI · 04:44 đã có trong sổ lệnh.',end(){S.flags.ban=1;S.flags.cuoi=1;if(!S.path)S.path='giao'},
 lines:[
 L('sys','Văn phòng Ban Điều Phối. Không có ai. Chỉ có một cái máy chiếu băng đang chạy.'),
 L('duy','Tấm bảng hiệu bong ra kìa.',{fx:'sign',arg:1}),
 L('sys','Dưới lớp sơn cũ là tên thật.',{fx:'sign',arg:2,set:'ban'}),
 L('ban','Chào đội thám hiểm. Và chào bạn, người đang xem.'),
 L('ban','Quận 444 sẽ được xóa khỏi bản đồ khi bản điểm danh về 0. Mỗi tinh thể là một bước. Các bạn làm rất tốt.'),
 L('linh','Còn {{pop}} người. Nếu tụi tui dừng lại thì sao?'),
 L('ban','Thì 04:44 không bao giờ hết. Trời không sáng. Các bạn đi săn mãi mãi.'),
 L('dung','Nghe giống hợp đồng lao động của tao ghê.'),
 L('ban','Còn một hợp đồng cuối: hạ Người Giữ Tên lần cuối, mang cuộn băng về đây.'),
 L('ban','Người quyết định nộp hay giữ cuộn băng… là bạn.',{choice:{t:10,def:0,hint:'Im lặng là đồng ý',opts:[
  {label:'NỘP BĂNG CHO BAN',path:'giao',lines:[L('ban','Lựa chọn khôn ngoan. Quận 444 sẽ được giải phóng.'),L('duy','…Ừ. Xong cái này là xong hết.')]},
  {label:'GIỮ BĂNG LẠI',path:'nho',lines:[L('linh','Giữ. Tui giữ băng. Tên trong sổ tay tui cũng giữ.'),L('dung','Tao giữ âm bản. Duy, mày giữ phần đánh nhau.'),L('duy','Tao giữ tụi mày.'),L('linh','Trước khi đi, quét thêm tiêu bản ngoài hẻm. Mỗi tấm là một cái tên được nhớ lại. Càng nhiều người còn tên, mình càng còn đường về.')]}]}}),
 L('sys','Đã gọi về {{returned}} cái tên. Hợp đồng BĂNG CUỐI · 04:44 đã nằm trong sổ lệnh.',{fx:null})
]},
{id:7,code:'BĂNG 7',name:'ÂM BẢN',cam:'CAM ?? · 04:44:44',bg:'b3',ts:44,need:()=>flag('finale'),credits:1,
 end(){const e=isGood()?'den':'trang';if(!S.endings.includes(e))S.endings.push(e);S.flags.finale=0;S.flags.xong=1},
 lines:[
 L('sys','Người Giữ Tên ngã xuống lần cuối. Lần này nó không đọc tên ai. Nó nhìn thẳng vào ống kính.'),
 L('mom','…{{main}}…',{glitch:1}),
 L('duy','Nó gọi tên tụi mình.'),
 L('linh','Nó đang giữ tên tụi mình. Cho khỏi quên.'),
 // KẾT TRẮNG
 L('sys','Cuộn băng được nộp. Ban Giải Tỏa đóng dấu đỏ lên trang cuối.',{if:()=>!isGood()&&S.path!=='nho',fx:'static'}),
 L('sys','Cuộn băng được giữ lại. Nhưng quận còn quá ít người được nhớ. Dấu đỏ tự hiện lên trang cuối.',{if:()=>!isGood()&&S.path==='nho',fx:'static'}),
 L('sys','Sáng hôm sau, chỗ Hẻm 444 là một tòa nhà kính. Đèn trắng. Sạch sẽ. Không ai ở.',{if:()=>!isGood(),bg:'white',fx:null}),
 L('duy','Xin lỗi… mình từng gặp nhau ở đâu chưa?',{if:()=>!isGood()}),
 L('dung','Chắc chưa. Mà không hiểu sao tôi muốn chụp ông một tấm.',{if:()=>!isGood()}),
 L('linh','Hai người đứng giữa đường làm gì vậy? Đèn xanh rồi kìa.',{if:()=>!isGood()}),
 L('sys','KẾT TRẮNG · BẢN DƯƠNG. Quận 444 chưa từng tồn tại.',{if:()=>!isGood(),fx:'big',arg:'KẾT TRẮNG'}),
 L('sys','Nhưng đêm nay đồng hồ lại đứng ở 04:44. Còn một kết khác: giữ cuộn băng, và gọi đủ {{good}} cái tên trở về (quét tiêu bản, hạ boss) trước hợp đồng cuối.',{if:()=>!isGood()&&!S.endings.includes('den'),fx:null}),
 // KẾT ĐEN
 L('sys','Cuộn băng không được nộp. Dũng mang âm bản về tiệm chú Hòa.',{if:isGood,bg:'dark'}),
 L('dung','Âm bản thì sáng tối ngược hết. Chỗ nào bị xóa trắng, trên âm bản là đen. Là còn.',{if:isGood}),
 L('sys','Trên âm bản, cả Quận 444 hiện ra. Từng người. Từng cái tên.',{if:isGood,bg:'neg',fx:'names'}),
 L('linh','Bà Sáu bán xôi. Ông Bảy sửa đồng hồ. Cô Hai vé số. Bé Út… Tui đọc hết. Tui đọc tới sáng.',{if:isGood}),
 L('duy','Tụi mình không cứu được cả quận. Nhưng tụi mình nhớ được nó.',{if:isGood}),
 L('sys','Đồng hồ đầu hẻm nhích sang 04:45. Lần đầu tiên.',{if:isGood,fx:'clock',arg:2}),
 L('sys','KẾT ĐEN · ÂM BẢN. Một quận không có trên bản đồ, nhưng có trong trí nhớ.',{if:isGood,fx:'big',arg:'KẾT ĐEN'})
]}
];

// ---------- Chữ: biến số + nhiễu ----------
function vars(s){return s.replace(/\{\{(\w+)\}\}/g,(_,k)=>k==='pop'?fmt(pop()):k==='lost'?fmt(S.lost):k==='returned'?fmt(S.returned):k==='good'?String(goodNeed()):k==='night'?pad(nights()+1):k==='main'?((typeof chars!=='undefined'&&chars[chosen]?.name)||'LÊ DUY').toUpperCase():'')}
function parse(src){const str=vars(src);const re=/\{([^{}|]*)\|([^{}]*)\}|\[\[([^\]]+)\]\]|\*([^*]+)\*/g;let plain='',html='',last=0,m;
 while((m=re.exec(str))){const pre=str.slice(last,m.index);plain+=pre;html+=ESC(pre);
  if(m[1]!=null){plain+=m[1];html+='<span class="a5g" data-b="'+ESC(m[2])+'"><span>'+ESC(m[1])+'</span></span>'}
  else if(m[3]!=null){if(flag('ten')){plain+=m[3];html+='<s class="a5redo">'+ESC(m[3])+'</s>'}else{const bar='█'.repeat(Math.max(3,Math.round(m[3].length*.7)));plain+=bar;html+='<span class="a5red">'+bar+'</span>'}}
  else{plain+=m[4];html+='<em>'+ESC(m[4])+'</em>'}
  last=re.lastIndex}
 const rest=str.slice(last);plain+=rest;html+=ESC(rest);return {plain,html}}

// ---------- Màn chiếu băng ----------
const T={tape:null,lines:[],i:-1,typing:false,txt:'',html:'',n:0,t0:0,raf:0,choice:null,cEnd:0,done:null,prev:null,replay:false,ending:false,fx:null,fxArg:null,clock:0,clockAt:0,clockH:'04:44',introT:0,timers:[],noiseF:0,E:null,photos:null,wave:null};
const IMG={};function img(src){if(!IMG[src]){const i=new Image();i.src=src;IMG[src]=i}return IMG[src]}
function build(){if(T.E)return T.E;const r=document.createElement('div');r.id='a5tape';r.className='a5tape hidden';r.setAttribute('role','dialog');r.setAttribute('aria-modal','true');r.setAttribute('aria-label','Băng ghi hình');
 r.innerHTML='<div class="a5bg"></div><div class="a5fx"></div><canvas class="a5noise" width="256" height="144"></canvas><div class="a5scan"></div>'+
 '<div class="a5hud"><span class="a5rec">● REC</span><span class="a5cam"></span><span class="a5time"></span><span class="a5label"></span><span class="a5play">▶ PLAY</span></div>'+
 '<button class="a5skip" type="button" aria-label="Bỏ qua băng">BỎ QUA ⏭</button><div class="a5title"><b></b><i></i></div>'+
 '<div class="a5box"><div class="a5face"><img alt=""></div><div class="a5say"><b class="a5who"></b><p class="a5text"></p></div><span class="a5more">▼</span></div>'+
 '<div class="a5choices"></div><div class="a5endcard"></div><div class="a5tip">Chạm màn hình / Space: đọc tiếp · BỎ QUA / Esc: tua hết băng</div><div class="a5sr" aria-live="polite"></div>';
 document.body.appendChild(r);
 const q=s=>r.querySelector(s);
 T.E={root:r,bg:q('.a5bg'),fx:q('.a5fx'),noise:q('.a5noise'),cam:q('.a5cam'),time:q('.a5time'),label:q('.a5label'),skip:q('.a5skip'),title:q('.a5title'),box:q('.a5box'),face:q('.a5face'),img:q('.a5face img'),who:q('.a5who'),text:q('.a5text'),more:q('.a5more'),choices:q('.a5choices'),endcard:q('.a5endcard'),tip:q('.a5tip'),sr:q('.a5sr')};
 T.E.skip.onclick=e=>{e.stopPropagation();skip()};
 T.E.choices.onclick=e=>{e.stopPropagation();const b=e.target.closest('[data-i]');if(b)choose(+b.dataset.i)};
 r.addEventListener('click',()=>next());
 return T.E}
const BG={hem:'assets/story/hem-dem.webp',b3:'assets/story/cong-b3.webp',city:'assets/city.webp',sewer:'assets/sewer.webp',dossier:'assets/q444/dossier-m037.webp',cards:'assets/q444/monster-cards.webp',market:'assets/city.webp',neg:'assets/story/hem-dem.webp'};
function setBg(k){const E=T.E;E.root.dataset.bg=k||'';E.bg.style.backgroundImage=BG[k]?'url("'+BG[k]+'")':'';E.bg.classList.remove('kb');void E.bg.offsetWidth;E.bg.classList.add('kb')}
function later(f,ms){const id=setTimeout(f,ms);T.timers.push(id);return id}
function clearLater(){for(const id of T.timers)clearTimeout(id);T.timers=[]}
function blip(f,d,t,v){try{sound(f,d,t,v)}catch(e){}}

// ---------- Hiệu ứng trong băng ----------
function setFx(k,arg){const E=T.E;if(k===undefined)return;
 if(k!==T.fx){E.fx.innerHTML='';E.fx.className='a5fx'+(k?' fx-'+k:'');T.photos=null;T.wave=null;T.fx=k;T.fxArg=null;if(k&&FX[k])FX[k].make(E.fx,arg)}
 if(k&&FX[k]&&FX[k].set&&arg!==T.fxArg)FX[k].set(E.fx,arg);T.fxArg=arg}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const OBJDRAW=[
 (g,cx,by)=>{rr(g,cx-42,by-64,84,60,15);g.stroke();g.beginPath();g.ellipse(cx,by-64,44,13,0,Math.PI,0);g.stroke();g.beginPath();g.arc(cx,by-80,7,Math.PI,0);g.stroke();g.strokeRect(cx-10,by-36,20,10);g.beginPath();g.arc(cx+22,by-31,3,0,7);g.stroke()},
 (g,cx,by)=>{g.beginPath();g.arc(cx,by-96,38,0,7);g.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(cx+Math.cos(a)*9,by-96+Math.sin(a)*9);g.lineTo(cx+Math.cos(a)*38,by-96+Math.sin(a)*38);g.stroke()}g.beginPath();g.arc(cx,by-96,8,0,7);g.stroke();g.beginPath();g.moveTo(cx,by-58);g.lineTo(cx,by-12);g.stroke();g.beginPath();g.ellipse(cx,by-8,30,7,0,0,7);g.stroke()},
 (g,cx,by)=>{g.beginPath();g.moveTo(cx-36,by-50);g.lineTo(cx+30,by-50);g.lineTo(cx+40,by-40);g.lineTo(cx-26,by-40);g.closePath();g.stroke();for(const [x0,x1] of [[-34,-34],[28,28],[-24,-24],[38,38]]){g.beginPath();g.moveTo(cx+x0,by-46);g.lineTo(cx+x1,by-4);g.stroke()}g.beginPath();g.moveTo(cx-34,by-50);g.lineTo(cx-34,by-118);g.moveTo(cx+28,by-50);g.lineTo(cx+28,by-118);g.stroke();for(const y of [-112,-96,-80])g.beginPath(),g.moveTo(cx-34,by+y),g.lineTo(cx+28,by+y),g.stroke()}
];
const FX={
 photos:{make(el){const caps=['ĐÊM 01 · HẺM 444','ĐÊM 02 · MÁI TÔN','ĐÊM 02 · CỐNG B3'],mons=['assets/q444/foe-vo.png','assets/crawler.png','assets/q444/foe-mai.png'];
  el.innerHTML=caps.map((c,i)=>'<div class="a5pol p'+i+'"><canvas width="200" height="160"></canvas><i>'+c+'</i></div>').join('');
  T.photos=[...el.querySelectorAll('canvas')].map((cv,i)=>({cv,g:cv.getContext('2d'),mon:img(mons[i]),obj:i,show:0,next:performance.now()+500+i*300}))},
  set(el,arg){el.querySelectorAll('.a5pol').forEach((p,i)=>p.classList.toggle('on',i<(arg||1)))}},
 roll:{make(el){const list=[];for(let i=0;i<46;i++)list.push(NAMES[i%NAMES.length]);el.innerHTML='<div class="a5roll"><div class="a5rollIn">'+list.map((n,i)=>'<span'+(i%5===3||i%7===5?' class="x"':'')+'>'+String(i+1).padStart(4,'0')+' · '+ESC(n)+'</span>').join('')+'</div></div><div class="a5count"><small>BẢN ĐIỂM DANH · 04:44</small><b>4.444</b><span>TÊN</span></div>'},
  set(el,arg){if(arg!==2)return;const b=el.querySelector('.a5count b');if(!b)return;const to=pop(),t0=performance.now();el.querySelector('.a5count').classList.add('drop');
   const step=()=>{if(T.fx!=='roll')return;const k=Math.min(1,(performance.now()-t0)/1500),v=Math.round(POP0-(POP0-to)*k*k);b.textContent=fmt(v);if(k<1){requestAnimationFrame(step);if(Math.random()<.35)blip(900,.03,'square',.012)}};step()}},
 coins:{make(el){el.innerHTML='<div class="a5coins">'+[0,1,2,3,4].map(i=>'<div class="a5coin" style="--d:'+(i*.14)+'s"><div class="f">◈<b>444</b><small>XU</small></div><div class="b"><i>444</i><small>TIỀN ÂM PHỦ</small></div></div>').join('')+'</div>'},
  set(el,arg){el.querySelector('.a5coins')?.classList.toggle('flip',arg===2);if(arg===2)blip(220,.4,'sawtooth',.02)}},
 wave:{make(el){el.innerHTML='<canvas class="a5wave" width="640" height="150"></canvas><div class="a5waveTag">▶ ×0.25 · GHI ÂM CỐNG B3</div>';const cv=el.querySelector('canvas');T.wave={cv,g:cv.getContext('2d'),k:1}},
  set(el,arg){if(T.wave)T.wave.k=arg||1}},
 ledger:{make(el){const rows=[];const n=Math.max(4,Math.min(8,S.lost||6));for(let i=0;i<n;i++)rows.push('<li><span>'+ESC(NAMES[(i*5+3)%NAMES.length])+'</span><small>TINH THỂ #'+String(i*7+11).padStart(4,'0')+' · ĐÊM '+pad(1+Math.floor(i/2))+'</small><b class="st">ĐÃ GIẢI TỎA</b></li>');
  el.innerHTML='<div class="a5ledger"><h4>SỔ TIẾP NHẬN TINH THỂ · QUẬN 444</h4><ul>'+rows.join('')+'</ul><ul class="last"><li><span>LÊ DUY</span><small>CHƯA ĐÓNG DẤU</small><b class="wait">□</b></li><li><span>LÂM CHÍ DŨNG</span><small>CHƯA ĐÓNG DẤU</small><b class="wait">□</b></li><li><span>PHƯƠNG LINH</span><small>CHƯA ĐÓNG DẤU</small><b class="wait">□</b></li></ul></div>'},
  set(el,arg){el.querySelector('.a5ledger')?.classList.toggle('end',arg===2);if(arg===2)blip(140,.25,'square',.03)}},
 photo4:{make(el){el.innerHTML='<div class="a5pol big on"><div class="a5crew"><img src="assets/dung-new.png" alt="" class="m1"><img src="assets/linh-new.png" alt="" class="m2"><img src="assets/human-run.png" alt="" class="m3"><i class="a5ghost"></i></div><i>QUẬN 444 · 04:44 · ĐỦ MẶT</i></div>'},
  set(el,arg){el.classList.toggle('reveal',arg===2);if(arg===2)blip(70,.5,'sawtooth',.03)}},
 sign:{make(el){el.innerHTML='<div class="a5sign"><div class="a5under">BAN GIẢI TỎA<small>QUẬN 444 · XÓA KHỎI BẢN ĐỒ</small></div><div class="a5plate">BAN ĐIỀU PHỐI<small>QUẬN 444 · PHỤC VỤ NHÂN DÂN</small></div></div>'},
  set(el,arg){el.querySelector('.a5sign')?.classList.toggle('fall',arg===2);if(arg===2){blip(180,.18,'square',.04);later(()=>blip(60,.5,'sawtooth',.05),420)}}},
 big:{make(el,arg){el.innerHTML='<div class="a5big" data-t="'+ESC(arg)+'">'+ESC(arg)+'</div>';blip(55,.6,'sawtooth',.05)},set(el,arg){const b=el.querySelector('.a5big');if(b){b.textContent=arg;b.dataset.t=arg}}},
 clock:{make(el){el.innerHTML='<div class="a5clock"><b>04:44</b><small>ĐỒNG HỒ ĐẦU HẺM</small></div>'},
  set(el,arg){if(arg!==2)return;const b=el.querySelector('.a5clock b');later(()=>{if(b){b.textContent='04:45';b.parentNode.classList.add('tick');T.clockH='04:45';T.clock=0;blip(1320,.5,'sine',.04)}},900)}},
 names:{make(el){const all=[...NAMES,...MEMS.map(m=>m[0])];let cols='';for(let c=0;c<4;c++){let s='';for(let i=0;i<30;i++)s+='<span>'+ESC(all[(i*7+c*11)%all.length])+'</span>';cols+='<div class="col" style="--d:'+(c*-6)+'s">'+s+s+'</div>'}el.innerHTML='<div class="a5names">'+cols+'</div>'}},
 static:{make(){T.E.root.classList.add('a5static');later(()=>T.E.root.classList.remove('a5static'),650);blip(80,.35,'sawtooth',.03)}},
 credits:{make(el){el.innerHTML='<div class="a5credits"><div class="in"><b>QUẬN 444 · ÂM BẢN</b><span>Thế giới &amp; nhân vật</span><em>QUÁI! lêDUY</em><span>Đội thám hiểm</span><em>Lê Duy · Khứa Dũng · Phương Linh</em><span>Nhạc</span><em>QUÁI! Lê Duy (catalog chính thức)</em><span>Cốt truyện (bản nháp) &amp; lập trình</span><em>Bản Alpha 5.0 · hoàn thiện cùng Claude, tiếp nối bản ChatGPT</em><b class="last">Cảm ơn bạn đã nhớ.</b></div></div>'}}
};
function drawPhotos(now){for(const p of T.photos){const g=p.g,W=p.cv.width,H=p.cv.height;
 if(now>p.next){p.show=p.show?0:1;p.next=now+(p.show?110+Math.random()*260:500+Math.random()*1300)}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a2023');gr.addColorStop(1,'#0e0b0c');g.fillStyle=gr;g.fillRect(0,0,W,H);
 if(p.show){g.strokeStyle='#efdcb6';g.lineWidth=3;g.shadowColor='#ffe9c0';g.shadowBlur=6;OBJDRAW[p.obj](g,W/2,H-12);g.shadowBlur=0}
 else if(p.mon.complete&&p.mon.naturalWidth){const s=Math.min((W-26)/p.mon.naturalWidth,(H-22)/p.mon.naturalHeight);const w=p.mon.naturalWidth*s,h=p.mon.naturalHeight*s;g.globalAlpha=.92;g.drawImage(p.mon,(W-w)/2,H-h-8,w,h);g.globalAlpha=1;g.fillStyle='#ff2a3a22';g.fillRect(0,0,W,H)}
 for(let i=0;i<70;i++){g.fillStyle=Math.random()<.5?'#ffffff14':'#00000033';g.fillRect(Math.random()*W,Math.random()*H,1.5,1.5)}}}
function drawWave(now){const w=T.wave,g=w.g,W=w.cv.width,H=w.cv.height,t=now/1000;g.clearRect(0,0,W,H);g.lineWidth=2;
 for(let pass=0;pass<2;pass++){g.strokeStyle=pass?(w.k>1?'#ff5a5a':'#f2c14e'):'#f2c14e44';g.beginPath();for(let x=0;x<=W;x+=3){const env=.35+.65*Math.abs(Math.sin(t*1.3+x*.011)),a=(H*.38)*env*(w.k>1?1:.55);const y=H/2+Math.sin(x*.09+t*9)*a*.6+Math.sin(x*.023-t*3)*a*.4+(Math.random()-.5)*a*.25;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 g.fillStyle='#f2c14e55';g.fillRect(0,H/2,W,1)}
function drawNoise(){const cv=T.E.noise,g=cv.getContext('2d'),d=g.createImageData(cv.width,cv.height),a=d.data;for(let i=0;i<a.length;i+=4){const v=Math.random()*255|0;a[i]=a[i+1]=a[i+2]=v;a[i+3]=255}g.putImageData(d,0,0)}

// Interactive pixel performances use the same story flags, choices, endings and saves.
function resolvePixel(){
 if(!T.tape||T.choice)return;
 const act=T.lines.find(line=>line[2]?.choice);
 T.lines=[];
 if(act){showChoice({...act[2].choice,t:0,hint:''});return}
 end();close();
}
function tick(now){if(!T.tape)return;T.raf=requestAnimationFrame(tick);const E=T.E;
 if(T.pixel){
  if(document.hidden){T.pixel.last=now;return}
  const elapsed=Math.min(.1,Math.max(0,(now-T.pixel.last)/1000));T.pixel.last=now;
  if(!T.choice)T.pixel.time+=elapsed;
  const frame=Math.floor(T.pixel.time*24);
  if(frame!==T.pixel.frame){
   T.pixel.frame=frame;
   globalThis.Q60Scene.draw(E.noise,T.tape.id,frame/24,isGood());
  }
  if(!T.choice&&T.pixel.time>=globalThis.Q60Scene.length(T.tape.id))resolvePixel();
  return;
 }
 if(T.typing){const n=Math.min(T.txt.length,Math.floor((now-T.t0)*.048));if(n!==T.n){if(Math.floor(n/3)!==Math.floor(T.n/3)&&T.txt[n-1]!==' ')blip(1500+Math.random()*300,.018,'square',.006);T.n=n;E.text.textContent=T.txt.slice(0,n)}if(n>=T.txt.length)finishType()}
 if((T.noiseF=(T.noiseF+1)%3)===0)drawNoise();
 if(now-T.clockAt>=1000){T.clockAt=now;T.clock=(T.clock+1)%60;if(T.clock===0&&T.clockH==='04:44'){E.root.classList.add('a5jump');later(()=>E.root.classList.remove('a5jump'),180)}E.time.textContent='ĐÊM '+pad(nights()+1)+' · '+T.clockH+':'+pad(T.clock)}
 if(T.choice&&T.choice.t){const left=Math.max(0,T.cEnd-now),bar=E.choices.querySelector('.a5timer i');if(bar)bar.style.width=(left/(T.choice.t*1000)*100)+'%';if(left<=0)choose(T.choice.def||0)}
 if(T.photos)drawPhotos(now);if(T.wave)drawWave(now)}

function play(id,done,opt={}){const tape=TAPES.find(t=>t.id===id);if(!tape||T.tape){if(done&&!T.tape)done();return}
 const E=build();T.tape=tape;T.done=done||null;T.replay=!!opt.replay;T.lines=tape.lines.slice();T.i=-1;T.prev=mode;T.ending=false;T.choice=null;T.typing=false;T.clockH='04:44';T.clock=tape.ts||0;T.clockAt=0;
 try{mode='tape';clearKeys();$('notice').style.opacity=0}catch(e){}
 if(globalThis.Q60Scene){
  clearLater();T.pixel={last:performance.now(),frame:-1,time:0};
  E.root.classList.remove('hidden','fin','a5static','intro');E.root.classList.add('px60');
  E.choices.className='a5choices';E.skip.textContent='▷▷';E.skip.setAttribute('aria-label','Bỏ qua cảnh');
  E.sr.textContent=tape.name;try{E.skip.focus({preventScroll:true});globalThis.Q4Music?.force('story')}catch{}
  cancelAnimationFrame(T.raf);T.raf=requestAnimationFrame(tick);return;
 }
 clearLater();T.fx=null;E.fx.innerHTML='';E.fx.className='a5fx';setBg(tape.bg);E.cam.textContent=tape.cam;E.label.textContent=tape.code+' · '+tape.name;E.time.textContent='ĐÊM '+pad(nights()+1)+' · 04:44:'+pad(T.clock);
 E.title.querySelector('b').textContent=tape.code;E.title.querySelector('i').textContent=tape.name;E.title.querySelector('b').dataset.t=tape.code;
 E.box.classList.remove('on');E.choices.className='a5choices';E.choices.innerHTML='';E.endcard.className='a5endcard';E.endcard.innerHTML='';
 E.root.classList.remove('hidden','fin','a5static');E.root.classList.add('intro');
 try{globalThis.Q4Music&&Q4Music.force('story')}catch(e){}
 blip(95,.45,'sawtooth',.03);later(()=>blip(1240,.05,'square',.02),260);
 T.introT=later(introEnd,1900);cancelAnimationFrame(T.raf);T.raf=requestAnimationFrame(tick);
 T.tipN=(tape.id===0&&!T.replay)||!S.seen.length?3:0;E.tip.classList.toggle('on',T.tipN>0);
}
function introEnd(){if(!T.tape||!T.E.root.classList.contains('intro'))return;T.E.root.classList.remove('intro');next()}
function show(line){const [who,text,o]=line,E=T.E;
 if(o.bg)setBg(o.bg);if('fx' in o)setFx(o.fx,o.arg);if(o.set&&!T.replay){S.flags[o.set]=1;save()}
 const w=WHO[who]||WHO.sys,name=typeof w.n==='function'?w.n():w.n;
 E.box.className='a5box on'+(who==='sys'?' sys':'')+(w.icon?' icon':'')+(w.crop?' crop':'');E.box.style.setProperty('--who',w.c);
 E.who.textContent=name;
 if(w.img){if(E.img.getAttribute('src')!==w.img)E.img.src=w.img;E.face.dataset.icon=''}else{E.img.removeAttribute('src');E.face.dataset.icon=w.icon||''}
 if(o.glitch){E.root.classList.add('a5glitch');later(()=>E.root.classList.remove('a5glitch'),420);if(w.alt){later(()=>E.img.src=w.alt,380);later(()=>E.img.src=w.img,520);later(()=>E.img.src=w.alt,980);later(()=>E.img.src=w.img,1060)}blip(60,.3,'sawtooth',.04)}
 const p=parse(text);T.txt=p.plain;T.html=p.html;T.n=0;T.t0=performance.now();T.typing=true;T.opt=o;E.text.textContent='';E.more.classList.remove('on');E.sr.textContent=(name?name+': ':'')+p.plain}
function finishType(){if(!T.typing)return;T.typing=false;const E=T.E;E.text.innerHTML=T.html;E.more.classList.add('on');if(T.opt&&T.opt.choice)showChoice(T.opt.choice)}
function showChoice(c){T.choice=c;T.cEnd=performance.now()+(c.t||0)*1000;const E=T.E;E.more.classList.remove('on');
 E.choices.innerHTML='<div class="a5opts">'+c.opts.map((o,i)=>'<button type="button" class="a5opt" data-i="'+i+'"><kbd>'+(i+1)+'</kbd>'+ESC(o.label)+'</button>').join('')+'</div>'+(c.t?'<div class="a5timer"><i></i></div>':'')+(c.hint?'<small>'+ESC(c.hint)+'</small>':'');
 E.choices.className='a5choices on';blip(440,.12,'triangle',.03);try{E.choices.querySelector('button').focus({preventScroll:true})}catch(e){}}
function choose(i){if(!T.choice)return;const o=T.choice.opts[i];if(!o)return;T.choice=null;const E=T.E;E.choices.className='a5choices';E.choices.innerHTML='';
 if(!T.replay){if(o.set)S.flags[o.set]=1;if(o.path)S.path=o.path;save()}
 if(o.lines)T.lines.splice(T.i+1,0,...o.lines);blip(660,.1,'sine',.04);next()}
function next(){if(!T.tape)return;if(T.pixel)return resolvePixel();const E=T.E;if(T.tipN>0&&--T.tipN<=0)E.tip.classList.remove('on');
 if(E.root.classList.contains('intro')){introEnd();return}
 if(T.typing){finishType();return}
 if(T.choice)return;
 if(T.ending){close();return}
 for(;;){T.i++;const ln=T.lines[T.i];if(!ln){end();return}const o=ln[2]||{};if(o.if){let ok=false;try{ok=!!o.if()}catch(e){}if(!ok)continue}show(ln);return}}
function skip(){if(!T.tape)return;if(T.pixel)return resolvePixel();const E=T.E;if(T.ending){close();return}if(T.choice)return;
 E.root.classList.remove('intro');
 for(;;){T.i++;const ln=T.lines[T.i];if(!ln){end();return}const o=ln[2]||{};if(o.if){let ok=false;try{ok=!!o.if()}catch(e){}if(!ok)continue}if(o.set&&!T.replay)S.flags[o.set]=1;if(o.choice){show(ln);finishType();return}}}
function end(){const tape=T.tape,E=T.E;
 if(!T.replay){if(!S.seen.includes(tape.id))S.seen.push(tape.id);S.lastN=nights();try{tape.end&&tape.end()}catch(e){}save()}
 T.ending=true;T.typing=false;E.box.classList.remove('on');E.choices.className='a5choices';
 if(T.pixel)return;
 if(tape.credits){setBg('credits');setFx('credits')}
 let fin='';if(tape.id===7){const e=isGood()?'den':'trang';fin='<p class="a5unlock '+e+'">'+(e==='den'?'KẾT ĐEN · ÂM BẢN':'KẾT TRẮNG · BẢN DƯƠNG')+'</p><p class="a5unlock">Sổ lệnh vẫn mở. Dị thể vẫn còn. Bạn có thể chơi tiếp'+(e==='den'?'.':' và thử lại hợp đồng BĂNG CUỐI.')+'</p>'}
 E.endcard.innerHTML='<b>■ STOP</b><span>'+ESC(tape.code)+' · HẾT</span>'+fin+(tape.unlock&&!T.replay?'<p class="a5unlock">MỞ KHÓA · '+ESC(tape.unlock)+'</p>':'')+'<em>Chạm hoặc bấm phím để tiếp tục</em>';
 E.endcard.className='a5endcard on'+(tape.credits?' cr':'');E.root.classList.add('fin');blip(180,.2,'square',.03)}
function close(){const E=T.E;T.pixel=null;E.root.classList.remove('px60');cancelAnimationFrame(T.raf);clearLater();E.root.classList.add('hidden');E.tip.classList.remove('on');E.root.classList.remove('fin','intro','a5glitch','a5static');T.fx=null;T.photos=null;T.wave=null;E.fx.innerHTML='';
 const d=T.done;T.tape=null;T.done=null;T.ending=false;T.choice=null;try{mode=T.prev&&T.prev!=='tape'?T.prev:'menu';clearKeys()}catch(e){}
 try{globalThis.Q4Music&&Q4Music.force(null)}catch(e){}
 if(d)try{d()}catch(e){console.error(e)}}
document.addEventListener('keydown',e=>{if(!T.tape)return;const k=e.key;
 if(k===' '||k==='Enter'){e.preventDefault();e.stopPropagation();if(!e.repeat)next()}
 else if(k==='Escape'){e.preventDefault();e.stopPropagation();skip()}
 else if(T.choice&&(k==='1'||k==='2'||k==='3')){e.preventDefault();choose(+k-1)}},true);

// ---------- Khi nào phát băng ----------
function due(){const n=nights();for(const t of TAPES){if(t.id===0||S.seen.includes(t.id))continue;let ok=false;try{ok=!!t.need(n)}catch(e){}return ok?t.id:-1}return -1}
const _sel=selectHero;
selectHero=function(){const a=arguments,self=this;if(T.tape)return;
 // Hero selection always opens directly. Only the archive can play the prologue.
 return _sel.apply(self,a)};
const _hq=ldHQ;
ldHQ=function(){if(T.tape)return;_hq.apply(this,arguments);decorateHQ()};
const _board=ldBoard;
ldBoard=function(reroll=true,filter=null){if(T.tape)return;_board.call(this,reroll,filter);decorateBoard()};

// ---------- Hợp đồng cốt truyện: đêm đầu tiên + băng cuối ----------
function tutorial(){return {id:'A5-TUT-'+Date.now(),rank:'F',ri:0,evt:'rival',zone:0,cat:'Khảo sát',npc:'bay',desc:'Chú Bảy nghe tiếng lạ ở đầu hẻm. Đi một vòng cho quen tay chân: hạ vài dị thể, quét 1 tiêu bản, nhặt 2 tinh thể rồi về.',c:2,s:1,k:3,boss:false,title:'Đêm đầu tiên ở Hẻm 444',theme:null,rare:false,condition:'Mưa bụi',recommend:0,xp:90,coins:85,optS:2,optK:4,bonus:20,a5:'tut'}}
function finale(){return {id:'A5-FIN-'+Date.now(),rank:'S',ri:6,zone:1,cat:'Săn boss',npc:'minh',desc:'Hạ Người Giữ Tên lần cuối dưới cống B3 và mang cuộn băng về. Người quyết định nộp hay giữ… là bạn.',c:4,s:2,k:8,boss:true,title:'BĂNG CUỐI · 04:44',theme:null,rare:false,condition:'Sóng nhiễu',recommend:0,xp:300,coins:250,optS:3,optK:9,bonus:60,a5:'fin'}}
const _roll=ldRoll;
ldRoll=function(filter=null){const offers=_roll.call(this,filter)||ldOffers;let sp=null;
 if((LD.completed||0)===0&&!flag('tut'))sp=tutorial();else if(flag('cuoi')&&!S.endings.includes('den'))sp=finale();
 if(sp&&offers&&offers.length){offers[0]=sp;ldOffers=offers}return offers};
function decorateBoard(){try{const d=$('dialog');if(!d)return;
 (ldOffers||[]).forEach((c,i)=>{const b=$('ldOffer'+i);if(!b||(c.a5!=='tut'&&c.a5!=='fin'))return;b.classList.add(c.a5==='fin'?'a5fin':'a5tut');b.insertAdjacentHTML('afterbegin','<span class="a5ribbon">'+(c.a5==='fin'?'◉ BĂNG CUỐI':'NÊN CHỌN ĐẦU TIÊN')+'</span>')});
 const tag=d.querySelector('.dialogtag');if(tag&&flag('ban'))tag.innerHTML='<span class="a5g" data-b="BAN GIẢI TỎA · QUẬN 444"><span>BAN ĐIỀU PHỐI · QUẬN 444</span></span>';
 if(flag('vang'))d.querySelectorAll('.ldRewards span:first-child').forEach(s=>{s.innerHTML=s.innerHTML.replace(/ XU\b/,' <span class="a5g" data-b="VÀNG MÃ"><span>XU</span></span>')});
}catch(e){}}
function banMsg(c){if(!c||c.dem)return '';
 if(S.endings.includes('den'))return 'Lệnh này không qua Ban nữa. Người trong quận tự nhờ nhau.';
 if(S.endings.includes('trang'))return 'Quận 444 đã được giải tỏa. Lệnh này… không có người gửi.';
 if(c.a5==='tut')return 'Chào mừng đội thám hiểm mới. Ban Điều Phối trả xu cho mỗi hợp đồng hoàn thành.';
 if(c.a5==='fin')return S.path==='nho'?'Mang cuộn băng về. Chúng tôi chờ. Chúng tôi luôn chờ.':'Mang cuộn băng về. Bạn đã hứa.';
 const lv=S.seen.length<=1?0:S.seen.length<=3?1:S.seen.length<=5?2:3;let h=0;for(const ch of String(c.id||c.title))h=(h*31+ch.charCodeAt(0))>>>0;return BAN_MSG[lv][h%BAN_MSG[lv].length]}
const _brief=ldBrief;
ldBrief=function(c){_brief.apply(this,arguments);try{const d=$('dialog'),h=d&&(d.querySelector('.briefHero')||d.querySelector('h2'));const m=banMsg(c),extra=d?.querySelector('.file60');if(h&&m)(extra||h).insertAdjacentHTML(extra?'beforeend':'afterend','<div class="a5msg"><b>◉ LỜI NHẮN TỪ '+(flag('ban')?'BAN GIẢI TỎA':'BAN ĐIỀU PHỐI')+' · 04:44</b><span>“'+ESC(m)+'”</span></div>')}catch(e){}};

// ---------- Kết quả hợp đồng: dân số, boss, băng mới ----------
const _done=ldComplete;
ldComplete=function(win){const n0=LD.completed||0,c=ldContract,f=typeof found==='number'?found:0,sec=typeof ldSecret==='number'?ldSecret:0,bossDead=!!(typeof boss!=='undefined'&&boss&&boss.dead),finalGood=c?.a5==='fin'&&isGood();
 _done.apply(this,arguments);
 if((LD.completed||0)<=n0)return;
 const lostNow=Math.max(0,f+sec);S.lost+=lostNow;if(bossDead)S.boss++;
 if(c&&c.a5==='tut')S.flags.tut=1;
 // 7.8.4: no HQ button. After tape 4, a won contract calls names back by itself:
 // 1 per specimen scanned this contract + RETURN_BOSS per boss (PROPOSAL, chờ Duy duyệt).
 const backNow=flag('ten')?Math.min(Math.max(0,S.lost-S.returned),(Array.isArray(archive)?archive.length:0)+(bossDead?RETURN_BOSS:0)):0;
 if(backNow>0){S.returned+=backNow;for(let i=0;i<Math.min(backNow,3);i++){const m=pick(MEMS);S.mem.push(m[0]+' nhớ lại: '+m[1]+'.')}S.mem=S.mem.slice(-12)}
 if(c&&c.a5==='fin'){S.flags.finale=1;if(finalGood||isGood())S.flags.finalgood=1;S.seen=S.seen.filter(x=>x!==7)}
 save();
 try{const dlg=$('dialog'),h=dlg&&dlg.querySelector('h2');if(!h)return;let html='';
  if(flag('dem'))html+='<div class="a5popline">BẢN ĐIỂM DANH · còn <b>'+fmt(pop())+'</b> tên'+(lostNow?' <i>(−'+lostNow+' đêm nay)</i>':'')+(backNow?' <i>(+'+backNow+' tên được nhớ lại)</i>':'')+'</div>';
  if(html)h.insertAdjacentHTML('afterend',html)}catch(e){}};

// ---------- Trụ sở: băng ghi hình (7.8.4: bỏ nút Trả ký ức; giveUI/give giữ cho Q4S API và test) ----------
function popHTML(){return '<div class="a5pop"><small>BẢN ĐIỂM DANH 04:44</small><b>'+fmt(pop())+'</b><span>/ 4.444 TÊN</span></div>'}
function decorateHQ(){try{const d=$('dialog'),opts=d&&d.querySelector('.ldHQOptions');if(!opts)return;
 if(flag('dem')){const h=d.querySelector('h2');if(h)h.insertAdjacentHTML('afterend',popHTML())}
 if(S.seen.length||nights()>0)opts.insertAdjacentHTML('beforeend','<button id="a5tapes" class="a5hqTape"><b>Băng ghi hình</b><span>'+S.seen.filter(id=>id>0).length+'/7 cuộn · xem lại</span></button>');
 const a=$('a5tapes');if(a)a.onclick=tapesUI;
}catch(e){}}
function tapesUI(){ldModal('BĂNG GHI HÌNH','TRỤ SỞ · KHO BĂNG','<div class="a5list">'+TAPES.map(t=>{const ok=t.id===0||S.seen.includes(t.id)||(t.id===7&&S.endings.length);return '<button type="button" class="a5tapeBtn'+(ok?'':' locked')+'" id="a5t'+t.id+'"'+(ok?'':' disabled')+'><b>'+t.code+'</b><span>'+(ok?ESC(t.name):'? ? ?')+'</span><small>'+(ok?ESC(t.cam):'Chưa nhận được')+'</small></button>'}).join('')+'</div>'+(S.endings.length?'<p class="a5ends">Kết đã xem: '+S.endings.map(e=>e==='den'?'KẾT ĐEN · ÂM BẢN':'KẾT TRẮNG · BẢN DƯƠNG').join(' · ')+'</p>':''),[['VỀ TRỤ SỞ',ldHQ]],'hq');
 TAPES.forEach(t=>{const b=$('a5t'+t.id);if(b&&!b.disabled)b.onclick=()=>play(t.id,tapesUI,{replay:true})})}
function giveUI(){const can=LD.crystals||0,room=Math.max(0,S.lost-S.returned);
 ldModal('TRẢ KÝ ỨC','BẢN ĐIỂM DANH · 04:44',popHTML()+'<p class="a5lead">Mỗi tinh thể trong kho vẫn còn vang một ký ức. Đập vỡ nó trước bản điểm danh, một cái tên quay về với quận. Tinh thể đã trả thì không dùng để nâng cấp được nữa.</p>'+
  '<div class="a5giveRow"><button type="button" id="a5g1"'+(can<1||room<1?' disabled':'')+'>TRẢ 1 KÝ ỨC<small>✦ 1</small></button><button type="button" id="a5g5"'+(can<5||room<5?' disabled':'')+'>TRẢ 5 KÝ ỨC<small>✦ 5</small></button></div>'+
  '<div class="a5giveStat">Trong kho: ✦ '+can+' tinh thể · Đã trả '+S.returned+' ký ức'+(room<1?' · Quận đã đủ tên':'')+(flag('cuoi')&&!S.endings.includes('den')?' · Kết đen cần giữ băng và trả đủ '+goodNeed():'')+'</div>'+
  (S.mem.length?'<ul class="a5memList">'+S.mem.slice().reverse().map(m=>'<li>✦ '+ESC(m)+'</li>').join('')+'</ul>':''),[['VỀ TRỤ SỞ',ldHQ]],'hq');
 const b1=$('a5g1'),b5=$('a5g5');if(b1)b1.onclick=()=>give(1);if(b5)b5.onclick=()=>give(5)}
function give(k){k=Math.min(k,LD.crystals||0,Math.max(0,S.lost-S.returned));if(k>0){LD.crystals-=k;ldSave();S.returned+=k;for(let i=0;i<k;i++){const m=pick(MEMS);S.mem.push(m[0]+' nhớ lại: '+m[1]+'.')}S.mem=S.mem.slice(-12);save();blip(520,.25,'sine',.05);later(()=>blip(780,.3,'sine',.04),140)}giveUI()}

// ---------- Menu ----------
function decorateMenu(){try{
 const p=$('menuProfile');if(p&&flag('dem')&&!/TÊN$/.test(p.textContent))p.textContent+=' · '+fmt(pop())+' TÊN';
 const tag=document.querySelector('.ldMenuHero p');if(tag)tag.textContent=S.endings.includes('den')?'Một quận không có trên bản đồ. Nhưng có trong trí nhớ.':S.endings.includes('trang')?'Một quận đã bị xóa khỏi bản đồ Sài Gòn.':'Một quận không có trên bản đồ Sài Gòn.';
}catch(e){}}
const _menu=ldBuildMenu;ldBuildMenu=function(){_menu.apply(this,arguments);decorateMenu()};
decorateMenu();

// ---------- Trong lúc chơi: ký ức thì thầm, điểm danh, tên trên nền ----------
const G={lastC:null,radioIn:0,found:0,wall:[],memEl:null,memT:0};
function memToast(){if(!G.memEl){G.memEl=document.createElement('div');G.memEl.id='a5mem';G.memEl.setAttribute('role','status');($('viewport')||document.body).appendChild(G.memEl)}
 let html;if(flag('ten')){const m=pick(MEMS);html='<i>…'+ESC(m[1])+'…</i><small>— ký ức của '+ESC(m[0].charAt(0).toLowerCase()+m[0].slice(1))+'</small>'}else html='<i>…'+ESC(pick(FRAG))+'…</i>';
 G.memEl.innerHTML=html;G.memEl.classList.remove('on');void G.memEl.offsetWidth;G.memEl.classList.add('on');clearTimeout(G.memT);G.memT=setTimeout(()=>G.memEl&&G.memEl.classList.remove('on'),3600)}
if(typeof Q4!=='undefined'&&Q4.onEnter)Q4.onEnter.push(()=>{
 G.pendingMemory=false;G.memEl?.classList.remove('on');
 if(ldContract?.dem){G.radioIn=0;G.wall=[];return}
 if(ldContract!==G.lastC){G.lastC=ldContract;G.radioIn=flag('dem')?4.5:0;G.found=0}
 G.wall=[];if(flag('ten')){const R=Q4.R;for(let k=0;k<3;k++)for(let j=0;j<30;j++){const x=R.x0+50+Math.random()*Math.max(10,R.x1-R.x0-100),y=R.y0+50+Math.random()*Math.max(10,R.y1-R.y0-100);let ok=true;try{ok=clearAt(x,y,26)}catch(e){}if(ok){G.wall.push({x,y,n:pick(NAMES),r:(Math.random()-.5)*.4,x2:Math.random()<.5});break}}}
});
const _upd=update;
update=function(dt){_upd.apply(this,arguments);if(mode!=='play'||ldContract?.dem)return;
 if(!globalThis.Q61&&G.radioIn>0&&(G.radioIn-=dt)<=0){try{ldSpeak('TẦN SỐ 444','Điểm danh 04:44 · Quận 444 còn '+fmt(pop())+' tên.',-1,true)}catch(e){}}
 if(typeof found==='number'){
  if(found>G.found&&flag('anh')&&Math.random()<.6)G.pendingMemory=true;
  G.found=found;
  if(G.pendingMemory&&globalThis.Q61?.canTalk()&&!globalThis.Q61?.showing&&globalThis.Q61.state?.phase==='done'){
   G.pendingMemory=false;memToast()
  }
 }};
const _hit=hitEnemy;
hitEnemy=function(e){const was=!!(e&&e.dead);_hit.apply(this,arguments);try{if(e&&!was&&e.dead&&flag('anh')&&Math.random()<.08&&globalThis.Q4J)Q4J.num(e.x,e.y,58,pick(OBJ),'#c9c1b0')}catch(_){}};
const _dg=drawGround;
drawGround=function(t){_dg.apply(this,arguments);if(!G.wall.length||(mode!=='play'&&mode!=='perk'&&mode!=='dying'))return;
 ctx.save();ctx.font='700 15px QUI, "Barlow Condensed", sans-serif';ctx.textAlign='center';
 for(const w of G.wall){const q=pr(w.x,w.y,0);if(q[0]<-160||q[0]>VW+160||q[1]<-40||q[1]>VH+40)continue;ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(w.r);ctx.scale(1,.62);ctx.globalAlpha=.34;ctx.fillStyle='#efe6d2';ctx.fillText(w.n,0,0);if(w.x2){const m=ctx.measureText(w.n).width;ctx.globalAlpha=.5;ctx.fillStyle='#c2343c';ctx.fillRect(-m/2-4,-6,m+8,2.4)}ctx.restore()}
 ctx.restore()};

// Only deliberate field choices advance the story. B3 still requires a win.
function resolveField(id,index){
 if(!Number.isInteger(id)||![0,1].includes(index)||S.seen.includes(id)||
    (id===0?S.seen.length>0:id!==due()))return false;
 const tape=TAPES.find(t=>t.id===id);if(!tape)return false;
 if(id===3)S.flags[index?'giau':'hoi']=1;
 if(id===6)S.path=index?'nho':'giao';
 S.seen.push(id);S.lastN=nights();tape.end?.();save();return true;
}
function remember(id,variant,index){
 S.trail.push([id,variant,index]);S.trail=S.trail.slice(-16);save()
}
globalThis.Q4S={resolveField,remember,get state(){return S},TAPES,flag,pop,due,play,nights,goodNeed,isGood,
 open:tapesUI,give:giveUI,returnMem:give,
 ui:{next,skip,choose,close,choice:()=>T.choice,playing:()=>T.tape&&T.tape.id},
 reset(){S=S0();S.base=LD.completed||0;save()}};
})();
