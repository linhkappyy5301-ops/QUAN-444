// The island and the street read the same plan. No rolls, claims or edits to a save.
(()=>{
 'use strict';
 const G=globalThis,cast=['Duy','Dũng','Linh','Thiện','Khang','Dacol'];
 const next=['Gặp An ở Vĩnh Khánh.','Hỏi bé Mi ở quán ốc.','Theo dấu vàng ra bến.','Gõ chuông ở miếu ven sông.','Lên đò qua sông.','Nhận kèo xuống cống B3.','Đưa lá thư cho chú Bảy.'];
 const words={win:'kèo thắng',kill:'dị thể',gem:'tinh thể',scan:'tiêu bản',mark:'quái còn dấu',skill:'chiêu tốn EN'};
 function list(){
  const P=G.Q82,T=G.Q75,L=G.Q72Life;
  if(!P||!T||!L)return [];
  const s=L.read(),stage=G.QDo99?.state?.stage,rows=[],owned=T.unlocked;
  const add=(weight,id,title,progress,advice,action,cta,hero,skin)=>{
   const item={id,title,progress,advice,action,cta};
   if(hero!=null&&owned(hero))item.hero=hero;
   if(skin)item.skin=skin;
   rows.push({weight,item});
  };
  const sorted=()=>rows.sort((a,b)=>b.weight-a.weight).map(r=>r.item);
  if(stage===6)add(200,'ferry','Trả thư cho chú Bảy','Còn trao thư',next[6]+' Chọn lời nhắn cho Mi để khép lại chuyến đò. Không tốn lượt.','street99','Trao thư');
  if(s.run)return sorted();
  if(s.slot===14){
   add(150,'recap','Tổng kết tuần','Hết 14 lượt','Nghe kết vụ án rồi sang tuần mới để nhận thêm kèo.','goals','Về đảo');
   return sorted();
  }
  if(s.dig85){
   add(160,'dig','Đào đá đang dở','Còn '+(3-s.dig85.dug.length)+' nhát','Xong lượt đào này mới nhận được kèo khác. Đào trúng để lấy một manh mối.','mission','Đào tiếp');
   return sorted();
  }
  const night=!!(s.slot%2),trio=owned(1)&&owned(2);
  const rank=ldRank(),cap=G.Q4H.cap(rank),canS=cap>=6;
  const roster=LD.roster75,items=P.outfits(),skins=new Map(items.map(o=>[o.id,o]));
  const lead=T.main,has=i=>owned(i)&&!P.hasSecond(i);
  const pendingScan=owned(2)&&!owned(1),activeSkin=!P.skin('hac-hoa');
  const progress=i=>T.progress(i).split(' · ')[0];
  const remaining=key=>{const o=skins.get(key);return o.need-o.have};
  const easy='Chọn kèo vừa sức. ';
  if(!owned(2)&&night&&G.Q82Date)
   add(170,'hero-2','Mời Phương Linh',progress(2),'Chọn chỗ đi chơi ngay tối nay để Linh gia nhập. Sau đó có thể rủ Dũng.','date82','Hẹn Linh');
  if(pendingScan){
   const n=2-roster.scans;
   add(104+14*roster.scans,'hero-1','Rủ Khứa Dũng',progress(1),
    'Còn '+n+' kèo. Mỗi kèo quét một dị thể sống rồi thắng.'+(activeSkin?' Cho Duy dẫn để mở luôn Hắc Hóa.':' Chọn kèo dễ để về nhanh.'),
    'mission','Nhận kèo',activeSkin?0:lead);
  }
  if(trio){
   const missing=cast.map((_,i)=>i).filter(i=>owned(i)&&!roster.voices.includes(i));
   const captain=!owned(4)&&missing.includes(1)?1:missing.includes(lead)?lead:missing[0];
   if(!owned(3))add(75+20*roster.clean,'hero-3','Mời Thiện Tori',progress(3),
    easy+'Thắng liền 3 kèo không trúng đòn. Nếu rút lui, chuỗi sẽ mất.','mission','Chọn kèo dễ',lead);
   if(!owned(4)){
    const swap=P.equipped(1,0)&&!P.hasSecond(1);
    add(78+17*roster.rites,'hero-4','Mời Lâm Di Khang',progress(4),swap?
     'Gỡ mẫu ở ô đầu của Dũng để dùng Triệu hồi. Dũng phải dẫn đội, triệu hồi và thắng trong 3 kèo.':
     'Cho Dũng dẫn đội, quét quái rồi dùng Triệu hồi trong từng kèo thắng.'+(!P.skin('dung-long')?' Hạ quái còn dấu để mở Trung Hoa.':''),
     swap?'skills':'mission',swap?'Chỉnh chiêu':'Nhận kèo',1);
   }
   if(!owned(5)&&captain!=null)add(77+16*roster.voices.length,'hero-5','Rủ Dacol',progress(5),
    'Để '+cast[captain]+' dẫn đội, tiến hóa rồi thắng. Cần 3 đội trưởng khác nhau.'+(captain===1&&!owned(4)?' Triệu hồi để rủ thêm Khang.':''),
    'mission','Nhận kèo',captain);
  }
  for(const i of [lead,...cast.map((_,j)=>j).filter(j=>j!==lead)]){
   if(!has(i)||!P.buyable(i))continue;
   add(i===lead?135:128,'skill-'+i,'Chiêu thứ hai · '+cast[i],'Đủ '+P.price+' xu',
    'Đã đủ nhiệm vụ và xu. Chọn '+cast[i]+' rồi mở ô chiêu thứ hai với '+P.price+' xu. Không tốn buổi.','skills','Mở bộ chiêu',i);
  }
  // Each deadline follows the account's real daily/weekly orders, independent
  // of the island's two-shift calendar. Never call refresh/tick from a view.
  for(const [which,all] of [['day',P.rows()],['week',P.weekRows()]]){
   const todo=all.filter(a=>!a.done);
   if(!todo.length)continue;
   const done=all.length-todo.length,day=which==='day';
   const remaining=todo.map(o=>(o.n-o.have)+' '+words[o.k]).join(', ');
   const reward=day?'120 xu + 1 tinh thể':'120 xu';
   add((day?73:68)+done*15,which,day?'Rương hôm nay':'Thưởng tuần này',done+'/'+all.length+' việc',
    'Còn '+remaining+'. Xong cả bộ thêm '+reward+'. Đổi lúc 0h'+(day?' mỗi ngày.':' thứ Hai.'),
    which,day?'Xem việc ngày':'Xem việc tuần');
  }
  const blocked=new Set();
  for(const o of items){
   const {hero:i,id,have,need,owned:got,tier}=o;
   if(got||!owned(i))continue;
   if((tier===3||id==='xuan-ve')&&!canS)continue;
   if(id==='ben-cang'&&(!canS||P.state.tailor85.sea>=5))continue;
   if(id==='trang-non'&&cap<2)continue;
   // Exact base techniques are needed for these S trials. A sample in the
   // required slot has to be removed before accepting the hunt.
   const slots=id==='bach-kim'?[1]:id==='tiet-thanh-minh'?[0,1]:id==='thien-dieu-xuan-ve'?[0]:[];
   if(slots.includes(1)&&!P.hasSecond(i)){blocked.add(i);continue}
   const swap=slots.some(j=>P.equipped(i,j));
   const score=remaining(id)===1?114:62+Math.round(36*have/need);
   let points=score,advice=o.goal,action='mission',cta='Nhận kèo';
   if(id==='hac-hoa'){
    points=have?117:101;
    advice='Cho Duy dẫn đội thắng thêm '+remaining(id)+' kèo.'+(pendingScan?' Mỗi kèo quét một quái sống để rủ luôn Dũng.':!owned(2)?' Đến tối hẹn Linh để mở thêm đồng đội.':!P.skin('qua-tai')?' Hóa quái trước khi hạ địch để tiến tới Quá Tải.':'');
   }else if(id==='hip-hop'){
    points=Math.max(83,score);
    advice='Hoàn thành thêm '+remaining(id)+' việc.'+(owned(1)&&!P.skin('dung-hao')?' Giao cơm để tích cả Há Cảo.':' Chọn Săn ảnh, Đào đá hoặc Làm thêm.')+' Đào trúng đá còn cho manh mối.';
   }else if(id==='dung-hao'){
    advice='Chọn Làm thêm, giao cơm thành công thêm '+remaining(id)+' chuyến.'+(!P.skin('hip-hop')?' Mỗi chuyến cũng tính cho Hip Hop.':'');
   }else if(id==='dung-long'&&!owned(4)&&(!P.equipped(1,0)||P.hasSecond(1))){
    advice='Dũng dẫn đội, hạ quái còn dấu. Dùng Triệu hồi rồi thắng để rủ thêm Khang.';
   }else if(tier===3||id==='xuan-ve'){
    advice='Thắng kèo hạng S. '+o.goal;
    if(swap){action='skills';cta='Chỉnh chiêu';advice='Gỡ mẫu thay chiêu gốc trước. '+advice}
   }else if(id==='ben-cang'){
    advice=o.steps+'. Cho Duy dẫn đội thắng kèo S và làm đủ ba việc tuần.';
   }else if(id==='trang-non'){
    advice=o.steps+'. Săn mẫu S+ và ít nhất hai loài. Có thể tính mẫu lặp.';action='hunt';cta='Xem tiêu bản';
   }
   const label=cast[i]+' · '+o.name;
   add(points,'skin-'+id,label.length<=26?label:o.name,have+'/'+need+' '+o.unit,advice,action,cta,i,id);
  }
  const lacking=cast.map((_,i)=>i).filter(i=>has(i)&&!P.buyable(i));
  if(lacking.length){
   const i=lacking.find(j=>blocked.has(j))??(lacking.includes(lead)?lead:lacking[0]);
   const short=P.state.done<=P.used,missing=Math.max(0,P.price-LD.coins);
   const task=P.rows().some(r=>!r.done)?'day':P.weekRows().some(r=>!r.done)?'week':null;
   if(!short||task)add(blocked.has(i)?94:61,'skill-'+i,'Chiêu thứ hai · '+cast[i],
    short?'Thiếu 1 việc':'Thiếu '+missing+' xu',
    (short?'Hoàn thành một việc '+(task==='day'?'ngày':'tuần')+'. ':'')+(missing?'Cần thêm '+missing+' xu. ':'')+
    'Đủ điều kiện thì vào Bộ chiêu của '+cast[i]+' để mở ô thứ hai.',short?task:'mission',short?'Xem nhiệm vụ':'Kiếm xu',i);
  }
  for(const [id,target] of Object.entries(P.hunts)){
   if(P.got(id)||cap<({hoa:1,meteor:2}[id]??6))continue;
   if((id==='randen'||id==='thanchet')&&!G.Q4B?.isOpen(id==='randen'?2:8))continue;
   add(38+30*P.state.hunts[id],'sample-'+id,target.name,P.state.hunts[id]+'/'+target.n+' · '+target.rank,
    target.how+' '+target.where,'hunt','Xem tiêu bản',lead);
  }
  if(s.clues<4){
   const goal=s.clues<2?2:4,left=14-s.slot;
   const chapters=G.Q72Days.chapters,title=chapters[(s.week-1)%chapters.length].title;
   add(goal-s.clues===left?109:69,'case',title,s.clues+'/4 manh mối',
    'Thêm '+(goal-s.clues)+' manh mối để đổi kết truyện Chủ nhật. Thắng kèo hoặc đào trúng đá. Còn '+left+' lượt trong tuần.','mission','Tìm manh mối');
  }
  if(stage>=0&&stage<6)add(stage===5?93:stage?68:50,'ferry','Chuyến đò 0 giờ',stage+'/7 chặng',
   next[stage]+(stage===5?' Hạ Cá Nuốt Chuông để lấy tấm vé rồi bám theo dấu vảy tới gốc đa.':' Đi phố không tốn lượt.'),
   'street99','Vào phố');
  const music=L.collection();
  if(music.songs<music.totalSongs)add(44,'studio','Phòng thu Xuân Về',music.songs+'/'+music.totalSongs+' bài',
   'Vào Trong hẻm, chọn Thu âm. Mỗi bản thu tăng sáng tạo và tiếng tăm để mở thêm bài.','extras','Vào trong hẻm');
  if(!canS)add(47,'rank','Lên hạng '+LD_RANKS[rank+1],LD.xp+'/'+LD_THRESH[rank+1]+' XP',
   'Thắng kèo và làm việc ngày để lấy XP. Từ hạng A, bạn có thể nhận kèo S săn trang phục huyền thoại.','mission','Nhận kèo');
  if(!rows.length)add(1,'collection','Bộ sưu tập',items.filter(o=>o.owned).length+'/'+items.length+' bộ','Xem trang phục của đội và thử những bộ đã mở.','prizes','Xem trang phục',lead);
  return sorted();
 }
 G.QPlan991=Object.freeze({list});
})();
