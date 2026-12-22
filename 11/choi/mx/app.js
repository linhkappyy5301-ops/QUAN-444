/* Duyệt nhân vật • sử dụng cục bộ, không đọc hoặc ghi hồ sơ. */
(()=>{
'use strict'
let level26=5,script='',track=null,trace=null,issued=false
const embedded=parent!==window
function tell(type,data={}){
 if(embedded)parent.postMessage({channel:'mat-xanh',type,...data},'*')
}
function quit(){
 if(!issued&&script&&script!=='practice'&&duel?.d.outcome){return submit(duel.d)}
 tell('exit')
}
function submit(d){
 if(issued)return
 issued=true
 if(script==='replay'){tell('exit');return}
 tell('settled',{won:d.outcome==='won',trace:d.outcome==='won'&&track?track.dump():null})
}
const $=id=>document.getElementById(id),scr=$('screen'),c=scr.getContext('2d',{alpha:false})
const {book,skillName}=MXKit,{sin,cos,PI,min,max,floor,abs}=Math
const files={mx:'mx.webp',...MXStage.files,...MXCast.files},img={}
const icons=[
'M3 20 Q18 -1 37 20 Q19 40 3 20Z M20 11 C10 18 12 27 20 30 C30 25 28 15 20 11Z M20 16V24 M5 10L9 13M31 13L35 10M20 4V8',
'M12 4Q2 16 9 36L13 22L12 4 M21 3Q12 20 18 33L22 21Z M31 6Q22 17 27 33L32 20Z',
'M14 7L26 3L34 7V31L24 36L14 33V24M26 3V35 M2 20H21L15 14 M21 20L15 26 M6 11H12M4 30H10',
'M4 16L4 5H14 M25 5H35V16 M35 24V35H26 M15 35H4V25 M10 18L18 10L17 16Q35 15 27 30Q27 19 17 22L18 27Z',
'M5 6L12 2L17 8L10 14L5 6 M11 9L17 16L23 11L17 5M19 14L26 21 M26 15L31 20Q36 28 27 34Q13 41 9 25L7 26L11 17L19 26L14 24Q19 34 25 29Q30 25 24 21L22 20Z',
'M21 33Q0 19 12 12Q17 9 20 15Q28 7 31 15Q34 21 21 33 M5 13L2 21L10 30 M36 11L38 21L32 29 M19 4V9M10 3L13 8M30 3L27 7 M12 20H16L19 17L22 24L25 19H29',
'M3 27L19 12L26 17L31 8 M23 8H32V16 M5 34L17 23 M20 26L29 22L36 26L27 30Z M27 24V29',
'M13 26V9L31 4V23Q31 30 24 29Q15 27 24 22L31 21M13 29Q9 37 3 33Q-2 26 13 26V29 M14 14L31 10 M4 8L8 12M3 15L8 17M34 30L37 35',
'M3 13L20 4L37 13L20 22Z M3 20L20 29L37 20 M3 27L20 36L37 27 M13 13Q20 4 27 13Q20 22 13 13 M20 12V14']
function svg(d){return '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+d+'"/></svg>'}
$('leave').onclick=quit
window.addEventListener('message',e=>{
 if(!embedded||e.source!==parent||script||!ready||e.data?.channel!=='mat-xanh')return
 const {kind,muted}=e.data
 if(!['practice','first','return','replay','hunt'].includes(kind))return
 script=kind;trace=e.data.trace;if(script==='replay')level26=Number.isInteger(e.data.level)?e.data.level:1;issued=false
 sound=!muted;audioIcon()
 $('leave').hidden=false
 if(script==='practice'){return}
 $('leave').textContent=script==='replay'?'Bỏ qua':'Rút lui'
 if(script==='replay'&&!MXReplay.valid(trace)){tell('exit');return}
 start(script==='replay'?'replay':'boss')
 if(script!=='replay'){
   const d=duel.d
   d.P.hp=d.P.max+=min(72,max(0,Number(e.data.armor)||0))
   if(abs(e.data.foot)===1)d.learned=e.data.foot
 }
 if(script==='first'){
  let d=duel.d
  d.first=true;d.branch=e.data.branch;d.E.hp=d.E.max=1380;d.E.h=175
  d.toast={dur:3,col:'#ffda82',str:d.branch==='rush'?'Liều mạng   ·   Đòn mạnh, dễ mất máu':'Ghìm lại   ·   Né đúng lúc để phản công'}
  label($('enemy').firstElementChild,'Mắt Xanh')
 }else if(script==='return')track=MXReplay.tape()
 if(script==='hunt'){duel.d.E.hp=duel.d.E.max=3340}
 if(script==='replay'){
   label($('enemy').firstElementChild,'XUÂN VỀ')
   duel.d.toast={dur:4,col:'#c8f273',str:'Thử bước đi…'}
 }
})
let reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,sound=true,duel=null,focus=8,preview=null,age=0,last=0,hold={},pointer={},analog={},pen,ready=false,paused=false,done=false,labtime=99,nowshow=0,idx=-1
const goAudio=()=>{if(sound)MXAudio.enable(true)}
function audioIcon(){
 $('mute').setAttribute('aria-pressed',String(sound))
 $('mute').innerHTML=svg('M3 14H11L21 6V34L11 26H3Z '+(sound?'M26 13Q33 20 26 27 M31 8Q43 20 31 32':'M26 14L37 26 M37 14L26 26'))
}
audioIcon()
$('mute').onclick=()=>{sound=!sound;MXAudio.enable(sound);audioIcon();if(sound)MXAudio.play('tap')}
function label(el,v){if(el.textContent!==v)el.textContent=v}
function cue(key){if(sound)MXAudio.play(key)}
const buttons=book.map(([name,type,desc,k],i)=>{
 const b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name)
 b.innerHTML=svg(icons[i])+(k?'<small>'+k+'</small>':'')
 b.onclick=()=>select(i,true);$('skills').append(b);return b
})
function select(i,play){
 focus=i;buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 const [name,type,desc]=book[i];label($('move'),name);label($('kind'),type);label($('desc'),desc)
 if(!preview)label($('replay'),i===8?'Thử triệu hồi  ↗':'↻   Xem chiêu')
 if(!play)return
 goAudio()
 if(i===8){endPreview();MXPress.begin();return}
 labtime=0;nowshow=0;idx=-1;preview=null
 if(i===7||i===6){
    preview=MXKit.duel(i===7?'swarm':'ally')
    let d=preview.d
    if(i===7){d.P.h=213;d.P.x=222;d.E.x=765;d.pack[0].x=480;d.pack[1].x=927;preview.action('l')}
    else{d.delay=0;preview.step(.01)}
    $('frame').classList.add('demo')
    label($('replay'),'×   Đóng')
 }else{
    endPreview();labtime=0
    cue(['record','swing','dash','guard','chain','heart'][i])
 }
}
function endPreview(){
 preview=null;labtime=99;$('frame').classList.remove('demo');label($('replay'),focus===8?'Thử triệu hồi  ↗':'↻   Xem chiêu')
}
select(focus,false)
$('replay').onclick=()=>{if(preview)endPreview();else select(focus,true)}
function dossier(t){
 MXStage.draw(c,img,t,{arms:4,energy:.55,reduce:reduced,focus:.18})
 const ts=Math.floor(t*24)/24,l=labtime,go=l<2.22,mode=go?focus:-1
 let x=700,y=459,h=366,act='idle',p=0,o={reduce:reduced},ph=l%0.57
 pen.halo(x-13,y-217,284,'224,146,54',.25)
 const drift=reduced?0:sin(ts*1.2)
 c.save()
 for(let i=0;i<19;i++){
   c.fillStyle=i%4?'#f7cc7e9c':'#b5f074a0'
   c.fillRect(435+(i*167)%535+drift*13,466-(i*73+ts*(11+i%4)*2)%404,i%3+1,2)
 }
 c.restore()
 if(mode===0||mode===3){
   let a=mode===0?l/2.2:l/1.21
   if(a<1){pen.gate(x,y-h/2,257,h*.89,.04,sin(a*PI));o.signal=1;act='wind';p=sin(a*PI)
      if(a>.3)pen.effect({type:'record',age:a-.3,dur:.7,x:x-30,y:y-188},ts,reduced)
   }else {act='attack';p=(l-1.21)/.76}
 }
 if(mode===1&&l<1.71){act='attack';p=ph/.57}
 if(mode===2&&l<1.72){
    act='dash';x=760-128*sin(l*PI/1.72)
    pen.gate(786,y-h*.5,144,h,.04,sin(l*PI/1.72))
    pen.gate(540,y-h*.5,121,h,-.05,sin(l*PI/1.72))
 }
 if(mode===4&&l<1.74){
    x=782;p=Math.min(1,l*.6);act='heavy'
    pen.gate(493,273,115,172,-.12,sin(p*PI))
    pen.chain(751,313,674-186*sin(p*PI),262,57,2.1,true)
 }
 if(mode===5){o.evolve=true;o.signal=1;h=336;if(l>1.6){act='attack';p=(l-1.6)/.62}}
 pen.shadow(x,y,h)
 if(mode<0&&focus===8&&!reduced){
    const moment=(ts+.12)%6
    if(moment<.88)o.gen=moment/.88
 }
 pen.sprite(x,y,h,-1,ts,act,p,o)
 if((mode===1||mode===3)&&act==='attack'&&p>.28&&p<.84){
   pen.effect({type:'arc',x:565,y:365,dur:.56,age:p-.28,dir:-1,c:'#ebff89',kind:'claw'},ts,reduced)
   const n=floor(l/.57)
   if(n!==idx){idx=n;cue('slash')}
 }
 if(mode===5&&l>1.38)pen.effect({type:'close',x:515,y:292,dur:.83,age:l-1.38,c:'#d7ff80'},ts,reduced)
}
function scene(d,isPreview=false){
 const {P,E,t,boss,hero}=d
 let party=[...d.pack,P,E].sort((a,b)=>a.y-b.y)
 c.save()
 if(!reduced&&d.shake>0)c.translate(sin(71*t)*d.shake*3,cos(118*t)*d.shake*2)
 MXStage.draw(c,img,t,{reduce:reduced,arms:d.first?4:d.phase,energy:d.buff?1:.28,open:0})
 if(d.w)pen.warn(d.w,d,reduced)
 for(let a of d.pack)if(a.warn)pen.warn(a.warn,d,reduced)
 if(d.dance){
    const {x,y}=d.dance
    pen.halo(P.x,P.y-79,178,'153,211,35',.21);pen.halo(x,y-66,145,'238,168,50',.14)
 }
 for(let a of party)if(a.hp||a.at<.51)pen.shadow(a.x,a.y,a.h)
 if(d.gen)d.gen.group(c,reduced)
 for(let a of d.visitors){
   const u=a.age
   c.save();c.globalAlpha=min(1,u*8,(.95-u)*4)
   pen.shadow(a.x,a.y,117)
   pen.actor({id:a.who,x:a.x,y:a.y,h:a.who==='mx'?135:a.who==='dung'?111:114,dir:a.dir,at:u,act:'attack',len:.72},t,reduced,{signal:true})
   c.restore()
 }
 for(let a of party){
   c.save()
   if(a.id.startsWith('mob')){
     if(!a.hp&&a.at>.55){c.restore();continue}
     if(!a.hp)c.globalAlpha=max(0,1-a.at*2)
     if(a.hp&&!d.dance){let y=a.y-a.h-10;c.fillStyle='#160e09';c.fillRect(a.x-25,y,50,6);c.fillStyle='#e99050';c.fillRect(a.x-24,y+1,48*a.hp/a.max,4)}
   }
   if(a===P&&d.guard)pen.gate(P.x,P.y-P.h*.5,111,159,.06,min(1,d.guard*9))
   if(a===E&&d.vulnerable)pen.halo(a.x,a.y-a.h*.5,112,'190,255,69',.28)
   if(a===P&&d.inv&&d.dash)c.globalAlpha=.7
   if(a===E&&d.first)firstEye(c,E,t,d);else pen.actor(a,t,reduced,{gen:a===P&&d.gen?d.gen.progress():null,boss:a===E&&boss,held:d.phase,evolve:a===P&&!!d.buff,signal:a===P?d.guard||d.echo||d.dance:d.vulnerable})
   c.restore()
 }
 if(d.gen)d.gen.light(c,pen,reduced)
 for(let f of d.fx)pen.effect(f,t,reduced)
 if(d.mode==='replay')MXReplay.labels(c,d,reduced)
 if(d.dance)pen.dance(d.dance,P.x,P.y,P.h,reduced)
 c.restore()
 if(isPreview){
    c.save()
    const voice=d.dance?'HÒA MỘT GIAI ĐIỆU':focus===6?'ĐÓN ĐẦU':'TỈNH LẠI'
    c.fillStyle='#120b08bb';c.fillRect(317,42,366,78)
    c.fillStyle='#ffe5a6';c.font='34px de';c.textAlign='center';c.fillText(voice,500,85)
    for(let i=0;i<4;i++){c.fillStyle=i*0.5<=t?'#dbff7d':'#6d5131';c.fillRect(405+49*i,100,42,4)}
    c.restore()
 }
}
function clearInputs(){
 hold={};pointer={};analog={};$('stick').firstElementChild.style.transform=''
 document.querySelectorAll('.pressed').forEach(el=>el.classList.remove('pressed'))
}
function control(k){
 if(!duel||paused||duel.d.outcome)return
 if(k==='j')hold.j=true
 else {if(k==='i'&&duel.d.gen)hold.i=true;duel.action(k)}
}
const names={l:'Nhảy',q:'Sáu tay',u:'Đón',i:'Gọi',o:'Móc',j:'Đánh',k:'Lướt',1:'Linh',2:'Dũng'}
let keys={}
function setKeys(d){
 keys={};$('controls').replaceChildren()
 for(const k of (d.mode==='replay'?'lquoikj':d.hero?'l12quoikj':'12quikj')){
    let b=document.createElement('button');b.dataset.key=k
    b.setAttribute('aria-label',k==='l'?book[7][0]:names[k]+' '+k)
    b.innerHTML='<span class="cool"></span><span class="key">'+k.toUpperCase()+'</span><span>'+names[k]+'</span>'
    b.onpointerdown=e=>{
      if(e.button!==0)return
      e.preventDefault();b.setPointerCapture(e.pointerId);pointer[e.pointerId]=k;b.classList.add('pressed');control(k)
    }
    b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{
       if(pointer[e.pointerId]===k){delete pointer[e.pointerId];b.classList.remove('pressed');if(k==='j'||k==='i')hold[k]=false}
    }
    b.onclick=e=>{if(e.detail===0){if(k==='j')duel.action('j');else control(k)}}
    keys[k]=b;$('controls').append(b)
 }
}
let pad=$('pad')
pad.onpointerdown=e=>{e.preventDefault();pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{
 if(!pad.hasPointerCapture(e.pointerId))return
 let r=pad.getBoundingClientRect(),x=(e.clientX-r.x)/r.width*2-1,y=(e.clientY-r.y)/r.height*2-1
 const z=max(1,Math.hypot(x,y));x/=z;y/=z
 $('stick').firstElementChild.style.transform='translate('+x*55+'%,'+y*55+'%)'
 analog={x:abs(x)>.17?x:0,y:abs(y)>.17?y:0}
}
pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=()=>{analog={};$('stick').firstElementChild.style.transform=''}
function held(){return {x:analog.x||Number(!!hold.d)-Number(!!hold.a),y:analog.y||Number(!!hold.s)-Number(!!hold.w),j:hold.j,i:hold.i}}
function start(mode){
 if(!ready)return
 goAudio();endPreview();clearInputs()
 paused=false;done=false;$('sheet').hidden=true
 $('front').hidden=true;$('battle').hidden=false;$('frame').classList.add('play');$('stop').hidden=false
 duel=mode==='replay'?MXReplay.duel(trace,level26):MXKit.duel(mode,level26)
 const {d}=duel
 label($('me').firstElementChild,d.hero?'Mắt Xanh':'QUÁI! lêDUY')
 label($('enemy').firstElementChild,d.boss?'Mắt Xanh  ·  S+':'Bản ghi Bảy Móc')
 d.toast={dur:2.82,col:'#ffeac5',str:d.hero?'Giữ I gọi đồng minh   ·   L nhảy':d.boss?'Dụ trùm đánh hụt để mở mắt':'Gọi Mắt Xanh khi thấy vệt đỏ'}
 setKeys(d);cue('chain');hud(d)
}
function hud(d){
 const {P,E,w}=d
 for(let [id,a] of [['me',P],['enemy',E]]){
    let panel=$(id)
    label(panel.querySelector('span'),a.hp+' / '+a.max)
    panel.querySelector('i').style.width=a.hp/a.max*100+'%'
 }
 $('power').style.width=d.meter+'%'
 label($('me').lastElementChild,(d.hero?(d.echo?'Đã học '+skillName[d.echo]:'Ô nhớ trống'):'Máu & Sắt')+'   ·   '+Math.floor(d.meter)+'%')
 label($('enemy').lastElementChild,d.mode==='replay'?'Bản ghi trận thắng':d.first?(d.vulnerable?'Lộ đồng tử':'Giáp xưởng'):d.boss?(d.vulnerable?'Hở mắt':'Giáp đóng')+'   ·   '+d.phase+'/4 tay giữ cổng':d.hero?('Dị thể   '+[E,...d.pack].filter(m=>m.hp).length+'/3'):'Đối luyện')
 label($('warning'),d.dance?'Hòa một giai điệu  ·  '+(2-d.dance.age).toFixed(1).replace('.',',')+' giây':w?((w.read?'Đánh đón':skillName[w.kind])+'   ·   '+w.left.toFixed(1).replace('.',',')):'')
 label($('toast'),d.toast?.str||'');$('toast').style.color=d.toast?.col||'#ffe5b0'
 const tag=$('prints')
 tag.hidden=!d.gen
 if(d.gen){
   const g=d.gen,ls=g.sim.allies
   label(tag,Math.floor(g.energy)+' EN   /   '+ls.length+' bản thể')
 }
 for(let [k,b] of Object.entries(keys)){
   let ratio=k==='q'?1-d.meter/100:k==='j'?0:(d.cd[k]||0)/(MXKit.cd[k]||1)
   if(k==='i'&&d.gen)ratio=d.gen.sim.wait/d.gen.sim.cooldown
   let name=names[k]
   if(!d.hero)name=({u:'Lao',i:'Nện',q:'Bùng nổ',1:d.boss?'Linh':'Chặn'})[k]||name
   if(k==='u'&&d.echo)name=skillName[d.echo]
   if(k==='k'&&d.dash){name='Ghìm';ratio=0}
   label(b.lastElementChild,name);b.firstElementChild.style.height=min(100,100*ratio)+'%'
   label(b.children[1],ratio>0&&k!=='q'?Math.ceil(k==='i'&&d.gen?d.gen.sim.wait/1000:d.cd[k])+'s':k.toUpperCase())
   b.classList.toggle('ready',!ratio&&((k==='i'&&!!d.gen)||'ql'.includes(k)||k==='u'&&!!d.echo||k==='1'&&d.mode==='ally'))
 }
}
function home(){
 $('sheet').hidden=true;$('front').hidden=false;$('battle').hidden=true;$('frame').classList.remove('play');$('stop').hidden=true
 paused=false;done=false;duel=null;clearInputs();endPreview()
}
function sheet(final=false){
 if(paused)return
 clearInputs();paused=true;done=final
 const d=duel?.d
 const w=d?.outcome==='won'
 $('sheet').hidden=false;$('over').textContent=final?'Kết quả đấu thử':'Quận 444   /   Sân thử riêng'
 $('sheetTitle').textContent=final?w?(d.boss?'Bốn tay đã buông cổng':'Thắng kèo'):'Thử lại một nhịp':d?'Tạm dừng':'Cách chơi'
 let note=d?.hero?'Học được '+d.caught+' đòn, trả lại '+d.copies+' lần. Cả bầy va vào nhau '+d.bursts+' lần.':d?.boss?'Đã gỡ '+(4-d.phase)+'/4 tay ghì cổng.':'Cùng Mắt Xanh chặn đường lao của Bảy Móc.'
 $('copy').innerHTML=final?'<p>'+note+'</p><p>'+(!w?(d.boss?'Ấn K hai lần để ghìm chân. Khi mắt lộ, bấm U áp sát rồi giữ J.':'Giữ J để tự áp sát. Nhìn vệt đỏ rồi lướt ngay trước khi địch ra đòn.'):'Đấu thử không thay đổi hồ sơ hay mở nhân vật.')+'</p>':
 '<p><b>WASD, phím mũi tên</b> hoặc cần trái để đi. Giữ <b>J</b> đánh gần, <b>K</b> lướt. Bấm K lần nữa để ghìm. Đủ lực thì ấn <b>Q</b>.</p>'+
 (!d||d.hero?'<p><b>L</b> nhảy, gom quái và cho nổ. Giữ <b>I</b> gọi bản thể 10 giây. <b>O</b> giật xích. <b>U</b> học và trả đòn.'+(d?.mode==='replay'?'':' <b>1 / 2</b> gọi Linh hoặc Dũng.')+'</p>':'<p><b>U</b> lao tới, <b>I</b> nện đất. <b>1</b> gọi '+(d.boss?'Linh làm chậm.':'Mắt Xanh để chặn địch đang lấy đà.')+' <b>2</b> gọi anh Dũng chụp điểm yếu.</p>')+
 (d?.boss?'<p>Trùm học thói quen ra đòn. Đổi hướng sau khi nó khóa mục tiêu, rồi đánh lúc mắt mở.</p>':!d?'<p>Bản thử mượn nhân vật. Trong cốt truyện, thắng Mắt Xanh lần đầu, sưu tầm đủ bộ gốc rồi thắng dạng tiến hóa để mở nhân vật.</p>':'')
 if(script&&script!=='practice'){
   $('over').textContent=script==='replay'?'Chơi tiếp  /  Bản ghi':script==='hunt'?'Truy nã  /  S+':'Trước cổng đảo'
   $('retry').hidden=true
   $('back').textContent=script==='replay'?'Bỏ qua':'Rút lui'
 }
 $('resume').textContent=final?'Đấu lại':d?'Tiếp tục':'Đã hiểu';$('retry').hidden=!d||final||!!(script&&script!=='practice');$('back').hidden=!d
 $('resume').focus({preventScroll:true})
}
function resume(){if(done){start(duel.d.mode);return}paused=false;$('sheet').hidden=true;$('resume').blur();last=0}
$('resume').onclick=resume;$('retry').onclick=()=>start(duel.d.mode);$('back').onclick=()=>script&&script!=='practice'?quit():home()
$('help').onclick=$('stop').onclick=()=>{if(!paused&&!duel?.d.outcome)sheet()}
for(let b of document.querySelectorAll('[data-duel]'))b.onclick=()=>start(b.dataset.duel)
function key(e){
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(MXPress.active){MXPress.key(e);return}
 let k=({arrowright:'d',arrowleft:'a',arrowdown:'s',arrowup:'w',r:'u',v:'i'})[e.key.toLowerCase()]||e.key.toLowerCase()
 if(e.type==='keyup'){delete hold[k];keys[k]?.classList.remove('pressed');return}
 if(paused){
    if(k==='escape'){done?home():resume();e.preventDefault()}
    if(k==='tab'){let a=Array.from($('sheet').querySelectorAll('button:not([hidden])'));a[(a.indexOf(document.activeElement)+a.length+(e.shiftKey?-1:1))%a.length].focus();e.preventDefault()}
    return
 }
 if(e.repeat)return
 if(k==='m'){$('mute').click();return}
 if(k==='?'){sheet();return}
 if(duel){
    if(k==='escape'){if(!duel.d.outcome)sheet();return}
    if('wasd'.includes(k)||keys[k]){
       e.preventDefault();hold[k]=true
       if(keys[k]){keys[k].classList.add('pressed');control(k);if(k==='j')duel.action('j')}
    }
 }else{
   if(k==='escape'){endPreview();return}
   if(k==='enter'&&document.activeElement===document.body)start('swarm')
   let i=book.findIndex(b=>b[3].toLowerCase()===k)
   if(i>=0)select(i,true)
   if(['arrowleft','arrowright'].includes(e.key.toLowerCase()))select((focus+book.length+(k==='a'?-1:1))%book.length,true)
 }
}
window.addEventListener('pointerdown',goAudio,{capture:true})
window.addEventListener('keydown',goAudio,{capture:true})
window.addEventListener('keydown',key);window.addEventListener('keyup',key)
window.addEventListener('blur',()=>{clearInputs();if(duel&&!duel.d.outcome)sheet()})
function tick(dt){
 if(paused||!ready)return
 age+=dt;labtime+=dt
 const m=duel||preview
 c.setTransform(scr.width/1000,0,0,scr.height/540,0,0)
 if(MXPress.active){MXPress.draw(dt,c,pen,img,reduced,cue);return}
 if(!m){dossier(age);return}
 const d=m.d;let remain=dt
 while(remain>1e-7){
    let delta=min(remain,1/90)
    if(preview&&focus===6&&d.t>.41&&nowshow===0){m.action('1');nowshow=1}
    if(!preview||d.t<(focus===7?2.37:1.71)){m.step(delta,held());if(!preview&&track&&!d.finish)track.sample(d,delta)}
    remain-=delta
 }
 for(let k of d.events)cue(k);d.events.length=0
 scene(d,!!preview)
 if(duel){hud(d);if(d.finish>1.7){
    if(script&&script!=='practice')submit(d)
    else sheet(true)
 }}
 else if(labtime>2.65)endPreview()
}
function frame(ts){
 const dt=last?min(.09,(ts-last)/1000):.0167
 if(!last||dt>.014||paused){last=ts;tick(dt)}
 requestAnimationFrame(frame)
}
Promise.all([...Object.entries(files).map(([id,name])=>new Promise((resolve,reject)=>{
 const a=img[id]=new Image();a.onload=resolve;a.onerror=()=>reject(name);a.src=window.MX_FILES?.[name]||name
})),MXGen.ready,document.fonts.load('16px de'),document.fonts.load('16px viet')]).then(()=>{
 pen=MXPaint(c,img);ready=true;$('loading').hidden=true;tell('ready');requestAnimationFrame(frame)
}).catch(name=>label($('loading'),'Thiếu tệp hình  ·  '+name))
})()
