// QUẬN 444 · Mùa nước nổi. Room IDs stay separate from song chapters and story maps.
(()=>{
 'use strict';
 const G=globalThis;
 const maps={
  phao81:{name:'BẾN PHÀ TRIỀU CƯỜNG',short:'Bến Phà',zone:3,kinds:['container','warehouse'],action:'dash',
   air:'Triều cường',tip:'Nước đẩy xuống bờ. Lướt qua vệt sóng, dụ quái trôi theo.',line:'Phà nghỉ rồi. Sao dây neo còn kéo?'},
  mai81:{name:'SÂN THƯỢNG GIÓ CHƯỚNG',short:'Sân Thượng',zone:0,kinds:['tower','power'],action:'dash',
   air:'Gió chướng',tip:'Chạy xuôi mũi tên để tăng tốc. Lướt ngược gió để vượt qua.',line:'Coi chừng dây diều quay lại!'},
  cho81:{name:'CHỢ MƯA ĐÈN',short:'Chợ Mưa Đèn',zone:2,kinds:['stall','hall'],action:'arc',
   air:'Mưa dông',tip:'Vũng nước chớp vàng sắp giật điện. Dụ quái vào rồi nhảy ra.',line:'Mưa lớn rồi. Ai còn cắm điện vậy?'},
  lo81:{name:'LÒ ĐÚC TÔN ĐẢN',short:'Lò Đúc',zone:3,kinds:['warehouse','power'],action:'frost',
   air:'Gió lò',tip:'Tránh miệng lò đỏ. Đứng lên vỉ nguội màu xanh để hồi EN.',line:'Tắt lò rồi. Bên trong vẫn có tiếng đập.'},
  rap88:{name:'RẠP BÓNG VĨNH HỘI',short:'Rạp Vĩnh Hội',zone:0,kinds:['rap88A','rap88B'],action:'lookout',
   field88:true,facade88:0,weather:'rain',air:'Mưa ngoài rạp',
   tip:'Dụ quái vào luồng đèn chiếu. Mục tiêu bị đánh dấu nhận thêm 25% sát thương.',
   line:'Suất cuối hết lâu rồi. Ai còn ngồi ở hàng ghế đầu?'},
  lan88:{name:'LÒ LÂN XÓM CHIẾU',short:'Lò Lân Xóm Chiếu',zone:2,kinds:['lan88A','lan88B'],action:'aid',
   field88:true,facade88:1,weather:'heat',air:'Hơi nóng lò lân',
   tip:'Bước lên mặt trống để đẩy lùi và làm choáng quái ở gần.',
   line:'Đừng quay lưng. Cái đầu lân vừa chớp mắt.'},
  da88:{name:'XƯỞNG ĐÁ CÂY',short:'Xưởng Đá Cây',zone:3,kinds:['da88A','da88B'],action:'dash',
   field88:true,facade88:2,weather:'fog',air:'Sương lạnh',
   tip:'Viền vàng báo sắp phun lạnh. Nhảy hoặc lướt qua, dụ quái vào vỉ đá.',
   line:'Trong cây đá đó có người đang gõ cửa.'},
  bong88:{name:'SÂN RỔ CHÂN CẦU',short:'Sân Rổ Chân Cầu',zone:0,kinds:['bong88A','bong88B'],action:'echo',
   field88:true,facade88:3,weather:'dawn',air:'Hửng sáng dưới cầu',
   tip:'Băng qua vạch tiếp sức để hồi lượt lướt và nhận 18 năng lượng.',
   line:'Sân trống trơn. Tiếng banh dội từ dưới mặt đường!'}
 };
 const sewer={name:'CỐNG NGẦM B3',short:'Cống B3',zone:1,air:'Nước rác',tip:'Bãi rác làm chậm bước. Nhảy hoặc lướt qua, dụ quái sa chân.'};
 const drains=['ong','bom','loc','nap'];
 const terrain=id=>maps[id]||(drains.includes(id)?sewer:null);
 for(const [id,m] of Object.entries(maps)){
  Q4_THEMES[id]={name:m.name,zone:m.zone,z:0,tiles:Q4_THEMES[['san','ong','cho','ray'][m.zone]].tiles};
 }
 const list=[
  ['rac81','Cua Rác','ong',65,'#c4ed73'],['hut81','Đỉa Hút','ong',45,'#68e8ed'],
  ['neo81','Mỏ Neo','phao81',70,'#ffaf67'],['luoi81','Chài Rách','phao81',52,'#6cf7dc'],
  ['dieu81','Diều Đứt','mai81',45,'#ff896a'],['loa81','Loa Phường','mai81',52,'#ffdc86'],
  ['sac81','Bình Ắc Quy','cho81',63,'#ffdc57'],['cau81','Cầu Chì','cho81',49,'#f5a7ff'],
  ['xi81','Xỉ Lò','lo81',68,'#ff9160'],['ren81','Búa Rèn','lo81',71,'#ffbd70']
 ].map(([id,name,theme,hp,color])=>({id,name,theme,hp,color,rank:'F',place:terrain(theme).name}));
 const byId=Object.fromEntries(list.map(m=>[m.id,m]));
 for(const {id,hp,name} of list)Q4_EN[id]={hp,name};
 const ordinary=c=>c&&c.mission80&&!c.boss&&!q4StoryRoute(c)&&!G.Q72Life?.guidedHunt?.()&&
   !G.Q80Training?.active&&!G.Q59Tap?.active&&!G.Q444StreetHub?.active;
 // Each district rotates independently. An unseen new street comes before
 // older stops, then each one goes to the back on display or on a detour.
 const queues=new Map(),local=new WeakSet();
 for(const [id,m] of Object.entries(maps)){
  if(!queues.has(m.zone))queues.set(m.zone,[]);
  queues.get(m.zone).push(id);
 }
 for(const q of queues.values())q.sort((a,b)=>Number(!!maps[b].field88)-Number(!!maps[a].field88));
 let seeded=false;
 function rotate(id){
  const queue=queues.get(maps[id]?.zone);if(!queue)return;
  const i=queue.indexOf(id);
  if(i!==-1)queue.push(...queue.splice(i,1));
 }
 function locations(offers,history){
  if(!Array.isArray(offers))return;
  if(!seeded){
   for(const row of (history||[]).slice().reverse())if(Array.isArray(row.maps))row.maps.forEach(rotate);
   // Leave a turn to the original procedural first room in each district.
   for(const q of queues.values())q.push(null);
   seeded=true;
  }
  const options=offers.filter(c=>ordinary(c)&&c.zone!==1);
  const reserved=options.map(c=>c.street81).filter(Boolean);
  for(const c of options){
   if(c.street81||local.has(c))continue;
   if(reserved.length>=2)break;
   const queue=queues.get(c.zone);if(!queue)continue;
   if(queue[0]===null){queue.push(queue.shift());local.add(c);continue}
   const theme=queue.find(id=>id&&!reserved.includes(id));
   if(!theme)continue;
   c.street81=theme;c.condition=maps[theme].air;
   reserved.push(theme);rotate(theme);
  }
 }
 function featured(c){
  const m=maps[c?.street81];
  return m&&m.zone===c.zone&&ordinary(c)?m:null;
 }
 // Campaign, training and boss selectors continue using the original theme lists.
 function apply(c,plan){
  const m=featured(c);
  if(!m||!plan?.length||plan[0].special||plan[0].relay||plan[0].practice||plan[0].boss||plan[0].dem||plan[0].song!=null)return plan;
  const s=plan[0];delete s.sg;
  Object.assign(s,{theme:c.street81,zone:m.zone,z:0,kinds:m.kinds.slice(),kiosk:null});
  return plan;
 }
 function populate(line,s,d,history){
  const m=terrain(s.theme);
  if(!m||!ordinary(ldContract)||s.boss||s.special||s.practice||s.relay||s.sg||s.dem||s.song!=null)return;
  const record=history[0],id=m===sewer?'ong':s.theme;
  (record.maps??=[]).push(id);
  rotate(id);
  // Keep the advertised specialist pair and any required infection victim.
  const from=!s.i&&d.first?2:0,slots=[];
  for(let i=from;i<line.length;i++)if(line[i]!=='zombie64')slots.push(i);
  if(!slots.length)return;
  const choices=list.filter(x=>x.theme===id);
  // Keep the native district wave on streets without their own pair.
  if(choices.length<2)return;
  const recent=history.flatMap(row=>row.locals||[]).find(x=>choices.some(m=>m.id===x));
  const first=recent?choices.findIndex(x=>x.id!==recent):Math.floor(q4R()*2);
  function place(slot,i){
   line[slot]=choices[i].id;
   (record.locals??=[]).push(line[slot]);
  }
  place(slots[0],first);
  if(slots.length>=3)place(slots.at(-1),1-first);
 }
 G.Q81Atlas=Object.freeze({maps,list,byId,terrain,locations,apply,featured,populate,ordinary});
})();
