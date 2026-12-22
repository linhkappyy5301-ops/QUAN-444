// 10.17 · Bản in chiêu. One set of dies for the live actor and the fitting room.
// A die has three inks: its cut, the deep underprint and its paper highlights.
(()=>{
'use strict';
const G=globalThis,PI=Math.PI,TAU=2*PI,clamp=x=>Math.min(1,Math.max(0,x));
const BASE=['claw','film','prism','knife','moth','snake'];
const dies={
 'lan-go-cua':['Ba hồi phá cửa','ff982c','af351a','fff2a2',1],
 'rap-deo-vai':['Chiếu ngược','ffce82','983224','fff2ce',1],
 'dieu-ca-nguoc-gio':['Mắc cạn trên trời','85e3ff','194c75','fbfff1',1],
 claw:['Vuốt rỉ','ec8050','762a24','ffe0ac'],
 film:['Chớp phim','edb44b','8f4327','fff3be'],
 prism:['Tinh tiễn','8dc5dc','355785','f5ffff'],
 knife:['Lông én','e7bd62','734329','fff5bf'],
 moth:['Bướm đèn','c297db','5e387f','ffe69a'],
 snake:['Rắn đêm','78bfb2','1d484a','d4fff4'],
 'hip-hop':['Rãnh đĩa','efaf4d','973656','fff1bc'],
 'hac-hoa':['Trảm bóng','d35c55','6f2036','ffe2b6'],
 'qua-tai':['Nổ van','ff803b','9d2918','fff29e'],
 'dung-may':['Khớp nét','8adedc','32627d','f2ffff'],
 'dung-hao':['Xửng ngọc','81d79d','366152','fff6cb'],
 'dung-long':['Long ấn','ed6a44','8f2a1d','ffe087'],
 'linh-bang':['Chùm băng','9ee7ff','4783af','eeffff'],
 'linh-hoa':['Phượng lửa','ff743d','a32b25','fff4a7'],
 'linh-loi':['Cung sét','69dbf8','6551ae','edfaff'],
 'anh-hung':['Thiết giáp hộ thân','f6c75c','7a4421','e6ffae',1],
 'bao-luc-va-nghe-thuat':['Hàm lò vỡ','ff623b','962926','affff0',1],
 'linh-hoang':['Vương miện mưa tên','ffd36d','8b4627','fff7ca',1],
 'thien-dieu-xuan-ve':['Song én báo xuân','e7c279','287c79','fff8da',1],
 'en-sieu-thanh':['Xé tầng âm','54d7fe','3155a8','eaffff',1],
 'tiet-thanh-minh':['Đèn dẫn hồn','ff85ce','962253','fff3dc',1],
 'bach-kim':['Bạc thay da','a4d4e9','4d658a','fffbd8',1],
 'ben-cang':['Cá nuốt triều','6bc4de','235382','fff4ce',1],
 'xuan-ve':['Trảo đào nở','fa8fad','95314e','fff0d2',1],
 'trang-non':['Liềm vọng nguyệt','c3a3ee','604481','ffe8ad',1],
 'thien-menh-anh-hung':['Lục thủ thắp trời','f4ca67','93511e','c5ffcd',1],
 'khong-ngay-tro-ve':['Móc vực sâu','b9e46c','8f3828','f8ffbe',1]
};
for(const d of Object.values(dies))d.pal=d.slice(1,4).map(k=>'#'+k);
const which=(id,i)=>Object.hasOwn(dies,id)?id:BASE[i]||BASE[0];
// Six cuts for each outfit. Names reflect the weapon or material that moves.
// The sixth name is the existing finishing die, kept for the wardrobe.
const kinds=Object.freeze(['attack','skill','dash','support','evolve','ult']);
const moves={
 'lan-go-cua':['Gõ mặt trống','Hứng pháo','Đổi phách','Dẹp lối','Khai lân'],
 'rap-deo-vai':['Ghi hình','Giữ khuôn','Lùi thước','Chiếu bóng','Lên màn'],
 'dieu-ca-nguoc-gio':['Diều non','Cắm neo','Đón gió','Vây cá','Nở vây'],
 'hip-hop':['Gõ nhịp','Xước đĩa','Lùi phách','Chuyền mic','Bật loa'],
 'hac-hoa':['Cào bóng','Hắc kích','Trượt đêm','Vây tối','Lột mặt'],
 'qua-tai':['Gõ pít-tông','Ép hơi','Xả van','Tiếp lửa','Bật cầu chì'],
 'anh-hung':['Quyền thép','Lao khiên','Trượt giáp','Chắn đồng','Khép giáp'],
 'ben-cang':['Vây chém','Sóng vỗ','Rẽ nước','Lưới vây','Lật sóng'],
 'thien-menh-anh-hung':['Chưởng ấn','Xuyên mây','Đạp gió','Tay hộ mệnh','Khai lục thủ'],
 'khong-ngay-tro-ve':['Nanh vực','Thả neo','Chìm sâu','Kéo xích','Xé đáy'],
 'bao-luc-va-nghe-thuat':['Nanh lò','Rạch thép','Dạt tàn','Táp lửa','Chảy giáp'],
 'xuan-ve':['Tước cành','Xuân kích','Rơi cánh','Gió hội','Thay lộc'],
 'dung-may':['Khóa sáng','In dị ảnh','Cuốn phim','Bắt nét','Mở khẩu'],
 'dung-hao':['Bật nắp','Gọi hơi','Lướt khói','Hấp nóng','Bốc hơi'],
 'dung-long':['Chớp vảy','Gọi long ảnh','Lách râu','Rọi châu','Mở mắt rồng'],
 'linh-bang':['Mũi sương','Kết băng','Vỡ băng','Khiên tuyết','Nở tinh thể'],
 'linh-hoa':['Tên lửa','Lông phượng','Lướt than','Cánh lửa','Trỗi dậy'],
 'linh-hoang':['Kim tiễn','Thềm ngọc','Đổi ngôi','Phủ trướng','Đăng quang'],
 'linh-loi':['Tia giật','Lồng điện','Tách sét','Lưới lôi','Tích điện'],
 'trang-non':['Ngân tiễn','Bóng nguyệt','Khuyết bóng','Màn trăng','Trăng lên'],
 'thien-dieu-xuan-ve':['Dao én','Nấp hoa','Nghiêng cánh','Mưa dao','Én về tổ'],
 'en-sieu-thanh':['Phi âm','Mất tiếng','Phá gió','Phi đội','Lên tầng mây'],
 'tiet-thanh-minh':['Thả thiêu thân','Châm đèn','Qua màn tro','Hương dẫn lối','Khai đăng'],
 'bach-kim':['Nanh bạc','Ẩn vảy','Rẽ bóng','Khóa nanh','Lột bạc']
};
const name=(id,i,kind='ult')=>moves[id]?.[kinds.indexOf(kind)]||dies[which(id,i)][0];
const duration=(id,kind='ult')=>G.Q27Skins?.duration(id,kind)||({attack:.24,skill:dies[id]?.[4]?.67:.56,dash:.27,support:.66,evolve:1.03})[kind]||({'dung-may':1.02,'dung-hao':1.40,'dung-long':.94}[id]||(dies[id]?.[4]||id?.startsWith('linh-')?1.06:.72));
function worn(i){
 const s=G.Q444Skins;
 return (i===0?s?.current:i===1?s?.currentDung:i===2?s?.currentLinh:i===5?s?.currentDacol:s?.currentGuest?.(i))||'original'
}
const palette=i=>dies[which(worn(i),i)].pal;
const paths=new Map(),ink='#1d1214';
function path(d){let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}return p}
// Diagonal tooth on the metal, two densities and a chipped highlight.
// The same tiny tile follows the engraving, not the camera or wall clock.
let tooth;
function scratch(c){
 if(tooth)return tooth;
 const tile=document.createElement('canvas');tile.width=tile.height=16;
 const p=tile.getContext('2d');
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  const k=(x+y)&15;
  if(k!==0&&k!==3&&k!==7&&k!==11&&k!==12)continue;
  p.fillStyle=k===12?'#ffe7b475':k===7?'#2e0b116e':'#30131146';
  if((x*17+y*7)%7!==0)p.fillRect(x,y,1,1)
 }
 return tooth=c.createPattern(tile,'repeat')
}
const reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
function draw(c,o){
 if(o.kind&&!kinds.includes(o.kind))return false;
 if(G.Q27Skins?.has(o.id))return G.Q27Skins.paintFX(c,o);
 if(o.id && moves[o.id]){
   const painter=o.i===1?G.Q18Photo:o.i===2?G.Q18Crystal:o.i>=3?G.Q18Spirit:({'hip-hop':G.Q18Iron,'hac-hoa':G.Q18Iron,'qua-tai':G.Q18Iron,
    'anh-hung':G.Q18Tide,'ben-cang':G.Q18Tide,'xuan-ve':G.Q18Tide,
    'bao-luc-va-nghe-thuat':G.Q18Myth,'thien-menh-anh-hung':G.Q18Myth,'khong-ngay-tro-ve':G.Q18Myth})[o.id];
   if(painter){
    c.save();try{
      const arg={...o,still:!!(o.still||reduce?.matches)};
      if(o.layer==='front'||o.layer==='back')painter.draw(c,arg);
      else for(const layer of ['back','front'])painter.draw(c,{...arg,layer});
      return true
    }finally{c.restore()}
   }
 }
 const id=which(o.id,o.i),die=dies[id],[a,b,h]=die.pal;
 const epic=!!die[4],small=o.kind==='attack',still=o.still||reduce?.matches;
 const t=still?.39:clamp(o.progress??.39);
 if(t===0||t===1)return false;
 // Hold the strike between two cuts so the emblem survives a skipped frame.
 const open=clamp((t-.06)/.27),cut=1-(1-open)**3,after=clamp((t-.46)/.54);
 const impact=clamp((t-.19)*5.8)*(1-after),scale=(o.height||75)/100;
 const layer=o.layer||'both',power=(small?.49:epic?1:.76)*(o.kind==='skill'?.91:1);
 function pen(d,f=a,edge=ink,w=2.2){
  const p=path(d);
  if(f){c.fillStyle=f;c.fill(p);if(f!==h&&d.length>34){c.fillStyle=scratch(c);c.fill(p)}}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}
 }
 const etch=(d,col=h,w=1.35)=>pen(d,null,col,w);
 function at(x,y,r,s,fn,sy=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy);fn();c.restore()}
 function repeat(n,fn){for(let j=0;j<n;j++)fn(j)}
 const flare=()=>pen('M0 -11L2 -2L9 0L2 2L0 12L-2 2L-10 0L-2 -2Z',h,a,1);
 const shard=()=>{
  pen('M-7 3L0 -35L8 3L0 10Z',a);
  pen('M0 -31L6 3L0 7L2 1Z',b,null);
  etch('M-5 2L0 -29L-1 0Z',h,1.6);
 };
 function circle(r,col,w,start=0,end=TAU){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,r,start,end);c.stroke()
 }
 const petals=()=>{repeat(5,j=>at(0,0,j*TAU/5,1,()=>pen('M0 0Q-13 -10 -4 -16L0 -14L4 -16Q12 -7 0 0Z',a,ink,1.5)));circle(3,h,4)};
 const fan=(n,spread,r,s,fn)=>repeat(n,j=>at(0,0,spread*(j/(n-1)-.5),1,()=>at(0,-r,0,s,fn)));
 function wing(){
  pen('M-9 7Q-18 -14 -48 -28L-25 -23L-35 -41Q-3 -31 5 -5L16 -12L10 -3L26 9L9 6L-3 17L-36 27L-17 11L-46 16Z',a);
  pen('M-5 8L-27 -33Q-8 -20 0 -6L16 4L5 2L-17 14Z',b,null);
  etch('M-3 5Q-10 -14 -26 -27M-10 6L-34 -17M-9 10L-23 19M-13 -20L-14 -26M-16 -22L-18 -29M-22 10L-32 13');
 }
 function butterfly(){
  pen('M0 0C-32 -40 -30 -4 -13 1Q-18 20 0 5Q19 20 14 1C28 -9 30 -41 0 0Z',a);
  etch('M-16 -11L0 4L17 -12M-6 8L0 3L6 8M-6 -10L0 0L7 -10');
 }
 function serpent(){
  const curve='M-45 28C-4 58 29 23 -7 11C-53 -5 -10 -43 18 -21';
  etch(curve,ink,19);etch(curve,a,15);etch(curve,b,8);etch(curve,h,2);
  pen('M3 -24L-8 -43L15 -32L32 -30L45 -13L25 -12L21 -5L10 -9Z',a);
  pen('M4 -28L25 -24L37 -16L22 -20L15 -15Z',b,null);
  etch('M17 -24L24 -21M26 -12L29 -5L32 -12M40 -13L49 -7L54 -9M49 -7L53 -2',h,2);
  repeat(5,j=>at(-21+j*8,33-j*j*.86,-.3-j*.12,.25,shard))
 }
 function stamp(){
  switch(id){
   case 'anh-hung':
    for(const s of [-1,1])at(s*(1-impact)*9,0,s*(1-cut)*.42,s,()=>{
     pen('M0 -23L46 -47L38 -26L46 -30L26 2L32 0L0 39Z',a);
     pen('M0 -16L36 -36L20 -13L28 -16L0 22Z',b,null);
     etch('M2 -19L38 -38M4 26L27 0M13 -6L22 -11M11 -1L18 -4');
    },1);
    at(0,4+15*(1-cut),0,1.25,shard);at(0,-12,0,impact,flare);break;
   case 'bao-luc-va-nghe-thuat':
    for(const s of [-1,1])at(0,s*(9+18*(1-impact)),0,1,()=>{
     pen('M-47 -1L-31 -15L-36 -28L-10 -20L-12 -31L31 -21L46 -7L20 -5L-12 1Z',b);
     etch('M-36 -5L-18 -12L-27 -20L1 -12L-4 -22L38 -10',a,5);
     repeat(7,j=>at(j*10-25,-1-j*.8,0,j%2?.78:1.12,()=>pen('M-5 0L4 -2L2 15Z',h,ink,1.6)))
    },-s);break;
   case 'linh-hoang':
    fan(7,.45+1.35*cut,9+5*cut,.89,shard);
    pen('M-39 -19L-15 -6L0 -28L15 -6L39 -19L25 15L0 24L-26 15Z',a);
    pen('M-30 -9L-13 1L0 -17L15 2L30 -9L21 10L0 17L-21 10Z',b,null);
    etch('M-26 15L0 21L26 15M-16 4L-9 7M9 7L16 4',h,2);flare();break;
   case 'thien-dieu-xuan-ve':
    at(6+12*after,-12-17*after,-.17-after*.18,1,wing);at(30*cut,16+15*after,.3,.62,wing);at(-25,22,-t,.64,petals);break;
   case 'en-sieu-thanh':
    for(const s of [-1,1])at(0,0,s*.28*(1-cut),1,()=>{
     pen('M-46 -4L-13 -14L-37 -41L43 0L18 4Z',a);
     pen('M-19 -26L19 -6L-5 -9Z',b,null);
     etch('M-14 -17L33 0M-43 -4L-12 -8L24 -1M-46 -28L-35 -20',h,2)
    },s);
    at(39,0,0,.84,flare);
    if(impact>.18)at(8-27*after,0,0,.39,()=>circle(39+after*12,h,2,-1.4,1.4),.83);
    break;
   case 'tiet-thanh-minh':
    pen('M-9 -25Q0 -56 9 -25L20 -18L15 15L0 24L-15 15L-20 -18Z',b);
    pen('M-15 -14L-1 -19L14 -14L11 11L0 17L-11 11Z',a);
    etch('M-7 -14V10M6 -14V10M0 20V39M-4 22L-6 32M4 22L5 34',h,2);
    flare();
    repeat(4,j=>at((j%2?1:-1)*(27+after*12),j*16-30-after*28,j*.75,.55+.17*(j%2),butterfly));break;
   case 'bach-kim':case 'snake':
    at(2,-8*after,.49*(1-cut)-.33*after,1,serpent,.5+.5*cut);
    if(epic)at(-3,-16,-.41,.65*impact,flare);break;
   case 'ben-cang':
    pen('M-32 5L-47 -27L-22 -10L-13 -32L-4 -22L14 -43L15 -24Q49 -24 47 4L22 0L38 12Q12 35 -22 11L-44 28Z',a);
    pen('M-33 -12Q-3 9 12 -11Q-4 2 3 14L-21 4L-35 14L-23 3Z',b,null);
    etch('M31 -8L36 -11M14 -17Q3 -5 12 11M7 -15Q-4 -5 3 7M-5 -11L-19 -6M-7 -6L-15 -3',h,2);
    etch('M17 -7L20 -10M22 -10L26 -13M21 -4L25 -7M23 7L32 11M-29 5L-38 14M-35 -13L-26 -3',b,2);
    at(-10*after,0,0,1,()=>etch('M43 9C24 51 -32 19 -11 38C-57 20 8 56 43 9',h,2.5),cut);break;
   case 'xuan-ve':
    etch('M-42 28L-16 16L-5 -3L24 -16L29 -34M0 -5L-10 -25L-28 -29M-25 20L-20 -13',ink,5);
    [[-20,-7,.72],[22,-16,1.22],[-7,-26,.73],[0,12,.85],[30,13,.42]].forEach(([x,y,r],j)=>at(x,y,j+after*.9,r*clamp(1.5*open-j*.12),petals));break;
   case 'trang-non':
    pen('M14 -45A45 45 0 1 0 37 25Q-33 32 14 -45Z',a);
    pen('M-3 -37Q-57 10 10 39Q-34 15 -3 -37',b,null);
    etch('M-9 -26Q-30 9 4 31',h,2.5);
    at(10,1,t*.5,1.4,shard);at(31,-16,0,.8,flare);
    at(12,2,-1.5+cut*1.26+after,.8,()=>etch('M-11 -24Q-28 11 -2 25',h,2));break;
   case 'thien-menh-anh-hung':
    for(const s of [-1,1])repeat(3,j=>at(0,7,s*(.46+j*(.21+cut*.48)),.91,()=>{
     pen('M-5 3L-8 -26L-14 -35L-13 -42L-7 -37L-7 -49L-4 -51L-3 -39L-2 -54L2 -54L2 -39L4 -50L7 -47L9 -34L5 -27L6 3Z',a);
     etch('M-5 -23H5M-5 -19H5M0 -16V-2',b,2);etch('M-5 -32L2 -36M-4 -44V-49',h);
    }));
    circle(13,ink,9);circle(13,h,3);at(0,0,t,1.3,flare);
    if(impact>.4)repeat(6,j=>at(0,0,j*PI/3,1,()=>at(0,-61,.2,.25*impact,flare)));break;
   case 'khong-ngay-tro-ve':
    pen('M-44 36Q-9 26 -24 -5L-37 -4L-25 -20L-41 -30L-15 -32L-21 -45L2 -36Q46 -43 41 -2L50 6L26 36L19 1L27 7Q32 -9 14 -17Q-1 -21 -3 1Q-6 35 -44 36Z',b);
    etch('M-27 29Q-6 17 -14 -10Q-21 -36 12 -28Q42 -22 34 8L29 21',a,5);
    etch('M-19 -12L-6 -8M-20 -20L-5 -16M-9 -32L-2 -22M12 -32L9 -23M29 -23L22 -17M39 -7L30 -4',h,2);
    at(29,18,-.8,.68*impact,flare);break;
   case 'hip-hop':
    circle(28,b,11);circle(27,a,2);circle(24,h,1.2);circle(11,a,11);circle(8,b,2);
    etch('M-43 0H-17L-11 -5L-5 5L-1 -17L5 11L12 -4L20 0H40',h,2.5);break;
   case 'hac-hoa':case 'claw':
    repeat(3,j=>at(4-j*10,(j-1)*10,j*.17,1,()=>{pen('M-12 -37Q29 -10 -20 39Q12 -9 -12 -37Z',a);etch('M-5 -26Q12 -6 -10 23')}));break;
   case 'qua-tai':
    repeat(9,j=>at(0,0,j*TAU/9-.2,1,()=>pen('M-6 -16L-8 -32L0 -38L8 -32L5 -16Z',b)));
    circle(22,a,6);circle(18,h,2);at(0,0,-.4,1.65,flare);break;
   case 'dung-may':case 'film':
    circle(27,b,8);circle(28,a,4);
    repeat(6,j=>at(0,0,j*TAU/6+open*.53,1,()=>pen('M-4 -24L17 -18L6 -9L-15 -13Z',a)));
    if(id==='dung-may')repeat(4,j=>at(0,0,j*PI/2,1,()=>etch('M-34 -17V-34H-17M-15 -34H-11',h,3)));
    flare();break;
   case 'dung-hao':
    pen('M-32 -2Q-30 -20 -9 -22L0 -30L6 -23Q29 -21 30 0Q11 18 -32 -2Z',h);
    etch('M-21 -5Q-17 -19 -5 -22M-5 -5L0 -25L11 -6',b,2);
    pen('M-34 1Q0 18 33 1L28 20Q0 33 -29 21Z',a);
    etch('M-29 9Q0 24 29 10M-16 15V24M12 16V24',b,2);break;
   case 'dung-long':
    pen('M-11 17L-41 4L-15 -3L-34 -38L-3 -18L12 -34L11 -12L38 -3L22 6L9 2L27 20L-1 13L-13 34Z',a);
    etch('M-20 -22L-5 -5L4 -12M-25 3L-5 3L-9 14',b,4);
    etch('M7 -7L13 -4M31 -4Q52 23 21 29M26 0Q43 18 31 21',h,2);break;
   case 'linh-bang':fan(5,2.7,5,.96,shard);break;
   case 'linh-hoa':
    at(8,-2,.07,.92,wing);etch('M-20 14Q-39 39 4 27Q-23 41 -31 30',a,2);break;
   case 'linh-loi':
    pen('M4 -38L-25 3L-6 0L-18 37L33 -13L11 -10L30 -38Z',a);
    etch('M7 -29L-15 -3L2 -8L-6 17L24 -8',h,2);break;
   case 'knife':fan(3,1.14,5,1,shard);break;
   case 'moth':at(0,0,-.12,1.4,butterfly);break;
   default:at(0,0,PI/2,1.16,shard);etch('M-45 0H0M-31 -5H-6M-22 6H-4',h,1.8)
  }
 }
 // All sizes remain relative to foot contact, so the same motion can be sampled
 // at 75px on the quay, or 350px in the viewer. No wall-clock jitter.
 const kind=o.kind||'ult',phase=t*TAU,step=(o.step||0)%3;
 const reverse=step===1?-1:1,boost=step===2?1.21:1;
 const reach=1-(1-clamp(t/.39))**2,drift=clamp((t-.35)/.65),fade=1-drift;
 // Each material leaves its own small offcut. These are separate silhouettes
 // from the large emblems: e.g. silver scale vs snake, coil vs steam piston.
 function chip(){
  switch(id){
   case 'hip-hop':
    circle(8,ink,5);circle(8,a,3);circle(3,h,2);etch('M-14 2H-8L-3 -4L1 5L6 -3H13',h,1.6);break;
   case 'hac-hoa':
    pen('M-12 -5L5 -8L15 0L-7 9L-1 1L-12 3L-5 -2Z',b);
    etch('M-5 -4L5 -5L11 0L-1 5',a,2.1);break;
   case 'qua-tai':
    pen('M-11 -5L-4 -7L1 -5L8 -9L13 -2L9 5L-8 7Z',a);
    etch('M-8 -1H8M-5 3H4',h,2);etch('M-5 -6L-4 5M3 -5L4 5',b,1.6);break;
   case 'ben-cang':
    pen('M-14 6Q-9 -12 2 -10Q15 -10 12 2L6 -3Q5 6 -4 8L0 2Z',a);
    etch('M-11 2Q-2 -9 7 -6M-7 2L-3 -1',h,2);break;
   case 'anh-hung':
    pen('M-12 -8L-2 -7L12 -11L8 2L0 10L-8 3Z',a);
    etch('M-8 -4L0 3L9 -7',h,2.3);break;
   case 'thien-menh-anh-hung':
    pen('M-14 -5L-1 -5L9 -13L6 -5L14 -6L5 5L-4 9L-1 4Z',a);
    etch('M-7 -2L-2 1L10 -4',h,2);break;
   case 'khong-ngay-tro-ve':
    at(0,0,-.48,1,()=>{circle(7,ink,7);circle(7,a,3);circle(7,h,1.2,.1,2)},.69);
    etch('M-14 4L-6 2M5 -3L13 -5',a,3);break;
   case 'bao-luc-va-nghe-thuat':
    pen('M-12 -7L-2 -11L14 0L-9 8L-4 0Z',a);pen('M-5 -5L10 0L-5 5L1 0Z',h,null);break;
   case 'xuan-ve':at(0,0,0,.59,petals);break;
   case 'dung-may':
    pen('M-11 -9H12V8H-11Z',b);etch('M-9 -5H10M-9 4H10',a,1.6);
    etch('M-6 -8H-3M2 -8H5M-6 6H-3M2 6H5M0 -3V2',h,1.5);break;
   case 'dung-hao':
    pen('M-11 4Q-10 -4 -2 -6L2 -10L6 -5Q13 1 10 5Q1 10 -11 4Z',h);
    etch('M-3 2Q-3 -4 2 -6L5 1M-9 4Q-2 7 10 4',b,1.6);break;
   case 'dung-long':
    pen('M-11 -8L1 -6L8 -12L11 -2Q9 6 -1 10L-7 3Z',a);
    etch('M-7 -5Q-4 5 0 5L8 -5',h,2);break;
   case 'linh-bang':at(0,0,PI/2,.48,shard);break;
   case 'linh-hoa':
    pen('M-15 -7Q-6 -2 -4 -4L-7 -10Q10 -6 13 2Q3 10 -7 7L-4 2Z',a);
    etch('M-5 0L6 2L2 -3',h,1.8);break;
   case 'linh-hoang':
    pen('M-10 -6L-4 -3L0 -12L5 -3L12 -7L7 6L0 9L-8 5Z',a);
    etch('M-7 2L0 5L8 2M0 -4V2',h,2);break;
   case 'linh-loi':
    pen('M-15 4L3 -10L1 -2L15 -5L-5 10L-2 2Z',a);
    etch('M-8 1L-1 -4L-2 0L7 -2',h);break;
   case 'trang-non':
    pen('M7 -12Q-8 -4 0 4Q4 8 11 5Q0 16 -8 6Q-15 -8 7 -12Z',a);
    etch('M-4 -6Q-11 3 0 8',h,1.7);break;
   case 'thien-dieu-xuan-ve':at(0,0,0,.29,wing);break;
   case 'en-sieu-thanh':
    pen('M-13 -11L12 0L-12 10L-6 0Z',a);etch('M-7 -6L5 0L-7 6',h,2);break;
   case 'tiet-thanh-minh':at(0,0,0,.52,butterfly,.43+.1*Math.cos(phase*2));break;
   case 'bach-kim':
    pen('M-12 -3L-3 -8L12 -4L5 0L12 6L-4 7Z',b);
    etch('M-7 -2L-2 -5L7 -4M-5 0L-2 4H7M-7 0L0 -1',h,1.8);break;
   default:flare()
  }
 }
 // All short effects have a different path and origin. Openings return to
 // zero opacity rather than blinking off against the arena warning track.
 function shortCut(){
  const front=layer!=='back',back=layer!=='front';
  const swing=(1-reach)*.85-drift*.47,push=reach*.87+.13;
  const quality=epic?1:.84;
  if(kind==='dash'){
   if(back){
    const d=push*(1-.47*drift);
    at(-4,-27,-.05,d,()=>{
     etch('M-69 -22L-34 -15L-23 -15L-9 -10M-78 4L-29 4L-40 8L3 6',ink,4.4);
     etch('M-69 -22L-34 -15L-23 -15L-9 -10M-78 4L-29 4L-40 8L3 6',a,2.5);
     etch('M-52 -9L-16 -5M-61 0L-37 0M-24 1L7 0M-49 16L-27 14',h,1.45)
    });
    repeat(epic?4:3,j=>at(-11-(18*j+29*drift)*push,-15-j*13-Math.sin(phase*.6+j)*8,-.2+j*.42-t,quality*(1-.13*j)*push,chip))
   }
   if(front)at(0,-6,0,1,()=>{
    etch('M-42 4Q-7 4 19 -2L12 1L32 0',a,2.2*push);
    at(26*push,-2-drift*6,.5*t,impact*.66,flare)
   });return
  }
  if(kind==='attack'){
   if(!front)return;
   const st=boost*push*(1-.54*drift);
   if(o.i===0){
    // Three contacts: up, down, then a heavy horizontal bite.
    const r=step===2?0:reverse*(swing-.23);
    at(21+9*reach,-41+reverse*(7-11*reach),r,st,()=>{
     pen('M-8 6Q29 12 49 -18Q44 3 23 7L32 6Q12 15 -8 6Z',a,ink,1.5);
     etch('M0 7Q29 9 43 -8M14 12L23 10',h,1.8);
     if(step===2)etch('M-5 14Q26 22 50 -7M25 18Q38 16 49 1',a,2.1);
     at(39,-10,-.51,.98,chip)
    },st*reverse)
   }else if(o.i===1){
    at(32+20*reach,-53,.16*swing,st,()=>{
     etch('M-15 -6V-13H-5M6 -13H16V-5M16 5V13H6M-5 13H-15V6',a,2.3);
     at(0,0,-.25*swing,1,chip);at(19,-10,0,impact*.66,flare)
    })
   }else if(o.i===4){
    repeat(3,j=>at(24+(reach+drift)*(36-j*12),-39-11*j-Math.sin(phase+j)*9,-.15+j*.31,st*(1.45-j*.18),chip))
   }else{
    // Keep the trajectory visible between the bow and the actual projectile.
    at(32+36*reach+27*drift,-51-8*step,-.06,st,()=>{
     etch('M-38 0H3M-21 -4H-5M-29 4H-14',a,2);etch('M-34 0H0',h);
     at(1,0,0,1.25,chip);
     if(o.evo)at(-17,-9,.15,.57,chip)
    })
   }
   return
  }
  if(kind==='support'){
   if(back){
    at(3,-3,0,1,()=>{
     circle(54*push,ink,6);circle(54*push,a,3);circle(47*push,h,1.7,.1,4.4)
    },.23);
    // Flanking stamps travel along the ground, crossing the lead's lane.
    for(const d of [-1,1])at(d*(31+16*reach+19*drift),-35-(d===1?0:15)-12*Math.sin(PI*t),d*swing,.39*push*quality,stamp)
   }
   if(front)at(0,-8,0,push,()=>{
    etch('M-51 -3Q-37 7 -9 7M11 7Q47 4 51 0',a,2);
    at(0,5,t,.69*quality,chip);at(31,2,0,.52*impact,flare)
   });
   return
  }
  if(kind==='evolve'){
   if(back){
    const steps=epic?7:5;
    // Broken corona grows from the floor. Open the centre so the player
    // sees the new silhouette and headgear throughout the change.
    repeat(steps,j=>{
     const theta=(j/(steps-1)-.5)*(2.7+.83*reach)+.13*swing;
     const d=(49+20*drift+6*(j%2))*push;
     at(d*Math.sin(theta),-45-d*Math.cos(theta),theta-PI/2,quality*(1+.26*(j%2))*push,chip)
    });
    for(const s of [-1,1])at(0,-1,0,s*push,()=>{
     pen('M5 -4L30 -23L53 -64L50 -30L59 -38L48 -13L27 -4Z',b,ink,1.8);
     etch('M18 -6L39 -20L48 -45M36 -9L50 -26M44 -7L59 -17',a,3);
     etch('M32 -11L41 -23M52 -10L65 -25',h,1.8);
    },push*(.6+.44*reach-.5*drift))
   }
   if(front)for(const s of [-1,1])at(s*(26+24*drift),-14-68*drift,.61*s,.58*impact,chip);
   return
  }
  if(kind==='skill'){
   // The first skill follows each hero's action: rush, exposure, crystal
   // field, concealment, lamp ignition or shedding the snake's skin.
   if(back){
    if(o.i===0){
     at(21+57*reach+28*drift,-45-8*reach,-.28*swing,.61*quality*push,stamp);
     at(-5,-15,-.2,push,()=>etch('M-46 -16L-18 -18L17 -8M-32 -2L34 -2M-14 5L28 1',a,2.6));
    }else if(o.i===1){
     at(55+23*reach,-49+12*drift,0,push,()=>{
      pen('M-36 -31H35L30 33H-30Z',b);etch('M-29 -25H28L25 22H-25Z',h,2);
      at(0,-1,0,.62,stamp)
     })
    }else if(o.i===2){
     at(0,-10,0,push,()=>{circle(66+drift*22,a,2);circle(60+drift*22,h,1,.3,4.2)},.29);
     for(const s of [-1,1])at(s*50*push,-24-s*14*reach,.31*s,.61*push,stamp)
    }else if(o.i===3){
     at(-8-28*drift,-48,-.32*swing,.83*push,stamp);
     repeat(3,j=>at(29+j*11,-17-j*22-13*drift,.22,quality*push,chip))
    }else if(o.i===4){
     at(43+17*reach,-36-32*reach-24*drift,-.32*swing,.69*push,stamp)
    }else{
     at(-14-23*drift,-42,.55*swing,.96*push,stamp);
     at(41+17*drift,-31,0,.38*push,chip)
    }
   }
   if(front){
    if(o.i===0)at(19+15*drift,-31,-.13,push,()=>{
     pen('M-27 0L21 1L13 -4L78 2L49 8L56 4L-16 7Z',a,ink,1.1);
     etch('M-14 3L22 4M26 3L65 3',h,1.6);at(79,3,.31,impact,chip)
    });
    else if(o.i===1)at(36,-51,0,1.5*impact,flare);
    else if(o.i===2)repeat(5,j=>at((j-2)*31*push,-7-Math.abs(j-2)*5-drift*11,j*.22-.4,.74*push,chip));
    else repeat(4,j=>at(12+13*j+18*drift,-9-2*j*j-23*drift,t+j*.29,.68*push,chip))
   }
  }
 }
 c.save();
 try{
  c.lineJoin='bevel';c.lineCap='butt';
  c.translate(o.x||0,o.y||0);c.scale(o.face<0?-scale:scale,scale);
  c.globalAlpha*=clamp(t*11)*(1-after**1.6);
  if(kind!=='ult'&&moves[id]){shortCut();return true}
  const bird=id==='thien-dieu-xuan-ve'||id==='en-sieu-thanh';
  const rising=id==='tiet-thanh-minh'||id==='trang-non'||id==='linh-hoang';
  const x=30+power*((bird?65:57)*cut+(rising?6:bird?30:20)*after),y=-56-power*(10*cut+(rising?27:9)*after);
  if(layer!=='front'){
   if(epic&&!small){
    // A skin's secondary action is placed to the back of its own silhouette.
    if(id==='tiet-thanh-minh'||id==='xuan-ve'){
     repeat(3,j=>at(-32-j*3,-27-j*27-cut*18,t+j,.22+j*.09,id==='xuan-ve'?petals:butterfly))
    }else if(id==='anh-hung'||id==='linh-hoang'||id==='thien-menh-anh-hung'){
     at(-7,-61,-1+cut*.27,power,()=>fan(5,1.46,30,.72*cut,shard))
    }else if(id==='bao-luc-va-nghe-thuat'||id==='khong-ngay-tro-ve'){
     at(-6,-57,-.4,cut,()=>{
      pen('M-41 -37L-22 -10L-36 -14L-16 26L-26 30L7 43L6 -13Z',b);
      etch('M-36 -30L-13 1L-27 -7L-12 22',a,2.5)
     })
    }
    at(1,-2,0,1,()=>{
     circle(32+35*cut,a,1.9,.5,2.9);
     circle(35+25*cut,h,1.4,3.3,5.87)
    },.19);
   }
   if(!small){
    const swing=id==='khong-ngay-tro-ve'?-1.32*(1-cut)+.93*after:id==='ben-cang'?.35*after-.29*(1-cut):0;
    at(x,y,.3-.38*cut+.18*after+swing,power*(.35+.65*cut)*(1-.35*after),()=>{
     if(epic&&!bird&&id!=='xuan-ve'&&id!=='bach-kim'&&id!=='ben-cang'){
      // Two broken rings of hatchwork rotate apart as the die opens.
      const r=40+8*cut+6*after;
      circle(r,ink,4,3,5.7);circle(r,a,2,3,5.7);circle(r,h,1,-.2,1.7);
      repeat(9,j=>at(0,0,j*.105+2.11+after*.6,1,()=>etch('M0 -50L-3 -56',a,2)));
     }
     stamp()
    })
   }
  }
  if(layer!=='back'){
   // Front blade and loose flecks. Keep the hero's eyes, nameplate and
   // the enemy's feet clear, including when a skin is mirrored.
   if(small){
    c.globalAlpha*=.94;
    at(x,y,0,power*(.45+.55*cut),stamp)
   }
   if(!still||!small){
    const rip=clamp(t*4.5)*(1-after);
    if(bird||o.i===1||o.i===2||id==='linh-loi'){
     at(29+after*42,-50,bird?-.09:-.04,rip*power,()=>{
      etch('M-9 2L27 1M16 4L64 1M40 5L84 3M29 -5L46 -4M19 -9L24 -9',a,1.7);
      etch('M-6 0L37 1M44 -3L82 -1',h,1.4);
      if(bird)etch('M-12 -9L25 -16L7 -10L75 -18M1 11L46 8L31 12L70 6',a,2);
      if(id==='linh-hoang')repeat(3,j=>at(64+22*j,21-j*4-after*14,.31+PI,.67,shard));
      else at(12,2,0,impact*.8,flare)
     });
    }else if(id==='tiet-thanh-minh'||id==='moth'||id==='bach-kim'||id==='snake'||id==='ben-cang'){
     at(18+after*16,-19,-.08,rip*power,()=>{
      etch('M-21 3C2 0 35 17 54 -7S96 -24 122 -13',b,5);
      etch('M-21 1C9 -3 35 15 54 -9S100 -24 122 -13M43 6Q59 9 70 -4',a,2.4);
      etch('M15 5Q38 10 52 -6M72 -18Q83 -24 95 -21',h,1.4);
      if(id==='tiet-thanh-minh')at(40,3,.3,.4,butterfly)
     });
    }else at(22+after*34,-35,small?-.23:-.11,rip*power,()=>{
     pen('M-14 3Q43 15 111 -8L79 7L95 3Q38 19 -14 3Z',a,ink,1.2);
     etch('M1 7Q45 15 96 -2M20 13Q58 20 109 -2',h,1.45);
     if(epic&&!small){
      etch('M61 13L93 9L112 2M48 17L68 15M5 2L29 4',a,1.5);
      at(91,1,.23,impact,flare)
     }
    });
   }
   if(moves[id]&&!small&&impact>0){
    const n=epic?5:3;
    repeat(n,j=>{
     const angle=j*2.4-t*.8;
     const r=(epic?49:37)+drift*22;
     const u=x+r*Math.cos(angle),v=y+.83*r*Math.sin(angle);
     if(u>32)at(u,v,angle+.3,impact*(epic?.58:.51),chip)
    })
   }
   if(!small&&epic&&impact>0){
    repeat(still?4:9,j=>{
     const theta=j*2.4,r=30+impact*17+after*(j%3*19+10);
     const u=x+Math.cos(theta)*r,v=y+Math.sin(theta)*r-after*17;
     if(u>31)at(u,v,theta+t,(j%3===0?.52:.22)*Math.sqrt(impact),id==='xuan-ve'?petals:flare)
    })
   }
  }
  return true;
 }finally{c.restore()}
}
// Keep the lead and each assist on their own activation. The camera, assist
// queue and melee rig all use the simulation clock (including hit-stop).
let live=null;
const helpers=new Map();
function cast(e){
 const i=e.i,aid=e.kind==='support';
 const slot=e.kind==='skill'?0:e.kind==='ult'?1:undefined;
 const id=G.Q80Training?.active||e.kind==='specimen'?'original':G.Q18Book?.id(i,slot)??worn(i);
 if((!aid&&i!==active)||(!kinds.includes(e.kind)&&!['select','specimen'].includes(e.kind)))return false;
 const kind=e.kind==='select'?'ult':e.kind==='specimen'?'skill':e.kind;
 if(id==='original'&&['attack','dash','support'].includes(kind))return false;
 if(G.Q27Skins?.has(id)){G.Q27Skins.action(e,id)}else if(id!=='original'){
   if(!i){
     if(kind==='dash')G.Q18Duy?.dash();
     if(kind==='evolve')G.Q18Duy?.evolve();
   }else if(slot===undefined)G.Q18Crew?.onAction?.(e,id);
 }
 if(live&&live.i===i&&live.kind!=='attack'&&kind==='attack')return true;
 const span=kind==='attack'?Math.min(e.duration||.24,.24):duration(id,kind);
 const event={i,id,kind,face:e.dir,height:G.Q20Clock?.height(i,false)??75,t:0,span,evo:!aid&&over>0,step:e.step||0};
 if(id!=='original'&&slot!==undefined){
  event.target=G.Q27Skins?.has(id)?G.Q27Skins.aim():i===0?G.Q18Duy?.aim(id):G.Q18Crew?.aim?.();
  if(i)event.chain=G.Q18Crew?.chain?.()
 }
 if(aid)helpers.set(i,event);else live=event;
 // Always preserve actual state indicators (selection, specimen, evolution).
 return ['attack','skill','ult','dash','support'].includes(e.kind);
}
function advance(dt){
 G.Q27Skins?.advance(dt);G.Q18Duy?.advance(dt);G.Q18Crew?.advance?.(dt);
 if(live&&((live.t+=dt)>=live.span||live.i!==active))live=null;
 for(const [i,e] of helpers)if((e.t+=dt)>=e.span)helpers.delete(i)
}
function reset(){G.Q27Skins?.reset();live=null;helpers.clear();G.Q18Duy?.reset();G.Q18Crew?.reset?.()}
const stillNow=()=>!!(G.Q4J?.state?.reduce||reduce?.matches||document.body?.classList.contains('ui57-still'));
// Scope the pose clock to this actor's synchronous draw. A mirrored rival or
// assist can wear the same outfit as the player and still attack independently.
let poseFrame=null;
function withPose(o,actor){
 const prior=poseFrame;poseFrame=o;
 try{return actor()}finally{poseFrame=prior}
}
function poseInput(o){
 const p=poseFrame;
 if(!p||p.i!==o.i||o.move==='hit'||o.poseOnly)return o;
 // Normal punches use the actual gameplay windup and hit-stop when available.
 if(p.kind==='attack'&&o.move==='attack'&&!p.rival)return o;
 return {...o,move:p.kind,progress:p.progress,step:p.step||0,still:p.still||o.still};
}
function frame(c,o,actor){
 if(o.target&&Number.isFinite(o.target.x)){
   [o.targetX,o.targetY]=pr(o.target.x,o.target.y,o.target.z||0);
   if(o.chain?.length)o.chain=o.chain.map(e=>{const [x,y]=pr(e.x,e.y,e.z||0);return {x,y}})
 }
 o.layer='back';draw(c,o);
 const result=withPose(o,actor);
 o.layer='front';draw(c,o);
 return result
}
// Rival actions originate in their own AI, not the player's hotbar. Do not
// borrow player effects when both teams have the same hero on opposite sides.
function rival(c,body,q,trigger,age,actor){
 if(!trigger||age<0||age>=trigger.span)return actor();
 const o={...trigger,x:q[0],y:q[1],rival:true,still:stillNow(),progress:age/trigger.span};
 c.save();c.globalAlpha*=.82;
 try{
  o.layer='back';draw(c,o);
  c.restore();c.save();const value=withPose(o,actor);
  c.globalAlpha*=.82;o.layer='front';draw(c,o);
  return value
 }finally{c.restore()}
}
function cue(o,kind,now){
 const i=o.hero,id=o.skin;
 if(!moves[id])return;
 o.ink17={id,kind,i,start:now,span:duration(id,kind),face:o.face,evo:o.phase>1,height:[75,70,72,73,74,75][i]}
}
if(typeof actor57==='function'){
 const actor=actor57;
 actor57=function(i,obj,t,q,pose,h,moving,alpha,isPlayer){
  const e=isPlayer?live:helpers.get(i);
  if(!e||i!==e.i||!obj||mode!=='play'||(isPlayer?obj!==player:!summons.includes(obj)))return actor.apply(this,arguments);
  return frame(ctx,{...e,x:q[0],y:q[1],still:stillNow(),progress:e.t/e.span},()=>actor.apply(this,arguments))
 };
}
G.Q16FX=Object.freeze({draw,duration,name,kinds,palette,cast,advance,reset,cue,rival,poseInput});
})();
