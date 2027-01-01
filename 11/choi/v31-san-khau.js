/* 11.4 · Sân khấu của thoại cốt truyện: người trong cảnh đứng với nhau giữa phố Quận 444,
   quay mặt nhìn nhau và nói qua lại. v25-lines.js giữ chữ, nút và lượt thoại; tệp này chỉ vẽ. */
(()=>{
'use strict';
const G=window,D=document,{sin,cos,min,max,abs,PI}=Math,TAU=PI*2;
// Mốc mặt đất tính theo chiều cao tranh. [tranh, vạch chân, tâm khung khi màn dọc]
const PLACES={
 island:['mx/stage/quay.webp',.845,.42],bridge:['mx/stage/quay.webp',.845,.42],
 forge:['v10-private/forge.webp?v=1402',.86,.5],market:['v10-private/market.webp?v=1402',.86,.43],
 drain:['v10-private/drain.webp?v=1402',.86,.5],pho:['v10-private/pho.webp?v=1402',.86,.52]};
const EYE='../Art-direction/Dao-08.png';
const pics=new Map();
function pic(src){let im=pics.get(src);if(!im){im=new Image();im.decoding='async';im.v10Inked=true;im.src=src;pics.set(src,im)}return G.Q40Net?.(src)||im}
const ok=im=>im.complete&&im.naturalWidth;
// Chiều cao so với QUÁI! lêDUY.
const TALL={d:1,a:.971,l:.959,m:1.2,s:.8,b:.86,u:.98,v:.95,k:.66,n:.88};
const CREW={d:0,a:1,l:2},FOLK={u:27,v:28,k:20,n:5,b:17};
// Chỉ dẫn diễn xuất theo câu: off (chưa/không có mặt), in, dance, fall, leave, shake.
const CUES={
 dance:{a:{0:'dance',2:'in'},d:{0:'dance',2:'in'}},
 fearLinh:{d:{1:'leave'}},
 chosen:{l:{3:'step'},d:{3:'step'}},
 regret:{d:{1:'step',5:'in'}},
 rush:{},
 return:{m:{0:'off',11:'in'}},
 rescue:{m:{0:'off',5:'in'}},
 home:{l:{7:'leave'},a:{7:'leave'}}
};
const ORDER='slduvknbam';
function castOf(id,lines){
 const set=new Set('dla');
 if(id==='fearLinh')set.delete('a');
 for(const row of lines){let w=row[0];if(w==='q')w='d';if(w==='r')w='m';if(w!=='x'&&w!=='-')set.add(w)}
 if(['return','home'].includes(id))set.add('m');
 const list=[...set].sort((p,q)=>ORDER.indexOf(p)-ORDER.indexOf(q));
 return list;
}
// Mỗi ô phim của Chú Sáu có nền đen đặc. Tách sóng một lần khi cần ô đó,
// trước khi vẽ vào lớp nhân vật trong suốt (screen trên lớp trống vẫn ra ô đen).
const song=new Map();
function radioCel(im,index){
 if(song.has(index))return song.get(index);
 if(!ok(im))return null;
 const w=im.naturalWidth/4,h=im.naturalHeight/2,cel=D.createElement('canvas');
 const n=cel.width=cel.height=Math.floor(min(w,h))-3,g=cel.getContext('2d');
 g.drawImage(im,Math.round(index%4*w)+1,Math.round((index>>2)*h)+1,n,n,0,0,n,n);
 try{
  const pixels=g.getImageData(0,0,n,n),p=pixels.data;
  // Mực tối giữa những nét sáng vẫn còn. Hạ màu vàng gắt ở vùng bắt sáng.
  for(let i=0;i<p.length;i+=4){
   const green=p[i+1],a=min(1,max(0,(green-13)/39));
   p[i]=p[i]*.78;p[i+1]=green*.94+5;p[i+2]=p[i+2]*.72+green*.34;
   p[i+3]=Math.round(247*a);
  }
  g.putImageData(pixels,0,0);
 }catch{
  // Ảnh ngoại tuyến bị chặn đọc pixel vẫn được cắt theo dáng nón và vai.
  g.save();g.scale(n/100,n/100);g.globalCompositeOperation='destination-in';
  g.beginPath();g.moveTo(4,100);g.lineTo(7,82);g.lineTo(32,62);g.lineTo(18,43);
  g.bezierCurveTo(16,-13,84,-13,81,42);g.lineTo(68,64);g.lineTo(97,88);g.lineTo(97,100);g.fill();g.restore();
 }
 const fade=g.createLinearGradient(0,n*.69,0,n*.98);
 fade.addColorStop(0,'#000');fade.addColorStop(.48,'#000a');fade.addColorStop(1,'#0000');
 g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,n,n);
 g.globalCompositeOperation='destination-out';g.fillStyle='#0002';
 for(let y=0;y<n;y+=6)g.fillRect(0,y,n,1.5);
 song.set(index,cel);return cel;
}
// Máy nhận tin đặt trên sàn. Cuộn dây và mắt kính bắt sáng theo nhịp phát.
function radio(c,h,t,face,speaking,loud,still){
 const im=pic('v10-private/sau-pixel.png');
 if(!ok(im))return;
 const phase=still?0:t,beat=still?.55:.5+.5*sin(phase*5.6);
 const cell=!speaking?0:still?5:loud?6:[5,5,7,5,6,6,5,7][Math.floor(phase*2.4)%8];
 const frame=radioCel(im,cell);
 c.save();c.scale(h/100,h/100);c.lineJoin='round';
 const oval=(x,y,rx,ry,col)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=col;c.fill()};
 const stroke=(path,col,width)=>{c.lineWidth=width;c.strokeStyle=col;c.stroke(path)};
 oval(0,-.2,24,3.1,'#090604a8');
 const glow=c.createRadialGradient(0,-49,8,0,-49,51);
 glow.addColorStop(0,speaking?'#7ad75e47':'#7ad75e22');glow.addColorStop(1,'#559e3a00');
 c.fillStyle=glow;c.fillRect(-52,-101,104,104);
 const base=new Path2D('M-19 -2 L-19 -6 -15 -10 15 -10 19 -6 19 -2 15 0 -15 0Z');
 c.fillStyle='#45281b';c.fill(base);stroke(base,'#160f0b',1.6);
 stroke(new Path2D('M-18 -5 L-15 -8 H15 L18 -5 M-16 -2 H16'),'#bf8342',.8);
 for(let j=-3;j<=3;j++){const x=j*4;c.fillStyle=j===0?'#acff6a':'#21170d';c.fillRect(x-1,-5,2,2)}
 for(const x of [-15,15])oval(x,-4.2,1.1,1.1,'#e7b46d');
 oval(0,-9,14,3.2,'#130f09');oval(0,-9,12,2.3,'#bb7f40');oval(0,-9,10,1.8,'#10412a');
 oval(0,-9,7.8,1.05,'#c9ff96');
 const light=c.createLinearGradient(0,-9,0,-53);
 light.addColorStop(0,speaking?'#9bff9c98':'#9bff9c60');light.addColorStop(.44,'#81fa7c29');light.addColorStop(1,'#5cc96100');
 c.fillStyle=light;c.beginPath();c.moveTo(-7,-9);c.quadraticCurveTo(-14,-32,-45,-50);
 c.lineTo(45,-50);c.quadraticCurveTo(14,-32,7,-9);c.fill();
 for(let j=-2;j<=2;j++){
  c.strokeStyle=light;c.lineWidth=.4;c.beginPath();c.moveTo(j*3,-9);c.lineTo(j*(16+beat),-51);c.stroke();
 }
 for(let i=0;i<2;i++){
  const k=(phase*(speaking?.85:.46)+i*.5+.14)%1;
  c.strokeStyle='rgba(181,255,140,'+(1-k)*.76+')';c.lineWidth=.51;
  c.beginPath();c.ellipse(0,-10-18*k,9+13*k,1.6+2*k,0,0,TAU);c.stroke();
 }
 c.scale(face,1);c.globalAlpha*=speaking?.95+.05*beat:.77;
 c.drawImage(frame,-41,-91+beat*.85,82,82);
 c.restore();
}
// Cảnh riêng trong đường dây hologram: chỉ một máy chiếu đã được duyệt.
// Lời đáp của cả đội ở ngoài khung vẫn đọc được theo kịch bản gốc.
function mountSauChannel(land,still){
 const view=D.createElement('canvas');view.className='q31cast q31holo1468';view.setAttribute('aria-hidden','true');land.append(view);
 const c=view.getContext('2d');let W=0,H=0,dpr=1,raf=0,last=0,since=0,elapsed=0,who='s',loud=false,gone=false,callback=null,port=true,retry=0;
 function layout(){W=land.clientWidth||innerWidth;H=land.clientHeight||innerHeight;port=W/H<=1.1;dpr=min(devicePixelRatio||1,2,1700/W);view.width=Math.round(W*dpr);view.height=Math.round(H*dpr)}
 function speak(i,actor){who=actor[0];loud=actor[1]==='!';since=elapsed;land.dataset.speaker=who;land.dataset.line=i;if(still&&W)frame(performance.now())}
 function frame(ms){
  if(gone)return;
  if(!still)raf=requestAnimationFrame(frame);
  if(!view.isConnected||!W)return;
  const dt=last?min(.06,max(0,(ms-last)/1000)):0;last=ms;elapsed+=dt;
  const rise=still?1:min(1,elapsed/.62);const smooth=rise*rise*(3-2*rise);
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  // Keep the whole projection and base inside the exact same fixed signal zone.
  // Portrait: upper stage + lower transcript. Landscape: left projector, right transcript.
  const top=port?max(48,H*.064):max(48,H*.10),zoneH=max(1,port?H*.81-top:H-top-54);
  c.save();c.translate(0,top);const ready=G.V10Sau?.storyProjection(c,elapsed,W,zoneH,smooth,still,who==='s',loud,elapsed-since);c.restore();
  if(still&&ready&&retry){clearInterval(retry);retry=0;}
  land.dataset.holoRise=String(Math.round(smooth*100));callback?.();
 }
 const ro=G.ResizeObserver?new ResizeObserver(()=>{layout();if(still)frame(performance.now())}):null;ro?.observe(land);
 // A reduced-motion user may open before the native atlas finishes downloading.
 if(still)retry=setInterval(()=>{if(!gone&&W)frame(performance.now())},160);
 return {speak,ids:['s'],start(fn){callback=fn;layout();if(still)frame(performance.now());else raf=requestAnimationFrame(frame)},destroy(){gone=true;cancelAnimationFrame(raf);clearInterval(retry);ro?.disconnect();view.remove()},has:()=>false,ceiling:()=>H,get at(){return null},get eye(){return null},get port(){return port}};
}
function mount(land,{id,place,lines,still,hasGate}){
 if(id==='sau')return mountSauChannel(land,still);
 const view=D.createElement('canvas');view.className='q31cast';land.append(view);
 const c=view.getContext('2d'),ids=castOf(id,lines),cues=CUES[id]||{};
 const cast=ids.map((k,n)=>({k,n,x:0,to:0,face:n<ids.length/2?1:-1,hop:9,a:0,cue:'in',top:0,sx:0}));
 let W=0,H=0,dpr=1,port=false,size=100,floor=0,last=0,raf=0,line=0,who='',prev=null,cam=0,zoom=1,evo=false,gone=false,where=place;
 for(const p of [place,id==='return'?'bridge':place])pic(PLACES[p]?.[0]||PLACES.pho[0]);
 pic(EYE);if(ids.includes('m'))pic('mx/mx.webp');if(ids.includes('s'))pic('v10-private/sau-pixel.png');
 const bg=()=>PLACES[where]||PLACES.pho;
 function layout(){
  const w=land.clientWidth||innerWidth,h=land.clientHeight||innerHeight;
  dpr=min(devicePixelRatio||1,2,1700/w);W=w;H=h;port=w/h<.93;
  view.width=Math.round(w*dpr);view.height=Math.round(h*dpr);
  const n=cast.filter(a=>a.cue!=='off').length||1;
  size=min(h*(port?.27:h<460?.43:.4),w*(port?.94:.8)/(n*.6+.12));
  const gap=min(size*(port?.62:.86),w*.9/n);
  let j=0;for(const a of cast){if(a.cue==='off')continue;a.to=(j-(n-1)/2)*gap;j++}
  floor=h*(port?.775:h<460?.86:.84);
 }
 function cueAt(a,i){let v='in';const list=cues[a.k];if(list)for(const n in list)if(+n<=i)v=list[n];return v}
 function speak(i,actor,nowhere){
  line=i;const code=actor[0]==='q'?'d':actor[0]==='r'?'m':actor[0];
  if(actor[0]==='q')evo=true;else if(actor[0]==='d')evo=false;
  if(nowhere)where=nowhere;
  let moved=false;
  for(const a of cast){const v=cueAt(a,i);if(v!==a.cue){moved=moved||v==='off'||a.cue==='off';a.cue=v;a.since=last}}
  if(moved||!W)layout();
  const sp=cast.find(a=>a.k===code&&a.cue!=='off'&&a.cue!=='leave');
  if(who!==code&&sp)prev=cast.find(a=>a.k===who)||prev;
  who=code;if(sp){sp.hop=0;sp.loud=actor[1]==='!'}
  if(still)frame(last||performance.now());
 }
 function enter(){for(const a of cast){const s=a.to<=0?-1:1;a.x=still?a.to:a.to+s*W*(port?.55:.3);a.a=still?1:0}}
 function shadow(x,y,s){c.fillStyle='#08040399';c.beginPath();c.ellipse(x,y,s*.27,s*.048,0,0,TAU);c.fill()}
 function draw(a,t){
  const h=size*(TALL[a.k]||1),dance=a.cue==='dance'&&!still,hop=a.k!=='s'&&a.hop<.36&&!still?sin(a.hop/.36*PI)*size*(a.loud?.085:.035):0;
  let x=W/2+a.x,y=floor,move='idle',run=1;
  const walking=!still&&abs(a.x-a.goal)>2;
  // Keep the runner facing its actual travel, including Dũng on entry.
  if(walking){move='run';a.face=a.goal<a.x?-1:1;}
  a.sx=x;a.top=y-h*(a.k==='s'?.91:1)-hop;
  c.save();c.globalAlpha=a.a;
  if(a.cue==='fall'){
   const k=still?.6:min(1,(last-(a.since||last))/900),fy=floor+size*(.1+.34*k);
   c.translate(x,fy-h*.45);c.rotate(.5*k+.05*sin(t*1.7));c.translate(0,h*.45);
   const mist=c.createRadialGradient(0,-h*.45,h*.1,0,-h*.45,h*.95);mist.addColorStop(0,'#8effa866');mist.addColorStop(1,'#1c5a3100');
   c.fillStyle=mist;c.fillRect(-h,-h*1.5,h*2,h*2);a.top=fy-h;move='jump';
  }else{
   if(a.k!=='s')shadow(x,y,size);
   c.translate(x,y-hop);
   if(dance){const b=t*5.2+(a.k==='a'?PI:0);c.translate(sin(b)*size*.05,-abs(sin(b))*size*.045);c.rotate(sin(b)*.075)}
  }
  if(a.k in CREW)G.Q15Team?.draw(c,{i:CREW[a.k],evo:a.k==='d'&&evo,height:h*(a.k==='d'&&evo?1.1:1),poseOnly:true,time:t+a.n*.7,face:a.face,move,cycle:t*1.75,progress:0,step:1,run,skin:'original'});
  else if(a.k in FOLK)G.V10Residents?.draw(c,0,0,h,FOLK[a.k],t,walking,a.face);
  else if(a.k==='m'){const im=pic('mx/mx.webp');if(ok(im)){const w=h*600/1005;c.scale(-a.face,1+(still?0:sin(t*2.1)*.008));c.drawImage(im,0,0,600,1005,-w*.5,-h,w,h)}}
  else if(a.k==='s')radio(c,h,t,a.face,who==='s',a.loud,still);
  c.restore();
 }
 function ground(t){
  const [src,at0,px]=bg(),im=pic(src),line=port?at0-(src.includes('quay')?.03:.1):at0;
  c.fillStyle='#120b09';c.fillRect(0,0,W,H);
  if(!ok(im))return;
  // Đặt vạch chân của tranh đúng vạch chân nhân vật, phóng vừa kín màn hình.
  const k=max(W/im.naturalWidth,floor/(line*im.naturalHeight),port?0:(H-floor)/((1-line)*im.naturalHeight))*1.015;
  const w=im.naturalWidth*k,h=im.naturalHeight*k;
  const x=max(W-w,min(0,W/2-w*(W/w>.8?.5:px))),y=floor-h*line;
  c.drawImage(im,x,y,w,h);
  if(src.includes('quay')){
   // Con mắt trên đảo mở ra khi Mắt Xanh lên tiếng.
   const e=pic(EYE),gx=x+w*.4195,gy=y+h*.361,open=who==='x'?1:.0;eyeK+=(open-eyeK)*(still?1:.12);
   if(ok(e)&&eyeK>.02){
    const rx=w*.064,ry=rx*.5*eyeK;c.save();c.beginPath();c.ellipse(gx,gy,rx,ry,0,0,TAU);c.clip();
    c.drawImage(e,738,300,186,104,gx-rx,gy-rx*.56,rx*2,rx*1.12);c.restore();
    const g=c.createRadialGradient(gx,gy,0,gx,gy,rx*3.4);g.addColorStop(0,'#a9ff7a55');g.addColorStop(1,'#4c9c3300');c.fillStyle=g;c.fillRect(gx-rx*4,gy-rx*4,rx*8,rx*8);
   }
   eyeAt=[gx,gy+w*.05];
  }else if(who==='x'){
   const g=c.createRadialGradient(W/2,0,0,W/2,0,H*.8);g.addColorStop(0,'#7dff8d55');g.addColorStop(1,'#123a1f00');c.fillStyle=g;c.fillRect(0,0,W,H);eyeAt=null;
  }
 }
 let eyeK=0,eyeAt=null;
 function frame(ms){
  if(gone)return;
  if(!still)raf=requestAnimationFrame(frame);
  if(!view.isConnected){if(last)destroy();return}
  if(!W)return;
  const dt=last?min(.06,(ms-last)/1000):0;last=ms;const t=still?1.4:ms/1000;
  const sp=cast.find(a=>a.k===who&&a.cue!=='off');
  for(const a of cast){
   a.goal=a.cue==='leave'?a.to+(a.to<0?-1:1)*W*.75:a.cue==='step'?a.to+W*(port?.05:.07):a.to;
   const d=a.goal-a.x,v=size*(a.cue==='step'?1.2:1.75)*dt;a.hop+=dt;
   if(still)a.x=a.goal;else if(abs(d)>1)a.x+=max(-v,min(v,d));
   if(abs(d)>2&&!still)a.face=d<0?-1:1;
   else{const look=sp&&sp!==a?sp:sp===a?(prev&&prev!==a&&prev.cue!=='off'?prev:null):null;
    if(look)a.face=look.x<a.x?-1:1;else if(!sp||sp===a)a.face=a.to<0?1:a.to>0?-1:a.face}
   const alpha=a.cue==='off'||a.cue==='leave'&&abs(d)<W*.2?0:1;a.a=still?alpha:max(0,min(1,a.a+(alpha?dt*4:-dt*3)));
  }
  c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  // Máy quay nhích về phía người đang nói.
  const wantX=sp?-sp.x*(port?.05:.07):0,wantZ=sp&&line?1.045:1,e=still?1:1-Math.exp(-dt*3);
  cam+=(wantX-cam)*e;zoom+=(wantZ-zoom)*e;
  c.clearRect(0,0,W,H);c.save();
  c.translate(W/2+cam*(hasGate?0:1),floor);c.scale(zoom,zoom);c.translate(-W/2,-floor);
  if(!hasGate){ground(t);G.Q38Sang?.tach(c)}
  for(const a of [...cast].sort((p,q)=>(p===sp)-(q===sp)))if(a.a>0)draw(a,t);
  c.restore();
  const map=(x,y)=>({x:W/2+cam*(hasGate?0:1)+(x-W/2)*zoom,y:floor+(y-floor)*zoom});
  at=sp?map(sp.sx,sp.top):null;
  // Không để câu dài của nhân vật thấp che đầu người đứng bên cạnh.
  heads=cast.filter(a=>a!==sp&&a.a>.3&&a.cue!=='off').map(a=>map(a.sx,a.top));
  onplace?.();if(!hasGate)G.Q38Sang?.phim(view,1-(floor-size*.05)/H,t);
 }
 let at=null,onplace=null,heads=[];
 function destroy(){gone=true;cancelAnimationFrame(raf);ro?.disconnect();view.remove()}
 const ro=G.ResizeObserver?new ResizeObserver(()=>{layout();if(still){for(const a of cast)a.x=a.to;frame(last||performance.now())}}):null;ro?.observe(land);
 for(const im of pics.values())if(!ok(im))im.addEventListener('load',()=>still&&frame(performance.now()),{once:true});
 return {speak,destroy,ids,
  start(fn){onplace=fn;layout();enter();for(const a of cast)a.goal=a.to;if(still)frame(performance.now());else raf=requestAnimationFrame(frame)},
  has:code=>{const k=code==='q'?'d':code==='r'?'m':code;return cast.some(a=>a.k===k&&a.cue!=='off'&&a.cue!=='leave')},
  ceiling(left,w){
   const half=size*.21*zoom;
   let y=H;
   for(const p of heads)if(p.x+half>=left&&p.x-half<=left+w)y=min(y,p.y-8);
   return y;
  },
  get at(){return at},get eye(){return eyeAt},get port(){return port}};
}
G.Q31Stage=Object.freeze({mount,radio,radioCel});
})();
