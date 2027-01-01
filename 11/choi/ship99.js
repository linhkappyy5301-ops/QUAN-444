// Native street service. QDo99 owns hero, movement, map, menus and render loop.
// Only LD stores the outstanding order and its payout, together in one save.
(()=>{
 'use strict';
 const jobs=[
  ['Cơm sườn','Anh Đài',7,'Đang nghe đài, gõ ba tiếng nghen.','Ủ nóng','Gõ ba tiếng','Để ngoài cửa','Nghe rồi! Cơm còn thơm quá.','Suýt nữa tui bỏ quên hộp cơm.'],
  ['Cà phê','Dì Hạnh',10,'Em bé vừa ngủ. Đừng gọi lớn.','Niêm nắp','Nhắn tin','Gọi lớn','Cảm ơn con, nó ngủ yên rồi.','Trời, bé thức rồi!'],
  ['Phụ tùng','Tín Vá Vỏ',8,'Đối mã trên hộp với số máy giùm.','Lót vải','Đối số máy','Để bên xe','Đúng con ốc này rồi!','Để anh tháo ra kiểm lại.']
 ];
 // A single fare shares the shift, payment and traffic checks with errands.
 const riders=[
  ['Dì Năm Thư','Chở dì ra bến. Ghé miếu cho dì gửi lá thơ về bên kia nghen.','Miếu','Gửi thư','Nó vẫn nhận thư, dù nhà giờ ở dưới nước.','Mấy năm rồi mới nghe tiếng còi ghe gần vậy.'],
  ['Chú Lục','Ra bến con ơi. Cho chú tạt qua lò than lấy chìa khóa hầm.','Lò than','Lấy chìa khóa','Đủ sáu chìa. Hầm này có bảy ổ, lạ thiệt.','Để chú nhờ thợ đem chìa ra sau.'],
  ['Mây Băng','Cho em ra bến. Ghé sạp của Bạc đổi cuộn băng được hông?','Sạp Bạc','Đổi băng','Mặt B toàn tiếng sóng. Mà em thu trong phòng kín đó.','Kịp chuyến cuối rồi. Em cảm ơn anh.'],
  ['Ông Gió','Chú ra bến trực đêm. Ghé miếu cho chú mượn cái chuông.','Miếu','Mượn chuông','Gõ một tiếng mà dưới sông có hai tiếng đáp.','Đêm nay chú gõ lan can thay chuông vậy.'],
  ['Cô Trầm','Đưa cô ra bến. Cô muốn hong bó lá ở lò than một chút.','Lò than','Hong lá','Lá ráo rồi, mùi này đuổi được bọ nước.','Cô treo bó lá ngoài mũi ghe cũng được.'],
  ['Kha Lặn','Cho tui quá giang ra bến. Ghé sạp Bạc mua pin cho bộ đàm nha.','Sạp Bạc','Lấy pin','Có người gọi từ dưới đáy. Giọng giống tui ghê.','Bữa nay phải lặn gần bờ thôi.']
 ]
 const stopXY=[[-175,-178],[356,-185],[730,110]]
 function valid(a){
  return a?.v===1&&Number.isSafeInteger(a.turn)&&a.turn>=0&&Number.isSafeInteger(a.rice)&&a.rice>=0&&
   (a.ride==null?[0,3].includes(a.zone):a.zone===a.leg)&&Array.isArray(a.orders)&&(a.ride==null?a.orders.length>0:
    Number.isInteger(a.ride)&&!!riders[a.ride]&&a.orders.length===0&&[0,1].includes(a.leg)&&typeof a.via==='boolean'&&typeof a.stopped==='boolean')&&a.orders.length<=3&&
   a.orders.every(o=>o&&[0,1,2].includes(o.i)&&typeof o.done==='boolean'&&typeof o.pack==='boolean')&&
   new Set(a.orders.map(o=>o.i)).size===a.orders.length&&Number.isFinite(a.minutes)&&a.minutes>=0
 }
 // Convert a prior RC1 review-shift once, never mint another reward/charge.
 function migrate(old,zone,now,counted=false){
  if(old?.v!==1)return null;
  const match=id=>{const m=/^shipper444:(\d+):(\d+)$/.exec(String(id||''));return m?Number(m[1])*16+Number(m[2]):-1};
  const keys=(Array.isArray(old.log)?old.log:[]).map(l=>match(l.id)).filter(n=>Number.isSafeInteger(n)&&n>=0);
  const t=match(old.shiftId),id=Math.max(t,...keys,-1);if(id<0)return null;
  const same=id===t,paid=keys.includes(id)||!same||old.phase==='home';
  const orders=same&&Array.isArray(old.orders)?old.orders.filter(o=>[0,1,2].includes(o.i)).map(o=>({i:o.i,done:o.status==='done',pack:o.wrap===true,good:o.quality===true,care:o.correct===true})):[];
  const uniq=orders.filter((o,i)=>orders.findIndex(a=>a.i===o.i)===i);if(!uniq.length)uniq.push({i:0,done:false,pack:false});
  return {v:1,turn:id,rice:Number(!counted&&paid&&same&&uniq.some(o=>o.i===0&&o.done)),zone:zone===3?3:0,orders:uniq,minutes:same&&Number.isFinite(old.minute)?Math.max(0,old.minute):0,cost:same?uniq.filter(o=>o.pack).length:0,jam:same&&old.jam===true,road:same?String(old.route||''):'',event:same?String(old.event||''):'',paid,legacy:true};
 }
 function attach({state,walk,panel,go,save,travel,regular,places}){
  const bike=globalThis.QBike99.attach({state,walk,panel,go,travel})
  function restore(){
   // Preserve an in-progress direct route; never migrate it into a second
   // simultaneous active simulation. Completed legacy receipts may migrate.
   if(!LD.ship99){const src=LD.review444?.shipper;if(src?.phase==='plan'||src?.phase==='street')return true;
    const counted=globalThis.QReview444?.directRiceTurns?.(src).includes(src?.shiftId);
    const old=migrate(src,state().zone,turn(),!!counted);if(old&&!commit(undefined,old))return false
   }
   return true
  }
  const current=()=>LD.ship99,active=()=>current()&&!current().paid?current():null
  const turn=()=>{const d=Q72Life.read();return d.week*16+d.slot}
  const back=['back','Trở lại',()=>walk()]
  const queue=a=>a.zone===0?-362:-108
  const next=a=>a.orders.find(o=>!o.done)
  const local=()=>active()?.zone===state().zone?active():null
  const find=id=>state().spots.find(o=>o.id===id)
  const show=(title,msg,buttons)=>panel('Cô Tư   /   Giao hàng',title,msg,buttons)
  const otherShift=()=>globalThis.QReview444?.deliveryBlock?.('native')||'';
  const blocked=()=>show('Chưa thể nhận ca',otherShift()+'. Trở về đúng nơi đang làm việc hoặc chờ buổi sau.',[back]);
  const fail=()=>show('Chưa lưu được','Kiểm tra hồ sơ trước khi giao tiếp. Tiền trong ví chưa đổi.',[back])
  function commit(old,a,delta=0){
   if(current()!==old||!valid(a)||LD.coins+delta<0||!Number.isSafeInteger(LD.coins+delta))return false
   const coins=LD.coins,review=globalThis.QReview444
   if(review){
    const d=review.snapshot(),id='ship99:paid:'+a.turn;
    if(a.paid&&!old?.paid&&!a.legacy){if(d.receipts.includes(id))return false;d.rev++;d.receipts.push(id);d.receipts=d.receipts.slice(-200)}
    if(review.commitPatch({ship99:a,coins:coins+delta,review444:d})){save();return true}
   }else{
    LD.coins+=delta;LD.ship99=a
    if(ldSave()){save();return true}
    LD.coins=coins;if(old)LD.ship99=old;else delete LD.ship99
   }
   fail();return false
  }
  function visit(){
   if(!restore())return
   if(active())return book()
   if(otherShift())return blocked()
   if(!QBike99.owned())return bike.needed()
   const prev=current(),id=turn(),zone=state().zone
   if(prev?.turn>=id)return show('Đã chốt ca','Ghé lại vào buổi kế tiếp nghen. Đơn cơm đã giao được tính cho Xây phố.',[back])
   const lots=Array.isArray(LD.pho143?.lots)?LD.pho143.lots:[]
   const work=lots.some(x=>x?.id==='shop'&&Number.isInteger(x.lv)&&x.lv>=1&&x.lv<=5)
   const choices=work?[0,1,2]:[0,1],bag=new Map()
   const jam=QBike99.street(zone,true).jam
   function menu(){
    show('Nhận đơn tại quán',jam?'Kẹt xe. Men theo mép sông hoặc chờ xe qua.':'Chọn món để gói. Con ghé từng người rồi về đây lấy công.',[
     ...choices.map(i=>['shipPick'+i,(bag.has(i)?'✓ ':'')+jobs[i][0]+' · '+jobs[i][1]+(bag.has(i)?bag.get(i)?' · Đã bọc':' · Thường':''),()=>{
      const j=jobs[i]
      show(j[0],j[1]+' · '+j[3],[
       ['shipPlain','Gói thường',()=>{bag.set(i,false);menu()}],
       ...(LD.coins>0?[['shipWrap',j[4]+' · 1 xu',()=>{bag.set(i,true);menu()}]]:[]),
       ...(bag.has(i)?[['shipDrop','Bỏ đơn',()=>{bag.delete(i);menu()}]]:[]),['back','Trở lại',menu]])
     }]),
     ...(bag.size?[['shipStart','Đi giao · '+bag.size+' đơn',()=>{
      if(otherShift()||!QBike99.owned()||current()!==prev||turn()!==id)return walk()
      const cost=[...bag.values()].filter(Boolean).length
      if(cost>LD.coins||cost>2)return show('Thiếu vật tư','Tối đa hai gói chống nước, mỗi gói tốn một xu.',[['back','Gói lại',menu]])
      const a={v:1,zone,turn:id,rice:prev?.rice||0,minutes:0,cost,jam,road:'',event:'',orders:[...bag].map(([i,pack])=>({i,pack,done:false}))}
      if(commit(prev,a,-cost))walk()
     }]]:[]),back])
   }
   menu()
  }
  function book(){
   const a=active();if(!a)return walk()
   if(a.ride!=null)return fareBook(a)
   const done=a.orders.filter(o=>o.done),away=state().zone!==a.zone
   const atShop=!away&&Math.hypot(state().hero.x-find('rice').x,state().hero.z-find('rice').z)<164
   const list=a.orders.map(o=>(o.done?'✓ ':'')+jobs[o.i][0]+' · '+jobs[o.i][1]).join('\n')
   show('Đã giao '+done.length+'/'+a.orders.length,list,[
    ...(away?[['shipReturn','Về '+places[a.zone],()=>travel(a.zone)]]:a.orders.filter(o=>!o.done).map(o=>['shipTo'+o.i,'Tới '+jobs[o.i][1],()=>{walk();go(find('ship'+o.i))}])),
    ...(atShop?[['shipEnd',next(a)?'Trả đơn còn lại và chốt ca':'Nhận công',()=>finish(a)]]:!away?[['shipShop','Về quán',()=>{walk();go(find('rice'))}]]:[]),back])
  }
  function finish(a){
   if(active()!==a)return
   const done=a.orders.filter(o=>o.done),base=done.length*4,quality=done.filter(o=>o.good).length*2,care=done.filter(o=>o.care).length*2
   const pay=base+quality+care,n={...a,legacy:false,paid:true,rice:a.rice+Number(done.some(o=>o.i===0)),pay}
   if(!commit(a,n,pay))return
   dispatchEvent(new CustomEvent('shipper444.shift.closed.v1',{detail:{id:'ship99/'+a.turn,gross:pay,supplies:a.cost,net:pay-a.cost,orders:done.map(o=>({id:['food','bread','shop'][o.i],quality:o.good,care:o.care}))}}))
   const money=globalThis.QTien999.balance;
   show('Thực nhận '+money(pay-a.cost),'Tiền công '+money(base)+' · Giữ hàng '+money(quality)+' · Đúng lời dặn '+money(care)+' · Vật tư −'+money(a.cost),[['shipDone','Dạo phố tiếp',()=>walk()]])
  }
  function hand(i){
   const a=local(),o=a?.orders.find(x=>x.i===i&&!x.done)
   if(!o)return walk()
   const j=jobs[i]
   if(!a.event){
    const check=slow=>{
     if(active()!==a)return
     if(commit(a,{...a,event:slow?'check':'rush',minutes:a.minutes+(slow?2:0)}))hand(i)
    }
    return panel('Ma Áo Mưa','“Đơn của tui…”','Có tiếng gọi từ chiếc áo trống. Nước đen rỉ lên túi hàng.',[
     ['shipCheck','Dò lại địa chỉ · 2 phút',()=>check(true)],['shipRush','Lách qua · Gói thường dễ ướt',()=>check(false)],back])
   }
   function give(care){
    if(active()!==a)return
    const good=(o.pack||a.event==='check')&&a.minutes<=(o.pack?25:17)
    const n={...a,minutes:a.minutes+1,orders:a.orders.map(x=>x===o?{...x,done:true,good,care}:x)}
    if(commit(a,n))panel(j[1],care?j[7]:j[8],(good?'Hàng nguyên vẹn. ':'Hàng giảm chất lượng. ')+(next(n)?'Còn đơn của '+jobs[next(n).i][1]+'.':'Về quán gặp cô Tư nhận công.'),[['shipContinue','Đi tiếp',()=>walk()]])
   }
   const opts=[['shipGood',j[5],()=>give(true)],['shipOther',j[6],()=>give(false)]]
   panel(j[0],j[1],j[3],[...(i%2?opts.reverse():opts),back])
  }
  function waiting(){
   const i=(turn()%16)*2%riders.length
   return [i,i+1]
  }
  function rank(){
   if(!restore())return
   if(active())return book()
   if(otherShift())return blocked()
   if(!QBike99.owned())return bike.needed()
   if(current()?.turn>=turn())return show('Hết ca','Buổi sau hẵng chạy tiếp nghen.',[back])
   panel('Quái Xế  /  Chợ đêm','Ai cần quá giang?','Đón ở Phố Ốc Vỏ Rỗng. Trả khách tại Bến Hàm Cá.',[
    ...waiting().map(i=>['rideGo'+i,riders[i][0]+' · ghé '+riders[i][2],()=>{
     if(state().zone!==0)travel(0);else walk()
     go(find('ride'+i))
    }]),back])
  }
  function waitingCast(g){
   if(otherShift()||!QBike99.owned()||g.zone!==0||current()?.turn>=turn())return
   waiting().forEach((i,n)=>{
    const x=n?-599:-808,z=n?162:124
    regular('citizen',x,z,128,riders[i][0],'ride'+i,58+i)
    find('ride'+i).verb='Đón '+riders[i][0]
   })
  }
  function offer(i){
   if(!restore()||otherShift()||!QBike99.owned()||active()||!waiting().includes(i)||current()?.turn>=turn())return walk()
   const person=riders[i],before=current(),id=turn()
   function start(via){
    if(otherShift()||!QBike99.owned()||current()!==before||id!==turn()||state().zone!==0)return walk()
    const a={v:1,ride:i,via,leg:0,stopped:false,orders:[],zone:0,turn:id,rice:before?.rice||0,cost:0,minutes:0,jam:QBike99.street(0,true).jam,road:'',event:''}
    if(commit(before,a)){globalThis.Q444SFX?.emit('ride.start');walk()}
   }
   panel('Quái Xế  /  Đón khách',person[0],person[1],[
    ['rideVia','Ghé '+person[2]+' rồi ra bến · 12 xu',()=>start(true)],
    ['rideDirect','Đi thẳng ra bến · 9 xu',()=>start(false)],back])
  }
  function fareBook(a){
   const away=state().zone!==a.zone
   panel('Quái Xế  /  Đang chở khách',riders[a.ride][0],away?'Khách đang chờ ở '+places[a.zone]+'.':state().goal.title,[
    ['rideResume',away?'Về '+places[a.zone]:'Đi tiếp',()=>{if(away)travel(a.zone);else walk();go(state().goal)}],
    ['rideCancel','Xin dừng chuyến',()=>panel('Dừng xe','Để khách đón chuyến khác?','Không nhận tiền chuyến này.',[
     ['rideConfirm','Dừng tại đây',()=>{if(active()===a&&commit(a,{...a,paid:true,pay:0,cancelled:true}))walk()}],back])],back])
  }
  function route(g,a){
   const i=a.ride,p=riders[i],via=a.via&&!a.stopped
   const xy=a.leg?[544,83]:via?stopXY[i%3]:[880,-131]
   const verb=a.leg?'Trả khách':via?p[3]:'Ra bến'
   const title=a.leg?'Trả '+p[0]+' · Bến Hàm Cá':via?p[0]+' · '+p[2]:'Qua Bến Hàm Cá'
   g.ride={index:58+i}
   g.goal={marker:'quest',id:'rideStop',main:true,x:xy[0],z:xy[1],h:61,title,name:title,verb}
   g.spots.unshift(g.goal)
  }
  function arrive(){
   const a=local()
   if(a?.ride==null)return walk()
   const p=riders[a.ride]
   if(a.via&&!a.stopped){
    panel(p[0],p[2],p[1],[
     ['rideStop',p[3],()=>{if(active()===a&&commit(a,{...a,stopped:true,minutes:a.minutes+2}))walk()}],
     ['rideSkip','Đi thẳng · bỏ tiền ghé',()=>{if(active()===a&&commit(a,{...a,via:false}))walk()}],back])
    return
   }
   if(!a.leg){
    if(commit(a,{...a,leg:1,zone:1,road:a.road||'passed'}))travel(1,1)
    return
   }
   const pay=a.stopped?12:9
   panel('Bến Hàm Cá',p[0],p[a.stopped?4:5],[
    ['ridePay','Trả khách · +'+pay+' xu',()=>{
     if(active()!==a||!commit(a,{...a,paid:true,pay},pay))return
     dispatchEvent(new CustomEvent('shipper444.shift.closed.v1',{detail:{id:'ship99/'+a.turn,gross:pay,net:pay,supplies:0,orders:[],passenger:a.ride,stop:a.stopped}}))
     walk()
    }],back])
  }
  function cast(){
   const g=state(),a=local()
   if(g.shipNight)g.day=g.zone!==2&&!(Q72Life.read().slot%2)
   g.shipNight=!!a;g.shipJam=null;g.ride=null
   g.traffic=QBike99.street(g.zone,!!a)
   if(!a&&!g.day&&g.traffic.density>=.5&&g.traffic.jam)g.shipJam=queue(g)
   // The delivery rider is a mission-local role, not the player's saved party.
   g.hero.id=a&&QBike99.owned()?0:(g.freeHero??g.hero.id);
   if(a&&QBike99.owned()){g.ride={index:null};g.longMount=false;globalThis.QBikeArt444?.prepareQuai?.().catch(()=>{})}
   if(!a){
    const last=current()
    if(g.zone===1&&last?.paid&&last.ride!=null&&last.pay>0&&last.turn===turn())
     g.npcs.push({kind:'citizen',x:553,z:97,h:128,index:58+last.ride})
    if(!active())waitingCast(g)
    return
   }
   g.day=false
   if(a.jam&&!a.road)g.shipJam=queue(a)
   if(a.ride!=null)return route(g,a)
   const coords=a.zone===0?[[134,-118],[511,79],[387,-143]]:[[-450,110],[-813,-110],[638,-143]]
   for(const o of a.orders)if(!o.done){
    const j=jobs[o.i];regular('citizen',...coords[o.i],132,j[1],'ship'+o.i,j[2])
    const p=find('ship'+o.i);p.verb='Giao '+j[0].toLowerCase()
   }
   const pending=next(a)
   g.goal=find(pending?'ship'+pending.i:'rice')
   g.goal.title=pending?jobs[pending.i][0]+' · '+g.goal.name:'Về quán nhận công'
   g.goal.main=true
  }
  function step(ox,oz){
   const a=local();if(!a)return
   const h=state().hero
   if(ox===h.x&&oz===h.z)return
   a.minutes+=Math.hypot(h.x-ox,h.z-oz)/145
   if(!a.jam||a.road)return
   const q=queue(a)
   if((ox<q&&h.x>=q)||(ox>q&&h.x<=q)){
    if(Math.abs(h.z)>=142){commit(a,{...a,road:'alley'});state().shipJam=null;return}
    h.x=ox;h.z=oz
    const select=(road,cost)=>{
     if(active()!==a)return
     if(commit(a,{...a,road,minutes:a.minutes+cost}))walk()
    }
    panel('Đường đông','Kẹt xe','Đi sát mép sông để vòng qua, hoặc hỏi người giữ chốt.',[
     ['shipAround','Tự đi vòng',()=>{walk();state().dest={x:ox,z:205}}],
     ['shipAsk','Hỏi lối qua chốt · 2 phút',()=>select('ask',2)],
     ['shipWait','Chờ thông xe · 6 phút',()=>select('wait',6)],back])
   }
  }
  return {active,visit,cast,step,book,hand,rank,offer,arrive,bike}
 }
 globalThis.QShip99={valid,attach,migrate}
})()
