// Quận 444 · Tờ dị bản 01–02. Inked at the resolution of the field camera.
// Standard enemies keep their own collision, targeting, scan identity and tells.
(()=>{
'use strict';
const G=globalThis,D=document;
if(G.Q15Beasts||!G.Path2D)return;
const PI=Math.PI,TAU=PI*2,{sin,cos,round,max,min}=Math;
const still=matchMedia('(prefers-reduced-motion: reduce)');
const quiet=()=>still.matches||!!G.Q4J?.state?.reduce;
const dark='#0b0911',coal='#18121d',bone='#fff3d8',copper='#aa6938',brass='#efb467';
const chalk=['#282033','#3b3351','#634a74','#ab75ab','#d7a1d4','#fbe1fc'];
const sea=['#091321','#1c3542','#2a5967','#58a6a5','#8fe3cf','#e1fcce'];
const signal=['#200f22','#43203d','#852951','#d3456c','#ed798f','#ffa8c2'];
const cobalt=['#19132b','#362e5a','#50499c','#7771cf','#92a5ff','#dae2ff'];
const gold=['#26161a','#532722','#a74a26','#e78633','#fcc862','#fff5bf'];
const slate=['#160e1d','#302334','#483450','#71627d','#a09bbb','#efe8db'];
const buffer=(w,h)=>{const c=D.createElement('canvas');c.width=w;c.height=h;return c};
const random=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const cache=new Map(),backdrops=[];
const frameW=244,frameH=199;
const dither=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
// Quantise only our own transparent cutouts when first built. Never sample a game frame.
function print(c,w,h,grain,seed){
 const px=c.getImageData(0,0,w,h),a=px.data,r=random(seed);
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
  if(a[i+3]<92){a[i+3]=0;continue}
  const v=(dither[((y&3)<<2)+(x&3)]-7.5)*1.36+(r()-.5)*grain;
  a[i+3]=255;
  for(let k=0;k<3;k++)a[i+k]=round((a[i+k]+v)/13)*13;
 }
 c.putImageData(px,0,0)
}
function tools(c,seed){
 const r=random(seed);
 c.lineJoin='round';c.lineCap='round';
 function cut(d,f,s=dark,w=2){
  const p=typeof d==='string'?new Path2D(d):d;
  if(f){c.fillStyle=f;c.fill(p)}
  if(s&&w){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
  return p
 }
 const shade=(d,f)=>cut(d,f,null);
 const line=(d,f=dark,w=1.25)=>cut(d,null,f,w);
 function oval(x,y,w,h,f,k=1.6,edge=dark){
  const p=new Path2D();p.ellipse(x,y,w,h,0,0,TAU);return cut(p,f,edge,k)
 }
 function at(x,y,s,angle,draw,face=1){
  c.save();c.translate(x,y);c.scale(s*face,s);c.rotate(angle);draw();c.restore()
 }
 function score(x,y,n,l,a=0,col=dark){
  at(x,y,1,a,()=>{
   for(let j=0;j<n;j++)line('M'+j*2.3+' '+(r()*2)+'l'+(-l*.45)+' '+(l*(.52+r()*.64)),col,.53+r()*.83)
  })
 }
 function cable(d,w,pal,fluted=false){
  line(d,dark,w+3.3);line(d,pal[1],w+.3);c.save();
  c.translate(-.6,-w*.16);line(d,pal[3],w*.59);
  c.translate(-.3,-w*.17);line(d,pal[5],max(.9,w*.13));
  if(fluted){c.setLineDash([1.4,4,2,6]);line(d,dark,w*.92)}
  c.restore()
 }
 function rivet(x,y,s=3){
  oval(x,y,s,s,copper,1.35);oval(x-.58,y-.9,s*.58,s*.53,brass,0);line('M'+(x-s*.43)+' '+(y+.03)+'l'+s*.9+' -1')
 }
 function spike(x,y,s,a,p=slate){
  at(x,y,s,a,()=>{
   cut('M-6 3Q-7-11 7-30Q4-12 6 1L-3 5Z',p[2],dark,2.6);
   shade('M-4 1Q-4-10 5-25L0-6 2 0Z',p[4]);line('M-5-2L2-4M-6 1L1 0',p[1]);
  })
 }
 return {at,cut,line,shade,oval,score,cable,rivet,spike,r}
}
// A cracked ceramic drain grown around a jaw. The cheek clamps turn before the fingers spread.
function mouth(c,t,bite,baby){
 const {at,cut,line,shade,oval,score,cable,rivet,spike,r}=tools(c,13);
 const [soot,deep,low,skin,rose,glare]=chalk;
 const breathe=sin(t),lag=sin(t-.9);
 function fang(x,y,h,w,side){
  at(x,y,1,0,()=>{
   c.scale(1,side);
   const dx=round((r()-.5)*6);
   cut('M'+(-w)+' 0 Q0-6 '+w+' 0 Q'+(w-1)+' '+(h*.72)+' '+dx+' '+h+' Q'+(-w+1)+' '+(h*.7)+' '+(-w)+' 0Z',rose,dark,1.9);
   shade('M'+(-w+1)+' 0Q0-3 '+(w*.43)+' 1L'+dx+' '+(h-4)+'Z',bone);
   line('M'+(-w*.18)+' 2l'+(dx*.4)+' '+h*.4,glare,.86);
  })
 }
 function hand(x,y,s,a,side){
  at(x,y,s,a,()=>{
   cut('M-14-6Q-24-5-20 5L-14 12-7 22 16 16 18-7 6-12Z',low);
   for(let j=3;j>=0;j--)at(-10+j*7,2+j%2*2,1-j*.043,(j-1.5)*(.17+.09*bite),()=>{
    cut('M-4-3Q-5 7-3 11L-6 21-4 27 2 25 5 7 3-4Z',skin);
    shade('M-3 0L1-1 0 8-4 13Z',rose);line('M-4 12L3 10M-3 17L3 15',deep,1);
    cut('M-5 19L1 21-4 33-7 25Z',glare,dark,1.32)
   });
   shade('M-14-6L7-9 15-3 7 5-7 6Z',rose);score(0,-5,6,6,.1,low)
  },side)
 }
 for(const side of [-1,1])at(122,0,1,0,()=>{
  if(!baby){
   cable('M39 143C97 178 123 91 76 74C57 65 68 25 97 33',6,slate,true);
   at(94,33,1,.24*lag,()=>{
    cut('M-7 1L-2-12 10-13 14-1 3 7Z',low);oval(6,-7,7,6,dark,1.5);oval(7,-9,4,2,brass,0)
   })
  }
  at(48,114+lag*3,1,.065*breathe-.17*bite,()=>{
   cut('M-13 21Q-21-35 5-41Q26-49 34-13L44 21Q52 37 41 45L9 43Z',deep,dark,3);
   shade('M-7 10Q-14-27 5-37Q22-40 27-18L35 16 24 20 20-1 13 18Z',low);
   shade('M-3-12Q-5-32 5-35Q20-35 19-15L5-22Z',rose);
   shade('M1-28L11-34 16-25 7-26 4-21Z',glare);
   score(18,-17,6,18,-.16,deep);
   cut('M17 3L36-4 43 5 20 14Z',copper,dark,2.4);rivet(30,4);line('M20 4L34-1',brass);
   cut('M18 13Q32 4 42 10Q49 25 32 42L18 53 2 37Z',skin,dark,2.6);
   shade('M19 18Q29 8 40 12L32 25 17 34 10 30Z',rose);line('M22 18L36 14 23 25',glare,3.3);
   score(22,29,7,9,.2,low);hand(17,43,.88,.63+.12*lag,1)
  })
 },side);
 cut('M67 105Q54 152 87 170L117 176 158 169Q192 151 174 95Z',deep,dark,4);
 for(let j=0;j<4;j++)at(122,141+j*8,1-j*.11,-.08,()=>{
  cut('M-42-4Q-7 5 41-6Q18 15-30 7Z',low);line('M-39-3Q-12 4 28-3',rose,1)
 });
 if(!baby)for(const side of [1,-1])at(122,0,1,0,()=>{
  cable('M31 123Q51 156 17 171',4,signal);
  spike(41,73,.81,.26,slate);
  for(let j=0;j<3;j++)at(28,113+j*10,.87-j*.07,-j*.17,()=>{
   cut('M-4 8Q20 3 26-19L30-17Q32 5 2 16Z',copper);
   line('M2 8Q20 3 28-16',brass,2.4);score(6,8,4,5,-.5)
  })
 },side);
 const y=84+3*breathe-9*bite;
 at(122,y,baby?.86:1,.048*lag+.042*bite,()=>{
  c.save();c.scale(1,1+.25*bite);
  cut('M-49-24Q-35-61 6-46Q57-35 50 0Q47 44 4 51L-35 39Q-54 21-49-24Z',soot,dark,3);
  cut('M-43-14Q-36-32-4-25Q27-31 43-13L39 28Q9 47-29 31Z','#090711',dark,3);
  line('M-34 28Q-15 8 4 26Q26 42 36 8','#603154',4);
  c.restore();
  at(0,11*bite+4+2*lag,1,.025*lag,()=>{
   cut('M-49 8Q-40 20-34 18L-8 26 18 23 44 9Q55 43 16 53L-13 51Q-46 51-49 8Z',low,dark,3);
   shade('M-37 33L-11 34 22 30 42 21 33 34 7 45-24 43Z',skin);
   line('M-34 35Q8 53 37 27',rose,3);score(-29,39,9,9,.14,deep);
   for(let i=-3;i<=3;i++)fang(i*11.4,30-i*i*1.14,14+((i+4)%3)*3.2,5+r(),-1);
   line('M-42 21Q-32 29-7 31L20 31Q33 29 41 19',skin,2.4)
  });
  at(0,-4-5*bite+2*breathe,1,.016*breathe,()=>{
   cut('M-54-3Q-58-40-37-53Q-18-71 17-63Q40-60 50-28L54 4 37-5 11-12-17-9-39-6-48 11Z',low,dark,3.4);
   shade('M-45-3L-46-32Q-35-62-1-61Q42-64 49-20L48-3 23-17-6-15-31-15Z',skin);
   shade('M-23-41Q-14-65 15-60Q35-55 42-29L28-25 18-32 1-30-3-37Z',rose);
   shade('M-10-52Q1-64 25-53L36-39 20-43 15-49 2-44Z',glare);
   line('M-48-13L-37-23-9-22M-32-27Q-15-31-5-26M21-24L40-19 46-9',low,2.1);
   line('M-35-16Q-12-19 2-15M19-21Q35-16 40-9',glare,2.7);
   line('M-23-55L-21-43-11-39-16-32-5-22M-21-43L-30-38M-12-39L-4-46M40-38L34-30 39-24',deep,1.3);
   score(-41,-38,9,13,-.42,deep);score(12,-30,5,6,.19,low);
   for(let i=0;i<8;i++){
    const x=(i-3.5)*10.9;
    fang(x,-10+5*(x/40)**2,i===1||i===6?26:14+(i*3)%7,4.9+r()*1.3,1)
   }
   for(let i=0;i<8;i++)line('M'+(-44+i*11)+' -5q4 -8 10 -5',skin,2.6);
   for(const sign of [-1,1])at(0,0,1,0,()=>{
    cut('M44-10L50-21 57 2 50 23 40 28 46 8Z',deep);
    line('M50-8L51 14 45 22',skin,2.8);rivet(49,8,3)
   },sign)
  })
 });
 if(!baby)for(const s of [-1,1])at(122,0,1,0,()=>{
  line('M32 79Q43 119 32 '+(134+lag*6),glare,1.24);oval(32,135+lag*6,1.25,2,glare,.7)
 },s)
}
function prism(c,t,charge){
 const {at,cut,line,shade,oval,score,cable,rivet,spike,r}=tools(c,29);
 const v=sin(t),lag=sin(t-1.14),hum=sin(t*2);
 function gem(x,y,s,p,a){
  at(x,y,s,a,()=>{
   cut('M-13-4L-5-15 9-12 15-1 7 14-7 11Z',p[1],dark,2.5);
   shade('M-11-4L-4-13 8-10 11-2-1 3Z',p[3]);shade('M-10-4L-5-12 3-10 1-5Z',p[5]);
   shade('M-6 1L2-5 12-2 7 11 1 9Z',p[2]);line('M-9 2L0 4 10-3M-4-12L0-5',p[4],1.25);
   line('M1 5L4 11',dark)
  })
 }
 function wing(){
  cut('M0 4L-4-30 9-47 14-78 30-69 32-52 40-61 44-32 28-11 21 2Z',cobalt[1],dark,3);
  shade('M3-9L2-27 16-43 19-70 27-60 23-23Z',cobalt[3]);
  shade('M31-27L19-11 38-52 39-33Z',signal[3]);
  line('M4-19L16-57 19-71M23-14L34-42',sea[4],2.4);
  line('M10-20L13-34 20-32 22-40M23-50L28-56',cobalt[5],1.4);
  score(21,-60,7,13,.6);gem(13,-18,.67,sea,.4)
 }
 function hook(x,y,s,a,pal){
  at(x,y,s,a,()=>{
   cut('M-9-4L9-12 24-6 31 6 43 16 48 39 41 60 26 65 35 46 23 25 12 21-6 8Z',pal[1],dark,3);
   shade('M-4 2L8-8 20-4 39 20 26 20 16 15 2 9Z',pal[3]);
   shade('M3-3L9-7 19-3 24 5 16 3 11 5Z',pal[5]);
   cut('M13 11L0 34 2 51 13 61 9 41 25 25Z',pal[2]);
   line('M10 21L3 33 4 50M34 15L44 32 41 48',pal[4],2);
   gem(24,12,.76,gold,-.15);
   score(25,23,8,8,-.2);spike(12,3,.72,.3,sea);rivet(3,3,4)
  })
 }
 for(let s of [-1,1])at(122,0,1,0,()=>{
  at(30,105,1,.27*s+.15*v+.21*charge,wing);
  cable('M24 137C108 121 75 31 95 35Q107 38 91 58',5,s===1?signal:sea,true);
  for(let i=0;i<3;i++)at(22+i*6,133-i*11,1,.12*v-.3*i,()=>{
   cut('M-7-9L26-11 43-4 58 19 58 38 47 28 37 10 22 8 9 20Z',slate[2],dark,3);
   shade('M6 3L22-9 43-2 52 15 39 4 29 2Z',cobalt[3]);
   line('M26-8L42-2 47 6',sea[4],2.1);rivet(41,0,4);
   spike(26,-8,.63,.7,signal)
  });
  hook(23,128+4*lag,.94,.16-.23*charge,s>0?cobalt:signal)
 },s);
 // A broken speaker bell surrounding nine rotating teeth and a wound copper coil.
 at(122,105+3*v,1,.08*lag,()=>{
  cut('M-45 36L-65-11-43-36-6-53 44-37 62-4 43 41 3 58Z',slate[1],dark,4);
  for(const side of [-1,1])at(0,0,1,0,()=>{
   for(let i=0;i<5;i++)at(20,-32+i*17,1-i*.06,.62-.2*i,()=>{
    cut('M5-12Q24-19 42-11L35 2 17 14 2 11Z',cobalt[2]);
    shade('M8-9L33-13 21-4 4 0Z',sea[3]);line('M15-10L32-12',sea[5],2);score(22,-4,6,10)
   });
   cable('M22 42C44 22 72 19 54-19',4,signal,true);
  },side);
  oval(0,6,41,44,cobalt[1],3.6);oval(0,6,33,34,slate[0]);
  for(let j=0;j<9;j++)at(0,6,1,j*TAU/9+.095*v+.24*charge,()=>{
   cut('M-11-38L8-39 12-26 3-4-7-24Z',sea[2],dark,1.8);
   shade('M-7-36L5-37 9-27 2-29-5-16Z',sea[3]);
   shade('M-6-36L3-36 7-28 0-30-5-22Z',sea[5]);rivet(0,-34,2.7)
  });
  const swell=14+1.6*hum+4*charge;
  oval(0,6,swell,swell+1,signal[1],3);oval(0,6,swell*.75,swell*.76,gold[3],2);
  oval(0,6,5,9,dark,0);oval(-4,1,2,3,bone,0);
  for(const s of [-1,1])at(0,0,1,0,()=>{
   cut('M24 14L44 20Q39 53 13 59Q31 42 24 14Z',gold[2]);
   line('M28 18L37 22 30 40 23 46',gold[4],3.5);score(36,21,4,10,.43)
  },s)
 });
 at(111,61+v*4,1,.1*lag-.1*charge,()=>{
  cable('M-38 20C-86-14-24-63 14-39Q40-22 63-29',4,sea);
  for(let i=-2;i<=2;i++)spike(i*16,-14-Math.abs(i)*3,i*.39,1+.16*v,signal);
  const groups=[[0,-27,1.46,sea],[-23,-21,1.1,cobalt],[-45,-6,1.2,gold],[27,-23,1.29,signal],[48,-9,1.08,sea],[1,-8,1.6,cobalt],[-24,0,1.15,signal],[29,1,1.26,gold],[-50,19,.87,sea],[48,15,.97,signal]];
  for(let i=0;i<groups.length;i++){
   const [x,y,s,p]=groups[i];gem(x+3*charge*Math.sign(x),y+sin(t+i)*2,s,p,(i%3-1)*.57)
  }
  cut('M-42 11L-29 0 5 10 40-1 52 10 23 26-3 32-21 24Z',cobalt[1],dark,3);
  for(let i=0;i<8;i++)at(-31+10*i,10+sin(i*.48)*9,.78,-.22+i*.06,()=>{
   cut('M-6-5L4-7 7 4 3 17-4 6Z',gold[3]);shade('M-5-4L2-6 2 9Z',gold[5])
  });
  line('M-36 4L-4 14 35 6',signal[4],3);
  for(const s of [-1,1])at(0,0,1,0,()=>{
   for(let i=0;i<3;i++){
    const x=43+i*5,y=-9+i*12;
    line('M'+x+' '+y+'q20 '+(-19+i*5)+' '+(45+3*v)+' '+(-13+i*12),s>0?gold[4]:sea[4],1.5)
   }
  },s)
 })
}
function sprite(index,n=0,agitated=false,code=0){
 const key=code?1000+index*100+code:index*100+n+Number(agitated)*16;
 if(cache.has(key))return cache.get(key);
 const cv=buffer(frameW,frameH),c=cv.getContext('2d',{willReadFrequently:true});
 const t=n*TAU/12,amount=code>=48?
    (code<62?.25+.75*(code-48)/13:code<70?1-.95*(code-62)/7:.06+.22*(code-70)/7):
    agitated?1:.15*(1+sin(t*2));
 if(index===1)prism(c,t,amount);else mouth(c,t,amount,index===2);
 print(c,frameW,frameH,index===1?41:52,7);
 if(index===1&&(n===2||n===8||agitated)){
  for(const [y,dy,x] of [[38,2,-4],[114,3,5],[119,1,-2],[136,1,4]]){
   c.drawImage(cv,0,y,frameW,dy,x,y,frameW,dy)
  }
 }
 if(cache.size>=94)cache.delete(cache.keys().next().value);
 cv.v10Inked=true;cache.set(key,cv);return cv
}
// No roll against the encounter generator. A rare shell is worn by one real enemy,
// never added to a wave, so combat tasks, the collection and the tell remain intact.
const variants=new WeakMap(),roll=random(Date.now()>>>0);
let room=null;
if(typeof Q4!=='undefined'&&Q4.onEnter){
 Q4.onEnter.push(s=>{
  room=null;
  if(!s||s.practice||s.boss||s.dem||s.special||s.song!=null||s.relay||s.sg||
     !ldContract||ldContract.boss||ldContract.arena999||q4StoryRoute(ldContract)||
     G.Q59Tap?.active||G.Q80Training?.active||G.Q444Wanted?.active||G.Q14Train?.active)return;
  if(roll()>.45)return;
  const wet=s.theme==='kenh'||s.z===1,hot=s.zone===3||s.theme==='rap88';
  room={spec:s,index:roll()<(wet?.8:hot?.18:.5)?0:1,seen:false,smalls:0}
 });
 if(G.Q67Art?.art){
  const source=G.Q67Art.art;
  G.Q67Art.art=function(e){
   return variants.has(e)?sprite(variants.get(e)):source.apply(this,arguments)
  }
 }
}
function battle(e,t,x,y,w,h){
 if(!room||!e||e.dead||e.sg||e.dem!=null||e.ar||e.infected64||e.meteor64||e.hem62||
    room.spec!==Q4.spec||!ldAccepted||ldRewarded||mode!=='play'||G.Q14Story?.active||
    G.Q444Wanted?.active||G.Q76Beat?.training||G.Q444StreetHub?.active)return null;
 if(!variants.has(e)){
  if(!enemies.includes(e)||e.qKind?.endsWith('81'))return null;
  if(!room.seen&&h>=40){variants.set(e,room.index);room.seen=true}
  else if(room.seen&&!room.index&&room.smalls<2&&h<=60){
   variants.set(e,2);room.smalls++
  }else return null
 }
 const id=variants.get(e);
 const agitated=e.st==='aim'||e.st==='crouch'||e.st==='warn'||e.qState==='guard'||
     e.qState==='crouch'||['wind','counter','brace'].includes(e.c80?.phase);
 const code=t==null||quiet()?0:G.Q23Beasts?.exposure(e)||0;
 const n=code?(code<32?(code-8)/2:code<48?(code-32)*.75:((code-48)%24)/2):
   t==null||quiet()?0:Math.floor(t*8+(e.phase||0)*3)%12;
 const im=sprite(id,n,code?code>=58&&code<=62:agitated,code),height=h*1.1,width=height*frameW/frameH;
 return {im,x:x+(w-width)*.5,y:y+h-height*.96,w:width,h:height,left:false}
}
// The inspection glass uses a separate 416 pixel photographic plate.
const W=416,H=286;
function spiral(c,x,y,rad,stretch,angle,color,lineWidth){
 c.save();c.translate(x,y);c.scale(1,stretch);c.rotate(angle);c.strokeStyle=color;c.lineWidth=lineWidth;
 c.beginPath();
 for(let i=0;i<127;i++){
  let u=i/126,a=u*13.1,r=rad*(.07+.93*u)+.43*sin(a*8);
  c.lineTo(r*cos(a),r*sin(a))
 }
 c.stroke();c.restore()
}
function backdrop(index){
 if(backdrops[index])return backdrops[index];
 const plate=buffer(W,H),c=plate.getContext('2d',{willReadFrequently:true});
 const {line,cut,shade,oval,r,cable}=tools(c,1841);
 const sky=c.createRadialGradient(206,151,8,205,139,229);
 sky.addColorStop(0,index?'#44305e':'#57574b');sky.addColorStop(.82,index?'#120e27':'#191920');sky.addColorStop(1,'#0d090f');
 c.fillStyle=sky;c.fillRect(0,0,W,H);
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(W,0);c.scale(-1,1)}
  for(let i=0;i<4;i++){
   const x=i*36-11,h=49+r()*86;
   cut('M'+x+' '+h+'l46 -5 11 155 -60 3Z',index?'#120f21':'#141419');
   line('M'+x+' '+h+'l51 -8',index?cobalt[2]:'#515042',3);
   for(let k=0;k<8;k++)if(r()<.67){
    let X=x+r()*25,Y=h+10+r()*55;
    c.fillStyle=index?signal[2]:'#766654';c.fillRect(X,Y,3+r()*2,5)
   }
  }
  for(let i=0;i<5;i++)line('M-4 '+(21+i*4)+'Q93 '+(53+i*16)+' 202 17',dark,i?1:3);
  cable('M-10 205Q49 206 39 165T9 124L-7 72',11,index?cobalt:slate,true);
  c.restore()
 }
 cut('M0 197L148 185 416 199 430 299-2 299Z',index?'#111321':'#292727');
 for(let i=0;i<570;i++){
  const x=r()*W,y=195+r()*106;
  c.fillStyle=r()<.52?'#100c1a':index?cobalt[1]:'#534c3e';c.fillRect(x,y,1+r()**4*28,r()*2)
 }
 if(!index){
  const ash='#aaa589';
  for(const [x,y,R,sy,a] of [[65,100,44,.96,.02],[339,83,42,1,2.4],[194,110,111,.82,.41],[111,164,36,.76,2.1],[310,143,38,.9,3.13],[198,244,130,.2,0],[39,256,37,.47,0],[377,247,48,.5,.4]]){
   spiral(c,x,y,R,sy,a,'#57564d',R/8);
   spiral(c,x-3,y-2,R,sy,a,ash,R/17)
  }
  line('M-3 185Q47 148 29 122M352 107Q365 136 422 139M-2 201Q67 177 54 137M-10 277L176 290 426 264',ash,4);
 }else{
  for(let i=0;i<13;i++){
   const a=i*TAU/13;
   line('M208 117L'+(208+211*cos(a))+' '+(117+133*sin(a)),i%2?signal[1]:cobalt[1],2)
  }
  for(let j=0;j<180;j++){
   const x=r()*W,y=r()*H;
   c.fillStyle=[sea[3],signal[3],cobalt[4],gold[3]][j%4];c.fillRect(x,y,1.2+r()**5*14,1.5)
  }
  for(let j=0;j<6;j++)spiral(c,208,110,136+j*8,.7,.05*j,j%2?cobalt[1]:signal[1],.8);
  for(let side of [1,-1]){
   c.save();if(side<0){c.translate(W,0);c.scale(-1,1)}
   for(let j=0;j<6;j++){
    let x=11+j*15;
    const p=j%2?cobalt:signal;
    cut('M'+x+' 231l'+(j-3)*5+' -'+(26+r()*67)+' 23 48 -7 39Z',p[1]);
    line('M'+x+' 225l'+(j-3)*4+' -38',p[3],2)
   }
   c.restore()
  }
 }
 print(c,W,H,31,988);
 c.globalAlpha=.48;c.fillStyle='#0d0911';c.fillRect(0,0,W,H);c.globalAlpha=1;
 backdrops[index]=plate;
 return plate
}
function display(c,idx,t,bang){
 const {line,oval}=tools(c,142);
 const n=round(t*8)%12;
 c.drawImage(backdrop(idx),0,0);
 c.save();c.globalAlpha=.89;
 oval(206,224,125,13,dark,0);
 if(!idx){
  for(let i of [-1,1]){
   const x=208+i*142,y=237+12*i;
   oval(x,y,42,6,dark,0);
   c.save();c.translate(x,y+sin(t*4)*2);c.rotate(-i*.13);c.scale(-i,1.34);
   c.drawImage(sprite(2,(n+(i===1?3:9))%12,bang>0),-48,-75,97,81);c.restore();
  }
 }
 c.restore();
 const scale=idx?1.16:1.12;
 c.save();c.translate(208,240);
 c.scale(scale*(1+bang*.055),scale*(1+bang*.064));
 c.drawImage(sprite(idx,n,bang>.18),-122,-195);
 c.restore();
 if(idx){
  for(let i=0;i<12;i++){
   let u=i*11.21,star=1.3+2*(.5+.5*sin(u+t*3));
   let x=208+sin(u*3)*156,y=121+cos(u*2.1)*101;
   line('M'+(x-star)+' '+y+'h'+star*2+'M'+x+' '+(y-star*2)+'v'+star*4,i%2?sea[4]:signal[4],1)
  }
 }
}
const specimens=[
 {name:'Hàm Vôi',place:'MÉ KÊNH ĐEN',type:'Vỏ sứ',note:'Vôi rơi thành từng vòng. Hàm lớn vừa nghiến, hai hàm nhỏ đã nghiến theo.',tell:'Canh vệt đỏ dưới chân. Lướt khỏi tầm ngoạm.',reaction:'Ba bộ hàm cùng há ra.',detail:'Mẻ răng bên trái. Có dây đồng ghim sát lợi.'},
 {name:'Chùm Nhiễu',place:'RẠP MA MỊ',type:'Lõi cộng hưởng',note:'Vảy tách thành từng dải màu. Tưởng cả bầy, hóa ra chỉ một con.',tell:'Nhìn vòng ngắm dưới chân, đừng đuổi theo vệt màu.',reaction:'Lõi rung, vảy lệch khỏi thân.',detail:'Giữa chùm vảy có một màng loa. Nó co lại theo từng nhịp.'}
];
let active=null;
function open(index=0,onClose){
 if(active){active.switchTo(index);return}
 const last=D.activeElement;
 const dlg=D.createElement('dialog');
 dlg.id='book15';dlg.setAttribute('aria-labelledby','book15Title');
 dlg.innerHTML='<div class="leaf15">'+
 '<header><div><svg width="34" height="28" viewBox="0 0 34 28" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M2 4L11 3 17 7 24 3 32 4 31 23 22 21 17 25 10 21 3 23ZM17 7V24M6 8L13 10M6 13L13 15M21 10L28 8M21 15L28 13"/></svg>Sổ dị thể</div><button type="button" class="exit15" aria-label="Đóng sổ"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path stroke="currentColor" stroke-width="2.8" d="M3 3L20 20M20 2L3 19"/></svg></button></header>'+
 '<main><section class="view15"><button type="button" class="plate15" aria-label="Gõ vào kính quan sát"><canvas width="416" height="286"></canvas></button><div class="paper15" aria-live="polite"></div></section>'+
 '<section class="notes15"><div class="serial15"><b></b><i></i></div><h2 id="book15Title"></h2><p></p><div class="warning15"><em>Ghi chú khi đấu</em><span></span></div>'+
 '<div class="tools15"><button type="button" class="strike15">Gõ kính</button><button type="button" aria-pressed="false" class="lens15">Soi gần</button></div></section></main>'+
 '<footer><button type="button" class="leafPrev15" aria-label="Mẫu trước">‹</button><output></output><button type="button" class="leafNext15" aria-label="Mẫu sau">›</button></footer></div>';
 const q=s=>dlg.querySelector(s),canvas=q('canvas'),c=canvas.getContext('2d'),glass=q('.plate15'),readout=q('.paper15');
 c.imageSmoothingEnabled=false;
 const sample=buffer(W,H),g=sample.getContext('2d');
 g.imageSmoothingEnabled=false;
 let page=0,focus=false,dx=208,dy=108,raf=0,start=0,end=0,next=0,pressed=null,alive=true,tick=0;
 const speak=(f,d)=>{if(typeof sound==='function'&&typeof mute!=='undefined'&&!mute)try{sound(f,d,'triangle',.032)}catch{}};
 function paint(ms){
  const calm=quiet(),t=calm?0:ms*.001,bang=ms<end?(calm?.65:max(0,1-(ms-start)/590)):0;
  display(g,page,t,bang);
  c.drawImage(sample,0,0);
  if(focus){
   const x=min(W-62,max(62,dx)),y=min(H-62,max(62,dy));
   c.save();c.beginPath();c.arc(x,y,59,0,TAU);c.clip();
   c.drawImage(sample,x-32,y-32,64,64,x-60,y-60,120,120);
   c.restore();
   for(const [r,col,w] of [[61,dark,4],[60,brass,2],[57,bone,.8]]){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()
   }
   for(let j=0;j<4;j++){
    const a=j*PI/2;c.beginPath();c.moveTo(x+54*cos(a),y+54*sin(a));c.lineTo(x+66*cos(a),y+66*sin(a));c.stroke()
   }
  }
  if(bang>0&&!calm){
   c.save();c.strokeStyle=page?sea[4]:chalk[5];c.globalAlpha=bang*.85;
   c.beginPath();c.arc(dx,dy,6+62*(1-bang),0,TAU);c.stroke();c.restore()
  }
 }
 function run(ms){
  if(!alive)return;
  if(ms>next&&!D.hidden&&(!quiet()||tick||ms<end+140)){
   paint(ms);next=ms+62;tick=0
  }
  raf=requestAnimationFrame(run)
 }
 function setLens(on){
  focus=on;dx=200;dy=page?133:111;
  q('.lens15').setAttribute('aria-pressed',String(on));
  q('.lens15').textContent=on?'Thu lại':'Soi gần';
  glass.setAttribute('aria-label',on?'Di chuyển kính lúp trên dị thể':'Gõ vào kính quan sát');
  readout.textContent=on?specimens[page].detail:'Chạm vào hình để gõ kính.';
  tick=1
 }
 function switchTo(i){
  page=i===1?1:0;
  const f=specimens[page];
  end=-1000;dlg.dataset.page=String(page);
  q('.serial15 b').textContent='MẪU 0'+(page+1);q('.serial15 i').textContent=f.place;
  q('h2').textContent=f.name;q('p').textContent=f.note;
  q('.warning15 span').textContent=f.tell;
  q('output').textContent='0'+(page+1)+' / 02';
  setLens(false);paint(performance.now())
 }
 function hit(){
  start=performance.now();end=start+590;tick=1;
  speak(page?382:152,.09);speak(page?564:88,.13);
  readout.textContent=specimens[page].reaction;
  q('.strike15').classList.add('tapped15');
  setTimeout(()=>q('.strike15')?.classList.remove('tapped15'),130)
 }
 function aim(e){
  const box=glass.getBoundingClientRect();
  dx=(e.clientX-box.left)/box.width*W;dy=(e.clientY-box.top)/box.height*H;tick=1;
 }
 glass.onpointerdown=e=>{
  pressed=e.pointerId;glass.setPointerCapture?.(pressed);aim(e);if(!focus)hit()
 };
 glass.onpointermove=e=>{if(focus&&(e.pointerType==='mouse'||e.pointerId===pressed))aim(e)};
 glass.onpointerup=glass.onpointercancel=()=>{pressed=null};
 glass.onclick=e=>{if(!e.detail)hit()};
 q('.lens15').onclick=()=>{setLens(!focus);speak(487,.066)};
 q('.strike15').onclick=()=>{dx=202;dy=page?132:103;hit()};
 q('.leafPrev15').onclick=q('.leafNext15').onclick=()=>{speak(212,.045);switchTo(1-page)};
 q('.exit15').onclick=()=>dlg.close();
 dlg.addEventListener('close',()=>{
  if(!alive)return;
  alive=false;cancelAnimationFrame(raf);dlg.remove();active=null;
  if(last?.isConnected)last.focus({preventScroll:true});
  if(typeof onClose==='function')onClose()
 },{once:true});
 D.body.prepend(dlg);active={switchTo};switchTo(index);
 dlg.showModal();raf=requestAnimationFrame(run);
 return dlg
}
G.Q15Beasts=Object.freeze({open,battle,negative:sprite,get active(){return !!active},get encounter(){return room&&{index:room.index,seen:room.seen,smalls:room.smalls}}});
})();
