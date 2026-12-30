// 10.17 · Thiện, Khang, Dacol. Authored cuts are in source pixels.
// Feet share the existing gait clock, including mirrors and recoil timing.
(()=>{
 'use strict';
 const G=globalThis,D=document,still=G.matchMedia?.('(prefers-reduced-motion:reduce)');
 const {sin,PI}=Math,cap=x=>Math.min(1,Math.max(0,x)),beat=(x,a,b,d)=>{const n=cap(x<b?(x-a)/(b-a):(d-x)/(d-b));return n*n*(3-2*n)};
 const names=['duo72/thien.idle','duo72/khang.idle','ghost/idle','duo72/thien.swallow','duo72/khang.ritual','ghost/evolve'];
 const index=(i,e)=>i-3+(e?3:0);
 const forms=names.map(src=>{const im=new Image();im.src='assets/'+src+'.webp';im.v10Inked=true;return im});
 const image=(i,e)=>forms[index(i,e)];
 const ready=Promise.all(forms.map(im=>im.decode().then(()=>true,()=>false)));
 const cache=new WeakMap();
 const data=[
   {x:92,y:261,color:'#36272b',seam:[99,94,92],glint:[114,80],
   legs:[[76,261,66,305,58,357,30,89],[119,261,123,305,122,356,93,181]],
   upper:[52,155,65,136,72,120,135,123,177,146,181,217,147,222,165,274,45,275,51,242,57,220,70,195,65,167],
   head:[0,0,181,0,181,139,102,137,84,128,71,128,0,132],neck:[93,130],nearTrim:44,
   shoulder:[53,165],arm:[0,135,39,149,52,150,62,158,69,186,53,236,44,264,44,295,29,299,12,297,0,295],
   tail:[0,293,39,293,34,361,0,361],pivot:[22,296]},
  {x:145,y:318,color:'#26171b',glint:[243,244],seam:[142,143,143],
   legs:[[116,316,113,344,107,361,78,136],[167,316,166,344,174,359,141,236]],
   upper:[0,0,227,0,227,144,210,155,201,165,200,210,207,268,224,348,190,337,166,325,131,346,127,330,84,354,11,391,-2,386],
   arm:[184,174,204,151,225,138,263,144,261,185,224,183,207,205,190,209],
   shoulder:[196,182],lamp:[222,164,235,175,253,174,292,204,290,300,211,300,210,262,205,231,204,189],hook:[232,167],flame:[241,247],
   tail:[226,42,309,50,307,145,260,144,224,124],pivot:[266,112]},
  {x:87,y:263,color:'#302525',seam:[101,84,87],glint:[65,116],
   legs:[[69,267,55,315,50,350,15,88],[119,267,108,313,118,350,87,174]],
   upper:[30,122,74,117,106,129,174,145,174,301,126,265,104,261,37,311,32,259,57,258,81,235,68,208,38,174],
   shoulder:[48,171],arm:[0,141,42,146,61,166,65,192,68,217,85,241,64,266,28,253,0,228],
   head:[0,0,174,0,174,145,112,139,71,122,0,129],neck:[88,131]},
  {x:181,y:158,glint:[315,151],pivot:[195,177],shoulder:[207,135],
   tail:[0,239,102,223,141,211,168,175,218,158,272,163,291,184,291,317,0,317],
   wing:[0,0,300,0,279,72,280,126,273,142,212,149,163,120,0,114],
   upper:[0,117,122,139,154,147,198,136,251,126,278,118,358,111,358,207,278,203,242,186,149,177,0,215]},
  {x:198,y:234,glint:[243,209],
   upper:[0,131,136,132,122,59,138,5,264,0,277,92,305,139,379,239,379,393,0,393],
   arm:[255,71,288,23,326,0,368,0,358,38,323,33,296,137,271,125],
   shoulder:[271,84],lamp:[319,17,339,31,353,19,379,48,379,162,312,162,306,86],hook:[337,27],flame:[346,112],
   tail:[0,94,128,94,178,126,146,151,100,154,63,138,0,124],pivot:[144,132],
   moth:[12,48,94,48,84,107,8,107],moth2:[62,0,128,0,128,56,86,56,80,46]},
  {x:122,y:276,color:'#2f2223',seam:[142,124,124],glint:[230,141],
   legs:[[100,277,84,329,83,361,41,124],[155,277,155,326,157,362,126,227]],
   upper:[0,73,83,93,159,126,189,156,223,176,227,303,168,283,126,288,63,321,59,282,98,284,121,257,94,203,34,184,0,178],
   shoulder:[72,192],arm:[17,175,78,158,106,178,121,212,126,237,112,248,127,267,104,291,49,285,17,253],
   head:[0,0,210,0,203,123,158,141,100,126,65,108,0,98],neck:[114,126],
   tail:[160,144,200,118,283,106,283,202,205,173,182,166],pivot:[172,148]}

 ];
 function cut(im,a){
  let x=Infinity,y=x,X=0,Y=0;
  for(let j=0;j<a.length;j+=2){x=Math.min(x,a[j]);X=Math.max(X,a[j]);y=Math.min(y,a[j+1]);Y=Math.max(Y,a[j+1])}
  const cv=D.createElement('canvas');cv.width=X-x;cv.height=Y-y;cv.v10Inked=true;
  const c=cv.getContext('2d');c.translate(-x,-y);
  c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);c.closePath();c.clip();c.drawImage(im,0,0);
  return {cv,x,y};
 }
 function prepare(im,r){
  const p={};cache.set(im,p);
  // Separate the knife at Thiện’s rolled cuff. The thumb, blade and
  // sleeve keep their own pivots. The long cloak follows the lamp hand.
  if(r===data[0]){
   p.bicep=cut(im,[0,141,42,149,57,150,70,168,69,194,56,218,53,228,5,216]);
   p.cuff=cut(im,[3,202,62,211,44,262,42,295,22,300,0,297]);
  }
  if(r===data[1]){
   p.cape=cut(im,[0,139,66,159,107,185,66,278,22,380,0,381]);
  }
  for(const k of ['upper','arm','tail','wing','lamp','head','moth','moth2'])if(r[k])p[k]=cut(im,r[k]);
  if(r.legs)p.legs=r.legs.map(([hx,hy,kx,ky,ax,ay,l,w],i)=>{
   // The hem crosses the boots in the original cel. Give the fringe to the
   // cloak once, so its points never get stretched into the lower leg.
   if(r===data[1])return i?
    [cut(im,[148,310,191,310,191,351,148,351]),cut(im,[148,336,197,336,197,366,148,366]),cut(im,[143,355,208,355,234,372,234,400,143,400])]:
    [cut(im,[92,310,136,310,136,351,92,351]),cut(im,[89,336,136,336,136,368,88,368]),cut(im,[89,357,142,357,142,400,78,400,78,374,87,367])];
   const base=im.height,edge=x=>i?[x,w]:[l,x], [l1,w1]=edge(r.seam[0]),[l2,w2]=edge(r.seam[1]),[l3,w3]=edge(r.seam[2]);
   const trim=j=>i||!r.nearTrim?j:Math.max(j,r.nearTrim);
   return [cut(im,[trim(l1),hy-7,w1,hy-7,w2,ky+7,trim(l2),ky+7]),cut(im,[trim(l2),ky-7,w2,ky-7,w3,ay+7,l3,ay+7]),cut(im,[l3,ay-4,w3,ay-4,w3,base,l3,base])];
  });
  // The chain belongs to the belt, not a knee. Both Dacol costumes
  // borrow the same construction with a different pocket and edge.
  if(r===data[2]||r===data[5]){
   const evo=r===data[5],ox=evo?35:0,oy=evo?15:0;
   const xy=a=>a.map((u,i)=>u+(i%2?oy:ox));
   p.legs[0][0]=cut(im,xy([35,280,59,287,84,268,109,265,89,306,83,320,27,330,23,306]));
   p.legs[1][0]=cut(im,evo?[134,270,182,273,198,319,170,341,126,329]:[95,254,143,255,152,321,88,321,98,291]);
   p.legs[0][2]=cut(im,evo?[49,357,120,357,120,415,42,415]:[16,346,86,346,86,402,17,402]);
   p.legs[1][2]=cut(im,evo?[132,357,220,357,229,415,132,415]:[94,345,171,345,178,401,94,401]);
   p.upper=cut(im,evo?[0,73,83,93,159,126,189,156,223,176,227,282,153,287,140,278,121,299,91,316,66,308,69,277,98,272,121,257,94,203,34,184,0,178]:
    [30,122,74,117,106,129,174,145,174,267,136,262,104,250,87,277,63,294,40,300,33,281,46,260,57,258,81,235,68,208,38,174]);
   // Cover the exposed part of the chain on the moving leg once.
   const a=p.legs[0][0],g=a.cv.getContext('2d');
   g.save();g.translate(ox-a.x,oy-a.y);
   g.globalCompositeOperation='source-atop';
   line(g,38,286,61,285,25,'#3d2d2a');line(g,57,284,94,259,24,'#3d2d2a');
   line(g,36,295,71,283,4,'#624437');line(g,34,304,69,278,4,'#20181b');
   g.restore();
  }
  return p;
 }
 function line(c,x,y,X,Y,w,t){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineCap='round';c.lineWidth=w;c.strokeStyle=t;c.stroke();
 }
 function link(c,p,x,y,u,v,X,Y,U,V){
  c.save();c.translate(X,Y);c.rotate(Math.atan2(V-Y,U-X));c.scale(Math.hypot(U-X,V-Y)/Math.hypot(u-x,v-y),1);
  c.rotate(-Math.atan2(v-y,u-x));c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function part(c,p,x=0,y=0,a=0,X=x,Y=y){
  c.save();c.translate(X,Y);c.rotate(a);c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function glint(c,x,y,k,color){
  if(k<.04)return;
  c.save();c.translate(x,y);c.scale(k,k);
  c.fillStyle=color;c.beginPath();
  for(const [u,v] of [[-12,0],[-2,-2],[0,-15],[2,-2],[12,0],[2,2],[0,15],[-2,2]])c.lineTo(u,v);
  c.closePath();c.fill();c.restore();
 }
 function leg(c,p,r,m,j){
  const [hx,hy,kx,ky,ax,ay,l,w]=r.legs[j],u=m.f,h=hy/u,thick=400-ay/u;
  let b;
  if(m.striding)b=G.V10Motion.stepFoot(m,j,h,Math.min((ax-l)/u,30),Math.min((w-ax)/u,45),thick);
  else if(m.planted){
   b=G.V10Motion.brace(m,j,h,thick);
   b[4]+=(j?1:-1)*m.stance;b[2]+=(j?1:-1)*m.stance*.57;
  }
  else if(m.action==='idle')b=[(hx-r.x)/u,hy/u,(kx-r.x)/u,ky/u,(ax-r.x)/u,ay/u,0];
  else{
   const sign=j?1:-1,bend=m.air*(.32+.68*sin(PI*m.k))+.62*m.dash;
   const x=m.axis+(hx-r.x)/u,y=h+m.sink,X=(ax-r.x)/u+sign*(54*bend+14*m.land)-26*m.dash,Y=400-thick-(j?20:52)*bend;
   b=[x,y,(x+X)/2+18*bend+12*m.land,(y+Y)*.5-sign*19*bend,X,Y,bend*(j?-.12:.56)];
  }
  if(m.striding&&m.run<.57){
   const w=cap(m.run/.57),fade=w*w*(3-2*w);
   const rest=[(hx-r.x)/u,hy/u,(kx-r.x)/u,ky/u,(ax-r.x)/u,ay/u,0];
   for(let i=0;i<6;i++)b[i]=rest[i]+(b[i]-rest[i])*fade;
  }
  b=G.Q15Team.join(m,'chan'+j,b);
  const [x,y,U,V,X,Y,a]=b.map((z,i)=>i===6?z:z*u+(i%2?0:r.x));
  const [up,down,boot]=p.legs[j];
  line(c,x,y,U,V,41*u,'#160f13');line(c,U,V,X,Y,38*u,'#160f13');
  line(c,x,y,U,V,34*u,r.color);line(c,U,V,X,Y,31*u,r.color);
  link(c,up,hx,hy,kx,ky,x,y,U,V);link(c,down,kx,ky,ax,ay,U,V,X,Y);part(c,boot,ax,ay,a,X,Y);
 }
 function torso(c,p,r,m,n){
  const {t,f,phase,run,snap,wind,tilt,hit,dash,air,k}=m;
  const speed=run*(m.move==='walk'?.46:1),turn=phase*PI*2;
  const sway=speed*Math.cos(turn+.30),rebound=.17*hit-.6*tilt;
  const lag=speed*Math.cos(turn-.58),load=speed*Math.cos(turn*2-1.98);
  // Arms are hinged at the shoulder. Hanging lamps respond on a delayed arc.
  if(n===2&&snap>.05&&forms[5].naturalHeight){
   // A black adder tests the air through the lapel before the fangs land.
   const source=m.serpent||forms[5];
   const serpent=(cache.get(source)||prepare(source,data[5])).tail;
   c.save();c.globalAlpha*=snap*.9;
   c.translate(120+snap*16,164);
   c.rotate(-.22+.19*snap-.15*hit+.008*m.aim);
   c.scale(.48+(.37+(m.action==='ult'?.23:0))*snap,.71);
   line(c,-30,12,10,-3,20,'#241b1b');
   part(c,serpent,172,148,0,0,0);
   c.restore();
  }
  if(n===0){
   line(c,60,163,53,232,23,'#271e2c');
   line(c,60,169,52,224,11,'#493143');
  }else if(n===2||n===5){
   const [x,y]=r.shoulder;
   const coat=m.costume?'#646463':'#453126';
   line(c,x+11,y,x+10,y+79,47,r.color);
   line(c,x+14,y,x+9,y+77,32,coat);
   line(c,x+22,y+20,x+15,y+78,4,'#231a18');
   line(c,x+4,y+78,x+27,y+59,8,'#221a19');
   line(c,x+4,y+76,x+25,y+59,2,m.costume?'#b5d0d2':'#997149');
  }else if(p.lamp){
   const [x,y]=r.shoulder;
   line(c,x-14,y+20,x+6,y+3,34,'#201617');
   line(c,x-14,y+20,x+6,y+3,23,m.costume?'#8b5568':'#743933');
  }
  familiar(c,p,r,m,n);
  if(p.cape&&speed)part(c,p.cape,80,196,.20*speed+.07*lag);
  if(n===4)part(c,p.tail,...r.pivot,.08*m.breath+.16*wind-.16*snap-.005*m.aim,144-4*snap,132);
  part(c,p.upper);
  if(p.head){
   const [x,y]=r.neck;
   part(c,p.head,x,y,rebound-.026*sway+.017*load+.022*m.breath+.0018*m.aim,x,y-3.8*load);
  }
  if(n===0&&m.striding){
   // Keep the knife pointing down and clear of the legs as the elbow folds.
   const x=53,y=165,a=.21*speed+.64*sway;
   const c0=Math.cos(a),s0=sin(a),u=x-18*c0-50*s0,v=y-18*s0+50*c0;
   line(c,x,y,u,v,26,'#382039');
   part(c,p.bicep,x,y,a);
   const b=-.40*speed+.43*lag;
   const U=u-13*Math.cos(b)-81*sin(b),V=v-13*sin(b)+81*Math.cos(b);
   line(c,u,v,U,V,17,'#442b41');
   part(c,p.tail,...r.pivot,.41*speed+.27*lag,U,V);
   part(c,p.cuff,35,215,b,u,v);
  }else if(p.arm){
   const [x,y]=r.shoulder;
   const theta=n===0?.59*sway+.16*air+.58*wind-1.67*snap+.29*dash+.01*m.aim-.19*hit+.034*m.flow:
    n===1?.095*sway+.32*wind-.51*snap+.2*dash+.009*m.aim+.16*hit+.058*m.breath:
    n===4?.07*sway-.16*wind+.35*snap-.11*dash+.007*m.aim-.12*hit+.045*m.breath:
    .071*sway+.17*wind-.89*snap+.23*air+.008*m.aim+.18*hit+.11*dash+.021*m.breath;
   c.save();c.translate(x,y);c.rotate(theta);c.translate(-x,-y);
   if(n===0){
    // Knife uncurls from the wrist at the same instant the feather flies.
    const roll=.12*sway-.1*wind-.53*snap+.33*m.after;
    if(!m.planted||k<.36)part(c,p.tail,...r.pivot,roll);
    else if(k>.72){
     c.save();c.globalAlpha*=cap((k-.72)/.15);part(c,p.tail,...r.pivot,roll+.7*(1-k));c.restore();
    }
   }
   part(c,p.arm);
   if(p.lamp){
    const [u,v]=r.hook;
    const drift=-theta-.84*tilt+.087*sin(t*3.44*m.rate)-.19*lag+.06*load+.22*m.after-.18*m.pulse-.19*dash;
    // Both ends of the lamp bail originate inside the palm. Its pivot
    // follows the arm while gravity rotates the bowl back to vertical.
    line(c,u-5,v-4,u+5,v+5,7,'#211517');line(c,u-4,v-3,u+4,v+4,2,'#d39964');
    c.translate(u,v);c.rotate(drift);c.translate(-u,-v);part(c,p.lamp);
    glint(c,...r.flame,.62+.22*sin(t*4.9)+.58*snap,m.skinId==='tiet-thanh-minh'?'#ffacf0':'#ffe7a0');
   }
   c.restore();
  }
  if(r.glint&&!p.lamp&&n!==5)glint(c,...r.glint,beat((t+n)%5.1,0,.28,.66),'#fff3ce');
 }
 function familiar(c,p,r,m,n){
  const {t,wind,snap,dash,after,aim}=m;
  const chase=m.run*(m.move==='walk'?.48:1),lag=chase*Math.cos(m.phase*PI*2-.92);
  if(n===1){
   const fly=24*snap+15*after-17*dash-24*chase+7*lag;
   part(c,p.tail,266,112,.14*sin(t*6)+fly*.016,266+9*sin(t*2.1)+fly,112+9*sin(t*4)-14*chase-7*lag-17*wind-24*snap+aim*.48);
  }
  if(n===4){
   part(c,p.moth,54,77,.23*sin(t*5)-.48*snap,54+10*sin(t*3)-34*snap,77+13*m.breath-26*snap);
   part(c,p.moth2,104,35,.24*sin(t*4)+.4*after,104+13*sin(t*2.1)+18*snap,35+8*m.flow+20*wind-19*after);
  }
  if(n===5){
   c.save();c.translate(...r.pivot);c.rotate(.08*sin(t*4.2)+.103*lag+.2*wind-.16*snap+.006*aim);
   c.scale(1+.18*snap+.11*m.pulse-.08*wind,1);
   part(c,p.tail,...r.pivot,0,0,0);
   glint(c,58,-7,snap*.78,'#f0f9db');c.restore();
  }
 }
 function bird(c,p,r,m){
  const {x,y}=r,{t,rate,run,snap,dash,air,k}=m;
  // Downstroke is quicker than recovery. The far wing and throat
  // lift follow the shoulder on different phases of the same beat.
  const a=t*9.2*rate,b=m.phase*PI*2,drive=run*run*(3-2*run);
  const flap=offset=>sin(a+offset)*(1-drive)+sin(b+offset)*drive;
  const wing=sin(a+.26*Math.cos(a))*(1-drive)+sin(b+.26*Math.cos(b))*drive;
  const jet=m.skinId==='en-sieu-thanh';
  const lift=(6-4*drive)*m.breath+13*flap(-1.3)-31*air*sin(PI*k)+m.aim*.87;
  const glide=(jet?.6:.25)*snap+.67*dash+.19*run;
  c.translate(x+m.f*m.axis,y+m.f*(lift+(m.striding?0:m.sink)));
  c.rotate(-.08*wing+(m.striding?-.061*run:m.tilt*.72)+m.aim*.009-.27*m.after);c.translate(-x,-y);
  part(c,p.tail,...r.pivot,-(.18+.11*run)*flap(-.7)-.17*m.wind+.31*glide);
  part(c,p.wing,...r.shoulder,.47*wing*(1-glide)+.21*m.wind-.37*glide);
  part(c,p.upper);
  glint(c,...r.glint,.51+.18*wing+.52*snap,jet?'#aaedff':'#fffbb3');
 }
 function draw(c,o){
  const i=o?.i;if(!(i>=3&&i<=5))return false;
  const skin=o.skin??G.Q16Skins?.current(i)??(i===5?G.Q444Skins?.currentDacol:G.Q444Skins?.currentGuest?.(i))??'original';
  if(G.QKhangRig?.handles(i,skin)&&!o.costume){const pose=G.Q16FX?.poseInput?.(o)||o,clock=G.Q20Clock?.sample(pose)||pose;if(G.QKhangRig.draw(c,{...clock,skin}))return true}
  if(skin!=='original')return !!G.Q16Skins?.draw(c,{...o,skin});
  o=G.Q16FX?.poseInput?.(o)||o;
  o=G.Q20Clock?.sample(o)||o;
  const n=index(i,o.evo),im=o.costume||forms[n],r=data[n];
  if(!r||!im?.width||!im.height)return false;
  const f=im.height/400,h=o.height||[75,78,75,51,84,86][n],scale=h/im.height;
  const freeze=o.still||G.Q4J?.state?.reduce||still?.matches;
  const move=freeze&&!o.poseOnly?'idle':o.move||'idle',k=cap(freeze&&o.poseOnly?.37:o.progress||0),t=freeze?0:o.time||0;
  const attack=['attack','skill','support','ult'].includes(move),dash=+(move==='dash'||move==='cloak'),hit=move==='hit'?beat(k,-.09,.19,1):0;
  const land=move==='land'?beat(k,-.07,.24,.96):0,air=+(move==='jump'),rise=move==='evolve'?beat(k,0,.4,1):0;
  const m={i,f,k,t,stride:o.stride,evo:!!o.evo,dash,hit,air,land,move:attack?'attack':move,phase:freeze?.27:((o.cycle||0)%1+1)%1,step:o.step||0,
   run:move==='run'||move==='walk'?cap(o.run??1):0,travel:(o.span||h*.94)*416/h,wind:0,snap:0,settle:0,act:0,
   axis:21*dash-18*hit,sink:24*dash+28*land+13*hit+6*air,tilt:.34*dash+.16*land-.21*hit-.12*rise+.04*air};
  G.V10Motion?.pose(m);
  if(freeze&&o.poseOnly&&attack)Object.assign(m,{planted:true,snap:1,act:1,axis:5,tilt:.08});
  if(freeze&&o.poseOnly&&m.run)Object.assign(m,{striding:true,axis:3,sink:-6,tilt:.15});
  G.Q15Team.choreograph(m,o,move);
  if(n===4&&m.striding){
   // No footsteps on the ritual form. Accelerate into a low glide while
   // the lantern and the moths follow the path of the wrist.
   m.tilt=m.run*(.135+.029*sin(m.phase*PI*2-.35));
   m.sink=m.run*(-7+11*sin(m.phase*PI*2-.65));
  }
  c.save();
  try{
   c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
   c.scale((o.face||o.dx||1)<0?-scale:scale,scale);
   c.translate(-r.x,-im.height-26*rise*f);
   if(n===3)c.translate(0,-im.height/6);
   if(move==='idle'&&freeze){o.mantle?.(c,m,r,im);c.drawImage(im,0,0);return true}
   if(move==='idle') {
    c.translate(0,im.height);c.transform(1,0,.009*m.flow,1+.007*m.breath,0,0);c.translate(0,-im.height);
   }
   const p=cache.get(im)||prepare(im,r);m.costume=!!o.costume;m.serpent=o.serpent;
   if(n===3){o.mantle?.(c,m,r,im);bird(c,p,r,m);return true}
   if(p.legs){leg(c,p,r,m,1);leg(c,p,r,m,0)}
   else c.translate(0,f*(5*sin(t*3.2)-8*m.snap-5*m.run));
   const y=r.y,x=r.x;
   c.translate(x+m.axis*f,y+m.sink*f);c.rotate(m.tilt);c.translate(-x,-y);
   if(p.legs)line(c,x-21*f,y-8*f,x+21*f,y-8*f,42*f,r.color);
   o.mantle?.(c,m,r,im);torso(c,p,r,m,n);
   return true;
  }finally{c.restore()}
 }
 G.Q16Cast=Object.freeze({draw,image,ready});
})();
