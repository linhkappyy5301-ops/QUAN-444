// Lách nhịp • Phòng tập và trận đấu dùng chung cửa sổ né.
// The four cues are local practice only. They never call hurt(), grant
// currency, insert an enemy, or write to the contract progression store.
(()=>{
 'use strict';
 const G=globalThis,J=G.Q4J.state;
 const rules=Object.freeze({window:.120,refund:8,period:1.11,count:4});
 const tones=[330,392,440,659],gold='#ffc56e',mint='#82ffe1';
 let armed=null,at=-1,life=0,perfect=0,originX=0,originY=0;
 let drill=null,widget=null,marks=[],read=null,label=null,best=0;
 const hud=typeof document.createElement==='function'&&!!document.defaultView;
 if(hud&&$('tap59bar')){
  widget=document.createElement('section');widget.id='rhythm76';widget.hidden=true;
  widget.innerHTML='<div class="ticks76" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'+
   '<div class="words76"><b></b><small role="status"></small></div><button type="button" aria-label="Dừng tập né">Dừng</button>';
  $('tap59bar').appendChild(widget);
  read=widget.querySelector('small');label=widget.querySelector('b');
  marks=[...widget.querySelectorAll('i')];
  widget.querySelector('button').onclick=()=>{if(drill&&mode==='play')Q59Tap.regroup()};
 }
 function reset(){
  armed=null;life=0;drill=null;
  if(widget){widget.hidden=true;$('tap59bar').classList.remove('drill76');document.body.classList.remove('training76')}
 }
 Q4.onEnter.push((room,i)=>{reset();if(!i)perfect=0});
 function begin(){
  // Respect longer invulnerability from a transformation or a recent wound.
  armed=player.inv>0&&!drill?null:player;
  at=gameTime;
  // Record the threatened position before movement, never sample a drawn halo.
  if(armed&&!drill)G.Q64Meteor?.onDash?.();
 }
 function contact(){
  if(mode!=='play'||armed!==player||player.dash<=0||player.z>38||
    gameTime<at||gameTime-at>rules.window+1e-7||drill||party[active].hp<=0)return;
  armed=null;
  const c=party[active],n=Math.min(rules.refund,Math.max(0,100-c.energy));
  c.energy+=n;
  if(ldAccepted&&!ldRewarded){
   perfect++;
   G.Q4J.progressStyle?.('dodge');
   if(J.style&&J.combo>0)J.comboT=2.8;
  }
  accent();
  G.Q21Street?.dodge();
  Q4J.num(player.x,player.y,88,'LÁCH NHỊP'+(n>=1?' +'+Math.floor(n)+' EN':''),mint,true);
 }
 function accent(){
  life=.39;originX=player.x;originY=player.y;
  if(!J.reduce&&!drill)J.stop=Math.max(.034,J.stop);
  if(!G.Q140Mix?.cue('evade',active))sound(880,.080,'sine',.038);
 }
 function start(){
  if(!G.Q59Tap.active||mode!=='play'||drill)return;
  Q59Tap.regroup();
  enemies.length=0;
  drill={time:0,index:0,success:0,go:false,leadIn:false,last:'',was:-1};
  toastTimer=0;$('notice').style.opacity=0;
  if(widget){
   $('beat76').blur();widget.hidden=false;$('tap59bar').classList.add('drill76');document.body.classList.add('training76');
   for(const mark of marks){mark.className='';mark.textContent=''}
   read.textContent=J.reduce?'Né khi thanh chạm vạch':'Né khi hai vòng chạm nhau';
   label.textContent=U4.touch?'Chạm » để lướt':'Nhấn K để lướt';
   marks[0].className='current';
  }
 }
 function finishDrill(d){
  const n=d.success;best=Math.max(best,n);
  Q59Tap.regroup();
  if(widget){
   $('sub76').textContent='TỐT NHẤT  '+best+'/4';
   $('tap59stats').textContent='Tập lại  ›';
  }
  toast(n===4?'4/4 · KHỚP NHỊP!':n+'/4 · '+(n===0?(J.reduce?'Lướt khi thanh chạm vạch':'Lướt khi vòng sáng chạm chân'):'Còn '+(4-n)+' nhịp nữa!'));
 }
 function advance(dt){
  life=Math.max(0,life-dt);
  const d=drill;if(!d)return;
  if(!G.Q59Tap.active){reset();return}
  d.time+=dt;
  if(d.index>=rules.count){
   if(d.time>=rules.count*rules.period+.65)finishDrill(d);
   return;
  }
  // Cue a little before the contact window to allow for human reaction.
  const left=(d.index+1)*rules.period-d.time;
  if(left<=.30&&!d.leadIn){
   d.leadIn=true;sound(tones[d.index],.085,'sine',.048);
   if(widget)label.textContent=U4.touch?'Sẵn sàng  »':'Sẵn sàng  K';
  }
  if(left<=rules.window&&!d.go){
   d.go=true;
   if(widget){label.textContent=U4.touch?'LƯỚT  »':'LƯỚT  K';marks[d.index].className='now'}
  }
  if(left>1e-7)return;
  const ok=armed===player&&player.dash>0&&gameTime-at+(left||0)<=rules.window+1e-7;
  d.last=ok?'Đúng nhịp':player.dash>0||gameTime-at<.52&&at>=0?'Sớm quá':'Lỡ nhịp';
  if(ok){d.success++;accent()}else sound(165,.086,'triangle',.03);
  armed=null;
  if(widget){
   marks[d.index].className=ok?'got':'miss';marks[d.index].textContent=ok?'✓':'×';
   label.textContent=d.last+'   '+d.success+'/4';
   read.textContent=d.index===3?'Kết thúc lượt tập':'Nhịp tiếp theo  '+(d.index+2)+'/4';
   if(marks[d.index+1])marks[d.index+1].className='current';
  }
  d.index++;d.go=d.leadIn=false;
 }
 const tick=update;
 update=function(dt){
  const p=player,t=gameTime,was=mode==='play';
  const result=tick.apply(this,arguments);
  if(was&&mode==='play'&&p===player)advance(drill?dt:Math.max(0,gameTime-t));
  return result;
 };
 // Project the contact circle onto the street. Keep the body, attack and
 // actual ground position unobstructed. No additive full-frame filter.
 function circle(x,y,r,color,a,width){
  ctx.globalAlpha=a;ctx.strokeStyle=color;ctx.lineWidth=width;
  ctx.beginPath();ctx.ellipse(x,y,r,r*.49,0,0,Math.PI*2);ctx.stroke();
 }
 function pulse(x,y,d){
  const left=clamp((d.index+1)*rules.period-d.time,0,rules.period);
  const f=left/rules.period,r=32+Math.min(1,Math.max(0,(left-rules.window)/(.95-rules.window)))*85;
  circle(x,y,32,'#07191d',.94,6);circle(x,y,32,d.go?mint:'#fff4c0',1,2);
  if(!J.reduce){
   circle(x,y,r,'#07191d',.72,7);circle(x,y,r,d.go?mint:gold,1,3);
  }
  const size=J.reduce?40:r;
  ctx.globalAlpha=1;ctx.fillStyle=d.go?mint:gold;
  for(const sign of [-1,1]){
   ctx.beginPath();ctx.moveTo(x+sign*(size-2),y);
   ctx.lineTo(x+sign*(size+11),y-5);ctx.lineTo(x+sign*(size+11),y+5);ctx.closePath();ctx.fill();
  }
  ctx.fillStyle='#091a1e';ctx.fillRect(x-42,y+29,84,7);ctx.fillStyle=d.go?mint:gold;
  ctx.fillRect(x-40,y+31,Math.floor(80*(1-f)),3);
  ctx.fillStyle='#f6f7dc';ctx.fillRect(x+31,y+28,2,9);
 }
 const person=drawPerson;
 drawPerson=function(i,o,t,isPlayer){
  if(isPlayer&&mode==='play'&&o===player){
   const [x,y]=pr(o.x,o.y);
   ctx.save();
   if(drill&&drill.index<4)pulse(x,y,drill);
   const glow=life>0?life/.39:0;
   if(glow&&!J.reduce){
    const [a,b]=pr(originX,originY),f=1-glow;
    circle(a,b,20+72*(1-glow*glow),mint,glow*.9,2.6);
    circle(a,b,18+38*f,'#fff3b8',glow,1.25);
    ctx.globalAlpha=glow*.85;
    for(let k=0;k<12;k++){
     const u=k*Math.PI/6,z=(30+f*46)*(1+(k%3)*.14);
     ctx.fillStyle=k%2?mint:'#fff5cc';ctx.fillRect(a+Math.cos(u)*z,b+Math.sin(u)*.48*z-f*14,2,3);
    }
   }
   // Thin arcs drain in real immunity time, visible even without flashes.
   if(o.inv>0&&!drill){
    ctx.globalAlpha=.94;ctx.lineCap='round';ctx.lineWidth=2;ctx.strokeStyle=glow?mint:'#fff2b9';
    for(let k=0;k<2;k++){
     const start=Math.PI*(k+.08);
     ctx.beginPath();ctx.ellipse(x,y,25,12,0,start,start+Math.PI*.84*clamp(o.inv/(o.dash ? .26 : .8),0,1));ctx.stroke();
    }
   }
   ctx.restore();
  }
  return person.apply(this,arguments);
 };
 G.Q76Beat=Object.freeze({begin,contact,reset,start,rules,get training(){return !!drill},get count(){return perfect},
  get cue(){return drill&&{beat:Math.min(rules.count,drill.index+1),elapsed:drill.time,ready:drill.go,success:drill.success}}});
})();

// Paint the actual animated leader once. Reuse the alpha of that frame for
// an edge facing the streetlight and a short, broken wet-road reflection.
(()=>{
 'use strict';
 const G=globalThis;
 if(!document.defaultView)return;
 const w=208,h=146,cx=104,cy=118;
 const make=()=>{const s=document.createElement('canvas');s.width=w;s.height=h;return s.getContext('2d')};
 const pose=make(),rim=make();if(!pose||!rim)return;
 let sx=1,sy=1,px=cx,py=cy;
 const colors=['#ffb55d','#70ffde','#ffd77e'];
 const washes=new Map();
 function wash(col){
  let tint=washes.get(col);
  if(!tint){
   tint=rim.createLinearGradient(0,py-82*sy,0,py);
   tint.addColorStop(0,'#fff6d2');tint.addColorStop(.27,col);
   tint.addColorStop(.60,col);tint.addColorStop(.93,'#231626');
   tint.addColorStop(1,'#080516');washes.set(col,tint);
  }
  return tint;
 }
 // The ground pass runs before the actors. Consume only the last completed
 // pose, retaining its actual foot pivot, facing and leg separation. Never
 // reuse a mask after a switch, effect-only pass, room change or long frame.
 const eye=()=>active===0&&G.Q25Hero?.active;
 const look=()=>eye()?(G.Q27Skins?.eyeWorn?.()?'tong-dai-nua-dem':'mat-xanh'):
  (G.Q16Skins?.current(active)||'original');
 const form=()=>eye()?!!G.Q25Hero.echo:over>0;
 let owner,hero,room,powered,outfit,stamp;
 function cast(c,x,y,angle,depth,fade){
  const valid=owner===player&&hero===active&&room===Q4.R&&powered===form()&&outfit===look()
   &&Math.abs(G.Q4J.state.clock-stamp)<.075;
  owner=null;
  if(!valid)return false;
  rim.globalCompositeOperation='source-in';rim.fillStyle='#080817';
  rim.fillRect(0,0,rim.canvas.width,rim.canvas.height);
  c.save();c.globalAlpha=fade;
  c.transform(1,0,-angle*depth,-.34*depth,x,y);
  c.drawImage(rim.canvas,-px/sx,-py/sy,rim.canvas.width/sx,rim.canvas.height/sy);
  c.restore();return true;
 }
 // Skills, low-motion play and guest actors can bypass the light pass.
 // Keep just one standing silhouette in local coordinates. Neither the
 // scene nor the pose needs a pixel readback when the player turns.
 let stand,model,costume,evolved;
 function fallback(c,x,y,angle,depth,fade){
  const i=active,skin=look(),evo=form();
  // The extra arms in the echo have no matching still. Keep the contact oval.
  if(skin==='mat-xanh'&&evo)return false;
  if(!stand){
   stand=make();if(!stand)return false;
   Promise.allSettled([G.Q16Skins?.ready,G.Q27Art?.ready,G.Q25Hero?.loaded27]).then(()=>{model=null});
  }
  if(model!==i||costume!==skin||evolved!==evo){
   model=null;
   stand.clearRect(0,0,w,h);stand.save();stand.translate(cx,cy);
   try{
    const opt={i,skin,evo,move:'idle',face:1,still:true,poseOnly:true,
     height:eye()?85:i<6?G.Q20Clock?.height(i,evo):75};
    const ok=skin==='mat-xanh'?G.Q25Hero.shadow(stand):
     skin==='tong-dai-nua-dem'?G.Q27Skins.draw(stand,opt):G.Q73Rig?.draw(stand,opt);
    if(!ok)return false;
   }finally{stand.restore()}
   stand.save();stand.globalCompositeOperation='source-in';stand.fillStyle='#080817';
   stand.fillRect(0,0,w,h);stand.restore();
   model=i;costume=skin;evolved=evo;
  }
  c.save();c.globalAlpha=fade;
  c.transform(player.face<0?-1:1,0,-angle*depth,-.34*depth,x,y);
  c.drawImage(stand.canvas,-cx,-cy);c.restore();return true;
 }
 // Reflect the boots most strongly. Successively fainter, displaced bands
 // break up the torso in the ripples without a blur pass or extra texture.
 function puddle(c,opt){
  const width=pose.canvas.width,x=-px/sx,W=width/sx;
  const drift=G.Q4J.state.reduce?0:Math.sin((opt.time||0)*4.3),alpha=c.globalAlpha;
  c.save();c.transform(1,0,.13,-.37,0,1);
  for(let j=0;j<4;j++){
   c.globalAlpha=alpha*(.22-.054*j);
   c.drawImage(pose.canvas,0,py-(j+1)*16*sy,width,16*sy,
     x+drift*j*(j%2?1:-1),-16*(j+1),W,16);
  }
  c.restore();
 }
 G.Q76Light=function(c,draw,opt,lead){
  if(!lead||mode!=='play'||opt.alpha<.9||opt.move==='evolve'||opt.move==='skill'||opt.move==='ult'||opt.move==='support')return draw(c,opt);
  // Match the exact two backing scales (including a fractional desktop DPR).
  // Round only the final screen-space foot anchor, never the world position
  // or the joints. The final cel and its edge then copy at 1:1, even on pan.
  const view=c.getTransform();
  if(view.b||view.c||view.a<=0||view.d<=0)return draw(c,opt);
  if(view.a!==sx||view.d!==sy){
   sx=view.a;sy=view.d;px=Math.round(cx*sx);py=Math.round(cy*sy);
   pose.canvas.width=rim.canvas.width=Math.round(w*sx);
   pose.canvas.height=rim.canvas.height=Math.round(h*sy);
   washes.clear();
  }
  const pw=pose.canvas.width,ph=pose.canvas.height;
  pose.clearRect(0,0,pw,ph);pose.save();pose.setTransform(sx,0,0,sy,px,py);
  let ok;
  try{ok=draw(pose,opt)}finally{pose.restore()}
  if(!ok)return ok;
  G.Q21Street?.frame(pose.canvas,px,py,sx,sy);
  const scene=G.Q4Street?.scene?.()??0,flare=G.Q4J.state.reduce?0:Math.min(1,G.Q4J.state.kick*1.6);
  const key=G.Q67Street?.key,angle=key?.angle??.67,power=key?.power||0;
  const type=opt.evo?chars[active].color:(colors[scene]||colors[0]);
  rim.globalCompositeOperation='copy';rim.drawImage(pose.canvas,0,0);
  rim.globalCompositeOperation='source-in';rim.fillStyle=wash(type);rim.fillRect(0,0,pw,ph);
  if(player.ground&&scene!==2&&!G.Q76Beat?.training)puddle(c,opt);
  c.save();c.imageSmoothingEnabled=false;
  c.setTransform(1,0,0,1,Math.round(view.e)-px,Math.round(view.f)-py);
  // A sliver of cool ink separates the far edge from yellow puddles.
  // Same alpha mask as the shadow, no readback or second rig evaluation.
  c.save();c.globalAlpha*=.65+.15*power+.2*flare;
  c.drawImage(rim.canvas,Math.round(-angle*1.54*sx),-Math.round(sy));c.restore();
  rim.fillStyle='#07111a';rim.fillRect(0,0,pw,ph);
  c.save();c.globalAlpha*=.71;
  c.drawImage(rim.canvas,Math.max(1,Math.round(sx)),Math.max(1,Math.round(sy)));
  c.restore();c.drawImage(pose.canvas,0,0);c.restore();
  owner=player;hero=active;room=Q4.R;powered=!!opt.evo;outfit=opt.skin??look();stamp=G.Q4J.state.clock;
  return true;
 };
 Object.assign(G.Q76Light,{cast,fallback,look,form});
})();
