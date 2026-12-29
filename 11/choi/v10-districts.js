// Quận 444 • 10.5. The rear service line is part of the island. Its name
// comes from the room, its angles from the camera, its colour from the shift.
// One transparent, inked elevation at a time. No input, encounter or save hooks.
(()=>{
'use strict';
const G=globalThis, street=G.Q4Street, world=G.V10World;
if(!G.V10Private||G.V10Districts||!world||typeof street?.rail!=='function')return;
const {sin,PI,min,max,round}=Math, tau=2*PI;
const ink='#0c100e',coal='#1d211b',rust='#812e1a',copper='#ae6735',gold='#e6b96a';
const width=1024,height=308;
const stats={painted:0,bakes:0,faults:0};
let last=null,disabled=false;
// Weathering is generated once. Never advance the combat random stream.
function rng(s){
 let h=444;
 for(const ch of s)h=Math.imul(31,h)+ch.charCodeAt(0)|0;
 return ()=>((h=Math.imul(1664525,h)+1013904223|0)>>>0)/4294967296;
}
function flare(c,x,y,r,color,power){
 const f=c.createRadialGradient(x,y,0,x,y,r);
 f.addColorStop(0,color);f.addColorStop(.28,color+'76');f.addColorStop(1,color+'00');
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=power;
 c.fillStyle=f;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
}
function build(id,p,night,close,low){
 const sheet=document.createElement('canvas'),k=low?1:1.45;
 sheet.width=round(width*k);sheet.height=round(height*k);
 const g=sheet.getContext('2d'),rand=rng(id),pulses=[];
 let rotor=null,kiln=null,hoist=null;
 g.scale(sheet.width/width,sheet.height/height);g.translate(0,height);
 g.lineCap='round';g.lineJoin='round';
 const area=p.name,ice=area==='ice',heat=area==='foundry',drain=area==='drain',
       dying=area==='eclipse',rain=area==='rain',roots=area==='orchard',
       market=area==='bazaar',port=area==='tide',dawn=area==='dawn';
 const lit=ice?'#bdf5fe':drain?'#bcdb67':heat?'#ffa338':dying?'#dcc5ff':rain?'#b2d3b6':market?'#ffba60':p.bounce;
 const rim=ice?'#85acb5':drain?'#7a964e':rain?'#868876':dying?'#867b86':copper;
 const paint=ice?'#334c61':drain?'#344332':rain?'#3a4643':dying?'#342b3d':rust;
 // Occlusion belongs to the current room. Inspect the silhouettes of the
 // generated buildings and lamp posts only when preparing its copperplate.
 const blocked=[],room=Q4.R,kx=width/(room.x1-room.x0);
 for(const b of typeof buildings==='undefined'?[]:buildings){
  if(b.lw||b.sgActor||b.y>room.y0+260)continue;
  const pole=b.kind==='lamp'||b.kind==='demLight';
  const h=pole?155:(G.Q4KHOI?.visualHeight?.(b)||b.h||0);
  if(h-(b.y-room.y0)*.52<68)continue;
  const pos=(b.x-room.x0+(b.y-room.y0)*.15)*kx;
  blocked.push([pos-(pole?9:15),pos+(pole?24:((b.w||0)+(b.d||0)*.15)*kx+19)]);
 }
 // Fit the station name to the nearest clear stretch. It may slide along the
 // service cable, but never moves any collision, prop or interactive marker.
 function fit(x,r,left,right,exclude=[]){
  let best=x,score=Infinity;
  for(let u=left;u<=right;u+=3){
   let cost=Math.abs(u-x);
   for(const [a,b] of blocked)cost+=max(0,min(u+r,b)-max(u-r,a))*42;
   for(const [a,b] of exclude)cost+=max(0,min(u+r,b)-max(u-r,a))*12;
   if(cost<score){score=cost;best=u}
  }
  return best
 }
 function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function dot(x,y,r,col,ry=r){
  g.beginPath();g.ellipse(x,y,r,ry,0,0,tau);g.fillStyle=col;g.fill();
 }
 function draw(s,col,n=0,outline=ink){
  if(col){g.fillStyle=col;g.fill(s)}
  if(n){g.strokeStyle=outline;g.lineWidth=n;g.stroke(s)}
 }
 function poly(a,col,n=0,line=ink){
  g.beginPath();g.moveTo(a[0],a[1]);
  for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
  if(col){g.closePath();g.fillStyle=col;g.fill()}
  if(n){g.strokeStyle=line;g.lineWidth=n;g.stroke()}
 }
 const line=(x,y,u,v,n=1,col=ink)=>poly([x,y,u,v],null,n,col);
 function bolt(x,y,s=1){
  dot(x,y,s*2,ink);dot(x-.4*s,y-.5*s,1.3*s,rim);dot(x-.8*s,y-.9*s,.65*s,gold)
 }
 // A seam of hot enamel and a ragged dark underside, on every bend.
 function duct(s,n,skin=paint,wear=rim){
  draw(s,null,n+3,ink);draw(s,null,n,skin);
  g.save();g.translate(0,n*.31);draw(s,null,n*.38,'#130e0aca');
  g.translate(0,-n*.59);draw(s,null,n*.2,wear);
  g.setLineDash([6,2,16,4,2,18]);draw(s,null,.85,'#f2ce8cac');g.restore();
 }
 function glow(x,y,r,col=lit,amount=.46){
  flare(g,x,y,r,col,amount);
  pulses.push([x,y,r,col,rand()*tau]);
 }
 function ribs(x,y,side,n=5){
  g.save();g.translate(x,y);g.scale(side,1);
  for(let i=0;i<n;i++){
   const yy=-i*9,dx=42-i*5;
   const s=new Path2D();s.moveTo(0,yy+13);s.bezierCurveTo(16,yy+4,dx-2,yy+4,dx+9,yy-24);
   s.quadraticCurveTo(dx-1,yy+17,0,yy+23);s.closePath();draw(s,'#ae8950',2.4);
   const edge=new Path2D();edge.moveTo(1,yy+15);edge.quadraticCurveTo(dx,yy+3,dx+7,yy-19);draw(edge,null,1.4,'#eec875');
   for(let j=3;j<dx*.77;j+=3)line(j,yy+14-j*.33,j+3,yy+20-j*.34,.8,'#311d0b9c');
  }g.restore()
 }
 function iron(x,y,h,w){
  rect(x-w/2-2,y,w+4,h,ink);rect(x-w/2,y+2,w,h-3,coal);
  rect(x-w/2+1,y+2,2,h-4,rim);rect(x+w/2-4,y+1,1,h-2,paint);
  for(let u=9;u<h-7;u+=37){
   rect(x-w/2-4,y+u,w+8,9,ink);rect(x-w/2-2,y+u+2,w+4,4,paint);
   rect(x-w/2-2,y+u+1,w+4,1,rim);bolt(x-2,y+u+4,.76)
  }
 }
 // A riveted circular housing. Recesses, fins and the centre are separate.
 function chamber(x,y,r,type){
  g.save();g.translate(x,y);g.scale(r/50,r/50);
  const colour=type==='oven'?'#ff7c27':type==='ice'?'#9fdff2':type==='vent'?'#7fc961':'#9abf65';
  for(const [rad,colour] of [[54,ink],[51,rim],[49,'#422918'],[47,coal],[40,rim],[38,ink]])dot(0,0,rad,colour);
  for(let i=0;i<24;i++){
   g.rotate(tau/24);
   if(i%3===0){rect(-4,-56,8,9,ink);rect(-3,-55,6,3,rim);bolt(0,-44,1.4)}
   else{line(0,-48,0,-41,2,ink);line(1,-48,1,-44,.8,rim)}
  }
  if(type==='oven'){
   kiln={x,y};
   dot(0,0,35,'#722309');
   for(let i=-4;i<=4;i++){
    const x=7*i,h=34*Math.sqrt(1-x*x/1156);
    rect(x-2,-h,4,h*2,colour);rect(x-1,-h*.35,2,h,'#ffe488')
   }
   for(let i=-2;i<=2;i++)line(-29,i*9,29,i*9,2.4,ink);
  }else if(type==='ice'||type==='vent'){
   rotor={x,y,r:r*.684};
   dot(0,0,35,type==='ice'?'#305462':'#2d4431');
   for(let i=0;i<9;i++){
    g.rotate(tau/9);
    const s=new Path2D('M-4 -7 C-14 -14 -13 -28 -9 -32 L7 -33 Q-1 -19 6 -8Z');
    draw(s,coal,1.6);draw(new Path2D('M-9 -31 Q-14 -16 -5 -9'),null,1.5,colour)
   }
   dot(0,0,11,ink);dot(0,0,8,rim);dot(0,0,6,coal);bolt(0,0,2)
  }else{
   for(let d of [-1,1]){
    g.save();g.scale(1,d);
    for(let i=-3;i<=3;i++){
     const h=34-i*i*1.75,x=i*9;
     poly([x-4,-h,x+4,-h,x,-h+8+rand()*8],gold,1.25)
    }g.restore()
   }
   const lid=new Path2D('M-33 1 Q-4 -28 33 0 Q-3 29 -33 1Z');
   draw(lid,'#627239',2,'#b7c861');dot(0,0,12,'#afd45f');dot(0,0,5,ink,13);dot(-5,-5,2.8,'#ffefb6');
  }
  g.restore();glow(x,y,r*1.9,colour,type==='oven' ? .61 : .26);
 }
 function icicles(x,y,w){
  for(let i=x;i<x+w;){
   const d=4+rand()*10,h=6+rand()*39;
   poly([i,y,i+d,y-1,i+d*.3,y+h],i%2<1?'#79a6b2d4':'#487389db',.8,'#16343d');
   line(i+.6,y,i+d*.3,y+h*.75,1.1,'#d2f9ff');
   i+=d+.7
  }
 }
 // The same retaining bracket takes a street plaque, an alarm bell or a kiln number.
 function plaque(x,y,label,exclude){
  const text=label.toLocaleUpperCase('vi');
  g.save();
  g.textBaseline='middle';g.textAlign='center';g.font=G.V10Ink.titleFont(17);
  const a=min(104,max(42,g.measureText(text).width*.52+10)),h=16;
  x=fit(x,a+3,64+a,width-65-a,exclude);
  if(rotor&&Math.abs(rotor.x-x)<a+rotor.r+12)rotor=null;
  g.translate(x,y);g.rotate((rand()-.45)*.07);
  // Bracket above the sign, with a return post so it never hangs in mid-air.
  const side=x<512?-1:1,u=side*(a+9);
  line(u,-45,u,3-y,6);line(u-1,-44,u-1,3-y,1.6,rim);
  line(u,-29,side*(a-15),-41,3);line(u,-41,-u,-41,4);line(u,-42,-u,-42,1,rim);
  for(const i of [-1,1]){line(i*(a-12),0,i*(a-12),-41,3);line(i*(a-12)+1,0,i*(a-12)+1,-41,1,rim)}
  const shape=[-a-2,-h+4, -a+3,-h, a-4,-h, a+1,-h+6, a,h-3, a-5,h, -a+5,h, -a,h-6];
  poly(shape,ink,4);poly(shape,paint,1.1,rim);
  rect(-a+3,-h+2,a*2-6,2*h-4,heat?'#3c1a0a':drain?'#19251d':market?'#761f0e':'#111a18');
  for(let i=0;i<55;i++){
   const u=rand()*2*a-a,v=rand()*26-13;
   rect(u,v,rand()*7,.5,'#ecba6b36')
  }
  for(const i of [-1,1]){bolt(i*(a-4),-10,.75);bolt(i*(a-4),10,.75)}
  g.shadowColor='transparent';g.fillStyle=heat?'#ffaf56':'#efc989';g.fillText(text,0,0,a*2-15);
  g.restore()
 }
 function shadeTree(x,y,n,dir=1){
  g.save();g.translate(x,y);g.scale(dir,1);
  for(let i=0;i<n;i++){
   const h=24+rand()*63,w=30+rand()*61;
   const stem=new Path2D();stem.moveTo(0,0);stem.bezierCurveTo(-4,-h,w,-34,w,-h);
   draw(stem,null,2+rand()*4,ink);
   for(let j=0;j<16;j++){
    const dx=w+rand()*44-22,dy=-h+rand()*23-12;
    poly([dx,dy,dx+6,dy-8,dx+15,dy-8,dx+8,dy-1],j%3?'#283322':'#6e783c',1.1)
   }
   if(i%2){line(w,-h,w,-h+44,1.5);dot(w,-h+42,4,'#c14c26',7);dot(w-1,-h+40,1.5,gold,4)}
  }
  g.restore();
 }
 // Upper wires continue past the crop. The drip line stays outside the floor.
 const anchor=fit(round(72+rand()*66),33,71,205),end=fit(round(840+rand()*105),32,801,950),mid=round(370+rand()*172);
 const socket=round(305+rand()*95);
 const title=typeof Q4_THEMES==='undefined'?'444':Q4_THEMES[id]?.name||'444';
 const sheltered=close&&(dying||roots);
 if(!sheltered){
  const rail=new Path2D();rail.moveTo(-10,-145);rail.bezierCurveTo(130,-103,355,-241,mid,-153);
  rail.bezierCurveTo(mid+104,-76,746,-199,1050,-157);
  for(let j=0;j<3;j++){g.save();g.translate(0,j*5);draw(rail,null,j?1:2.6,ink);g.restore()}
  iron(anchor,-202,205,13);
  line(anchor-34,-174,anchor+50,-174,7);line(anchor-34,-177,anchor+50,-177,1,rim);
  for(let i=-1;i<3;i++)iron(anchor-21+i*14,-188,11,4);
  iron(end,-155,157,10);
 }
 if(heat||drain||ice){
  const left=15+fit(round(89+rand()*57),54,89,240);
  const large=new Path2D();large.moveTo(-20,-13);large.lineTo(left-47,-13);large.quadraticCurveTo(left-20,-13,left-20,-48);
  large.lineTo(left-20,-71);large.quadraticCurveTo(left-20,-117,left+28,-117);
  large.lineTo(mid-93,-117);large.bezierCurveTo(mid-34,-117,mid-85,-27,mid,-27);
  large.lineTo(668,-27);large.quadraticCurveTo(720,-27,720,-72);large.lineTo(720,-87);large.quadraticCurveTo(720,-119,755,-119);large.lineTo(1054,-119);
  duct(large,16,ice?'#426574':heat?'#722014':'#743420');
  for(let i=0;i<4;i++){const x=left+42+i*28;rect(x,-130,9,26,ink);rect(x+1,-126,6,18,rim);bolt(x+4,-116)}
  chamber(left-15,-68,drain?55:49,heat?'oven':ice?'ice':'vent');
  if(ice){icicles(left+25,-109,146);icicles(737,-110,252);icicles(left-62,-33,91)}
  if(drain){
   for(let i=0;i<34;i++){const x=754+rand()*269;line(x,-111,x-rand()*5,-105+rand()*60,1+rand()*3,i%3?'#25462a':'#597133')}
   for(let j=0;j<5;j++){const x=526+j*23;iron(x,-165+j*7,137-j*7,10);rect(x-2,-129+j*6,4,38,lit);glow(x,-109+j*6,24,lit,.16)}
  }
  if(heat){
   for(let i=0;i<6;i++){
    const x=490+i*21,y= -102-rand()*54;
    iron(x,y,-y-34,17);rect(x-4,y+7,8,2,lit);rect(x-2,y+21,4,-y-64,'#942610');
    for(let n=0;n<4;n++)rect(x-5,-51-n*11,10,2,lit)
   }
   glow(549,-62,116,'#ff7024',.45);
   for(let i=0;i<67;i++)rect(465+rand()*199,-124+rand()*92,1.3,2.2,'#ffae42ad')
  }
  for(let i=0;i<2;i++)ribs(end,-57,i?1:-1,5);
  chamber(end,-73,28,'eye');
  plaque(socket,-103,title,[[left-71,left+43],[end-53,end+53],[466,631]])
 }else if(market){
  for(let i=0;i<2;i++){
   const x=i?673:anchor-57,w=i?297:254;
   iron(x+6,-132,137,8);iron(x+w-8,-133,136,8);
   line(x,-120,x+w,-120,5);
   for(let j=0;j<13;j++){
    const a=x+j*w/13,b=a+w/13+1,h=7*sin(j/13*PI),tone=j%3?'#8e281a':'#b89b5a';
    poly([a,-118,b,-118,b+10,-91+h,a+9,-90+h],tone,1.6);
    poly([a+9,-91+h,b+9,-91+h,b+10,-81+h,a+16,-76+h,a+9,-79+h],tone,1.6);
    line(a+3,-116,a+12,-93+h,1.2,'#efd18089')
   }
   for(let j=1;j<6;j++){
    const u=x+w*j/6,v=-53+sin(j)*7;
    line(u,-80,u,v,1.5);dot(u,v,8,ink,12);dot(u,v,6,j%2?'#d64417':lit,10);
    line(u,v-8,u,v+9,1.6,gold);glow(u,v,35,j%2?'#ff5325':lit,.55)
   }
  }
  chamber(anchor,-132,25,'eye');plaque(anchor+125,-133,title,[[anchor-28,anchor+28]])
 }else if(port){
  const x=anchor;
  for(const side of [-1,1])line(x+side*33,2,x+side*6,-190,8);
  for(let j=0;j<6;j++){
   const d=6+j*4,v=-187+j*30;line(x-d,v,x+d+4,v+30,3);line(x+d,v,x-d-4,v+30,3,rim);
  }
  poly([x-53,-122,x+244,-199,x+242,-180,x-45,-104],coal,3);
  for(let i=0;i<12;i++){const u=x-47+i*24,v= -121-i*6;line(u,v,u+20,v+10,2.6,rim)}
  line(x+2,-210,x+244,-199,2);line(x-48,-120,x+2,-210,3);
  hoist={x:x+215,y:-177};
  chamber(x,-110,33,'eye');plaque(x+114,-85,title,[[x-36,x+36],[x+182,x+246]])
 }else if(dying||roots){
  for(const side of [-1,1]){
   const x=side===1?anchor:end;
   if(roots){shadeTree(x,-65,7,side);shadeTree(x+side*42,-38,6,-side)}
   g.save();g.translate(x,0);g.scale(side,1);
   for(let j=0;j<5;j++){
    const v=new Path2D();v.moveTo(j*24,19);v.bezierCurveTo(-33,-104,87,-35,12-j*14,-186+j*7);
    v.quadraticCurveTo(-18-j*18,-211+j*8,-245,-213+j*14);
    duct(v,9-j,roots?'#4c3921':paint)
   }
   // The church and tree stay clear in the middle. Only the culverts at
   // either edge carry the hanging brass chimes.
   for(let j=0;j<4;j++){
    const u=-7+j*16,v=-164+sin(j)*12;
    line(u,-194+j*4,u,v,1.4,ink);
    poly([u-3,v,u+3,v,u+5,v+10,u-5,v+10],rim,1.3);
    line(u,v+10,u,v+15,1.7,gold);
   }
   ribs(50,-75,1,7);g.restore();chamber(x,-108,25,'eye')
  }
 }else{
  if(dawn||rain){
   const x=mid+23;
   if(dawn&&!night){
    const sun=x+76;
    g.save();g.globalAlpha=.69;
    dot(sun,-158,44,'#fdec91');flare(g,sun,-158,103,'#f7ae50',.48);
    for(let i=0;i<38;i++){
     const v=rand()*81-40,w=Math.sqrt(44*44-v*v);
     line(sun-w,-158+v,sun+w,-158+v,rand()*1.6,'#823c2369')
    }g.restore()
   }
   for(const d of [-1,1])line(x,-239,x+d*33,5,5);
   for(let i=0;i<8;i++){const w=i*4;line(x-w,-238+i*30,x+w+4,-208+i*30,2.5);line(x+w,-238+i*30,x-w-4,-208+i*30,2,paint)}
   for(let j=0;j<5;j++)line(x-14-j*5,-222+j*11,x+14+j*5,-222+j*11,3);
   glow(x,-237,25,'#ff462a',.55);dot(x,-237,2,'#f88848');
   if(rain){
    for(let i=0;i<190;i++){
    const u=rand()*width,v=-rand()*245;line(u,v,u-4,v+15,.9,'#b1cbc838')
    }
    for(let j=0;j<3;j++){
     const lead=new Path2D();lead.moveTo(0,-208+j*11);lead.quadraticCurveTo(x*.5,-5-j*49,x,-166+j*7);
     lead.quadraticCurveTo(721,-40-j*28,width,-236+j*14);draw(lead,null,j?1.4:3,ink)
    }
   }
  }else shadeTree(end,-20,6,-1);
  // A pair of the neighbourhood's tin loudspeakers welded onto a common spine.
  g.save();g.translate(anchor,-120);
  for(let d of [-1,1]){
   g.save();g.scale(d,1);g.rotate(d===1 ? .18 : -.28);
   poly([0,-11,18,-11,55,-23,55,23,16,9,0,9],paint,2.6);
   line(8,-8,54,-20,2,rim);line(8,6,56,18,3,'#100e09a8');
   dot(55,0,11,ink,25);dot(55,0,9,rim,23);dot(55,0,7,coal,20);dot(53,0,4,ink,11);
   g.restore()
  }g.restore();
  chamber(anchor,-117,24,'eye');
  const trunk=new Path2D();trunk.moveTo(-10,-43);trunk.bezierCurveTo(175,-66,137,-3,249,-51);trunk.bezierCurveTo(340,-92,329,-20,451,-23);
  trunk.bezierCurveTo(610,-27,654,-39,737,-29);trunk.quadraticCurveTo(end,-14,end,-89);trunk.quadraticCurveTo(end,-111,1041,-103);
  duct(trunk,8);
  ribs(end,-72,-1,5);ribs(end,-72,1,5);
  plaque(anchor+154,-100,title,[[anchor-67,anchor+68],[end-52,end+52],...((rain||dawn)?[[mid-14,mid+60]]:[])])
 }
 // Chừa khoảng thở quanh biển hiệu, đẩy hậu cảnh bằng bóng mái.
 g.globalCompositeOperation='source-atop';
 const dusk=g.createLinearGradient(0,-height,0,0);
 dusk.addColorStop(0,'#e3bc7015');dusk.addColorStop(.58,'#261e1000');dusk.addColorStop(1,'#100e0a49');
 rect(0,-height,width,height,dusk);
 if(night)rect(0,-height,width,height,'#0618263d');
 g.globalCompositeOperation='destination-in';
 const edge=g.createLinearGradient(0,0,width,0);
 for(const [t,color] of [[0,'#0000'],[.054,'#000'],[.946,'#000'],[1,'#0000']])edge.addColorStop(t,color);
 rect(0,-height,width,height,edge);
 stats.bakes++;return {sheet,pulses,rotor,kiln,hoist};
}
// Use the baked blades and their engraved marks. Only the hub turns, and
// every moving part stops with the room. No timers, frame requests or input.
// The trolley rolls on the angled boom. The two cables keep a fixed
// spacing. Small pendulum lag follows acceleration, not camera movement.
function cargo(c,m,t){
 const along=sin(t*.81)*11;
 c.save();c.translate(m.x+along,m.y-along*.26);
 c.fillStyle=ink;c.fillRect(-9,-8,18,12);c.fillStyle=copper;c.fillRect(-7,-5,14,6);
 c.rotate(.073*sin(t*.81-.5)+.027*sin(t*2.24));
 const len=89+16*sin(t*1.27);
 c.fillStyle=ink;c.fillRect(-5,0,2,len);c.fillRect(4,0,2,len);
 c.translate(0,len);
 c.beginPath();c.moveTo(0,-2);c.bezierCurveTo(0,17,-16,17,-9,30);c.quadraticCurveTo(2,42,12,22);
 c.lineCap='round';c.lineWidth=9;c.strokeStyle=ink;c.stroke();c.lineWidth=5;c.strokeStyle=copper;c.stroke();
 c.lineWidth=1.1;c.strokeStyle=gold;c.stroke();
 c.fillStyle=ink;c.fillRect(-10,-8,20,14);
 c.fillStyle=rust;c.fillRect(-8,-6,16,10);c.fillStyle=gold;c.fillRect(-5,-5,4,8);c.fillRect(2,-5,3,8);
 c.restore()
}
function animate(c,plate,t,low){
 const {sheet,pulses,rotor,kiln}=plate;
 if(rotor){
  const {x,y,r}=rotor,scaleX=sheet.width/width,scaleY=sheet.height/height;
  c.save();c.translate(x,y);c.rotate((t*.93+.11*sin(t*1.85))%tau);
  c.beginPath();c.arc(0,0,r,0,tau);c.clip();
  c.drawImage(sheet,(x-r)*scaleX,(y-r+height)*scaleY,2*r*scaleX,2*r*scaleY,-r,-r,2*r,2*r);
  c.restore()
 }
 if(kiln){
  const {x,y}=kiln;
  for(let j=0;j<12;j++){
   const a=(j*.618034+t*(.36+.04*(j%4)))%1;
   c.fillStyle=j%2?'#ffa439aa':'#fff19cbb';
   c.fillRect(x+sin(j*8.37)*23+sin(t+j)*a*14,y-17-a*74,1.5,4*(1-a))
  }
 }
 if(low)return;
 for(const [x,y,r,col,offset] of pulses){
  flare(c,x,y,min(-y,r*.83),col,.11+.1*sin(t*2.1+offset))
 }
}
function show(){
 const state=world.current;
 if(!state||typeof Q4==='undefined'||Q4.spec?.theme!==state.id||!Q4.R)return;
 const {x0,y0,x1}=Q4.R,a=pr(x0,y0),b=pr(x1,y0);
 if(max(a[1],b[1])<0||min(a[1],b[1])>VH+height)return;
 const close=!!G.QClose99?.active,night=state.light==='night';
 if(!last||last.room!==Q4.R||last.id!==state.id||last.zone!==state.zone||last.close!==close||last.night!==night){
  G.Q37Nha?.(last?.sheet);
  last={room:Q4.R,id:state.id,zone:state.zone,close,night,...build(state.id,state.palette,night,close,state.low)};
 }
 const span=b[0]-a[0],scale=span/width;
 ctx.save();
 try{
  ctx.transform(scale,(b[1]-a[1])/width,0,min(1.16,max(.8,scale)),a[0],a[1]);
  ctx.imageSmoothingEnabled=true;
  ctx.globalAlpha*=close ? .78 : .96;
  ctx.drawImage(last.sheet,0,-height,width,height);
  const moving=!state.reduce&&!document.hidden&&typeof areaTime==='number';
  const t=moving?Math.floor(areaTime*24)/24:0;
  if(last.hoist)cargo(ctx,last.hoist,t);
  if(moving)animate(ctx,last,t,state.low);
  stats.painted++;
 }finally{ctx.restore()}
}
// The existing rail, warnings, actor queue, damage labels and HUD still paint
// after this. Art ends at the world-space horizon, never on the walkable mesh.
const rail=street.rail;
street.rail=function(){
 if(!disabled){
  try{show()}catch(e){disabled=true;stats.faults++;console.warn('Quận 444 • Tắt lớp máy ở bờ sau',e)}
 }
 return rail.apply(this,arguments)
};
G.V10Districts=Object.freeze({get stats(){return {...stats}}});
})();
