// Quận 444 • Hàm Vôi + Chùm Nhiễu. Original v15 prints, isolated preview.
// Registration uses the same 244 × 199 plates as the street encounters.
(()=>{
'use strict';
const D=document;
const PI=Math.PI,TAU=PI*2,{sin,cos,round,max,min}=Math;
const dark='#0b0911',coal='#18121d',bone='#fff3d8',copper='#aa6938',brass='#efb467';
const chalk=['#282033','#3b3351','#634a74','#ab75ab','#d7a1d4','#fbe1fc'];
const sea=['#091321','#1c3542','#2a5967','#58a6a5','#8fe3cf','#e1fcce'];
const signal=['#200f22','#43203d','#852951','#d3456c','#ed798f','#ffa8c2'];
const cobalt=['#19132b','#362e5a','#50499c','#7771cf','#92a5ff','#dae2ff'];
const gold=['#26161a','#532722','#a74a26','#e78633','#fcc862','#fff5bf'];
const slate=['#160e1d','#302334','#483450','#71627d','#a09bbb','#efe8db'];
const buffer=(w,h)=>{const c=D.createElement('canvas');c.width=w;c.height=h;return c};
const random=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const cache=new Map();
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
 if(index===1&&agitated){
  for(const [y,dy,x] of [[38,2,-4],[114,3,5],[119,1,-2],[136,1,4]]){
   c.drawImage(cv,0,y,frameW,dy,x,y,frameW,dy)
  }
 }
 if(cache.size>=94)cache.delete(cache.keys().next().value);
 cv.v10Inked=true;cache.set(key,cv);return cv
}

const ease=k=>(k=max(0,min(1,k)),k*k*(3-2*k));
function draw(ctx,images,who,x,y,h,dir,t=0,action='idle',p=0,reduce=false){
 if(!(h>0)||(who!=='mob1'&&who!=='mob2'))return false;
 const id=+(who==='mob2'),face=dir<0?-1:1;
 const time=reduce?0:Math.floor(t*24+1e-6)/24;
 const run=action==='run'||action==='dash',attack=['attack','heavy','wind','strike'].includes(action);
 const k=max(0,min(1,p||0)),a=action==='wind'?.4*k:action==='strike'?.4+.6*k:k;
 let exposure=0,charge=false;
 if(attack){
   if(reduce)exposure=a<.43?59:66;
   else if(a<.42)exposure=48+Math.floor(a/.42*14);
   else if(a<.68)exposure=62+Math.floor((a-.42)/.26*8);
   else exposure=70+Math.min(7,Math.floor((a-.68)/.32*8));
   charge=!reduce&&exposure>=58&&exposure<=62;
 }
 const n=exposure?((exposure-48)%24)/2:Math.floor(time*(run?16:9)+id*5)%12;
 const im=sprite(id,n,charge,exposure);
 const height=h*(id?1.05:1.10),width=height*frameW/frameH;
 ctx.save();
 try{
   ctx.translate(x,y);
   ctx.scale(face,1);
   if(action==='dead'){
     const q=reduce?1:ease(k);
     ctx.globalAlpha*=1-q*.79;
     ctx.translate(-h*.12*q,-h*.12*q);
     ctx.rotate(-.21*q);
     ctx.scale(1+.11*q,1-.72*q);
   }else if(action==='hurt'&&!reduce){
     const hit=sin(PI*ease(k));
     ctx.translate(-.064*h*hit,-.075*h*hit);
     ctx.rotate(-.12*hit);
   }else if(attack&&!reduce){
     const wind=sin(PI*min(1,a/.44)),strike=ease((a-.34)/.12)*(1-ease((a-.49)/.36));
     ctx.translate((strike*(id?.075:.19)-.062*wind)*h,-(.09*wind+.045*strike)*h);
     ctx.rotate(.085*strike-.075*wind);
   }else if(run&&!reduce){
     const stride=time*TAU*(id?2.02:2.74);
     ctx.translate(.022*h*sin(stride),-h*(.083-.063*cos(stride)));
     ctx.rotate(.035+.049*sin(stride));
   }
   ctx.imageSmoothingEnabled=true;
   ctx.drawImage(im,-width*.5,-height*(id?1:.922),width,height);
   return true;
 }finally{ctx.restore()}
}
window.MXSwarm=Object.freeze({files:Object.freeze({}),draw});
})();
