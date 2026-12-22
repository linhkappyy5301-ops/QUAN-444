// Quận 444 · Vệt đèn, trống lân, vỉ đá và vạch bật đà.
// Coordinates and timers are shared by contact tests and the floor renderer.
(()=>{
 'use strict';
 const G=globalThis,A=G.Q81Atlas,TAU=2*Math.PI;
 if(!A)return;
 let field=null;
 const current=()=>field&&field.spec===Q4.spec&&field.contract===ldContract&&ldAccepted&&!ldRewarded?field:null;
 const live=r=>r&&mode==='play'&&!Q4.clear&&!document.hidden&&!U4.expanded&&party[active]?.hp>0&&
  !G.Q64Meteor?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q444StreetHub?.active;
 const grounded=o=>!(o.z>8||o.ground===false);
 const target=o=>!o.dead&&!o.hide&&!(o.lwSpawn>0)&&!o.c80?.buried&&!o.meteor64;
 const mobile=o=>target(o)&&grounded(o)&&!o.dash&&!o.c80?.wing&&o.type!=='fly'&&o.type!=='bat';
 const inside=(p,o)=>{
  const x=Math.abs(o.x-p.x)/p.rx,y=Math.abs(o.y-p.y)/p.ry;
  return p.strip?x<=1&&y<=1&&x+y*.4<=1.24:x*x+y*y<=1;
 };
 function warning(){
  const r=current();
  return !!(r&&r.phase!=='calm'&&!Q4.clear&&!G.Q64Meteor?.active);
 }
 function pace(){
  const r=current();
  if(!live(r)||r.phase!=='active'||r.safe||!grounded(player)||player.dash>0||
     player.inv>0||shield>0||ldHas('hazard'))return 1;
  return r.patches.some(p=>inside(p,player))?.6:1;
 }
 // Search the reachable component, keeping pickups, doorways, enemy arrivals
 // and all objectives clear. Never consume any encounter RNG.
 function layout(r){
  const {x0,y0,x1,y1}=Q4.R;
  const items=[...ldLocations,...crystals,...specimens,...heals,...Q4.spawns];
  const tasks=[...(G.Q80Director?.state?.task?.steps||[])];
  const action=G.Q80Streets?.current()?.point;if(action)tasks.push(action);
  function fits(x,y,w,h){
   if(x-w<x0+110||x+w>x1-96||y-h<y0+32||y+h>y1-30||!clearAt(x,y,Math.max(w,h)+3))return false;
   const near=(v,a,b,pad)=>((x-v.x)/(w+a+pad))**2+((y-v.y)/(h+b+pad))**2<1;
   return !items.some(o=>near(o,0,0,28))&&!tasks.some(o=>near(o,0,0,74))&&
    !r.patches.some(p=>near(p,p.rx,p.ry,28));
  }
  function place(fx,fy,w,h){
   const ax=x0+(x1-x0)*fx,ay=y0+(y1-y0)*fy;
   for(const scale of [1,.8,.63,.5]){
    let best=Infinity,site;
    const rx=w*scale,ry=h*scale;
    for(const [x,y] of Q4.cells){
     const score=(ax-x)**2+(ay-y)**2;
     if(score>=best||!fits(x,y,rx,ry))continue;
     if(r.theme==='rap88'){
      // Find a continuous sweep. Test the entire path, not just the endpoints.
      let l=x,b=x;
      while(l>x-180&&fits(l-10,y,rx,ry))l-=10;
      while(b<x+180&&fits(b+10,y,rx,ry))b+=10;
      if(b-l<80*scale)continue;
      site={x:(b+l)/2,y,rx,ry,mid:(b+l)/2,span:(b-l)/2};
     }else site={x,y,rx,ry,strip:r.theme==='bong88',cool:0,inside:false};
     best=score;
    }
    if(site){r.patches.push(site);return}
   }
  }
  switch(r.theme){
   case 'rap88':place(.47,.53,76,58);break;
   case 'lan88':place(.31,.53,53,53);place(.69,.46,53,53);break;
   case 'da88':place(.31,.46,64,49);place(.69,.51,64,49);place(.5,.68,64,49);break;
   case 'bong88':place(.32,.58,85,34);place(.7,.42,85,34);break;
  }
 }
 Q4.onEnter.push(s=>{
  field=null;
  const m=A.terrain(s.theme);
  if(!m?.field88||s.special||s.boss||s.practice||s.dem||s.song!=null||s.relay||s.sg||
    !ldAccepted||!ldContract||ldContract.boss||q4StoryRoute(ldContract)||G.Q72Life?.guidedHunt?.()||
    G.Q80Training?.active||G.Q59Tap?.active||G.Q444StreetHub?.active||G.Q76Beat?.training)return;
  const r={theme:s.theme,spec:s,contract:ldContract,clock:0,phase:'calm',power:0,patches:[],tip:m.tip};
  layout(r);if(r.patches.length)field=r;
 });
 const note=(o,text,ink)=>G.Q4J?.num(o.x,o.y,83,text,ink);
 function sweep(r){
  const p=r.patches[0];
  p.x=p.mid+p.span*Math.sin(r.clock*.67);
  for(const e of enemies)if(target(e)&&inside(p,e)){
   e.marked=Math.max(e.marked||0,2.5);
   if(!r.shown){r.shown=true;note(e,'LỘ DIỆN +25%','#ffe093')}
  }
 }
 function drum(p){
  p.cool=5;
  for(const e of enemies){
   if(!mobile(e)||dist(e,p)>155||!visible(p,e))continue;
   e.stun=Math.max(e.stun||0,1.15);
   // Never drag a committed tell, a frozen target or a bite through a wall.
   if(e.c80?.hold||e.qWarn||e.qAI&&e.qState!=='idle'||e.cast||e.bite64||e.frozen>0)continue;
   const a=Math.atan2(e.y-p.y,e.x-p.x),dx=Math.cos(a)*7,dy=Math.sin(a)*7;
   for(let i=0;i<8;i++)moveO(e,dx,dy,16);
  }
  sound(130,.24,'sine',.055);sound(230,.09,'triangle',.025);
  note(player,'TRỐNG LÂN','#b0ff98');
 }
 function sprint(p){
  p.cool=4;dashCD=0;
  const hero=party[active],gain=Math.min(18,Math.max(0,100-hero.energy));
  hero.energy+=gain;
  sound(840,.13,'triangle',.024);
  note(player,'LƯỚT'+(gain>=1?' +'+Math.floor(gain)+' EN':''),'#ffcb79');
 }
 function frost(r){
  const t=r.clock%8,prev=r.phase;
  r.phase=t<4.95?'calm':t<6.4?'warn':'active';
  r.power=clamp((t-4.95)/1.45,0,1);
  if(r.phase==='calm')return;
  if(prev==='calm'){r.spent=new WeakSet();r.safe=false}
  // A warning already in progress takes priority over the movement penalty.
  if(G.Q81AI?.busy()||G.Q67Threat?.active||G.Q80Streets?.current()?.hot)r.safe=true;
  if(r.phase==='warn'){
   if(!r.safe&&!r.spent.has(player)&&grounded(player)&&r.patches.some(p=>inside(p,player))){
    note(player,'LƯỚT HOẶC NHẢY','#bafff9');r.spent.add(player);
   }
   return;
  }
  for(const e of enemies){
   if(!mobile(e)||r.spent.has(e)||!r.patches.some(p=>inside(p,e)))continue;
   r.spent.add(e);
   e.frozen=Math.max(e.frozen||0,1.8);e.stun=Math.max(e.stun||0,1.8);
  }
 }
 function tick(r,dt){
  r.clock+=dt;
  if(!r.advised&&r.clock>1.1&&toastTimer<=.15&&G.Q80?.notice){G.Q80.notice(r.tip,3.5);r.advised=true}
  if(r.theme==='rap88')return sweep(r);
  if(r.theme==='da88')return frost(r);
  for(const p of r.patches){
   p.cool=Math.max(0,p.cool-dt);
   const here=grounded(player)&&inside(p,player);
   if(here&&!p.inside&&!p.cool)(p.strip?sprint:drum)(p);
   p.inside=here;
  }
 }
 const step=update;
 update=function(dt){
  const r=current(),playing=live(r),out=step.apply(this,arguments);
  if(playing&&r===current()&&live(r)&&dt>0)tick(r,dt);
  return out;
 };

 const reduced=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 function ink(fill,c,w){
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
 }
 function disk(x,y,r,fill,c,w=2){
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);ink(fill,c,w);
 }
 function path(pts,c,w,fill){
  ctx.beginPath();ctx.moveTo(...pts[0]);
  for(let i=1;i<pts.length;i++)ctx.lineTo(...pts[i]);
  if(fill)ctx.closePath();ink(fill,c,w);
 }
 function beam(p,t){
  const apex=(p.mid-p.x)*60/p.rx-84;
  const light=ctx.createLinearGradient(0,-192,0,0);
  light.addColorStop(0,'#ffda8100');light.addColorStop(.48,'#ffcf6420');light.addColorStop(1,'#ffcb6344');
  path([[apex-7,-192],[apex+7,-192],[60,-5],[38,43],[-44,40],[-60,0]],null,0,light);
  const glow=ctx.createRadialGradient(0,0,5,0,0,62);
  glow.addColorStop(0,'#fff5caa6');glow.addColorStop(1,'#ffa93a36');
  disk(0,0,60,glow,'#ffdc86',2);
  const falloff=ctx.createRadialGradient(0,0,34,0,0,90);
  falloff.addColorStop(0,'#fff9be89');falloff.addColorStop(.65,'#ffce6048');falloff.addColorStop(1,'#ffad3100');
  disk(0,0,90,falloff);
  ctx.save();ctx.rotate(.12*t);
  ctx.setLineDash([5,6]);disk(0,0,54,null,'#fff3bc',2.7);ctx.setLineDash([]);
  // Film reel punched through the centre of the projected light.
  disk(0,0,26,'#552e1373','#fff1b5',2);
  for(let i=0;i<5;i++){disk(0,-15,6,'#ffe49c');ctx.rotate(TAU/5)}
  disk(0,0,2.8,'#ffffd0');ctx.restore();
 }
 function lion(p,still){
  const ready=!p.cool,gold=ready?'#ffdb77':'#b77a50',jade=ready?'#9fff86':'#617e67';
  G.Q80Streets?.inlay?.(ready?'#ff7742':'#943f34','coil',60,60);
  const leather=ctx.createRadialGradient(-9,-13,6,0,0,46);
  leather.addColorStop(0,ready?'#da442b':'#773831');
  leather.addColorStop(.7,ready?'#ab271a':'#672625');
  leather.addColorStop(1,'#4b1c1b');
  disk(0,0,46,leather,gold,1.5);
  for(let i=0;i<16;i++){disk(0,-42,1.6,gold);ctx.rotate(TAU/16)}
  // Two curved brows, pearl and scalloped beard of a dance lion.
  disk(0,-25,6,jade,'#59221a',2);
  for(let i=0;i<2;i++){
   path([[3,-9],[12,-19],[31,-22],[25,-15],[32,-11],[17,-8]],gold,2,jade);
   disk(16,-1,11,'#ffebb1','#611920',2);disk(13,0,6,'#231420');disk(15,-2,2,'#fffbd0');
   path([[28,13],[19,24],[10,21],[0,31]],gold,5);
   ctx.scale(-1,1);
  }
  path([[-9,11],[0,8],[9,11],[0,17]],null,0,jade);
  if(!ready){
   ctx.beginPath();ctx.arc(0,0,59,-TAU/4,TAU*(.75-p.cool/5));ink(null,'#adff89',4);
   if(!still&&p.cool>4.56){
    const u=(5-p.cool)/.44;
    ctx.globalAlpha*=1-u;
    disk(0,0,60+(155*60/p.rx-60)*Math.sqrt(u),null,'#c6ff91',5);
   }
  }
 }
 function ice(r,t){
  const on=r.phase==='active',warn=r.phase==='warn',c=on?'#e5ffff':warn?'#ffda83':'#95eadc';
  G.Q80Streets?.inlay?.(c,'grate',60,60);
  disk(0,0,30,'#153945',c);
  for(let i=0;i<6;i++){
   path([[0,0],[0,-24]],c,3);path([[-6,-15],[0,-9],[6,-15]],c,3);
   path([[1,-54],[9,-61],[5,-64],[16,-73]],'#a2f8efac',2);
   ctx.rotate(TAU/6);
  }
  if(warn||on){
   ctx.beginPath();ctx.arc(0,0,60,-TAU/4,TAU*(r.power-.25));ink(null,c,5);
  }
  if(on){
   disk(0,0,57,'#8fffff45');
   for(let i=-2;i<=2;i++){
    const x=21*i,y=-10-((t*38+14*(i+2))%47);
    path([[x,y+15],[x+5,y],[x,y-13]],'#e1fffabe',3);
   }
  }
 }
 function court(p,t){
  const c=p.cool?'#af784f':'#ff9839';
  path([[-60,-36],[-50,-60],[50,-60],[60,-36],[60,36],[50,60],[-50,60],[-60,36]],c,3,'#101f39');
  const enamel=ctx.createLinearGradient(-42,-41,33,44);
  enamel.addColorStop(0,p.cool?'#324b65':'#426581');
  enamel.addColorStop(.4,'#0c1a2b');enamel.addColorStop(1,p.cool?'#192831':'#245576');
  ctx.fillStyle=enamel;ctx.fillRect(-50,-46,100,92);
  for(let y=-44;y<=44;y+=7){
   ctx.fillStyle='#08132095';ctx.fillRect(-50,y,100,2);
   ctx.fillStyle='#b8d9fa54';ctx.fillRect(-50,y+2,100,1);
  }
  for(const side of [-1,1])for(let k=-2;k<=2;k++){
   disk(19*k,side*52,3,'#684838',c,1);disk(19*k-1,side*52-1,1,'#ffe2a8')
  }
  for(let i=0;i<3;i++){
   const x=-43+21*i;
   const glow=Math.cos(4*t-i*1.4);
   path([[x,-31],[x+13,0],[x,31]],p.cool?'#688095':glow>.3?'#ffe0a1':c,10);
  }
  // A basketball and two sidelines remain visible while the pad is charging.
  ctx.save();ctx.translate(35,0);ctx.scale(.4,1);
  disk(0,0,32,c,'#14233c',4);
  path([[-32,0],[32,0]],'#14233c',3);path([[0,-32],[0,32]],'#14233c',3);
  for(const s of [-1,1]){
   ctx.beginPath();ctx.moveTo(s*21,-23);ctx.quadraticCurveTo(s*5,0,s*21,23);ink(null,'#14233c',3);
  }
  ctx.restore();
  ctx.fillStyle='#ffce8a';ctx.fillRect(-49,49,98*(1-p.cool/4),6);
 }
 function paint(){
  const r=current();if(!r||G.Q64Meteor?.active)return;
  const still=reduced?.matches||G.Q4J?.state?.reduce,t=still?0:r.clock;
  for(const p of r.patches){
   const [x,y]=pr(p.x,p.y,0);
   if(x< -210||x>VW+210||y< -160||y>VH+200)continue;
   ctx.save();ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,x,y);
   ctx.scale(p.rx/60,p.ry/60);ctx.lineJoin='round';ctx.lineCap='round';
   if(Q4.clear)ctx.globalAlpha*=.32;
   switch(r.theme){
    case 'rap88':beam(p,t);break;
    case 'lan88':lion(p,still);break;
    case 'da88':ice(r,t);break;
    case 'bong88':court(p,t);break;
   }
   ctx.restore();
  }
 }
 G.Q88Field=Object.freeze({current,paint,pace,warning});
})();
