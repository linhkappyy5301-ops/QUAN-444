// Quận 444 • 10.18. Duy's nine combat styles. The renderer never deals damage.
// Keep all costs and unlocks at q4Use; effects only follow a committed action.
(()=>{
'use strict';
const G=globalThis;
const H='hac-hoa',R='hip-hop',P='qua-tai',A='anh-hung',C='ben-cang',
 S='thien-menh-anh-hung',V='khong-ngay-tro-ve',F='bao-luc-va-nghe-thuat',X='xuan-ve';
const kits={};
function kit(id,label,max,color,cd,cost,passive,attack,skill,ult,dash,evolve,support){
 kits[id]=Object.freeze({id,label,max,color,cd,cost,passive,attack,skill,ult,dash,evolve,support});
}
kit(H,'Bóng',3,'#ff606c',[4.3,7.2],[18,26],
 'Để lại bóng bằng K hoặc U. Đánh từ hai phía để kẹp địch.',
 'Đòn thứ ba gọi bóng chém bồi và tích một bóng.',
 'Lách qua mục tiêu. Bóng đứng lại chém từ sau lưng.',
 'Gọi bóng chém nối tiếp. Mỗi bóng tích được thêm một nhát.',
 'Để bóng lại chỗ vừa đứng trong ba giây.',
 'Tích đủ ba bóng, tạo một phân thân tại chỗ.',
 'Bóng đánh dấu và chém lại địch sau một nhịp.');
kit(R,'Phách',4,'#ffbd53',[4.4,6.3],[17,24],
 'Gõ J theo nhịp sáng. Lỡ nhịp vẫn đánh được, mất chuỗi.',
 'Nối đòn cách nhau 0,28–0,65 giây để tích phách và hồi sức.',
 'Đĩa bay xuyên qua hàng địch rồi quay lại chỗ QUÁI! lêDUY.',
 'Ba nhịp trầm đẩy lùi. Đủ bốn phách, nhịp cuối gây choáng.',
 'Lướt đúng nhịp để tích phách và hồi năng lượng.',
 'Lấp đầy bốn phách và hồi 20 năng lượng.',
 'Tặng năng lượng và đẩy lùi địch áp sát.');
kit(P,'Áp suất',5,'#ff873e',[4.8,7.5],[20,28],
 'J và K nén hơi. Giữ nhiệt cho U lao xa hoặc xả hết bằng I.',
 'Mỗi cú trúng nén một nấc. Đầy áp suất, đòn đánh gây cháy.',
 'Tông xuyên hàng địch. Áp suất cao tăng quãng lao.',
 'Xả lò đốt mặt đất. Mỗi nấc áp suất thêm một đợt cháy.',
 'Nạp một nấc và phun hơi nóng dọc đường lướt.',
 'Nạp đầy lò, đốt cháy địch gần.',
 'Đốt địch quanh nhân vật chính trong hai giây.');
kit(A,'Hộ giáp',2,'#ffe496',[4.8,6.8],[16,25],
 'Bật U đón đòn. Phản đòn đúng lúc để nạp giáp cho I.',
 'Cú thứ ba nạp một giáp khi đánh trúng.',
 'Đỡ một đòn trong 1,2 giây và phản kích ngay khi đỡ được.',
 'Lao tới đấm văng. Nếu có giáp, nhận khiên chặn một đòn.',
 'Đỡ được một đòn ngay sau bước né.',
 'Nạp hai giáp và tạo khiên.',
 'Che cho người dẫn bằng khiên chặn một đòn.');
kit(C,'Con nước',3,'#72e2ff',[5.3,8.1],[21,28],
 'Dùng U gom cả bầy. Đặt xoáy nước dưới chân chúng bằng I.',
 'Đòn thứ ba kéo địch lại, dâng một con nước.',
 'Nước rút kéo cả bầy về một điểm trước mặt.',
 'Xoáy nước níu địch. Nước càng cao, hàm cá cắn càng rộng.',
 'Tăng mực nước và làm chậm địch ở điểm xuất phát.',
 'Triều lên hết mức, hút địch về phía QUÁI! lêDUY.',
 'Kéo địch vào tầm tay người dẫn.');
kit(S,'Sao',3,'#ffe88e',[4.9,8.8],[19,31],
 'Gắn sao lên địch bằng J và U. Sáu tay ưu tiên kẻ có sao.',
 'Cú thứ ba gắn sao lên mục tiêu, tối đa ba sao.',
 'Bổ xuống kẻ mạnh nhất, gắn sao cho địch quanh điểm đáp.',
 'Sáu quyền chia nhau truy đuổi địch có sao. Một địch ăn cả sáu.',
 'Đánh dấu kẻ gần nhất khi lướt.',
 'Gắn tối đa ba sao quanh QUÁI! lêDUY, tạo khiên.',
 'Đánh dấu ba mục tiêu để đồng đội gây thêm sát thương.');
kit(V,'Đói',3,'#b8f34b',[5.2,8.4],[21,30],
 'U kéo con mồi về. Nuôi cơn đói bằng J rồi dùng I hút máu.',
 'Tích đói khi đánh trúng. Cú thứ ba hút một ít máu.',
 'Quăng đuôi móc kẻ xa nhất. Gặp trùm, QUÁI! lêDUY tự lao tới.',
 'Cắn hai hàm. Càng đói càng hút nhiều máu khi cắn trúng.',
 'Gây chảy máu cho kẻ ở gần chỗ lướt đi.',
 'Đói tới cực điểm. Hồi máu theo số địch áp sát.',
 'Kéo con mồi xa nhất về cho đồng đội.');
kit(F,'Vết nhiệt',5,'#65ffec',[4.7,7.8],[20,29],
 'Tay đỏ khắc nhiệt. Tay xanh xuyên địch. Dùng I kích nổ.',
 'Đòn một khắc nhiệt, đòn hai xuyên giáp, đòn ba nổ chéo.',
 'Phóng plasma xuyên một đường, khắc nhiệt lên từng kẻ trúng.',
 'Kẹp hàm rồi kích nổ mọi vết nhiệt. Vụ nổ lan sang địch gần.',
 'Khắc nhiệt lên địch bên cạnh trước khi lướt.',
 'Đánh dấu năm mục tiêu gần nhất bằng nhiệt.',
 'Tách hai vuốt, gây bỏng và làm lộ điểm yếu.');
kit(X,'Cánh đào',5,'#ffb6d9',[4.1,7.9],[19,27],
 'Tích cánh bằng đòn trúng. Giữ đủ năm cánh để gọi bạch lang.',
 'Trúng địch nhận một cánh, cú cuối thêm một cánh.',
 'Rút kiếm lướt qua địch. Trúng nhiều kẻ tích nhiều cánh.',
 'Bạch lang vồ liên tiếp theo số cánh. Đủ năm, hồi ngay U.',
 'Né sát địch nhận một cánh.',
 'Khai hoa đủ năm cánh và hồi ngay U.',
 'Bạch lang vồ hai kẻ gần nhất, hồi máu cho người dẫn.');
const info=id=>kits[id]||G.Q27Skins?.kit(id,0)||null;
const current=j=>G.Q80Training?.active?'original':G.Q18Book?.id(0,j)??G.Q444Skins?.current;
const memory=new Map();
const stateKey=()=>kits[current()]?.id;
// A borrowed finisher is playable even if its usual opener is not equipped.
// Combo finishers and the first landed hit of U prime the borrowed resource.
function prime(e,source){
 const id=current(1);
 if(!kits[id]||id===source||id===current()||!alive(e))return;
 const saved=s;
 try{
  const dest=get(id);if(!dest)return;
  if(id===F||id===S)mark(e);
  else {gain();if(id===R)s.beat=s.t}
 }finally{s=saved}
}
const ready=()=>typeof mode!=='undefined'&&mode==='play'&&!!player&&party?.[active]?.hp>0;
const reduced=()=>!!(G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.body?.classList.contains('ui57-still'));
let s;
const pos=a=>({x:a.x,y:a.y});
function reset(){memory.clear();s=null}
function get(id=stateKey()){
 if(!id||!ready())return null;
 s=memory.get(id);
 if(!s||s.actor!==player||s.lead!==active){
  s={id,d:kits[id],actor:player,lead:active,t:0,n:0,marks:new Map(),jobs:[],rings:[],zones:[],travel:null,beat:-10,guard:0,clone:null,target:null,pose:null,last:0};memory.set(id,s);
 }
 return s;
}
function spec(j,native){
 const k=info(current(j));
 if(!k)return native;
 return {...native,name:G.Q16FX.name(k.id,0,j?'ult':'skill'),desc:j?k.ult:k.skill,cd:k.cd[j],cost:native.cost?k.cost[j]:0,style18:k.id,contact:{}};
}
const heavy=e=>e===boss||e?.dem!=null||e?.meteor64;
const alive=e=>e&&!e.dead&&!e.hide&&e.hp>0&&(e===boss||enemies.includes(e)||e===G.Q64Meteor?.state?.entity);
const foes=(o,r)=>targets(o,r).filter(e=>alive(e)&&!e.lwSpawn&&!e.c80?.buried);
const closest=(o,r)=>foes(o,r)[0];
const orient=(o,e)=>IX*(e.x-o.x)+IY*(e.y-o.y)<0?-1:1;
const atk=()=>party[0].atk;
const num=(e,n)=>G.Q4J?.num(e.x,e.y,(e.z||0)+84,n,s.d.color,true);
const cool=(j,k)=>{let a=G.Q444Next.state.cool;a[j]=Math.max(0,a[j]-k)};
function heal(n){
 const p=party[active];if(p.hp<=0)return;
 p.hp=Math.min(p.maxhp,p.hp+n);hudAt=0;
}
function energy(n){party[active].energy=Math.min(100,party[active].energy+n);hudAt=0}
function gain(n=1){s.n=Math.min(s.d.max,s.n+n)}
function spendGauge(){const n=s.n;s.n=0;return n}
function mark(e,limit=s.d.max){
 if(!alive(e))return;
 if(!s.marks.has(e)&&s.marks.size>=limit)s.marks.delete(s.marks.keys().next().value);
 s.marks.set(e,s.t+8);
}
function later(delay,fn,scope=null){
 s.jobs.push({at:s.t+delay,fn,scope});
}
function push(e,dest,strength,stop=0){
 if(heavy(e))return;
 const d=dist(e,dest)||1,k=strength>0?Math.min(strength,Math.max(0,d-stop)):strength;
 shift(e,(dest.x-e.x)*k/d,(dest.y-e.y)*k/d);
}
function shift(o,dx,dy){
 const steps=Math.ceil(Math.hypot(dx,dy)/6);
 for(let j=0;j<steps;j++)moveO(o,dx/steps,dy/steps,o===player?16:14);
}
function strike(e,n,stun=0,own=true){
 if(!(n>0)||!alive(e)||!ready())return false;
 const before=e.hp;
 if(e===boss)hitBoss(n,own);else hitEnemy(e,n,own);
 if(e.hp>=before)return false;
 if(stun>0&&alive(e))e.stun=Math.max(e.stun||0,stun*(heavy(e)?.32:1));
 return true;
}
function splash(o,r,dmg,stun=.15,knock=0,own=true){
 let hits=0;
 for(const e of foes(o,r))if(strike(e,dmg,stun,own)){
   if(knock&&alive(e))push(e,o,-knock);hits++;
 }
 pulse(o,r);
 return hits
}
function pulse(o,r,tint=s.d.color,life=.31){
 s.rings.push({...pos(o),r,tint,start:s.t,life});if(s.rings.length>16)s.rings.shift()
}
function dot(e,kind,dur,k){if(alive(e))G.QTuyet999.dot(e,{kind,dur,k,atk:atk()})}
function zone(o,r,interval,count,fn){
 const z={...pos(o),r,start:s.t,until:s.t+interval*(count+.4),color:s.d.color};s.zones.push(z);
 for(let i=1;i<=count;i++)later(i*interval,()=>fn(z,i));
}
function direction(o,e){
 const d=dist(o,e)||1;
 return {x:(e.x-o.x)/d,y:(e.y-o.y)/d}
}
function lane(from,to,width){
 const v=direction(from,to),length=dist(from,to);
 return foes(from,length+width).filter(e=>{
  const x=e.x-from.x,y=e.y-from.y,j=x*v.x+y*v.y,r=width+(e===boss?24:0);
  return j>=-r&&j<=length+r&&Math.abs(x*v.y-y*v.x)<r
 });
}
function rail(o,e,r){
 const v=direction(o,e);
 return {x:o.x+v.x*r,y:o.y+v.y*r}
}
function travel(dest,dur){
 if(s.travel)finishTravel(s.travel);
 s.travel={from:pos(player),dest:pos(dest),start:s.t,dur};
 player.inv=Math.max(player.inv,dur+.065);
}
function finishTravel(v){
 shift(player,v.dest.x-player.x,v.dest.y-player.y);
 s.travel=null
}
function rhythm(){
 const dt=s.t-s.beat;s.beat=s.t;
 if(dt<.28||dt>.65){s.n=1;return}
 gain();energy(4);sound(s.n*98,.065,'triangle',.026)
}
function basic(list,n){
 const a=get();if(active!==0)return false;
 if(!a){
  if(player.q60Step===2&&list[0])prime(list[0],'original');
  return false;
 }
 const step=player.q60Step??G.Q4J?.state?.duyStep??0,fin=step===2,id=a.id;
 let hits=0;const landed=[];
 if(id===F&&step===1&&list.length){
  list=lane(player,rail(player,list[0],176),37);
 }
 for(const e of list){
  if(!alive(e))continue;
  if(id===F&&step===1)e.marked=Math.max(e.marked||0,1.5);
  if(!strike(e,n*(id===R?.91:id===H?.93:id===S?.96:1)))continue;
  hits++;landed.push(e);
  if(id===F&&!step)mark(e);
  if(id===P&&s.n===5)dot(e,'burn',1.7,.32);
  if(id===C&&fin)push(e,player,48,34);
  if(id===H&&s.clone&&dist(s.clone,e)<260&&visible(s.clone,e)){
    const at=pos(s.clone);later(.11,()=>{if(alive(e)){strike(e,n*.26,.15,false);pulse(at,41)}})
  }
 }
 if(hits){
  const hit=landed[0];if(fin)prime(hit,id);
  if(id===H&&fin){gain();s.clone={...pos(player),until:s.t+3};later(.16,()=>{strike(hit,n*.38,.1,false);pulse(hit,48)})}
  if(id===A&&fin||id===C&&fin||id===V||id===P)gain();
  if(id===X)gain(fin?2:1);
  if(id===R)rhythm();
  if(id===V&&fin)heal(3);
  if(id===S&&fin)mark(hit);
  if(id===F&&fin){const spot=pos(hit);later(.16,()=>splash(spot,87,n*.4,.18,0,false))}
 }else if(id===R)s.n=0;
 sound(id===R?98+49*step:id===P?78:213,.085,id===P?'sawtooth':'triangle',.026);
 return true
}
function dash(){
 const a=get();if(!a||active!==0)return;
 const id=a.id,from=pos(player);
 switch(id){
  case H:s.clone={...from,until:s.t+3};break;
  case R:rhythm();break;
  case P:gain();for(let k=0;k<4;k++)later(.05*k,()=>{splash(player,62,atk()*.16,0,0,false)});break;
  case A:s.guard=s.t+.48;break;
  case C:gain();for(const e of foes(from,126))e.stun=Math.max(e.stun||0,heavy(e)?.18:.62);break;
  case S:mark(closest(from,320));break;
  case V:for(const e of foes(from,118))dot(e,'bleed',2,.45);break;
  case F:for(const e of foes(from,130))mark(e);break;
  case X:if(closest(from,126))gain();break;
 }
}
function evolve(){
 const a=get();if(!a||active!==0)return;
 if(a.id===F||a.id===S)foes(player,368).slice(0,a.d.max).forEach(e=>mark(e));
 else gain(a.d.max);
 switch(a.id){
  case H:a.clone={...pos(player),until:a.t+3};break;
  case R:energy(20);break;
  case P:for(const e of foes(player,170))dot(e,'burn',2.5,.55);break;
  case A:case S:shield=Math.max(shield,3);break;
  case C:for(const e of foes(player,250))push(e,player,132,44);break;
  case X:cool(0,99);break;
  case V:heal(3*Math.min(5,foes(player,190).length));break;
 }
}
function guard(damage){
 if(G.Q27Skins?.guard(damage))return true;
 if(damage<=0||active!==0||!ready()||!(s=memory.get(A))||s.actor!==player||s.guard<=s.t||player.inv>0||player.dash>0||player.z>38)return false;
 s.guard=0;gain(2);player.inv=.42;cool(1,1.2);
 num(player,'ĐỠ TRẢ');splash(player,192,atk()*1.78,.65,72);
 sound(420,.13,'triangle',.08);return true;
}
function support(){
 if(active!==0&&G.Q27Skins?.kit(current(),0))return G.Q27Skins.support();
 const a=get();if(!a||active===0)return false;
 const near=foes(player,198),n=atk()*1.48;
 switch(a.id){
 case H:for(const e of near){e.marked=3;strike(e,n*.68,0,false);later(.25,()=>strike(e,n*.55,0,false))}break;
 case R:energy(25);splash(player,175,n*.86,.3,76,false);break;
 case P:for(const e of near){strike(e,n*.7,.13,false);dot(e,'burn',2,.4)}break;
 case A:shield=Math.max(shield,4);break;
 case C:for(const e of foes(player,284)){push(e,player,153,42);strike(e,n*.75,.44,false)}break;
 case S:for(const e of foes(player,310).slice(0,3)){e.marked=4;strike(e,n*.83,.3,false)}break;
 case V:{const e=foes(player,386).pop();if(e){push(e,player,330,48);strike(e,n*1.47,.65,false)}}break;
 case F:for(const e of near){e.marked=3;strike(e,n*.85,0,false);dot(e,'burn',1.8,.36)}break;
 case X:for(const e of near.slice(0,2)){strike(e,n,.2,false);heal(4)}break;
 }
 return true
}
// Directed arcs use world positions. A delayed contact keeps its slot context,
// but never keeps a dead enemy, a previous room or a previous party leader.
function cast(j,spec,spend){
 if(G.Q27Skins?.has(spec.style18))return G.Q27Skins.cast(0,j,spec,spend);
 const a=get(spec.style18);if(!a||active!==0)return false;
 // End any earlier displacement. The next action keeps its own target.
 for(const m of memory.values())if(m.travel&&m!==a)m.travel=null;
 const id=a.id,u=!j,d=G.Q16FX.duration(id,j?'ult':'skill'),p=player;
 const list=foes(p,over>0?520:420).filter(e=>!G.Q80Combat||G.Q80Combat.reachable(e,true));
 if(!list.length&&!(id===A&&u)&&!(!u&&(id===P||id===R))){toast('Không có địch trong tầm');return false}
 const hard=list.reduce((best,e)=>!best||e===boss||best!==boss&&e.hp>best.hp?e:best,null);
 const aim=(u&&id===V?list.at(-1):id===S&&u?hard:list[0])||p;
 const start=pos(p),to=pos(aim),v=direction(start,to);
 const after=(k,fn)=>later(k*d,fn,spec.contact);
 spend();const power=atk()*(over>0?1.24:1);
 a.target=aim;a.pose=spec;a.last=s.t;
 if(aim!==p)p.face=orient(start,to);
 const land=()=>alive(aim)?aim:to;
 const stop=heavy(aim)?75:38;
 const near={x:to.x-v.x*stop,y:to.y-v.y*stop};
 const chargeTo=(k,extra=0)=>travel({x:to.x+v.x*extra,y:to.y+v.y*extra},d*k);
 const finish=(at)=>{
   if(!u)G.QTuyet999?.landed?.(at.x,at.y);
   else {
    G.QTuyet999?.styleRush?.(start,at);
    const primed=alive(aim)&&aim!==player?aim:closest(at,144);
    if(primed&&primed!==player)prime(primed,id)
   }
   if(!reduced())shake=Math.max(shake,u?.06:.14);
   sound(u?143:78,u?.08:.18,'triangle',.07);
 };
 const wave=(r,m)=>{splash(land(),r,power*m,.3);finish(land())};
 if(typeof u4Cancel==='function')u4Cancel();
 p.inv=Math.max(p.inv,j?.22:.09);
 switch(id){
 case H: {
   if(u){
    a.clone={...start,until:a.t+3};chargeTo(.34,40);
    after(.32,()=>{for(const e of lane(start,player,69))strike(e,power*1.28,.35);gain();finish(land())});
    after(.68,()=>{splash(to,100,power*.69,.3);pulse(start,58)});
   }else{
    const count=2+spendGauge();a.clone={...near,until:a.t+2};
    for(let i=0;i<count;i++)after(.24+i*.14,()=>{const e=alive(aim)?aim:closest(to,160);if(!e)return;
     strike(e,power*(i<2?1.06:.53),.19);pulse(e,63);s.clone={x:e.x+(i%2?-41:41),y:e.y,until:s.t+1.7};
     if(!i)finish(e)
    })
   }break;
 }
 case R:
   if(u){
    const disc=rail(start,to,Math.min(420,dist(start,to)+80));
    after(.32,()=>{for(const e of lane(start,disc,62))strike(e,power*.96,.25);rhythm();finish(land())});
    after(.68,()=>{for(const e of lane(disc,p,67))strike(e,power*.93,.3);gain();pulse(p,76)});
   }else{
    const b=spendGauge();[.32,.58,.79].forEach((k,i)=>after(k,()=>{
      const r=171+i*45+b*9;
      splash(p,r,power*(.65+b*.071),i===2&&b>=4?1.6:.17,i===2?90:16);
      if(!i)finish(player);sound([82,65,49][i],.2,'sine',.13)
    }))
   }break;
 case P:
   if(u){
    const dest=rail(p,to,Math.min(dist(p,to)+50,224+47*s.n));
    travel(dest,d*.36);
    after(.36,()=>{for(const e of lane(start,player,84)){strike(e,power*(1.36+.18*s.n),.53);push(e,start,-46)}
      pulse(player,84);gain();finish(player)});
   }else{
    const n=spendGauge(),o=pos(player);
    after(.32,()=>{splash(o,154,power*1.42,.38);finish(o);
      zone(o,149,.42,3+n,z=>{splash(z,z.r,power*.27,0,0,false);sound(67,.07,'sawtooth',.019)})
    })
   }break;
 case A:
   if(u){s.guard=s.t+1.2;after(.36,()=>{splash(player,134,power*.77,.24,19);finish(player)})}
   else{
    const armor=spendGauge();travel(near,d*.34);
    after(.37,()=>{splash(land(),124,power*(2.19+armor*.54),.61,123);if(armor)shield=Math.max(shield,5);finish(land())})
   }break;
 case C:
   if(u){
    const anchor=rail(start,to,84);after(.36,()=>{
     for(const e of foes(p,370)){push(e,anchor,294,12);if(strike(e,power*1.33,.73))gain()}
     pulse(anchor,117);finish(anchor)
    })
   }else{
    const r=142+24*spendGauge();for(const k of [.2,.36,.46])after(k,()=>{for(const e of foes(to,r+40))push(e,to,70,18);pulse(to,r)});
    after(.54,()=>{splash(to,r,power*2.52,.62);finish(to)})
   }break;
 case S:
   if(u){
    travel(near,.36*d);p.inv=Math.max(p.inv,.38);
    after(.36,()=>{for(const e of foes(land(),142).slice(0,3))mark(e);wave(145,1.68)})
   }else{
    const stars=[...a.marks.keys()].filter(e=>alive(e)&&list.includes(e));
    a.marks.clear();
    for(let i=0;i<6;i++)after(.28+i*.06,()=>{
      const marked=stars.filter(e=>alive(e)&&visible(p,e));
      const e=marked[i%marked.length]||closest(p,465);
      if(!e)return;
      strike(e,power*(.47+(marked.length?.12:0)),i===5?.57:.1,i===0||i===5);
      pulse(e,i===5?102:53);if(!i)finish(e);
      if(i===5){for(const m of foes(e,95))if(m!==e)strike(m,power*.47,.24,false)}
    })
   }break;
 case V:
   if(u){
    after(.34,()=>{if(!alive(aim))return;
     strike(aim,power*.77,.72);
     if(heavy(aim))travel(near,d*.27);
     else push(aim,player,Math.max(0,dist(player,aim)-50),41);
     gain();pulse(land(),71)
    });
    after(.62,()=>{splash(land(),106,power*.94,.58);finish(land())})
   }else{
    const hunger=spendGauge();
    after(.36,()=>{for(const e of foes(to,150))push(e,to,68,16)});
    after(.53,()=>{
     const n=splash(to,142,power*(2.15+hunger*.29),.44);
     if(n)heal(4+hunger*4+Math.min(3,n)*2);
     finish(to)
    })
   }break;
 case F:
   if(u){
    const end=rail(start,to,over>0?520:420);
    after(.34,()=>{for(const e of lane(start,end,61))if(strike(e,power*1.64,.38))mark(e);finish(land())})
   }else{
    const marked=[...a.marks.keys()].filter(e=>alive(e)&&visible(p,e)&&dist(p,e)<560);
    const scars=marked.map(pos);a.marks.clear();
    after(.39,()=>wave(114,1.9));
    after(.54,()=>{const hits=new Map();
      for(let k=0;k<scars.length;k++){
       const o=alive(marked[k])?marked[k]:scars[k];pulse(o,115,'#ff6433');
       for(const e of foes(o,116))hits.set(e,(hits.get(e)||0)+1)
      }
      for(const [e,n] of hits){strike(e,power*(.86+.31*Math.min(3,n)),.4);dot(e,'burn',1.85,.34)}
    })
   }break;
 case X:
   if(u){chargeTo(.33,43);after(.36,()=>{for(const e of lane(start,p,73))if(strike(e,power*1.47,.29))gain();finish(player)})}
   else{
    const n=spendGauge();
    after(.39,()=>{wave(112,1.93);if(n===5){cool(0,99);num(player,'RÚT KIẾM')}});
    for(let k=0;k<n;k++)after(.45+k*.082,()=>{const a=foes(to,208);if(!a.length)return;
     const e=a[k%a.length];strike(e,power*.36,.1,false);pulse(e,44)
    });
   }break;
 }
 return true;
}
function advance(dt){
 if(!ready()||!(dt>0))return;
 for(const a of memory.values()){
  if(a.actor!==player||a.lead!==active){reset();return}
  s=a;a.t+=dt;
  if(a.travel){
    const v=a.travel,k=Math.min(1,(a.t-v.start)/v.dur),f=1-(1-k)**2;
    const dx=v.from.x+(v.dest.x-v.from.x)*f-player.x,dy=v.from.y+(v.dest.y-v.from.y)*f-player.y;
    shift(player,dx,dy);if(k>=1)a.travel=null
  }
  if(a.id===R&&a.t-a.beat>(current()===R?.65:2.4))a.n=0;
  for(const [e,until] of a.marks)if(a.t>until||!alive(e))a.marks.delete(e);
  if(a.clone&&a.t>a.clone.until)a.clone=null;
  while(a.rings.length&&a.t>a.rings[0].start+a.rings[0].life)a.rings.shift();
  a.zones=a.zones.filter(z=>z.until>a.t);
  const due=a.jobs.filter(x=>x.at<=a.t);if(!due.length)continue;
  a.jobs=a.jobs.filter(x=>x.at>a.t);
  for(const job of due){
   if(!ready()||a.actor!==player||a.lead!==active)return;
   s=a;
   if(job.scope&&G.QBranch992?.rush)G.QBranch992.rush(job.scope,job.fn);else job.fn()
  }
 }
}
function aim(id){return memory.get(id)?.target}
function floor(c){
 if(!ready()||active!==0||!memory.size)return;
 const quiet=reduced();
 c.save();
 try{
  for(const a of memory.values()){
   if(a.actor!==player)continue;
   for(const o of a.zones){
    const [x,y]=pr(o.x,o.y,0),r=o.r,life=(o.until-a.t)/(o.until-o.start);
    c.save();c.translate(x,y);c.scale(1,ID);
    const g=c.createRadialGradient(0,0,2,0,0,r);
    g.addColorStop(0,'#ffbd411c');g.addColorStop(.72,'#ff661448');g.addColorStop(1,'#ff661400');
    c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.strokeStyle=o.color;
    c.globalAlpha=.34+life*.4;c.lineWidth=2;
    for(let k=0;k<15;k++){
     const h=k*.419+(quiet?0:a.t*.27),v=r*(.82+.12*Math.sin(k*19));
     c.beginPath();c.arc(0,0,v,h,h+.26);c.lineTo(Math.cos(h+.30)*(v-15),Math.sin(h+.30)*(v-15));c.stroke()
    }
    c.restore()
   }
   for(const o of a.rings){
    const [x,y]=pr(o.x,o.y,1),u=quiet?.52:Math.min(1,(a.t-o.start)/o.life),r=o.r*(1-(1-u)**3);
    c.strokeStyle=o.tint;c.lineWidth=3*(1-u)+.5;c.globalAlpha=.82*(1-u);
    c.beginPath();c.ellipse(x,y,r,r*ID,0,.2,5.72);c.stroke();c.globalAlpha=1
   }
   if(a.clone){
    const [x,y]=pr(a.clone.x,a.clone.y,0);
    c.save();c.translate(x,y);c.globalAlpha=.5;
    const o={i:0,height:74,skin:G.Q16Skins.current(0),face:player.face,evo:over>0,time:a.t,move:'idle',progress:.44,still:quiet,poseOnly:true};
    if(!G.Q16Skins.draw(c,o))G.Q15Team.draw(c,{...o,skin:'original'});c.restore()
   }
  }
 }finally{c.restore()}
}
function hud(c){
 if(!ready()||active!==0||!memory.size)return;
 c.save();
 try{
  const [x,y]=pr(player.x,player.y,0);
  for(const a of memory.values()){
   if(a.actor!==player)continue;
   if(a.guard>a.t){
     c.beginPath();c.arc(x,y-37,49,0,Math.PI*2*Math.min(1,(a.guard-a.t)/1.2));c.strokeStyle='#ffe290';c.lineWidth=3;c.stroke()
   }
   for(const [e] of a.marks){
    if(!alive(e))continue;
    const [tx,ty]=pr(e.x,e.y,(e.z||0)+(G.Q59Size?.height?.(e)||62)+12);
    c.save();c.translate(tx,ty);c.fillStyle=a.d.color;c.strokeStyle='#1d1010';c.lineWidth=2;c.beginPath();
    const points=a.id===F?6:8;
    for(let i=0;i<points;i++){const k=i*Math.PI*2/points-Math.PI/2,r=i%2?3:8;c.lineTo(Math.cos(k)*r,Math.sin(k)*r)}
    c.closePath();c.stroke();c.fill();c.restore()
   }
  }
  const a=memory.get(current(1))||memory.get(current())||memory.values().next().value;
  if(!a||a.actor!==player)return;
  const amount=a.id===S||a.id===F?a.marks.size:a.n;
  if(amount===0)return;
  const max=a.d.max,left=-max*5;
  c.translate(Math.round(x),Math.round(y)+13);c.fillStyle='#120f0dd9';c.fillRect(left-2,-2,max*10+3,8);
  for(let j=0;j<max;j++){c.fillStyle=j<amount?a.d.color:'#675c4b';c.fillRect(left+j*10,0,8,4)}
  if(a.id===R){const t=(a.t-a.beat);c.fillStyle=t>=.28?'#fff4cb':'#916630';c.fillRect(left,6,Math.round(max*10*Math.max(0,1-t/.65)),2)}
 }finally{c.restore()}
}
G.Q18Duy=Object.freeze({info,spec,cast,basic,guard,dash,evolve,support,advance,reset,aim,floor,hud});
})();
