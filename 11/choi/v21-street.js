// QUẬN 444 • Âm bản 4:44 · Rãnh Nuốt Đèn
// The lamp above the shops, its reflection and the negative all use combat
// time. No extra rig calls, scene readback, physics, audio or random rolls.
(()=>{
'use strict';
const G=globalThis,J=G.Q4J?.state,P=G.Q90Block;
if(!J||!P||!G.V10World||!G.Path2D||G.Q21Street)return;
const {sin,cos,PI,min,max,abs,floor,round}=Math,TAU=PI*2;
const clamp=x=>max(0,min(1,x)),out=x=>1-(1-clamp(x))**3;
const ink='#0f0c0d',coal='#241714',rim='#b07945',clay='#a43921',ochre='#ffab46',bone='#ffde91';
const {canvas,glow}=P,media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
const still=()=>J.reduce||media?.matches||document.body.classList.contains('ui57-still');
const play=()=>mode==='play'&&player&&Q4.R&&!G.Q444StreetHub?.active&&!G.Q76Beat?.training&&
 !G.Q14Story?.active&&!G.Q80Training?.active;
const stats={rooms:0,lamps:0,drains:0,contacts:0,heavy:0,dashes:0,dodges:0,prints:0,faults:0};
const clock=()=>G.Q20Clock.seconds(J.clock);
function segment(g,x,y,u,v,col,w=1){
 g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=col;g.lineWidth=w;g.stroke()
}
function cut(g,p,f,w=0,s=ink){
 if(typeof p==='string')p=new Path2D(p);
 if(f){g.fillStyle=f;g.fill(p)}
 if(w){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}
 return p
}
function oval(g,x,y,w,h,f,b=0,s=ink){
 const p=new Path2D();p.ellipse(x,y,w,h,0,0,TAU);
 return cut(g,p,f,b,s)
}
function tapered(g,x,y,u,v,w,f){
 const a=Math.atan2(v-y,u-x),l=sin(a)*w*.5,r=-cos(a)*w*.5;
 g.fillStyle=f;g.beginPath();g.moveTo(x+l,y+r);g.lineTo(u,v);g.lineTo(x-l,y-r);g.fill()
}
function gradient(g,y,span,...cols){
 const fill=g.createLinearGradient(0,y,0,y+span);
 cols.forEach((c,i)=>fill.addColorStop(i/(cols.length-1),c));
 return fill
}
// Hand-cut details belong to the sheet. Never reseed grain while it moves.
function stamp(w,h,k,paint){
 const cv=canvas(w*k,h*k),g=cv.getContext('2d');
 let seed=w*37+h;
 const r=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 const line=(...a)=>segment(g,...a),pen=(...a)=>tapered(g,...a);
 const fill=(p,f,w=1.65,s)=>cut(g,p,f,w,s),trace=(p,f,w)=>cut(g,p,null,w,f);
 function rivet(x,y,d=2.4){
  oval(g,x,y,d,d,rim,1.15);oval(g,x-.5,y-.7,d*.49,d*.47,bone);
  line(x-d*.64,y+d*.37,x+d*.61,y-.1,coal,.83)
 }
 g.scale(k,k);g.lineJoin='round';g.lineCap='round';g.save();
 paint(g,{r,line,pen,fill,trace,rivet});g.restore();
 g.globalCompositeOperation='source-atop';
 for(let j=0;j<w*h*.117;j++){
  g.fillStyle=j%3?'#0e090969':'#e8cb9273';
  g.fillRect(r()*w,r()*h,r()*1.83+.33,r()*.95+.33)
 }
 return cv
}
let lamp,water;
function brassCarp(){
 const tail=stamp(58,75,2,(g,{line,pen,fill,trace,rivet})=>{
  fill('M54 31Q38 33 23 14L3 4 14 31 23 39 9 54 3 73Q16 69 37 52L55 46Z','#87341e',3);
  fill('M46 38L11 13 22 31 34 39 11 63 24 58Z','#ee8633',1.3);
  for(let j=0;j<5;j++){
   pen(44,38+j,7+j*4,11+4*j,2.1,ink);
   pen(44,39-j,9+j*4,66-2*j,2.1,ink);
  }
  trace('M5 8Q23 13 35 30M8 69L26 57',bone,1.3);
  for(let j=0;j<3;j++)line(37+j*6,32,39+j*6,47,ink,3);
  rivet(44,39,4)
 });
 const body=stamp(158,102,2,(g,{r,line,pen,fill,trace,rivet})=>{
  // Corrugated fins and the flexible copper supply pipe above the burner.
  fill('M14 49Q47 32 40 11L59 14 62 7 72 12 85 4 95 24 109 31 61 38Z','#79311b',3);
  for(let j=0;j<7;j++)pen(37+j*9,32,47+j*6.7,14+sin(j)*3,3.9,j%2?rim:ink);
  fill('M32 63L51 94 70 83 92 92 87 68Z','#713520',3);
  for(let j=0;j<5;j++)pen(43+j*8,69,50+j*8,88-sin(j)*5,2.5,rim);
  const tube='M11 47C28 16 79 14 100 32Q113 35 121 20L126 16';
  trace(tube,ink,10);trace(tube,'#a9311b',6);g.save();g.translate(0,-1.5);trace(tube,'#f39242',1.5);g.restore();
  const shell='M4 45Q32 16 89 28L111 41 111 65 85 79Q44 81 7 61Z';
  fill(shell,gradient(g,24,59,'#592716','#b7401e','#ed7821','#a33615','#281513'),3);
  oval(g,63,52,38,18,'#ff9230');oval(g,64,52,24,14,'#ffdc69');
  trace('M11 51Q54 38 101 47M14 57Q47 68 92 61','#472516',1.6);
  for(let j=0;j<8;j++){
   const x=10+j*11.5,d=sin((j+1)*.37);
   g.save();g.translate(x,52);g.scale(1,.33+.68*d);
   fill('M0 -26Q-11 -3 1 25L7 26Q-5 -6 9 -25Z',rim,2.3);
   trace('M3 -24Q-8 -3 4 22',bone,1.4);rivet(3,-21,2);
   for(let n=0;n<4;n++)line(2,16+n*2,7,13+n*2,ink,.8);
   g.restore()
  }
  fill('M2 42L13 40 17 63 5 63Z','#6a472a',2.6);rivet(9,49);
  // The apparent eye is a spool. A wick hangs from the nose like a lure.
  fill('M91 33L108 19 122 27 126 25 124 35 149 46 152 60 115 56 103 71 87 73 92 51Z','#6b482c',3.8);
  fill('M97 40L109 24 116 30 107 32 123 37 146 46 149 54 134 47 104 52Z','#c08339');
  for(let i=0;i<9;i++)pen(91+i*4,63+r()*3,97+i*4,50-r()*4,1.7,ink);
  trace('M122 41L144 49M91 68L99 69',bone,1.63);
  oval(g,109,44,14,14,ink,1.8);oval(g,109,44,11,11,'#863918',1.5,ochre);
  for(let j=0;j<8;j++){
   const a=j*PI/4;line(109+5*cos(a),44+5*sin(a),109+9*cos(a),44+9*sin(a),bone,1.6)
  }
  rivet(109,44,5.4);
  fill('M102 62L114 54 153 58 144 72 114 74Z',ink,1.4);
  for(let j=0;j<5;j++){
   const x=114+j*7,y=55+j*.7;
   fill('M'+x+' '+y+'l7 .5 -4 10Z',bone,.86)
  }
  rivet(98,64,4.8);
  for(let x of [38,92]){oval(g,x,22,5,6,ink,2);oval(g,x,21,2,3,rim)}
 });
 const jaw=stamp(60,28,2,(g,{rivet,line,fill,trace})=>{
  for(let j=0;j<5;j++)fill('M'+(12+8*j)+' 14l6 -10 2 10Z',bone,1.1);
  fill('M2 3Q21 14 55 8L50 19 20 22 5 15Z','#8e351d',2.8);
  trace('M8 8Q25 15 53 11',bone,1.7);
  for(let i=0;i<5;i++)line(23+5*i,15,20+5*i,19,ink,1);
  rivet(14,14)
 });
 return {tail,body,jaw}
}
function drain(){
 // The sheet is inverted. Houses float above their own roofs and the
 // reflection of a suspended shop lamp becomes a pair of scraping jaws.
 const bed=stamp(356,120,1.5,(g,{r,line,pen,fill,trace,rivet})=>{
  g.translate(178,60);
  const waterline=fill('M-167 -3L-150 -14 -118 -12 -111 -22 -74 -25 -61 -31 -21 -29 -6 -37 55 -34 59 -28 82 -30 104 -19 119 -21 152 -12 155 -5 173 -4 162 5 134 7 117 17 83 22 66 34 34 37 29 44 -10 41 -32 48 -96 34 -114 21 -136 22 -131 15 -158 10Z','#0b1213',1.4,'#866043');
  g.save();g.clip(waterline);
  g.fillStyle=gradient(g,-34,84,'#111d1b','#522215','#b56327','#341e16','#121213');
  g.fillRect(-178,-53,356,113);
  oval(g,19,12,21,21,'#fcac52');oval(g,19,12,18,18,'#ffe49c');
  for(let j=0;j<31;j++)pen(2,9+j-15,45,8+j-15,.8,'#5d1b1273');
  for(let row=0;row<2;row++){
   for(let x=-156;x<160;){
    const w=10+r()*21,base=row===0?-27:48,h=12+r()*28,dir=row===0?1:-1,v=base+h*dir;
    const f=row===0?'#412719':'#131718';
    g.fillStyle=f;g.fillRect(x,base,w,h*dir);
    g.beginPath();g.moveTo(x-3,v);g.lineTo(x+w*.32,v+dir*6);g.lineTo(x+w+4,v+dir);g.lineTo(x+w,v-dir*3);g.closePath();g.fill();
    line(x+w*.4,v+dir*4,x+w*.5,v+dir*(7+r()*8),f,3);
    for(let n=4;n<h-3;n+=6)for(let i=2;i<w-3;i+=5){
     g.fillStyle=r()<.32?'#efb447':'#070b0b';g.fillRect(x+i,base+n*dir,2+r()*2,3.2*dir)
    }
    line(x-2,v+1,x+w*.32,v+dir*5,rim,1);
    x+=w-1
   }
  }
  trace('M-155 -6Q-109 15 -65 4T33 5T137 -2',ink,1.4);
  for(let j=0;j<60;j++){
   const x=r()*310-155,y=r()*78-32;
   pen(x,y,x+9+r()*26,y+1,.7+r()*1.6,j%3?'#0c1113ba':'#ffcf7886')
  }
  g.restore();
  for(let i=0;i<48;i++){
   const x=r()*278-139,y=(i%2?1:-1)*(39-x*x*.0013+r()*9);
   pen(x,y,x+6+r()*20,y-.8,.8+r(),i%3?'#0b0c0db1':'#eda65096')
  }
  for(const d of [-1,1]){
   g.save();g.scale(d,1);
   const hose='M92 -11Q115 23 142 1T171 -1';
   trace(hose,ink,7);trace(hose,'#8a2719',4);trace(hose,'#ee9b4a',.98);
   oval(g,108,-3,13,10,'#3c3026',2.3);oval(g,108,-3,8,6.4,ink,1.35,rim);
   rivet(108,-3,4.4);rivet(149,-3,3);g.restore()
  }
 });
 function arch(d){
  return stamp(250,82,2,(g,{line,pen,trace,fill,rivet,r})=>{
   g.translate(125,32);
   for(let j=0;j<17;j++){
    const x=(j-8)*11.65,y=21-x*x*.0022,h=5+9*cos((j-8)*.164)+r()*2.5;
    g.save();g.translate(x,y);g.rotate(-.004*x);g.scale(1,d);
    fill('M-6 1L-4 -4 5 -2 6 2 1 '+(h+1)+'Z',j%4?'#ab804f':'#d1ac71',1.86);
    pen(-4,0,1,h-1,2.2,bone);line(0,0,4,3,ink,.92);g.restore()
   }
   const lip='M-108 -7Q-14 48 108 -6';
   trace(lip,ink,10);trace(lip,d>0?'#75402a':'#554130',6);
   g.save();g.translate(0,-2.3);trace(lip,'#dda25a',1.1);g.restore();
   for(let j=0;j<15;j++){
    const x=-99+j*14,y=20.5-.00232*x*x;
    if(j%3===1)rivet(x,y);
    else for(let i=0;i<4;i++)pen(x-5+i*2,y+1,x-2+i*2,y-3,1.18,ink)
   }
  })
 }
 return {bed,top:arch(1),bottom:arch(-1)}
}
// Contact comes from the confirmed FX event. 'frame' borrows only the last
// fully posed cel. On a print, copy it before the light buffer is reused.
let room,layout,hero,film,plate,mask,cutAt=-1,lastHit=-1,streak=0;
let blow,slip,light,owner,heroForm,heroLook,saved,negative;
function reset(){
 room=layout=hero=film=blow=slip=light=owner=saved=null;
 cutAt=lastHit=-1;streak=0
}
function sync(){
 if(!play()||stats.faults)return false;
 const form=G.Q76Light?.form?.()??(over>0),look=G.Q76Light?.look?.();
 if(room!==Q4.R||owner!==player||hero!==active||heroForm!==form||heroLook!==look){
  reset();room=Q4.R;owner=player;hero=active;heroForm=form;heroLook=look
 }
 return true
}
function frame(source,px,py,sx,sy){
 if(!sync()||still())return;
 if(!film)film={};
 film.source=source;film.px=px;film.py=py;film.sx=sx;film.sy=sy;film.at=J.clock
}
const W=208,H=146,u=104,v=118;
function expose(pal){
 if(!film||J.clock-film.at>.27||J.clock<film.at)return false;
 const {source,px,py,sx,sy}=film;
 if(!source.width||!source.height||sx<=0||sy<=0)return false;
 if(!plate){plate=canvas(W,H).getContext('2d');mask=canvas(W,H).getContext('2d')}
 const g=plate,m=mask;
 m.globalCompositeOperation='copy';m.drawImage(source,u-px/sx,v-py/sy,source.width/sx,source.height/sy);
 g.globalCompositeOperation='copy';g.drawImage(m.canvas,0,0);
 // Expose the charcoal as light, then cross-hatch the silver. Clip the
 // result to the *same* moving silhouette. Works with file: assets too.
 g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(0,0,W,H);
 g.globalCompositeOperation='multiply';
 g.fillStyle=gradient(g,14,109,pal[2],pal[0],pal[2],pal[1],'#100d15');
 g.fillRect(0,0,W,H);
 for(let j=-H;j<W;j+=3.5)segment(g,j+.6,H,j+H,0,'#3e291765',1.12);
 for(let j=0;j<37;j++)segment(g,20,62+j*2,190,105+j*2,'#0e0e11ae',1);
 g.globalCompositeOperation='destination-in';g.drawImage(m.canvas,0,0);
 m.globalCompositeOperation='source-in';m.fillStyle=pal[2];m.fillRect(0,0,W,H);
 g.globalCompositeOperation='destination-over';g.drawImage(m.canvas,1,-1);g.drawImage(m.canvas,-1,-1);
 m.fillStyle=ink;m.fillRect(0,0,W,H);
 for(let j of [-1,1])g.drawImage(m.canvas,j*2,1);
 g.globalCompositeOperation='source-over';stats.prints++;return true
}
function remember(x,at){
 if(!layout?.drains.length)return;
 let closest=null;
 for(const s of layout.drains)if(!closest||abs(s.x-x)<abs(closest.x-x))closest=s;
 if(!negative)negative=canvas(132,94).getContext('2d');
 negative.globalCompositeOperation='copy';negative.drawImage(plate.canvas,0,0,132,94);
 saved={s:closest,at}
}
function contact(e){
 if(!sync()||still()||e.i!==active||!inView(e.x,e.y,145))return;
 const age=J.clock-lastHit,heavy=!!(e.strong||e.crit98);
 // One print per stroke, even if a fan of arrows touches several targets.
 if(age<.115&&!(heavy&&!blow?.heavy))return;
 if(age>.89)streak=0;
 if(age>=.115)streak++;
 lastHit=J.clock;
 const step=active===0?J.duyStep||0:(streak-1)%3;
 const big=(heavy||streak%3===0)&&J.clock>=cutAt-(J.fin?.18:0);
 if(big)cutAt=J.clock+.45;
 const gap=Math.hypot(player.x-e.x,player.y-e.y);
 const at=clock(),pal=e.pal;
 const silhouette=big&&(!slip||at-slip.at>.47)&&expose(pal);
 // Existing Quái rush cut owns the space on Duy's back shoulder.
 blow={x:e.x,y:e.y,z:e.z||0,dir:e.dir,px:player.x,py:player.y,pz:player.z||0,lift:e.lift,
       step,big,heavy,at,pal,gap,shadow:silhouette&&!G.Q13Feel?.rushPrint};
 light={at,x:e.x,power:big?1:min(.79,.33+.14*streak)};
 if(silhouette)remember(e.x,at);
 stats.contacts++;if(big)stats.heavy++
}
function dash(e){
 if(!sync()||still())return;
 const at=clock();
 slip={x:e.x,y:e.y,z:e.z,at,dir:e.dir,pal:e.pal,shadow:expose(e.pal)};
 if(blow)blow.shadow=false;
 stats.dashes++
}
function dodge(){
 if(!sync()||still())return;
 const at=clock(),pal=['#87f5da','#254936','#e3ffcb'];
 const p=slip||{x:player.x,y:player.y,z:player.z||0,dir:player.face};
 slip={...p,at,pal,perfect:true,shadow:expose(pal)||p.shadow};
 light={at,x:player.x,power:1};
 if(slip.shadow)remember(player.x,at);
 stats.dodges++
}
function survey(r){
 const {x0,y0,x1,y1}=r,w=x1-x0,d=y1-y0;
 const shelves=[],drains=[];
 const row=buildings.filter(b=>b.w>=75&&b.d>=32&&b.y<y0+d*.23&&!b.lw&&!b.sgActor)
   .sort((a,b)=>a.x-b.x);
 let last=-1000;
 // Only span gaps in real frontage. Shop signs keep their own clear space.
 for(let i=1;i<row.length;i++){
  const a=row[i-1],b=row[i],l=a.x+a.w,gap=b.x-l,px=l+gap*.5;
  if(gap<33||gap>315||px-last<266)continue;
  const y=max(a.y+a.d,b.y+b.d)+6;
  const k=min(.89,(gap+30)/187);
  const order=max(depth(a.x,a.y+a.d),depth(b.x,b.y+b.d),depth(px,y))+.01;
  shelves.push({x:px,y,k,left:l-12,right:b.x+16,dir:shelves.length%2?-1:1,order});last=px
 }
 // On a bare quay, hang the large lantern from the cable above the
 // handrail. Leave the left-hand approach and destination sign clear.
 if(!shelves.length&&w>740){
  const x=x0+min(480,w*.51),y=y0+7;
  if(!row.some(b=>b.x<x+110&&b.x+b.w>x-110))
   shelves.push({x,y,k:1.03,left:x-96,right:x+101,dir:1,order:depth(x,y),quay:true})
 }
 // Put manholes in open gutter, not through a parked machine or a stall.
 for(let i=0,n=max(1,floor(w/489));i<n;i++){
  let best,score=-Infinity;
  const l=x0+i*w/n,u=x0+(i+1)*w/n;
  for(let x=l+118;x<u-107;x+=36)for(let j=0;j<4;j++){
   const y=y0+d*(.628+.038*j);
   let s=1-abs(x-(l+u)*.5)/w-.12*j;
   for(const b of buildings){
    if(b.sgActor||b.lw||b.w<21||!b.d)continue;
    const dx=max(0,b.x-x,x-b.x-b.w),dy=max(0,b.y-y,y-b.y-b.d);
    if(dx<142&&dy<74)s-=(1-dx/142)*(1-dy/74)*1.8;
    if(dx<89&&b.y>=y&&b.y-y<181&&(b.h>70||b.w>106))s-=(1-dx/89)*.87
   }
   for(const p of crystals)if(abs(p.y-y)<78&&abs(p.x-x)<127)s-=.86;
   if(s>score){score=s;best={x,y,k:.86+.052*(i%2)}}
  }
  if(best&&score>-.9)drains.push(best)
 }
 stats.rooms++;return {shelves,drains}
}
function impulse(t,x){
 if(!light)return 0;
 const age=t-light.at-.00046*abs(light.x-x);
 return age>=0?light.power*(1-out((age-.114)/.87)):0
}
function lampDraw(s,t){
 const [x,y]=pr(s.x,s.y,s.quay?37:53),k=s.k;
 if(x< -135||x>VW+135||y< -79||y>VH+172)return;
 if(!lamp)lamp=brassCarp();
 const c=ctx,n=t*1.79+s.x*.021,q=impulse(t,s.x);
 const bob=k*(3.6*sin(n)-7.6*q),drift=k*(3.5*cos(n)+q*4*s.dir);
 const [x1,y1]=pr(s.left,s.y-7,137),[x2,y2]=pr(s.right,s.y-7,140);
 const [px,py]=pr(player.x,player.y,player.z||0);
 // The upper wire sags behind the brass cleats. The lower chain lifts
 // with the lower jaw, so the hanging sign pivots on two actual hooks.
 c.save();
 try{
  c.imageSmoothingEnabled=true;
  const near=(a,b)=>abs(a-x)<105*k+29&&b>y-59&&b<y+113;
  const busy=near(px,py)||enemies.some(e=>!e.dead&&near(...pr(e.x,e.y,e.z||0)))||
   Q4.spawns?.some(e=>near(...pr(e.x,e.y)));
  c.globalAlpha*=busy?.14:.96;
  c.beginPath();c.moveTo(x1-13,y1-19);c.quadraticCurveTo(x,y1+40,x2+12,y2-19);
  c.strokeStyle=ink;c.lineWidth=2.65;c.stroke();
  for(const [a,b,dir] of [[x1,y1,-1],[x2,y2,1]]){
   const end=x+drift+k*dir*28;
   segment(c,a,b-19,end,y+bob-k*26,ink,4);
   c.save();c.setLineDash([3,3,1,2]);
   segment(c,a-.5,b-18,end-.5,y+bob-k*26,rim,1.15);
   c.restore();oval(c,a,b-19,3.2,3.2,rim,1.4)
  }
  c.translate(x+drift,y+bob);c.scale(s.dir*k,k);c.rotate(sin(n)*.042-q*.082);
  glow(c,-3,4,138,99,ochre,.39+q*.42);
  c.save();c.translate(-53,1);c.rotate(-.12*sin(n+.91)+q*.42);
  c.drawImage(lamp.tail,-52,-38,58,75);c.restore();
  c.drawImage(lamp.body,-64,-51,158,102);
  c.save();c.translate(38,12);c.rotate(.035+.061*sin(n-1)+.359*q);c.drawImage(lamp.jaw,-2,-3,60,28);c.restore();
  c.globalCompositeOperation='lighter';
  glow(c,-1,1,53,32,'#ff8625',.55+q*.45);
  glow(c,-2,-1,23,17,bone,.58+q*.39);
  if(q>.04)glow(c,67,13,29,21,bone,.67*q);
  stats.lamps++
 }finally{c.restore()}
}
function spill(c,s,t){
 const [x,y]=pr(s.x,s.y),k=s.k;
 if(x< -115||x>VW+115||y< -122||y>VH+33)return;
 const surge=impulse(t,s.x);
 c.save();
 c.transform(k,-k*.11,-k*.12,k,x,y);
 c.globalCompositeOperation='lighter';
 glow(c,0,19,112,70,'#f29026',.24+surge*.25);
 for(let j=0;j<10;j++){
  const drift=sin(j*4.9+t*2.1)*3,q=1-j/10;
  const u=drift+sin(47*j)*14,v=11+j*7;
  c.globalAlpha=q*(.37+surge*.42);
  tapered(c,u-14,v,u+27*q,v-1,1.8+j%3,j%3?ochre:bone)
 }
 c.restore()
}
function reflection(c,s,t){
 const [x,y]=pr(s.x,s.y,0),k=s.k;
 if(x< -182||x>VW+182||y< -83||y>VH+83)return;
 if(!water)water=drain();
 const q=impulse(t,s.x),rise=round(q*13),wave=sin(t*1.31+s.x);
 const memory=s===saved?.s?clamp((4.44-t+saved.at)*.9):0;
 const nearby=o=>max(0,1-max(0,abs(o.x-s.x)-77)/79)*clamp(1-abs(o.y-s.y)/86);
 let crowd=nearby(player);
 for(const e of enemies)if(!e.dead)crowd=max(crowd,nearby(e));
 const alpha=1-.53*crowd;
 c.save();
 try{
  c.imageSmoothingEnabled=true;
  c.transform(k,-k*ID*IY/IX,0,k,x,y);
  c.globalAlpha=alpha*(.71+q*.21);
  c.drawImage(water.bed,-178,-60,356,120);
  if(memory){
   // The upside-down extra traveller stays behind for 4.44 seconds.
   c.save();c.globalAlpha*=memory;c.translate(27+wave*3,-19);c.scale(-.66,-.52);
   c.drawImage(negative.canvas,-u,-v,W,H);c.restore()
  }
  c.globalAlpha=alpha*(.64+q*.24);
  c.drawImage(water.top,-125,-33-rise,250,62);
  c.drawImage(water.bottom,-125,-25+rise*.55,250,93);
  if(q>.01){
   c.save();c.globalCompositeOperation='lighter';
   glow(c,8,8,139,44,ochre,.36*q);c.restore()
  }
  c.globalAlpha=alpha*.68;
  for(let j=0;j<14;j++){
   const a=j*39.3%145-73,y=34*cos(j*37)+8;
   tapered(c,a+wave*7,y,a+29,y-.48,1.2+j%3*.58,j%4?'#102427':'#c5a363')
  }
  stats.drains++
 }finally{c.restore()}
}
let aperture;
function shutter(){
 return stamp(448,178,1,(g,{r,pen,fill,trace})=>{
  g.translate(224,89);
  // Torn edge, registering holes on opposite rails and the negative
  // etched centre. No screen-wide transition, additive wash or vibration.
  const p=fill('M-211 -34L-150 -57 -176 -58 -113 -62 -63 -77 -54 -73 68 -79 52 -73 171 -69 135 -59 202 -48 164 -34 214 -29 150 -6 218 9 144 19 193 27 100 39 150 55 52 65 8 65 -68 80 -62 68 -157 71 -128 58 -216 51 -147 39 -198 34 -139 8 -218 -6 -126 -18Z','#100d13f0',0);
  g.save();g.clip(p);
  for(let i=-280;i<273;i+=4.6)pen(i,90,i+92,-90,1.72,'#88664242');
  for(let j=0;j<69;j++){
   const d=j%2?1:-1,x=37+r()*128,y=(r()-.5)*130;
   pen(d*x,y,d*(x+43+r()*123),y*1.47,1.4+r()*4,j%3?'#57302485':'#bd795562');
  }
  for(let d of [1,-1]){
   g.save();g.scale(d,d);g.rotate(-.02);
   pen(-198,-52,132,-53,3,'#d38d4fc9');pen(-147,-66,108,-67,1.7,rim);
   for(let i=-178;i<144;i+=18){
    g.fillStyle=i%5?'#b6794495':'#e6bf699c';g.fillRect(i,-63,10,6);
    g.fillStyle='#160e11';g.fillRect(i+1,-62,5,3)
   }
   g.restore()
  }
  g.restore();
  for(let j=0;j<44;j++){
   const y=(r()-.5)*159,d=j%2?1:-1;
   pen(d*(71+r()*101),y,d*(134+r()*96),y+2.7,1+r()*3.7,j%9?'#0e0d12c7':'#cc8a49e3')
  }
 })
}
function imprint(c,x,y,a,scale=1){
 c.save();
 c.translate(round(x),round(y));c.scale(scale,scale);c.globalAlpha*=a;
 c.imageSmoothingEnabled=false;c.drawImage(plate.canvas,-u,-v);c.restore()
}
// A straight punch tears the image horizontally, a hook curves around it,
// and an uppercut takes a strip of emulsion up with the victim.
function strike(c,b,t){
 const age=t-b.at,big=b.big,life=big?.408:.281;
 if(age<0||age>life)return;
 const u=clamp(age/life),growth=out(u*2.44);
 const opacity=clamp((1-u)*1.57);
 const [x,y]=pr(b.x,b.y,b.z),[a,v]=pr(b.px,b.py,b.pz),lift=b.lift*.89;
 const d=b.dir||1,angle=max(-.44,min(.44,Math.atan2(y-v,abs(x-a)+1)));
 const [bright,dark,paper]=b.pal;
 const tilt=angle+(big?-.27:b.step===1?.13:-.084);
 c.save();
 try{
  c.translate(x,y-lift);
  c.scale(d,1);c.rotate(tilt*.63);
  if(big){
   if(!aperture)aperture=shutter();
   c.globalAlpha=.89*opacity;
   const w=143+48*growth;
   c.drawImage(aperture,-w-26,-80,w*2,156)
  }
  const scale=big?1:b.step===1?.94:.9;
  c.scale(scale,scale);
  const apex=big?-.63:b.step===1?.27:-.08;
  c.rotate(apex);
  const n=big?10:7;
  c.globalAlpha=.95*opacity;
  // Hold the exposed white tooth during hit-stop. The ink bleeds outward
  // only as the simulation releases, then splits into three paper chips.
  if(!big){
   const x0=-133-59*growth;
   tapered(c,23,0,x0,-3,34,ink);
   tapered(c,10,-3,x0+7,-3,19,dark);
   tapered(c,18,-3,x0+17,-1,8,bright);
   tapered(c,6,0,x0+22,-1,4,paper);
   for(let n=0;n<6;n++){
    const y=(n-2.5)*6;
    tapered(c,-37,y,x0+sin(n*7)*36,y*1.67,1.85,n%3?ink:bright)
   }
  }
  for(let j=0;j<n;j++){
   const side=j%2?1:-1,dy=side*(8+j*6)*(.67+growth*.58);
   const tip=103+growth*63+cos(j*21)*32-abs(dy)*.38;
   const x0=(1+u*u*5)*(1+j%3*8),w=1+(1-u)*(17-j%4*4);
   tapered(c,x0-6,dy*.24,tip+13,dy,w+8,ink);
   tapered(c,x0,dy*.24,tip,dy,w+2,j%3?dark:bright);
   if(j%3!==2)tapered(c,x0-3,dy*.24,tip*.83,dy*.78,w*.71,j%3?bright:paper);
   if(big&&j%2)tapered(c,tip*.41,dy*.62,tip+18,dy*1.29,1.9,paper)
  }
  for(let i=0;i<7;i++){
   const x=58+cos(i*14.36)*47+u*(67+i*9),y=(i-3)*17*(.7+u*.7)+u*u*34;
   tapered(c,x+5,y,x-17,y-6,6,ink);tapered(c,x+2,y-1,x-9,y-4,3.4,i%2?bright:paper)
  }
 }finally{c.restore()}
 if(big&&b.shadow&&b.gap<188&&(!slip||b.at-slip.at>.32)){
  imprint(c,a-d*(36+27*growth),v-3,opacity*.93,1.09)
 }
}
function drag(c,s,t){
 const time=t-s.at;
 const k=clamp(time/(s.perfect?.46:.37));
 if(k>=1||time<0)return;
 const [x,y]=pr(s.x,s.y,s.z),[a,b]=pr(player.x,player.y,player.z||0);
 const dist=Math.hypot(a-x,b-y);
 if(dist<5&&!s.perfect)return;
 const face=a<x?-1:1,alpha=clamp((1-k)*1.64);
 c.save();
 try{
  c.translate(x,y-36);c.scale(face,1);
  c.rotate(Math.atan2(b-y,abs(a-x)+1));
  c.globalAlpha=alpha*.88;
  const width=min(117,dist);
  for(let i=0;i<9;i++){
   const v=(i-4)*7+sin(i*9)*4,dx=-41+width*k+sin(i*4.2)*27;
   tapered(c,width-6,v*.83,dx-11,v,8,ink);
   tapered(c,width-9,v*.83,dx,v,3.7,i%3?s.pal[0]:s.pal[2])
  }
 }finally{c.restore()}
 if(!s.shadow)return;
 if(s.perfect||dist>51){
  const n=s.perfect?2:1;
  for(let i=n;i>=1;i--){
   const k=.24*i;imprint(c,x*(1-k)+a*k,y*(1-k)+b*k,.3*alpha)
  }
 }
 imprint(c,x,y,(s.perfect?.94:.77)*alpha)
}
function floorPass(c){
 if(!sync())return;
 const quiet=still(),t=quiet?0:clock();
 if(quiet){light=blow=slip=film=saved=null}
 if(!G.QClose99?.active&&!Q4.spec?.boss&&!Q4.spec?.arena999){
  if(!layout)layout=survey(room);
  for(const s of layout.shelves)spill(c,s,t);
  for(const s of layout.drains)reflection(c,s,t)
 }
 if(quiet)return;
 if(blow){
  if(t-blow.at>.42)blow=null;
  else strike(c,blow,t)
 }
 if(slip){
  if(t-slip.at>.47)slip=null;
  else drag(c,slip,t)
 }
 if(light&&t-light.at>2)light=null;
 if(saved&&t-saved.at>4.44)saved=null
}
function gantry(queue){
 if(!sync()||!layout||G.QClose99?.active||Q4.spec?.boss)return;
 const t=still()?0:clock();
 for(const s of layout.shelves){
  queue.push({d:s.order,fn:()=>{if(!stats.faults)try{lampDraw(s,t)}catch(e){fault(e)}}})
 }
}
function fault(e){
 if(!stats.faults++)console.warn('Quận 444 • Ngắt đèn cá',e);
 reset()
}
// Failure of a drawing primitive may drop this decorative layer. It must
// never interrupt a confirmed strike, room reset or another actor's draw.
const guarded=fn=>(...args)=>{try{fn(...args)}catch(e){fault(e)}};
G.Q21Street=Object.freeze({frame:guarded(frame),dash:guarded(dash),dodge:guarded(dodge),
 contact:guarded(contact),floor:guarded(floorPass),gantry:guarded(gantry),reset,
 get stats(){return {...stats}}
});
})();
