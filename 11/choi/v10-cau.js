// Hẻm Trên Cao · the gate and lunchbox frame the current speaker’s portrait.
(()=>{
 'use strict';
 const G=globalThis, {abs,min,max,sin,cos}=Math, W=960, clip=(x,l,h)=>max(l,min(h,x));
 const load=()=>{G.Q444Sky.load();G.Q16Moc.load()};
 function newRound(){
   return {clock:0};
 }
 function passage(c,s,y,h,quiet){
   if(!Number.isInteger(s.scene))return;
   const step=s.scene;
   const z=h/215,cut=s.cut; // 11.6: cảnh quay (v34-canh-cong.js) tự lái cánh cổng qua s.cut
   const f=cut?clip(1-cut.lift/(y*.604),0,1):step<3?0:step>3||quiet?1:clip((s.clock-s.fallAt)/.39,0,1);
   c.save();c.translate(480,y-8);c.scale(z,z);
   const ink='#080b06',head=Math.ceil((y*.604-8)/z);
   function rim(x,y,r){
     c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=ink;c.fill();
     c.beginPath();c.arc(x-.5,y-.5,r*.76,0,Math.PI*2);c.fillStyle='#604029';c.fill();
     c.beginPath();c.arc(x-1,y-1,r*.64,3.2,5.15);c.strokeStyle='#dcaf6a';c.lineWidth=1.2;c.stroke();
   }
   c.fillStyle='#080907b0';c.beginPath();c.ellipse(0,0,126,12,0,0,Math.PI*2);c.fill();
   function bar(x,y,w,h){
     c.fillStyle=ink;c.fillRect(x-2,y-2,w+4,h+4);
     const stripe=c.createLinearGradient(x,y,x+(w>=h?0:w),y+(w>=h?h:0));
     for(const [t,tint] of [[0,'#946e47'],[.14,'#c09356'],[.26,'#503522'],[.52,'#322419'],[.8,'#151811'],[1,'#855b33']])stripe.addColorStop(t,tint);
     c.fillStyle=stripe;c.fillRect(x,y,w,h);
     c.fillStyle='#0b090881';
     for(let v=4;v<max(w,h)-1;v+=7){
       const d=sin(v*52)*2;
       if(w>h)c.fillRect(x+v,y+h*.16,1.8+d*.5,2.6);
       else c.fillRect(x+w*.33,y+v,2.8+d,1.6)
     }
   }
   for(const side of [-1,1]){
      const mid=84*side;
      bar(mid-8,-head-11,16,head+11);bar(mid-13,-head-18,26,10);
      for(let n=1;n*32<head;n++){
        bar(mid-10,-n*32,20,4);rim(mid,-n*32+2,3.15)
      }
      bar(mid-13,-10,26,12)
   }
   bar(-93,-head,186,11);
   for(let n=-3;n<=3;n++)rim(n*26,-head+5,3.5);
   const wheel=-head+22;
   // The offscreen pull on the cable tightens on “Tao thấy”.
   const wind=cut?cut.pull>0:step===2,load=cut?cut.pull:wind?(quiet?1:clip((s.clock-s.lineAt)/.28,0,1)):0;
   const ax=cut?.ax!=null?cut.ax/z:-512/z,ay=cut?.ax!=null?cut.ay/z:-head*.42;
   G.Q16Moc.chain(c,ax,ay,-84,wheel,wind?24+24*(1-load):46-f*18,load*2+f*f*7,.92);
   rim(-84,wheel,15);
   if(G.Q16Gates?.wheel)G.Q16Gates.wheel(c,-84,wheel,1,load*.47+f*f*3.6);
   else rim(-84,wheel,11);

   c.save();c.beginPath();c.rect(-77,-head+9,154,head);c.clip();
   const dy=cut?clip(5-(cut.lift-8)/z,-head+9,0):(-head+9)*(1-f*f);
   for(let j=-3;j<=3;j++)bar(21*j-3,dy-head,6,head-8);
   for(const lift of [13,51,head-29]){
     bar(-79,dy-lift,158,8);
     for(let n=-3;n<=3;n++)rim(n*21,dy-lift+4,3)
   }
   c.restore();
   if(cut?cut.hat!=null:f>.5){
    // The straw hat rolls to a stop. The red band survives the impact.
    const land=quiet?1:cut?clip(cut.hat,0,1):step>3?1:clip((s.clock-s.fallAt-.21)/.7,0,1);
    const travel=1-(1-land)**2;
    c.save();c.translate(7+44*travel,8-16*abs(sin(land*Math.PI*2))*(1-land));c.rotate(-.18-.64*(1-travel));
    c.fillStyle='#d9a850';c.strokeStyle=ink;c.lineWidth=3;
    c.beginPath();c.moveTo(-23,0);c.lineTo(1,-17);c.lineTo(23,1);c.quadraticCurveTo(0,6,-23,0);c.fill();c.stroke();
    c.strokeStyle='#744220';c.lineWidth=1;
    for(let k=-18;k<=18;k+=8){c.beginPath();c.moveTo(0,-14);c.lineTo(k,0);c.stroke()}
    c.restore();if(cut?.box!==false){bar(101,-5,29,15);c.fillStyle='#dcd2a2';c.fillRect(101,-6,29,13);
    c.fillStyle='#5c875c';c.fillRect(99,-8,33,4);c.fillStyle='#d8e6af';c.fillRect(100,-8,24,1);
    c.fillStyle='#ae3925';c.fillRect(111,-6,2,13);c.fillRect(114,-6,2,13)}
   }
   c.restore();
 }
 function vapour(c,s,y,h,t){
   c.save();
   const impact=s.scene===3, pulse=s.cut?.08+s.cut.dust*.5:impact?.32:.08;
   for(let i=0;i<6;i++){
     const px=18+i*188+sin(i+t*.61)*73,py=y-6+sin(t+i*3)*13;
     c.save();c.translate(px,py);c.scale(219,32+h*.075);
     const fog=c.createRadialGradient(0,0,.04,0,0,1);
     fog.addColorStop(0,'rgba(152,206,87,'+(pulse+.08)+')');fog.addColorStop(1,'rgba(80,138,49,0)');
     c.fillStyle=fog;c.fillRect(-1,-1,2,2);c.restore();
   }
   c.restore()
 }
 function paint(c,s,H,quiet){
   const t=s.clock;
   const y=H*.72,h=s.cut?.h||min(384,H*.49);
   const jolt=s.cut?s.cut.jolt:s.scene===3?clip(1-abs(t-s.fallAt-.39)*8,0,1):0;
   const amp=quiet?0:G.Q38Rung?.day(c,jolt,5)??5*jolt;
   c.save();c.translate(sin(t*46)*amp,cos(t*39)*amp*.7);
   G.Q444Sky.draw(c,H,s,quiet);
   const shade=c.createLinearGradient(0,0,0,H);
   shade.addColorStop(0,'rgba(6,6,4,.5)');shade.addColorStop(.3,'rgba(6,6,4,0)');
   shade.addColorStop(.77,'rgba(6,6,4,.04)');shade.addColorStop(1,'rgba(6,6,4,.52)');
   c.fillStyle=shade;c.fillRect(-9,-9,W+18,H+18);
   if(!quiet){
     c.strokeStyle='#d5f7e329';c.lineWidth=1;c.beginPath();
     for(let i=1;i<=92;i++){
        const dy=((H*17+i*281+t*(442+(i%3)*143))%(H+50))-25;
        const dx=(i*497+1024-dy*.17)%1000-18;
        c.moveTo(dx,dy);c.lineTo(dx-2,dy+12)
     }c.stroke();
   }
   vapour(c,s,y,h,t);
   s.cut?.behind?.();
   if(!s.cut?.an)passage(c,s,y,h,quiet);
   c.restore()
 }
 // Installed once, only inside the private fight frame. Standard combat owns
 // movement, damage, status effects, party support, danger shapes and HUD.
 function battle(port){
   if(!G.frameElement?.matches('#hem111 > iframe')||G.frameElement.gate22!==port)return;
   const D=document;
   G.QCompass991?.skip();G.Q14Story.skipIntro();
   D.getElementById('titleScreen').classList.add('hidden');
   D.body.classList.add('gate22');
   D.body.classList.toggle('ui57-still',port.still);
   D.body.classList.toggle('ui57-contrast',port.contrast);
   G.Q4J.state.reduce=port.reduced;mute=port.muted;
   chosen=G.Q75.main;
   const title='Bảy Móc',tip='Né khỏi vùng móc rồi phản công';
   // Match the room to the leader's upgrade curve and normal difficulty setting.
   const rank=LD_RANKS[clip(LD.upgrades[chosen]||0,0,LD_RANKS.length-1)];
   const c=Object.assign(ldMake(rank,0),{gate22:true,boss:true,zone:0,c:0,s:0,k:0,optS:0,optK:0,
     special:false,dem:null,song:null,a5:null,do99:false,boss997:null,risk68:0,mod:null,coins:0,xp:0,bonus:0,
     title:'Kẻ Gác Cổng',cat:'Truy nã',condition:title});
   ldContract=c;ldAccepted=true;ldRewarded=false;
   q4MakePlan=()=>[{i:0,n:1,z:0,zone:0,theme:'hem',boss:true,gate22:true,kinds:[],kiosk:null,
     down:false,needC:0,needS:0,addC:0,addS:0,kill:0,pattern:'chase'}];
   ldObjective=()=>[{label:'Hạ '+title,have:boss?.dead?1:0,need:1}];
   u4ObjTarget=()=>boss&&!boss.dead?boss:null;
   const m={state:'ready',wait:.55,dir:-1,steps:0,distance:0,pose:'idle',progress:0};
   Q4.onEnter.push(()=>{
     Q4.spawns=[];Q4.waves=[];enemies=[];crystals=[];specimens=[];ldRival=null;
     // The duel ends on the final hit. No exit gate or mission rewards.
     EXIT.x=EXIT.y=-9000;
     const x=(Q4.R.x0+Q4.R.x1)*.5,y=(Q4.R.y0+Q4.R.y1)*.5;
     buildings=buildings.filter(b=>b.kind!=='ghostGuest'&&(!b.cover||abs(b.y-y)>110));
     Object.assign(player,{x:x-172,y});
     ixCam=x;iyCam=y;
     Object.assign(boss,{x:x+172,y,z:0,name:title,gate22:true,kind:'moc',qKind:'moc',phase:1,awake:true,action:'moc',
       intro99:{serial:444,name:'BẢY MÓC',tag:tip,ink:'#ffbf72',glow:'#db5d34',h:150}});
   });
   const hud=updateHUD;
   updateHUD=function(){
     const out=hud.apply(this,arguments);
     if(boss&&!boss.dead){
       D.querySelector('#bossbar div').textContent=title;
       D.getElementById('bossphase').textContent=boss.frozen>0?(globalThis.Q30He?.of(boss)?.word||'KẾT TINH'):m.state==='rest'?'SƠ HỞ · PHẢN CÔNG':
         m.pose==='wind'?(m.lunge?'LAO TỚI':'MÓC THÉP'):boss.phase===2?'PHA 2 · CHÉM ĐÔI':tip;
     }
     return out;
   };
   drawBoss25=function(b,t){
     const [x,y]=pr(b.x,b.y),h=b.intro99.h;
     const hit=(b.flash>0&&m.pose!=='wind'&&m.pose!=='attack')||b.stun>0||b.frozen>0;
     shadow3(b.x,b.y,47);
     ctx.save();ctx.translate(x,y);
     G.Q16Moc.draw(ctx,{height:h,face:m.dir,move:hit?'hit':m.pose,time:Math.floor(t*24)/24,
       progress:hit?1-b.flash/.18:Math.round(m.progress*24)/24,rage:b.phase===2,still:G.V10Camera.still(),cycle:m.distance/(h*332*.94/422)});
     ctx.restore();
     if(!hit)G.Q23Beasts?.gate(b,m,h)
   };
   function wind(b,second){
     const target=G.Q23Tactics?.lead(b,player,second?.09:.16)||player;
     const dx=target.x-b.x,dy=target.y-b.y,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);
     m.dir=dx<0?-1:1;
     m.lunge=!second&&(d>167||m.steps%3===0);
     m.follow=!second&&b.phase===2&&(m.steps%2===1||d<108);
     m.state=m.pose='wind';m.progress=0;
     const t=second?.54:m.lunge?.92:b.phase===2?.62:.78;
     const shape=m.lunge?{shape:'line',L:352,w:104,dmg:26}:{shape:'fan',r:185,span:2.55,dmg:b.phase===2?22:18};
     m.strike=G.Q4B.strike({source:b,x:b.x,y:b.y,a,t,col:'#ef6e3c',...shape,
       go(){
         if(b.dead)return;
         m.state=m.pose='attack';m.progress=0;m.wait=.26;
         m.dx=cos(a);m.dy=sin(a);m.travel=min(m.lunge?198:42,max(0,d-90));
       }
     });
   }
   function tick(b,dt){
     if(b.hp<=b.max*.5)b.phase=2;
     if(b.stun>0||b.frozen>0){
       if(m.strike?.done||m.state!=='wind'){m.state='rest';m.wait=.35;m.pose='idle'}
       return;
     }
     // Give the player room to read the claws after passing through a dash.
     const gap=Math.hypot(player.x-b.x,player.y-b.y);
     if(gap<76&&m.state!=='attack'&&m.state!=='wind'){
       const push=min(76-gap,dt*230);
       moveO(b,gap>.01?(b.x-player.x)*push/gap:-m.dir*push,gap>.01?(b.y-player.y)*push/gap:0,27);
     }
     m.wait-=dt;
     if(m.state==='wind'){
       m.progress=1-m.strike.t/m.strike.t0;
       if(m.strike.done){m.state='rest';m.wait=.45;m.pose='idle'}
     }else if(m.state==='attack'){
       const v=min(dt,.26*max(0,1-m.progress))*m.travel/.26;
       moveO(b,m.dx*v,m.dy*v,27);m.progress+=dt/.26;
       if(m.wait<=0){
         if(m.follow)wind(b,true);
         else{m.state='rest';m.pose='idle';m.wait=b.phase===2?.66:m.lunge?.91:.75}
       }
     }else if(m.wait<=0){
       const dx=player.x-b.x,dy=player.y-b.y,d=Math.hypot(dx,dy);
       m.dir=dx<0?-1:1;
       if(d<=128||d<=320&&m.wait< -1.25){m.steps++;wind(b,false);return}
       m.pose='run';m.state='run';
       const x=b.x,y=b.y,v=dt*(b.phase===2?196:159)/d;
       const off=d<234&&d>135?(m.steps%2?.33:-.33):0;
       moveO(b,(dx-dy*off)*v,(dy+dx*off)*v,27);m.distance+=Math.hypot(b.x-x,b.y-y);
     }
   }
   let ended=false;
   function end(){
     if(ended)return;
     ended=true;clearKeys();mode='end';
     const hero=party[active],ok=!!boss?.dead;
     port.result(ok,hero.hp,hero.maxhp)
   }
   const step=update;
   update=function(dt){
     step.apply(this,arguments);
     if(mode!=='play'||ended)return;
     if(boss.dead){end();return}
     tick(boss,dt)
   };
   ldComplete=end;
   pause=()=>{
     if(mode!=='play'||ended)return;
     clearKeys();
     const choices=[['Đánh tiếp',play],[port.exit,port.leave]];
     if(!port.story25)choices.splice(1,0,['Đánh lại',port.retry]);
     ldModal('TẠM DỪNG',title,'<p>'+tip+'. Khi hắn còn nửa máu, coi chừng cú móc thứ hai.</p>',choices,'pause');
   };
   u4AskRetreat=()=>{
     if(mode!=='play'&&mode!=='pause')return;
     ldModal('RÚT LUI?',title,'<p>Rời trận này và giữ nguyên tiến độ.</p>',
       [['Đánh tiếp',play],[port.exit,port.leave]],'pause')
   };
   menu=port.leave;
   reset(0);G.Q999?.grow();boss.qKind='moc';level.name='Hẻm trên cao';
   play();updateHUD();toast('Bảy Móc · Hẻm trên cao');port.ready()
 }
 G.Q444Bridge={load,ready:()=>!!(G.Q16Moc.ready&&G.Q444Sky.ready()),newRound,paint,battle};
})();
