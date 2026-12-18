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
   air:'Gió lò',tip:'Tránh miệng lò đỏ. Đứng lên vỉ nguội màu xanh để hồi EN.',line:'Tắt lò rồi. Bên trong vẫn có tiếng đập.'}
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
 // Give the player a real destination to choose on the existing contract card.
 // Only tag ordinary offers. Keep one local contract and rotate on subsequent boards.
 let offset=0;
 function locations(offers,history){
  if(!Array.isArray(offers))return;
  const options=offers.filter(c=>ordinary(c)&&c.zone!==1);
  const last=(history||[]).flatMap(t=>t.maps||[]).slice(0,4),reserved=[];
  for(const c of options){
   if(c.street81){reserved.push(c.street81);continue}
   if(reserved.length>=2)break;
   const available=Object.keys(maps).filter(id=>maps[id].zone===c.zone&&!reserved.includes(id));
   if(!available.length)continue;
   const fresh=available.filter(id=>!last.includes(id));
   const pool=fresh.length?fresh:available;
   if(!fresh.length&&options.some(t=>t!==c&&Object.keys(maps).some(id=>maps[id].zone===t.zone&&!last.includes(id)&&!reserved.includes(id)))&&reserved.length)continue;
   const theme=pool.length===1?pool[0]:pool[offset++%pool.length];
   c.street81=theme;c.condition=maps[theme].air;
   reserved.push(theme);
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
  // Keep the advertised specialist pair and any required infection victim.
  const from=!s.i&&d.first?2:0,slots=[];
  for(let i=from;i<line.length;i++)if(line[i]!=='zombie64')slots.push(i);
  if(!slots.length)return;
  const choices=list.filter(x=>x.theme===id);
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
