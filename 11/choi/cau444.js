// One shore, not a second map. QStreet99 owns the camera, deck, hero, outfit and animation.
// World X is the native street coordinate. Z below is distance out into the river.
(()=>{
 'use strict';
 const G=globalThis,clamp=(n,l,h)=>Math.max(l,Math.min(h,n)),{hypot,sin,cos,PI}=Math;
 let active=null;
 for(const type of ['keydown','keyup'])G.addEventListener(type,e=>{
  if(!active||e.ctrlKey||e.metaKey||e.altKey||!active(e))return;
  e.preventDefault();e.stopImmediatePropagation();
 },true);
 function mount(d,o){
  const night=o.night,art=G.QStreet99;
  d.innerHTML='<canvas class="bank444"></canvas><canvas tabindex="0" aria-label="Câu cá trên bến" class="river444"></canvas>'+
   '<nav class="north444"><button data-ben="back">‹ '+(o.backLabel||'Bến')+'</button><strong></strong><button data-ben="wait"></button><button data-ben="bag">Giỏ '+o.count+'/12</button></nav>'+
   '<output aria-live="polite"></output><nav class="south444"><button data-ben="bait"></button><button data-ben="reset">Thu dây</button><button data-ben="reel">Ném</button></nav>';
  const top=d.querySelector('.bank444'),cv=d.querySelector('.river444');let c=cv.getContext('2d');
  const el=k=>d.querySelector('[data-ben="'+k+'"]'),note=d.querySelector('output'),name=d.querySelector('strong');
  const marker=document.createElement('button'),shop=document.createElement('div');
  marker.dataset.ben='gear';marker.textContent='Ngư cụ';marker.hidden=true;
  shop.className='gear444';shop.hidden=true;d.append(marker,shop);
  let gear=o.gear,preview=gear.skin,selection=1;
  const hero={id:o.lead??G.Q75.main??0,x:o.shore,z:0,dir:1,running:false};
  const scene={area:1,zone:1,day:!night,view:'walk',clock:0,cut:true,hero,spots:[],npcs:[],reduce:matchMedia('(prefers-reduced-motion: reduce)').matches};
  const keys=new Set(),touch=new Map(),stumps=[-758,-383,-116,223,414,756].map((x,i)=>({x,z:[94,149,114,162,107,146][i]}));
  const schools=[
   [-522,128,0],[-653,183,0],[-445,224,2],[-700,110,2],
   [38,159,1],[123,224,1],[-58,109,0],
   [496,178,2],[664,121,1],...(night&&o.level>=2?[[598,222,3],[718,178,3]]:[])
  ].map(([x,z,k],i)=>({x,z,k,ox:x,oz:z,phase:i*2.5,dir:1,rest:0}));
  let running=true,frame=0,ready=false,prior=0,t=0,w=0,h=0,scale=1,cam=hero.x,edge=0,vz=1,zone=0;
  let lure=null,target=null,phase='walk',bait=o.hook,aimX=45,aimZ=130,steer=0,tension=0,snag=null;
  let pointer=null,caption='',until=0,biteTime=0,castTime=0,life=o.count;
  const down=k=>keys.has(k)||Array.from(touch.values()).includes(k);
  // Walking follows the pier. Keep the water free for casting and steering the line.
  let stride=0;
  const stick=G.QStick1502.mount(d,{
   enabled:()=>running&&ready&&d.open&&shop.hidden,
   bottom:'12px',left:'12px',
   zone:(e,r)=>e.clientX-r.left<Math.min(r.width*.37,218)&&r.bottom-e.clientY<Math.min(r.height*.28,185),
   onMove:x=>{stride=Math.abs(x)<.08?0:x}
  });
  const sx=x=>w/2+(x-cam)*scale,sy=z=>edge+z*vz;
  const say=(s,seconds=2.6)=>{caption=s;until=t+seconds};
  const sound=id=>{if(!mute&&!document.hidden){const event={step:'world.step',splash:'fish.splash',chime:'fish.bite',bell:'fish.catch'}[id];if(event&&G.Q444SFX){G.Q444SFX.emit(event);return}G.QBell99?.fx(id)}};
  const audio=()=>{if(!mute){G.QBell99?.pause(false);G.QBell99?.mute(false);G.QBell99?.start()}};
  audio();
  let stepAt=0;
  function reset(text=''){
   lure=target=snag=null;phase='walk';tension=0;steer=0;
   if(text)say(text);else until=0;
  }
  function aim(e){
   const r=cv.getBoundingClientRect();
   const x=cam+(e.clientX-r.left-w/2)/scale-hero.x,z=(e.clientY-r.top-edge)/vz;
   aimX=clamp(x,-300,300);aimZ=clamp(z,30,270);
   const range=hypot(aimX,aimZ),max=295+o.level*18;
   if(range>max){aimX*=max/range;aimZ*=max/range}
   hero.dir=aimX<0?-1:1;
  }
  function shut(){
   shop.hidden=true;preview=gear.skin;release();cv.focus();
  }
  function shelf(i,feedback=''){
   selection=i;shop.hidden=false;release();marker.hidden=true;
   const [label,price,qty,detail]=o.wares[i],rod=i>=3,owned=i===3||i===4&&gear.owns;
   preview=rod?i-3:gear.skin;
   const cost=owned?0:price,coins=o.balance(),rev=gear.rev;
   const off=coins<cost||(!i&&!!gear.stock[0])||(!rod&&gear.stock[i]+qty>99)||rod&&i-3===gear.skin;
   const action=coins<cost?'Thiếu '+(cost-coins)+' Xu':rod&&i-3===gear.skin?'Đang dùng':owned?'Trang bị':!i?(off?'Dùng hết rồi ghé':'Lấy 6 phần'):off?'Đầy túi':(rod?'Mua và dùng':'Mua ×'+qty)+' · '+cost+' Xu';
   shop.innerHTML='<div class="case444"><img alt="" src="assets/saigon444/npc/chu-bay.webp"><b>Chú Bảy · '+coins+' Xu</b><small>Hết cơm cứ ghé. Chú chừa cho.</small><div class="goods444"></div><div class="sample444">'+label+' · '+(rod?(owned?'Đã có':'Thử màu trên cần'):'Còn '+gear.stock[i])+'</div><small>'+detail+'</small><small role="status">'+feedback+'</small><button data-ben="buy">'+action+'</button> <button data-ben="done">Ra câu</button></div>';
   o.wares.forEach(([name],k)=>{
    const b=document.createElement('button');b.textContent=name;b.dataset.ben='item'+k;
    b.setAttribute('aria-pressed',String(i===k));b.onclick=()=>shelf(k);
    shop.querySelector('.goods444').append(b);
   });
   const buy=el('buy');buy.disabled=off;
   buy.onclick=()=>{
    if(buy.disabled||!shop.contains(buy)||!d.open||shop.hidden)return;
    buy.disabled=true;
    const next=o.transact(rev,i,false);
    if(!next){shelf(i,'Túi đã đổi. Mở lại hồ sơ.');return}
    gear=next;if(G.Q444SFX)G.Q444SFX.emit('lab.sell');else sound('chime');shelf(i,rod?'Đã trang bị.':'Đã nhận '+qty+' phần.');
    const guard=el('buy'),disabled=guard.disabled;guard.disabled=true;
    setTimeout(()=>{if(shop.contains(guard))guard.disabled=disabled},550);
   };
   el('done').onclick=shut;el('done').focus({preventScroll:true});
  }
  marker.onclick=()=>{if(phase==='walk'&&!marker.hidden)shelf(selection)};
  function cast(){
   if(!ready||phase!=='walk'||!shop.hidden)return;
   if(life>=12){say('Giỏ đầy · Mở giỏ để bán hoặc nấu.');return}
   if(!gear.stock[bait]){say('Hết mồi · Đổi mồi hoặc ghé Ngư cụ bên trái.');return}
   const next=o.transact(gear.rev,bait,true);
   if(!next){say('Chưa lưu được. Mở lại hồ sơ.');return}
   gear=next;
   G.Q444SFX?.emit('fish.cast');phase='flight';castTime=t;until=0;
   lure={x:hero.x+aimX,z:aimZ,from:hero.x};hero.dir=aimX<0?-1:1;
  }
  function cycle(){
   if(phase!=='walk'){say('Thu dây rồi đổi mồi.');return}
   bait=(bait+1)%(gear.stock[2]||bait===2?3:2);o.move(hero.x,bait);say(o.wares[bait][3]);
  }
  function release(){keys.clear();touch.clear();pointer=null;steer=0;stride=0;stick.reset()}
  G.addEventListener('blur',release);
  active=e=>{
   if(!running||!d.open)return false;
   if(!shop.hidden){
    if(e.key==='Escape'){if(e.type==='keydown')shut();return true}
    return false;
   }
   const k=e.key.toLowerCase(),code=({a:'left',d:'right',' ':'reel'})[k]||k;
   if(!['left','right','reel','arrowup','arrowdown','arrowleft','arrowright','b','r','escape'].includes(code))return false;
   if(e.type==='keyup'){keys.delete(code);return true}
   if(e.repeat)return true;
   keys.add(code);
   if(code==='escape')o.back();
   if(code==='b')cycle();
   if(code==='r')reset('Đã thu dây.');
   if(code==='reel')cast();
   return true;
  };
  el('back').onclick=o.back;el('bag').onclick=o.bag;el('wait').onclick=o.shift;
  el('wait').textContent=night?'Qua sáng':'Chờ tối';el('bait').onclick=cycle;
  el('reset').onclick=()=>reset('Đã thu dây.');
  const reel=el('reel');
  reel.onpointerdown=e=>{
   e.preventDefault();reel.setPointerCapture(e.pointerId);touch.set(e.pointerId,'reel');cast();
  };
  reel.onlostpointercapture=reel.onpointerup=reel.onpointercancel=e=>touch.delete(e.pointerId);
  cv.onpointerdown=e=>{
   if(e.defaultPrevented||pointer!==null||!ready||!shop.hidden)return;
   if(phase==='walk'&&e.clientY<cv.getBoundingClientRect().top+edge)return;
   e.preventDefault();cv.setPointerCapture(e.pointerId);pointer=e.pointerId;
   if(phase==='walk'){aim(e);touch.set(pointer,'aim')}
   else{touch.set(pointer,'reel');steer=clamp((e.clientX-sx(lure.x))/110,-1,1)}
  };
  cv.onpointermove=e=>{
   if(pointer===null&&e.pointerType==='mouse'&&phase==='walk'&&e.clientY>=edge)aim(e);
   if(e.pointerId!==pointer)return;
   if(touch.get(pointer)==='aim')aim(e);
   else if(lure)steer=clamp((e.clientX-sx(lure.x))/110,-1,1);
  };
  cv.onpointerup=e=>{if(pointer!==e.pointerId)return;if(touch.get(pointer)==='aim'){aim(e);cast()}touch.delete(pointer);pointer=null;steer=0};
  cv.onlostpointercapture=cv.onpointercancel=e=>{touch.delete(e.pointerId);if(pointer===e.pointerId){pointer=null;steer=0}};
  // Only the two ordinary drainage species from atlas81. Never sample the boss roster.
  const guest=G.Q81Atlas?.byId[night?'hut81':'rac81'];
  const visitor=guest?.rank==='F'&&!guest.boss?guest:null;
  let gx=-713,gz=230,wake=false,alerted=false,following=false;
  function swim(dt){
   if(!visitor)return;
   const near=phase==='drift'&&hypot(lure.x-gx,lure.z-gz)<83;
   const follow=near&&bait===Number(night);following=follow;
   const x=follow?lure.x:-713+(night?42*sin(t*1.24):26*sin(t*.7));
   const z=follow?lure.z:230+(night?21*cos(t*2.48):5*sin(t*1.4));
   const dist=hypot(x-gx,z-gz),speed=night?90+40*cos(t*6):51;
   const v=Math.min(1,dt*speed/(dist||1));
   gx+=(x-gx)*v;gz+=(z-gz)*v;
   if(!near)alerted=false;
   if(near&&!follow&&!alerted){
    say(visitor.name+' · Thử '+(night?'tép bạc.':'cơm nguội.'));alerted=true;
   }
   if(follow&&dist<18&&!wake){
    wake=true;sound('splash');say(visitor.name+(night?' phát sáng. Cá đang tới!':' bới bùn. Cá đang tới!'),1.8);
   }
   if(!follow)wake=false;
  }
  function paintVisitor(){
   const image=visitor&&G.Q81Art?.frame(visitor.id);
   if(!image)return;
   const x=sx(gx),y=sy(gz);
   if(x< -80||x>w+80)return;
   const h0=(night?49:59)*scale,w0=h0*image.width/image.height;
   const bob=scene.reduce?0:sin(t*(night?6:3));
   c.save();c.translate(x,y);c.scale(scale,scale);
   glow(0,3,43,15,'#021619db');
   if(night||wake)glow(0,-12,58,39,night?'#58eeff81':'#d6ae635d');
   for(let i=0;i<3;i++){
    const u=scene.reduce?.4:(t*.55+i/3)%1;
    c.globalAlpha=(1-u)*.85;
    ring(0,0,19+u*(wake?58:20),night?'#7ee2ef':'#e4d590');
    c.fillStyle=night?'#aefeff':'#fdc66e';
    c.fillRect(25*sin(i*4+u),-u*38,2,2);
   }
   c.restore();
   c.save();c.translate(x,y);c.beginPath();c.rect(-w0,-h0*1.2,w0*2,h0*1.2);c.clip();
   c.rotate(bob*(night?.19:.045));c.globalAlpha=wake?1:.88;
   c.drawImage(image,-w0/2,-h0*(wake?.95:.77)+bob*3*scale,w0,h0);
   c.restore();
   stroke([[x-w0*.48,y],[x,y+2],[x+w0*.43,y-1]],night?'#98ecff':'#ebd496',1.6);
   cv.dataset.visitor=visitor.id;
   cv.dataset.wake=wake?'1':'0';
  }
  function step(dt){
   t+=dt;scene.clock=t;
   const dx=(+keys.has('right')- +keys.has('left'))||stride,dir=+keys.has('arrowright')- +keys.has('arrowleft');
   hero.running=!!dx;
   if(dx&&t>stepAt){sound('step');stepAt=t+.29/Math.max(.3,Math.abs(dx))}
   if(dx){hero.dir=Math.sign(dx);hero.x=clamp(hero.x+dx*dt*208,-835,835);o.move(hero.x,bait)}
   zone=hero.x<-260?0:hero.x<280?1:2;
   if(phase==='walk'){
    aimX=clamp(aimX+dir*dt*225,-280,280);
    aimZ=clamp(aimZ+(+down('arrowdown')- +down('arrowup'))*dt*190,35,269);
    if(dir)hero.dir=dir;
   }
   if(phase==='flight'&&t-castTime>.46){phase='drift';sound('splash')}
   swim(dt);
   for(const f of schools){
    if(f===target)continue;
    if(Math.abs(f.x-cam)*scale>w/2+90&&Math.abs(f.ox-cam)*scale>w/2+150&&
       (!lure||hypot(f.x-lure.x,f.z-lure.z)>210))continue;
    const {k,ox,oz,phase:p}=f,q=t*[.98,1.4,2.1,.8][k]+p;
    const approach=phase==='drift'&&(!following||wake)&&f.rest<t&&(bait===2?k===1&&lure.z>=140:bait===+(k!==0))&&hypot(f.x-lure.x,f.z-lure.z)<(bait===2?168:[94,84,67,74][k]+(wake?105:0));
    const x=approach?lure.x:ox+sin(q)*(k===2?52:34);
    const z=approach?lure.z:oz+cos(q*(k===3?2.3:.82))*(k===3?44:17);
    const r=hypot(x-f.x,z-f.z)||.01,v=Math.min(1,dt*(approach?69:76)/r);
    if(Math.abs(x-f.x)>.1)f.dir=Math.sign(x-f.x);
    f.x+=(x-f.x)*v;f.z+=(z-f.z)*v;
    if(approach&&r<6){target=f;sound('chime');phase='hook';biteTime=t;until=0}
   }
   if(!lure||phase==='flight')return;
   const x=hero.x-lure.x,z=-lure.z,r=hypot(x,z)||1,hold=down('reel'),side=clamp(steer+dir,-1,1);
   if(r>425){reset('Quá xa. Lại gần mé bờ rồi thả.');return}
   // Distance from each piling to the segment between the line eye and the float.
   snag=stumps.find(b=>{
    const u=((b.x-lure.x)*x+(b.z-lure.z)*z)/(r*r);
    return u>0&&u<1&&hypot(b.x-lure.x-u*x,b.z-lure.z-u*z)<15;
   });
   if(!target){
    if(hold&&t-castTime>.8&&!snag){lure.x+=x/r*dt*60;lure.z+=z/r*dt*60}
    else lure.x+=sin(t*.91)*dt*3;
    if(r<24)reset('Thu mồi. Hãy thử thả đón đầu đàn cá.');
    return;
   }
   const k=target.k,age=t-biteTime;
   const dash=k===2?Math.max(0,sin(age*4)):k===3?Math.max(0,sin(age*3)):0;
   const fight=sin(age*[2.2,3.1,2.6,4.4][k]+target.phase)*[22,36,56,68][k];
   const rate=hold&&!snag?(o.winch?69:57)+o.level*3:0;
   const push=hold?.31+Math.abs(x)/260+dash*.88+(snag?1.05:0):-.91;
   tension=clamp(tension+dt*(push-.51),0,1);
   if(hold&&rate>0)G.Q444SFX?.emit('fish.reel');if(tension>.78)G.Q444SFX?.emit('fish.strain');
   if(tension>=1){G.Q444SFX?.emit('fish.snap');target.rest=t+2;reset('Tuột cá. Lần sau nhả dây, đi theo hướng cá chạy.');return}
   lure.x+=dt*(x/r*rate+fight+side*66);
   lure.z=clamp(lure.z+dt*(z/r*rate+8+dash*31),9,286);
   target.x=lure.x;target.z=lure.z;target.dir=Math.sign(fight)||1;
   if(hold&&!snag&&r<37){
    const caught=target;
    caught.rest=t+6;caught.x=caught.ox;caught.z=caught.oz;
    reset();
    // Clear the hook before the single atomic settlement, even on a rejected write.
    const result=o.land(k);
    if(result.ok){
     if(k===3&&G.Q444SFX)G.Q444SFX.emit('fish.rare');else sound('bell');
     if(o.level<2&&result.level>=2&&night)schools.push({x:598,z:222,k:3,ox:598,oz:222,phase:5,dir:1,rest:0});
     o.level=result.level;life=result.count;o.count=life;el('bag').textContent='Giỏ '+life+'/12'}
    say(result.text,4);
   }
  }
  function stroke(path,color,width=2){
   c.beginPath();c.moveTo(...path[0]);for(let i=1;i<path.length;i++)c.lineTo(...path[i]);
   c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function ring(x,y,r,color){
   c.beginPath();c.ellipse(x,y,r,r*.44,0,0,PI*2);c.strokeStyle=color;c.lineWidth=1.5;c.stroke();
  }
  // Painted paper fins, translucent belly and a dark submerged silhouette.
  const shapes=new Map();
  function ink(path,fill,line='#071919',weight=1.2){
   if(!shapes.has(path))shapes.set(path,new Path2D(path));
   const p=shapes.get(path);c.fillStyle=fill;c.fill(p);
   if(line){c.lineWidth=weight;c.strokeStyle=line;c.stroke(p)}
  }
  function glow(x,y,a,b,color){
   c.save();c.translate(x,y);c.scale(a,b);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
  }
  function paintFish(f){
   const x=sx(f.x),y=sy(f.z),k=f.k;
   if(x<-80||x>w+80)return;
   const s=clamp(scale,.68,1.2)*(k===3?1.44:k===2?1.14:1.06);
   const a=t*(target===f?11:5)+f.phase,bend=sin(a);
   const [back,side,fin,pearl]=[
    ['#244653','#7ac2c3','#dc7540','#ffe8ad'],['#15453e','#72b752','#d3db47','#e0ff96'],
    ['#61313a','#d66035','#ffad48','#ffe2aa'],['#342257','#66baba','#a169de','#befff3']
   ][k];
   const deep=f===target?0:clamp((f.z-65)/232+.09*cos(a*.25),0,.9);
   c.save();c.translate(x,y);c.scale(s*f.dir,s);c.rotate(.12*sin(a*.5));
   // The hit point stays at the actual world position. Separation of shadow and flank gives depth.
   c.save();c.translate(-3,7+deep*14);c.scale(1,.7);
   c.globalAlpha=.48-.27*deep;
   ink('M-15 0L-34 -10L-30 0L-34 9L-15 2Q6 17 24 0Q11 -17 -15 0Z','#031a20',null);
   c.restore();
   glow(0,3,36,16,'#06232894');
   c.globalAlpha=1-.13*deep;
   if(k%2)glow(3,0,48,33,side+'88');
   const body='M-17 -2 Q-3 -14 12 -9 Q20 -7 24 0 L21 1 L23 2 Q13 12 -3 7 L-17 2Z';
   c.save();c.translate(-16,0);c.rotate(.39*bend);
   ink(k===1?'M1 -3 Q-5 -12 -18 -15 L-12 -5 L-18 1 L-11 3 L-14 12 Q-3 10 1 2Z':'M2 -2 Q-9 -11 -19 -10 L-11 -1 L-17 2 L-20 10 Q-8 9 2 2Z',fin);
   stroke([[-14,-8],[-2,0],[-16,7]],back,1.5);c.restore();
   c.save();if(k===2)c.scale(1.13,.64);
   ink(k===3?'M-16 -2 L-19 -19 L-8 -12 L-6 -23 L2 -13 L9 -19 L10 -5Z':'M-14 -3 L-13 -11 L-8 -10 L-7 -14 L4 -11 L10 -6Z',fin);
   ink('M-12 4 L-17 12 L-6 9 L0 6Z',fin);
   const g=c.createLinearGradient(0,-10,0,9);
   g.addColorStop(0,back);g.addColorStop(.54,side);g.addColorStop(1,pearl);
   ink(body,g,'#03181b',1.7);
   c.save();c.clip(shapes.get(body));
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const u=-11+i*5+j%2*2,v=-6+j*4;
    stroke([[u,v-2],[u-1.5,v],[u+1,v+1]],(j?back:pearl)+'ae',1.15);
   }
   stroke([[-15,2],[1,4],[18,2]],pearl,1.2);
   c.restore();
   ink('M9 -8 Q4 0 11 7 Q8 0 9 -8',back,null);
   c.save();c.translate(7,1);c.rotate(.26*cos(a));
   ink('M0 0 Q-9 0 -12 9 Q-4 9 0 0',fin);
   stroke([[-9,7],[-2,1]],pearl,.8);c.restore();
   stroke([[-12,-4],[-3,-8],[6,-8],[14,-6]],pearl,1.15);
   stroke([[-14,0],[-7,-1],[5,-2]],side,1.35);
   c.fillStyle=pearl;for(let j=0;j<4;j++)c.fillRect(-10+j*4,-5+sin(j+a*.7),1.5,1);
   if(k===2)ink('M19 -3 L40 -2 L23 2Z',pearl);
   ink('M19 -3 A3.8 3.8 0 1 0 19 -2.99',pearl);
   c.fillStyle='#051725';c.fillRect(14,-5,3,4);
   c.fillStyle='#fffee7';c.fillRect(15,-5,1.4,1.5);
   if(k===1){
    stroke([[9,-8],[14,-17],[22,-16],[24,-12]],pearl,1.4);
    glow(24,-12,14,14,'#caff3bff');c.fillStyle='#ffffbc';c.fillRect(22,-14,4,4);
   }
   c.restore();
   c.save();c.globalAlpha=.22*deep;glow(0,0,37,22,'#3bbebbff');c.restore();
   const ca=scene.reduce?0:a*.47;
   const dx=12*sin(ca);
   stroke([[dx-13,-6],[dx-3,-4],[dx+9,-6]],'#fff6b768',1.1);
   stroke([[-30,4+bend*4],[-38,7+bend*4],[-48,6+bend*4]],'#a9f2d479',1);
   for(let i=0;i<3;i++){
    const u=(t*.45+f.phase+i/3)%1;
    c.fillStyle='#bbf3dd88';c.fillRect(-30-u*26,bend*2+sin(9*u)*5,5-4*u,1.2);
   }
   c.restore();
  }
  function glitter(x,y,r,color){
   c.save();c.translate(x,y);c.scale(r,r);
   ink('M-1 0L-.13 -.12L0 -1.3L.12 -.12L1 0L.13 .12L0 1.3L-.13 .12Z',color,null);c.restore();
  }
  const mirror=document.createElement('canvas'),pool=document.createElement('canvas');
  const reflection=mirror.getContext('2d'),surface=pool.getContext('2d');
  let lastWater=-1,lastCam=-999;
  function river(){
   const height=h-Math.floor(edge);
   if(pool.width!==w||pool.height!==height||Math.abs(cam-lastCam)>.5||t-lastWater>(scene.reduce?.25:.065)){
    if(pool.width!==w||pool.height!==height){
     pool.width=w;pool.height=height;mirror.width=Math.min(w,960);mirror.height=Math.min(h,540);
    }
    lastCam=cam;lastWater=t;
    reflection.drawImage(top,0,0,mirror.width,mirror.height);
    surface.save();surface.translate(0,-Math.floor(edge));
    const original=c;c=surface;
    try{waves()}finally{c=original;surface.restore()}
   }
   c.drawImage(pool,0,Math.floor(edge));
  }
  // Fixed world-space riverbed. The shoal follows the native street projection.
  const gravel=document.createElement('canvas');
  let bedKey='';
  function bottom(depth){
   const key=[w,h,scale.toFixed(3),night].join('/');
   if(key!==bedKey){
    bedKey=key;
    gravel.width=Math.ceil(2200*scale+w);gravel.height=Math.ceil(depth);
    const b=gravel.getContext('2d'),a=gravel.width/2;
    const tint=b.createLinearGradient(0,0,0,depth);
    const tones=night?['#07171d','#1a5356','#145365','#0b3044','#05121e']:['#14352d','#699a78','#308d79','#115c60','#062636'];
    [0,.14,.29,.58,1].forEach((u,i)=>tint.addColorStop(u,tones[i]));
    b.fillStyle=tint;b.fillRect(0,0,gravel.width,depth);
    const ref=c;c=b;c.save();c.translate(a,0);c.scale(scale,vz);
    let seed=444;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<170;i++){
     const x=rand()*3600-1800,y=rand()*320,L=20+rand()*95;
     c.globalAlpha=night?.22:.42;
     stroke([[x-L,y+7],[x-9,y-6],[x+L*.55,y+3],[x+L,y]],i%3?'#b8d99925':'#1039335c',4+rand()*9);
    }
    for(let i=0;i<33;i++){
     const x=i*105-1650+rand()*88,y=i%4===0?267+rand()*64:14+rand()*51;
     glow(x,y+10,94,40,'#09293199');
     for(let k=0;k<16;k++){
      const u=x+(rand()-.5)*97,v=y+(rand()-.5)*26;
      c.save();c.translate(u,v);c.scale(.19+rand()*.77,.18+rand()*.56);
      c.globalAlpha=(night?.32:.77)*(v>112?.48:1);
      ink('M-19 7 L-15 -5 L-6 -13 L8 -12 L20 -5 L17 6 L6 12 L-12 11Z',k%3?'#254d43':'#475c43','#173b35');
      ink('M-15 -5 L-6 -13 L8 -12 L17 -5 L1 1 L-10 0Z',k%3?'#77916a':'#adb681',null);
      stroke([[-13,-6],[-6,-11],[8,-10]],'#d7d49999',2);c.restore();
     }
     c.globalAlpha=night?.45:.72;
     const reeds=rand()<.38?0:4+i%8;
     for(let k=0;k<reeds;k++){
      c.save();c.translate(x+rand()*42-21,y+6);c.rotate(rand()*1.8-.9);
      c.scale(.4+rand()*.62,.42+rand()*.65);
      ink('M0 0 Q-10 -15 3 -35 Q1 -23 6 -17 L0 2Z',k%2?'#22604b':'#789144','#174139',1);
      stroke([[0,-2],[-1,-12],[3,-29]],'#c9cf7966',1.6);c.restore();
     }
    }
    c.restore();c=ref;
   }
   c.drawImage(gravel,w*.5-gravel.width*.5-cam*scale,edge);
  }
  // Small translucent fry mark the shallow shelf. Only schools[] are hook targets.
  function shallows(T){
   const sz=clamp(scale,.68,1.16);
   for(let i=-6;i<=6;i++){
    const d=i*19.73,phase=T*.49+d,X=i*231+103*sin(phase);
    if(sx(X)<-129||sx(X)>w+129)continue;
    const Z=52+14*sin(d)+18*cos(phase*.86);
    for(let j=0;j<(i%2?4:6);j++){
     const x=sx(X+23*j-41+7*sin(d+T+j)),y=sy(Z+12*sin(j*8+d+T*.8));
     const r=sz*(1.01+.24*cos(d+j)),k=cos(phase),tail=sin(T*8+j);
     c.save();c.translate(x,y);c.scale(r,r);c.rotate(Math.atan2(-.36*sin(phase*.86)+.16*sin(j+phase),k));
     c.globalAlpha=night?.42:.61;
     ink('M-7 1L-12 -3L-10 0L-11 3L-6 1Q1 6 9 0Q4 -6 -7 1Z','#0b3636',null);
     c.translate(-1,-4-j%3);c.globalAlpha=night?.65:.91;
     ink('M-7 0Q0 -6 9 0Q3 5 -7 0Z',j%3?'#b4dbad':'#ffb960','#10453f',.9);
     stroke([[-10,tail*3-2],[-7,0],[-11,tail*3+2]],'#623e29',1.3);
     stroke([[-4,-1],[2,-2],[5,-1]],'#fff6c1',.9);
     c.fillStyle='#092726';c.fillRect(4,-1,1.7,1.7);c.restore();
    }
   }
   for(let j=0;j<13;j++){
    const u=sx(j*179-1050+20*sin(j+T*.26)),v=sy(17+11*sin(j*34+T*.4));
    if(u<-145||u>w+145)continue;
    glow(u,v,126*sz,8+3*cos(j+T*.71),night?'#8fc8cd27':'#fff3bc25');
   }
  }
  // Broken moving highlights track the riverbed instead of the viewport.
  function caustic(T){
   c.save();
   const dot=(i,j)=>{
    const a=i*1.37+j*31.93+T*.49,b=i*31.77+j*13.34+T*.61;
    return [sx(i*66+(j%2)*30+18*sin(a)+10*sin(b)),sy(4+j*32+9*cos(b)+6*sin(a))];
   };
   c.lineJoin='round';
   const lo=Math.floor((cam-w/scale/2)/66)-2,hi=Math.ceil((cam+w/scale/2)/66)+1;
   for(let j=0;j<6;j++){
    let a=dot(lo,j),b=dot(lo,j+1);
    for(let i=lo;i<hi;i++){
     const d=dot(i+1,j),e=dot(i+1,j+1);
     const k=.49+.35*sin(i*19.31+j*4.16+T*.8)+.16*cos(i+T);
     c.globalAlpha=(night?.12:.28)*k*(1-j*.16);
     const m=[(a[0]+d[0])*.5,(a[1]+d[1])*.5+4*sin(i+j+T)];
     const n=[(a[0]+b[0])*.5+7*cos(i*11+T),(a[1]+b[1])*.5];
     c.beginPath();c.moveTo(...d);c.quadraticCurveTo(...m,...a);c.quadraticCurveTo(...n,...b);
     c.strokeStyle='#d8ffd8';c.lineWidth=1.2+.6*k;c.stroke();
     if(k>.48){
      const u=a[0],v=a[1];
      c.fillStyle='#fff6b0';c.beginPath();c.moveTo(u-9,v+1);c.lineTo(u+4,v-1);
      c.lineTo(u+16,v+(d[1]-v)*.25);c.lineTo(u+3,v+2);c.lineTo(u+(b[0]-u)*.26,v+6);c.fill();
     }
     a=d;b=e;
    }
   }
   c.restore();
  }
  function waves(){
   const depth=h-edge,T=scene.reduce?0:t;
   bottom(depth);
   caustic(T);
   shallows(T);
   c.save();c.beginPath();c.rect(0,edge,w,depth);c.clip();
   // Mirror the real lights and silhouettes, broken into wind-driven strips.
   c.globalAlpha=night?.39:.21;
   for(let j=0;j<72;j++){
    const off=sin(j*2.3+T*2)*5+j*.22*cos(T+j);
    c.drawImage(mirror,0,mirror.height*(.68-j*.0093),mirror.width,Math.ceil(mirror.height*.0093),off-20,edge+depth*j/72,w+40,depth/72+1);
    c.globalAlpha*=.971;
   }
   c.globalAlpha=1;
   for(let j=0;j<Math.min(375,Math.max(125,w*.34));j++){
    const z=(j*119.27%357),x=((j*1193.3-cam*scale+sin(T*.7+j)*8)%w+w)%w;
    const y=sy(z)+sin(j+T)*2,l=(4+j%46)*(.75+.3*cos(j+T));
    c.fillStyle=['#b5efd422','#041c2b44','#85efd423','#010f222d','#f1de9827'][j%5];
    c.beginPath();c.moveTo(x-l,y+1);c.lineTo(x,y-1);c.lineTo(x+l*.6,y+1);c.lineTo(x+l*.87,y+3);c.fill();
    if(j%6===0){
     const a=cos(j+T*1.75);
     if(a>.78)glitter(x,y,(a-.78)*23,'#befff0bc');
    }
   }
   for(const lamp of [-1100,-790,-526,-251,56,321,594,878,1170]){
    const x=sx(lamp),green=lamp===594&&night;
    if(x<-110||x>w+110)continue;
    const strength=.69+.3*sin(lamp*7);
    const light=green?'#abff5a':'#ffac47';
    glow(x,edge+depth*.12,(63+strength*49)*scale,depth*.84*strength,light+'65');
    for(let j=0;j<72;j++){
     const z=j/72,a=T*1.9+j*35.8+lamp;
     const u=x+(sin(a*.81)+sin(a*.44))*(10+z*38)*scale,y=edge+(z*.86*strength+.02)*depth+sin(a)*2;
     const l=(3+cos(a*.62)*2)*(3+z*6)*scale;
     c.globalAlpha=strength*(1-z)*(.46+.34*sin(a));
     c.fillStyle=j%3?light:'#fff3b8';c.fillRect(u-l*.5,y,l,1.4+(j%3)*.8);
     if(j%7===1&&sin(a)>.35)glitter(u,y,9*sin(a),'#fff9c7');
    }
    c.globalAlpha=1;
   }
   // Lily rafts along the deep edge. Keep the casting lanes clear.
   for(let i=-5;i<=5;i++){
    const x=sx(301*i+91*sin(i*47)+10),y=sy(301+32*sin(i*14))+2*sin(i+T);
    if(x<-100||x>w+100)continue;
    c.save();c.translate(x,y);const size=scale*(1.12+.47*sin(i*53));c.scale(size,size);
    for(let j=0;j<7;j++){
     c.save();c.translate(55*sin(i+j*9),20*cos(j*7+i));c.scale(.8+.35*cos(j),.44+.14*sin(j));
     c.rotate(sin(j)*2);
     ink('M0 0L18 -6 C12 -28 -26 -21 -23 2 S15 25 19 4Z',j%2?'#275a46':'#1e4340','#07191e',2);
     stroke([[-20,-5],[-11,-14],[5,-16],[15,-9]],'#87a766',1.8);
     stroke([[-15,10],[0,0],[-5,-12]],'#112e29',1.4);c.restore();
    }
    if(i%3===0){c.restore();continue}
    glow(0,-8,32,22,'#ffac4166');
    ink('M0 0Q-15 0 -19 -12L-7 -8L-10 -19L-3 -13L1 -24L5 -12L13 -17L10 -7L20 -10Q12 1 0 0','#e96640');
    ink('M0 -2L-9 -10L-2 -7L1 -15L4 -7L10 -9Z','#ffdf87',null);c.restore();
   }
   c.restore();
  }
  // Cần Tre mật / Đèn bến. Đo dọc thân thay vì kéo dài ngọn khi cá ghì.
  // Tất cả tọa độ ở đây đều tính từ bàn tay, theo hướng nhìn của nhân vật.
  let crank=.74,load=0;
  function paintRod(handX,handY,dt,grip){
   const live=!scene.reduce,age=t-castTime;
   const cast=live&&phase==='flight'?sin(PI*clamp(age/.46,0,1)):0;
   const reeling=lure&&phase!=='flight'&&down('reel')&&!snag;
   if(live&&reeling)crank=(crank+dt*8)%(PI*2);
   const pull=target?clamp(tension+(reeling ? .22 : 0),0,1):0;
   const stress=(target ? .68 : 0)+pull*.82+(snag ? .43 : 0);
   load=live?load+(stress-load)*(1-Math.exp(-14*dt)):stress;
   const tremble=live&&target ? .045*sin(13*(t-biteTime)):0;
   const lift=-.875+(live ? .016*sin(t*2):0)+cast*.35-pull*.1;
   const bend=.6+load+tremble;
   const dark='#1a1013',brass='#bc7839',gleam='#f5ca80';
   const bamboo=preview?'#147b78':'#b65c27',grain=preview?'#83f1d0':'#edb65b';
   const silk=preview?'#22b9ae':'#b12519';
   const dir=hero.dir,seg=24;
   // The tip, guide rings and fishing line all use the same centreline.
   const shaft=[],upper=[],lower=[],shine=[];
   let x=0,y=0;
   for(let i=0;i<=seg;i++){
    const u=i/seg,a=lift+bend*u*(.28+.72*u),nx=-sin(a),ny=cos(a);
    if(i){x+=6.5*cos(a);y+=6.5*sin(a)}
    const r=3.1-2.35*u;
    shaft.push([x,y,a]);
    upper.push([x-nx*r,y-ny*r]);lower.push([x+nx*r,y+ny*r]);
    shine.push([x-nx*r*.52,y-ny*r*.52]);
   }
   c.save();c.translate(handX,handY);c.scale(dir*scale,scale);
   c.lineJoin='round';c.lineCap='round';
   // Keep the native forward hand above the wrap, without repainting the skin.
   if(grip){
    c.beginPath();c.rect(-32,-180,230,365);c.moveTo(5,0);
    c.ellipse(0,0,5,5.3,0,0,2*PI);c.clip('evenodd');
   }
   const disc=(x,y,r,fill,edge=dark,weight=1.25)=>{
    c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=fill;c.fill();
    if(edge){c.lineWidth=weight;c.strokeStyle=edge;c.stroke()}
   };
   // Tapered split cane, dark underside, a single unequally cut glint.
   c.beginPath();c.moveTo(...upper[0]);
   for(let j=1;j<=seg;j++)c.lineTo(...upper[j]);
   for(let j=seg;j>=0;j--)c.lineTo(...lower[j]);
   c.closePath();c.fillStyle=bamboo;c.fill();c.strokeStyle=dark;c.lineWidth=2;c.stroke();
   stroke(shine,grain,1.27);
   const thread=[[19,-3]],bands=[6,12,17,21,24];
   for(const i of bands){
    const [px,py,a]=shaft[i],k=1-i*.021;
    c.save();c.translate(px,py);c.rotate(a);c.scale(k,k);
    // Silk binding with a brass collar and a real eye underneath.
    ink('M-5 -4L3 -4L4 4L-5 4Z',silk,dark,1.6);
    stroke([[-3,-3],[-3,3]],brass,1.6);stroke([[1,-3],[1,3]],gleam,1.5);
    ink('M-3 4L0 9L3 4',brass,dark,1.25);
    disc(0,8,2.45,'#302326',gleam,1.15);
    thread.push([px-8*k*sin(a),py+8*k*cos(a)]);
    c.restore();
   }
   stroke(thread,'#27181bc4',1.7);stroke(thread,'#f9dda3',.86);
   // Leather grip, brass pommel and a short, forked cloth tie at the ferrule.
   c.save();c.rotate(lift);c.scale(.92,.82);
   ink('M-20 -3L-17 -5L20 -5L26 -3L26 3L20 5L-17 5L-20 3Z','#392021',dark,2);
   for(let j=-15;j<18;j+=5)stroke([[j,-3.6],[j+3,3.6]],'#83523a',1.55);
   for(const j of [-17,9,21]){
    stroke([[j,-4],[j,4]],dark,5);stroke([[j,-4],[j,4]],brass,3);stroke([[j,-3],[j,-1]],gleam,2);
   }
   ink('M15 4L23 4L25 14L18 15Z','#82472b',dark,1.8);
   c.restore();
   c.save();c.translate(shaft[8][0],shaft[8][1]);c.rotate(live ? .14*sin(4*t)-cast*.55:0);
   ink('M-3 -1Q1 9 -4 16L-2 23L1 19L4 24Q2 19 7 14L4 8L3 -2Z',silk,dark,1.45);
   ink('M-1 2L2 1L2 9L-3 17L0 10Z',preview?'#83ffe5':'#ff7940',null);
   c.restore();
   // Side plate, recessed spool, rivets and a crank that winds while reeling.
   c.save();c.translate(20,-4.8);c.scale(.9,.9);
   disc(0,1,11,'#6b361f',dark,2.25);
   disc(0,-.6,9.6,brass,dark,1.3);
   disc(0,-.6,7.1,'#282124',gleam,1);
   ink('M-9 -1Q-6 -11 3 -9L-4 -6Z',gleam,null);
   c.rotate(crank);
   for(let j=0;j<5;j++){
    c.rotate(PI*.4);disc(0,-5,1.52,preview?grain:'#b56936',null);
   }
   disc(0,0,3.8,bamboo,gleam,1.1);
   stroke([[0,0],[11,0]],dark,4.6);stroke([[0,0],[11,0]],gleam,2.1);
   disc(12,0,2.9,'#86472e',dark,1.5);disc(11.3,-.7,1,gleam,null);
   c.restore();c.restore();
   const eye=thread[thread.length-1];
   return [handX+dir*eye[0]*scale,handY+eye[1]*scale];
  }
  function paint(){
   const width=d.clientWidth,height=d.clientHeight;
   if(!width||!height)return;
   if(w!==width||h!==height){
    w=width;h=height;edge=h*.477;vz=h*.00144;scene.cut=true;
    // Keep thin cane and line details sharp on phones. The water cache stays at CSS size.
    const res=clamp(Math.min(devicePixelRatio||1,Math.sqrt(1300000/(w*h))),1,2);
    cv.width=Math.round(w*res);cv.height=Math.round(h*res);
    c.setTransform(cv.width/w,0,0,cv.height/h,0,0);
   }
   const drawDt=Math.min(.09,t-priorScene||.01);
   if(!art.frame(top,scene,drawDt))return;
   priorScene=t;
   const r=top.getBoundingClientRect(),y=r.top+r.height*.64;
   const a=art.aim(top,r.left+r.width/2,y),b=art.aim(top,r.left+r.width/2+50,y);
   cam=a.x;scale=50/(b.x-a.x)/(1-a.z/1030);
   c.clearRect(0,0,w,h);
   river();
   for(let x=-1800;x<2000;x+=84){
    const p=sx(x);c.fillStyle='#1c140d';c.fillRect(p,edge-5,84*scale+1,13);c.fillStyle='#97542b';c.fillRect(p+2,edge-6,84*scale-3,4);
    c.fillStyle='#eab369';c.fillRect(p+7,edge-6,3,3);
   }
   if(skiff.naturalWidth){
    const k=clamp(scale,.55,1.05);
    glow(sx(-200),sy(106)+18*k,113*k,36*k,"#02161ae0");
    c.drawImage(skiff,391,78,376,205,sx(-200)-98*k,sy(106)-80*k,196*k,107*k);
   }
   paintVisitor();
   for(const f of schools)if(f!==target)paintFish(f);
   for(const p of stumps){
    const x=sx(p.x),y=sy(p.z),k=clamp(scale,.6,1.2);
    c.save();c.translate(x,y);c.scale(k,k);
    glow(0,3,34,12,'#001016ee');
    ring(0,2,21+2*sin(t*2+p.x),'#b5cbb28c');
    ring(0,2,29+4*sin(t*2+p.x),'#96d6ba3d');
    for(let j=0;j<8;j++){
     c.fillStyle=j%3?'#0a16157a':'#4628196a';
     c.fillRect(-10+4*sin(j+t),5+4*j,21-j,3);
    }
    c.rotate(.055*sin(p.x));
    ink('M-12 -47L-10 -2Q0 3 11 -2L12 -47Z','#4e2d1d','#140f0b',2);
    ink('M-9 -44L-8 -4L-5 -14L-5 -30L-2 -18L-1 -44Z','#ac6234',null);
    ink('M4 -45L1 -8L4 -16L6 -2L10 -3L11 -48Z','#251b19',null);
    ink('M-12 -47Q-9 -54 9 -51L13 -47Q7 -40 -12 -47Z','#ca9050');
    stroke([[-6,-48],[2,-49],[7,-47],[0,-47]],'#754222',1);
    for(let j=0;j<3;j++){
     const y=-41+j*4;
     stroke([[-12,y],[1,y+2],[12,y]],'#1b1310',5);
     stroke([[-12,y],[1,y+2],[12,y]],'#c99d65',2.5);
    }
    c.translate(5,-34);c.rotate(.14*sin(t*3+p.x));
    ink('M-1 -2Q12 5 27 -4L23 1L28 4Q13 9 0 3L4 15L-3 12Z','#c93821','#451d16');
    stroke([[0,-1],[9,2],[17,1]],'#ff8a48',1.6);c.restore();
   }
   if(target)paintFish(target);
   const foot=r.top+r.height*(r.width<=r.height?.615:.662);
   const grip=hero.id===0&&!hero.running;
   const [endX,endY]=paintRod(sx(hero.x)+hero.dir*(grip?21:14)*scale,foot-(grip?36:40)*scale,drawDt,grip);
   const nearShop=Math.abs(hero.x+688)<200&&phase==='walk';
   if(marker.hidden!==(!nearShop||!shop.hidden))marker.hidden=!nearShop||!shop.hidden;
   if(nearShop){
    const px=Math.max(48,Math.min(w-48,sx(-688)));
    marker.style.left=Math.round(px)+'px';
    marker.style.top=Math.round(edge*.78)+'px';
   }
   if(!lure){
    const x=sx(hero.x+aimX),y=sy(aimZ);
    c.setLineDash([3,6]);stroke([[endX,endY],[x,y]],'#f8e7b68f',1);c.setLineDash([]);
    ring(x,y,18,'#ffebac');stroke([[x-5,y],[x+5,y]],'#fff');
   }else{
    const u=phase==='flight'?clamp((t-castTime)/.46,0,1):1;
    const x=endX+(sx(lure.x)-endX)*u,y=endY+(sy(lure.z)-endY)*u-sin(u*PI)*h*.19;
    // Slack follows the current. A taut or snagged line keeps its original warning colour.
    const slack=down('reel')||phase==='flight'?0:1-tension;
    c.beginPath();c.moveTo(endX,endY);
    if(snag){c.lineTo(sx(snag.x),sy(snag.z)-12);c.lineTo(x,y)}
    else c.quadraticCurveTo((endX+x)*.5+slack*(scene.reduce?6:7+3*sin(t*2)),(endY+y)*.5+slack*23,x,y);
    c.strokeStyle='#0b1617bd';c.lineWidth=2.1;c.stroke();
    c.strokeStyle=tension>.60||snag?'#ff6541':'#ffefc4';c.lineWidth=tension>.60||snag?1.6:1;c.stroke();
    ring(x,y,12+(scene.reduce?0:sin(t*5)*4),'#f0fff5');
    c.save();c.translate(x,y);c.rotate(scene.reduce?0:(target ? .15 : .06)*sin(t*5));
    ink('M-1 2L-1 -2Q-6 -6 -1 -12L-1 -16H1V-12Q6 -6 1 -2L1 2Z','#ffefbb','#311715',1);
    ink('M-3 -7L-1 -12V-16H1V-12L3 -7Z','#f04923',null);
    stroke([[-2,-6],[2,-6]],'#542823',1);c.restore();
   }
   const place=o.places[zone];
   const change=(n,v)=>{if(n.textContent!==v)n.textContent=v};
   change(name,place);change(el('bait'),o.bait[bait]);
   if(+el('bait').dataset.count!==gear.stock[bait])el('bait').dataset.count=gear.stock[bait];if(cv.dataset.skin!==String(preview))cv.dataset.skin=preview;
   cv.dataset.bait=bait;
   change(el('reel'),phase==='walk'?'Ném':target?'Kéo':'Rê');
   const hint=t<until?caption:phase==='walk'&&zone===0&&t%12>6?'Kéo cần bên trái để đi dọc bến. Mạn ghe ở bên phải.':snag?'Vướng cọc! Nhả dây, đi ngang để gỡ.':tension>.60?'Dây sắp đứt · nhả tay, đi theo cá!':target?'Cá cắn! Giữ Kéo hoặc Space. Dây đỏ thì nhả.':
    phase==='walk'&&visitor&&Math.abs(hero.x-gx)<108?visitor.name+' · Thả '+(night?'tép bạc':'cơm nguội')+' sát vòng nước để dụ cá.':
    phase==='walk'?(zone===2&&(!night||o.level<2)?'Cá bóng kính chỉ hiện ban đêm · cần 3 cá.':zone===1&&!bait?'Cá đèn thích tép bạc. Đổi mồi dưới bến.':zone===0&&!bait?(matchMedia('(pointer:coarse)').matches?'Kéo cần bên trái để đi. Chạm nước để ném câu.':'Chạm nước để ném · Hoặc ngắm bằng phím mũi tên, ném bằng Space.'):'Kéo cần bên trái hoặc dùng A/D để đi. Chạm nước để ném.'):
    phase==='drift'&&bait===2&&lure.z<140?'Mồi đèn cần nước sâu · Ném xa bờ hơn.':phase==='flight'?'Mồi đang bay…':'Chờ cá đớp. Giữ Rê để kéo mồi lại gần.';
   if(note.textContent!==hint)note.textContent=hint;
   note.classList.toggle('danger',!!snag||tension>.60);
   // Read-only visual gauge for the original line tension. Quantize DOM writes.
   const pressure=Math.round(tension*20)*5+'%';
   if(d.style.getPropertyValue('--fish-tension')!==pressure)d.style.setProperty('--fish-tension',pressure);
   if(cv.dataset.phase!==phase)cv.dataset.phase=phase;if(+cv.dataset.zone!==zone)cv.dataset.zone=zone;
  }
  let priorScene=0;
  const skiff=new Image();skiff.src='assets/ben73.webp';
  function tick(now){
   if(!running||!d.open||!cv.isConnected)return;
   const dt=Math.min(.09,(now-prior)/1000||.016);prior=now;
   if(!document.hidden&&shop.hidden){for(let n=dt;n>0;n-=.018)step(Math.min(.018,n));paint()}else if(!shop.hidden&&(cv.dataset.skin!==String(preview)||w!==d.clientWidth||h!==d.clientHeight))paint()
   frame=requestAnimationFrame(tick);
  }
  note.textContent='Đang ra bến…';
  art.ready.then(()=>{if(running){ready=true;stick.refresh();cv.focus();frame=requestAnimationFrame(tick)}}).catch(()=>{note.textContent='Không tải được bến. Quay lại để thử lại.'});
  return ()=>{running=false;G.QBell99?.pause(true);cancelAnimationFrame(frame);active=null;release();stick.stop();G.removeEventListener('blur',release)};
 }
 G.QCau444=Object.freeze({mount});
})();
