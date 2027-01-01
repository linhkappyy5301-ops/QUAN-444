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
const both=()=>ever('rush')&&ever('hold');
// Prior collection-complete saves keep the unlocked ending; new players need only see both choices.
const rematchReady=()=>first()&&(both()||award.collection().full||s.won);
// Old completed stories have already reached Mắt Xanh. Do not block or reset them.
if(s.picks.length||s.won){s.copy=true;for(const id of ['weeks','heart','argue','chosen'])add(id);s.fell=true;s.gate=true;}
let volatile=G.Q25Volatile,notice='',staging=false,inFrame=null,activeLine='',oldFocus=null
const save=()=>{try{LS.setItem(K,JSON.stringify(s))}catch{volatile=true}}
const b=D.createElement('dialog');b.id='story25';b.setAttribute('aria-label','Cốt truyện');D.body.append(b)
const busy=()=>!!(G.Q36Canh?.active||G.Q37Ngay?.active||b.open||inFrame||activeLine||lines?.active||G.Q14Gate?.active||D.getElementById?.('rift11')?.open)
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
 if(G.Q36Canh?.has(id)){if(!G.Q36Canh.play(id,()=>{activeLine='';if(record){add(id);save()}done()}))return false;activeLine=id;return true}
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
// Ba lần ghé hàng xôi, mỗi lần chừng 20 giây, xen giữa các kèo. Tối ngoài hiên nối ngay sau lúc Linh hỏi "Anh hỏi bà chưa?".
const XOI=['xoi1','xoi2','xoi3'] // cùng ID lưu, nội dung cư dân đã được viết lại
const gheXoi=()=>G.Q36Canh&&!s.gate&&!has('hien')?XOI.find(id=>!has(id)):''
// Đợi ghe: năm mẩu ngắn theo ngày. Ngày 29: hai cảnh kẹp một đoạn tự cầm Duy, chỉ tới sau lần đầu gặp Mắt Xanh.
const DOI=[['n12',12],['n16',16],['n20',20],['n24',24],['n27',27]]
const doiGhe=()=>G.Q36Canh&&s.gate&&!first()&&!s.pending?DOI.find(([id,d])=>!has(id)&&clock.read().day>=d)?.[0]||'':''
const choNgay29=()=>false // ngày 29 và tuyến đa vũ trụ chỉ còn trong kho dị bản
function ngay29(done=()=>{},record=true){
 return scene('n29a',()=>{
   const sau=()=>{activeLine='';scene('n29b',done,record)}
   if(G.Q37Ngay?.play(sau))activeLine='n29';else sau()
 },record)
}
function hoiBa(done=()=>{}){return scene('argue',()=>scene('hien',done))}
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
 s.gate=true;s.retry=false;s.anchor=s.round;s.pending='regret';save();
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
 if(G.Q36Canh&&!has('hien'))return scene('hien',gate) // bản lưu cũ đã qua lời cãi nhau thì vẫn được gặp bà một tối
 if(!G.Q14Gate?.campaign(reason=>{
    if(reason==='exit'&&clock.read().due&&gateReady())withdraw(gate)
 }))notice='Đang mở cổng. Trở lại đảo để thử lại.'
}
function step({won,meta,turn,prior}){
 s.round++;s.started=true
 const id=meta.npc
 if(won&&id){s.people[id]=Math.min(10,(+s.people[id]||0)+1)}
 s.lastActivity={hero:meta.hero,job:meta.job,npc:id,rank:meta.rank,kind:meta.kind}
 if(turn<prior){s.next=s.round+2;notice='Truyện lùi '+(prior-turn===1?'1 buổi':'1 ngày')+' · Giữ nguyên thưởng'}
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
   h.hp=Math.min(h.maxhp,h.hp+val);key='rice';text='Bà Tư  ·  Thuốc bà để trong túi con, băng lại rồi đi.   +'+val+' máu'
 }else if(dir&&!s.heard.includes('feet')){
   key='feet';text='Anh Dũng  ·  Ba kèo liền lướt qua '+(dir===1?'phải':'trái')+'. Nó thuộc bài em rồi đó.'
 }else if(s.gate&&has('chosen')&&!s.heard.includes('rail')){
   key='rail';text='Linh  ·  Ê Duy, lướt rồi bấm lần nữa. Chân còn chạm đất là mình dừng được.'
 }else if(s.gate&&!s.heard.includes('lid')){
   key='lid';text='Anh Dũng  ·  Cái bọc khăn hồi nãy có sáng lên không, Linh?'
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
 if(choNgay29())return ngay29()
 if(s.visit===s.round||!s.started)return
 s.visit=s.round;save()
 if(s.ghost&&s.won&&s.free===0){
    G.Q14Open?.tip?.('Chú Sáu · Mắt Xanh kiếm tụi bây. Vô Cốt truyện nhận kèo S+.')
    return
 }
 if(notice){G.Q14Open?.tip?.(notice);notice='';return}
 const id=pick()
 if(id==='star')return fall()
 if(id==='argue')return hoiBa()
 if(id)return scene(id)
 const xoi=gheXoi();if(xoi&&has('weeks')&&s.round>=1)return scene(xoi)
 // Vụ mất Bà Tư không dùng chuỗi đợi ghe của dị bản cũ.
 if(s.gate&&has('chosen')&&!first()&&clock.read().turn>=42&&!s.invited){
    s.invited=true;save()
    message('Tín hiệu từ Mắt Xanh',s.copy?'Mắt Xanh đang đợi':'Bản sao <span style="text-transform:none">QUÁI! lêDUY</span>',s.copy?'Còn một cuộc thương lượng cuối cùng.':'Nó đã học cách Duy đánh. Cả đội phải đi cùng nhau.',s.copy?'Ra cổng':'Gặp bản sao',choose,'Để sau')
 }
}
function deadline(){
 if(busy()||first())return
 // No rank, NPC affinity or collection gate on the first finale, including an all-jobs run.
 if(!s.fell)return fall(deadline)
 if(!has('argue'))return hoiBa(deadline)
 if(!s.gate)return message('Ngày 28  ·  Mắt Xanh đang hút người','Cổng bị khóa','Bảy Móc đang giữ xích. Qua hắn trước, rồi tìm bản sao mà Mắt Xanh đã dựng từ dữ liệu của Duy. Không cần đủ hạng.','Gặp Bảy Móc',gate,'')
 if(!has('chosen'))return scene('chosen',deadline)
 choose()
}
function copyBattle(){
 if(busy()||!s.gate||s.copy)return
 if(!has('chosen'))return scene('chosen',copyBattle)
 if(!G.Q11?.copy)return message('Bản sao','Chưa vào được trận','Tiến độ vẫn còn nguyên. Về đảo để tải lại.','Về đảo',()=>{},'')
 G.Q11.copy(()=>{
    if(s.copy)return
    s.copy=true;s.retry=false;add('copy');add('copyAfter');save()
    if(clock.read().due)return choose()
    message('Bản sao · Đã hạ','Không phải người được chọn','Mắt Xanh đã học đủ về Duy. Giờ nó muốn đưa ra một cách sửa lỗi.','Nghe Mắt Xanh',choose,'Về đảo')
 },()=>{if(clock.read().due&&!s.copy)withdraw(copyBattle)})
}
function choose(){
 if(!s.gate||busy())return
 if(!has('chosen'))return scene('chosen',choose)
 if(!s.copy&&!first())return copyBattle()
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
      // Keep the last breakfast quiet. The saved fight stays available in the journal.
      welcome()
   }else{s.final++;save();ending()}
 })
}
function welcome(){
 if(s.greeted)return
 s.greeted=true;save()
 message('Đội hình  ·  Đã mở','Mắt Xanh','Mắt Xanh có ô riêng trong Cốt truyện. Có thể chọn dẫn kèo hoặc giữ nguyên đội.'+(read(T)?' Khi muốn đấu lại từ phía bên kia, chọn Đổi vai.':''),'Xem hồ sơ',open,'Giữ đội cũ')
}
function reward(branch){
 const r=award.grant(branch)
 if(!r){notice='Mở lại sổ sau khi ra khỏi phòng tập.';return}
 s.pending='';save()
 scene(branch,()=>{
   const a=award.collection()
   message('Kết thay thế  ·  '+(r.granted?'Đã mở trang phục':'Đã sở hữu'),r.name,
     rematchReady()?'Đã hiểu hai lựa chọn. Quay lại cổng để tìm cách khác.':
     'Còn một lựa chọn chưa được thử. Có thể trở lại cổng ngay, không cần săn đủ trang phục.',
     rematchReady()?'Về nhà':'Thử nhánh còn lại',rematchReady()?rematch:choose,'Về đảo')
 })
}
function rematch(){
 if(busy()||!rematchReady())return
 const ve=()=>scene('return',()=>fight('return'))
 // A full collection can take the reward shortcut without revisiting the island.
 if(choNgay29())return message('Ngày 29','Chuyện ở chợ','Trước khi ra cổng, cùng Duy ghé chợ một chuyến. Nếu để sau, có thể xem lại ở Chuyện bên lề.',
   'Ghé chợ',()=>ngay29(ve),'Xem sau',()=>{s.deferred29=true;save();ve()})
 return ve()
}
function settle(kind,win,trace){
 if(kind==='replay'){welcome();return}
 if(kind==='hunt'){
   if(!s.ghost||!s.won)return
   if(!win)return message('Truy nã S+','Bóng mắt chưa tan','Kèo vẫn còn trong sổ. Luyện tiếp hoặc đánh lại.','Đấu lại',()=>fight('hunt'))
   // Single outstanding bounty; the receipt travels with the existing wallet.
   const seq=s.broadcast+1,bounty=Math.round(G.Q4H.H.coins[6]*1.25)
   if((LD.lastSignal25||0)<seq){LD.coins+=bounty;LD.crystals+=8;LD.lastSignal25=seq;ldSave()}
   s.ghost=false;s.broadcast=seq;s.free=0;save()
   message('Kèo S+  ·  Đã nhận','Đứt sóng','Cả đội nhận '+G.QTien999.balance(bounty)+' và 8 tiêu bản.','Về đảo',()=>{},'')
   return
 }
 if(kind==='first'){
    if(!win&&first())return message('Thử nhánh khác','Mắt Xanh đã nhớ đòn','Đã qua bốn tuần. Đồ và kết trước vẫn còn.','Đấu lại',()=>fight('first'))
    if(!win)return rewind('Mắt Xanh đã nhớ đòn','first',()=>fight('first'))
    if(!ever(s.branch))s.picks.push(s.branch)
    s.retry=false;s.pending='reward';save();clock.finish();reward(s.branch);return
 }
 if(kind==='return'){
   if(!win)return message('Tái đấu','Mở mắt rồi hãy đánh','Để nó đoán nhầm chỗ đáp. Đổi hướng, gọi Linh và Dũng khi mắt lộ. Vẫn giữ mọi phần thưởng đã có.','Thử lại',()=>fight('return'))
   if(!rematchReady())return
   // Ownership is committed before the film. Replay never grants anything.
   s.won=true;s.final=1;save();G.Q11Gifts?.check()
   try{if(trace?.version===1||(trace?.version===2&&trace.native1474===true))LS.setItem(T,JSON.stringify(trace))}catch{notice='Bộ nhớ đầy. Không lưu được bản ghi trận vừa qua.'}
   ending()
 }
}
function fight(kind){
 if(busy())return
 if(kind==='first'&&(!s.gate||(!s.copy&&!first())||!['rush','hold'].includes(s.branch)))return
 if(kind==='return'&&!rematchReady())return
 if(kind==='replay'&&!s.won)return
 if(kind==='hunt'&&(!s.won||!s.ghost))return
 const frame=D.createElement('iframe');frame.title='Mắt Xanh · Đấu trường';inFrame=frame
 frame.q11stage='mx-native';frame.qMXKind=kind;frame.qMXArmor=armor();frame.qMXFoot=prediction();frame.qMXBranch=s.branch;frame.qMXTrace=kind==='replay'?read(T):null;
 const now=JSON.parse(JSON.stringify(LD));now.roster75={...now.roster75,joined:[...new Set([...(now.roster75?.joined||[]),0,1,2])],main:0}
 frame.q11save=LS.keys().filter(k=>!['qt444-rift11','qt444-living-v1','qt444-q25-hero'].includes(k)).map(k=>[k,LS.getItem(k)]).filter(([,v])=>v!=null)
 frame.q11save.push(['qt444-living-v1',JSON.stringify(now)],['qt444-q25-hero',kind==='replay'?'1':'0'],['q444-chi-duong-v1','{"off":1,"seen":{}}'],['qt444-la-ban991','done'])
 b.className='story25fight';b.innerHTML='<div class="mx-load1474" role="status">ĐANG MỞ CỔNG ĐẤU TRƯỜNG</div><button data-escape="true" type="button">Trở lại</button>'
 b.prepend(frame);host().append(b);b.showModal()
 const music=D.getElementById('music'),oldMuted=music?.muted,audio=G.Q4Music?._M?.ctx, resume=audio?.state==='running'
 if(music)music.muted=true;if(resume)audio.suspend().catch(()=>{})
 const game=D.getElementById('game');if(game&&mode==='menu')game.width=game.height=1
 let timer,finished=false;
 const leave=()=>{if(finished)return;finished=true;clearTimeout(timer);if(music)music.muted=oldMuted;if(resume)audio.resume().catch(()=>{});if(game?.width===1)G.u4Fit?.();clear()}
 const abort=()=>{leave();if(kind==='replay')welcome();if(kind==='first'&&clock.read().due&&!first())withdraw(()=>fight('first'))}
 const failed=()=>{if(finished)return;leave();message('Mất tín hiệu','Chưa mở được cổng đấu trường','Tiến độ của mày vẫn còn nguyên.','Thử lại',()=>fight(kind))}
 const receive=m=>{if(finished||inFrame!==frame)return;if(m.ready){clearTimeout(timer);b.querySelector('.mx-load1474')?.remove();b.querySelector('[data-escape]').hidden=true;frame.focus()}else if(m.fail)failed();else if(m.exit)abort();else if(typeof m.won==='boolean'){leave();if(kind==='practice')message('Đấu tập','Kết thúc','Không đổi tiến độ hay phần thưởng.','Tập lại',()=>fight('practice'));else settle(kind,m.won,m.trace)}}
 frame.qMXPost=m=>setTimeout(receive,0,m)
 b.onclick=e=>{if(e.target.dataset.escape)abort()};b.oncancel=e=>{e.preventDefault();abort()}
 timer=setTimeout(failed,45000);
 frame.src=new URL('../ban-sao.html?v=1502',D.baseURI).href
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
 (error?'<p role="alert">'+error+'</p>':!enough&&!max?'<p>Chưa đủ vật liệu. Nhận thêm kèo săn.</p>':'')+
 '<footer>'+button('back','Trở lại')+(enough?button('up','Rèn lên cấp '+(lv+1),true):'')+'</footer></section>'
 display(text,{back:open,up:()=>{
   if(!enough||getLevel()!==lv||!s.won||LD.coins<price.coins||LD.crystals<price.crystals)return tune()
   const previous=[LD.coins,LD.crystals,lv]
   LD.coins-=price.coins;LD.crystals-=price.crystals;LD.genLevel26=lv+1
   if(!ldSave()){[LD.coins,LD.crystals,LD.genLevel26]=previous;return tune('Chưa lưu được. Tiền và tiêu bản đã trả lại.')}
   tune()
 }})
}
// ---------- Cốt truyện: one straight line from the first night to home ----------
const READY42=42
function line25(){
 const m=clock.read(),a=award.collection(),n=s.round,wait=v=>Math.max(0,Math.ceil(v)),soon=Math.max(1,s.next-n)
 const rows=[
  {id:'weeks',name:'Bốn tuần',ok:has('weeks'),read:'weeks',left:soon,todo:'Mắt Xanh vừa để mắt tới ba đứa. Cứ nhận kèo săn.'},
  {id:'heart',name:'Trái tim nhỏ',ok:has('heart'),read:'heart',left:soon,todo:'Hòn đảo có gì đó đang đập dưới lòng đất. Làm thêm vài buổi để biết.'},
  {id:'star',name:'Sao băng',ok:s.fell,left:wait(s.star-n),todo:s.star>n?'Trời sắp có chuyện. Đi săn cho quen tay.':'Nhận kèo săn. Sao băng sẽ rơi giữa trận.'},
  {id:'argue',name:'Những người mắt nâu',ok:has('argue'),read:'argue',left:Math.max(1,s.anchor+5-n,18-m.turn,s.next-n),todo:'Tìm Bà Tư và nghe cả đội trước khi tới Hẻm Trên Cao.'},
  {id:'gate',name:'Kẻ Gác Cổng',ok:s.gate,read:'regret',left:0,go:'gate',cta:'Đấu Bảy Móc',todo:'Hạ Bảy Móc ở Hẻm Trên Cao để mở cổng. Thua thì lùi hai ngày rồi đánh lại.'},
  {id:'chosen',name:'Cái giá phải trả',ok:has('chosen'),read:'chosen',left:Math.max(1,s.anchor+3-n,s.next-n),todo:'Cả đội phải nói chuyện sau khi Bảy Móc ngã xuống.'},
  {id:'copy',name:'Bản sao QUÁI! lêDUY',ok:!!s.copy,read:'copyAfter',left:0,go:'copy',cta:'Đấu bản sao',todo:'Mắt Xanh đã tạo một Duy tối ưu. Hạ bản sao trước khi đối mặt Mắt Xanh.'},
  {id:'first',name:'Đối mặt Mắt Xanh',ok:first(),read:s.branch,left:s.retry||m.due?0:wait(READY42-m.turn),go:'eye',cta:'Gặp Mắt Xanh',todo:s.retry||m.due||m.turn>=READY42?'Trùm cuối đang đợi ngoài cổng. Lựa chọn của cả đội quyết định kết cục.':'Mắt Xanh lộ mặt ở tuần thứ tư. Tranh thủ luyện đội từ bây giờ.'},
  {id:'set',name:'Hai lựa chọn',ok:rematchReady(),left:0,go:'eye',cta:'Thử nhánh còn lại',todo:'Thử lựa chọn còn lại để tìm cách đưa cả đội về. Không cần sưu tập trang phục.'},
  {id:'home',name:'Về nhà',ok:s.won,read:'home',left:0,go:'home',cta:'Đưa cả đội về',todo:'Đã hiểu hai lựa chọn. Đấu lại Mắt Xanh để đưa cả đội về nhà.'}]
 let at=rows.findIndex(r=>!r.ok);if(at<0)at=rows.length
 rows.forEach((r,k)=>{r.done=k<at})
 return {rows,at,now:rows[at]||null,clock:m,set:a}
}
// The two story bosses. Bảy Móc fights on equal terms, so practice is the only
// preparation; Mắt Xanh gets harder to survive without the three forged.
const forged=()=>[0,1,2].map(i=>Math.min(4,(LD.upgrades||[])[i]||0))
let drilled=false
function plan(){
 const x=line25(),r=x.now;if(!r)return null
 return {id:r.id,name:r.name,chapter:x.at+1,total:x.rows.length,left:r.left,todo:r.todo,go:r.go||'',cta:r.cta||'',retry:!!s.retry,round:s.round,
  armor:armor(),forged:forged(),drilled,over:first()}
}
function go(kind){
 if(busy())return false
 if(kind==='gate')gate()
 else if(kind==='drill'){drilled=true;return !!G.Q14Gate?.preview(()=>{})}
 else if(kind==='copy')copyBattle()
 else if(kind==='eye')clock.read().due&&!first()?deadline():choose()
 else if(kind==='eyetry')fight('practice')
 else if(kind==='home')rematch()
 else open()
 return true
}
const rules=[
 ['Bốn tuần','Có 28 ngày, mỗi ngày hai buổi. Mỗi kèo săn tốn một buổi; dạo phố không mất lượt săn.'],
 ['Thắng','Thắng kèo thì truyện đi tới một buổi.'],
 ['Thua kèo','Lùi một ngày. Vẫn giữ đồ, hạng và đội. Kèo thường giữ nguyên tiền. Kèo khó có báo mức phạt sẽ trừ xu và giảm máu lượt sau.'],
 ['Thua trùm truyện','Thua Bảy Móc hoặc Mắt Xanh thì lùi hai ngày để luyện thêm. Bản sao có thể đấu lại, không mất phần thưởng.'],
 ['Ngày 28','Hết ngày cuối, Mắt Xanh gọi cả đội ra cổng dù đã sẵn sàng hay chưa.'],
 ['Chuẩn bị','Nâng chỉ số QUÁI! lêDUY, Dũng, Linh lên cấp 4 để có thêm 72 máu khi đấu Mắt Xanh.']]
function open(){
 if(busy())return
 if(s.final>0)return ending()
 if(s.pending==='reward')return reward(s.branch)
 const {rows,at,now,clock:m}=line25(),mainReady=s.gate&&(m.turn>=READY42||s.retry||first())
 let events={rift:()=>G.Q11.open(),copy:copyBattle,bazaar:()=>G.Q27Skins.open(open),back:()=>{},tune:()=>tune(),gate,choose,rematch,try:()=>fight('practice'),drill:()=>go('drill'),again:()=>fight('replay'),hunt:()=>fight('hunt'),
   lead:()=>{G.Q25Hero.enable(!G.Q25Hero.enabled());open()}}
 const cta=(gateReady()?button('gate','Đấu Bảy Móc',true)+button('drill','Đấu tập trước'):'')+(s.gate&&!s.copy&&!first()?button('copy','Đấu bản sao',true):mainReady?button('choose',first()?'Thử nhánh khác':'Gặp Mắt Xanh',!first()):'')+
   (rematchReady()?button('rematch',s.won?'Tái đấu':'Đưa cả đội về',true):'')+(s.won?button('lead',G.Q25Hero?.enabled()?'Trả đội cũ':'Chọn Mắt Xanh',true)+button('tune','Rèn Generative AI · '+getLevel()+'/5')+(read(T)?button('again','Đổi vai'):''):'')+
   (s.ghost?button('hunt','Truy nã S+',true):'')+(s.watched?button('rift','Kho Dị Bản'):'' )
 const extra={xoi1:'Cư dân · Bốn gói',xoi2:'Cư dân · Mưa',xoi3:'Cư dân · Tên',hien:'Ngoài hiên',n12:'Ngày 12 · Một gói',n16:'Ngày 16 · Hôm qua ăn gì',n20:'Ngày 20 · Nhịp bốn',n24:'Ngày 24 · Mượn máy',n27:'Ngày 27 · Ai?',n29b:'Ngày 29',dance:'Điệu nhảy',fearLinh:'Linh',fearDung:'Anh Dũng',fearDuy:'QUÁI! lêDUY',ferry:'Bến tàu',radio:'Máy thu',lantern:'Đèn dầu',market:'Chợ đêm',rush:'Liều mạng',hold:'Ghìm lại',baTu:'Bà Tư',morning:'Bữa sáng'}
 const side=s.seen.filter(k=>extra[k]&&!['n12','n16','n20','n24','n27','n29b'].includes(k))
 // Cảnh cũ Ngày 29 không còn vào mạch truyện chính.
 for(const k of side)events[k]=()=>k==='n29b'?ngay29(open,false):scene(k,open,false)
 const list=rows.map((r,k)=>{
   if(r.done){
     const again=r.read&&has(r.read);if(again)events['ch'+k]=()=>scene(r.read,open,false)
     return '<li class="xong"><i>✓</i><b>'+r.name+'</b>'+(again?button('ch'+k,'Xem lại'):'')+'</li>'
   }
   if(k===at)return '<li class="nay" aria-current="step"><i>'+(k+1)+'</i><b>'+r.name+'</b><span>'+r.todo+'</span>'+'<em>'+(r.left?'Còn '+r.left+' buổi':r.id==='set'?'Thử nhánh còn lại':'Sẵn sàng')+'</em>'+'</li>'
   return k===at+1?'<li class="sau"><i>…</i><b>Còn '+(rows.length-k)+' chương chưa mở</b></li>':''
 }).join('')
 const hp=armor()
 display('<section><small>'+(now?'Chương '+(at+1)+'/'+rows.length:'Đã xong '+rows.length+' chương')+(!m.finished?'  ·  Ngày '+m.day+'/28  ·  Còn '+m.left+' buổi':'')+'</small><h2>Cốt truyện</h2>'+
  '<div class="track25"><i style="width:'+at/rows.length*100+'%"></i></div>'+
  (cta?'<div class="act25">'+cta+'</div>':'')+
  '<ol class="chuong30">'+list+'</ol>'+
  (!first()?'<p class="suc30">Sức chuẩn bị cho Mắt Xanh: <b>+'+hp+'/72 máu</b>'+(prediction()?'. Nó đang nhớ cú lướt bên '+(prediction()>0?'phải':'trái')+' của mày':'')+'.</p>':'')+
  '<details class="luat30" open><summary>Luật thế giới</summary><dl>'+rules.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl></details>'+
  (side.length?'<details class="luat30"><summary>Chuyện bên lề · '+side.length+'</summary><div class="pages25">'+side.map(k=>button(k,extra[k])).join('')+'</div></details>':'')+
  (volatile?'<small>Chỉ lưu trong phiên này</small>':'')+
  '<footer>'+button('bazaar','Chợ Tắt Đèn')+(s.fell?button('try','Đấu tập Mắt Xanh'):'')+button('back','Về đảo')+'</footer></section>',events)
 b.classList.add('so30')
 b.querySelector('.nay')?.scrollIntoView({block:'nearest'});b.scrollTop=0
}
G.Q25Campaign=Object.freeze({plan,go,line:line25,get active(){return busy()},start,started:()=>s.started,step,island,open,prepare,witness,meteor,rescue,gateReady,gateDone:()=>s.gate,
 gateWin,gateLoss,copyDone:()=>!!s.copy,owned:()=>s.won,watched:()=>!!s.watched})
if(first()&&!clock.read().finished)clock.finish()
})()
