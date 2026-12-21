/* QUẬN 444 · Máu và Sắt. Decoration is painted onto existing scenery,
   before weather warnings, telegraphs, actors, markers and the HUD. */
(() => {
 'use strict';
 const G=globalThis;
 if(G.V10World||typeof document==='undefined')return;
 const {sin,PI,round,min,max}=Math;
 const settings={
  // Shadow ink, bounce light, glass, ironwork, horizon
  alley:   ['#deba77','#f6ae54','#bad775','#90422c','#a23c25'],
  drain:   ['#90cc91','#b0d857','#ff9556','#893021','#1e4a31'],
  bazaar:  ['#ffbc86','#ff9d4d','#c0e365','#952e1d','#bd411d'],
  tide:    ['#add4b9','#ffb66d','#73ddad','#934431','#845132'],
  ice:     ['#9bcfea','#94ceee','#b1ffee','#476468','#294e70'],
  foundry: ['#ffab78','#ff742f','#ffdb77','#ab3016','#bf3914'],
  dawn:    ['#ebcca4','#fcd586','#b7d588','#894527','#bb6234'],
  rain:    ['#a5cfc0','#aaddca','#ffc476','#794229','#375467'],
  eclipse: ['#a8a3bc','#97b5cf','#99c699','#785356','#563753'],
  orchard: ['#96c492','#b6d465','#eb9651','#693e29','#356346']
 };
 const tones=Object.fromEntries(Object.entries(settings).map(([name,[ink,bounce,glass,rust,sky]])=>
  [name,Object.freeze({name,ink,bounce,glass,rust,sky})]));
 const groups={
  ice:'lanh da88', drain:'ong bom loc xa nap demEcho sg_troi-duoi-chan do99_fish randen',
  bazaar:'cho bat kho cho81 lan88 tet cuixuong sg_hem-khoi-444',foundry:'lo lo81 saobang',
  tide:'kenh ray cont cau ca can phao81 demCable sg_ben-kenh sg_bai-xe-vo-chu savemysoul',
  rain:'doc taivisao rap88',eclipse:'thanchet',orchard:'do99_king vndna',dawn:'mai81 bong88 xacthienthan'
 };
 const families=new Map(Object.entries(groups).flatMap(([k,v])=>v.split(' ').map(id=>[id,k])));
 function palette(id,zone=0){
  const key=String(id).replace(/^bai_(\w+)_\d+$/,'$1');
  return tones[families.get(key)||['alley','drain','bazaar','tide'][zone]]||tones.alley;
 }
 const media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const reduced=()=>!!(media?.matches||G.Q4J?.state?.reduce);
 const stats={rooms:0,street:0,low:0,faults:0};
 let current=null;
 const hash=(i,j)=>{let x=Math.imul(i+11,345997)+Math.imul(j+18,951577);x=Math.imul(x^(x>>>13),0x45d9f3b);return ((x^(x>>>17))>>>0)/4294967296};
 function tile(w,h){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;
 }
 const rect=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const path=(c,x,y,u,v,w,color)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=color;c.stroke();
 };
 function fog(c,x,y,w,h,color,strength){
  const o=c.globalAlpha;c.globalAlpha*=strength;
  let m=lights.get(color);
  if(!m){
   m=tile(72,72);const b=m.getContext('2d'),g=b.createRadialGradient(36,36,0,36,36,36);
   g.addColorStop(0,color);g.addColorStop(.43,color+'62');g.addColorStop(1,color+'00');
   rect(b,0,0,72,72,g);lights.set(color,m);
  }
  c.drawImage(m,x-w,y-h,w*2,h*2);c.globalAlpha=o;
 }
 let grit;
 const lights=new Map(),patterns=new WeakMap();
 function speck(c){
  let p=patterns.get(c);if(p)return p;
  if(!grit){
   grit=tile(192,192);const g=grit.getContext('2d');
   const b=g.createImageData(192,192),a=b.data;
   for(let i=0;i<a.length;i+=4){
    const v=hash(i,47),x=(i/4)%192,y=(i/768)|0;
    const bright=v>.64;
    a[i]=bright?226:10;a[i+1]=bright?204:11;a[i+2]=bright?138:9;
    a[i+3]=round((bright?19:34)*hash(i,93)+((x+y)%7===0?12:0));
   }
   g.putImageData(b,0,0);
   for(let i=0;i<76;i++)rect(g,hash(i,12)*190,hash(i,54)*192,1+hash(7,i)*9,1,i%3?'#110d0840':'#ddc78b22');
  }
  p=c.createPattern(grit,'repeat');patterns.set(c,p);return p;
 }
 // The calendar has two slots. Late sun belongs to later rooms of a
 // daytime contract. It never advances a turn, reads wall time, or saves.
 const phase=(day,late=false)=>day?(late?'afternoon':'morning'):'night';
 const sky={
  morning:['#f59731','#ffce75','#b0521d'],
  afternoon:['#510d12','#df361b','#761c13'],
  night:['#020406','#182421','#050707']
 };
 let roomKey,slot;
 function clock(){
  if(roomKey!==Q4.R){roomKey=Q4.R;slot=G.Q72Life?.read?.().slot||0}
  return phase(!Q4.spec.dem&&!(slot%2),Q4.idx>0);
 }
 const interior=p=>p===tones.drain||p===tones.foundry||p===tones.eclipse;
 function tonemap(c,w,h,p,light){
  c.save();
  const indoor=interior(p),night=light==='night',cold=p===tones.ice;
  c.globalCompositeOperation='multiply';
  c.globalAlpha*=indoor||cold?.67:night?.55:.48;
  rect(c,0,0,w,h,p.ink);
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  const a=c.createLinearGradient(0,0,0,h);
  a.addColorStop(0,indoor?p.sky+'8c':night?'#010505df':sky[light][0]+(cold?'20':'91'));
  a.addColorStop(.34,indoor||cold?p.sky+'27':sky[light][2]+'20');
  a.addColorStop(.70,p.glass+'05');a.addColorStop(1,'#050a0ab0');
  rect(c,0,0,w,h,a);c.restore();
 }
 function wash(c,x,y,w,h,colors){
  const gr=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((col,i)=>gr.addColorStop(i/(colors.length-1),col));
  rect(c,x,y,w,h,gr);
 }
 const frontWidth=1280,frontHeight=304,depth=496,headroom=200;
 let plate;
 // Load through the existing room image cache. A public build never
 // requests private artwork. The same master supplies asphalt and masonry.
 function master(p){
  const place=p===tones.drain?'drain':p===tones.foundry?'forge':'pho';
  const path=G.V10Private?'v10-private/'+place+'.webp':'assets/hem/district-'+
   (interior(p)?1:p===tones.tide?2:0)+'.webp';
  return G.Q4SG?.img?.(path)||null;
 }
 function masonry(c,m,p,key,light){
  const w=frontWidth,h=frontHeight,ice=p===tones.ice,foundry=p===tones.foundry;
  const [zenith,sun]=sky[light],night=light==='night',drain=p===tones.drain;
  const lift=interior(p)?0:headroom;
  c.translate(0,lift);
  if(lift)wash(c,0,-lift,w,lift+1,['#090c0c',ice?'#344766':zenith]);
  if(!G.V10Private){
   c.drawImage(m,0,0,w,h);
  }else if(drain){
   // A return bend high on the wall. Crop above all the repeated valves.
   c.drawImage(m,112,24,1250,287,0,0,w,h);
   wash(c,0,0,w,h,['#01090775','#10382628','#06171089']);
   for(let i=0;i<48;i++){
    const x=hash(key,i)*w;
    rect(c,x,0,hash(i,key)*6,35+hash(i,23)*210,'#04180847');
   }
  }else if(foundry){
   // One working furnace. The rest of the wall is the silhouette of
   // chimneys, with an ember bed below and exhaust smoke above.
   c.drawImage(m,70,0,1440,249,0,0,w,h);
   wash(c,0,0,w,h,['#2d171bb7','#6f21123b','#e8430987']);
   const x=270+hash(415,key)*680;
   fog(c,x,h-34,340,212,'#ff6524',.63);
   c.save();c.translate(x-93,h-233);c.scale(185/273,233/344);
   c.beginPath();c.moveTo(0,344);c.lineTo(0,134);c.lineTo(34,121);
   c.bezierCurveTo(60,42,159,39,200,84);c.lineTo(200,6);c.lineTo(217,6);c.lineTo(217,95);
   c.lineTo(231,109);c.lineTo(231,151);c.lineTo(262,136);c.lineTo(270,344);
   c.closePath();c.clip();c.drawImage(m,1062,196,273,344,0,0,273,344);c.restore();
   fog(c,x,h-61,78,69,'#ff8a39',.35);
  }else{
   c.drawImage(m,52,0,1488,536,0,0,w,h);
   // Only the open part of the sky takes the full shift in colour.
   const top=ice?'#344766':zenith,rim=ice?'#c5deef':sun;
   wash(c,0,0,w,176,[top+'ff',rim+(night?'c0':'d0'),rim+'00']);
   c.globalCompositeOperation='multiply';
   rect(c,0,0,w,h,ice?'#73a5de':night?'#8ba8a5':light==='afternoon'?'#ffa275':'#fff4b7');
   c.globalCompositeOperation='source-over';
   if(!night&&!ice)fog(c,light==='morning'?907:284,97,350,164,sun,.33);
   if(ice)wash(c,0,0,w,h,['#aed8ef45','#5578ab58','#9accdd29']);
  }
  if(p===tones.bazaar){
   // Hanging market lights on two sagging wires, part of the far bank.
   for(let i=0;i<2;i++){
    const x=108+i*614,y=116+i*46;
    for(const u of [x,x+520])path(c,u,y-10,u,h,3,'#100f0a');
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+260,y+145,x+520,y);
    c.lineWidth=3;c.strokeStyle='#130f0a';c.stroke();
    for(let j=0;j<7;j++){
     const u=(j+.4)/7,v=y+290*u*(1-u),a=x+u*520;
     const lamp=j%3?'#fe4922':'#eba441';
     path(c,a,v,a,v+33,2,'#190d07');
     fog(c,a,v+16,43,48,lamp,.58);
     c.beginPath();c.ellipse(a,v+16,9,12,0,0,PI*2);c.fillStyle=lamp;c.fill();
     rect(c,a-3,v+8,4,14,'#ffe79c');rect(c,a-7,v+4,14,3,'#4b1d10');
    }
   }
  }
  // Ground mist and eroded edge make space for the original rail, props
  // and the water at the sides. This is baked once when a room changes.
  wash(c,0,h-65,w,65,['#090e0e00','#0b1416bb']);
  c.translate(0,-lift);rect(c,0,0,w,h+lift,speck(c));
  c.globalCompositeOperation='destination-in';
  const edge=c.createLinearGradient(0,0,w,0);
  for(const [k,col] of [[0,'#0000'],[.13,'#000'],[.87,'#000'],[1,'#0000']])edge.addColorStop(k,col);
  rect(c,0,0,w,h+lift,edge);
  wash(c,0,0,w,h+lift,['#0000','#000','#000','#000','#000','#000']);
  c.globalCompositeOperation='source-over';
 }
 function pavement(c,m,p,key,wall){
  const w=frontWidth,h=depth,ice=p===tones.ice,furnace=p===tones.foundry;
  // Project the retained paving through the four actual corners. Broken
  // shop reflections lose contrast and horizontal coherence with distance.
  if(m&&G.V10Private){
   c.globalAlpha=ice?.18:.28;
   c.drawImage(m,77,p===tones.drain?640:620,1460,255,0,0,w,h);
  }
  if(wall){
   for(let j=0;j<80;j++){
    const f=j/80;
    c.globalAlpha=(1-f)*(ice?.17:.24);
    c.drawImage(wall,0,wall.height-4-f*240,w,3,-f*43+hash(j,key)*14,j*4,w,4);
   }
  }
  c.globalAlpha=1;
  wash(c,0,0,w,h,[p.sky+'44',p.ink+'13','#10181100','#120d1454']);
  for(let i=0;i<24;i++){
   const x=hash(i,key)*w,y=hash(77,i)*h,n=hash(key,i)*93+22;
   for(let k=0;k<18;k++){
    const f=sin(k/18*PI),z=f*(.4+hash(i,k)*.64)*n;
    rect(c,x-z*.5+hash(k,i)*8,y+k*1.8,z,2.1,k%7?'#04110e53':p.glass+'2d');
   }
  }
  // Fractures and mineral deposits cluster around the old room boundaries.
  for(let i=0;i<(ice?42:19);i++){
   let x=hash(i,key+85)*w,y=i%2?h:0;
   const sign=i%2?-1:1,dx=hash(key,i)-.5;
   for(let j=0;j<9;j++){
    const u=x+dx*35+hash(i,j)*29-14,v=y+sign*(5+hash(j,i)*17);
    path(c,x,y,u,v,2.5,ice?'#0728408c':'#0a09097e');
    path(c,x,y-1,u,v-1,1.3,ice?'#bae9f0ac':p.ink+'3a');
    if(j%3===1)path(c,u,v,u-11,v+sign*18,1.2,ice?'#f3ffff8c':'#05050693');
    x=u;y=v;
   }
  }
  for(let i=0;i<110;i++){
   const x=hash(i,key+84)*w,y=(i%2?h:0)+(i%2?-1:1)*hash(i,92)*36;
   const moss=ice?'#f2fff9':furnace?'#ff7823':p===tones.orchard?'#90be4b':'#8e9454';
   fog(c,x,y,42,ice?68:27,moss,ice?.24:.1);
   for(let j=0;j<10;j++)rect(c,x+hash(i,j)*44-23,y+hash(j,i)*36-16,2+j%9,1+j%4,
     j%3?moss+(ice?'66':'36'):'#0b171380');
  }
  c.globalAlpha=.82;rect(c,0,0,w,h,speck(c));
 }
 function surface(p,key,light,room,close){
  const m=master(p);
  if(plate?.room===room&&plate.key===key&&plate.m===m&&plate.light===light&&plate.close===close)return plate;
  const wall=m&&!close&&p!==tones.eclipse&&p!==tones.orchard?tile(frontWidth,frontHeight+(interior(p)?0:headroom)):null;
  if(wall)masonry(wall.getContext('2d'),m,p,key,light);
  const road=tile(frontWidth,depth);
  pavement(road.getContext('2d'),m,p,key,wall);
  return plate={key,m,room,light,wall,road,close};
 }
 function paint(c,{id,zone,w,h,time,room,project,reduce=false,low=false,light='morning',close=false,props=[]}){
  const p=palette(id,zone),t=reduce?0:time||0;
  if(!current||current.id!==id||current.zone!==zone||current.low!==low||current.reduce!==reduce||current.light!==light)
   current=Object.freeze({id,zone,palette:p,low,reduce,light});
  const {x0,y0,x1,y1}=room,a=project(x0,y0),b=project(x1,y0),d=project(x0,y1);
  let key=444;
  for(let i=0;i<id.length;i++)key=(key*31+id.charCodeAt(i))|0;
  const {wall,road}=surface(p,key,light,room,close);
  const ice=p===tones.ice,hot=p===tones.foundry,under=p===tones.drain;
  tonemap(c,w,h,p,light);
  if(wall&&max(a[1],b[1])>0){
   c.save();
   const slope=(b[1]-a[1])/(b[0]-a[0]),width=max(b[0]-a[0]+280,w*1.21);
   const height=min(320,max(168,width*(interior(p)?.197:.142)))*wall.height/frontHeight;
   c.transform(1,slope,0,1,a[0],a[1]);
   c.globalAlpha=ice?.83:p===tones.tide?.65:.97;
   c.drawImage(wall,(b[0]-a[0]-width)/2,-height,width,height);
   c.restore();
  }
  c.save();
  c.transform((b[0]-a[0])/frontWidth,(b[1]-a[1])/frontWidth,
   (d[0]-a[0])/depth,(d[1]-a[1])/depth,...a);
  c.globalAlpha=close?.53:.89;c.drawImage(road,0,0);
  c.restore();
  c.save();
  c.globalCompositeOperation='lighter';
  // Reflections belong to actual lights and shop fronts. Never repeat
  // free-standing objects, even if no scenery is present in an arena.
  for(const obj of props){
   if(!(obj.shop||obj.kind==='lamp'||obj.kind==='demLight'))continue;
   const x=obj.x+(obj.kind==='demLight'?35:obj.shop?obj.w/2:0),y=obj.y+(obj.d||0);
   const [u,v]=project(x,y);
   if(u< -90||u>w+90||v< -128||v>h)continue;
   const col=ice?p.glass:obj.shop?p.bounce:'#ffbb61',pulse=.8+.16*sin(t*2+x);
   fog(c,u,v+12,56,28,col,.24*pulse);
   for(let j=0;j<(low?6:16);j++){
    const k=hash(j,x),s=5+hash(x,j)*25;
    rect(c,u-s*.5+sin(j+t)*3,v+k*72,s,1.8,col+'39');
   }
  }
  for(let i=0;i<(low?3:6);i++){
   const f=hash(i,key+150),[x,y]=project(x0+f*(x1-x0),y0,5);
   if(x< -180||x>w+180||y< -90||y>h+130)continue;
   const pulse=.16+.044*sin(t*1.6+i);
   fog(c,x,y,145,51,p.bounce,pulse);
   if(!low||hot||under||ice)fog(c,x+sin(i+t*.36)*19,y-28,98,40,p.glass,.09);
  }
  if(ice||hot||under)for(let i=0;i<(low?19:54);i++){
   const f=(hash(i,4)+t*(ice?.155:.22))%1;
   const [u,v]=project(x0+(x1-x0)*hash(i,16),y0+(y1-y0)*hash(82,i),130*(ice?1-f:f));
   if(u<0||u>w||v<0||v>h)continue;
   c.globalAlpha=.58*sin(f*PI);
   rect(c,u+sin(i+f*6)*8,v,1.8,ice?2.4:1.5,hot?'#ffa94a':p.glass);
  }
  c.restore();
  stats.rooms++;if(low)stats.low++;
 }
 function hub(c,s){
  const {W:w,plane:h,area,zone=area,day}=s;
  const id=['hem','cau','do99_king','cho','lo81'][zone]||'hem',p=palette(id);
  c.save();
  try{
   c.beginPath();c.rect(0,0,w,h);c.clip();tonemap(c,w,h,p,phase(day));
   stats.street++;
  }finally{c.restore()}
 }
 let time=0,installed=false,disabled=false;
 let lastFrame=0,slow=0,lean=false;
 function lightBudget(){
  if(G.navigator?.maxTouchPoints||VW<680||(typeof enemies!=='undefined'&&enemies.length>9))return true;
  // Native render cadence only. Do not sample damage clocks or adjust the game loop.
  const now=G.performance?.now?.()||0,step=now-lastFrame;lastFrame=now;
  if(step>0&&step<500){
   slow=max(0,min(12,slow+(step>25?1:step<19?-.25:0)));
   if(slow>=7)lean=true;else if(slow<2)lean=false;
  }
  return lean;
 }
 function fault(e){
  disabled=true;stats.faults++;
  G.console?.warn?.('Q444 • Tắt lớp màu môi trường',e);
 }
 function layer(){
  if(disabled||!Q4?.R||!Q4.spec?.theme||!ctx.canvas?.width||typeof ctx.createPattern!=='function')return;
  const low=lightBudget();
  ctx.save();
  try{
   paint(ctx,{id:Q4.spec.theme,zone:Q4.zone,w:VW,h:VH,time,room:Q4.R,project:pr,reduce:reduced(),low,light:clock(),
    close:!!G.QClose99?.active,props:typeof buildings==='undefined'?[]:buildings});
  }catch(e){fault(e)}finally{ctx.restore()}
 }
 function install(){
  if(installed||typeof drawGround!=='function'||typeof pr!=='function'||typeof Q4==='undefined')return;
  const ground=drawGround,weather=G.Q81Weather,fx=G.Q59FX,street=G.QPho991;
  // At most one pass per frame. The close camera bypasses Q81Weather.
  let pending=false;
  const before=fn=>function(){
   if(pending){pending=false;layer()}
   return fn.apply(this,arguments);
  };
  drawGround=function(t){
   time=t;pending=true;
   try{return ground.apply(this,arguments)}finally{pending=false}
  };
  if(weather?.paint)weather.paint=before(weather.paint);
  if(fx?.floorImpact)fx.floorImpact=before(fx.floorImpact);
  if(street?.backdrop){
   const old=street.backdrop;
   street.backdrop=function(c,s){
    const painted=old.apply(this,arguments);
    if(painted&&!disabled&&c.canvas?.width&&typeof c.createPattern==='function'){
     try{hub(c,s)}catch(e){fault(e)}
    }
    return painted;
   };
  }
  installed=true;
 }
 G.V10World=Object.freeze({paint,hub,install,palette,phase,get installed(){return installed},
  get current(){return current},get stats(){return {...stats}}});
 install();
})();
