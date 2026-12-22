// 10.23 · Cố vấn trên đường dây. Never trigger a modal or spend a turn.
// Use the island clock instead of counting redraws, clicks or elapsed wall time.
(()=>{
 'use strict';
 const G=globalThis;
 let last=-2,week=0;
 const heard=new Set();
 function slot(){
  const life=G.Q72Life?.read?.();
  if(!life)return 0;
  if(week>life.week){heard.clear();last=-2}
  week=life.week;
  return 14*(life.week-1)+life.slot;
 }
 function say(now,id,line){
  if(!line||heard.has(id)||now-last<2)return '';
  heard.add(id);last=now;
  return line;
 }
 function coach(hand){
  const now=slot();
  if(!now||now-last<2)return '';
  const n=G.Q999.links(),price=ldForgePrice(0);
  const ready=price.coins<=LD.coins&&price.crystals<=LD.crystals;
  const skills=[
   [!n&&ready,'forge','Đủ đồ rồi! Ghé Xưởng Sắt rèn cho QUÁI! lêDUY.'],
   [n&&n<chars.length,'link','Rèn thêm người mới, cả đội thêm 3% máu!'],
   [LD.crystals<price.crystals,'dig','Thiếu tiêu bản? Đào B3, nghe tiếng dội nghen.'],
   [!ready&&!n,'cash','Kẹt tiền thì giao cơm. Nhớ coi chừng ổ gà!'],
   [hand?.some(c=>ldBossPay23(c)),'boss','Kèo có trùm, chú trả thêm tiêu bản. Dám hông?'],
   [true,'photo','Săn ảnh cũng ra tiêu bản. Tay đừng có run!'],
   [true,'lens','Quét đủ sáu loài, ghé kho lấy ống kính nha!'],
   [true,'scan','Nhớ quét dấu vết. Thắng là có thêm tiêu bản.']
  ];
  for(const [when,id,line] of skills)if(when&&!heard.has(id))return say(now,id,line);
  return '';
 }
 function huntTip(c){
  const now=slot();
  return now&&ldBossPay23(c)?say(now,'dodge','Thấy nó ghìm vai thì lách ngang. Nó hụt, tụi bây đánh!'):'';
 }
 function after(c){
  const now=slot();
  if(!now||now-last<2)return '';
  if(ldBossPay23(c))return say(now,'trophy','Chú Sáu · Tiêu bản trùm về túi rồi. Ghé Xưởng Sắt nghen!');
  if(LD.completed===1)return say(now,'first','Chú Sáu · Gom tiền với tiêu bản, đem qua Xưởng Sắt rèn.');
  return '';
 }
 G.Q23Field=Object.freeze({coach,huntTip,after});
})();
