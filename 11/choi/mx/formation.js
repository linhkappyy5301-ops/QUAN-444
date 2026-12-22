// Trái tim nhỏ · bản thể của người chơi, cùng nhịp với trận đánh.
(()=>{
'use strict'
const {min,max,abs,sin,cos,PI,floor}=Math,clip=(n,a=0,b=1)=>max(a,min(b,n))
const spots=[0,2,1,4,3]
function form(d,lv,dealt,pick=Math.random){
 const P=d.P,E=d.E,lab=d.mode==='press',unit=P.h/85
 let energy=100,beam=null,kick=-1e4,shots=[],hits=0,soundAt=-1
 const now=()=>sim.time*.001
 const sim=MXGen.create({level:lv,pick,onSpawn(a){
   const m=a.template,i=spots[a.slot],left=P.x<E.x||lab
   let x=lab?305+i*119:clip(P.x+(left?1:-1)*(150+(a.slot%3)*102),96,907)
   const y=lab?((m.height>95?397:432)-(i%2)*35):clip(P.y+(a.slot%2?30:-33),375,449)
   Object.assign(a,{x,y,dir:left?1:-1,phase:0,at:0,next:now()+.82+a.slot*.05,home:x,base:y})
   beam=a;d.events.push('generate')
   if(!lab)d.toast={str:m.name+'   ·   '+m.rank+'   /   10 giây',dur:.98,col:'#d4f684'}
 }})
 function call(){
   if(d.outcome||d.dance||P.stun>0)return false
   if(!sim.cast(energy))return false
   energy-=sim.cost;return true
 }
 const center=a=>a.y-(a.template.height*.58+a.template.float)*unit
 const list=()=>[E,...d.pack].filter(m=>m.hp>0)
 function step(dt,held){
   sim.tick(dt*1000);energy=min(100,energy+18*dt)
   if(held)call()
   const t=now()
   shots=shots.filter(v=>t-v.when<.48)
   if(beam&&t-beam.born*.001>=.88)beam=null
   if(d.dance)return
   const enemies=list()
   if(!enemies.length)return
   for(const a of sim.allies){
     const m=a.template,age=t-a.born*.001
     if(age<.47||age>=9.74){a.phase=0;continue}
     const target=enemies.reduce((prev,v)=>abs(v.x-a.x)+abs(v.y-a.y)<abs(prev.x-a.x)+abs(prev.y-a.y)?v:prev)
     const dir=target.x>=a.x?1:-1
     const multiple=sim.allies.length
     const dist=abs(target.x-a.x)
     if(!a.phase){
       a.dir=dir
       if(!lab){
         const lane=multiple<2?0:(a.slot%3-1)*33
         const space=(m.width*unit*.42+46)+(a.slot%3)*96
         const x=clip(target.x-dir*space,95,906),y=clip(target.y+lane+(m.height>95?-15:9),372,451)
         a.x+=clip(x-a.x,-215*dt,215*dt)
         a.y+=clip(y-a.y,-98*dt,98*dt)
       }
       if(t>=a.next&&age<9.46){
         a.at=t;a.aim=target;a.next=t+m.delay*.001;a.hit=false
         a.phase=.0001
       }
     }
     if(a.phase){
       const p=(t-a.at)/.59
       a.phase=p>=1?0:max(.001,p)
       if(!a.hit&&p>=.45){
         a.hit=true
         const e=a.aim?.hp>0?a.aim:target
         const ex=e.x,ey=e.y-e.h*.48
         const by=center(a)
         shots.push({when:t,x:a.x+a.dir*m.width*unit*.28,y:by,ex,ey,c:m.color,n:a.slot})
         dealt(e,Math.round(m.dmg*(lab?1:.81)));hits++
         if(t-soundAt>.12){d.events.push('traceHit');soundAt=t}
         if(d.outcome)break
       }
     }
   }
 }
 function group(c,reduce=false){
    const t=now()
    for(const a of sim.allies.sort((a,b)=>a.y-b.y)){
       const alpha=!lab&&abs(a.x-P.x)<86&&a.y>P.y?.75:1
       MXGen.draw(c,a.template,a.x,a.y,unit,a.dir,t-a.born*.001,a.phase,reduce,alpha)
    }
 }
 function light(c,pen,reduce){
   const t=now()
   if(beam)pen.printBeam(P.x,P.y,P.h,P.dir,beam.x,center(beam),progress(),reduce)
   c.save()
   c.lineJoin='round'
   for(const a of shots){
     const p=clip((t-a.when)/.46),u=clip(p*3.2),v=clip((p-.07)*3)
     c.globalAlpha=(1-p)*(reduce?.46:.84)
     const point=z=>[a.x+(a.ex-a.x)*z,a.y+(a.ey-a.y)*z-4*z*(1-z)*(19+a.n*6)]
     if(!reduce){
       c.beginPath();c.moveTo(...point(v))
       for(let j=1;j<=5;j++)c.lineTo(...point(v+(u-v)*j*.2))
       c.strokeStyle='#221509';c.lineWidth=5;c.stroke();c.strokeStyle=a.c;c.lineWidth=2.8;c.stroke()
       const [x,y]=point(u);c.fillStyle='#fff1ad';c.fillRect(x-3,y-3,6,6)
     }
     if(u===1){
       c.strokeStyle=a.c;c.lineWidth=2.4
       for(let j=0;j<6;j++){
         let an=PI*j/3+.53*a.n,r=4+p*15
         c.beginPath();c.moveTo(a.ex+cos(an)*r,a.ey+sin(an)*r)
         c.lineTo(a.ex+cos(an)*(r+11),a.ey+sin(an)*(r+11));c.stroke()
       }
     }
   }
   c.restore()
 }
 function progress(){return beam?clip((now()-beam.born*.001)/.88):null}
 return {call,step,sim,group,light,progress,get energy(){return energy},get hits(){return hits},get current(){return beam}}
}
window.MXFormation={form}
})()
