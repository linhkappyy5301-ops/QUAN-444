// QUẬN 444 · Người chơi số 0. Chọn riêng, dùng khung cận chiến và chỉ số
// của Duy cho đúng một hợp đồng. Không viết vào đội, kho áo hay bộ chiêu.
(()=>{
 'use strict';
 const G=globalThis,doc=document,N=G.Q444Next,by=id=>doc.getElementById(id);
 if(!N||!G.MXPaint||G.Q25Hero)return;
 const KEY='qt444-q25-hero',read=()=>{try{return G.Q98Save.local.getItem(KEY)==='1'}catch{return false}};
 const owned=()=>!!G.Q25Campaign?.owned?.();
 let selected=read(),state=null,pen=null,face=null;
 const enabled=()=>selected&&owned();
 function enable(value){
   if(value&&!owned())return false;
   const next=!!value;
   try{G.Q98Save.local.setItem(KEY,next?'1':'0')}catch{return false}
   selected=next;
   return true;
 }
 const picture=new Image(),loaded27=new Promise(done=>{
    picture.addEventListener('load',done,{once:true});picture.addEventListener('error',done,{once:true})
 });
 picture.onload=()=>{
   pen=G.MXPaint(ctx,{mx:picture});
   const cv=doc.createElement('canvas');cv.width=cv.height=164;
   const p=cv.getContext('2d');
   p.fillStyle='#2a1c11';p.fillRect(0,0,164,164);
   p.drawImage(picture,77,46,526,526,0,0,164,164);
   try{face=cv.toDataURL()}catch{face=null}
 };
 picture.src='mx/mx.webp';
 const reduce=()=>!!G.Q4J?.state?.reduce;
 const nativeReplay=()=>G.frameElement?.q11stage==='mx-native'&&G.frameElement?.qMXKind==='replay';
 const eyeTrial=()=>G.Q27Skins?.eyeTrial()&&G.Q59Tap?.active;
 const valid=()=>!!(state&&state.p===player&&active===0&&eyeTrial())||!!(state&&state.c===ldContract&&ldAccepted&&!ldRewarded&&active===0&&state.p===player&&!G.Q59Tap?.active&&!G.Q14Train?.active&&!G.Q80Training?.active&&!G.Q14Story?.active&&!Q4.spec?.practice&&(!Q4.spec?.arena999||nativeReplay()));
 const live=()=>mode==='play'&&valid();
 const candidates=()=>[...enemies,...(boss?[boss]:[])].filter(e=>e&&!e.dead&&e.hp>0&&!e.c80?.buried&&!e.hide);
 // Each copy is anchored to the current contract and room. The clock listens
 // to actual simulation steps, including freeze/pause intervals of zero dt.
 const held=new Set();
 const faceTo=(a,e)=>IX*(e.x-a.x)+IY*(e.y-a.y)<0?-1:1;
 function mountArmy(){
    held.clear();
    const level=clamp(Math.floor(G.Q26Level?.get?.()||1),1,5);
    return G.MXGen.create({level,onSpawn(a){
       const t=a.template,dir=player.face<0?-1:1;
       // Probe a few positions in a fan. Avoid printing inside the caster,
       // behind scenery, on top of other copies, or outside the camera.
       const others=state.army.allies.filter(k=>k!==a);
       let best=Infinity,here=player;
       const r=92+t.width*.32;
       for(let k=0;k<12;k++){
         const theta=(k%2?1:-1)*Math.ceil(k/2)*Math.PI/6;
         const dx=Math.cos(theta)*r*dir,dy=Math.sin(theta)*r;
         const pt={x:player.x+IX*dx-IY*dy,y:player.y+IY*dx+IX*dy};
         if(!clearAt(pt.x,pt.y,14)||!visible(pt,player))continue;
         const [x,y]=pr(pt.x,pt.y);
         const lost=Math.max(0,t.width/2+25-Math.min(x,VW-x))+
            Math.max(0,t.height+(t.float||0)+36-y)+Math.max(0,y-VH+60);
         const score=lost*2+k*3+others.reduce((n,b)=>n+Math.max(0,80+(b.template.width+t.width)*.2-dist(pt,b)),0);
         if(score<best){here=pt;best=score}
       }
       const ranged=[3,5,6,7,10,13,14,16,17].includes(t.index);
       Object.assign(a,{x:here.x,y:here.y,dir,range:ranged?300:70+Math.min(52,t.width*.3),
          ranged,walk:0,pace:0,act:0,next:a.born+510,seek:0,mark:null});
       state.written=a;
       sound25('generate');
       G.Q82?.event('skill');
    }});
 }
 function generate(silent=false){
    if(!live()||state.dance||player.dash>0||U4.expanded)return false;
    const army=state.army,c=party[0];
    if(!army||army.wait>0)return false;
    if(c.energy<army.cost){if(!silent)toast('Generative AI · Cần '+army.cost+' EN');return false}
    const a=army.cast(c.energy);
    if(!a)return false;
    c.energy-=army.cost;
    N.state.cool[1]=army.wait*.001;
    state.guard=0;
    G.Q59Verbs?.refresh();hud();
    return true;
 }
 function reTarget(a,crew){
    let closest=null,score=Infinity;
    for(const e of crew){
       const d=dist(a,e);
       if(d>630||dist(e,player)>660||!visible(a,e))continue;
       const s=d+(e===a.mark?-56:0);
       if(s<score){closest=e;score=s}
    }
    a.mark=closest;
 }
 function trackCopy(a,group,dt){
    const e=a.mark;
    const gap=e?a.range*.73:90,side=(a.slot%2?1:-1),rank=1+Math.floor(a.slot/2);
    const dx=e?e.x-a.x:player.x-a.x-player.face*(35+rank*42),
          dy=e?e.y-a.y:player.y-a.y+side*(28+rank*34);
    const len=Math.hypot(dx,dy)||1;
    let advance=e?clamp((len-gap)/52,-.66,1):Math.min(len/70,1);
    let vx=dx*advance/len,vy=dy*advance/len;
    // Elevation compresses north/south spacing on the floor. Use the
    // projected separation to keep the silhouettes readable at five copies.
    for(const b of [player,...group]){
       if(b===a)continue;
       const rx=a.x-b.x,ry=a.y-b.y;
       const space=Math.hypot(IX*rx+IY*ry,(IX*ry-IY*rx)*.65);
       const ideal=clamp((a.template.width+(b.template?.width||78))*.52,61,115);
       if(space>=ideal)continue;
       const push=(ideal-space)/ideal;
       vx+=space?rx/space*push:side;
       vy+=space?ry/space*push:side;
    }
    const v=Math.hypot(vx,vy),speed=(e?190:250)/Math.max(1,v);
    const ox=a.x,oy=a.y;
    if(v>.06)moveO(a,vx*dt*speed,vy*dt*speed,12);
    if(e)a.dir=faceTo(a,e);
    else if(v>.2)a.dir=IX*vx+IY*vy>0?1:-1;
    const moved=Math.hypot(a.x-ox,a.y-oy);
    a.walk+=moved*.102;a.pace=Math.min(1,moved/(dt*125||1));
    if((!e&&moved<.1&&len>140)||dist(a,player)>565)a.stuck=(a.stuck||0)+dt;
    else a.stuck=0;
    if(a.stuck>.44){
       // A hologram may pass a shutter to regroup, but never hit through it.
       a.stuck=0;const h=safe(player.x-side*45,player.y+side*37,player);
       a.x=h.x;a.y=h.y;
       if(!reduce())ring(a.x,a.y,'#bae375',29,.18);
    }
 }
 function stepArmy(s,dt){
    const army=s.army;if(!army)return;
    // Snap near-millisecond endpoints to stop a 60Hz float error shifting
    // the 10-second retire-before-spawn boundary by a frame.
    const t=army.time+dt*1000,rounded=Math.round(t);
    army.tick(Math.abs(t-rounded)<1e-6?rounded-army.time:dt*1000);
    if(held.size&&!doc.hidden&&!U4.expanded)generate(true);
    N.state.cool[1]=army.wait*.001;
    const group=army.allies;
    if(!group.length&&!s.shots.length)return;
    const crew=candidates(),now=army.time;
    let contact=false;
    for(const a of group){
       if(now-a.born<470||a.end-now<380)continue;
       if(a.act){
          a.act+=dt/.53;
          if(!a.fired&&a.act>=.45){
             a.fired=true;
             const e=a.mark;
             if(targetable(e)&&dist(a,e)<a.range+47&&visible(a,e)){
                // A copy counts towards the hunt but never supplies charges,
                // invokes another skill, or takes Dũng's/Khang's ally slot.
                const n=Math.max(1,Math.round(a.template.dmg*power()/38));
                if(a.ranged){
                  const h=a.template.height*.52+(a.template.float||0);
                  s.shots.push({x:a.x,y:a.y,h,aim:e,n,span:.13+dist(a,e)*.00047,
                    color:a.template.color,age:0});
                }else{
                  if(e===boss)hitBoss(n,false);else hitEnemy(e,n,false);
                  contact=true;
                }
             }
          }
          if(a.act>=1)a.act=0;
          continue;
       }
       if(now>=a.seek||a.mark&&!targetable(a.mark)){
          reTarget(a,crew);a.seek=now+146+a.slot*13;
       }
       const e=a.mark;
       if(e&&now>=a.next&&dist(a,e)<a.range&&visible(a,e)){
          a.act=.001;a.fired=false;a.pace=0;a.dir=faceTo(a,e);
          a.next=now+a.template.delay;
       }else trackCopy(a,group,dt);
    }
    if(s.shots.length)s.shots=s.shots.filter(f=>{
       const e=f.aim;if(!targetable(e))return false;
       if((f.age+=dt)<f.span)return true;
       if(visible(f,e)){
          if(e===boss)hitBoss(f.n,false);else hitEnemy(e,f.n,false);
          contact=true
       }
       return false;
    });
    if(contact&&now>=s.chime){sound25('traceHit');s.chime=now+110}
 }
 function drawTrace(f){
    const [x,y]=pr(f.x,f.y),[tx,ty]=pr(f.aim.x,f.aim.y),u=f.age/f.span;
    const dy=f.aim===boss?57:32;
    const at=t=>[x+(tx-x)*t,y-f.h+(ty-y-dy+f.h)*t-74*t*(1-t)];
    const head=at(u),tail=at(Math.max(0,u-.32));
    ctx.save();ctx.beginPath();ctx.moveTo(...tail);ctx.lineTo(...head);
    ctx.strokeStyle='#170c08';ctx.lineWidth=4;ctx.stroke();
    ctx.strokeStyle=f.color;ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#fffddd';ctx.fillRect(head[0]-2,head[1]-2,4,4);ctx.restore();
 }
 const queueBefore=G.h77queue;
 G.h77queue=function(add){
    queueBefore?.apply(this,arguments);
    if(!valid()||!state.army)return;
    const s=state,army=s.army;
    for(const a of army.allies)add(a.x,a.y,()=>{
       const [x,y]=pr(a.x,a.y),age=(army.time-a.born)*.001,t=a.template;
       const still=reduce(),tick=Math.floor(age*24)/24;
       const cover=Math.abs(x-pr(player.x,player.y)[0])<t.width*.44+24&&depth(a.x,a.y)>depth(player.x,player.y)&&dist(a,player)<t.height*1.15;
       const bounce=still?0:a.pace*Math.abs(Math.sin(a.walk))*3;
       G.MXGen.draw(ctx,t,x,y-bounce,1,a.dir,tick,a.act,still,cover?.56:1);
       if(age<1.5&&age>.28){
          ctx.save();ctx.globalAlpha=Math.min(1,6*(1.5-age));ctx.font='14px BangDo444,sans-serif';
          ctx.textAlign='center';ctx.textBaseline='middle';
          const name=t.name,top=y-(t.float||0)-t.height-16,w=ctx.measureText(name).width+15;
          ctx.fillStyle='#170f0be0';ctx.fillRect(x-w/2,top-10,w,20);
          ctx.fillStyle='#c7ed8b';ctx.fillText(name,x,top);ctx.restore();
       }
    });
    for(const f of s.shots)add(f.aim.x,f.aim.y+3,()=>drawTrace(f));
 };

 const oldLoad=loadLevel;
 loadLevel=function(zone,carry=true){
   if(!carry){
     state=null;
     if(pen&&eyeTrial()||pen&&enabled()&&ldContract&&ldAccepted&&!ldRewarded&&!ldContract.practice&&(!ldContract.arena999||nativeReplay())&&!ldContract.gate22&&!ldContract.do99&&!G.Q59Tap?.active&&!G.Q14Train?.active&&!G.Q80Training?.active&&!G.Q14Story?.active){
       active=0;
       state={c:ldContract,p:null,t:0,cd:0,guard:0,memory:null,combo:-1,last:-2,history:[],echo:null,fx:[],dance:null};
     }
   }
   return oldLoad.apply(this,arguments);
 };
 Q4.onEnter.push(spec=>{
   if(!state)return;
   if(!eyeTrial()&&(state.c!==ldContract||spec?.practice||(spec?.arena999&&!nativeReplay()))){state=null;return}
   Object.assign(state,{p:player,army:mountArmy(),chime:0,shots:[],written:null,hookCD:0,fx:[],guard:0,echo:null,dance:null,motion:null,combo:-1,last:-2,hit:null});
   if(valid()){
     party[0].name='Mắt Xanh';party[0].color='#c3ee69';
   }
 });
 const audioCache=new Map();
 function sound25(key){
   if(mute||!ac||!G.MXAudio?.sample)return;
   let b=audioCache.get(key);
   if(!b){
     const a=G.MXAudio.sample(key);if(!a?.length)return;
     b=ac.createBuffer(1,a.length,G.MXAudio.rate);b.getChannelData(0).set(a);audioCache.set(key,b);
   }
   const n=ac.createBufferSource(),g=ac.createGain();n.buffer=b;g.gain.value=key==='dance'?.57:.27;
   n.connect(g);g.connect(ac.destination);n.onended=()=>{g.disconnect();n.disconnect()};n.start();
 }
 const names={claw:'Vuốt',rush:'Lao',quake:'Nện đất',hook:'Giật xích',bite:'Cắn',hit:'Gõ cửa'};
 function fx(type,o,dur,more={}){state.fx.push({type,x:o.x,y:o.y,dur,age:0,dir:player.face,c:'#d3ff86',...more})}
 function pose(kind,dur){state.motion={kind,start:state.t,dur}}
 function stamp(kind){
    state.history.push(kind);if(state.history.length>3)state.history.shift();
 }
 const power=()=>party[0].atk*(1+buffs.length*.19);
 const targetable=e=>e&&!e.dead&&!e.hide&&e.hp>0&&!e.c80?.buried;
 function damage(e,n){
   if(!targetable(e))return false;
   const hp=e.hp; if(e===boss)hitBoss(n);else hitEnemy(e,n);
   return e.hp<hp;
 }
 function pull(body,to,gap,limit){
    const d=dist(body,to),f=Math.min(limit,d-gap);if(f<=0||d<1)return;
    const n=Math.ceil(f/9),dx=(to.x-body.x)*f/d/n,dy=(to.y-body.y)*f/d/n;
    for(let i=0;i<n;i++)moveO(body,dx,dy,16);
 }
 function knock(e,d){
   if(e===boss||e.dead)return;
   const r=dist(player,e)||1;
   moveO(e,(e.x-player.x)*d/r,(e.y-player.y)*d/r,16);
 }
 function closest(range){
    return targets(player,range).find(targetable);
 }
 function turn(e){
    const x=e.x-player.x,y=e.y-player.y;
    player.face=IX*x+IY*y<0?-1:1;
 }
 const baseAtk=attack;
 attack=function(){
    if(!live())return baseAtk.apply(this,arguments);
    const p=player,s=state,c=party[0];
    if(atkCD>0||s.dance||s.guard||s.hit||p.dash>0||c.energy<5)return;
    const m=closest(161);if(m){turn(m);pull(p,m,58,66)}
    s.combo=s.t-s.last<.92?(s.combo+1)%3:0;s.last=s.t;
    c.energy-=5;
    atkCD=basicPeriod95(c)*(s.combo===2?1.2:1);
    p.attack=atkCD;
    pose(s.combo===2?'heavy':'attack',atkCD);
    s.hit={kind:['hit','claw','bite'][s.combo],time:atkCD*.34};
    sound25('swing');
 };
 function apply(kind,copied=false,shadow=false){
    const p=player,e=closest(shadow?530:kind==='hook'?565:kind==='rush'?417:311);
    let anchor=p;
    if(e){
      turn(e);
      if(shadow){
        anchor=e;fx('shadow',e,.52,{who:'mx',kind});
      }else if(kind==='rush'){
        pull(p,e,58,369);p.inv=Math.max(p.inv,.23);fx('portal',p,.27,{h:87});
      }else if(kind==='hook'){
        fx('hook',p,.36,{mark:e});
        if(e===boss||e.qState==='wind'||e.qWarn||e.tell23)pull(p,e,58,500);
        else{pull(e,p,60,500);e.stun=Math.max(e.stun||0,1.1)}
      }
    }
    const [r,multi]=({hit:[102,.94],claw:copied?[205,2.95]:[115,1.03],bite:[117,1.65],hook:[126,1.85],rush:[140,2.85],quake:[212,2.55]})[kind];
    let count=0;
    for(const a of targets(anchor,r)){
      if(!damage(a,power()*multi*(shadow?.61:1)))continue;
      count++;
      if(kind==='bite'||kind==='quake')knock(a,kind==='bite'?38:23);
    }
    if(count&&!shadow)stamp(kind);
    fx(kind==='bite'?'bite':kind==='quake'?'quake':'arc',anchor,.31,{kind,wide:copied});
    if(count)sound25(kind==='bite'?'crack':'hit');
 }
 const oldDash=dash;
 dash=function(){
    if(!live())return oldDash.apply(this,arguments);
    if(state.dance)return;
    if(player.dash>0){player.dash=player.inv=player.vx=player.vy=0;state.dodge=0;sound25('brake');return}
    if(dashCD>0||party[0].energy<18)return;
    state.hit=null;state.guard=0;state.dodge=.29;fx('portal',player,.38,{h:85});
    oldDash.apply(this,arguments);sound25('dash');
 };
 function take(){
    if(state.memory)return;
    const nearShot=projectiles.some(q=>q.enemy&&dist(q,player)<61);
    const m=closest(160);
    state.memory=nearShot?'rush':m&&m===boss?'quake':'claw';
    state.guard=0;N.state.cool[0]=0;combatCharge(14);fx('record',player,.42);
    sound25('record');toast('Đã học · '+names[state.memory]+'   [U]');
 }
 const oldHurt=hurt;
 hurt=function(n){
    if(n>0&&live()){
      if(state.dance)return;
      if(state.guard>0||state.dodge>0||player.dash>0){
        take();player.inv=Math.max(.22,player.inv);return;
      }
    }
    return oldHurt.apply(this,arguments);
 };
 const oldSpec=N.skillSpec,oldUse=N.useSkill;
 const spec=i=>i?{name:'Generative AI',short:'Gọi',cost:16,cd:(state.army?.cooldown||10000)/1000,
    desc:'Giữ I để gọi một bản thể ngẫu nhiên mỗi lần hồi. Đánh phụ 10 giây. Tối đa 5 cùng lúc.'}:
    {name:state.memory?'Trả đòn · '+names[state.memory]:'Mượn tay',short:state.memory?names[state.memory]:'Đón',cost:0,cd:state.memory?2.6:1.72,desc:'Đón 0,72 giây, bấm lại để trả một lần.'};
 N.skillSpec=function(i){return valid()&&(i===0||i===1)?spec(i):oldSpec.apply(this,arguments)};
 N.useSkill=function(i){
    if(!live()||i!==0&&i!==1)return oldUse.apply(this,arguments);
    if(i===1)return generate();
    if(state.dance||N.state.cool[i]>.001||player.dash>0)return false;
    const a=spec(i);
    if(party[0].energy<a.cost){toast('Thiếu năng lượng');return false}
    const m=state.memory;
    N.state.cool[i]=a.cd;party[0].energy-=a.cost;
    state.hit=null;
    if(!m){
      state.guard=.72;pose('wind',.72);sound25('guard');toast('Đón đòn · 0,72 giây');
    }else{
      state.memory=null;
      state.guard=0;pose('heavy',.46);apply(m,true);
      G.Q82?.event('skill');sound25('slash');toast('Trả đòn · '+names[m]);
    }
    return true;
 };
 function hook(){
    if(!live()||state.dance||state.hookCD>0||player.dash>0)return false;
    if(G.Q27Skins?.phone()){
      if(party[0].energy<18){toast('Nối nhầm số · Cần 18 EN');return false}
      if(!G.Q27Skins.ringPhone(state))return false;
      party[0].energy-=18;state.hookCD=5.8;state.guard=0;state.hit=null;
      pose('heavy',.58);G.Q82?.event('skill');return true;
    }
    if(party[0].energy<18){toast('Giật xích · Cần 18 EN');return false}
    party[0].energy-=18;state.hookCD=4.4;state.guard=0;state.hit=null;
    pose('heavy',.46);apply('hook',true);sound25('chain');
    G.Q82?.event('skill');toast('Giật xích');return true;
 }
 const oldOver=overload;
 overload=function(){
    if(!live())return oldOver.apply(this,arguments);
    if(charge<100||combatHits<4||state.echo||state.dance)return;
    state.echo={past:state.history.slice(),age:0,n:0};
    charge=combatHits=0;player.inv=Math.max(player.inv,.46);
    fx('heart',player,.72);toast('Vì ta có thể');sound25('heart');
 };
 for(const id of ['transform','tult']){
   const b=by(id);if(!b)continue;
   const fn=b.onclick;
   b.onclick=function(e){return live()?overload():fn?.call(this,e)};
 }
 function echo(dt){
   const z=state.echo;if(!z)return;
   z.age+=dt;
   if(z.n<3&&z.age>.26+.44*z.n)apply(z.past[z.n++]||'claw',true,true);
   if(z.age>1.82){
     const e=closest(530)||player;
     fx('close',e,.55);for(const m of targets(e,179))damage(m,power()*3.4);
     state.echo=null;sound25('quake');
   }
 }
 // All living opponents meet at the same valid cell. No wall collision during
 // the induced lunge. Knockback finishes on a reachable cell, never inside a lot.
 function safe(x,y,fallback){
    if(clearAt(x,y,23))return {x,y};
    let best=null,d=Infinity;
    for(const [u,v] of Q4.cells||[]){
      const q=(u-x)**2+(v-y)**2;
      if(q<d&&clearAt(u,v,23)){best={x:u,y:v};d=q}
    }
    return best||fallback;
 }
 function dance(){
    if(!live()||state.dance||state.echo||state.cd>0)return false;
    const crew=candidates();
    if(!crew.length){toast('Chưa có ai nhảy cùng.');return false}
    let tx=0,ty=0;
    for(const m of crew){tx+=m.x;ty+=m.y}
    const center=safe(tx/crew.length,ty/crew.length,player);
    const marks=crew.map((m,i)=>{
       const angle=2*Math.PI*i/crew.length;
       return {m,x:m.x,y:m.y,angle,end:safe(center.x+Math.cos(angle)*72,center.y+Math.sin(angle)*72,center)};
    });
    state.cd=10;state.hit=null;state.guard=0;state.motion=null;
    state.dance={age:0,center:{x:center.x,y:center.y},marks,hit:false};
    player.dash=0;player.vx=player.vy=0;turn(center);sound25('dance');
    toast('Hòa một giai điệu');
    return true;
 }
 function groove(dt){
    const s=state,d=s.dance,t=d.age=Math.min(2,d.age+dt),v=clamp((t-.23)/.70,0,1)**2,fly=1-(1-clamp((t-.93)/.48,0,1))**3;
    for(let {m,x,y,angle,end} of d.marks){
       if(m.dead)continue;
       m.x=x+(d.center.x-x)*v+(end.x-d.center.x)*fly;
       m.y=y+(d.center.y-y)*v+(end.y-d.center.y)*fly;
       if(t<.93)m.dir=IX*(d.center.x-x)+IY*(d.center.y-y)<0?-1:1;
    }
    if(!d.hit&&t>=.93){
       d.hit=true;
       for(const [i,{m}] of d.marks.entries()){
         if(!m.dead)damage(m,power()*(m===boss?1.24:1.72)*Math.min(1.8,.75+.25*d.marks.length));
         if(i<5)fx('burst',m,.72,{i:i%3,shift:i*2.4});
       }
       sound25('burst');
    }
    if(t>=2-1e-8){s.dance=null;sound25('wake')}
 }
 const oldUpdate=update;
 update=function(dt){
    if(!live())return oldUpdate.apply(this,arguments);
    const s=state;s.t+=dt;s.hookCD=Math.max(0,s.hookCD-dt);s.cd=Math.max(0,s.cd-dt);
    s.fx=s.fx.filter(f=>(f.age+=dt)<f.dur);
    if(s.dance){
       // A self-contained two-second combat beat. Menus and pause still own
       // mode; enemy attacks, cooldowns and projectiles resume on the next tick.
       groove(dt);hud();return;
    }
    G.Q27Skins?.updatePhone(s,dt);
    stepArmy(s,dt);if(!live())return;
    s.guard=Math.max(0,s.guard-dt);s.dodge=Math.max(0,(s.dodge||0)-dt);
    if(s.hit&&(s.hit.time-=dt)<=0){const a=s.hit;s.hit=null;apply(a.kind)}
    echo(dt);
    const r=oldUpdate.apply(this,arguments);
    if(live()){N.state.cool[1]=s.army.wait*.001;hud()}
    return r;
 };
 const oldActor=actor57;
 actor57=function(i,o,t,q,poseName,h,moving,alpha,isPlayer){
    if(!isPlayer||o!==player||!valid())return oldActor.apply(this,arguments);
    const s=state,a=s.motion,g=s.dance;
    let action=moving?'run':'idle',p=0;
    if(g){action='dance';p=g.age*.5}
    else if(o.dash>0)action='dash';
    else if(a&&s.t-a.start<a.dur){action=a.kind;p=(s.t-a.start)/a.dur}
    const H=85,copy=s.written,progress=copy?(s.army.time-copy.born)/880:1;
    const gen=progress<1&&!g?Math.floor(progress*21)/21:null;
    ctx.save();ctx.globalAlpha*=alpha;
    if(s.guard)pen.gate(q[0],q[1]-H/2,78,H,.07,Math.min(1,s.guard*9));
    if(!G.Q27Skins?.drawEye(ctx,q,s,action,p,moving,o.face,H))
     pen.sprite(q[0],q[1],H,o.face,s.t,action,p,{gen,reduce:reduce(),evolve:!!s.echo,signal:!!(s.memory||g||s.guard)});
    if(gen!==null){
       const [x,y]=pr(copy.x,copy.y);
       pen.printBeam(q[0],q[1],H,o.face,x,y-copy.template.height*.5-(copy.template.float||0),gen,reduce());
    }
    ctx.restore();
    if(g)pen.dance({age:g.age,marks:g.marks.map(({m})=>{
       const [x,y]=pr(m.x,m.y);return {m:{x,y,h:m===boss?102:65,hp:m.hp}}
    })},q[0],q[1],H,reduce());
    for(const f of s.fx){
      const [x,y]=pr(f.x,f.y),[ex,ey]=f.mark?pr(f.mark.x,f.mark.y):[0,0],z=f.shift||0;
      const dy=['record','close','heart','burst','hook'].includes(f.type)?46:0;
      pen.effect({...f,x:x+(z?Math.cos(z)*45:0),y:y-dy+(z?Math.sin(z)*32:0),ex,ey:ey-38},s.t,reduce());
    }
 };
 const oldPortrait=portraitURL72;
 portraitURL72=function(i){return valid()&&i===0&&face?G.Q27Skins?.eyeFace()||face:oldPortrait.apply(this,arguments)};
 const button=doc.createElement('button');
 button.type='button';button.id='q25song';button.hidden=true;
 button.setAttribute('aria-label','Hòa một giai điệu · L');button.title='L · Hòa một giai điệu · Tụ quái, va nổ, tỉnh lại sau hai giây';
 button.innerHTML='<svg viewBox="0 0 28 29" aria-hidden="true"><path fill="#d6e877" d="M7 6 24 1V21l-2 2-5 1-2-2v-3l2-2 5-1V8L9 12v12l-3 3H2L0 25v-3l3-2h4Z"/><path fill="#9a4b24" d="m8 9 15-5v1L8 10Z"/></svg><span>L</span>';
 by('q4skills').append(button);
 button.onclick=e=>{e.stopPropagation();dance()};
 const chain=doc.createElement('button');
 chain.type='button';chain.id='q26hook';chain.hidden=true;chain.setAttribute('aria-keyshortcuts','O');
 chain.title='Giật xích · O · 18 EN · Kéo địch lại gần hoặc móc tới trùm';
 chain.setAttribute('aria-label',chain.title);
 chain.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#f8ca87" stroke-width="3.2"><path d="M5 6l8-3 2 6-8 3z M13 6l9 3 M20 6l7 4-3 5-7-4z M21 14l-4 6c10 11-14 16-12-1"/><path fill="#fee4b4" stroke="none" d="M2 23l3-9 7 8-5-1z"/></svg><span>O</span>';
 chain.onclick=e=>{e.stopPropagation();hook()};
 const dock=by('q4skills'),keyI=by('q4skill1');
 dock.append(chain);
 const faceplate=doc.createElement('i');
 faceplate.id='q26copy';faceplate.setAttribute('aria-hidden','true');
 faceplate.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="#cce884" stroke-width="2.5"><path d="M4 11V4h7m10 0h7v7M4 21v7h7m10 0h7v-7M3 16Q16 2 29 16Q16 30 3 16Z"/><path d="M16 10Q9 16 16 22Q23 16 16 10" fill="#ffa359" stroke="none"/></svg><em></em>';
 keyI.append(faceplate);
 function hud(){
    const s=state,ready=charge>=100&&combatHits>=4;
    if(!s)return;
    button.disabled=!!(s.cd>0||s.echo);
    G.Q27Skins?.phoneKey(chain);
    chain.disabled=s.hookCD>0||!!s.dance;
    const hookTime=s.hookCD>0?Math.ceil(s.hookCD)+'s':doc.body.classList.contains('u4touch')?(G.Q27Skins?.phone()?'Nối':'Móc'):'O';
    if(chain.lastChild.textContent!==hookTime)chain.lastChild.textContent=hookTime;
    const count=s.army?.allies.length||0,tag=count?count+'/5':'';
    if(faceplate.lastChild.textContent!==tag)faceplate.lastChild.textContent=tag;
    keyI.disabled=false;
    const time=s.dance?(2-s.dance.age).toFixed(1):s.cd>0?Math.ceil(s.cd)+'s':doc.body.classList.contains('u4touch')?'Nhảy':'L';
    if(button.lastChild.textContent!==time)button.lastChild.textContent=time;
    const name=by('u4name'),ov=by('u4over'),tx=by('transform');
    if(name&&name.textContent!=='Mắt Xanh')name.textContent='Mắt Xanh';
    if(ov){
      if(ov.getAttribute('aria-label')!=='Vì ta có thể')ov.setAttribute('aria-label','Vì ta có thể');
      const el=ov.querySelector('small');
      if(ready&&el&&el.textContent!=='SÁU TAY')el.textContent='SÁU TAY';
    }
    if(tx&&ready&&tx.textContent!=='Q · VÌ TA CÓ THỂ')tx.textContent='Q · VÌ TA CÓ THỂ';
 }
 const oldHUD=updateHUD;
 updateHUD=function(){
    const result=oldHUD.apply(this,arguments);
    button.hidden=chain.hidden=!valid();
    dock.classList.toggle('q26copies',!button.hidden);
    if(!button.hidden)hud();
    return result;
 };
 const priorVerbs=G.Q59Verbs?.refresh;
 if(priorVerbs)G.Q59Verbs.refresh=function(){
    const result=priorVerbs.apply(this,arguments);
    if(valid())keyI.disabled=false;
    return result;
 };
 const oldInfo=u4SkillInfo;
 u4SkillInfo=function(id){
    if(!valid())return oldInfo.apply(this,arguments);
    if(id==='over')return {name:'Vì ta có thể',he:'Ghi nhớ',rows:['Tích đầy lực và đánh trúng 4 lần.','Bốn tay phụ lặp lại 3 đòn gần nhất rồi cùng khép lại.','Không tốn HP.']};
    if(id==='attack')return {name:'Gõ cửa',he:'Sắt',rows:['Cận chiến · 5 EN.','Cào, nện, cắn.','Cú cuối đẩy lùi mục tiêu.']};
    return oldInfo.apply(this,arguments);
 };
 G.addEventListener('keydown',e=>{
   if(!live()||e.ctrlKey||e.metaKey||e.altKey||U4.expanded)return;
   const k=e.key.toLowerCase();if(!['l','u','r','i','v','o'].includes(k))return;
   e.preventDefault();e.stopImmediatePropagation();
   if(!e.repeat){
      if(k==='l')dance();else if(k==='o')hook();
      else if(k==='i'||k==='v'){held.add(k);generate()}
      else N.useSkill(0);
   }
 },true);
 const release=()=>held.clear();
 G.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()),true);
 G.addEventListener('blur',release);
 doc.addEventListener('visibilitychange',release);
 if(typeof u4ReleaseInputs!=='undefined')u4ReleaseInputs.push(release);
 for(const event of ['pointerup','pointercancel','lostpointercapture']){
    G.addEventListener(event,e=>held.delete(e.pointerId),true);
 }
 // The dock normally routes through a closed-over skill function. Use its same
 // two buttons and cooldown table without replacing keyboard or remapping saves.
 for(const i of [0,1]){
    const b=by('q4skill'+i);
    b.addEventListener('pointerdown',e=>{
       if(!live()||e.button!==0)return;
       e.stopImmediatePropagation();e.preventDefault();
       if(i===1){
          held.add(e.pointerId);
          if(b.hasPointerCapture?.(e.pointerId)===false&&e.isTrusted)b.setPointerCapture(e.pointerId);
       }
       N.useSkill(i);
    },true);
    b.addEventListener('click',e=>{
       if(!live())return;
       e.stopImmediatePropagation();if(!e.detail)N.useSkill(i);
    },true);
 }
 // Native resting cel and the same foot pivot as MXPaint.
 function shadow(c){
   if(!pen)return false;
   const z=85/876;
   c.drawImage(picture,0,0,620,956,-304*z,-933*z,620*z,956*z);
   return true;
 }
 G.Q25Hero=Object.freeze({loaded27,enable,enabled,owned,dance,hook,shadow,get echo(){return !!state?.echo},get copies(){return valid()?state.army?.allies.map(a=>({name:a.template.name,ms:Math.max(0,Math.round(a.end-state.army.time)),slot:a.slot,id:a.id}))||[]:[]},get active(){return valid()},get memory(){return state?.memory},get dancing(){return !!state?.dance}});
})();
