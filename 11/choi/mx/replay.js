/* Chơi tiếp. Thu động tác sau va chạm, kể cả những đòn đánh hụt.
   Bản ghi là dữ liệu hình và thế đánh trong game, không phải phim hay phím bấm. */
(()=>{
'use strict'
const pose=['idle','run','attack','heavy','dash','hurt','wind','strike']
const moves=['hit','claw','bite','quake','rush','ice','cam','full','echo']
const {round,min,max,abs}=Math,clip=(n,l,h)=>min(h,max(l,n))
const ally={ice:'linh',cam:'dung'}
function tape(){
 const frames=[],hits=[],visits=[],seen=new WeakSet()
 let elapsed=0,next=0,last='',won=false
 function sample(d,dt){
   if(!d?.boss||won||d.outcome==='lost'||!Number.isFinite(dt)||dt<0)return
   elapsed+=dt*1000
   const at=round(elapsed),a=d.P
   let action=max(0,pose.indexOf(a.act)),p=action===1?a.move%1:action&&a.len?min(1,a.at/a.len):0
   const row=[round(a.x),round(a.y),a.dir,action,round(p*100)]
   if(elapsed>=next||row[3]!==frames.at(-1)?.[4]||d.outcome==='won'){
     const code=row.join(',')
     if(code!==last||d.outcome==='won')frames.push([at,...row])
     last=code;next=elapsed+1000/24-1
   }
   for(const a of d.visitors)if(!seen.has(a)){
     seen.add(a)
     if(a.who==='linh'||a.who==='dung')visits.push([max(0,at-round(a.age*1000)),a.who==='linh'?0:1,round(a.x),round(a.y),a.dir])
   }
   // Isolate player-originated effects by their shape, source and event type.
   // A strike is not inferred from HP delta. A whiff must stay in the tape.
   let shadow=false
   for(const f of d.fx){
     if(seen.has(f))continue
     seen.add(f)
     if(f.type==='shadow'&&f.who==='duy'){shadow=true;continue}
     let kind,x=f.x,y=f.y,ox=a.x,oy=a.y
     if(ally[f.type]){kind=f.type;x=f.ex;y=f.ey+72;ox=f.x;oy=f.y}
     else if(f.type==='close'){kind='full';y=d.E.y}
     else if(f.type==='rush'&&f.c==='#ffae5c'){kind='rush';ox=f.origin}
     else if(['arc','bite','quake'].includes(f.type)&&f.kind){
       if(f.kind==='rush'&&!shadow)continue // leading sweep already captured
       kind=shadow?'echo':f.kind;shadow=false
     }
     const id=moves.indexOf(kind)
     if(id>=0)hits.push([at,id,round(x),round(y),f.dir||a.dir,round(ox),round(oy)])
   }
   won=d.outcome==='won'
 }
 function dump(){
   if(!won||!hits.length||!frames.length)return null
   return {version:1,ms:round(elapsed),frames,hits,visits}
 }
 return {sample,dump}
}
function valid(t){
 if(!t||t.version!==1||!Number.isSafeInteger(t.ms)||t.ms<=0)return false
 function rows(list,len,test){
   let last=0
   return Array.isArray(list)&&list.every(row=>{
     if(!Array.isArray(row)||row.length!==len||!row.every(Number.isSafeInteger)||row[0]<last||row[0]>t.ms)return false
     last=row[0];return test(row)
   })
 }
 return rows(t.frames,6,r=>r[1]>=0&&r[1]<=1000&&r[2]>0&&r[2]<=540&&abs(r[3])===1&&!!pose[r[4]]&&r[5]>=0&&r[5]<=100)
   &&t.frames.length>0&&rows(t.visits,5,r=>[0,1].includes(r[1]))
   &&rows(t.hits,7,r=>!!moves[r[1]]&&r.slice(2).every(v=>abs(v)<1500))&&t.hits.length>0
}
function zone(h){
 const [ms,id,x,y,dir,ox]=h,move=moves[id]
 const kind=move==='rush'?'rush':move==='quake'||move==='full'?'quake':'claw'
 const r=({quake:185,full:160,rush:87,ice:58,cam:67,bite:95})[move]||78
 return {x,y,r,lan:r>120?90:54,kind,ox,dir,move}
}
function duel(trace,level=5){
 if(!valid(trace))throw new Error('Bản ghi trận thắng không đầy đủ')
 const {frames,hits,visits,ms}=trace
 const base=MXKit.duel('main',level),{d}=base,{P,E}=d
 const hiddenPack=d.pack
 const replay=d.replay={ms:0,length:ms,started:false,loop:0,learned:false,emitted:0,lead:.42}
 d.mode='replay';d.phase=0;d.delay=1e6
 Object.assign(P,{x:760,y:430,dir:-1})
 Object.assign(E,{id:'duy',x:235,y:430,h:121,dir:1,hp:clip(round(ms*.115),1300,3900)})
 E.max=E.hp
 const team=d.pack=[{...E,id:'linh',x:72,y:386,h:114},{...E,id:'dung',x:155,y:459,h:111}]
 const note=(str,dur=1.1,col='#d6f878')=>d.toast={str,dur,col}
 const fx=(type,x,y,dur,opt={})=>d.fx.push({type,x,y,age:0,dur,...opt})
 const meter=n=>d.meter=min(100,d.meter+n)
 const cue=k=>d.events.push(k)
 let at=-420,fi=0,hi=0,vi=0,hurt=0,noMove=0,lastWarn=-1
 const cast=[null,null]
 function trigger(k){
   if(d.outcome||!['k','j','l','u','i','o','q'].includes(k))return
   replay.started=true
   if(k==='l'&&!d.dance){
     // Share the 2 s move, including the exact recorded body being controlled.
     // Temporarily enlist the two supports. Outside the dance they have no mob AI.
     hiddenPack.push(...team)
     try{base.action(k)}finally{hiddenPack.length=0}
   }else base.action(k)
 }
 function castDuy(){
   while(fi+1<frames.length&&frames[fi+1][0]<=at)fi++
   const r=frames[fi]
   if(r[0]<=at)Object.assign(E,{x:r[1],y:r[2],dir:r[3],act:pose[r[4]],at:r[5]*.01,len:1,move:r[5]*.01})
   else Object.assign(E,{x:235,y:430,dir:1,act:'idle'})
 }
 function castTeam(){
   while(vi<visits.length&&visits[vi][0]<=at){
     let v=visits[vi++];cast[v[1]]=v;fx('portal',v[2],v[3],.33,{h:115,c:'#e8c790'})
   }
   for(let i=0;i<2;i++){
     let a=team[i],v=cast[i],age=v?(at-v[0])/1000:1
     if(age<.95){
       Object.assign(a,{x:v[2],y:v[3],dir:v[4],act:'attack',at:age,len:.72})
     }else{
       let spot=E.x<178?E.x+102+i*102:E.x-(i===0?163:80)
       Object.assign(a,{x:clip(spot,58,942),y:i?459:386,dir:E.dir,act:E.act==='run'?'run':'idle',move:E.move,at:0,len:1})
     }
   }
 }
 function share(){
   for(const a of team){
     a.hp=E.hp;a.max=E.max;a.blink=E.blink
     if(d.outcome==='won'){a.act='dead';a.at=E.at;a.len=1.7}
   }
 }
 function incoming(h,fin){
   const q=zone(h),{x,y,r,lan,kind,move,dir,ox}=q
   const col='#f6ae55'
   if(ally[move])fx(move,h[5],h[6],.45,{ex:x,ey:y-72})
   else if(move==='full')fx('close',x,y-66,.53,{c:col})
   else if(move==='echo'){
     fx('shadow',x-dir*93,y,.48,{dir,c:col,who:'duy'})
     fx('arc',x,y,.32,{dir,c:col,kind:'claw'})
   }else fx(['quake','bite','rush'].includes(move)?move:'arc',x,y,.35,{dir,c:col,origin:ox,kind:move})
   cue(move==='quake'?'quake':'slash')
   replay.emitted++
   const inZone=abs(P.y-y)<=lan&&(abs(P.x-x)<=r||kind==='rush'&&P.x>=min(ox,x)&&P.x<=max(ox,x))
   const evade=d.inv>0||d.guard>0
   if(inZone&&evade||!inZone&&d.t-d.lastDash<.43){
     d.dodged++;meter(15);d.guard=0
     if(!d.echo){d.echo=kind;d.caught++;d.cd.u=0;fx('record',P.x,P.y-80,.65);cue('record');note('Đã học  ·  '+MXKit.skillName[kind]+'   [U]')}
     if(fin){replay.learned=true;cue('open');note('Lần này, ta né được rồi.',2.1)}
   }else if(inZone&&(d.t>=hurt||fin)){
     const n=fin?55:move==='full'?27:kind==='claw'?9:16
     const wound=d.buff?round(n*.65):n
     hurt=d.t+.17
     P.hp=max(0,P.hp-wound);P.blink=.13;d.shake=1;meter(8);cue('hurt')
     fx('spark',P.x,P.y-77,.29,{c:'#ff916a'})
     fx('num',P.x,P.y-P.h,.56,{num:'−'+wound,c:'#ff9763'})
     if(!P.hp){
       d.outcome='lost';d.w=d.pending=d.ult=null;P.act='dead';P.at=0;P.len=1.7;cue('lost')
     }
   }else if(fin&&!inZone)note('Cú đánh cuối vừa hụt.',1.4)
 }
 function step(dt,held={}){
   if(d.outcome){base.step(dt,{});share();return}
   if(held.x||held.y||held.j)replay.started=true
   if(!replay.started){d.t+=dt;return}
   // No canned warnings or pursuit. Only moves in the original fight can hurt.
   const before=d.dance,oldHP=E.hp
   d.w=null;d.delay=1e6;E.stun=1
   const nearest=before?E:team.reduce((a,b)=>abs(P.x-a.x)+abs(P.y-a.y)<abs(P.x-b.x)+abs(P.y-b.y)?a:b,E)
   const original=[E.x,E.y]
   if(nearest!==E){E.x=nearest.x;E.y=nearest.y}
   base.step(dt,held)
   if(nearest!==E){E.x=original[0];E.y=original[1]}
   if(before&&oldHP!==E.hp)share()
   if(d.outcome){share();return}
   if(d.dance)return
   if(!before)at+=dt*1000
   if(at>ms+1100){
     at=-410;fi=hi=vi=0;lastWarn=-1;cast.fill(null);replay.loop++
     note('XUÂN VỀ  ·  Phát lại',.83,'#f4cd87')
   }
   replay.ms=clip(at,0,ms)
   castDuy();castTeam();share()
   while(hi<hits.length&&hits[hi][0]<=at&&!d.outcome){
     incoming(hits[hi],hi===hits.length-1);hi++
   }
   if(hi<hits.length&&!d.outcome){
     const fin=hi===hits.length-1,len=fin?.67:.32,left=(hits[hi][0]-at)*.001
     if(left<=len){
       d.w={...zone(hits[hi]),len,left}
       if(fin&&lastWarn!==hi){lastWarn=hi;cue('read');note('Đòn cuối!  K  ·  Lướt',.65,'#ffc371')}
     }
   }
 }
 return {d,step,action:trigger}
}
function labels(c,d,reduced=false){
 if(!d.replay||d.finish>.6)return
 const list=[...d.pack,d.E]
 c.save();c.font='17px de, sans-serif';c.textAlign='center';c.textBaseline='middle'
 const placed=[]
 for(let i=0;i<list.length;i++){
   if(!reduced&&d.t<.27*i)continue
   const a=list[i],name=['Phương Linh','Khứa Dũng','QUÁI! lêDUY'][i]
   const w=c.measureText(name).width+14
   const x=clip(a.x,w*.5+6,994-w*.5),base=a.y-a.h-21
   let y=base
   while(placed.some(b=>abs(b.x-x)<(b.w+w)*.5+3&&abs(b.y-y)<24))y-=25
   placed.push({x,y,w})
   c.fillStyle='rgba(20,11,6,.83)';c.fillRect(x-w/2,y-10,w,20)
   c.fillStyle=['#c8ecff','#ffd895','#ffecca'][i];c.fillText(name,x,y)
 }
 c.restore()
}
window.MXReplay=Object.freeze({tape,valid,duel,labels})
})()
