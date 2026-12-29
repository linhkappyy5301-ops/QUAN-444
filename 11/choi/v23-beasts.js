// QUẬN 444 · Hơi máy. 24 Hz exposures, hand-keyed jaw, limb & valve poses.
// Never writes to the simulation or steers the underlying telegraphs.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.Q23Beasts||typeof mob25!=='function'||typeof drawBoss25!=='function')return;
 const {PI,cos,sin,max,min,abs,atan2,hypot,floor}=Math,TAU=PI*2;
 const still=matchMedia('(prefers-reduced-motion:reduce)');
 const quiet=()=>still.matches||G.Q4J?.state?.reduce;
 const frame=()=>floor((G.Q4J?.state?.clock??elapsed)*24+1e-6);
 const unit=n=>min(1,max(0,n||0));
 const poses=new WeakMap(),stats={tells:0,strikes:0,walks:0,draws:0};
 const mouth='#f7bd5e',copper='#b46034',bone='#ffe6a7',black='#170f11';
 const tints={ret:'#ff704d',mieu:'#ffbe59',tre:'#c9f574',nhan:'#da94ff',guong:'#a7b5ff',rap:'#ffc65b',meteor:'#ffa956',
  hook:'#65e7c9',snake:'#ef9844',angel:'#ffd47a',reaper:'#d4acff',sos:'#7aecbf',helix:'#ff9566',doom:'#ff6b38'};
 let subject=null;
 // Adapt the original AI clocks, including jump, dive, hold & spool states.
 function native(e,big){
  const s=e.c80?.phase??e.qState,mode=e.st;
  // Ba vụ Nhiễu Sóng và gánh hàng có đồng hồ riêng. Chỉ đọc động tác đang chạy.
  if(e.dem!=null){
   if(mode==='aim'||mode==='hold')return {state:'wind',kind:e.dem===1?'stomp':e.dem===2?'beam':'pounce',angle:e.angle,progress:1-e.t/(e.duration||1)};
   if(mode==='leap'||mode==='rewind')return {state:'strike',kind:'pounce',angle:e.angle,progress:1-e.t/(mode==='rewind'?.42:.45)};
  }
  if(e.hem62){
   if(mode==='warn')return {state:'wind',kind:'sweep',angle:e.angle,progress:1-e.t/(G.Q62Hem?.byId[e.hem62]?.wind||.85)};
   if(mode==='fire'&&e.flash62>0)return {state:'strike',kind:'sweep',angle:e.angle,progress:1-e.flash62/.29};
  }
  if(e.action==='warn')return {state:'wind',kind:'stomp',angle:e.aim76,progress:1-e.timer/.85};
  if(e.meteor64){
   const r=G.Q64Meteor?.state,w=r?.warn;
   if(w)return {state:'wind',kind:w.nova?'stomp':'beam',progress:1-w.left/w.duration};
   if(r?.strike)return {state:'strike',kind:r.strike.nova?'stomp':'beam',progress:r.strike.age/.36}
  }
  if(!big){
   if(mode==='aim'||mode==='warn'||mode==='crouch'||mode==='hold')return {
    state:'wind',kind:mode==='aim'?'beam':'pounce',angle:e.aimA??e.la??e.angle,
    progress:1-e.t/(mode==='warn'?.5:mode==='aim'?.7:.6)};
   if(mode==='leap'||mode==='dive'||mode==='jump')return {
    state:'strike',kind:'pounce',angle:e.la,progress:1-e.t/(mode==='dive'?.55:.36)};
   if(s==='wind'||s==='crouch'||s==='brace'||s==='aim'||s==='counter')return {
    state:'wind',kind:'sweep',progress:1-(e.c80?.t??e.qT??.2)/.55};
  }
  return null
 }
 function sample(e){
  if(!e||!player||e.dead||!Number.isFinite(e.x)||quiet())return;
  const b=e===boss||e.dem!=null||e.meteor64;
  const number=frame();
  let m=poses.get(e);
  if(!m){
   m={x:e.x,y:e.y,n:number-1,offset:abs(floor(e.x*7+e.y*23))%24,walk:0,move:-1,attack:-100,cool:e.atk||0,code:8};
   poses.set(e,m)
  }
  if(m.n===number)return m;
  const span=number-m.n;
  const dx=e.x-m.x,dy=e.y-m.y,ds=hypot(dx,dy);
  // Dáng bước theo quãng đường thật. Xe đẩy và cột máy đi chậm vẫn cần lăn, bước.
  if(span>0&&span<16&&ds<180&&ds*24/span>2){
   m.move=number+2;
   m.walk+=ds/(b?8:4.4)
  }
  m.x=e.x;m.y=e.y;m.n=number;
  if(e.frozen>0){m.state='frozen';m.attack=-100;return m}
  const tactic=G.Q23Tactics?.pose(e);
  const action=tactic?.state==='chase'?(native(e,b)||tactic):(tactic||native(e,b));
  const release=m.state==='wind'&&action?.state!=='wind'&&(e.stun||0)<=.18&&m.progress>.38;
  // Same tick as the real strike, never predict contact on cancelled swings.
  if((action?.state==='strike'&&m.state!=='strike')||release||(!b&&e.atk>m.cool+.25)){
   m.attack=number;stats.strikes++;
  }
  m.cool=e.atk||0;
  const after=number-m.attack;
  let state=action?.state,k=unit(action?.progress);
  if(state!=='wind'&&state!=='strike'&&after>=0&&after<14&&!(e.stun>.18)){
   state=after<6?'strike':'recover';k=state==='strike'?after/6:(after-6)/8;
  }else if(!state&&e.stun>.18){state='recover';k=.12}
  if(state==='wind'&&m.state!==state)stats.tells++;
  if(!state)state=m.move>=number?'chase':'idle';
  if(state==='chase'&&m.move<number)state='idle';
  if(state==='chase'&&m.state!=='chase')stats.walks++;
  if(state==='wind'||state==='strike'||after>=14){
   m.kind=action?.kind||(after<14&&m.kind)||((e.type==='fly'||e.type==='spit')?'beam':e.boss997==='mieu'?'stomp':'sweep');
   if(Number.isFinite(action?.angle))m.angle=action.angle;
   else if(state==='wind'||after>=14||m.angle==null)m.angle=atan2(player.y-e.y,player.x-e.x);
  }
  m.state=state;m.progress=k;
  m.code=state==='wind'?48+Math.round(k*13):state==='strike'?62+Math.round(k*7):
         state==='recover'?70+Math.round(k*7):state==='chase'?32+floor(m.walk)%16:
         8+(floor(number/(b?1.5:1))+m.offset)%24;
  return m
 }
 function exposure(e,id){
  e=e||subject;
  if(!e&&id==='meteor')e=G.Q64Meteor?.state?.entity;
  const p=sample(e);if(p){stats.draws++;return p.code}
 }
 // 13.5 · Dáng liên tục cho v14-beasts. Trạng thái và lúc ra đòn vẫn lấy từ sample(); ở đây chỉ nội suy hình.
 const flows=new WeakMap(),KEYS=['v','u','rot','load','punch','spent','gait','breathe','blink'];
 const clock=()=>G.Q4J?.state?.clock??elapsed;
 function target(e,m,f,t,big){
  const s=m.state==='frozen'?'idle':m.state,o=f.goal;
  let k=f.k,a;
  o.load=o.punch=o.spent=o.gait=o.breathe=o.blink=0;
  if(s==='wind'){a=k*PI*.5;o.load=k*(2-k)}
  else if(s==='strike'){a=(k+1)*PI*.5;o.load=max(0,1-k*4);o.punch=sin(PI*Math.pow(k,.58));o.spent=max(0,k*2-1)}
  else if(s==='recover'){a=(k+2)*PI*.5;o.spent=cos(PI*k*.5)}
  else if(s==='chase'){a=f.walk;o.gait=1}
  else{a=TAU*(t/(big?1.5:1)+m.offset/24);o.breathe=sin(a);const b=unit(1-abs(((a/TAU)%1)-.75)/.045);o.blink=b*b*(3-2*b)}
  o.v=sin(a);o.u=cos(a);o.rot=a*.333;return s;
 }
 function motion(e){
  const m=poses.get(e);if(!m||quiet())return;
  const t=clock(),big=e===boss||e.dem!=null||!!e.meteor64;
  let f=flows.get(e);
  if(!f){f={t,x:e.x,y:e.y,z:e.z||0,walk:m.offset,k:0,k0:0,state:null,goal:{},off:{},P:{squash:0,bob:0,tick:-1},tau:.07,land:9};flows.set(e,f)}
  const P=f.P;if(P.tick>=0&&f.t===t)return P;
  const dt=min(.1,max(0,t-f.t));f.t=t;
  if(m.state==='frozen'&&f.state){P.tick=t;f.x=e.x;f.y=e.y;return P}
  const ds=hypot(e.x-f.x,e.y-f.y);f.x=e.x;f.y=e.y;
  if(ds<72){
   const size=big?123:(G.Q59Size?.height?.(e)||62);
   f.walk+=ds*TAU/Math.max(33,Math.min(150,size*.95));
  }
  const changed=m.state!==f.state,prev=f.state;
  if(changed){f.k=f.k0=0;f.state=m.state}
  // Tiến độ của trò chơi nhảy 24 nấc mỗi giây; đi đều về nấc mới thay vì nhảy theo.
  const want=m.state==='idle'||m.state==='chase'?0:m.progress;
  f.k+=(want-f.k)*(1-Math.exp(-dt/(m.state==='strike'?.016:.034)));
  const s=target(e,m,f,t,big),g=f.goal;
  if(changed&&prev!==null){
   // Đổi trạng thái: giữ phần chênh với dáng đang có rồi cho tan dần. Ra đòn thì tan rất nhanh.
   for(const q of KEYS)f.off[q]=(P[q]||0)-g[q];
   f.off.rot-=Math.round(f.off.rot/(TAU/3))*TAU/3;
   f.age=0;f.tau=s==='strike'?.022:s==='wind'?.05:.085;
  }else f.age=(f.age||0)+dt;
  const w=Math.exp(-(f.age||0)/f.tau);
  for(const q of KEYS)P[q]=g[q]+(f.off[q]||0)*w;
  // Chạm đất sau cú vồ hay bổ nhào: lún một nhịp rồi bật lại.
  const z=e.z||0;if(f.z>7&&z<=2)f.land=0;else f.land+=dt;f.z=z;
  const drop=f.land<.34?Math.exp(-f.land/.075)*cos(f.land*19):0;
  P.squash=.055*P.load-.06*P.punch+.03*P.spent+.17*drop+.012*P.breathe;
  P.bob=.022*P.gait*abs(P.u);
  P.tick=t;return P;
 }
 function arc(c,x,y,w,h,a,b,col,line=2){
  c.strokeStyle=col;c.lineWidth=line;c.beginPath();c.ellipse(x,y,w,h,0,a,b);c.stroke()
 }
 function line(c,x,y,X,Y,w,ink){
  c.strokeStyle=ink;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
 }
 function chip(c,x,y,a,w,col){
  const dx=cos(a)*w,dy=sin(a)*w;
  c.beginPath();c.moveTo(x+dx,y+dy);c.lineTo(x-dy*.3,y+dx*.3);
  c.lineTo(x-dx*.7,y-dy*.7);c.lineTo(x+dy*.29,y-dx*.29);
  c.closePath();c.fillStyle=col;c.fill();c.lineWidth=.8;c.strokeStyle=black;c.stroke()
 }
 function rake(c,t,col,iron){
  for(let j=0;j<(iron?3:2);j++){
   const k=unit(t*1.25-j*.059);
   if(!k||k>=1)continue;
   const reach=87+j*10,w=iron?7-j*.8:8;
   const a=-1.52+k*2.7,b=a-.12-sin(k*PI)*1.43;
   c.beginPath();c.ellipse(0,0,reach,reach*.64,0,b,a);c.lineTo((reach+w)*cos(a),(reach*.64+w)*sin(a));
   c.quadraticCurveTo(reach*1.37*cos((a+b)*.5),reach*.84*sin((a+b)*.5),reach*cos(b),reach*.64*sin(b));
   c.closePath();c.fillStyle=j===0?bone:col;c.fill();c.strokeStyle=black;c.lineWidth=1;c.stroke();
   arc(c,0,0,reach+3,reach*.64+3,b,a,bone,1.2);
  }
 }
 // The cinema's projector behind a physical iris. Aperture vanes rotate
 // around a fixed bearing; punched film leaders unreel through the guides.
 function theatre(c,m){
  const charge=m.state==='wind'?m.progress:0,age=(m.n-m.attack)/24;
  const recoil=age>=0&&age<.3?sin(age/.3*PI):0;
  const beat=sin(m.n*.17),opening=4+1.2*beat+9*charge;
  c.save();c.translate(-1,-39);c.rotate(m.n*.028+charge*1.26);
  for(let j=0;j<8;j++){
   c.rotate(PI*.25);
   c.fillStyle=j%2?'#542d21':'#2d1916';
   c.beginPath();c.moveTo(0,-15);c.lineTo(12,-9);c.lineTo(3,-opening);
   c.lineTo(-4,-opening);c.fill();
   line(c,-3,-14,4,-opening,1,'#d39154')
  }
  arc(c,0,0,15,15,0,TAU,copper,1.4);
  arc(c,0,0,opening,opening,0,TAU,mouth,1.65);
  chip(c,0,0,.5,4+charge*6,bone);c.restore();
  for(const s of [-1,1]){
   c.save();c.scale(s,1);
   let oldX,oldY;for(let j=0;j<7;j++){
    const x=49+j*4+cos(m.n*.197+j*.46)*3,y=-58-j*4.2+sin(m.n*.22+j*.8)*6-11*charge+j*recoil;
    if(j){
     line(c,oldX,oldY,x,y,5,black);line(c,oldX,oldY,x,y,3,copper);
     c.fillStyle=bone;c.fillRect(x-1,y-1,2,2)
    }
    oldX=x;oldY=y
   }
   c.restore()
  }
 }
 // Kẹp cơ khí và hai mảng quặng phụ bám theo thân chính.
 function outriggers(c,m,id,color){
  const comet=id==='meteor',age=(m.n-m.attack)/24;
  const wind=m.state==='wind'?m.progress:0;
  const cast=age>=0&&age<.42?sin(PI*Math.sqrt(age/.42)):0;
  for(let j=0;j<2;j++){
   c.save();c.scale(j?1:-1,1);c.translate(comet?24:28,comet?-59:-51);
   c.rotate(.14*sin(m.n*.21+j*2)+(comet?-.41:.58)-wind*.84+cast*.6);
   const l=comet?17:21;
   line(c,-2,0,l,0,8,black);line(c,-2,0,l,0,5,copper);line(c,1,-1,l,-1,1.6,bone);
   chip(c,0,0,1.3,6,color);
   c.translate(l,0);c.rotate((comet?.07:.92)+.2*sin(m.n*.21+j*2-.85)-wind*.48+cast*.77);
   line(c,0,0,12,0,5.4,black);line(c,0,0,12,0,2.3,mouth);
   arc(c,0,0,3.5,3.5,0,TAU,black,2.8);
   arc(c,0,0,3.5,3.5,0,TAU,color,1.4);
   c.translate(12,0);
   if(comet){
    for(let k=-1;k<2;k++)chip(c,k===0?7:2,k*6,k*.56,10-abs(k)*4,k===0?bone:color)
   }else{
    c.beginPath();c.moveTo(-3,-4);c.quadraticCurveTo(21,-9,7,18);
    c.quadraticCurveTo(8,1,-3,3);c.closePath();c.fillStyle=mouth;c.fill();
    c.lineWidth=1.9;c.strokeStyle=black;c.stroke();
    chip(c,0,0,.61,5,color);
   }
   c.restore()
  }
 }
 function fx(e,m,big,id,h){
  if(!m||e.hide||e.dead||m.state==='frozen'||!h||e.ar)return;
  const wind=m.state==='wind',release=(m.n-m.attack)/24;
  const hinged=id==='hook'||id==='meteor';
  if(!wind&&release>.44&&id!=='rap'&&!hinged)return;
  const [x,y]=pr(e.x,e.y,e.z||0);
  if(x<-160||x>VW+160||y<-110||y>VH+210)return;
  const color=tints[id]||G.Q4B?.SONGS[e.song]?.col||mouth;
  const a=Number.isFinite(m.angle)?m.angle:atan2(player.y-e.y,player.x-e.x);
  const heading=atan2((IX*sin(a)-IY*cos(a))*ID,IX*cos(a)+IY*sin(a));
  const k=h/100;
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  try{
   if(id==='rap')theatre(ctx,m);
   else if(hinged)outriggers(ctx,m,id,color);
   if(wind){
    const intensity=m.progress;
    if(!big&&intensity<.35)return;
    ctx.globalAlpha*=.35+.59*intensity;
    const r=big?59:46;
    // Two short strokes converge towards the pressure valve as it loads.
    ctx.translate(0,-48);ctx.rotate(heading);
    for(const side of [-1,1]){
     const v=side*(28-15*intensity);
     const u=r+22*(1-intensity);
     line(ctx,u-6,v,u+8,v*1.31,4,black);
     line(ctx,u-6,v,u+7,v*1.31,2,color);
     chip(ctx,u-7,v,.35*side,3.6,bone)
    }
    return
   }
   if(!(release>=0&&release<.44))return;
   const t=release/.44,z=1-(1-t)**3;
   ctx.globalAlpha*=unit((1-t)*1.64);
   if(m.kind==='stomp'){
    const r=33+z*58;
    arc(ctx,0,-3,r,r*.33,.25,2.67,black,5);
    arc(ctx,0,-3,r,r*.33,.23,2.66,color,2.7);
    for(let j=0;j<(big?12:5);j++){
     const s=j%2?1:-1,v=j*.174;
     const x=s*(32+z*(39+j%4*9)),y=9+11*sin(v*3)-sin(t*PI)*(19+j%3*12);
     chip(ctx,x,y,s*(j+z*2),j%3===0?5:3.4,j%2?bone:color)
    }
   }else{
    ctx.translate(0,-42);
    ctx.rotate(heading);
    if(m.kind==='beam'||m.kind==='ram'||m.kind==='pounce'){
     for(let i=0;i<(big?9:4);i++){
      const side=i%2?1:-1,px=35+z*(52+(i%3)*13);
      const py=side*(m.kind==='beam'?13:32)*sin(1.46*i+.39);
      line(ctx,px-24,py*.88,px,py,3.3,black);
      line(ctx,px-23,py*.88,px,py,1.5,i%3?color:bone);
      chip(ctx,px,py,t*.28*side,i%3?3:6,i%2?bone:color)
     }
    }else rake(ctx,t,color,id==='moc'||id==='reaper'||id==='ret');
   }
  }finally{ctx.restore()}
 }
 function wrap(draw,big){
  return function(e,t){
   if(!e||!player||e.dead||e.ar||e.hide||mode!=='play'||quiet())return draw.apply(this,arguments);
   const prev=subject;subject=e;
   let out;
   try{out=draw.apply(this,arguments)}finally{subject=prev}
   const id=e.boss997||(big&&G.Q4B?.SONGS[e.song]?.ai)||e.qKind||e.type;
   const h=(big?e.intro99?.h||e.ferry?.r?.h||G.QBoss997?.defs[id]?.h||min(166,G.Q4B?.SONGS[e.song]?.hgt||130):G.Q59Size?.height(e)||56);
   fx(e,sample(e),big||e.dem!=null,id,h);
   return out
  }
 }
 const gate=(e,m,h)=>{
  if(quiet())return;
  const p=sample(e);if(!p)return;
  if(m.pose==='attack'&&p.gatePose!=='attack'&&p.attack!==p.n){p.attack=p.n;stats.strikes++}
  if(m.pose==='wind'){p.state='wind';p.progress=unit(m.progress)}
  p.gatePose=m.pose;p.angle=m.strike?.a??(m.dir===1?0:PI);p.kind=m.lunge?'ram':'sweep';
  fx(e,p,true,'moc',h)
 };
 G.Q23Beasts=Object.freeze({exposure,motion,gate,visitor:e=>fx(e,sample(e),true,'meteor',96),get stats(){return {...stats}}});
 // 13.5: cắt khớp ngay lúc quái ra đời, để tới khi nó hiện hình là đã sẵn.
 if(typeof q4Enemy==='function'){const birth=q4Enemy;q4Enemy=function(){const e=birth.apply(this,arguments);if(e)G.Q14Beasts?.warm(e.hem62||e.sg||G.Q67Art?.idFor(e));return e}}
 drawBoss25=wrap(drawBoss25,true);
 mob25=wrap(mob25,false);
})();
