/* Quận 444 • Mắt Xanh / Bản thử tách khỏi hồ sơ. Đồng hồ mô phỏng dùng giây. */
(()=>{
'use strict'
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), sign=x=>x<0?-1:1
const book=[
 ['Học lỏm','Nội tại','Né đúng lúc đòn chạm tới. Mắt ở ngực ghi lại cú đó cho ô U. Chỉ giữ một đòn, dùng xong mới học tiếp.',''],
 ['Gõ cửa','Đánh thường','Giữ J để cào, nện rồi cắn. Cú thứ ba hất đối thủ ra xa. Giữ hướng tiến để áp sát.','J'],
 ['Lọt khe','Lướt','Lách qua một khung cửa rời. Nhấn K lần nữa để ghìm chân. Đúng lúc bị đánh, bóng ở lại học thay mày.','K'],
 ['Mượn tay','Chiêu I','Chưa có đòn thì bấm U đón cú đánh. Khi mắt đã nhớ, áp sát, bấm U trả đúng một lần. Vuốt, lao hoặc nện đất.','U'],
 ['Giật xích','Chiêu II','Kéo địch về tầm cắn và ghì chân. Nếu nó đang lấy đà, đuôi móc kéo mày tới chỗ nó.','O'],
 ['Vì ta có thể','Tuyệt kỹ','Trái tim nhỏ bung bốn tay. Bóng tự đánh lại ba đòn trúng gần nhất, rồi cả sáu tay khép lại. Trong lúc đó mày vẫn đánh được.','Q'],
 ['Đón đầu','Hỗ trợ','Khi QUÁI! lêDUY dẫn đội, gọi Mắt Xanh ngay lúc đối thủ lấy đà. Nó chặn cú lao ở điểm đáp và để lộ sơ hở.','1'],
 ['Hòa một giai điệu','Vũ điệu','Mắt Xanh nhảy bốn nhịp. Cả bầy lao vào nhau, nổ trong giây đầu. Sau hai giây, những con còn sống tỉnh lại.','L'],
 ['Generative AI','Triệu hồi','Giữ I để gọi đồng minh trong 10 giây. Có thể ra quái hạng S hoặc QUÁI! lêDUY. Cấp 5 giữ được tới 5 bản thể.','I']
]
const skillName={claw:'Vuốt',rush:'Lao',quake:'Nện đất',hook:'Giật xích',bite:'Cắn',hit:'Gõ cửa'}
const cd={k:1.18,u:2.6,i:4.4,o:4.4,1:6,2:7,l:10}
const stats={duy:320,mx:300,beast:1740,boss:2720}
const unit=(id,x,h,dir)=>({id,x,y:430,h,dir,hp:stats[id],max:stats[id],act:'idle',at:0,len:0,blink:0,stun:0,move:0,dx:0})
const pose=(a,act,d)=>{a.act=act;a.at=0;a.len=d}
function body(mode){
 const boss=mode==='boss',hero=mode==='main'||mode==='swarm'
 return {mode,boss,hero,P:unit(hero?'mx':'duy',235,hero?135:121,1),E:unit(boss?'boss':'beast',760,boss?209:159,-1),
  t:0,delay:1.05,meter:0,cd:{},history:[],echo:null,phase:4,finish:0,outcome:'',w:null,buff:0,inv:0,dash:0,guard:0,
  combo:0,lastJ:-2,count:0,hit:0,caught:0,dodged:0,copies:0,vulnerable:0,fx:[],visitors:[],n:0,
  memo:'',repeat:0,events:[],toast:null,ult:null,shake:0,stop:0,buttons:{},travel:0,lastDash:-2,brake:false,slow:0}
}
function duel(mode,level=5){
 const d=body(mode),{P,E,boss,hero}=d
 const fx=(type,x,y,dur,opt={})=>d.fx.push({type,x,y,dur,age:0,...opt})
 const cue=(s)=>d.events.push(s)
 const hint=(str,dur=1.35,col='#ffe5b0')=>{d.toast={str,dur,col}}
 const gain=n=>d.meter=clamp(d.meter+n,0,100)
 const charge=(a,b,push)=>{a.x=clamp(a.x+sign(b.x-a.x)*Math.min(push,Math.max(0,Math.abs(b.x-a.x)-87)),61,939)}
 const towards=(a,b)=>{a.dir=sign(b.x-a.x)}
 const dist=()=>Math.abs(E.x-P.x), close=(x,y,w,r=62)=>Math.abs(x-P.x)<=w&&Math.abs(y-P.y)<=r
 const pack=d.pack=mode==='swarm'?[unit('mob1',509,82,-1),unit('mob2',894,75,-1)]:[]
 if(pack.length){
   pack[0].y=462;pack[1].y=378
   pack.forEach((m,i)=>{m.hp=m.max=i?374:412;m.clock=3.5+2.4*i;m.dead=0})
 }
 d.dance=null;d.bursts=0
 const color=hero?'#c8ef61':'#ffae5c'
 const spark=(x,y,c='#ffce8b')=>fx('spark',x,y,.35,{c})
 const shock=(f=1)=>{d.shake=Math.max(d.shake,f);d.stop=.035*f}
 function end(ok){
   d.dance=null;d.outcome=ok?'won':'lost';d.w=null;d.pending=null;d.guard=d.inv=d.dash=d.stop=0;d.ult=null
   pose(ok?E:P,'dead',1.7);cue(ok?'victory':'lost')
 }
 function hitMob(m,amount){
    if(m.hp<=0)return
    const n=Math.min(m.hp,Math.round(amount));m.hp-=n;m.blink=.1
    fx('num',m.x,m.y-m.h,.43,{num:n,c:color})
    spark(m.x,m.y-m.h*.5,color)
    if(!m.hp){pose(m,'dead',.59);m.warn=null}
 }
 if(hero&&window.MXFormation){
    d.gen=MXFormation.form(d,level,(e,amount)=>{
      if(d.outcome||d.dance||e.hp<=0)return
      if(e!==E&&d.mode!=='replay')return hitMob(e,amount)
      const n=Math.min(E.hp,Math.max(1,Math.round(amount)))
      E.hp-=n;E.blink=.1;spark(e.x,e.y-e.h*.5,color)
      fx('num',e.x,e.y-e.h*.8,.51,{num:n,c:color})
      if(E.hp<=0)end(true)
    })
 }
 function startDance(){
   if(!hero||d.cd.l>0||d.ult||d.dash||P.stun>0)return
   const all=[E,...pack].filter(m=>m.hp>0)
   const x=clamp(all.reduce((r,m)=>r+m.x,0)/all.length,185,815)
   const y=all.reduce((r,m)=>r+m.y,0)/all.length
   const marks=all.map((m,i)=>{
     m.warn=null;m.stun=0
     const dir=i===0?sign(x-P.x):i===1?-1:1
     return {m,x:m.x,y:m.y,side:all.length===1?0:i===0?0:i===1?-1:1,dir}
   })
   d.dance={age:0,x,y,marks,hit:false};d.w=d.pending=null;d.guard=d.stop=d.vulnerable=0
   d.cd.l=cd.l;d.inv=2;d.delay=.6;d.toast=null
   pose(P,'dance',2);towards(P,{x});cue('dance')
 }
 function choreograph(dt){
   const a=d.dance, t=a.age=Math.min(2,a.age+dt)
   const approach=clamp((t-.23)/.70,0,1)**2
   const fly=clamp((t-.93)/.48,0,1)
   for(let {m,x,y,side,dir} of a.marks){
     if(!m.hp)continue
     if(t<.93){
       m.x=x+(a.x+side*19-x)*approach+dir*Math.sin(t/.93*Math.PI)*26
       m.y=y+(a.y-y)*approach
       m.dir=sign(a.x-m.x);m.act='run';m.move=t*3.4;m.len=.3;m.at=t%.3
     }else{
       m.x=clamp(a.x+side*(19+122*(1-(1-fly)**3))+(!side?dir*24*fly:0),65,935)
       m.y=clamp(a.y+side*34*fly,375,462)
       m.act='hurt';m.len=1.07;m.at=t-.93
     }
   }
   if(!a.hit&&t>=.93){
     a.hit=true;d.bursts++;cue('burst');d.shake=1.26
     const n=a.marks.length
     for(const [i,{m,side}] of a.marks.entries()){
       fx('burst',m.x+side*37,m.y-44-(i===0?48:0),.72,{i})
       if(m!==E)hitMob(m,100+n*49)
     }
     const dmg=Math.min(E.hp,70+68*(n-1))
     E.hp-=dmg;E.blink=.1;gain(10*n);d.hit++
     fx('num',E.x,E.y-141,.7,{num:dmg,c:'#efff81'})
     if(!E.hp)pose(E,'dead',1)
   }
   if(t>=2-1e-9){
      for(const {m} of a.marks)if(m.hp>0){pose(m,'idle',0);m.clock=1.9+(m.id==='mob2'?2.35:0)}
      d.dance=null;d.inv=0;pose(P,'idle',0);cue('wake')
      if(E.hp===0)end(true)
   }
 }
 function followers(dt){
   for(const [i,m] of pack.entries()){
     if(!m.hp)continue
     if(m.warn){
       m.warn.left-=dt
       if(m.warn.left<=0){
         const w=m.warn;m.warn=null;m.clock=4.35
         fx(i?'cam':'bite',i?m.x:w.x,i?m.y-39:w.y,.29,{dir:m.dir,ex:w.x,ey:w.y-57,c:'#ffb654'})
         if(!i){m.x=clamp(w.x-61*m.dir,61,939);m.y=w.y}
         pose(m,'strike',.4)
         if(close(w.x,w.y,w.r,42)){
            if(d.inv||d.guard){remember(i?'quake':'claw');gain(7)}
            else{P.hp=Math.max(0,P.hp-14);P.blink=.09;cue('hurt');gain(6);fx('num',P.x,P.y-P.h,.4,{num:'−14',c:'#ff9966'});if(!P.hp){end(false);return}}
         }
       }
     }else{
       towards(m,P)
       m.clock-=dt
       let tx=clamp(P.x+m.dir*-1*(i?286:133),65,940),ty=i?380:459
       if(Math.abs(tx-m.x)>6&&m.act!=='strike'){m.x+=clamp(tx-m.x,-85*dt,85*dt);m.act='run';m.move+=dt*2}
       m.y+=clamp(ty-m.y,-dt*40,dt*40)
       if(m.clock<=0){
          m.warn={x:P.x,y:P.y,r:72,lan:42,left:.9,len:.9,kind:'mob'}
          pose(m,'wind',.9)
       }
     }
   }
 }
 function strike(kind,damage,range,lane,power=1,keep=true){
   if(d.outcome)return false
   const c=kind==='ice'?'#acebfa':kind==='cam'?'#ffd661':kind==='intercept'?'#d5fc74':color
   for(const m of pack)if(m.hp&&Math.abs(P.x-m.x)<range&&Math.abs(P.y-m.y)<=lane)hitMob(m,damage*.83)
   if(dist()>range||Math.abs(E.y-P.y)>lane)return false
   let v=boss&&!d.vulnerable?.16:d.vulnerable?1.45:1
   if(d.first)v=(d.vulnerable?(d.branch==='hold'?1.88:1.49):(d.branch==='rush'?.75:.37))
   if(!boss&&(kind==='cam'||kind==='intercept'))v=Math.max(1,v)
   let n=Math.min(E.hp,Math.round(damage*v));E.hp-=n
   if(keep){d.history.push(kind);d.history=d.history.slice(-3);gain(power*(boss&&!d.vulnerable?4:8));d.hit++}
   if(!d.w&&!d.vulnerable)pose(E,'hurt',.17)
   E.blink=.105
   spark(E.x,E.y-E.h*.53,c)
   fx('num',E.x+((d.hit%3)-1)*22,E.y-E.h*.8,.54,{num:n,c:v>1?'#d9ff96':v<1?'#f8c583':c})
   shock(power*.74);cue(power>1.3?'crack':'hit')
   if(boss&&!d.first&&d.phase>Math.ceil(4*E.hp/E.max)){
     d.phase--;fx('break',E.x,E.y-E.h*.47,.62,{i:d.phase});cue('chain')
     hint(d.phase?'Gãy một tay ghì cổng  ·  Còn '+d.phase:'Đã buông cổng')
   }
   if(E.hp<=0)end(true)
   return true
 }
 function remember(kind){
   if(!hero||d.echo||!['claw','rush','quake'].includes(kind))return
   d.caught++;d.echo=kind;d.cd.u=0
   fx('record',P.x,P.y-P.h*.55,.75,{kind})
   hint('Đã học  ·  '+skillName[kind]+'   [U]',1.6,'#caff80');cue('record')
 }
 function expose(secs){
    d.vulnerable=Math.max(d.vulnerable,secs);d.delay=secs+.28;pose(E,'hurt',secs);cue('open')
    hint(boss?'Hở mắt!  Đánh ngay':'Hở sườn!  Đánh ngay',1,'#d1ff92')
 }
 function assault(){
   let w=d.w;d.w=null
   let {x,y,r,kind,lan}=w
   const dx=sign(x-E.x),line=kind==='rush'
   let inside=close(x,y,r,lan)
   if(line)inside=inside||(P.x>=Math.min(x,E.x)&&P.x<=Math.max(x,E.x)&&Math.abs(y-P.y)<lan)
   if(kind==='claw'||w.read||line){E.x=clamp(x-dx*(line?28:70),66,934);E.y=y}
   if(kind==='quake'){E.x=clamp(x,66,934);E.y=y}
   pose(E,'strike',.43);fx(kind,x,y,.46,{dir:dx,c:boss?'#dbff73':'#ff7043',origin:w.ox})
   cue(kind==='quake'?'quake':'slash')
   d.delay=Math.max(.45,(boss?1.03:.93)-.08*(4-d.phase))
   if(inside&&(d.guard>0||d.inv>0)){
     d.guard=0;remember(kind);d.dodged++;gain(16)
     if(!hero)hint('Né gọn',.75)
     if(boss)expose(1.42)
   }else if(!inside){
     d.dodged++;gain(8)
     if(d.t-d.lastDash<.45&&hero)remember(kind)
     if(boss||d.brake)expose(w.read?2.2:1.35)
   }else{
     let wound=(boss?50:36)+(kind==='quake'?14:kind==='rush'?6:0)+(4-d.phase)*2
     if(d.first)wound=Math.round(wound*(d.branch==='hold'?.72:1.03))
     if(d.buff>0)wound=Math.round(wound*.68)
     P.hp=Math.max(0,P.hp-wound);P.blink=.18;gain(12)
     fx('num',P.x,P.y-P.h,.56,{num:'−'+wound,c:'#ff845d'})
     spark(P.x,P.y-P.h*.46,'#f57148');cue('hurt');shock(1.4)
     if(!d.buff){pose(P,'hurt',.25);P.stun=.2;P.x=clamp(P.x+dx*32,64,936)}
     if(!P.hp)end(false)
   }
   d.brake=false
 }
 function warn(read=false,dest){
   const kind=read?'claw':['rush','claw','quake','rush','quake','claw'][d.n++%6]
   const len=(read?.69:kind==='quake'?1.05:.88)-(boss?(4-d.phase)*.056:0)
   let x=clamp(dest??P.x,66,934),y=P.y
   towards(E,{x})
   d.w={x,y,r:kind==='quake'?149:kind==='claw'?96:79,lan:kind==='quake'?64:42,kind,left:len,len,read,ox:E.x}
   pose(E,'wind',len);cue(read?'read':'warn')
   if(read){hint('Nó đoán trước rồi!  Ghìm hoặc lướt',len+.06,'#ffcc85');d.repeat=0}
 }
 function action(k){
  if(d.outcome)return
  if(d.dance)return
  if(k==='l'){startDance();return}
  if(k==='i'&&hero&&d.gen){d.gen.call();return}
  if(k==='o'&&!hero)return
  if(k==='k'&&d.dash>.02){
    d.dash=0;d.inv=0;d.brake=true;pose(P,'idle',.1);fx('dust',P.x,P.y,.3);cue('brake');return
  }
  if(d.cd[k]>0||P.stun>0||d.dash>0)return
  if(k==='k'){
    let direction=d.buttons.x?sign(d.buttons.x):P.dir
    d.cd.k=cd.k;d.dash=.28;d.lastDash=d.t;d.inv=.32;d.travel=direction;d.pending=null
    pose(P,'dash',.28);cue('dash');fx('portal',P.x,P.y,.49,{h:P.h,dir:direction,c:color})
    if(boss&&!d.w&&!d.vulnerable&&d.t-d.lastK<4.5)warn(true,clamp(P.x+direction*221,60,940))
    d.lastK=d.t;return
  }
  if(k==='q'){
    if(d.meter<100){hint('Đánh trúng hoặc né để tích đủ lực',1);return}
    if(d.ult)return
    d.meter=0;d.buff=2.25;d.ult={age:0,list:d.history.slice(-3),n:0};d.inv=.28;cue('heart')
    fx('heart',P.x,P.y-P.h*.52,.85,{c:color});return
  }
  if(k==='1'||k==='2'){
    const which=k==='2'?'dung':mode==='ally'?'mx':'linh'
    let intercept=which==='mx',x=intercept&&d.w?d.w.x:clamp(P.x-sign(E.x-P.x)*75,70,930)
    let y=intercept&&d.w?d.w.y:clamp(P.y-26,375,460)
    d.cd[k]=cd[k];d.visitors.push({who:which,x,y,dir:sign(E.x-x),age:0,done:false})
    fx('portal',x,y,.48,{h:114,c:intercept?'#cfff69':'#eccc90'});cue('assist')
    if(intercept&&d.w){E.x=clamp(d.w.x-E.dir*70,70,930);E.y=d.w.y;d.w=null;expose(1.9);gain(14)}
    return
  }
  if(d.pending&&k==="u"&&hero){d.pending=null}
  if(d.pending)return
  towards(P,E)
  if(k==='u'&&hero&&!d.echo){
     d.cd.u=1.72;d.guard=.72;pose(P,'wind',.72);cue('guard');return
  }
  if(d.guard>0)return
  let kind,delay,dur
  if(k==='j'){
    d.combo=d.t-d.lastJ<.87?(d.combo+1)%3:0;d.lastJ=d.t
    kind=['hit','claw','bite'][d.combo];dur=d.combo===2?.51:.332;delay=dur*.37
    charge(P,E,45);P.y+=clamp(E.y-P.y,-18,18)
    if(boss&&d.combo===2&&!d.w&&!d.vulnerable)warn(true,P.x)
  }else if(k==='o'||k==='i'){kind=hero?'hook':'quake';dur=.59;delay=.21}
  else if(k==='u'){kind=hero?d.echo:'rush';dur=.47;delay=.145;if(hero){d.copies++;d.echo=null}}
  else return
  d.cd[k]=k==='j'?dur:cd[k];d.pending={kind,delay,k};pose(P,kind==='bite'||kind==='quake'?'heavy':'attack',dur);cue(kind==='hook'?'chain':'swing')
 }
 function execute({kind,k},shadow=false){
   let pow=shadow?.68:1,copy=k==='u'&&hero
   let multi=copy?1.82:1,shade=shadow?'#c6f680':color
   if(kind==='rush'||kind==='hook'||shadow){
     if(!shadow){
       if(kind==='hook'){
         fx('hook',P.x,P.y-P.h*.46,.38,{ex:E.x,ey:E.y-E.h*.48,c:shade})
         if(dist()<=565){if(E.id==='beast'&&!d.w){E.x=clamp(P.x+P.dir*94,60,940);E.y=P.y;E.stun=1.2;d.delay=Math.max(1.21,d.delay)}
           else {charge(P,E,480);P.y=E.y}}
       }else{fx('rush',E.x,E.y,.35,{dir:P.dir,origin:P.x,c:shade});charge(P,E,376);P.y=E.y;d.inv=.23}
     }else fx('shadow',E.x-sign(E.x-P.x)*93,E.y,.48,{dir:sign(E.x-P.x),who:hero?'mx':'duy',kind,c:shade})
   }
   let [dmg,range,lane]=({hit:[26,151,55],claw:k==='j'?[32,161,59]:[98,325,85],bite:[54,173,65],hook:[79,179,62],quake:[93,279,100],rush:[88,167,68]})[kind]
   if(shadow){range=1000;lane=120}
   const ok=strike(kind,dmg*pow*multi,range,lane,dmg>50?1.4:1,!shadow)
   const x=shadow?E.x:P.x+P.dir*78,y=shadow?E.y:P.y
   fx(kind==='quake'?'quake':kind==='bite'?'bite':'arc',x,y,.31,{dir:P.dir,c:shade,wide:copy,kind})
   if(ok&&kind==='bite'&&!boss&&!d.w)E.x=clamp(E.x+P.dir*54,66,934)
   if(!ok&&!shadow&&k!=='j')hint('Ngoài tầm',.55)
 }
 function step(dt,held={}){
  d.buttons=held;d.shake=Math.max(0,d.shake-dt*7)
  if(d.stop>0){d.stop-=dt;return}
  d.t+=dt
  for(const m of [P,E,...pack]){
    m.blink=Math.max(0,m.blink-dt);m.stun=Math.max(0,m.stun-dt);m.at+=dt
    if(m.at>=m.len&&m.act!=='dead')m.act='idle'
  }
  d.fx=d.fx.filter(f=>(f.age+=dt)<f.dur)
  if(d.toast&&(d.toast.dur-=dt)<0)d.toast=null
  if(d.outcome){d.finish+=dt;return}
  for(let k of Object.keys(d.cd))d.cd[k]=Math.max(0,d.cd[k]-dt)
  for(const k of ['inv','buff','guard','vulnerable','slow'])d[k]=Math.max(0,d[k]-dt)
  if(d.dance){choreograph(dt);return}
  if(d.gen){d.gen.step(dt,held.i);if(d.outcome)return}
  followers(dt);if(d.outcome)return
  if(d.dash>0){
    P.x=clamp(P.x+d.travel*790*Math.min(dt,d.dash),60,940)
    d.dash=Math.max(0,d.dash-dt)
    if(!d.dash)fx('portal',P.x,P.y,.32,{h:P.h,c:color})
  }else if(P.stun<=0&&!d.guard){
    let vx=(held.x||0),vy=held.y||0
    if(held.j&&!vx&&!vy&&dist()>128){vx=sign(E.x-P.x);vy=clamp((E.y-P.y)*.13,-1,1)}
    if(!d.pending)towards(P,E)
    P.x=clamp(P.x+vx*dt*278,60,940);P.y=clamp(P.y+vy*dt*112,375,464)
    if(held.j)action('j')
    if(Math.abs(vx)+Math.abs(vy)>.1&&P.act==='idle'){P.act='run';P.move+=dt*2.25}
  }
  if(d.pending&&(d.pending.delay-=dt)<=0){let a=d.pending;d.pending=null;execute(a);if(d.outcome)return}
  for(const a of d.visitors){
    a.age+=dt
    if(!a.done&&a.age>=.25){
     a.done=true
     const who=a.who,type=who==='mx'?'intercept':who==='linh'?'ice':'cam'
     if(type==='ice')d.slow=1.65
     if(type==='cam'&&(!boss||d.vulnerable))d.vulnerable=Math.max(1.24,d.vulnerable)
     fx(type,a.x,a.y-67,.47,{ex:E.x,ey:E.y-72})
     strike(type,type==='ice'?56:type==='cam'?42:89,1100,150,1,false)
     if(d.outcome)return
    }
  }
  d.visitors=d.visitors.filter(a=>a.age<.95)
  if(d.ult){
    let u=d.ult;u.age+=dt
    if(u.n<3&&u.age>.26+u.n*.44){let kind=u.list[u.n++]||'claw';execute({kind,k:'x'},true);if(d.outcome)return}
    if(u.age>=1.82){fx('close',E.x,E.y-E.h*.45,.55,{c:color});strike('full',181,1100,150,2,false);d.ult=null;cue('quake');if(d.outcome)return}
  }
  let et=dt*(d.slow?.47:1)
  if(d.w){
    d.w.left-=et;E.at=d.w.len-d.w.left
    if(d.w.left<=0)assault()
  }else if(!d.vulnerable&&E.stun<=0){
    d.delay-=et
    if(d.delay<=0){
      if(d.learned){const dx=d.learned;d.learned=0;warn(true,P.x+dx*221);d.w.left=d.w.len=1.02;hint('Nó nhớ cú lướt bên '+(dx>0?'phải':'trái')+'!',1.02,'#ffdd97')}
      else warn()
    }
    else if(E.act==='idle'&&dist()>137){
      towards(E,P);charge(E,P,et*(boss?113:145));E.y+=clamp(P.y-E.y,-dt*50,dt*50)
      E.act='run';E.move+=et*1.95
    }
  }
  if(!d.dash&&dist()<64&&Math.abs(P.y-E.y)<48&&!d.w){
     let delta=sign(E.x-P.x)*(64-dist())
     E.x=clamp(E.x+delta*.5,62,938);P.x=clamp(E.x-sign(delta)*64,60,940)
  }
 }
 return {d,action,step}
}
window.MXKit={duel,book,skillName,cd}
})()
