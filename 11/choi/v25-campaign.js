/* Quận 444 • Câu chuyện trong 56 buổi. Lịch Hiệp hội không tua lại. */
(()=>{
'use strict'
const G=globalThis,D=document, clock=G.Q25Clock,lines=G.Q25Lines,award=G.Q25Awards,LS=G.Q98Save.local
const K='qt444-mvs25',T='qt444-mvs25-trace'
const read=key=>{try{return JSON.parse(LS.getItem(key))}catch{return null}}
const draw=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1))
const data=read(K)
const s=data?.v===1?data:{v:1,started:false,seen:[],round:0,last:-3,next:draw(1,2),star:draw(6,10),heard:[],fell:false,gate:false,
  picks:[],won:false,final:0,pending:'',anchor:0,people:{},retry:false,visit:0,ghost:false,queue:[],free:0,broadcast:0}
const has=id=>s.seen.includes(id),ever=id=>s.picks.includes(id),first=()=>s.picks.length>0
const add=id=>{if(!has(id))s.seen.push(id)}
let volatile=G.Q25Volatile,notice='',staging=false,inFrame=null,activeLine='',oldFocus=null
const save=()=>{try{LS.setItem(K,JSON.stringify(s))}catch{volatile=true}}
const b=D.createElement('dialog');b.id='story25';b.setAttribute('aria-label','Sổ đường về');D.body.append(b)
const busy=()=>!!(b.open||inFrame||activeLine||lines?.active||G.Q14Gate?.active)
const host=()=>D.fullscreenElement||D.body
const clear=()=>{if(b.open)b.close();if(inFrame){inFrame.remove();inFrame=null}b.replaceChildren();G.clearKeys?.()}
function display(html,bind,locked=false){
 clear();b.className='story25panel';b.innerHTML=html;b.oncancel=e=>{e.preventDefault();if(!locked)clear()}
 b.onclick=e=>{const k=e.target.closest('button')?.dataset.event;if(k&&bind[k]){clear();bind[k]()}}
 host().append(b);b.showModal();b.querySelector('button')?.focus({preventScroll:true})
}
const button=(id,title,go=false)=>'<button type="button" data-event="'+id+'" class="'+(go?'yes25':'')+'">'+title+'</button>'
function message(top,head,text,yes,go,no='Về đảo',back=()=>{}){
 display('<section><small>'+top+'</small><h2>'+head+'</h2><p>'+text+'</p><footer>'+button('a',yes,true)+(no?button('b',no):'')+'</footer></section>',{a:go,b:back},!no)
}
const quiet=()=>{s.last=s.round;s.next=s.round+draw(3,5);save()}
function scene(id,done=()=>{},record=true){
 if(!lines||lines.active)return false
 activeLine=id
 const ok=lines.play(id,out=>{
    activeLine=''
    if(record){add(id);quiet()}
    done(out)
 })
 if(!ok)activeLine=''
 return ok
}
function start(){s.started=true;save()}
function rescue(){
 s.fell=true;add('star');s.anchor=s.round;quiet()
}
function gateReady(){return s.fell&&has('argue')&&!s.gate}
function meteor(){return !s.fell&&!first()&&s.round>=s.star&&s.round-s.last>=1}
function rewind(title,id,retry){
 const before=clock.read().turn
 clock.rewind(id)
 const n=Math.max(0,before-clock.read().turn);s.retry=true;quiet()
 message('Đứt mạch',title,n?'Trái tim nhỏ lùi '+n+' buổi. Mày vẫn giữ hạng, đồ và những gì đã biết. Có thể về đảo rèn thêm.':'Vẫn giữ hạng và đồ. Có thể về đảo luyện thêm hoặc thử lại tại cổng.', 'Đấu lại',retry)
}
function withdraw(retry){
 display('<section><small>Ngày 28  ·  Cổng sắp đóng</small><h2>Chưa qua cổng</h2><p>Lùi hai ngày để luyện thêm. Đồ và tiến độ truyện vẫn còn.</p><footer>'+button('a','Trở lại trận',true)+button('b','Lùi hai ngày')+'</footer></section>',{a:retry,b:()=>{clock.rewind('retreat');s.retry=true;quiet()}},true)
}
function gateLoss(){rewind('Bảy Móc vẫn giữ cổng','gate',gate)}
function gateWin(){
 if(s.gate||!gateReady())return
 s.gate=true;s.retry=false;s.anchor=s.round;s.pending='regret';save();G.Q11?.finish();
 afterGate()
}
function afterGate(){
 scene('regret',()=>{
   s.pending='';save()
   if(clock.read().due)deadline()
 })
}
function gate(){
 if(!gateReady())return
 if(G.Q11&&!G.Q11.rescued())return G.Q11.begin(gate);
 if(!G.Q14Gate?.campaign(reason=>{
    if(reason==='exit'&&clock.read().due&&gateReady())withdraw(gate)
 }))notice='Đang mở cổng. Trở lại đảo để thử lại.'
}
function step({won,meta,turn,prior}){
 s.round++;s.started=true
 const id=meta.npc
 if(won&&id){s.people[id]=Math.min(10,(+s.people[id]||0)+1)}
 s.lastActivity={hero:meta.hero,job:meta.job,npc:id,rank:meta.rank,kind:meta.kind}
 if(turn<prior){s.next=s.round+2;notice='Vừa lùi '+(prior-turn===1?'một buổi':'một ngày')+' trong truyện. Công đã nhận vẫn được giữ.'}
 if(s.won){
    s.free++
    if(!s.ghost&&s.free>=5&&(Math.random()<.14||s.free>=13)){s.ghost=true;s.free=0}
 }
 save()
}
// Keep a single direction from each hunt. No input log or cross-profile data.
let field=null
function prepare(c){
 field=(!first()&&s.started&&c&&!c.gate22&&!c.practice&&!c.arena999&&!c.do99)?
   {c,ms:0,prev:0,delay:draw(4200,7900),sampled:false,spoke:false}:null
}
const prediction=()=>s.feet?.length===3&&s.feet.every(n=>n===s.feet[0])?s.feet[0]:0
function armor(){
 const u=LD.upgrades||[]
 return Math.min(72,u.slice(0,3).reduce((t,k)=>t+Math.min(4,k||0)*6,0))
}
function witness(ms){
 const w=field
 if(!w||mode!=='play'||w.c!==ldContract||!ldAccepted||ldRewarded||document.hidden||lost72||!player||!party[active]||party[active].hp<=0||busy())return
 if(w.prev)w.ms+=Math.min(80,ms-w.prev)
 w.prev=ms
 if(player.dash>0&&!w.sampled){
   w.sampled=true
   s.feet=[...(s.feet||[]),player.face<0?-1:1].slice(-3);save()
 }
 if(w.spoke||w.ms<w.delay||boss||D.getElementById('q14tip')||G.Q64Meteor?.state?.active)return
 const h=party[active],dir=prediction()
 let key='',text=''
 if(s.fell&&!has('argue')&&!s.heard.includes('rice')&&h.hp/h.maxhp<.52){
   const val=Math.ceil(h.maxhp*.18)
   h.hp=Math.min(h.maxhp,h.hp+val);key='rice';text='Bà Tư  ·  Ăn tới lớp đậu dưới đáy chưa con?   +'+val+' máu'
 }else if(dir&&!s.heard.includes('feet')){
   key='feet';text='Anh Dũng  ·  Ba kèo liền lướt qua '+(dir===1?'phải':'trái')+'. Nó thuộc bài mày rồi đó.'
 }else if(s.gate&&has('chosen')&&!s.heard.includes('rail')){
   key='rail';text='Linh  ·  Ê Duy, lướt rồi bấm lần nữa. Chân còn chạm đất là mình dừng được.'
 }else if(s.gate&&!s.heard.includes('lid')){
   key='lid';text='Anh Dũng  ·  Cái nắp lại sút rồi, Linh. Đưa anh cột cho.'
 }else if(has('dance')&&!s.heard.includes('song')&&s.round>s.last){
   key='song';text='Linh  ·  Nhịp bốn quẹo trái… Ủa, sao cái loa nó hát lại giọng anh?'
 }
 if(key){w.spoke=true;s.heard.push(key);save();G.Q14Open?.tip(text)}
}
const optional=['market','ferry','radio','lantern']
function pick(){
 const {round:n,lastActivity:a={}}=s,tm=clock.read().turn
 if(first()||s.round<s.next)return ''
 if(!has('weeks'))return 'weeks'
 if(!has('heart'))return 'heart'
 // Reunions sit between hunts; a long drought guarantees rescue, even for a crew doing only small jobs.
 if(!s.fell&&n>=16)return 'star'
 if(s.fell&&!has('argue')&&n>=s.anchor+5&&tm>=18)return 'argue'
 if(s.gate&&!has('chosen')&&n>=s.anchor+3)return 'chosen'
 if(s.gate&&!has('chosen'))return ''
 if(!s.gate&&!has('dance')&&n>=6&&n<20)return 'dance'
 let weights=[],put=(id,n)=>{if(!has(id))while(n-->0)weights.push(id)}
 const fears=['fearDuy','fearDung','fearLinh']
 if(n>7){
   for(const id of fears)put(id,3)
   put(fears[a.hero]||'fearDuy',3)
   if(a.job==='mine')put('fearLinh',4)
   if(a.job==='photo')put('fearDung',4)
 }
 const local=a.job==='rice'?'market':a.job==='leaf'?'lantern':a.kind==='mission'?'ferry':'radio'
 if(!s.gate){for(const id of optional)put(id,1);put(local,s.people[a.npc]>=2?6:2)}
 return weights.length?weights[draw(0,weights.length-1)]:''
}
function fall(done=()=>{}){
 activeLine='star'
 G.Q14Fall.start(()=>{activeLine='';rescue();done()}, {standalone:true})
}
function island(){
 if(busy()||staging||G.Q14Story?.previewing)return
 if(s.pending==='regret')return afterGate()
 if(s.final>0)return ending()
 if(s.pending==='reward')return reward(s.branch)
 if(clock.read().due&&!first())return deadline()
 if(s.visit===s.round||!s.started)return
 s.visit=s.round;save()
 if(s.ghost&&s.won&&s.free===0){
    G.Q14Open?.tip?.('Chú Sáu · Mắt Xanh kiếm tụi bây. Vô sổ đường về nhận kèo S+.')
    return
 }
 if(notice){G.Q14Open?.tip?.(notice);notice='';return}
 const id=pick()
 if(id==='star')return fall()
 if(id)return scene(id)
 if(s.gate&&has('chosen')&&!first()&&clock.read().turn>=42&&!s.invited){
    s.invited=true;save()
    message('Tiếng xích ngoài bến','Nó đang đợi','Tao biết vì sao Mắt Xanh kéo mày lên rồi. Tụi bây ra đây nghe nó nói đi.','Ra cổng',choose,'Để sau')
 }
}
function deadline(){
 if(busy()||first())return
 // No rank, NPC affinity or collection gate on the first finale, including an all-jobs run.
 if(!s.fell)return fall(deadline)
 if(!has('argue'))return scene('argue',deadline)
 if(!s.gate)return message('Ngày 28  ·  Mắt Xanh đang hút người','Cổng bị khóa','Bảy Móc đang giữ xích. Qua được hắn thì cả đội mới đối mặt với Mắt Xanh. Không cần đủ hạng.','Gặp Bảy Móc',gate,'')
 if(!has('chosen'))return scene('chosen',deadline)
 choose()
}
function choose(){
 if(!s.gate||busy())return
 if(!has('chosen'))return scene('chosen',choose)
 scene('choice',branch=>{
    if(!['rush','hold'].includes(branch))return
    s.branch=branch;save();fight('first')
 })
}
const finals=['rescue','baTu','home','morning','credits']
function ending(){
 const id=finals[s.final-1]
 if(id)scene(id,()=>{
   if(id==='credits'){
      s.final=0;s.read=true;s.watched=true;save()
      if(read(T))fight('replay');else welcome()
   }else{s.final++;save();ending()}
 })
}
function welcome(){
 if(s.greeted)return
 s.greeted=true;save()
 message('Đội hình  ·  Đã mở','Mắt Xanh','Mắt Xanh có ô riêng trong Sổ đường về. Có thể chọn dẫn kèo hoặc giữ nguyên đội.','Xem hồ sơ',open,'Giữ đội cũ')
}
function reward(branch){
 const r=award.grant(branch)
 if(!r){notice='Mở lại sổ sau khi ra khỏi phòng tập.';return}
 s.pending='';save()
 scene(branch,()=>{
   const a=award.collection()
   message('Kết thay thế  ·  '+(r.granted?'Đã mở trang phục':'Đã sở hữu'),r.name,
     a.full?'Đủ bộ gốc. Quay lại khoảnh khắc ở cổng để xem chuyện thật sự xảy ra.':
     'Đã có '+a.count+'/'+a.total+' bộ gốc. Đảo vẫn mở để đi săn. Muốn thử lựa chọn khác, chạm Tự do trên đảo.',
     a.full?'Về nhà':'Về đảo',a.full?rematch:()=>{},a.full?'Để sau':'')
 })
}
function rematch(){
 if(first()&&award.collection().full)scene('return',()=>fight('return'))
}
function settle(kind,win,trace){
 if(kind==='replay'){welcome();return}
 if(kind==='hunt'){
   if(!s.ghost||!s.won)return
   if(!win)return message('Truy nã S+','Bóng mắt chưa tan','Kèo vẫn còn trong sổ. Luyện tiếp hoặc đánh lại.','Đấu lại',()=>fight('hunt'))
   // Single outstanding bounty; the receipt travels with the existing wallet.
   const seq=s.broadcast+1
   if((LD.lastSignal25||0)<seq){LD.coins+=52000;LD.crystals+=8;LD.lastSignal25=seq;ldSave()}
   s.ghost=false;s.broadcast=seq;s.free=0;save()
   message('Kèo S+  ·  Đã nhận','Đứt sóng','Cả đội nhận 520m và 8 tiêu bản.','Về đảo',()=>{},'')
   return
 }
 if(kind==='first'){
    if(!win&&first())return message('Thử nhánh khác','Mắt Xanh đã nhớ đòn','Đã qua bốn tuần. Đồ và kết trước vẫn còn.','Đấu lại',()=>fight('first'))
    if(!win)return rewind('Mắt Xanh đã nhớ đòn','first',()=>fight('first'))
    if(!ever(s.branch))s.picks.push(s.branch)
    s.retry=false;s.pending='reward';save();clock.finish();reward(s.branch);return
 }
 if(kind==='return'){
   if(!win)return message('Tái đấu','Mở mắt rồi hãy đánh','Để nó đoán nhầm chỗ đáp. Đổi hướng, gọi Linh và Dũng khi mắt lộ. Vẫn giữ đủ bộ gốc.','Thử lại',()=>fight('return'))
   if(!first()||!award.collection().full)return
   // Ownership is committed before the film. Replay never grants anything.
   s.won=true;s.final=1;save();G.Q11Gifts?.check()
   try{if(trace?.version===1)LS.setItem(T,JSON.stringify(trace))}catch{notice='Bộ nhớ đầy. Không lưu được bản ghi trận vừa qua.'}
   ending()
 }
}
function fight(kind){
 if(busy())return
 if(kind==='first'&&(!s.gate||!['rush','hold'].includes(s.branch)))return
 if(kind==='return'&&(!first()||!award.collection().full))return
 if(kind==='replay'&&!s.won)return
 if(kind==='hunt'&&(!s.won||!s.ghost))return
 const frame=D.createElement('iframe');frame.title='Mắt Xanh';inFrame=frame
 b.className='story25fight';b.innerHTML='<button data-escape="true" type="button">Trở lại</button>'
 b.prepend(frame);host().append(b);b.showModal();frame.src='mx/index.html?v=112'
 const abort=()=>{
   leave()
   if(kind==='replay')welcome()
   if(kind==='first'&&clock.read().due&&!first())withdraw(()=>fight('first'))
 }
 function leave(){G.removeEventListener('message',listen);clear()}
 function listen(e){
   if(e.source!==frame.contentWindow||inFrame!==frame||e.data?.channel!=='mat-xanh')return
   if(e.data.type==='ready'){
     frame.contentWindow.postMessage({channel:'mat-xanh',kind,level:getLevel(),branch:s.branch,foot:prediction(),armor:armor(),trace:kind==='replay'?read(T):null,muted:typeof mute!=='undefined'&&mute},'*')
     b.querySelector('[data-escape]').hidden=true;frame.focus()
   }else if(e.data.type==='exit')abort()
   else if(e.data.type==='settled'&&kind!=='practice'&&typeof e.data.won==='boolean'){
      leave();settle(kind,e.data.won,e.data.trace)
   }
 }
 b.onclick=e=>{if(e.target.dataset.escape)abort()}
 b.oncancel=e=>{e.preventDefault();abort()}
 G.addEventListener('message',listen)
}
// Level, coins and specimens commit in a single write in the same 10.25 save.
const getLevel=()=>Math.min(5,Math.max(1,Math.floor(LD.genLevel26||1)))
G.Q26Level=Object.freeze({get:getLevel})
function tune(error=''){
 if(!s.won||busy())return
 const lv=getLevel(),max=lv>=5,period=[0,10,6,4,3,2],price=ldForgeQuote(lv-1)
 const money=v=>G.QTien999?.money(v)??(v*10000).toLocaleString('vi-VN')
 const enough=!max&&LD.coins>=price.coins&&LD.crystals>=price.crystals
 const text='<section><small>Xưởng Sắt　/　Mắt Xanh　·　Cấp '+lv+'/5</small><h2>Generative AI</h2><p>Giữ I để gọi đồng minh. Mỗi bản thể chiến đấu 10 giây, mỗi lần gọi tốn 16 EN. Giật xích dùng O.</p><div class="track25"><i style="width:'+lv*20+'%"></i></div><p>'+(max?'Đã rèn tối đa. Cứ 2 giây gọi thêm một bản thể, tối đa 5 cùng lúc.':'Hồi '+period[lv]+' giây → '+period[lv+1]+' giây. Có thể giữ '+(lv+1)+' bản thể cùng lúc.')+'</p><small>Đang có '+money(LD.coins)+' và '+LD.crystals+' tiêu bản</small>'+
 (!max?'<p>Giá rèn　'+money(price.coins)+' và '+price.crystals+' tiêu bản</p>':'')+
 (error?'<p role="alert">'+error+'</p>':!enough&&!max?'<p>Chưa đủ vật liệu. Ghé Việc lẻ hoặc nhận thêm kèo săn.</p>':'')+
 '<footer>'+button('back','Trở lại')+(enough?button('up','Rèn lên cấp '+(lv+1),true):'')+'</footer></section>'
 display(text,{back:open,up:()=>{
   if(!enough||getLevel()!==lv||!s.won||LD.coins<price.coins||LD.crystals<price.crystals)return tune()
   const previous=[LD.coins,LD.crystals,lv]
   LD.coins-=price.coins;LD.crystals-=price.crystals;LD.genLevel26=lv+1
   if(!ldSave()){[LD.coins,LD.crystals,LD.genLevel26]=previous;return tune('Chưa lưu được. Tiền và tiêu bản đã trả lại.')}
   tune()
 }})
}
function open(){
 if(busy())return
 if(s.final>0)return ending()
 if(s.pending==='reward')return reward(s.branch)
 const m=clock.read(),a=award.collection(),mainReady=s.gate&&(m.turn>=42||s.retry||first())
 const state=s.won?'Cả đội đã về nhà':first()?'Chưa hết chuyện':s.gate?'Sau lan can':gateReady()?'Hẻm Trên Cao':s.fell?'Lời hẹn ngày mai':'Đường về'
 const guidance=s.won?'Bản ghi giữ cả những cú đánh hụt. Thử đứng về phía bên kia.':first()?(a.full?'Đã đủ bộ gốc. Tái đấu để đưa cả đội về.':'Sưu tầm đủ bộ gốc để mở trận tái đấu. Có thể thử nhánh còn lại ngay.'):
   mainReady?'Chọn lúc đối mặt với Mắt Xanh. Đến ngày cuối, cổng sẽ gọi cả đội.':
   s.gate?'Ở tuần thứ tư, ra cổng tìm câu trả lời.':gateReady()?'Bà Tư đang giữ lối cho cả xóm. Hợp đồng truy nã đã mở.':s.fell?'Giữ cái hộp. Đi thêm vài kèo và nghe chuyện của Linh.':'Đi săn hoặc làm việc lẻ. Mắt Xanh đang học cách ba đứa sống.'
 let events={rift:()=>G.Q11.open(),bazaar:()=>G.Q27Skins.open(open),back:()=>{},tune:()=>tune(),gate,choose,rematch,try:()=>fight('practice'),again:()=>fight('replay'),hunt:()=>fight('hunt'),
   lead:()=>{G.Q25Hero.enable(!G.Q25Hero.enabled());open()}}
 let cta=(gateReady()?button('gate','Truy nã Bảy Móc',true):'')+(mainReady?button('choose',first()?'Thử nhánh khác':'Gặp Mắt Xanh',!first()):'')+
   (first()&&a.full?button('rematch',s.won?'Tái đấu':'Về nhà',true):'')+(s.won?button('lead',G.Q25Hero?.enabled()?'Trả đội cũ':'Chọn Mắt Xanh',true)+button('tune','Rèn Generative AI · '+getLevel()+'/5')+(read(T)?button('again','Đổi vai'):''):'')+
   (s.ghost?button('hunt','Truy nã S+',true):'')+(s.watched?button('rift','Dị bản',true):'')
 const titles={weeks:'Bốn tuần',heart:'Trái tim nhỏ',dance:'Điệu nhảy',fearLinh:'Linh',fearDung:'Anh Dũng',fearDuy:'QUÁI! lêDUY',ferry:'Bến tàu',radio:'Máy thu',lantern:'Đèn dầu',market:'Chợ đêm',argue:'Cãi nhau',regret:'Cú rơi',chosen:'Được chọn',rush:'Liều mạng',hold:'Ghìm lại',baTu:'Bà Tư',home:'Mở cổng',morning:'Bữa sáng'}
 let list=s.seen.filter(k=>titles[k])
 for(const k of list)events[k]=()=>scene(k,open,false)
 display('<section><small>'+(!m.finished?'Tuần '+m.week+'/4   ·   Ngày '+m.day+'/28   ·   Còn '+m.left+' buổi':'Tự do   ·   Bộ gốc '+a.count+'/'+a.total)+'</small><h2>'+state+'</h2><div class="track25"><i style="width:'+(m.finished?100:m.turn/56*100)+'%"></i></div><p>'+guidance+'</p>'+(!s.won&&(prediction()||armor())?'<small>'+[armor()?'Xưởng Sắt  +'+armor()+' máu khi đấu Mắt Xanh':'',prediction()?'Mắt Xanh nhớ cú lướt bên '+(prediction()>0?'phải':'trái'):''].filter(Boolean).join('  ·  ')+'</small>':'')+
  (cta?'<div class="act25">'+cta+'</div>':'')+'<small>'+(volatile?'Chỉ lưu trong phiên này':m.finished?'Đã qua hạn hấp thụ':'Thua kèo lùi 1 ngày · Thua ở cổng lùi 2 ngày')+'</small>'+
   (list.length?'<div class="pages25" aria-label="Đọc lại">'+list.map(k=>button(k,titles[k])).join('')+'</div>':'')+
   '<footer>'+button('bazaar','Chợ Tắt Đèn')+button('try','Thử Mắt Xanh')+button('back','Về đảo')+'</footer></section>',events)
}
G.Q25Campaign=Object.freeze({get active(){return busy()},start,started:()=>s.started,step,island,open,prepare,witness,meteor,rescue,gateReady,gateDone:()=>s.gate,
 gateWin,gateLoss,owned:()=>s.won,watched:()=>!!s.watched})
if(first()&&!clock.read().finished)clock.finish()
})()
