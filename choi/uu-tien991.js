// The island and the street read the same plan. No rolls, claims or edits to a save.
(()=>{
 'use strict';
 const G=globalThis,cast=['Duy','Dũng','Linh','Thiện','Khang','Dacol'];
 const next=['Gặp An ở Vĩnh Khánh.','Hỏi bé Mi ở quán ốc.','Theo dấu vàng ra bến.','Gõ chuông ở miếu ven sông.','Lên đò qua sông.','Nhận kèo xuống cống B3.','Đưa lá thư cho chú Bảy.'];
 const words={win:'kèo thắng',kill:'dị thể',gem:'tinh thể',scan:'tiêu bản',mark:'quái còn dấu',skill:'chiêu tốn EN'};
 const fate='thien-menh-anh-hung',doom='khong-ngay-tro-ve';
 const jet='en-sieu-thanh',duel=id=>id===fate||id===doom||id===jet;
 // Every destination opens a preview. Even on the loss screen the player
 // still decides whether to spend a turn, pay crystals, or change a branch.
 function follow(task){
  const life=G.Q72Life,role=task.hero??G.Q75.main;
  // Use the normal calendar reservation and board filter. The player
  // still chooses a hunt and confirms the captain before spending a turn.
  if(duel(task.skin)&&task.action!=='skills'){
   const captain=task.skin===jet?3:0;
   if(!document.getElementById('life72')?.open||!G.QRank992.ready(captain)||G.Q4H.cap(ldRank())<6)return false;
   if(!life.contract(captain))return false;
   if(task.action==='armour993')G.QHard991.set(true);
   ldBoard(true,'S');
   return true;
  }
  if(!['tree992','forge992','studio992','stage992','mine992','rice992'].includes(task.action))return false;
  const island=document.getElementById('life72');
  if(!island?.open||!island.querySelector('.home86'))return false;
  if(task.action==='stage992'){
   // Leave the actual performance button for the player. It spends a turn.
   island.querySelector('[data-life=extras]')?.click();
   island.querySelector('[data-life=show]:enabled')?.focus({preventScroll:true});
  }else if(task.action==='studio992'){
   if(!life.studio992?.())island.querySelector('[data-life=extras]')?.click();
  }else if(task.action==='mine992'||task.action==='rice992'){
   if(!life.work992?.(task.action==='mine992'?1:2))island.querySelector('[data-life=mission]')?.click();
  }else{
   island.querySelector('[data-life=hq]')?.click();
   // The native room buttons are inserted by the original HQ observer.
   queueMicrotask(()=>{
    if(mode!=='hq'||!document.getElementById('train78btn')||!G.Q75.unlocked(role))return;
    G.Q78Phong.select(role);
    if(task.action==='tree992')G.Q78Phong.train();
    else document.getElementById('hqUpgrade')?.focus({preventScroll:true});
   });
  }
  return true;
 }
 const stageReady=s=>s.rep>=2&&!s.encore&&!s.performed&&(s.mix||s.tapes?.some(m=>m.live));
 function preparedness(i,s,forge=false){
  const skill=G.Q78Phong,stats=ldForgePrice(i),paid=skill.level(i);
  let level=0;
  for(let t=0;t<paid;t++)if(skill.choice(i,t)!==-1)level++;
  const name=cast[i],n=forge?stats.level:level;
  if(n>=5)return null;
  const title=(forge?'Chỉ số':'Luyện chiêu')+' · '+name;
  const plan=(action,cta,advice,ready=false)=>({action,cta,title,advice,ready,progress:n+'/5 tầng',hero:i});
  if(!forge&&level<paid)return plan('tree992','Chọn nhánh',
   'Còn '+(paid-level)+' tầng đã luyện. Chọn một nhánh cho mỗi tầng, miễn phí.',true);
  const gems=(forge?stats.crystals:skill.COST[n])-LD.crystals;
  const rep=forge?0:skill.REP[n]-s.rep;
  if(rep>0&&stageReady(s))return plan('stage992','Diễn live','Thiếu '+rep+' tiếng tăm. Chọn Diễn live trong hẻm để thêm 2 điểm và tăng 10% sát thương kèo tới.');
  if(rep>0)return plan('studio992','Thu âm','Thiếu '+rep+' tiếng tăm để mở tầng '+(n+1)+'. Thu một mình +1, mời Dacol +2 với 12 xu.');
  if(gems>0)return plan('mine992','Đào đá','Thiếu '+gems+' tinh thể. Đào trúng đá để lấy tinh thể'+
   (G.Q82.skin('hip-hop')?' và một manh mối.':' và tiến tới bộ Hip Hop.'));
  if(forge&&LD.coins<stats.coins)return plan('rice992','Giao cơm','Thiếu '+(stats.coins-LD.coins)+' xu để nâng chỉ số cho '+name+'. Nhận kèo để kiếm nhanh, giao cơm chỉ đủ tiền lẻ.');
  if(forge)return plan('forge992','Nâng chỉ số','Dùng '+stats.coins+' xu và '+stats.crystals+' tinh thể để tăng 7 HP và 2 ATK.',true);
  return plan('tree992','Luyện chiêu','Đủ '+skill.COST[n]+' tinh thể. Chọn một trong hai nhánh ở tầng '+(n+1)+'. Đổi nhánh ở Trụ sở miễn phí.',true);
 }
 function list(defeat=false){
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
   add(160,'dig','Đào đá đang dở','Còn '+(5-s.dig85.dug.length)+' nhát','Xong lượt đào này mới nhận được kèo khác. Đào trúng để lấy một manh mối.','mission','Đào tiếp');
   return sorted();
  }
  const night=!!(s.slot%2),trio=owned(1)&&owned(2);
  const rank=ldRank(),cap=G.Q4H.cap(rank),canS=cap>=6;
  const roster=LD.roster75,items=P.outfits(),skins=new Map(items.map(o=>[o.id,o]));
  const lead=T.main,has=i=>owned(i)&&!P.hasSecond(i);
  const lost=defeat||s.journal?.at(-1)?.lost===true;
  const ready=i=>G.QRank992?.ready(i)??true;
  const sGoals=new Set();
  if(canS)for(const o of items){
   if(!o.owned&&owned(o.hero)&&(o.tier===3||duel(o.id)||o.id==='xuan-ve'||o.id==='ben-cang'&&P.state.tailor85.sea<5)&&!ready(o.hero))sGoals.add(o.hero);
  }
  // Recommend adjacent goals before a locked S hunt. The active leader
  // comes first, otherwise point to the next character with an S reward.
  if(G.Q78Phong?.choice){
   const other=[...sGoals].find(i=>i!==lead);
   for(const i of other==null?[lead]:[lead,other]){
    for(const forge of [false,true]){
     const p=preparedness(i,s,forge);if(!p)continue;
     const weight=i!==lead?61:p.ready?(forge?108:129):sGoals.has(i)&&!forge?118:rank>=3?93:65;
     const note=sGoals.has(i)&&!forge?' Chọn 3 nhánh để nhận kèo S.':canS?' Nên luyện đủ 5 nhánh và nâng chỉ số 5/5 trước kèo S.':'';
     add(weight-(forge?1:0),(forge?'forge-':'tree-')+i,p.title,forge?p.progress.replace('tầng','cấp'):p.progress,p.advice+note,p.action,p.cta,i);
    }
   }
  }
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
   add((day?56:52)+done*10,which,day?'Rương hôm nay':'Thưởng tuần này',done+'/'+all.length+' việc',
    'Còn '+remaining+'. Xong cả bộ thêm '+reward+'. Đổi lúc 0h'+(day?' mỗi ngày.':' thứ Hai.'),
    which,day?'Xem việc ngày':'Xem việc tuần');
  }
  const blocked=new Set();
  for(const o of items){
   const {hero:i,id,have,need,owned:got,tier}=o;
   if(got||!owned(i))continue;
   if((tier===3||duel(id)||id==='xuan-ve'||id==='ben-cang')&&(!canS||!ready(i)))continue;
   if(id==='ben-cang'&&P.state.tailor85.sea>=5)continue;
   if(id==='trang-non'&&cap<2)continue;
   // Exact base techniques are needed for these S trials. A sample in the
   // required slot has to be removed before accepting the hunt.
   const slots=id==='bach-kim'?[1]:id==='tiet-thanh-minh'?[0,1]:
    id==='thien-dieu-xuan-ve'||id===jet&&(have===0||have===3)?[0]:[];
   if(slots.includes(1)&&!P.hasSecond(i)){blocked.add(i);continue}
   const swap=slots.some(j=>P.equipped(i,j));
   const score=remaining(id)===1?114:62+Math.round(36*have/need);
   let points=score,advice=o.goal,action='mission',cta='Nhận kèo';
   if(id==='hac-hoa'){
    points=have?117:101;
    advice='Cho Duy dẫn đội thắng thêm '+remaining(id)+' kèo.'+(pendingScan?' Mỗi kèo quét một quái sống để rủ luôn Dũng.':!owned(2)?' Đến tối hẹn Linh để mở thêm đồng đội.':!P.skin('qua-tai')?' Hóa quái trước khi hạ địch để tiến tới Quá Tải.':'');
   }else if(id==='hip-hop'){
    points=Math.max(83,score);
    const rice=owned(1)&&!P.skin('dung-hao');
    action=rice?'rice992':'mine992';cta=rice?'Giao cơm':'Đào đá';
    advice='Hoàn thành thêm '+remaining(id)+' việc.'+(rice?' Giao cơm để tích cả Há Cảo.':' Săn ảnh, Đào đá hoặc Làm thêm đều tính. Đào trúng còn cho tinh thể luyện chiêu.');
   }else if(id==='dung-hao'){
    action='rice992';cta='Giao cơm';
    advice='Giao cơm thành công thêm '+remaining(id)+' chuyến.'+(!P.skin('hip-hop')?' Mỗi chuyến cũng tính cho Hip Hop.':'');
   }else if(id==='dung-long'&&!owned(4)&&(!P.equipped(1,0)||P.hasSecond(1))){
    advice='Dũng dẫn đội, hạ quái còn dấu. Dùng Triệu hồi rồi thắng để rủ thêm Khang.';
   }else if(duel(id)){
    const armour=G.QHard991.enabled;
    points=armour?score:45;
    advice=(armour?'':'Bật Thử thách Huyền Thoại. ')+o.goal;
    if(id===jet){
     advice+=have===0||have===3?' Dùng U rồi đánh thường khi còn ẩn.':' Né chuẩn rồi đánh trúng trong 2 giây.';
    }else if(id===doom){
     advice+=have===3?' HP tính lúc ra cổng.':
      have===2?' Né chuẩn rồi đánh trúng trong 2 giây.':' Các lần hóa quái trong kèo được cộng dồn. Thắng để ghi mốc.';
    }else advice+=(have===1||have===5?' Lách nhịp rồi đánh trúng trong 2 giây.':
     have===0||have===3?' Đừng trúng đòn hoặc ngắt chuỗi quá 2,8 giây.':'')+' Thắng để thắp đèn.';
    if(!armour)action='armour993';
    cta=armour?'Chọn kèo S':'Bật Huyền Thoại · Kèo S';
    if(swap){action='skills';cta='Chỉnh chiêu';advice='Gỡ mẫu ở ô U để dùng Ẩn mình. '+advice}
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
   if(!short||task)add(blocked.has(i)?101:68,'skill-'+i,'Chiêu thứ hai · '+cast[i],
    short?'Thiếu 1 việc':'Thiếu '+missing+' xu',
    (short?'Hoàn thành một việc '+(task==='day'?'ngày':'tuần')+'. ':'')+(missing?'Cần thêm '+missing+' xu. ':'')+
    'Đủ điều kiện thì vào Trụ sở → Luyện chiêu của '+cast[i]+' để mở ô thứ hai.',short?task:'rice992',short?'Xem nhiệm vụ':'Giao cơm',i);
  }
  for(const [id,target] of Object.entries(P.hunts)){
   if(P.got(id)||cap<({hoa:1,meteor:2}[id]??6))continue;
   if(id!=='hoa'&&id!=='meteor'&&!ready(lead))continue;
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
  if(lost&&stageReady(s))add(72,'live','Diễn live','Đã có bản thu','Chọn Diễn live trong hẻm để tăng 10% sát thương kèo tới và thêm 2 tiếng tăm.','stage992','Diễn live');
  if(music.songs<music.totalSongs||lost)add(44,'studio','Phòng thu Xuân Về',music.songs+'/'+music.totalSongs+' bài',
   'Thu âm để tăng tiếng tăm. Có bản thu và 2 tiếng tăm thì diễn live để cộng 10% sát thương cho kèo kế tiếp.','studio992','Thu âm');
  if(!canS)add(47,'rank','Lên hạng '+LD_RANKS[rank+1],LD.xp+'/'+LD_THRESH[rank+1]+' XP',
   'Thắng kèo và làm việc ngày để lấy XP. Từ hạng A, đội trưởng đã chọn ít nhất 3 nhánh có thể nhận kèo S.','mission','Nhận kèo');
  if(lost){
   const find=id=>rows.find(r=>r.item.id===id);
   const tree=find('tree-'+lead),forge=find('forge-'+lead);
   const choice=[tree,forge].find(r=>r&&['tree992','forge992'].includes(r.item.action))||
    (tree?.item.action==='studio992'||tree?.item.action==='stage992'||rank>=3?tree:null)||(rank>=3?forge:null)||find('live')||find('skin-hip-hop')||tree||forge||find('skin-dung-hao')||find('studio');
   choice.weight=183;
   choice.item.advice=(choice.item.action==='tree992'||choice.item.action==='forge992'?'Trước khi thử lại, ghé Trụ sở. ':'Tạm nghỉ săn. ')+choice.item.advice;
  }
  if(!rows.length)add(1,'collection','Bộ sưu tập',items.filter(o=>o.owned).length+'/'+items.length+' bộ','Xem trang phục của đội và thử những bộ đã mở.','prizes','Xem trang phục',lead);
  return sorted();
 }
 G.QPlan991=Object.freeze({list,follow});
})();
