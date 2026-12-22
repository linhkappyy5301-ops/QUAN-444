// Cầu sắt • phòng thử dùng lại mẫu, khớp máy và thời gian của trận.
(()=>{
'use strict'
const $=id=>document.getElementById(id)
const bar=document.createElement('section')
bar.id='forge26';bar.hidden=true
bar.innerHTML=`
<div class="sign26"><b>Generative AI</b><span id="info26"></span></div>
<div class="top26"><button id="pause26" aria-label="Tạm dừng">Ⅱ</button><button id="compare26">So tỉ lệ</button><button id="exit26" aria-label="Về hồ sơ">Đóng</button></div>
<div class="choose26"><button id="prev26" aria-label="Mẫu trước">‹</button><b id="name26"></b><button id="next26" aria-label="Mẫu sau">›</button></div>
<div id="spec26"></div>
<div class="control26">
 <label>Cấp <select id="level26" aria-label="Cấp triệu hồi thử"><option>1</option><option>2</option><option>3</option><option>4</option><option selected>5</option></select></label>
 <button id="auto26" aria-pressed="true">Tự gọi</button>
 <button id="cast26" class="go">I · Gọi</button>
</div>`
$('frame').append(bar)
const tags=Array.from({length:5},()=>{
 const a=document.createElement('div');a.innerHTML='<span></span><i></i>'
 $('spec26').append(a);return a
})
const text=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s}
let d=null,auto=true,halt=false,compare=false,index=15,held=false,down=false,hp=0,castkey=null
function stopHold(){held=down=false;castkey=null}
function reset(lv=5){
 const P={x:144,y:421,h:140,dir:1},E={x:886,y:412,h:150,dir:-1,id:'beast',at:0,len:1,act:'idle',move:0,hp:1e6}
 d={P,E,t:0,mode:'press',events:[],pack:[]};hp=0
 d.gen=MXFormation.form(d,lv,(m,n)=>{m.blink=.09;m.at=0;m.act='hurt';m.len=.23;hp+=n})
 if(auto)d.gen.call()
}
function begin(){
 stopHold();auto=true;halt=compare=false;index=15;bar.hidden=false
 $('level26').value='5';$('frame').classList.add('forge26')
 reset();update();$('compare26').focus({preventScroll:true})
}
function close(){
 bar.hidden=true;$('frame').classList.remove('forge26');stopHold();d=null
 $('replay').focus({preventScroll:true})
}
function update(){
 if(!d)return
 const a=d.gen,s=a.sim,ls=s.allies
 bar.classList.toggle('comparing',compare)
 text('pause26',halt?'▶':'Ⅱ')
 $('pause26').setAttribute('aria-label',halt?'Tiếp tục':'Tạm dừng')
 text('compare26',compare?'Về sân':'So tỉ lệ')
 text('info26',compare?'Cùng vạch sàn  ·  '+(index+1)+'/18':(halt?'Tạm dừng  ·  ':'')+ls.length+'/5  ·  '+Math.floor(a.energy)+' EN  ·  '+hp.toLocaleString('vi-VN')+' sát thương')
 text('name26',MXGen.pool[index].name+'  ·  '+MXGen.pool[index].rank)
 text('auto26',auto?'Tự gọi  ✓':'Tự gọi')
 $('auto26').setAttribute('aria-pressed',String(auto))
 $('cast26').disabled=halt
 $('pause26').hidden=compare
 text('cast26',s.wait?'I  ·  '+(Math.ceil(s.wait/100)/10).toFixed(1).replace('.',',')+' s':'I  ·  Gọi')
 for(let i=0;i<5;i++){
   let a=ls.find(a=>a.slot===i),tag=tags[i]
   const name=a?a.template.name:'0'+(i+1)
   if(tag.firstChild.textContent!==name)tag.firstChild.textContent=name
   tag.classList.toggle('loaded',!!a)
   tag.style.setProperty('--t',a?(a.end-s.time)/10000:0)
   tag.style.setProperty('--c',a?.template.color||'#493724')
 }
}
function change(j){index=(18+index+j)%18;update()}
function flip(){compare=!compare;stopHold();update()}
function pause(){stopHold();halt=!halt;update()}
function fire(){if(!halt&&!compare&&d){d.gen.call();update()}}
$('pause26').onclick=pause
$('compare26').onclick=flip
$('cast26').onpointerdown=e=>{
 if(!d||e.button!==0||halt||compare)return
 e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);castkey=e.pointerId;down=true;fire()
}
$('cast26').onpointerup=$('cast26').onpointercancel=$('cast26').onlostpointercapture=e=>{if(castkey===e.pointerId)down=false}
$('cast26').onclick=e=>{if(!e.detail)fire()}
$('level26').onchange=e=>{halt=false;stopHold();reset(+e.target.value);update()}
$('auto26').onclick=()=>{auto=!auto;update()}
$('exit26').onclick=close
$('prev26').onclick=()=>change(-1);$('next26').onclick=()=>change(1)
window.addEventListener('blur',()=>{if(d){stopHold();halt=true;update()}})
function key(e){
 const k=e.key.toLowerCase()
 if(e.type==='keyup'){if(k==='i')held=false;return}
 if(!['i','p','t','escape','arrowleft','arrowright','c'].includes(k))return
 if(k.startsWith('arrow')&&!compare)return
 e.preventDefault();if(e.repeat)return
 if(k==='escape'){if(compare)flip();else close();return}
 if(k==='c')return flip()
 if(compare){if(k.startsWith('arrow'))change(k==='arrowleft'?-1:1);return}
 if(k==='p')return pause()
 if(k==='t')return $('auto26').click()
 if(k==='i'){held=true;fire()}
}
function ruler(c,pen,img){
 const x=500,y=421,unit=1.48,t=d.t
 MXStage.draw(c,img,t,{reduce:true,arms:4,energy:.29,focus:.9})
 c.save();c.fillStyle='#0f0a06a6';c.fillRect(0,0,1000,540)
 c.strokeStyle='#dfca985e'
 for(let j=0;j<=200;j+=25){
    c.lineWidth=j%50?1:1.8;c.beginPath();c.moveTo(42,y-j*unit);c.lineTo(958,y-j*unit);c.stroke()
    if(j%50===0){c.font='16px de';c.fillStyle='#f0c484';c.fillText(j+'',14,y-j*unit+4)}
 }
 pen.sprite(155,y,85*unit,1,0,'idle',0,{reduce:true})
 MXGen.draw(c,MXGen.pool[index],x,y,unit,1,3,0,true)
 MXGen.draw(c,MXGen.pool[15],845,y,unit,-1,3,0,true)
 c.textAlign='center';c.font='22px de';c.fillStyle='#ffedc4'
 for(let [x,name] of [[155,'Mắt Xanh'],[500,MXGen.pool[index].name],[845,'QUÁI! lêDUY']])c.fillText(name,x,462)
 c.restore()
}
function draw(dt,c,pen,img,reduce,cue){
 if(compare)return ruler(c,pen,img)
 const {P,E,gen:g}=d
 if(!halt){
    let left=dt
    while(left>1e-6){const h=Math.min(1/120,left);g.step(h,held||down||auto);d.t+=h;E.at+=h;left-=h}
    E.blink=Math.max(0,E.blink-dt)
    if(E.at>=E.len)E.act='idle'
    d.events.forEach(cue);d.events.length=0
 }
 const t=d.t,p=g.progress()
 MXStage.draw(c,img,t,{reduce,arms:4,energy:p==null?.35:.95,focus:.15})
 pen.shadow(E.x,E.y,E.h);pen.actor(E,t,reduce,{})
 g.group(c,reduce)
 pen.shadow(P.x,P.y,P.h);pen.sprite(P.x,P.y,P.h,1,t,'idle',0,{gen:p,reduce})
 g.light(c,pen,reduce)
 if(!halt)update()
}
window.MXPress={begin,draw,close,key,get active(){return !!d}}
})()
