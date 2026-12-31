// QUẬN 444 · 10.14 · Cư dân giấy dó. All sizes relative to the boot contact.
// The old hub, quay, streets and inventory portraits use the same drawing rig.
(()=>{
 'use strict';
 const G=globalThis, TAU=2*Math.PI, {sin,cos}=Math;
 const ink='#140f0e', tar='#211c1b', paper='#f1dfb2', brass='#d7a459', wood='#704330',
  kelp='#617056', clay='#b3472d', ash='#53565a', old='#c0ab8b', dark='#29251f';
 // silhouette (outer rain cape, apron, bent pack, cut-off overalls, child),
 // cloth, hair, headdress, prop, expression. Numeric order belongs to both hubs.
 const profiles=[
 ['cape',kelp,tar,'driver','tab','moustache'],
 ['apron','#863d35',tar,'bun','rice','smile'],
 ['pack',ash,old,'lens','key','beard'],
 ['cape','#9a3e2a',ink,'crest','blade','wrap'],
 ['coat','#696766',old,'visor','blade','wrap'],
 ['pack','#777249',old,'leaf','scrap','specs'],
 ['kid',kelp,tar,'tuft','toy','smile'],
 ['coat','#af7a34',tar,'phones','radio','specs'],
 ['coat','#506168',ink,'tuft','key','stern'],
 ['pack','#825e42',old,'cap','tape','beard'],
 ['apron','#50654d',tar,'leaf','broom','stern'],
 ['cape','#b47824',tar,'hood','letter','smile'],
 ['kid','#854434',ink,'bow','toy','smile'],
 ['cape','#4b4d56',ink,'hood','blade','wrap'],
 ['pack','#825626',ink,'visor','scrap','stern'],
 ['coat','#425f54',tar,'hood','radio','specs'],
 ['cape','#645341',ink,'cap','blade','wrap'],
 ['apron','#7d7545',tar,'bun','rice','smile'],
 ['coat','#67493b',tar,'bun','key','smile'],
 ['coat','#893825',tar,'crest','radio','red'],
 ['pack','#896144',old,'cap','scrap','moustache'],
 ['coat','#716e44',tar,'driver','radio','smile'],
 ['pack','#89432f',old,'tuft','bell','beard'],
 ['coat','#546c68',ink,'crest','radio','specs'],
 ['cape',ash,ink,'cap','tab','stern'],
 ['cape','#704636',ink,'tuft','tape','stern'],
 ['pack','#788048',old,'leaf','herb','smile'],
 ['apron','#a84b2c',tar,'bow','tab','stern'],
 ['coat','#6e775a',ink,'phones','radio','stern'],
 ['apron','#814438',old,'bun','tab','specs'],
 ['coat','#966831',ink,'bow','blade','amber'],
 ['cape','#976a39',tar,'driver','key','stern'],
 ['cape','#474b3e',tar,'hood','bell','specs'],
 ['apron','#563c37',ink,'hood','bell','smile'],
 ['coat','#3d5851',tar,'diver','radio','wrap'],
 ['coat','#946e3c',old,'lens','tape','specs'],
 ['kid','#793721',ink,'crest','bell','smile'],
 ['apron','#5d6e54',tar,'leaf','herb','smile'],
 ['coat','#874438',ink,'bun','bell','red']
 ];
 // 11.6 · Bà Tư ở Hẻm Trên Cao: vẫn là bà bán xôi (17), đội nón lá, tay không. Không nằm trong danh sách cư dân ngẫu nhiên.
 const COUNT=profiles.length;
 profiles[57]=['apron','#7d7545',tar,'leaf','','smile'];
 // Six named passengers share the street rig, ink, pose cache and reflections.
 // Keep the ambient pool and the permanent quest actors at their original IDs.
 profiles[58]=['apron','#426c65',old,'leaf','letter','specs'];
 profiles[59]=['pack','#a15135',tar,'lens','key','moustache'];
 profiles[60]=['coat','#69608a',ink,'phones','tape','smile'];
 profiles[61]=['cape','#a07b32',old,'cap','bell','beard'];
 profiles[62]=['pack','#5c7141',tar,'bun','herb','smile'];
 profiles[63]=['coat','#81483b',ink,'diver','radio','wrap'];
 const actorIds={'chu-bay':0,'co-tu':1,'ong-sau':2,hoa:3,bac:4,'ba-ve-chai':5,'be-ti':6,'anh-dai':7,muc:13,ket:14,reu:15,'khong-so':16};
 const ghost=[1,0,8,12,9,10];
 ghost.forEach((i,n)=>actorIds['g444-'+n]=i);
 const portraitIds={bay:0,ba:17,tin:7,vy:18,mai:19,nam:20,lien:21,phuc:22,an:23,hai:24,binh:25,tam:26,ngoc:27,khoa:28,sen:29,han:30,thai:31,minh:32};
 const alleys=[27,9,12,24,33,11,0,35,37,38,34,31,29,36,7,16,5,6,32,1];
 // One fixed block impression across cloth, iron and skin. Its coordinates
 // belong to the joint so a paused puppet and its reflection keep their grain.
 let tooth;
 function printGrain(c){
  if(tooth)return tooth;
  const cv=document.createElement('canvas');cv.width=cv.height=86;
  const b=cv.getContext('2d');b.scale(2,2);
  let seed=444;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<231;i++){
   const x=43*rnd(),y=43*rnd(),n=rnd()**9*8;
   b.beginPath();b.moveTo(x,y);b.lineTo(x+1+n,y-n*.81);
   b.lineWidth=.5+rnd()*.87;b.strokeStyle=i%3?'#11070661':'#f9c78258';b.stroke()
  }
  tooth=c.createPattern(cv,'repeat');tooth.setTransform?.(new DOMMatrix([.5,0,0,.5,0,0]));return tooth
 }
 function painter(c,id,phase,state,blink){
  const [shape,color,hair,hat,prop,look]=profiles[id];
  const kid=shape==='kid',stoop=shape==='pack',dress=shape==='apron',cape=shape==='cape';
  const skin=id%5===2?'#ce9461':id%3===1?'#f1c592':'#e6ae7e';
  const cut=(fill,width,...pts)=>{
   c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
   if(fill){c.closePath();c.fillStyle=fill;c.fill();if(width&&fill!==ink){c.fillStyle=printGrain(c);c.fill()}}
   if(width){
    c.strokeStyle=ink;c.lineWidth=width;c.stroke();
    // Deliberately broken dry-brush edge on the long cuts.
    if(width>2&&pts.length>12){
     c.beginPath();
     for(let j=0;j+3<pts.length;j+=4){
      let x=pts[j],y=pts[j+1],dx=pts[j+2]-x,dy=pts[j+3]-y;
      c.moveTo(x+.8,y-1.8);c.lineTo(x+dx*.74-.2,y+dy*.72-1.9)
     }
     c.strokeStyle='#f5b9778a';c.lineWidth=.68;c.stroke()
    }
   }
  };
  const p=(col,...a)=>cut(col,3,...a),f=(col,...a)=>cut(col,0,...a);
  const l=(col,w,...a)=>{
   c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
   c.strokeStyle=col;c.lineWidth=w;c.stroke()
  };
  const e=(x,y,rx,ry,col,w=0)=>{
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=col;c.fill();
   if(w){c.lineWidth=w;c.strokeStyle=ink;c.stroke()}
  };
  const hatch=(x,y,dx,dy,n,w=1.3,col='#1a1513c9',d=3.2)=>{
   for(let i=0;i<n;i++){let a=y+i*d;l(col,w,x+(i%2),a,x+dx+(i%3),a+dy+sin(i))}
  };
  const pin=(x,y)=>{e(x,y,3.1,3.1,wood,1.6);e(x+1,y-1,1.6,1.6,brass)};
  const joint=(x,y,r,fn)=>{c.save();c.translate(x,y);c.rotate(r);fn();c.restore()};
  const up=state==='hold'||state==='warm'||state==='nhin',ngoi=state==='ngoi'||state==='ngoimo',walking=state==='walk',injured=state==='hurt',working=state==='attack',fall=state==='down';
  const swing=walking?sin(phase):0, idle=cos(phase), fuss=working?.5-.5*idle:0;
  const bob=walking?3.8*Math.abs(swing):.95*(1+idle);
  const bend=injured?-.25:working?.12*fuss:0;
  c.lineJoin='round';c.lineCap='round';
  if(fall){c.scale(.85,.84);c.translate(-82,-51);c.rotate(1.45)}
  // Alternating shins with a planted heel. The torso leans independently.
  function leg(sign){
   const s=swing*sign,up=walking?Math.max(0,cos(phase)*sign)*10:0;
   const x=sign*10+s*16,foot=-12-up,knee=sign*9+s*10+up*.92;
   const dx=sign*8,hip=-63+bob,shade=sign===1?'#37302a':'#534438';
   p(shade,dx-10,hip,dx+11,hip-3,knee+8,-36-up*.55,knee+5,-31-up*.52,x+6,foot,x-8,foot,knee-8,-33-up*.52);
   f('#191817',dx-9,hip+3,dx+4,hip+6,knee-4,-34-up*.5,x,foot,x-7,foot,knee-7,-34-up*.5);
   hatch(knee-6,-41-up*.5,11,-3,3,1,'#af886a');
   joint(x,-up,0,()=>{
    p('#47332a',-9,-20,5,-19,7,-11,16,-7,17,-2,1,-2,0,-4,-2,-2,-11,-2,-9,-11);
    f(ink,-9,-15,-4,-9,-5,-6,14,-6,15,-3,-10,-3);
    l('#cfa374',1.7,4,-10,9,-9,13,-7);l(brass,1,-8,-17,3,-16);
    hatch(-3,-16,6,-1,3,1.2,'#ad8669',2.8)
   })
  }
  // Ngồi ghế thấp: đùi đưa ra trước, cẳng chân thả xuống. Phần thân hạ theo.
  if(ngoi){
   p('#3b332b',2,-40,34,-38,40,-30,34,-14,31,-6,22,-6,24,-22,0,-22);p('#47332a',20,-9,32,-9,44,-4,45,0,19,0);
   c.translate(0,27);
  }else{leg(1);leg(-1)}
  joint(0,-64+bob,bend,()=>{
   c.translate(0,64);
   if(stoop||dress)c.scale(stoop?1.08:1.065,stoop?.974:1);
   // Belt bag, valved scrap basket, antenna and soldered tin pack.
   if(stoop||prop==='radio'||prop==='key'||prop==='scrap'||kid){
    const bx=stoop?-32:-23;
    joint(bx,-83,.11-.049*swing,()=>{
     if(prop==='radio'){
      l(ink,3,-3,-25,-10,-70);e(-10,-70,3,3,brass,2);
      l(brass,1.4,-8,-56,-5,-30);
      p(wood,-20,-34,-5,-37,-3,-27,-18,-26)
     }
     if(prop==='scrap'){
      for(let i=0;i<3;i++){const y=-35-(i===1?12:i*2),x=-10+i*7;
       p(i===1?kelp:wood,x,y,x+5,y-1,x+6,y+8,x+10,y+13,x+11,-10,x-5,-10,x-5,y+13,x,y+8);
       l(brass,2,x,y+2,x+4,y+1)}
     }
     p(kid?clay:wood,-12,-27,12,-31,14,11,7,25,-10,21,-15,12);
     p(kid?'#7d3024':'#593e27',-16,-28,9,-31,10,-17,-13,-13);
     l(brass,2,-13,-25,-5,-27);hatch(-12,-9,14,-4,6);
     if(prop==='key'||prop==='radio'||prop==='tape'){
      e(-7,-6,9,11,brass,2.6);e(-6,-5,6,8,ash,1.7);l(ink,2,-7,0,-8,-10);
      if(prop==='key')l(ink,4,-9,-15,-5,-37,-13,-37)
     }
     pin(-6,13)
    })
   }
   // Far sleeve. Its lag mirrors the near arm, never the leading foot.
   if(up){
    p(dark,8,-112,20,-116,29,-140,25,-168,14,-167,16,-142);
    p(skin,13,-165,26,-166,27,-176,12,-176);
   }else joint(16,-110,-.44*swing-.12,()=>{
    p(dark,-5,0,7,-3,11,18,7,41,-6,40,-10,20);
    e(2,42,7,9,wood,2.7);l('#b28b55',1.5,-5,31,7,33)
   });
   if(prop==='blade'){
    p(ash,-14,-90,-39,-124,-34,-127,-51,-135,-45,-114,-41,-119,-19,-74);
    l(old,1,-40,-123,-49,-133);
   }
   // Crooked shoulders, deep black lapels and the unprinted slivers on seams.
   const hip=stoop?29:dress?31:kid?20:23;
   p(color,-20,-111,-14,-120,3,-126,18,-120,22,-108,19,-90,hip,-61,hip-6,-58,hip+1,-53,6,-55,-7,-50,-hip,-57,-hip+4,-79,-24,-98);
   f('#100f0db0',-20,-110,-1,-112,-9,-94,-3,-75,-14,-65,-2,-54,-hip+1,-58,-hip+5,-78);
   f('#15100f8c',19,-95,17,-77,24,-62,4,-70);
   l('#ecc889',1.7,6,-116,8,-96,10,-85);
   l(ink,2.3,4,-114,6,-100,9,-74,5,-65);
   for(let y=-99;y<=-78;y+=10)e(12,y,1.9,2,brass,1);
   hatch(-15,-90,15,-6,6);hatch(15,-67,7,-4,3);
   if(dress){
    p(id===10?'#64533e':'#d3b17a',-10,-114,-5,-115,-2,-101,10,-102,11,-113,16,-114,16,-96,21,-81,29,-48,4,-46,-21,-44,-15,-79,-11,-97);
    f('#805031',-10,-99,-5,-90,-8,-59,-4,-47,-21,-45,-14,-77);
    hatch(-16,-57,13,-5,4);l(ink,2,10,-78,16,-56,19,-51);
    l(wood,2,-4,-50,7,-50,24,-52);
    for(let j=0;j<3;j++)e(5+j*4,-58-j*3,1.2,1.6,wood);
   }
   p('#543627',-20,-77,20,-81,22,-74,-16,-69,-21,-71);pin(4,-76);
   if(cape){
    p(color,-24,-114,-12,-124,8,-124,23,-115,28,-96,21,-98,24,-89,10,-94,3,-107,-4,-94,-10,-99,-30,-85,-26,-96,-36,-91);
    l(brass,1.8,5,-113,15,-98,20,-97);hatch(-22,-110,12,-5,5);
    f('#201813aa',-12,-114,5,-114,-15,-104,-34,-93);
   }
   if(!dress){
    l(ink,7,-15,-116,14,-82);l(wood,4.8,-15,-116,14,-82);l(brass,1.1,-10,-111,2,-99);
    p(wood,-7,-76,10,-79,13,-63,-7,-61);l(ink,2,-6,-73,2,-69,10,-73);pin(3,-70)
   }
   const accent=(id%3===0||kid)?clay:id===2||id===8?kelp:'#966139';
   if(!stoop&&!dress){
    const flutter=idle*2-2*swing;
    p(accent,-14,-121,-29,-111,-45,-104+flutter,-37,-103+flutter,-45,-97+flutter,-24,-101,-13,-115);
    l('#e6a35d',1.4,-31,-105,-21,-110)
   }
   p(accent,-17,-125,16,-124,21,-117,13,-107,-2,-109,-17,-115);
   l('#f9c180',1.8,-12,-119,1,-115,16,-117);
   hatch(-14,-121,6,3,3,1.5);
   for(let i=0;i<10;i++)l('#231715b8',1.05,-8+i*2.45,-120,-9+i*2.45,-114);
   hatch(14,-104,5,-4,6,.85,'#241515b8',1.9);
   // Cheek hatch, pale paper eyes and a black, angular contour survive at 60px.
   const kidSize=kid?1.13:1, chin=look==='beard'?2:id%4===2?1.55:-.5;
   const tilt=kid?-.175:stoop?.13:id%4===2?.08:id%5===3?-.108:-.045;
   joint(stoop?8:3,kid?-143:-142,tilt+.032*idle+.029*swing-.15*fuss,()=>{
    c.scale(kidSize*(id%4===2?.915:hat==='bun'?1.06:1),kidSize);
    const bun=hat==='bun'||hat==='bow'||hat==='leaf';
    const elder=hair===old;
    if(hat==='hood'){
     p(color,-21,17,-27,8,-26,-10,-33,-19,-11,-26,9,-24,22,-13,24,5,19,19,9,24);
     f(ink,-22,13,-24,-8,-7,-23,9,-19,20,0,16,18);
     l(brass,1.4,-28,-18,-6,-24,10,-22,15,-18);
     hatch(-26,-10,7,-6,6)
    }else{
     p(hair,-5,18,-18,22,-15,17,-25,18,-21,10,-28,8,-25,-2,-31,-2,-21,-10,-26,-14,-8,-22,5,-18,15,-11,20,4);
     if(bun){
      p(hair,-18,-5,-30,-9,-34,-17,-28,-23,-18,-24,-10,-20,-10,-10);
      hatch(-29,-18,9,-4,4,1.2,'#ac8967');
      l('#cc8f47',2,-24,-3,-17,-18);
      if(hat==='bow'){
       p(clay,-16,-13,-30,-14,-31,-21,-22,-22,-14,-15,-9,-24,-2,-20,-6,-13);
       f(clay,-21,-11,-28,-4,-26,-10);
       e(-16,-14,4,3,'#e8a44f',1.4)
      }
     }
    }
    const a=kid?1.1:id%4===0?.89:1;
    p(skin,-16,-9,2,-18,16,-12,19,-2,18,4,19,9,14,17,7,22+chin,-2,20,-13,14,-19,6,-19,-3);
    f('#ad593a',-18,-4,-9,-12,-9,2,-6,12,5,20,-12,14,-17,7);
    p(skin,-14,1,-19,-3,-24,0,-23,7,-18,12,-14,10);
    l('#6e371e',1.4,-20,6,-21,2,-18,3,-16,6,-18,7);
    f('#e0a16f',-11,0,0,3,7,1,18,1,17,7,5,6,-5,9,-10,7);
    f('#b46542',6,-2,10,6,7,8,4,6);
    l(ink,1.35,7,1,10,6,7,7);l('#fbe2ac',1.4,5,4,6,3);
    for(let j=0;j<4;j++){
     l('#743d28',1.06,-11+j*2.2,6,-9+j*2.15,11);
     if(j<3)l('#743d28',.78,12+j*1.9,5,13.5+j*1.7,9)
    }
    const spec=['specs','amber','red'].includes(look)||hat==='visor';
    if(spec)l(ink,2.25,-16,-1,-10,-2,17,-1);
    for(let k=0;k<2;k++){
     const x=k?13:-2.5,y=k?-1:0,w=(k?5.5:7.7)*a;
     const lid=look==='wrap'||id===25||id===31||id===8,eyeLift=elder?.9:id===23?-1:0;
     const glance=id===23||id===27||id===21?-1.45:2;
     if((blink||id===17||id===26||id===57&&!['hold','nhin','mo','ngoimo'].includes(state))&&!injured)l(ink,2.2,x-w,y+1,x,y+2,x+w*.85,y);
     else {
      cut('#ffebbf',1.65,x-w,y,x-w*.64,y-(lid?1.3:3),x+1,y-(lid?2:4),x+w*.77,y-(lid?1.3:3),x+w,y,x+2,y+3.4,x-w*.68,y+2.7);
      if(id===57){ // Mắt Nâu: tròng nâu ấm, đồng tử nhỏ
       const nx=x+(state==='hold'?glance:.9),ny=y-.7;
       c.fillStyle='#5a2d12';c.beginPath();c.ellipse(nx,ny,3.1,3.25,0,0,TAU);c.fill();c.fillStyle='#9c5a26';c.beginPath();c.ellipse(nx,ny+.3,2.35,2.5,0,0,TAU);c.fill();
       c.fillStyle='#d08a42';c.beginPath();c.ellipse(nx+.3,ny+1.3,1.25,.8,0,0,TAU);c.fill();c.fillStyle=ink;c.beginPath();c.arc(nx,ny,1.15,0,TAU);c.fill();c.fillStyle=paper;c.beginPath();c.arc(nx-.8,ny-1.1,.72,0,TAU);c.fill();
      }else e(x+glance+idle*.63,y-(lid?-.2:.58)+eyeLift,1.93,2.38,ink);
      if(id!==57)e(x+glance-.3,y-1.9+eyeLift,.65,.65,paper)
     }
     const grim=look==='wrap'||look==='stern'||look==='red';
     l(ink,2.6,x-w+.5,y-(grim&&!k?9:4.9),x-1,y-(grim?7:6),x+w-1,y-(grim&&k?9:5));
     if(id===19||id===30||id===27)l(ink,1.4,x-w-2,y-3,x-w,y,x-3,y-2);
     if(elder)l('#723e28',1.3,x-w+1,y+4,x-1,y+5,x+2,y+4);
     if(spec){
      const rim=look==='red'?clay:look==='amber'?brass:ink;
      e(x,y+.3,w+1.15,6.8,'#76543526',2.4);
      l(rim,1.3,x-w+.4,y-2,x-1,y-6,x+w-.6,y-2);
      l('#fff0bf',1,x-w+2,y-2,x-w+4,y-4)
     }
    }
    if(id===22||id===9||id===35){
     l(ink,1.4,-16,1,-11,-1,-10,1);
     e(-2,1,8.3,7.4,'#9fb19336',1.8);e(13,0,6.6,6.8,'#9fb19336',1.8);
    }
    if(look==='moustache'||look==='beard'){
     if(look==='beard'){
      p(hair,-14,9,-7,13,4,12,15,11,18,18,13,17,11,26,7,23,3,29,-5,21,-8,23);
      hatch(-9,16,8,4,2);l(ink,1,9,18,7,22)
     }
     cut(hair,1.6,-4,10,4,8,7,10,10,8,17,10,21,8,18,14,10,14,7,12,3,14,-4,14,-10,11)
    }else if(look==='wrap'){
     p(dark,-14,5,5,8,19,5,18,15,9,23,-4,20,-13,15);
     hatch(-8,11,19,2,3,1.3,brass);
    }else if(injured)e(6,13,3,4,ink);
    else if(look==='smile'&&state!=='hold'&&state!=='buon'){
     cut(ink,1.1,-3,10,6,12,13,10,9,15,6,16,1,15);
     l('#fff2d1',1.6,1,11.5,6,12.5,10,11.5)
    }else l(ink,1.75,2,14,5,12,11,13);
    // A crooked fringe cut from a single dark block.
    if(hat!=='diver'){
     p(hair,-17,2,-22,-9,-11,-19,7,-22,20,-11,21,-5,14,-11,15,-7,8,-13,3,-8,-4,-6,0,-14,-11,-6,-11,3,-14,0,-15,5);
     hatch(-16,-12,9,-6,4,1.1,elder?'#40392a':'#896344');
     l(elder?wood:'#c09059',1.25,-8,-9,2,-16,9,-18);
    }
    if(id===25||id===28||id===32||id===19||id===30){
     const long=id===19||id===30;
     p(ink,-19,-17,-12,-22,11,-20,16,-16,10,-16,4,-12,1,-12,-13,-4,-9,-12,-15,-8,-14,0,-20,-8);
     l('#af7d4a',.9,-16,-13,-11,-18,4,-18);
     if(long){
      p(hair,-22,-15,-28,-22,-30,-12,-27,-5,-34,6,-30,5,-34,22,-28,17,-26,26,-20,19,-22,13,-18,9,-24,6);
      l('#997148',1.2,-29,0,-32,4,-30,4,-31,10)
     }
    }
    switch(hat){
     case 'leaf':
      p('#bd8948',-35,-8,-21,-19,-5,-27,2,-28,33,-6,8,-10,-3,-9,-32,-6);
      f('#75502c',-33,-8,-6,-25,-17,-10,-4,-15,-10,-10);
      for(let i=-3;i<=3;i++)l('#452b1a',1.2,-4,-26,-4+i*7,-11);
      l('#f5cf80',2,-25,-10,-7,-12,18,-11,26,-8);
      break;
     case 'driver':
      p(color,-24,-1,-24,-14,-18,-22,-9,-27,4,-26,16,-20,22,-10,28,-6,15,-8,-2,-9,-13,-6,-16,0);
      f('#202217',-22,-4,-21,-13,-18,-20,-10,-24,-13,-12,-11,-9);
      l('#dab267',2,-20,-9,3,-13,18,-11);
      p(wood,-2,-18,18,-18,21,-12,6,-12,-1,-11);pin(5,-15);
      e(-19,-3,6,7,brass,2.5);e(-19,-3,3,4,dark);
      l('#efcb77',1.4,-14,-23,-5,-25,3,-24);
      break;
     case 'cap':
      p(color,-23,-6,-25,-15,-16,-23,2,-25,20,-18,17,-12,28,-8,21,-6,0,-11,-14,-7);
      p(dark,-16,-10,6,-14,18,-14,28,-8,20,-7,2,-10);
      l(brass,1.5,-20,-13,3,-17,17,-16);hatch(-22,-17,8,-4,2);pin(-6,-16);
      break;
     case 'lens':case 'visor':
      l(ink,7,-21,-10,4,-14,17,-13);
      for(let x of (hat==='lens'?[7]:[-4,11])){
       e(x,-14,7,7,'#b28950',2);e(x,-14,5,5,'#2f403a',1.4);l('#f6dc94',2,x-2,-15,x,-17,x+2,-16)
      }
      break;
     case 'phones':
      l(ink,5,-21,-2,-20,-14,-10,-23,2,-24,13,-19,20,-11);
      l(brass,1.3,-17,-17,-8,-23,1,-23);
      e(-19,0,8,11,wood,2.8);e(-19,1,6,8,brass,2);e(-19,1,4,6,ash,2);hatch(-22,-2,5,-1,3,1.3);
      l(ink,2.5,-18,8,-13,16,-3,15);e(-2,15,3,2.5,ink);
      break;
     case 'crest':case 'tuft':
      p(hair,-19,-5,-27,-9,-21,-11,-30,-20,-14,-18,-19,-27,-5,-22,-7,-27,5,-22,15,-23,23,-18,12,-19,25,-10,8,-15,0,-11,-9,-14);
      hatch(-19,-17,9,4,4,1.1,elder?ink:'#886147');
      l('#bb9062',1.1,-25,-18,-13,-17,-10,-14);
      if(hat==='crest')l(clay,3.5,-21,-8,-10,-13,16,-16);
      break;
     case 'diver':
      e(0,-3,27,28,brass,3);e(2,-2,22,23,wood,3);e(5,-1,19,18,'#293a32',2);
      for(let i=-1;i<2;i++){l(brass,2.5,-11,-1+i*8,21,-1+i*8);l(brass,2.5,4+i*8,-16,4+i*8,15)}
      l(paper,2,-16,-20,-11,-24,-4,-25);pin(-20,3);
    }
   });
   // A task, not a weapon, gives each figure its recognisable outline.
   const busy=prop==='rice'||prop==='tape'||prop==='key'||prop==='broom'||prop==='radio';
   const gripX=busy?12+idle*1.4:2+swing*19,gripY=(busy?-82:-66)-fuss*13+(injured?-19:0);
   const elbowX=-25+swing*5,elbowY=-81-7*fuss;
   if(up){
    p(color,-9,-107,-23,-104,-39,-141,-32,-168,-19,-166,-24,-142);
    l('#f4ba72',1.5,-34,-140,-28,-164);hatch(-33,-150,7,-3,4,1.1,'#d79d678c',3);
    p(skin,-33,-165,-18,-164,-17,-176,-33,-176);l('#a8321f',2,-30,-167,-25,-171);l('#a8321f',1.6,-23,-166,-21,-172);
    return;
   }
   p(color,-13,-112,-22,-115,-29,-106,elbowX-8,elbowY,elbowX+4,elbowY+7,-10,-104);
   f('#241910aa',-20,-113,-25,-101,elbowX-1,elbowY+4,elbowX-7,elbowY,-28,-106);
   l('#f4ba72',1.5,-25,-104,-21,-111,-17,-111);
   hatch(-24,-103,8,-6,5,1.1,'#d79d678c',1.95);hatch(-29,-93,11,-6,5);
   l(ink,2,-24,-98,-14,-101);
   joint(elbowX,elbowY,Math.atan2(gripY-elbowY,gripX-elbowX),()=>{
    const len=Math.hypot(gripY-elbowY,gripX-elbowX);
    p(color,-6,-7,len-4,-6,len-2,7,3,10,-5,6);
    f('#20150dbb',-4,4,len-4,1,len-3,7,2,9);
    l(brass,2,0,-5,len-5,-4);
    p(wood,len-10,-7,len-4,-8,len-3,8,len-10,9);pin(len-7,-3);hatch(-4,1,7,-5,3)
   });
   joint(gripX,gripY,prop==='rice'?0:.03*idle-.16*fuss,()=>{
    if(prop==='rice'){
     p('#c1b193',-3,-6,29,-8,22,5,11,6,3,4);
     e(13,-6,16,4,'#774228',2.4);
     cut('#f2dbab',1.5,4,-7,8,-11,15,-10,18,-13,23,-8,20,-6);
     l(ink,1.8,19,-7,23,-23);l(ink,1.7,19,-7,27,-21);
     for(let j=0;j<2;j++)l('#ffedc978',1.8,10+j*4,-15,9+j*4+idle*3,-20,10+j*5,-24);
    }else if(prop==='key'){
     p('#b09769',-2,17,2,-21,-4,-25,-6,-31,-1,-39,1,-30,7,-29,11,-37,13,-27,7,-21,4,17);
     l('#f3cf92',1.7,2,10,5,-21);e(0,15,5,5,brass,2);e(0,15,2,2,ink);
    }else if(prop==='tape'||prop==='radio'){
     p('#735332',-3,-15,26,-13,26,9,-5,7);
     l(brass,1.8,-2,-12,24,-11);
     p(dark,4,-9,22,-8,22,4,4,3);
     if(prop==='radio'){hatch(6,-6,14,0,3,1.7,brass);l(ink,3,17,-14,25,-26)}
     else for(let a of [8,17]){e(a,-3,3.7,3.7,brass);e(a,-3,1.8,1.8,ink)}
    }else if(prop==='broom'){
     l(ink,5,-1,-27,17,51);l(brass,2,-1,-27,17,51);
     p('#a77b45',11,44,21,41,35,72,11,76,15,67,10,68);
     for(let i=0;i<4;i++)l(wood,1.5,12+i*2,46,13+i*5,70);
     l(ink,3,11,51,23,48);
    }else if(prop==='herb'){
     for(let i=-2;i<=2;i++)p(kelp,4,1,i*6,-22+Math.abs(i)*2,i*6+6,-25+Math.abs(i)*2,6,-2)
    }else if(prop==='letter'){
     p('#d9c495',-6,5,17,2,20,19,-4,22);l(wood,1.5,-3,8,7,14,16,6);e(7,14,2.4,2.4,clay)
    }else if(prop==='bell'||prop==='toy'||prop==='tab'){
     const size=prop==='tab'?7:11;
     l(ink,2,4,0,9,12);
     joint(9,11,.13*idle-.26*swing,()=>{
      e(0,0,4,4,brass,2);p(prop==='toy'?clay:'#ad7533',0,1,size,7,size-3,21,-size+2,21,-size,7);
      e(0,11,size*.6,6,'#f6cc75',1.8);l(ink,2,-size,8,size,8);l(ink,1.7,-size+2,17,size-2,17)
     })
    }
    p(prop==='key'?wood:skin,-3,-7,6,-7,9,-3,9,3,6,7,-4,6,-6,-1);
    hatch(3,0,5,-1,2,1.5)
   })
  });
 }
 // Cache only poses that actually appear. No cache key depends on frame time.
 const to2=[],cache=new Map(),MAX=90, W=150,H=180;
 const mq=G.matchMedia?.('(prefers-reduced-motion:reduce)');
 const indexFor=key=>actorIds[key]??portraitIds[key]??-1;
 function draw(c,x,y,h,id,t,walk=false,face=1,pose){
  if(typeof id==='string')id=indexFor(id);
  if(!profiles[id]||!(h>0)||!Number.isFinite(t))return false;
  const quiet=mq?.matches||G.Q4J?.state?.reduce;
  const state=quiet?'idle':pose||(walk?'walk':'idle');
  const steps=state==='idle'?12:8;
  const frame=quiet?0:Math.floor((t*(walk?9.5:state==='idle'?4:7)+id*3.57)%steps);
  // 13.6: cảnh truyện phóng người lên to thì khắc lại ở cỡ to, không kéo giãn tấm nhỏ cho rỗ nét.
  const M=c.getTransform(),to=h/172*Math.hypot(M.c,M.d),K=to>2.6?4:to>1.25?2:1;
  const key=id+state+frame+(K>1?'x'+K:'');
  let cv=cache.get(key);
  if(!cv){
   if(K===1&&cache.size>=MAX){const first=cache.keys().next().value;cv=cache.get(first);cache.delete(first)}
   else if(K>1&&to2.length>=18){const cu=to2.shift();cv=cache.get(cu);cache.delete(cu)}
   if(!cv){cv=document.createElement('canvas')}
   // A new canvas is 300×150: its width already equals W*2, so test the height too.
   if(cv.width!==W*K||cv.height!==H*K){cv.width=W*K;cv.height=H*K}
   if(K>1)to2.push(key);
   const g=cv.getContext('2d');g.setTransform(K,0,0,K,0,0);g.clearRect(0,0,W,H);g.save();g.translate(W/2,H-1);
   painter(g,id,frame*TAU/steps,state,state==='idle'&&frame===8);g.restore();
   cache.set(key,cv);
  }
  c.save();c.translate(x,y);c.scale((face<0?-1:1)*h/172,h/172);
  c.imageSmoothingEnabled=true;c.drawImage(cv,-W/2,1-H,W,H);c.restore();return true
 }
 G.V10Residents=Object.freeze({draw,indexFor,
  print(c,id,phase,state,blink=false){c.save();painter(c,id,phase,state,blink);c.restore()},
  portraits:Object.freeze(portraitIds),alleys:Object.freeze(alleys),count:COUNT
 });
})();
