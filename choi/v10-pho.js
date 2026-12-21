// Distant cloudline / neighbourhood fronts / projected ground. Nothing in this
// module owns a clock, a map, a character position or a destination.
(()=>{
 'use strict';
 const G=globalThis;
 if(!G.V10Preview||!G.QPho991||G.V10Pho)return;
 const {min,max,floor,round,sin,cos,PI}=Math;
 const plates=new Map();
 let dusk=0,version=0,errors=0,currentZone=0;
 const clamp=x=>max(0,min(1,x));
 function request(name){
  if(!G.V10Private)return;
  if(!plates.has(name)){
   if(plates.size>=2)plates.delete(plates.keys().next().value);
   const im=new Image(); im.decoding='async';
   im.onload=()=>version++;
   im.onerror=()=>{errors++};
   im.src='v10-private/'+name+'.webp'; plates.set(name,im);
  }
  const im=plates.get(name);return im.complete&&im.naturalWidth?im:null;
 }
 function light(day,t,zone,reduced){
  // The game has two actual shifts. Fade on the day shift only, without
  // advancing the calendar, changing NPC routines or touching the save.
  dusk=day&&!reduced?round(clamp((t-48)/19)*32)/32:0;
  currentZone=zone;
  return version+'-'+dusk;
 }
 const fill=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function wash(c,y,h,w,colors){
  const g=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));fill(c,0,y,w,h,g)
 }
 function shine(c,x,y,w,h,col){
  c.save();c.translate(x,y);c.scale(w,h);
  const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
  fill(c,-1,-1,2,2,g);c.restore()
 }
 function paving(c,area,day){
  const w=c.canvas.width,h=c.canvas.height;
  c.save();
  try{
   c.globalCompositeOperation='multiply';fill(c,0,0,w,h,day?(area?'#585c3b':'#456036'):'#859c69');
   c.globalCompositeOperation='source-over';
   let n=4401;
   const rnd=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;
   if(!area){
    // Old road wear stays embedded in the stone. Tiles are in the native
    // ground atlas, so their perspective follows the original camera.
    for(let j=0;j<15;j++)for(let i=-1;i<24;i++){
     const x=i*64+(j%2)*32,y=j*36;
     fill(c,x,y,64,35,'rgba(180,123,52,'+rnd()*.10+')');
     fill(c,x,y,64,1.1,'#0e100f96');fill(c,x,y,1,36,'#070b0a83');
     fill(c,x+1,y+1,62*rnd(),1,'#e6b36056');
     if(rnd()<.07){fill(c,x+7,y+5,52,26,'#111615c8');for(let a=10;a<55;a+=5)fill(c,x+a,y+6,2,24,'#766d44a6')}
    }
   }
   for(let i=0;i<7300;i++){
    let x=rnd()*w,y=rnd()*h;
    fill(c,x,y,1+16*rnd(),1,rnd()>.5?'#100f0c51':'#c2b07124')
   }
   for(let i=0;i<24;i++){
    const u=rnd()*w,y=rnd()*h;
    for(let j=0;j<80;j++){
     fill(c,u+14*sin(j*.27)+rnd()*9,y+j*.74,5+32*rnd(),.8,'#0e141570')
    }
   }
  }finally{c.restore()}
 }
 function bounce(c,{area,day,W,H,plane,camX,project}){
  c.save();
  try{
   c.beginPath();c.rect(0,plane,W,H-plane);c.clip();
   road(c,W,H,plane,camX,day);
   wash(c,plane,H-plane,W,[day?'#210e05bd':'#120d07b8',day?'#2633152a':'#55592e09','#06110d95']);
   const x=project(126,-300).x;
   if(day)shine(c,x,plane+50,W*.47,H*.55,dusk>.5?'#ce2e123a':'#ffd3451b');
   for(let j=-6;j<=6;j++){
    const p=project(j*261+129,-300);
    if(p.x< -105||p.x>W+105)continue;
    const colour=j%3===0?'#acc34a':j%2===0?'#f4521d':'#ffab38';
    shine(c,p.x,plane+9,114,164,colour+'38');
    for(let i=0;i<43;i++){
     const f=(i*.4923+j*3.9),k=sin(f*5.78);
     c.globalAlpha=(1-i/43)*(.10+.16*cos(i*1.72)**2);
     fill(c,p.x-14+k*(7+i*.38),plane+6+i*2.65+k*4,8+34*sin(f)**2,1+Math.abs(k),colour)
    }
    c.globalAlpha=1;
   }
  }finally{c.restore()}
 }
 const old=G.QPho991.backdrop;
 // Approved 09 masters, split at the curb. The near wall pans independently
 // of the pavement. Original local projection and all quest points stay put.
 const names=['pho','forge','drain','market','forge'];
 const label=txt=>txt.replaceAll('Phố ốc Vĩnh Khánh','Phố dân cư').replaceAll('Bến Nhà Rồng','Bến máy').replaceAll('Tôn Đản','Chợ đêm').replaceAll('Bến bên kia','Hầm B3');
 function road(c,w,h,p,x,day){
  const im=request(names[currentZone]);if(!im)return;
  const span=max(1.11*w,1290),y=round(p)-1;
  const sx=(w-span)*.5-x*.61;
  c.save();
  c.globalAlpha=day?.75:.65;
  for(let i=sx+floor(-sx/span)*span;i<w;i+=span)c.drawImage(im,70,560,1460,336,i,y,span+1,max(h-p+4,190));
  c.restore()
 }
 function scenery(c,id,p,h,fore){
  if(!G.V10Private)return false;
  if(id!==1||fore)return true;
  // Leave a shrine at exactly the original incense and action anchor.
  c.save();c.translate(p.x,p.y);c.scale(h/154,h/154);
  function bar(x,y,w,h,tint='#544128'){
   fill(c,x-1,y-1,w+2,h+2,'#080904');fill(c,x,y,w,h,tint);fill(c,x,y,w,1,'#ceb263');fill(c,x+1,y,1,h,'#826637')
  }
  function disc(x,y,r,col){
   c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill();c.strokeStyle='#100c06';c.stroke()
  }
  bar(-36,-8,72,8);bar(-30,-16,60,8);
  bar(-22,-105,44,88,'#191808');
  for(let i of [-1,1]){
   bar(i*26-4,-113,8,96,'#71321b');
   for(let j=0;j<5;j++)bar(i*26-6,-110+j*21,12,4);
   bar(i*31-3,-118,6,49);bar(i*31-4,-90,8,17,'#c65218')
  }
  disc(0,-100,30,'#77582d');disc(0,-100,25,'#382713');disc(0,-99,20,'#1c160d');
  for(let i=0;i<12;i++)disc(26*sin(i*PI/6),-100+26*cos(i*PI/6),1.65,'#cab259');
  bar(-39,-116,78,5);bar(-31,-123,62,6);bar(-19,-130,38,6);bar(-7,-136,14,6);
  disc(0,-98,11,'#ad6226');bar(-14,-93,28,4);disc(0,-86,3,'#ffad3f');
  bar(-28,-59,56,5);bar(-14,-66,28,6,'#8c3c18');bar(-17,-67,34,2,'#f4b24a');
  for(let i=-1;i<2;i++)bar(i*7-1,-78,2,12,'#ff9d26');
  shine(c,0,-70,57,67,'#ff600862');
  c.restore();return true
 }
 // People going about their business behind the interactable residents.
 // Small cached poses keep the crowd inexpensive on mobile.
 const walkers=new Map();
 function pedestrian(c,x,y,h,i,t,dir,reduce){
  const frame=reduce?12:floor((t*7/(PI*2)%1)*12),key=(i%10)*16+frame;
  let cell=walkers.get(key);
  if(!cell){
   cell=document.createElement('canvas');cell.width=80;cell.height=104;
   const g=cell.getContext('2d');
   G.V10Residents.draw(g,40,101,95,i%10,frame*PI/42,!reduce,1);
   walkers.set(key,cell);
  }
  c.save();c.translate(x,y);c.scale(dir,1);c.globalAlpha=.68;
  c.drawImage(cell,-.421*h,-1.06*h,.842*h,1.094*h);c.restore()
 }
 function people(c,{W:w,H:h,t,plane:p,camX:x,zoom,zone,reduce,low}){
  if(!G.V10Private)return;
  const small=low||w<660;
  const k=min(1.5,max(.68,zoom*.94));
  c.save();
  try{
   for(let i=0;i<12;i++){
    const pos=w*.5+(263*i-1390-x)*.79;
    if(pos< -100||pos>w+100)continue;
    shine(c,pos,p+11,96,23,'#ecc34438');
    if(!small){
     const u=(t*.23+i*.271)%1;
     shine(c,pos+sin(u*6)*16,p-91*u,21+u*36,21+40*u,'#e2d8b116')
    }
   }
   if(!G.V10Residents)return;
   for(let i=0;i<(small?8:16);i++){
    const dir=i%2===0?1:-1;
    const pos=w*.5+((i*451+12000+t*dir*(i%3*7+24))%3000-1500-x)*.774*zoom;
    if(pos< -70||pos>w+70)continue;
    const y=p+(i%3*7+8)*k,ht=(58+i%4*4)*k;
    shine(c,pos,y,20,5,'#070602cf');
    pedestrian(c,pos,y,ht,i,t,dir,reduce)
   }
  }finally{c.restore()}
 }
 function mural(c,s,front){
  const {W:w,H:h,plane:p,camX:x,zone,day,zoom}=s;
  const tw=max(w*1.04,1132)*(1+.24*(zoom-1));
  const th=min(p,max(377,tw*.298));
  const start=(w-tw)*.5-x*.32;
  const cut=zone===2?554:558;
  fill(c,0,0,w,p+2,'#0d0c08');
  for(let u=start+floor(-start/tw)*tw;u<w;u+=tw){
   if(th<p)c.drawImage(front,20,0,1560,84,u,0,tw+1,p-th+1);
   c.drawImage(front,20,0,1560,cut,u,p-th,tw+1,th+1)
  }
  if(zone!==2){
   if(day){
    c.globalCompositeOperation='screen';
    c.globalAlpha=1-dusk;
    wash(c,0,p*.56,w,['#78280e88','#f79532ce','#ffab3010','#ffab3000']);
    shine(c,w*.66-x*.08,p*.195,150,86,'#ffd4456a');
    c.globalAlpha=dusk;
    wash(c,0,p*.50,w,['#5d050774','#d8110caf','#db130210','#de3d0000']);
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
   }else{
    wash(c,0,p,w,['#030405f5','#070909b3','#10181133','#12231212','#12101000']);
   }
  }
 }
 G.QPho991.backdrop=function(c,s){
  const {day,zone,plane:p,W:w}=s;
  const front=request(names[zone]);
  c.save();
  try{
   c.beginPath();c.rect(0,0,w,p+1);c.clip();
   if(front){mural(c,s,front);return true}
   const done=old.apply(this,arguments);
   if(done){
    c.globalCompositeOperation='multiply';fill(c,0,0,w,p,day?'#ffbc73':'#c09972');
    c.globalCompositeOperation='source-over';
    wash(c,0,p,w,day?[dusk>.5?'#c11915bb':'#fa6a1ae0','#d3281426','#310b0f4b']:['#020407db','#0008090c','#1015055e']);
   }
   return done
  }catch(e){errors++;return old.apply(this,arguments)}
  finally{c.restore()}
 };
 // Caption replacements only in the streets. No changes to story ids, routes,
 // save records or the two time slots used by the calendar.
 if(G.MutationObserver){
  const captions=new MutationObserver(records=>{
   for(const r of records)for(const el of r.addedNodes){
    const d=el.nodeType===1?el:el.parentElement;
    if(!d?.closest?.('#do99'))continue;
    const walk=document.createTreeWalker(el,4);
    for(let n=el;n;n=walk.nextNode())if(n.nodeType===3){
     const next=label(n.data);
     if(next!==n.data)n.data=next
    }
   }
  });
  captions.observe(document.body,{subtree:true,childList:true})
 }
 if(G.V10Private)request('pho');
 G.V10Pho=Object.freeze({light,paving,bounce,stride:295*.218*2,figure:.86,people,scenery,name:label,get stats(){return {version,dusk,errors}}});
})();
