/* QUẬN 444 — deterministic score duel rules, data and balance (no DOM/audio). */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Q444Rules=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const C=(id,name,elements,origin,kind,atk,def,cost,rarity,art,effect,desc,code)=>({id,name,elements,origin,kind,atk,def,cost,rarity,art,effect,desc,code:code||'Q444-'+id.toUpperCase(),power:Math.round(atk/500)});
const cards=[
 C('duy','Quái! Lê Duy',['Máu','Sắt'],'Đội 444','Thám hiểm',2350,1450,4,'A','duy-face','duy','Đột kích: +350 ATK nếu lá trước cùng đội.'),
 C('dung','Khứa Dũng',['Điện','Ảnh'],'Đội 444','Thám hiểm',1350,1750,2,'B','dung-face','dung','Ghi hình: +300 sức nếu đối thủ có hệ Bóng.'),
 C('linh','Phương Linh',['Tinh thể'],'Đội 444','Thám hiểm',1700,2150,3,'B','linh-face','linh','Thạch Anh: khi phòng thủ, +350 DEF.'),
 C('gac','Kẻ Gác Cầu',['Sắt','Bóng'],'Cầu Cong Xương','Quái thể',2550,1250,5,'A','m037','gac','Vật chứng: có thẻ Máu hoặc Sắt trong 2 lượt trước, +500 ATK; giảm 300 phạt Dấu Máu.','Q444-M037'),
 C('bo','Kẻ Bò Hầm B',['Bóng','Ô nhiễm'],'Ống cống','Quái thể',1450,1300,2,'B','m112','bo','Lẩn trốn khi thủ: miễn phạt từ hiệu ứng; phục kích sau lượt thủ: +500 ATK.','Q444-M112'),
 C('cot','Cột Mặt',['Ảnh','Hư Không'],'Ống cống','Ký sinh',1750,2550,4,'A','m127','cot','Nhân bản: để lại Dấu Mặt, +500 DEF cho lượt thủ kế tiếp.','Q444-M127'),
 C('loc','Lộc Thủy',['Thủy','Sắt'],'Kênh/Sông','Thú',2350,1800,4,'A','m136','loc','Ngập lụt: +800 ATK khi lãnh địa Kênh/Sông; +300 nếu đổi thế đánh.','Q444-M136'),
 C('hoa','Hoa Huyết',['Máu','Ô nhiễm'],'Khu D','Đặc biệt',2950,2350,6,'S','m150','hoa','Nở rộ: trừ 900 DEF khi địch phòng thủ; Hiến tế: thêm 1 EN để tăng 600 ATK.','Q444-M150'),
 C('sat','Mảnh Sắt Sống',['Sắt'],'Ống cống','Vật chứng',1550,2300,3,'A','duy-idle','sat','Gia cố: +400 DEF nếu lá trước cùng hệ Sắt.'),
 C('bao','Bào Tử B3',['Ô nhiễm'],'Ống cống','Ký sinh',1200,1650,2,'B','crawler','bao','Lây lan: +400 sức nếu trước đó có dị thể Ống cống.'),
 C('mom','Mồm Cống',['Máu','Ô nhiễm'],'Ống cống','Boss',3100,2450,7,'S','boss','mom','Áp suất: +500 ATK nếu có đồng nguồn gốc trong hai lá trước.'),
 C('trang','Thạch Anh Trắng',['Tinh thể'],'Đội 444','Vật chứng',1250,2550,4,'A','linh-evo-face','trang','Kết tinh: +400 DEF khi phòng thủ trước Máu.'),
 C('kinh','Mai Kính Gỉ',['Điện','Sắt'],'Kính Gỉ','Thám hiểm',2100,1950,4,'A','npc-mai','kinh','Đọc trận: +350 sức sau một lượt thua.'),
 C('song','Nhiễu Tần Số',['Điện','Hư Không'],'Vũ trụ','Tín hiệu',1900,1300,3,'B','dung-evo-face','song','Tần số cộng hưởng: +500 ATK với lá trước nguồn Vũ trụ.'),
 C('meo','Bóng Rơi',['Bóng','Hư Không'],'Vũ trụ','Dị thể',2450,1500,4,'A','crawler','meo','Mất tín hiệu: +350 ATK khi đối thủ dùng Điện.'),
 C('kim','Kim Tuyến',['Sắt','Điện'],'Bến hàng 7','Xạ thủ',2200,1250,4,'A','q444/foe-kim','kim','Ngắm chuẩn: +450 ATK khi địch dùng thế thủ.','Q444-M201'),
 C('vo','Vồ Mái Tôn',['Máu','Bóng'],'Chợ đêm','Dị thể',2000,1500,3,'B','q444/foe-vo','vo','Vồ mồi: +450 ATK nếu lá trước là thẻ thủ.','Q444-M202'),
 C('mai','Mai Sắt',['Sắt','Tinh thể'],'Bến hàng 7','Hộ giáp',1450,2650,4,'A','q444/foe-mai','mai','Khóa giáp: +450 DEF sau thẻ Sắt.','Q444-M203'),
 C('nhieu','Sứa Nhiễu',['Điện','Hư Không'],'Chợ đêm','Ký sinh',1750,1850,3,'B','q444/foe-nhieu','nhieu','Rối sóng: +400 sức nếu địch dùng Điện hoặc Ảnh.','Q444-M204'),
 C('an','Tiến sĩ An',['Ảnh','Tinh thể'],'Đội 444','Hỗ trợ',1000,1950,2,'B','npc-an','an','Phân tích: +350 DEF khi địch là Ký sinh; tạo liên kết đội.')
];
const byId=Object.fromEntries(cards.map(c=>[c.id,c]));
const beats={'Máu':['Sắt'],'Sắt':['Điện'],'Điện':['Máu'],'Ảnh':['Bóng'],'Bóng':['Tinh thể'],'Tinh thể':['Ảnh'],'Ô nhiễm':['Thủy'],'Thủy':['Hư Không'],'Hư Không':['Ô nhiễm']};
const terrains=['Đô thị','Ống cống','Kênh/Sông','Vũ trụ','Chợ đêm','Bến hàng 7'];
const loaners=['bo','bao','sat','cot','gac','an','song','meo'];
const roundMax=5, cap=9, startEnergy=5, regen=3;
const uniq=xs=>[...new Set(xs)].filter(id=>byId[id]);
function has(c,es){return es.some(x=>c.elements.includes(x))}
function beatsCard(a,b){return a.elements.some(e=>(beats[e]||[]).some(x=>b.elements.includes(x)))}
function share(a,b){return a.elements.some(e=>b.elements.includes(e))}
function normalizeDeck(ids){const own=uniq(ids||[]).slice(0,8);const fill=loaners.filter(id=>!own.includes(id));return [...own,...fill.slice(0,Math.max(0,6-own.length))]}
function prepDeck(owned,chosen){const own=uniq(owned||[]);const desired=uniq(chosen||own).filter(id=>own.includes(id)).slice(0,8);return normalizeDeck(desired)}
function side(ids){return {hand:ids.slice(),energy:startEnergy,points:0,history:[],mask:false,lastLost:false}}
function makeMatch(owned,chosen,terrain='Đô thị',enemyIds=null){
 const p=prepDeck(owned,chosen),enemy=normalizeDeck(enemyIds||(terrain==='Chợ đêm'?['kinh','vo','nhieu','bo','hoa','an','mai']:terrain==='Bến hàng 7'?['kim','mai','sat','loc','nhieu','gac','kinh']:['kinh','bo','bao','gac','cot','hoa','loc']));
 return {turn:1,max:roundMax,terrain:terrains.includes(terrain)?terrain:terrains[0],p:side(p),e:side(enemy),log:[],finished:false,loans:p.filter(id=>!owned.includes(id)),plan:null};
}
function legal(s,id,stance,extra=false){return !!byId[id]&&s.hand.includes(id)&&['attack','guard'].includes(stance)&&(!extra||(id==='hoa'&&stance==='attack'))&&s.energy>=byId[id].cost+(extra?1:0)}
function calculate(c,stance,other,otherStance,s,terrain,extra=false){
 const prev=s.history.slice(-2).filter(h=>h.id).map(h=>byId[h.id]);const last=s.history[s.history.length-1];
 let value=stance==='attack'?c.atk:c.def,notes=[],protectedGuard=c.id==='bo'&&stance==='guard';
 const add=(n,reason)=>{value+=n;notes.push(reason+' '+(n>=0?'+':'')+n)};
 if(other&&beatsCard(c,other)&&!beatsCard(other,c))add(450,'Khắc hệ');
 if(prev.some(p=>share(c,p)))add(350,'Cộng hưởng hệ');
 if(prev.some(p=>p.origin===c.origin))add(300,'Cùng nguồn gốc');
 if(terrain===c.origin||terrain==='Đô thị'&&['Đội 444','Cầu Cong Xương','Khu D','Kính Gỉ'].includes(c.origin))add(200,'Quen địa bàn');
 if(stance==='guard'&&otherStance==='attack')add(200,'Thế thủ');
 if(s.mask&&stance==='guard')add(500,'Dấu Mặt');
 switch(c.effect){
 case 'duy':if(stance==='attack'&&prev.some(p=>p.origin==='Đội 444'))add(350,'Đột kích');break;
 case 'dung':if(other&&has(other,['Bóng']))add(300,'Ghi hình');break;
 case 'linh':if(stance==='guard')add(350,'Thạch anh');break;
 case 'gac':if(stance==='attack'&&prev.some(p=>has(p,['Máu','Sắt'])))add(500,'Vật chứng');break;
 case 'bo':if(stance==='attack'&&last?.stance==='guard')add(500,'Phục kích');break;
 case 'loc':if(terrain==='Kênh/Sông'&&stance==='attack')add(800,'Ngập lụt');if(last?.stance&&stance!==last.stance)add(300,'Dòng chảy');break;
 case 'hoa':if(extra&&stance==='attack')add(600,'Hiến tế');break;
 case 'sat':if(stance==='guard'&&prev.some(p=>has(p,['Sắt'])))add(400,'Gia cố');break;
 case 'bao':if(prev.some(p=>p.origin==='Ống cống'))add(400,'Lây lan');break;
 case 'mom':if(stance==='attack'&&prev.some(p=>p.origin===c.origin))add(500,'Áp suất');break;
 case 'trang':if(stance==='guard'&&other&&has(other,['Máu']))add(400,'Kết tinh');break;
 case 'kinh':if(s.lastLost)add(350,'Đọc trận');break;
 case 'song':if(stance==='attack'&&prev.some(p=>p.origin==='Vũ trụ'))add(500,'Cộng hưởng');break;
 case 'meo':if(stance==='attack'&&other&&has(other,['Điện']))add(350,'Mất tín hiệu');break;
 case 'kim':if(stance==='attack'&&otherStance==='guard')add(450,'Ngắm chuẩn');break;
 case 'vo':if(stance==='attack'&&last?.stance==='guard')add(450,'Vồ mồi');break;
 case 'mai':if(stance==='guard'&&prev.some(p=>has(p,['Sắt'])))add(450,'Khóa giáp');break;
 case 'nhieu':if(other&&has(other,['Điện','Ảnh']))add(400,'Rối sóng');break;
 case 'an':if(stance==='guard'&&other?.kind==='Ký sinh')add(350,'Phân tích');break;
 }
 if(other?.effect==='hoa'&&stance==='guard'&&!protectedGuard)add(c.effect==='gac'?-600:-900,'Dấu Máu');
 return {value:Math.max(0,value),notes};
}
function aiPlan(m){
 if(m.plan)return m.plan;let opts=[];
 for(let id of m.e.hand)for(let stance of ['attack','guard'])for(let extra of [false,true])if(legal(m.e,id,stance,extra)){
 const c=byId[id],v=calculate(c,stance,null,null,m.e,m.terrain,extra).value;
 const costPenalty=m.turn<roundMax?(c.cost+(extra?1:0))*125:0;
 opts.push({id,stance,extra,estimate:v-costPenalty});
 }
 opts.sort((a,b)=>b.estimate-a.estimate||a.id.localeCompare(b.id)||a.stance.localeCompare(b.stance));
 m.plan=opts[0]||{id:null,stance:'pass',extra:false};return m.plan;
}
function commitSide(s,id,stance,extra,lost){if(id){s.hand.splice(s.hand.indexOf(id),1);s.energy-=byId[id].cost+(extra?1:0);if(s.mask&&stance==='guard')s.mask=false;if(byId[id].effect==='cot')s.mask=true}s.history.push({id:id||null,stance});s.lastLost=lost}
function resolve(m,id,stance='attack',extra=false){
 if(!m||m.finished||!(id==null?stance==='pass':legal(m.p,id,stance,extra)))return null;
 const e=aiPlan(m),a=id?byId[id]:null,b=e.id?byId[e.id]:null;
 const pa=a?calculate(a,stance,b,e.stance,m.p,m.terrain,extra):{value:0,notes:[]};
 const pb=b?calculate(b,e.stance,a,stance,m.e,m.terrain,e.extra):{value:0,notes:[]};
 const winner=pa.value>pb.value?'p':pb.value>pa.value?'e':'tie';if(winner!=='tie')m[winner].points++;
 commitSide(m.p,id,stance,extra,winner==='e');commitSide(m.e,e.id,e.stance,e.extra,winner==='p');
 const result={turn:m.turn,a:a?.id||null,b:b?.id||null,stance,otherStance:e.stance,pa,pb,winner};
 m.log.push(result);m.plan=null;if(m.turn>=m.max)m.finished=true;else{m.turn++;m.p.energy=Math.min(cap,m.p.energy+regen);m.e.energy=Math.min(cap,m.e.energy+regen)}return result;
}
return {cards,byId,beats,terrains,makeMatch,prepDeck,legal,calculate,aiPlan,resolve,roundMax,cap,startEnergy,regen,share,beatsCard};
});
