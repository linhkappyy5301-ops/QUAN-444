/* Story boss adapter only. The native arena owns movement, camera, player attacks,
   supports, telegraph collision, HUD, pause and death. No separate combat engine. */
(()=>{
'use strict';
const G=globalThis,D=document,host=G.frameElement;
if(host?.q11stage!=='mx-native')return;
const kind=host.qMXKind, original=kind==='return'||kind==='hunt',replay=kind==='replay';
const post=m=>host.qMXPost?.(m);
// Exactly the approved asset silhouettes, never the rejected 14.7.4 bots.
// Actual in-game bosses only. Never explorer skins or rejected 14.7.4 models.
const defs=[
 {name:'BẢY MÓC',src:'v10-private/moc17/idle.webp',h:145,range:105,tip:'NÉ NGANG MÓC VUỐT'},
 {name:'SAO BĂNG',src:'assets/hem67/night.webp',h:130,range:195,tip:'RỜI KHỎI ĐƯỜNG NGẮM'},
 {name:'LONG MẠCH',src:'long-mach444/long-mach0.png',h:140,range:132,tip:'TRÁNH VÙNG DỘI · NÉ SÓNG'}
];
const image=src=>{const im=new Image();im.v10Inked=true;im.src=src;return im};
const ims=!original&&!replay?defs.map(d=>image(d.src)):[];
const mocFrames=!original&&!replay?[ims[0],...['run','wind','attack'].map(k=>image('v10-private/moc17/'+k+'.webp'))]:[];
const stretched=!original&&!replay?image('long-mach444/long-mach1.png'):null;
const cels=new Map();
// Tint only painted ocular pixels. The original boss contour, alpha, armor,
// texture, cels, and all other colors stay exactly source-authored.
function eyeCel(key,im,rect,region,kind){
 if(cels.has(key))return cels.get(key);
 const cv=D.createElement('canvas');cv.width=rect[2];cv.height=rect[3];
 const c=cv.getContext('2d',{willReadFrequently:true});c.drawImage(im,...rect,0,0,cv.width,cv.height);
 const a=c.getImageData(0,0,cv.width,cv.height),p=a.data;
 for(let y=Math.max(0,region[1]);y<Math.min(cv.height,region[1]+region[3]);y++)for(let x=Math.max(0,region[0]);x<Math.min(cv.width,region[0]+region[2]);x++){
   const k=(y*cv.width+x)*4,r=p[k],g=p[k+1],b=p[k+2];
   if(p[k+3]<128)continue;
   if((kind==='moc'||kind==='meteor')&&r>145&&g>55&&g>b*1.4&&r>b*1.5){
     // Keep the black pupil and ink outline; turn the iris from amber to leaf green.
     p[k]=Math.min(255,Math.round(g*.68));p[k+1]=r;p[k+2]=Math.round(b*.70+g*.19);
   }else if(kind==='dragon'&&g>100&&b>90&&g>r*1.22&&b>r*1.19){
     p[k]=Math.round(r*.93+g*.17);p[k+1]=Math.max(g,b);p[k+2]=Math.round(b*.22+r*.58);
   }
 }
 c.putImageData(a,0,0);cels.set(key,cv);return cv;
}
function paintApproved(b,t,ar,q,move){
 const d=defs[stage],im=ims[stage],h=d.h;
 if(!im?.naturalWidth)return h;
 const cast=ar.state==='cast',p=Math.min(1,ar.atk);
 ctx.translate(q[0],q[1]);
 if(stage===0){
   // Bảy Móc's exact authored moc17 poses and native foot anchors.
   // The active attack switches from raised claw to the strike on the impact beat.
   const k=cast?(p<.8?2:3):move?1:0,src=mocFrames[k];
   const anchors=[[.433,.993,1],[.44,.993,.94],[.408,.994,1.067],[.308,.991,.902]];
   const eyes=[[280,76,27,22],[403,99,26,24],[277,159,26,26],[320,85,27,24]];
   const [ax,ay,ratio]=anchors[k],r=[0,0,src.naturalWidth,src.naturalHeight],cel=eyeCel('moc'+k,src,r,eyes[k],'moc'),s=h*ratio/r[3];
   ctx.scale(b.face<0?-1:1,1);ctx.imageSmoothingEnabled=true;
   ctx.drawImage(cel,-r[2]*ax*s,-r[3]*ay*s+(move?Math.sin(t*13)*1.8:Math.sin(t*2.45)*.8),r[2]*s,r[3]*s);
   return Math.ceil(h*ratio);
 }else if(stage===1){
   // The actual Sao Băng boss plate, same crop used by native Q67Art/meteor64.
   const k=im.naturalWidth/1254,r=[Math.round(416*k),Math.round(369*k),Math.round(421*k),Math.round(406*k)];
   const cel=eyeCel('sao-bang',im,r,[151,120,82,59],'meteor'),w=h*cel.width/cel.height;
   ctx.scale(b.face<0?-1:1,1);ctx.imageSmoothingEnabled=true;
   // Hover, wind up and settle. Retain the recognizable star silhouette.
   ctx.translate(0,-10+Math.sin(t*3.1)*3);ctx.rotate(Math.sin(t*2.7)*.035+(cast?Math.sin(p*Math.PI)*.07:0));
   ctx.drawImage(cel,-w/2,-h,w,h);return h+13;
 }else{
   // Long Mạch exact two original S boss poses and native anchor, compact copy.
   const ext=cast&&p>.29,src=ext?stretched:im;
   const r=ext?[69,263,1395,535]:[592,147,577,539],a=ext?[840,797]:[956,685];
   const region=ext?[1215-69,408-263,100,75]:[918-592,282-147,89,59];
   const cel=eyeCel('l'+Number(ext),src,r,region,'dragon'),scale=ext?.17:.26;
   ctx.scale(b.face<0?-1:1,1);ctx.imageSmoothingEnabled=true;
   ctx.translate(0,Math.sin(t*2.4)*1.8);
   ctx.drawImage(cel,(r[0]-a[0])*scale,(r[1]-a[1])*scale,r[2]*scale,r[3]*scale);
   return h;
 }
}
const mx=new Image();mx.v10Inked=true;if(original)mx.src='mx/mx.webp';
let pen,finished=false,armed=false,ready=false,stage=0,step=0,sim=0;
const tape=[],previous=[0,0,0,0];let replayAt=0,replayTime=0;
const prior=host.qMXTrace;
const replayEvents=(prior?.native1474&&Array.isArray(prior.events)?prior.events:
 Array.isArray(prior?.hits)?prior.hits.map(r=>[Number(r[0]),r[1]===4?'dash':r[1]===5||r[1]===6?'support':r[1]===0?'attack':'skill']):[])
 .filter(r=>Number.isFinite(r?.[0])&&['attack','dash','skill','support'].includes(r[1])).slice(0,6000);
function record(dt,p){
 if(!original)return;sim+=dt*1000;
 const values=[Number(p.attack)||0,Number(p.dash)||0,Math.max(0,...(G.Q444Next?.state?.cool||[0])),Math.max(0,...supportCD)];
 const actions=['attack','dash','skill','support'];
 for(let k=0;k<values.length;k++)if(values[k]>previous[k]+.08&&tape.length<6000)tape.push([Math.round(sim),actions[k]]);
 values.forEach((v,k)=>previous[k]=v);
}
function replayTick(b,p,dt){
 if(!replayEvents.length)return false;
 const ar=b.ar;ar.atk+=dt;ar.hurt+=dt;
 b.action='arena';b.timer=99;b.awake=true;b.face=IX*(p.x-b.x)+IY*(p.y-b.y)<0?-1:1;
 if(b.stun>0||b.frozen>0){b.vx=b.vy=0;return true}
 if(ar.wait>0){ar.wait-=dt;b.vx=b.vy=0;if(ar.wait<=0){ar.state='ready';ar.atk=9}return true}
 const dist0=dist(b,p),a=aim(b,p);if(dist0>170){const v=120*dt;moveO(b,Math.cos(a)*v,Math.sin(a)*v,24);b.vx=Math.cos(a)*120;b.vy=Math.sin(a)*120;return true}
 b.vx=b.vy=0;replayTime+=dt*1000;
 const [at,kind]=replayEvents[replayAt],start=replayEvents[0][0];
 if(replayTime<at-start)return true;
 replayAt++;if(replayAt>=replayEvents.length){replayAt=0;replayTime=-1700}
 const S=o=>G.Q4B.strike({source:b,x:b.x,y:b.y,a,col:'#ffad66',...o});
 if(kind==='dash')S({shape:'line',L:280,w:45,t:.85,dmg:17,go:()=>moveO(b,Math.cos(a)*90,Math.sin(a)*90,24)});
 else if(kind==='skill')S({shape:'circle',x:p.x,y:p.y,r:85,t:1.05,dmg:19});
 else if(kind==='support')S({shape:'line',L:410,w:35,t:.9,dmg:13});
 else S({shape:'fan',r:145,span:1.8,t:.8,dmg:14});
 ar.state='cast';ar.atk=0;ar.wait=1.55;return true;
}
const C='#8eea56',WARN=['#d7a55b','#9bee77','#ec8b59'],clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const aim=(b,p)=>Math.atan2(p.y-b.y,p.x-b.x);
function clearFx(b){for(const f of G.Q4B.fx)if(f.source===b){f.done=true;f.life=0;f.dmg=0}}
function near(b,p,d){const a=aim(b,p);return {x:b.x+Math.cos(a)*d,y:b.y+Math.sin(a)*d}}
function reposition(b,p){
 const R=Q4.R;let best=null;
 for(let j=0;j<16;j++){
  const angle=j*Math.PI/8,dx=Math.cos(angle)*175,dy=Math.sin(angle)*175;
  const q=freeNear(clamp(p.x+dx,R.x0+45,R.x1-45),clamp(p.y+dy,R.y0+45,R.y1-45));
  const [x,y]=pr(q.x,q.y),d=dist(q,p);
  const score=Math.abs(d-175)+Math.max(0,72-x,x-VW+72)*2+Math.max(0,175-y,y-VH+110)*2;
  if(d>100&&(!best||best.score>score))best={...q,score};
 }
 if(best)Object.assign(b,{x:best.x,y:best.y,z:0});
}
function burstChange(b){try{burst(b.x,b.y,C,32);ring(b.x,b.y,C,115,.75);shake=Math.max(shake,.12)}catch{}}
function setPhase(b,n){
 stage=n;step=0;b.phase=n+1;b.ar.state='recover';b.ar.wait=1.65;b.ar.atk=9;b.ar.hurt=9;
 b.marked=0;clearFx(b);if(player&&dist(b,player)>205)reposition(b,player);burstChange(b);
 toast(original?'MẮT XANH · GIAI ĐOẠN '+(n+1):'MẮT XANH · '+defs[n].name+' / '+(n+1)+'/3');
}
function attack(b,p){
 const ar=b.ar,n=step++,col=WARN[stage],foot=Number(host.qMXFoot)||0,
  target=foot&&n%3===2?{x:p.x+IX*foot*40,y:p.y+IY*foot*40}:p,a=aim(b,target);let wait=1.6;
 const S=o=>G.Q4B.strike({source:b,x:b.x,y:b.y,col,...o});
 if(stage===0){
  if(n%2===0){S({shape:'fan',a,r:152,span:1.75,t:.98,dmg:17});wait=1.3}
  else{S({shape:'line',a,L:245,w:56,t:1.1,dmg:22,go:()=>{moveO(b,Math.cos(a)*95,Math.sin(a)*95,24)}});wait=1.45}
 }else if(stage===1){
  if(n%2===0){for(const [i,o] of [-.32,.32,0].entries())S({shape:'line',a:a+o,L:510,w:33,t:1+i*.38,dmg:15,beam:1});wait=2.1}
  else{S({shape:'circle',x:p.x,y:p.y,r:87,t:1.18,dmg:21,big:1});wait=1.55}
 }else{
  if(n%2===0){
   const next={x:p.x,y:p.y};
   S({shape:'circle',...next,r:87,t:1.12,dmg:23,big:1});
   S({shape:'ring',...next,rr:24,vr:155,w:18,t:1.48,dur:1.03,dmg:16});wait=2.62;
  }else{
   S({shape:'fan',a,r:170,span:2,t:.98,dmg:21});
   S({shape:'fan',a:a+Math.PI,r:135,span:1.65,t:1.42,dmg:16});wait=1.78;
  }
 }
 ar.state='cast';ar.wait=wait;ar.atk=0;
}
G.Q33Diban=Object.freeze({
 name:replay?'QUÁI! lêDUY':'MẮT XANH',
 get tag(){return replay?'ĐỔI VAI':original?'NGUYÊN DẠNG · '+(stage+1)+'/3':defs[stage].name+' · '+(stage+1)+'/3'},
 customFallen:true,
 power:k=>({hp:original?3.6:3.15,atk:1.08,def:1,speed:1})[k]??1,
 init(b){b.name=this.name;b.ar.state='recover';b.ar.wait=1.7;b.intro99.tag='CỔNG ĐẢO · '+(original?'TÁI ĐẤU':replay?'ĐỔI VAI':'3 BẢN THỂ');},
 tick(b,p,dt){
  if(!ready)return true;
  if(replay)return replayTick(b,p,dt);
  record(dt,p);
  const ar=b.ar;
  b.action='arena';b.timer=99;b.awake=true;ar.atk+=dt;ar.hurt+=dt;
  if(stage<2&&b.hp<=b.max*(2-stage)/3+.5){setPhase(b,stage+1);return true}
  b.face=IX*(p.x-b.x)+IY*(p.y-b.y)<0?-1:1;
  if(b.stun>0||b.frozen>0){b.vx=b.vy=0;return true}
  if(ar.wait>0){
   ar.wait-=dt;b.vx=b.vy=0;
   if(ar.wait<=0&&ar.state==='cast'){ar.state='recover';ar.wait=stage===2?2.0:2.25;ar.atk=9;b.marked=0}
   else if(ar.wait<=0&&ar.state==='recover'){ar.state='ready';ar.wait=0}
   return true
  }
  const d=dist(b,p),range=defs[stage].range;
  if(d>range+30){
   const old={x:b.x,y:b.y},v=stage===0?132:stage===1?91:115,q=near(b,p,Math.min(v*dt,d-range));
   moveO(b,q.x-b.x,q.y-b.y,24);b.vx=(b.x-old.x)/Math.max(.001,dt);b.vy=(b.y-old.y)/Math.max(.001,dt);
  }else{b.vx=b.vy=0;attack(b,p)}
  return true;
 },
 damage(b,n){if(replay||n<=0)return n;
   const rate=b.ar.state==='recover'?1.23:host.qMXBranch==='hold'?.63:.72;
   const marked=b.marked>0?1.25:1;
   if(stage===2)return n*rate;
   const gate=b.max*(2-stage)/3;
   return Math.min(n*rate,Math.max(0,(b.hp-gate)/marked))
 },
 hud(b){if(replay)return b.ar.state==='recover'?'SƠ HỞ · PHẢN CÔNG':'ĐỔI VAI · ĐẤU TẬP';
  return 'DẠNG '+(stage+1)+'/3 · '+(b.ar.state==='recover'?'HỞ GIÁP · PHẢN CÔNG':defs[stage].tip)},
 paint(b,t,alpha,evo,ar){
  if(replay)return undefined;
  const q=pr(b.x,b.y,b.z||0),move=Math.hypot(b.vx||0,b.vy||0)>10;
  const h=defs[stage].h;
  ctx.save();ctx.globalAlpha*=alpha;
  if(original&&pen){
   pen.sprite(q[0],q[1],137,b.face,t,ar.state==='cast'?'attack':move?'run':'idle',Math.min(1,ar.atk),{boss:false,held:0,evolve:false,signal:true});ctx.restore();return 137;
  }
  const actual=!original?paintApproved(b,t,ar,q,move):h;
  ctx.restore();return actual
 },
 end(won){if(finished)return;finished=true;post({won,trace:won&&kind==='return'?{version:2,native1474:true,ms:Math.round(sim),events:tape}:null})}
});
const oldMenu=menu;
menu=function(){if(!armed)return oldMenu.apply(this,arguments);if(!finished){finished=true;post({exit:true})}};
async function go(){
 try{
  const wait=(p,n)=>Promise.race([p,new Promise(r=>setTimeout(r,n))]);
  await wait(Promise.all([G.Q15Team?.ready,G.Q16Skins?.ready,G.Q18Tailor?.ready,replay?G.Q25Hero?.loaded27:0,...ims.map(im=>im.decode().catch(()=>0)),...mocFrames.slice(1).map(im=>im.decode().catch(()=>0)),stretched?stretched.decode().catch(()=>0):0,original?mx.decode().catch(()=>0):0,D.fonts?.ready]),11000);
  if(ims.some(im=>!im.naturalWidth)||mocFrames.some(im=>!im.naturalWidth)||(stretched&&!stretched.naturalWidth))throw Error('Thiếu hình bản thể');
  if(original){if(!mx.naturalWidth||!G.MXPaint)throw Error('Thiếu bản thể nguyên dạng');pen=G.MXPaint(ctx,{mx})}
  G.QCompass991?.skip?.();G.Q14Story?.skipIntro?.();D.querySelectorAll('dialog[open]').forEach(d=>d.close());D.getElementById('titleScreen')?.classList.add('hidden');
  const A=G.QArena999.state,theme='cau';
  Object.assign(A,{team:[0,1,2],foes:[0],skins:['original'],foeTeam:'Mắt Xanh',foeRank:6,zone:3,theme,mapName:Q4_THEMES[theme]?.name||'CẦU TÀU BỎ HOANG'});
  G.QArena999.launch();armed=true;
  if(!G.QArena999.active)throw Error('Chưa vào được đấu trường');
  let it=0;while((mode!=='play'||!boss?.ar)&&it++<160)await new Promise(r=>setTimeout(r,100));
  if(mode!=='play'||!boss?.ar)throw Error('Chưa sẵn sàng');
  reposition(boss,player);
  const p=party[active];if(p){
   // Native arena applies several progression multipliers during entry; normalize only this story boss once against live ATK.
   const base=original?1630:1380;boss.max=boss.hp=Math.max(base,Math.round(p.atk*(original?53:46)));
   if(!replay){const a=clamp(Number(host.qMXArmor)||0,0,72);p.maxhp+=a;p.hp=Math.min(p.maxhp,p.hp+a)}
  }
  ready=true;updateHUD();post({ready:true});
 }catch(e){console.error(e);post({fail:true})}
}
const css=D.createElement('style');css.textContent='#wire790,#hang999chip{display:none!important}#bossbar div{text-transform:uppercase!important}';D.head.append(css);
if(D.readyState==='complete')go();else G.addEventListener('load',go,{once:true});
})();
