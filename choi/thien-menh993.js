// S+ · Thiên Mệnh Anh Hùng. A six-arm, two-pass rig on Duy's 24 Hz clock.
// Its origin is the grounded foot. World time and damage belong to the game.
(()=>{
 'use strict';
 const G=globalThis,D=document,id='thien-menh-anh-hung';
 const {sin,cos,PI,atan2,hypot,min,max}=Math,TAU=2*PI;
 const sat=n=>min(1,max(0,n)),ease=n=>{n=sat(n);return n*n*(3-2*n)};
 const mix=(a,b,k)=>a+(b-a)*k;
 const ink='#100f1c',gold='#ffcc62',pearl='#fffce1';
 // Trim, shadow, main plate, reflected highlight.
 const dyes=[
  ['#441025','#9e1c38','#ff4245','#ffab6c'],
  ['#481c22','#b54214','#ff8016','#ffd672'],
  ['#4a2313','#ba7316','#ffd331','#fff9a1'],
  ['#063b3a','#087153','#08e89a','#c8ff9c'],
  ['#112c62','#1b5cb0','#15cfff','#b3fbff'],
  ['#34195a','#712db2','#b46aff','#ffbeff']
 ];
 const lamps=[[.947,.2741],[.9528,.2811],[.9415,.339],[.9495,.2901]];
 const eyes=[[.6534,.2757],[.7169,.2811],[.7224,.3296],[.7121,.2816]];
 const spots=new Map();
 function glow(c,x,y,rx,ry,color,power){
  if(power<.01)return;
  let im=spots.get(color);
  if(!im){
   im=D.createElement('canvas');im.width=im.height=96;
   const pen=im.getContext('2d'),r=pen.createRadialGradient(48,48,0,48,48,48);
   for(const [k,a] of [[0,'ff'],[.13,'c9'],[.34,'57'],[.7,'19'],[1,'00']])r.addColorStop(k,color+a);
   pen.fillStyle=r;pen.fillRect(0,0,96,96);spots.set(color,im);
  }
  const a=c.globalAlpha;c.globalAlpha*=sat(power);c.drawImage(im,x-rx,y-ry,rx*2,ry*2);c.globalAlpha=a;
 }
 function poly(c,fill,p,stroke=null,l=1){
  c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
  c.closePath();c.fillStyle=fill;c.fill();
  if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}
 }
 function disc(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();
 }
 function star(c,x,y,r,col){
  c.save();c.translate(x,y);
  poly(c,col,[-r,0,-r*.14,-r*.13,0,-r*1.18,r*.14,-r*.13,r,0,r*.14,r*.13,0,r*1.18,-r*.14,r*.13]);c.restore();
 }
 function lamp(c,k,w,h,a,t,low){
  const [u,v]=lamps[k]||lamps[0],[ex,ey]=eyes[k]||eyes[0];
  const x=(u-a)*w,y=(v-1)*h,s=h*(low?.12:.124+.018*sin(t*4));
  glow(c,x,y,s*1.88,s*1.88,'#ff981c',.64);
  glow(c,x,y,s,s,gold,.89);
  glow(c,x,y,s*1.28,s*.075,'#ffed84',.95);
  disc(c,x,y,s*.18,pearl);star(c,x,y,s*.65,pearl);
  glow(c,(ex-a)*w,(ey-1)*h,h*.049,h*.045,'#ff1623',.56);
  disc(c,(ex-a)*w,(ey-1)*h,h*.009,'#fff2a8');
 }
 // Hinges, plated gauntlets and fingers have separate pivots. Draw their
 // pixel-detail once at 3x instead of building hundreds of paths per frame.
 const parts=new Map();
 function stamp(index,kind){
  const key=index*4+kind;
  if(parts.has(key))return parts.get(key);
  const im=D.createElement('canvas');im.width=180;im.height=120;
  const c=im.getContext('2d');c.scale(3,3);c.translate(13,20);
  const [deep,lo,mid,hi]=dyes[index],shape=(p,color=mid,line=ink,w=1.2)=>poly(c,color,p,line,w);
  c.lineJoin='round';
  if(kind===0){
   shape([-2,-5,9,-8,19,-5,31,-4,32,3,17,6,3,6,-4,2],deep);
   shape([0,-6,9,-8,24,-5,20,0,7,2,0,5],mid);
   shape([4,-6,10,-7,22,-5,8,-4],hi,null);
   for(let i=0;i<3;i++){
    const x=18+4*i;
    shape([x,-4,x+4,-4,x+2,4,x-2,5],i===0?lo:deep,ink,.8);
    shape([x,-4,x+1,-4,x,0,x-1,1],hi,null);
   }
   disc(c,0,0,6,ink);disc(c,0,0,4.6,lo);disc(c,0,0,2.7,gold);
  }else if(kind===1){
   shape([-3,-4,1,-10,10,-8,17,-12,17,-9,29,-5,31,5,19,7,9,10,-3,5],lo);
   shape([-2,-5,1,-10,10,-8,17,-12,15,-7,29,-5,20,1,6,3,-4,0],mid);
   shape([0,-7,2,-9,10,-7,15,-10,12,-5,24,-4,11,-3,5,-5,0,-3],hi,null);
   shape([6,5,23,1,28,3,12,6,6,9],deep,null);
   shape([20,-7,24,-6,23,2,24,6,20,7,18,1],gold,ink,.7);
   shape([21,-6,23,-6,21,-1,20,-1],pearl,null);
   shape([26,-6,30,-5,30,5,26,6,24,2],deep,ink,.8);
   disc(c,0,0,6,ink);disc(c,0,0,4.8,deep);disc(c,0,0,3,mid);disc(c,-.5,-.7,1.6,pearl);
   shape([7,-1,12,-4,16,-1,12,2],hi,ink,.8);disc(c,12,-1,1.1,pearl);
  }else{
   const open=kind===3;
   shape([-2,-4,4,-7,10,-7,13,-3,12,5,5,7,-1,4],lo);
   shape([-1,-4,6,-7,11,-5,8,1,1,3],mid,ink,.8);
   for(let j=0;j<4;j++){
    c.save();c.translate(8+(j===1||j===2?1:0),-5.5+3.45*j);c.rotate(open?(j-1.65)*.27:0);
    const l=open?[7,9,8,6][j]:[5,6,6,4][j];
    shape([0,-1.7,l-1,-2,l+1,0,l,1.8,0,1.7,-1,.5],mid,ink,.9);
    shape([.4,-1.3,l-1,-1.4,l-.5,-.4,1,.25],hi,null);
    if(open)shape([l,-1.5,l+4,.2,l+4,4.5,l+1,2,l-1,1],hi,ink,.8);
    c.restore();
   }
   shape(open?[0,1,4,3,8,9,13,11,9,13,3,10,-1,6]:[0,1,4,1,10,4,8,8,2,6,-1,4],mid);
   shape([1,-3,4,-5,7,-3,4,-1],pearl,null);
  }
  parts.set(key,im);return im;
 }
 function joint(c,n,k,x,y,angle,sx,sy){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);
  c.drawImage(stamp(n,k),-13,-20,60,40);c.restore();
 }
 function arm(c,n,t,p,action){
  const hand=n<3?-1:1,r=n%3,phase=t*4.1+n*2;
  // Each path has a fold, a salute, a strike and a returning guard.
  const grow=ease((p-.035*r)*6),fade=ease((1-p)*7),size=grow*fade;
  if(size<.015)return;
  const swing=action==='claw',rise=action==='evolve',release=rise?.58:.42;
  const j=sat((p-release-.035*(n%3)-.018*n)/(rise?.25:.3));
  const impact=sin(j*PI)**2,reach=rise?impact*.12:impact;
  const originX=hand*(6+r),originY=-55+6*(r-1);
  const d=sin(phase)*2.2,fold=1-size;
  const aimX=hand*([45,69,55][r]+d),aimY=[-106,-64,-20][r]+cos(phase)*2.1;
  const punchY=(swing?[-105,-65,-33]:[-82,-61,-41])[r]-(n<3?5:-5);
  const x=mix(originX,mix(aimX,79+9*r,reach),size);
  const y=mix(originY+4,mix(aimY,punchY,reach),size);
  const sx=originX,sy=originY;
  const ex=mix(sx,mix(hand*[19,36,29][r],38,reach),size);
  const ey=mix(sy,mix([-85,-69,-34][r]+d,punchY-6,reach),size)-7*fold;
  const h1=atan2(ey-sy,ex-sx),h2=atan2(y-ey,x-ex);
  const hue=dyes[n];
  c.save();c.globalAlpha*=size;c.lineJoin='round';
  glow(c,x,y,23,23,hue[2],.58);
  if(reach>.12){
   const yy=aimY-punchY;
   poly(c,hue[2]+'71',[x,y-6,aimX-11,aimY,x-9,y+6]);
   poly(c,hue[3],[x,y-4,x-63*reach,y+yy*.6,x-11,y+3]);
  }
  const depth=hand*size*(1+reach*.14);
  joint(c,n,0,sx,sy,h1,hypot(ex-sx,ey-sy)/30,depth);
  joint(c,n,1,ex,ey,h2,hypot(x-ex,y-ey)/29,depth);
  const rotation=h2+hand*([-.58,.08,.42][r]+d*.027)*(1-reach);
  joint(c,n,r!==1&&impact<.35?3:2,x,y,rotation,Math.abs(depth)*1.07,depth*1.05);
  star(c,ex,ey,2.5+impact*2,pearl);
  if(impact>.54)star(c,x+cos(rotation)*13,y+sin(rotation)*13,7*impact,hue[3]);
  c.restore();
 }
 function aureole(c,t,reach,power,compact){
  c.save();c.translate(0,-59);
  c.globalAlpha*=power;
  c.rotate(t*.19);c.strokeStyle=gold;c.lineWidth=.7;
  c.beginPath();c.arc(0,0,reach,0,TAU);c.stroke();
  for(let j=0;j<12;j++){
   c.rotate(PI/6);
   const a=reach+.9,b=reach+3.5+(j%3===0?4:0);
   poly(c,j%3?gold:pearl,[a,0,b,1,b+4,0,b,-1]);
   if(compact)continue;
   c.strokeStyle=j%2?'#fff7ac':'#ea9419';c.lineWidth=j%2?.7:1.3;
   c.beginPath();c.arc(0,0,reach-3,.05,.47);c.stroke();
  }
  c.restore();
 }
 function swipe(c,k,wide){
  if(k<=0||k>=1)return;
  c.save();c.translate(1,-48);c.rotate(wide?-1.64+k*1.9:-.86);
  const a=sin(PI*k)**.65;
  c.globalAlpha*=a;
  for(let j=0;j<3;j++){
   const pts=[];
   for(const side of [1,-1])for(let z=0;z<=23;z++){
    const t=side>0?z/23:1-z/23;
    const ra=(wide?82:51)+9*k+8*t+side*[7.5,4.8,1.7][j]*sin(PI*t)*a+j;
    const ang=(t-.5)*(wide?2.77:1.72);
    pts.push(ra*cos(ang),ra*sin(ang));
   }
   poly(c,['#fc3d1a','#ffb638','#ffffd6'][j],pts);
  }
  c.restore();
 }
 function draw(c,part,o){
  const {evo,action,compact,still}=o,t=still?.33:o.time,p=still?.36:sat(o.p);
  const back=part==='back',spell=['rush','claw','sample','evolve'].includes(action);
  if(back){
   if(evo||spell)glow(c,0,-49,46,59,'#ffbf38',spell?.38:.19);
   if(spell){
    const bloom=ease(p*5)*ease((1-p)*5);
    aureole(c,t,34+18*bloom,.79*bloom,compact);
    for(let n=5;n>=0;n--)arm(c,n,t,p,action);
   }else if(evo&&o.reel)aureole(c,t,43,.55,false);
   return;
  }
  if(action==='hit'&&!still)swipe(c,p,false);
  if(spell){
   if(action==='claw'&&!still)swipe(c,(p-.4)*2.3,true);
   if(action==='evolve')glow(c,0,-63,69,88,'#fff7b0',.76*(1-ease(p*5)));
   if(!still){
    const count=compact?9:19;
    for(let j=0;j<count;j++){
     const l=(p*1.33+j*.72)%1,theta=j*2.4+.45*p;
     const radius=23+l*52,color=dyes[j%6][3];
     star(c,cos(theta)*radius,-52+sin(theta)*radius,(1-l)*3.6*sin(p*PI),color);
    }
   }
  }
 }
 // Full skill preview is self-contained: it reads neither combat input nor saves.
 function reel(canvas,t,still,paint){
  const g=canvas.getContext('2d'),u=still?2.25:t%7.55;
  const evo=u>=1.24;
  let action='idle',p=0;
  if(u>=1.08&&u<3.65){action='evolve';p=(u-1.08)/2.57}
  else if(u>=3.65&&u<5.23){action='rush';p=(u-3.65)/1.58}
  else if(u>=5.23&&u<7.03){action='claw';p=(u-5.23)/1.8}
  const swing=action==='rush'||action==='claw',wind=swing&&p>.2&&p<.79;
  const dash=action==='rush'?44*sin(PI*ease((p-.2)*1.34))**2:0;
  const x=250+dash,y=231,h=evo?164:162;
  g.save();g.clearRect(0,0,canvas.width,canvas.height);g.scale(canvas.width/520,canvas.height/268);
  g.globalAlpha=min(1,.2+u*6,(7.55-u)*3);
  glow(g,x,y,124,10,'#ffd383',.64);
  g.save();g.translate(x,y);g.scale(1,.12);disc(g,0,0,62,'#041719ac');g.restore();
  if(evo)glow(g,x,y-118,145,132,'#ffa828',.24);
  const pose={evo,move:wind?'attack':'idle',time:t,cycle:t*1.88%1,action,p,still,reel:true,preview:false,compact:false};
  paint(g,0,id,pose,x,y,h,action==='claw'?2:0);
  g.restore();
 }
 // One source of truth for the unlock, including the live training ledger.
 let sheet;
 function trial(){
  const choice=G.Q82.outfit(id);
  if(!choice||sheet?.open)return;
  if(!sheet){
   sheet=D.createElement('dialog');sheet.id='lamps993';
   sheet.setAttribute('aria-labelledby','title993');
   sheet.innerHTML='<figure><img alt="Quái! Lê Duy trong bộ giáp Thiên Mệnh Anh Hùng" src="assets/skins/thien-menh-anh-hung-card.webp">'+
    '<figcaption>“Tui tính trước sáu nước rồi. Cả hẻm cứ theo ánh đèn của tui.”</figcaption></figure>'+
    '<section><small>S+ &nbsp; / &nbsp; QUÁI! LÊ DUY</small><h2 id="title993">Thiên Mệnh Anh Hùng</h2>'+
    '<p>Cho Duy dẫn đội thắng kèo S ở chế độ Thử thách Huyền Thoại. Mỗi kèo phải hóa quái và hoàn thành một mục bên dưới theo thứ tự.</p>'+
    '<h3>Sáu ngọn đèn <span></span></h3><ol></ol>'+
    '<p class="note993">Nối đòn cách nhau dưới 2,8 giây. Trúng đòn sẽ đứt chuỗi, tự hao HP thì vẫn tính. Né chuẩn rồi đánh trúng trong 2 giây để phản đòn. Thua vẫn giữ đèn.</p>'+
    '<button type="button" id="closeLamps993">Về tủ đồ</button></section>';
   D.body.append(sheet);
   sheet.querySelector('button').onclick=()=>sheet.close();
   // Keep focus inside the native dialog, including when the wardrobe is
   // underneath it. Escape is handled by the browser cancel event.
   sheet.addEventListener('keydown',e=>e.stopPropagation());
  }
  sheet.querySelector('h3 span').textContent=choice.have+' / 6';
  sheet.querySelector('ol').innerHTML=G.Q82.lamps993.map((s,k)=>
   '<li class="'+(k<choice.have?'lit':k===choice.have?'now':'')+'" style="--hue:'+dyes[k][2]+'">'+
   '<b>'+(k<choice.have?'✓':k+1)+'</b><span>'+s+'</span></li>').join('');
  sheet.showModal();sheet.querySelector('button').focus({preventScroll:true});
 }
 // Text in the existing objective panel. No input target, timer or second
 // game loop. The visible note disappears together with the contract HUD.
 let badge;
 const quest=typeof u4RenderQuest==='function'&&u4RenderQuest;
 function count(){
  const flight=G.Q82?.flightRun995;
  const a=G.Q82?.lampRun993,curse=G.Q994Abyss?.status();
  if(!a&&!curse&&!flight){if(badge)badge.hidden=true;return}
  if(!badge){
   const hub=D.getElementById('u4quest');if(!hub)return;
   badge=D.createElement('div');badge.id='lampRun993';hub.append(badge);
  }
  if(flight){
   const label='Én '+(flight.index+1)+'/4 · '+flight.label;
   badge.hidden=false;
   badge.className=flight.met?'met':flight.index===3&&flight.hit?'lost':'jet995';
   if(badge.textContent!==label)badge.textContent=label;
   return;
  }
  if(!a){
   badge.hidden=false;badge.className='dark994';
   if(badge.textContent!==curse)badge.textContent=curse;
   return;
  }
  const {index,chain,best,counters,casts,hit,evolved,met}=a;
  const n=[12,0,0,20,0,15][index],combo=(best>=n?n:chain)+'/'+n;
  const info=['Nối '+combo,'Phản đòn '+min(2,counters)+'/2','U hoặc I · '+min(3,casts)+'/3','Nối '+combo,'Giữ sạch đòn','Nối '+combo+' · Phản '+min(2,counters)+'/2'][index];
  const lost=index>=4&&hit;
  const label='Đèn '+(index+1)+'/6 · '+(lost?'Đã trúng đòn':met?'Thắng để thắp đèn':info+(evolved?'':' · Cần Q'))+(curse?'\n'+curse:'');
  badge.hidden=false;
  if(badge.textContent!==label){
   badge.textContent=label;badge.className=lost?'lost':met?'met':'';
  }
 }
 if(quest&&D.defaultView)u4RenderQuest=function(){
  const r=quest.apply(this,arguments);count();return r;
 };
 // Show the earned lamp on the result itself. A duplicate settlement or
 // a failed attempt never produces a success message.
 const settle=ldComplete;
 ldComplete=function(){
  const before=G.Q82.outfit(id).have,other=G.Q994Abyss;
  const old=other&&G.Q82.outfit(other.id)?.have;
  const jet=G.Q995Jet,sorties=jet&&G.Q82.outfit(jet.id)?.have;
  const result=settle.apply(this,arguments);
  if(mode==='end'&&D.defaultView){
   other?.result(old);
   jet?.result(sorties);
  }
  const item=G.Q82.outfit(id);
  if(mode==='end'&&D.defaultView&&item.have>before){
   const report=D.querySelector('#dialog .report80');
   if(report&&!report.querySelector('#lit993')){
    const note=D.createElement(item.owned?'button':'div');note.id='lit993';
    if(item.owned){
     note.type='button';note.textContent='S+ · Đã mở Thiên Mệnh Anh Hùng ›';
     note.onclick=()=>G.Q444Skins.open(id);
    }else note.textContent='S+ · Đã thắp '+item.have+'/6 đèn · '+G.Q82.lamps993[before];
    report.append(note);
   }
  }
  return result;
 };
 // A link to the wardrobe waits for the usual profile and check-in dialogs.
 // Never switch account, consume a turn, grant the item or auto-equip.
 const deepLink=D.defaultView?location.hash.slice(1):'';
 if(deepLink===id||deepLink==='khong-ngay-tro-ve'||deepLink==='en-sieu-thanh'){
  const preview=()=>{
   const modal=D.querySelector('dialog[open]');
   if(modal){modal.addEventListener('close',preview,{once:true});return}
   if(mode==='menu')G.Q444Skins?.open(deepLink);
  };
  D.addEventListener('DOMContentLoaded',()=>queueMicrotask(preview),{once:true});
 }
 G.Q993Sun=Object.freeze({draw,lamp,reel,trial});
})();
