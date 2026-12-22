// 10.18 · The coat, passive and two cast slots are independent. The same
// profiles drive Kho chiêu, Phòng thử and real contact in the district.
(()=>{
 'use strict';
 const G=window,kits=new Map();
 const A='dung-may',B='dung-hao',C='dung-long',D='linh-bang',E='linh-hoa',F='linh-loi',
  H='linh-hoang',L='trang-non',T='thien-dieu-xuan-ve',J='en-sieu-thanh',K='tiet-thanh-minh',S='bach-kim';
 function kit(id,i,label,color,cd,cost,passive,attack,skill,ult,dash,evolve,support){
  kits.set(id,Object.freeze({id,i,label,color,cd,cost,max:3,passive,attack,skill,ult,dash,evolve,support}));
 }
 kit(A,1,'Phim','#8adedc',[4.3,7.6],[17,26],
  'Khóa sáng sau ba ảnh. Mục tiêu có dấu nhận thêm sát thương.',
  'Ảnh thứ ba đánh dấu mục tiêu trong 4 giây.',
  'In chồng âm bản. Đánh dấu địch quanh điểm chụp.',
  'Ba lần chớp vào khung ảnh. Ảnh cuối gây choáng.',
  'Cuốn phim, trả 6 năng lượng.',
  'Mở khẩu, đánh dấu cả cụm địch gần mình.',
  'Khóa sáng hai mục tiêu gần người dẫn.');
 kit(B,1,'Hơi','#81d79d',[5.2,8.4],[19,29],
  'Dũng giữ hơi nóng. Chụp đủ ba ảnh được hồi máu.',
  'Chụp ảnh thứ ba hồi 4 máu.',
  'Phả hơi bỏng vào một cụm địch, hồi 9 máu.',
  'Bật nắp gây choáng. Ba đợt hơi nóng hồi máu.',
  'Lướt qua màn hơi nhận khiên ngắn.',
  'Nhận 14 máu và một lớp khiên.',
  'Hấp nóng, hồi 12 máu cho người dẫn.');
 kit(C,1,'Long châu','#ed6a44',[4.7,8.2],[20,30],
  'Ba lần chớp vảy rọi một hạt châu vào kẻ mạnh nhất.',
  'Mỗi ảnh thứ ba gây thêm sát thương lên địch nhiều máu.',
  'Long ảnh quật hai mục tiêu, đòn sau đánh dấu.',
  'Đóng ba long ấn nổ lần lượt. Ít địch sẽ trúng lặp.',
  'Lách râu, làm choáng địch sát bên.',
  'Mắt rồng chớp sáng, gây sát thương quanh Dũng.',
  'Rọi châu đánh dấu và đốt kẻ mạnh nhất.');
 kit(D,2,'Sương','#9ee7ff',[5.5,8.6],[21,31],
  'Mũi thứ ba làm đông mục tiêu. Đập băng để gây thêm đau.',
  'Mũi thứ ba đóng băng một địch.',
  'Kết băng kẻ địch quanh điểm trúng.',
  'Đập vỡ băng trên diện rộng. Địch đông cứng chịu thêm đòn.',
  'Lướt làm vỡ băng trên địch gần nhất.',
  'Tinh thể nở, đóng băng cả cụm.',
  'Chắn đòn cho người dẫn và làm đông một địch.');
 kit(E,2,'Tro','#ff743d',[4.6,8],[18,29],
  'Sau ba mũi bắn, tàn than bám địch và cháy hai nhịp.',
  'Cứ ba mũi, thiêu thêm hai lần.',
  'Găm lông phượng rồi thiêu mục tiêu ba nhịp.',
  'Bùng lửa ở điểm đáp rồi lan sang địch xung quanh.',
  'Lướt để lại than hồng trên địch sát bên.',
  'Trỗi dậy, hồi 12 máu và đốt địch quanh Linh.',
  'Cánh lửa thiêu hai mục tiêu.');
 kit(F,2,'Điện','#69dbf8',[4.5,8.1],[19,29],
  'Mỗi mũi thứ ba truyền điện sang một kẻ đứng gần.',
  'Mũi thứ ba bật tia điện sang mục tiêu kế bên.',
  'Giật tối đa ba kẻ nối nhau, làm choáng kẻ cuối.',
  'Hồ quang nối năm địch. Nếu chỉ có một, sét giáng hai lần.',
  'Tách sét, hồi 5 năng lượng và giật địch sát bên.',
  'Tích điện, hồi 24 năng lượng và gây choáng.',
  'Giăng lưới điện làm choáng ba kẻ gần đội.');
 kit(H,2,'Miện','#ffd36d',[5,8.8],[19,32],
  'Cứ ba mũi bắn, Linh được bảo vệ trong thoáng chốc.',
  'Mũi thứ ba dựng khiên trong 0,6 giây.',
  'Ghim mục tiêu tại thềm ngọc và đánh dấu.',
  'Mưa tên trút ba đợt xuống cùng một vùng.',
  'Đổi ngôi, khóa chân kẻ đuổi gần nhất.',
  'Đăng quang, dựng khiên và đánh dấu ba địch.',
  'Phủ trướng che người dẫn trong 2 giây.');
 kit(L,2,'Trăng','#c3a3ee',[4.9,8.4],[19,29],
  'Mỗi mũi thứ ba vọng lại từ phía bên kia mục tiêu.',
  'Ba mũi gọi một mũi tên vọng.',
  'Bóng nguyệt chém lúc đi và quay về cắt lần nữa.',
  'Hai liềm quét một vùng. Mỗi lượt trúng hồi 7 máu.',
  'Khuyết bóng, kéo dài bất tử khi lướt.',
  'Trăng lên, hồi máu và năng lượng.',
  'Màn trăng trả 18 năng lượng cho người dẫn.');
 kit(T,3,'Cánh','#e7c279',[4.8,7.7],[18,27],
  'Ba lượt dao gọi một cánh én trở về, hồi máu cho Thiện.',
  'Dao thứ ba quay về đánh thêm và hồi 4 máu.',
  'Nấp sau cánh hoa, phóng dao đánh dấu mục tiêu.',
  'Hai én cắt hai lượt. Một kẻ đứng riêng chịu cả hai cánh.',
  'Nghiêng cánh, đánh dấu kẻ áp sát.',
  'Én về tổ, hồi máu và phóng dao vào hai địch.',
  'Mưa dao trúng ba mục tiêu quanh người dẫn.');
 kit(J,3,'Âm','#54d7fe',[4.4,8.3],[18,30],
  'Cứ ba lượt dao, Thiện rút ngắn hồi lướt và lấy lại sức.',
  'Lượt thứ ba hồi ngay lướt và 6 năng lượng.',
  'Nén âm làm choáng và đánh dấu mục tiêu.',
  'Sóng xung kích xé qua đám địch trong một hình quạt.',
  'Phá gió, gây sát thương khi lướt sát địch.',
  'Lên tầng mây, hồi ngay lướt và 22 năng lượng.',
  'Phi đội quét ba địch và gây choáng.');
 kit(K,4,'Hồn','#ff85ce',[5.2,8.7],[20,32],
  'Cứ ba lần thả bướm, đèn chạm hai địch và hồi máu.',
  'Bướm thứ ba đánh dấu hai địch, hồi 3 máu.',
  'Châm đèn trên ba mục tiêu, để lại dấu dẫn hồn.',
  'Đèn nở hai nhịp. Mỗi địch có dấu trả thêm máu cho Khang.',
  'Xuyên màn tro, địch gần nhất bị choáng.',
  'Khai đăng, hồi máu và gieo dấu lên địch gần.',
  'Hương dẫn lối, hồi máu và đánh dấu cả cụm.');
 kit(S,5,'Bạc','#a4d4e9',[4.7,8.2],[19,30],
  'Ba lượt bắn để nọc bạc cắn thêm một nhịp.',
  'Lượt thứ ba gây độc, nọc phát tác sau nửa giây.',
  'Ẩn vảy chắn đòn, nanh bạc cắn kẻ gần nhất.',
  'Siết tối đa ba địch. Địch đứng riêng chịu hai lần siết.',
  'Rẽ bóng, giấu mình thêm một nhịp.',
  'Lột bạc, hồi 10 máu và dựng khiên.',
  'Khóa nanh ghìm địch gần nhất và trả 8 năng lượng.');
 const info=id=>kits.get(id)||G.Q27Skins?.kit(id,-1);
 function spec(i,j,id,native){
  const k=info(id);
  if(!k||k.i!==i||(j!==0&&j!==1)||native?.locked)return native;
  return {...native,style18:id,name:G.Q16FX.name(id,i,j?'ult':'skill'),desc:j?k.ult:k.skill,
   cost:k.cost[j],cd:k.cd[j],cycle:false,sample:null};
 }
 // Delays run on game time only and reference the original actor/room.
 // Never resolve a mark or an echo against a replacement spawn.
 let state=null;
 const reset=()=>{state=null};
 const live=()=>typeof mode!=='undefined'&&mode==='play'&&player&&party?.[active]?.hp>0;
 const pos=e=>({x:e.x,y:e.y});
 function session(){
  if(!live())return null;
  if(!state||state.actor!==player||state.lead!==active||state.room!==enemies)
   state={actor:player,lead:active,room:enemies,clock:0,aim:null,chain:[],jobs:[],count:0,key:null};
  return state;
 }
 const after=(delay,fn)=>state.jobs.push({at:state.clock+delay,fn});
 function advance(dt){
  const s=state;
  if(!s||!live()||s!==session()||!(dt>0))return;
  s.clock+=dt;
  if(!s.jobs.length)return;
  const due=s.jobs.filter(a=>a.at<=s.clock);
  if(!due.length)return;
  s.jobs=s.jobs.filter(a=>a.at>s.clock);
  for(const a of due)if(state===s&&live())a.fn();
 }
 const valid=e=>e&&!e.dead&&!e.hide&&!e.lwSpawn&&e.hp>0&&!e.c80?.buried&&
  (e===boss||enemies.includes(e)||e===G.Q64Meteor?.state?.entity);
 const near=(origin,r)=>targets(origin,r).filter(valid);
 const mark=(e,t=3)=>{if(valid(e))e.marked=Math.max(e.marked||0,t)};
 const hold=(e,t,frost=false)=>{
  if(!valid(e))return;
  const span=e===boss||e.ar||e.dem!=null||e.meteor64?Math.min(.37,t):t;
  e.stun=Math.max(e.stun||0,span);
  if(frost){e.frozen=Math.max(e.frozen||0,span);e.he30=null}
 };
 const heal=n=>{const a=party[active];a.hp=Math.min(a.maxhp,a.hp+n)};
 const energy=n=>{const a=party[active];a.energy=Math.min(100,a.energy+n)};
 const ward=t=>{shield=Math.max(shield||0,t)};
 const dodge=t=>{player.inv=Math.max(player.inv||0,t)};
 function power(i){return (party[i]?.atk||chars[i].atk)*(over>0&&i===active?1.22:1)}
 function strike(e,n,own=false){
  if(!live()||!valid(e)||!Number.isFinite(n)||n<=0)return false;
  const damage=Math.max(1,Math.round(n));
  const hp=e.hp;
  if(e===boss)hitBoss(damage,own);else hitEnemy(e,damage,own);
  return hp>e.hp;
 }
 function dot(e,n,count,interval){
  for(let k=1;k<=count;k++)after(k*interval,()=>strike(e,n));
 }
 function breakIce(e,n,own=false){
  const frozen=e.frozen>0;
  if(frozen)e.frozen=0;
  strike(e,n*(frozen?1.45:1),own);
 }
 function links(first,total){
  const row=[first];
  while(row.length<total){
   const next=near(row[row.length-1],160).find(e=>!row.includes(e));
   if(!next)break;
   row.push(next);
  }
  return row;
 }
 function cast(i,j,skill,spend){
  if(G.Q27Skins?.has(skill?.style18))return G.Q27Skins.cast(i,j,skill,spend);
  const k=info(skill?.style18),s=session();
  if(!s||!k||i!==active||k.i!==i||skill.locked||(j!==0&&j!==1)||typeof spend!=='function')return false;
  const group=near(player,j?360:285),first=group[0];
  if(!first){toast('LẠI GẦN DỊ THỂ');return false}
  const id=k.id,at=pos(first),origin=pos(player),base=power(i),hit=(e,m)=>strike(e,base*m,true);
  const row=id===F?links(first,j?5:3):group.slice(0,3);
  s.aim=at;s.chain=row.slice(1).map(pos);s.until=s.clock+1.5;
  player.face=IX*(at.x-origin.x)+IY*(at.y-origin.y)<0?-1:1;
  spend();
  if(id===T&&!j)dodge(.75);
  if(id===S&&!j)ward(1.5);
  const delay=j?.36:.23;
  after(delay,()=>{
   const zone=r=>near(at,r);
   if(!j){
    switch(id){
     case A:for(const e of zone(140)){hit(e,1.16);mark(e,4)}break;
     case B:for(const e of zone(130))hit(e,1.24);heal(9);break;
     case C:row.slice(0,2).forEach((e,n)=>{hit(e,n?1.15:1.58);if(n)mark(e)});break;
     case D:for(const e of zone(120)){hit(e,1.12);hold(e,1.8,true)}break;
     case E:hit(first,1.14);dot(first,.37,3,.42);break;
     case F:row.forEach((e,n)=>hit(e,1.3-.17*n));hold(row[row.length-1],1.05);break;
     case H:hit(first,1.38);hold(first,1.9);mark(first,4);break;
     case L:hit(first,1.04);after(.32,()=>strike(first,base*.95));break;
     case T:hit(first,1.54);mark(first,4);break;
     case J:hit(first,1.47);mark(first,3.8);hold(first,1.3);break;
     case K:row.forEach(e=>{hit(e,1.08);mark(e,5)});break;
     case S:hit(first,1.67);break;
    }
   }else{
    switch(id){
     case A:case H:{
      const radius=id===A?145:172;
      const pulse=n=>{for(const e of zone(radius)){
       strike(e,base*(id===A?.72:.83),n===0);
       if(n===2&&id===A)hold(e,.85);
      }};
      pulse(0);after(.22,()=>pulse(1));after(.44,()=>pulse(2));break;
     }
     case B:for(const e of zone(166)){hit(e,1.87);hold(e,1.6)}
      heal(6);after(.43,()=>heal(6));after(.86,()=>heal(6));break;
     case C:for(let n=0;n<3;n++){
      const e=row[n%row.length],stamp=()=>strike(e,base*(row.length===1?1.02:1.41),n<row.length);
      if(n)after(.18*n,stamp);else stamp();
     }break;
     case D:for(const e of zone(182))breakIce(e,base*2.05,true);break;
     case E:hit(first,1.86);after(.29,()=>{for(const e of zone(168)){
      strike(e,base*.87);dot(e,base*.32,2,.41);
     }});break;
     case F:row.forEach((e,n)=>{
      const arc=()=>{hit(e,2.3-.21*n);hold(e,.55)};
      if(n)after(.095*n,arc);else arc();
     });if(row.length===1)after(.24,()=>strike(first,base*.88));break;
     case L:{
      const sweep=own=>{const foes=zone(150);if(foes.length)heal(7);
       for(const e of foes)strike(e,base*1.17,own)};
      sweep(true);after(.34,()=>sweep(false));break;
     }
     case T:for(let n=0;n<2;n++){
      const e=row[n%row.length],mult=row.length===1?.75:1.15;
      hit(e,mult);after(.32,()=>strike(e,base*mult));
     }break;
     case J:{
      const ux=at.x-origin.x,uy=at.y-origin.y,d=Math.hypot(ux,uy);
      for(const e of group){
       const vx=e.x-origin.x,vy=e.y-origin.y;
       if(e===first||ux*vx+uy*vy>=.63*d*Math.hypot(vx,vy)){hit(e,e===first?2.69:1.86);hold(e,.62)}
      }break;
     }
     case K:{
      const foes=zone(192);
      heal(Math.min(23,5+foes.filter(e=>e.marked>0).length*6));
      for(const e of foes)hit(e,1.3);
      after(.37,()=>{for(const e of zone(192))strike(e,base*1.05)});break;
     }
     case S:for(const e of row){hit(e,2.1);hold(e,1.75)}
      if(row.length===1)after(.39,()=>strike(first,base*1.12));break;
    }
   }
  });
  return true;
 }
 // Passive perks are attached to confirmed gameplay actions, not preview
 // poses. Supports augment their native assist without touching its cooldown.
 function onAction(e,id){
  const k=info(id);
  if(!k||k.i!==e?.i||!live()||(e.kind!=='support'&&e.i!==active))return;
  const s=session(),n=power(k.i),hit=(a,m)=>strike(a,n*m);
  if(e.kind==='attack'){
   if(s.key!==id){s.key=id;s.count=0}
   if(++s.count%3)return;
   const list=near(player,276),a=list[0];
   if(!a)return;
   switch(id){
    case A:mark(a,4);break;
    case B:heal(4);break;
    case C:hit(list.reduce((b,v)=>b.hp>v.hp?b:v),.62);break;
    case D:hold(a,.82,true);break;
    case E:dot(a,n*.24,2,.38);break;
    case F:hit(near(a,165).find(x=>x!==a),.74);break;
    case H:ward(.6);break;
    case L:after(.21,()=>hit(a,.58));break;
    case T:after(.27,()=>{if(hit(a,.46))heal(4)});break;
    case J:dashCD=0;energy(6);break;
    case K:list.slice(0,2).forEach(x=>mark(x));heal(3);break;
    case S:after(.5,()=>hit(a,.84));break;
   }
  }else if(e.kind==='dash'){
   const a=near(player,138)[0];
   switch(id){
    case A:energy(6);break;
    case B:ward(.55);break;
    case C:hold(a,.46);break;
    case D:if(a?.frozen>0)breakIce(a,n*.51);break;
    case E:if(a)dot(a,n*.23,2,.38);break;
    case F:energy(5);hit(a,.41);break;
    case H:hold(a,.71);break;
    case L:dodge(.47);break;
    case T:mark(a);break;
    case J:hit(a,.73);break;
    case K:hold(a,.68);break;
    case S:dodge(.42);break;
   }
  }else if(e.kind==='evolve'){
   const list=near(player,192);
   switch(id){
    case A:list.forEach(x=>mark(x,5));break;
    case B:heal(14);ward(2);break;
    case C:list.forEach(x=>hit(x,1.07));break;
    case D:list.forEach(x=>hold(x,1.53,true));break;
    case E:heal(12);list.forEach(x=>dot(x,n*.32,3,.36));break;
    case F:energy(24);list.forEach(x=>hold(x,.84));break;
    case H:ward(2.2);list.slice(0,3).forEach(x=>mark(x,4));break;
    case L:heal(12);energy(18);break;
    case T:heal(10);list.slice(0,2).forEach(x=>hit(x,1));break;
    case J:dashCD=0;energy(22);break;
    case K:heal(10);list.forEach(x=>mark(x,4));break;
    case S:heal(10);ward(1.8);break;
   }
  }else if(e.kind==='support'){
   const list=near(player,299),a=list[0];
   switch(id){
    case A:list.slice(0,2).forEach(x=>mark(x,4));break;
    case B:heal(12);break;
    case C:if(a){const big=list.reduce((b,v)=>b.hp>v.hp?b:v);mark(big);hit(big,.78)}break;
    case D:ward(1.3);hold(a,.96,true);break;
    case E:list.slice(0,2).forEach(x=>dot(x,n*.37,3,.34));break;
    case F:list.slice(0,3).forEach(x=>hold(x,.84));break;
    case H:ward(2);break;
    case L:energy(18);break;
    case T:list.slice(0,3).forEach(x=>hit(x,.81));break;
    case J:list.slice(0,3).forEach(x=>{hit(x,.62);hold(x,.7)});break;
    case K:heal(8);list.forEach(x=>mark(x));break;
    case S:hold(a,1.5);energy(8);break;
   }
  }
 }
 const aim=()=>state?.clock<state?.until?state.aim:typeof player==='undefined'?null:player;
 const chain=()=>state?.clock<state?.until?state.chain:[];
 G.Q18Crew=Object.freeze({info,spec,cast,onAction,advance,reset,aim,chain});
})();
