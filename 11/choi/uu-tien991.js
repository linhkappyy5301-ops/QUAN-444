// The island and the street read the same plan. No rolls, claims or edits to a save.
(()=>{
 'use strict';
 const G=globalThis,cast=['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol'];
 const next={2:'Đi tới bến.',3:'Gõ chuông ở miếu ven sông.',4:'Lên đò qua sông.',5:'Nhận kèo xuống cống B3.'};
 const words={win:'kèo thắng',kill:'dị thể',gem:'tiêu bản',scan:'mẫu',mark:'quái còn dấu',skill:'chiêu tốn EN'};
 const fate='thien-menh-anh-hung',doom='khong-ngay-tro-ve';
 const jet='en-sieu-thanh',duel=id=>id===fate||id===doom||id===jet;
 // Guide to a currently usable source of money, never change the route's pay.
 const money=n=>G.QTien999?.balance?.(n)??n+' xu';
 const cashRoute=()=>G.QQuan1500?.ready?['quan992','Mở sạp','Bán đồ nghề đã nhặt.']:
  G.QBike99?.owned?.()?['rice992','Giao cơm','Giao cơm để kiếm thêm.']:
  ['mission','Nhận kèo săn','Săn quái để kiếm xu và đồ nghề.'];
 // Every destination opens a preview. Even on the loss screen the player
 // still decides whether to spend a turn, pay crystals, or change a branch.
 function follow(task){
  if(task.action?.startsWith('story:'))return !!G.Q25Campaign?.go(task.action.slice(6));
  const life=G.Q72Life,role=task.hero??G.Q75.main;
  // Use the normal calendar reservation and the shared rank draw. The player
  // still chooses a hunt and confirms the captain before spending a turn.
  if(duel(task.skin)&&task.action!=='skills'){
   const captain=task.skin===jet?3:0;
   if(!document.getElementById('life72')?.open||!G.QRank992.ready(captain)||G.Q4H.cap(ldRank())<6)return false;
   if(!life.contract(captain))return false;
   if(task.action==='armour993')G.QHard991.set(true);
   return true;
  }
  if(!['tree992','forge992','mine992','rice992','photo992','bike992','quan992'].includes(task.action))return false;
  const island=document.getElementById('life72');
  if(!island?.open||!island.querySelector('.home86'))return false;
  if(task.action==='bike992'||task.action==='quan992'){
   const state=life.read();if(mode!=='menu'||state.run||state.dig85||state.slot>=14)return false;
   island.querySelector('[data-life=exit]')?.click();
   if(!G.QDo99?.enter(true,task.action==='bike992'?'activity-bike':'activity-quan'))life.open(true);
  }else if(['mine992','rice992','photo992'].includes(task.action)){
   if(!life.work992?.(task.action==='photo992'?0:task.action==='mine992'?1:2))island.querySelector('[data-life=mission]')?.click();
  }else{
   if(G.Q16Forge)return G.Q16Forge.open(role,task.action==='tree992'?'tree':'stats');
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
 function preparedness(i,forge=false){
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
  if(gems>0)return plan('mission','Nhận kèo săn','Thiếu '+gems+' tiêu bản. Săn quái và nhặt mẫu để luyện chiêu.');
  if(forge&&LD.coins<stats.coins){const [action,cta,why]=cashRoute();return plan(action,cta,'Thiếu '+money(stats.coins-LD.coins)+' để nâng chỉ số cho '+name+'. '+why);}
  if(forge)return plan('forge992','Nâng chỉ số','Dùng '+money(stats.coins)+' và '+stats.crystals+' tiêu bản. '+G.Q999.gainText(i)+'.',true);
  return plan('tree992','Luyện chiêu','Đủ '+skill.COST[n]+' tiêu bản. Chọn một trong hai nhánh ở tầng '+(n+1)+'. Đổi nhánh ở Xưởng Sắt miễn phí.',true);
 }
 // Story first. While a chapter is still days away the same card trains the crew
 // for its boss, so every shift moves toward the ending. Outfits come after.
 function story(rows){
  const p=G.Q25Campaign?.plan?.();if(!p||p.id==='set')return p;
  const tag='Cốt truyện · Chương '+p.chapter+'/'+p.total,put=(weight,o)=>rows.push({weight,item:{tag,...o}});
  const weak=[0,2,1].filter(i=>G.Q75.unlocked(i)&&p.forged[i]<4).sort((a,b)=>p.forged[a]-p.forged[b])[0];
  const drill=weak==null||p.over?null:preparedness(weak,true);
  if(p.id==='home'){put(1000,{id:'story',title:p.name,progress:'Sẵn sàng',advice:p.todo,action:'story:home',cta:p.cta});return p}
  if(!p.left&&p.go){
   const boss=p.id==='gate',tired=p.retry&&!p.drilled,short=!boss&&p.armor<72&&drill;
   put(1000,{id:'story',title:p.name,progress:'Sẵn sàng',advice:p.todo+(boss?'':' Đang có +'+p.armor+'/72 máu chuẩn bị.'),action:'story:'+p.go,cta:p.cta});
   if(boss)put(tired?1010:990,{id:'story-drill',title:'Đấu tập với Bảy Móc',progress:'Không tốn buổi',advice:'Trận này không tính chỉ số, chỉ cần quen đòn. Đấu tập thua cũng không lùi ngày.',action:'story:drill',cta:'Đấu tập'});
   else{
    if(short)put(p.retry||drill.ready?1010:995,{...drill,id:'story-forge',title:'Luyện để đấu Mắt Xanh',progress:'+'+p.armor+'/72 máu',advice:'Nâng chỉ số cho '+cast[drill.hero]+' để có thêm máu khi đấu. '+drill.advice});
    put(990,{id:'story-drill',title:'Đấu tập với Mắt Xanh',progress:'Không tốn buổi',advice:'Tập né và đọc đòn trước. Thua ở đây không lùi ngày.',action:'story:eyetry',cta:'Đấu tập'});
   }
   return p;
  }
  // Waiting for the next chapter: any paid shift counts, so pick a useful one.
  const progress=p.left?'Còn '+p.left+' buổi':'Đi săn',tail=p.id==='star'&&!p.left?'':' Mỗi kèo thắng là một buổi.';
  const hunt={id:'story',title:p.name,progress,advice:p.todo+tail,action:'mission',cta:'Nhận kèo'};
  if(!drill||p.id==='star'&&!p.left||!drill.ready&&p.round%2===0)put(1000,hunt);
  else put(1000,{...hunt,hero:drill.hero,advice:p.todo+' '+(drill.ready?'Trước khi đi, nâng chỉ số cho '+cast[drill.hero]+'. ':'Buổi này nên kiếm đồ để nâng '+cast[drill.hero]+'. ')+drill.advice,action:drill.action,cta:drill.cta});
  return p;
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
  if(s.run)return sorted();
  if(s.slot===14){
   add(150,'recap','Tổng kết tuần','Hết 14 lượt','Xem tổng kết và sang tuần mới để nhận thêm kèo.','goals','Về đảo');
   return sorted();
  }
  if(s.dig85){
   add(160,'dig','Đào B3 đang dở','Còn '+(5-s.dig85.dug.length)+' nhát','Xong lượt đào này mới nhận được kèo khác. Đào trúng để lấy một dấu tuần.','mission','Đào tiếp');
   return sorted();
  }
  const chapter=story(rows);
  const trio=owned(1)&&owned(2);
  const rank=ldRank(),cap=G.Q4H.cap(rank),canS=cap>=6;
  const roster=LD.roster75,items=P.outfits(),skins=new Map(items.map(o=>[o.id,o]));
  const lead=T.main,has=i=>owned(i)&&!P.hasSecond(i);
  const custom=(i,j)=>(G.Q18Book?.id(i,j)??'original')!=='original';
  const summonBlocked=custom(1,0)||!!P.equipped(1,0)&&(!P.hasSecond(1)||custom(1,1));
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
     const p=preparedness(i,forge);if(!p)continue;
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
  if(!owned(2))add(170,'hero-2','Chiêu mộ Linh',progress(2),T.condition(2)+' Rồi thắng 2 kèo có đánh trúng quái hoặc nhặt vật chứng để rủ Dũng.','mission','Nhận kèo',0);
  if(pendingScan){
   const n=2-roster.scans;
   add(104+14*roster.scans,'hero-1','Rủ Khứa Dũng',progress(1),
    'Còn '+n+' kèo. Đánh trúng quái hoặc nhặt vật chứng rồi thắng.'+(activeSkin?' Cho QUÁI! lêDUY dẫn để mở luôn Hắc Hóa.':' Chọn kèo dễ để về nhanh.'),
    'mission','Nhận kèo',activeSkin?0:lead);
  }
  if(trio){
   const missing=cast.map((_,i)=>i).filter(i=>owned(i)&&!roster.voices.includes(i));
   const captain=!owned(4)&&missing.includes(1)?1:missing.includes(lead)?lead:missing[0];
   if(!owned(3))add(75+20*roster.clean,'hero-3','Mời Thiện Tori',progress(3),
    easy+'Thắng liền 3 kèo không trúng đòn. Nếu rút lui, chuỗi sẽ mất.','mission','Chọn kèo dễ',lead);
   if(!owned(4)){
    const swap=summonBlocked;
    add(78+17*roster.rites,'hero-4','Mời Lâm Di Khang',progress(4),swap?
     'Chọn Triệu hồi ở ô U gốc trong Kho chiêu. Dũng dẫn đội, triệu hồi rồi thắng 3 kèo.':
     'Cho Dũng dẫn đội, đánh trúng quái rồi dùng Triệu hồi trong từng kèo thắng.'+(!P.skin('dung-long')?' Hạ quái còn dấu để mở Trung Hoa.':''),
     swap?'skills':'mission',swap?'Chỉnh chiêu':'Nhận kèo',1);
   }
   if(!owned(5)&&captain!=null)add(77+16*roster.voices.length,'hero-5','Rủ Dacol',progress(5),
    'Để '+cast[captain]+' dẫn đội, tiến hóa rồi thắng. Cần 3 đội trưởng khác nhau.'+(captain===1&&!owned(4)&&!summonBlocked?' Triệu hồi để rủ thêm Khang.':''),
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
   const reward=day?'120 xu + 1 tiêu bản':'120 xu';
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
   const swap=slots.some(j=>P.equipped(i,j)||custom(i,j));
   const score=remaining(id)===1?114:62+Math.round(36*have/need);
   let points=score,advice=o.goal,action='mission',cta='Nhận kèo';
   if(id==='hac-hoa'){
    points=have?117:101;
    advice='Cho QUÁI! lêDUY dẫn đội thắng thêm '+remaining(id)+' kèo.'+(pendingScan?' Mỗi kèo đánh trúng quái hoặc nhặt vật chứng để rủ luôn Dũng.':!owned(2)?' Đủ 2 kèo thắng, Linh sẽ vào đội.':!P.skin('qua-tai')?' Hóa quái trước khi hạ địch để tiến tới Quá Tải.':'');
   }else if(id==='hip-hop'){
    points=Math.max(83,score);
    const bike=!!G.QBike99?.owned?.(),rice=bike&&owned(1)&&!P.skin('dung-hao');
    action=bike?'rice992':'photo992';cta=bike?'Giao cơm':'Săn ảnh';
    advice='Hoàn thành thêm '+remaining(id)+' việc.'+(rice?' Giao cơm để tích cả Há Cảo.':bike?' Hồ sơ săn ảnh và ca giao cơm đều tính.':' Chưa có xe: nộp ảnh dị thể để tiến tới Hip Hop.');
   }else if(id==='dung-hao'){
    const bike=!!G.QBike99?.owned?.(),quote=G.QBike99?.price?.()??Infinity,afford=LD.coins>=quote;
    const route=cashRoute();
    action=bike?'rice992':afford?'bike992':route[0];cta=bike?'Giao cơm':afford?'Xem xe máy':route[1];
    advice='Giao cơm thành công thêm '+remaining(id)+' chuyến.'+(!P.skin('hip-hop')?' Mỗi chuyến cũng tính cho Hip Hop.':'')+
     (bike?'':afford?' Có đủ xu để xem mua xe máy.':' Cần xe máy trước. '+route[2]);
   }else if(id==='dung-long'&&!owned(4)&&!summonBlocked){
    advice='Dũng dẫn đội, hạ quái còn dấu. Dùng Triệu hồi rồi thắng để rủ thêm Khang.';
   }else if(duel(id)){
    const armour=G.QHard991.enabled;
    points=armour?score:45;
    advice=(armour?'':'Bật Thử thách Huyền Thoại. ')+o.goal;
    if(id===jet){
     advice+=have===0||have===3?' Dùng U rồi đánh thường khi còn ẩn.':' Né chuẩn rồi đánh trúng trong 2 giây.';
    }else if(id===doom){
     advice+=have===3?' Dùng U/I, phản đòn rồi thắng.':
      have===2?' Né chuẩn rồi đánh trúng trong 2 giây.':' Các lần hóa quái trong kèo được cộng dồn. Thắng để ghi mốc.';
    }else advice+=(have===1||have===5?' Lách nhịp rồi đánh trúng trong 2 giây.':
     have===0||have===3?' Đừng ngắt chuỗi quá 2,8 giây.':'')+' Thắng để thắp đèn.';
    if(!armour)action='armour993';
    cta=armour?'Nhận kèo':'Bật Huyền Thoại · Nhận kèo';
    advice='Cần bốc trúng S. '+advice;
    if(swap){action='skills';cta='Chỉnh chiêu';advice='Chọn ô U gốc để dùng Ẩn mình. '+advice}
   }else if(tier===3||id==='xuan-ve'){
    advice='Bốc trúng S rồi thắng kèo. '+o.goal;
    if(swap){action='skills';cta='Chỉnh chiêu';advice='Chọn chiêu gốc trong Kho chiêu trước. '+advice}
   }else if(id==='ben-cang'){
    advice=o.steps+'. '+o.goal;
   }else if(id==='trang-non'){
    advice=o.steps+'. Săn mẫu S+ và ít nhất hai loài. Có thể tính mẫu lặp.';action='hunt';cta='Xem tiêu bản';
   }
   const label=cast[i]+' · '+o.name;
   // The original set is the road to the last chapter once the four weeks are over.
   if(chapter?.id==='set'&&G.Q25Awards.collection().missing.includes(id))points+=300;
   add(points,'skin-'+id,label.length<=26?label:o.name,have+'/'+need+' '+o.unit,advice,action,cta,i,id);
  }
  const lacking=cast.map((_,i)=>i).filter(i=>has(i)&&!P.buyable(i));
  if(lacking.length){
   const i=lacking.find(j=>blocked.has(j))??(lacking.includes(lead)?lead:lacking[0]);
   const short=P.state.done<=P.used,missing=Math.max(0,P.price-LD.coins);
   const task=P.rows().some(r=>!r.done)?'day':P.weekRows().some(r=>!r.done)?'week':null;
   const route=cashRoute();
   if(!short||task)add(blocked.has(i)?101:68,'skill-'+i,'Chiêu thứ hai · '+cast[i],
    short?'Thiếu 1 việc':'Thiếu '+money(missing),
    (short?'Hoàn thành một việc '+(task==='day'?'ngày':'tuần')+'. ':'')+(missing?'Cần thêm '+money(missing)+'. ':'')+
    'Đủ điều kiện thì vào Xưởng Sắt → Nâng chiêu của '+cast[i]+' để mở ô thứ hai.',short?task:route[0],short?'Xem nhiệm vụ':route[1],i);
  }
  for(const [id,target] of Object.entries(P.hunts)){
   if(P.got(id)||cap<({hoa:1,meteor:2}[id]??6))continue;
   if(id!=='hoa'&&id!=='meteor'&&!ready(lead))continue;
   if((id==='randen'||id==='thanchet')&&!G.Q4B?.isOpen(id==='randen'?2:8))continue;
   add(38+30*P.state.hunts[id],'sample-'+id,target.name,P.state.hunts[id]+'/'+target.n+' · '+target.rank,
    target.how+' '+target.where,'hunt','Xem tiêu bản',lead);
  }
  if(s.clues<4){
   add(55,'case','Dấu tuần',s.clues+'/4 dấu',
    'Thắng kèo săn để thêm một dấu. Còn '+(14-s.slot)+' lượt trong tuần.','mission','Xem kèo');
  }
  if(next[stage])add(stage===5?93:68,'ferry','Săn thủy quái',(stage-2)+'/4 chặng',
   next[stage]+(stage===5?' Hạ Cá Nuốt Chuông rồi đánh Long Đò.':' Vào phố không tốn lượt.'),
   'street99','Vào phố');
  if(!canS)add(47,'rank','Lên hạng '+LD_RANKS[rank+1],LD.xp+'/'+LD_THRESH[rank+1]+' XP',
   'Thắng kèo để lên hạng. Kèo S cần đội hạng S và 3 nhánh cho đội trưởng.','mission','Nhận kèo');
  if(lost){
   const find=id=>rows.find(r=>r.item.id===id);
   const tree=find('tree-'+lead),forge=find('forge-'+lead);
   const choice=[tree,forge].find(r=>r&&['tree992','forge992'].includes(r.item.action))||
    (rank>=3?tree:null)||(rank>=3?forge:null)||find('skin-hip-hop')||tree||forge||find('skin-dung-hao');
   if(choice){
    choice.weight=183;
    choice.item.advice=(choice.item.action==='tree992'||choice.item.action==='forge992'?'Trước khi thử lại, ghé Xưởng Sắt. ':'Tạm nghỉ săn. ')+choice.item.advice;
   }
  }
  if(!rows.length)add(1,'collection','Bộ sưu tập',items.filter(o=>o.owned).length+'/'+items.length+' bộ','Xem trang phục của đội và thử những bộ đã mở.','prizes','Xem trang phục',lead);
  return sorted();
 }
 G.QPlan991=Object.freeze({list,follow});
})();
