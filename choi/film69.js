// The prologue clock belongs to entry69.js, never to the simulation.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 const cast=['QUÁI! LÊ DUY','KHỨA DŨNG','PHƯƠNG LINH','THIỆN TORI','LÂM DI KHANG'];
 const ink=['#b5ff68','#ffb455','#85eaff','#ffe66c','#edafff'];
 const locations={3:['CHỢ MỚI','QUẬN 444'],4:['CỐNG NGẦM','VÙNG HOANG VẮNG  /  NGOÀI QUẬN 444']};
 const arrival={3:'thien.vanish',4:'khang.idle'},closeup={3:'thien.throw',4:'khang.ritual'};
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 const pulse=(x,w)=>Math.exp(-(x*x)/(w*w));
 const ok=im=>im.complete!==false&&im.naturalWidth>0;
 const load=(file,folder='film69')=>{
  const im=new Image();
  im.decoding='async';im.fetchPriority='low';im.src='assets/'+folder+'/'+file+'.webp'+(file==='eyes'?'?v=691':'');
  return im;
 };
 const gate=load('b3'),faces=load('eyes'),beast=load('quai77');beast.fetchPriority='high';
 const backup=new Image();backup.src='assets/duy-face.png';
 const exterior={3:load('z2a','ban71'),4:load('z1a','ban71')};
 const steps=[.18,.44,.7,.96,1.22,1.48];
 const poses=t=>1-Math.pow(1-clamp(t/1.65),1.22);
 const key=(i,j)=>((i*97+23)*(j*23+19)%311)/311;
 function tint(c,x,y,w,h,col,opacity){
  if(opacity<.005)return;
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=opacity;
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,col);g.addColorStop(1,col+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 function line(c,x,y,x2,y2,col,width){
  c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=width;c.strokeStyle=col;c.stroke();
 }
 function flash(c,x,y,r,glow,amount){
  if(amount<.001)return;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=amount;
  tint(c,x,y,r*.36,r*.36,glow,.85);
  tint(c,x,y,r*1.2,r*.034,glow,.8);
  c.translate(x,y);c.rotate(.25);
  c.beginPath();c.moveTo(-r*.28,0);c.lineTo(-r*.027,-r*.02);c.lineTo(0,-r*.23);
  c.lineTo(r*.025,-r*.017);c.lineTo(r*.35,0);c.lineTo(r*.02,r*.017);
  c.lineTo(0,r*.19);c.lineTo(-r*.025,r*.018);c.closePath();
  c.fillStyle='#fffbe9';c.fill();c.restore();
 }
 // Rain and spray use fixed integer phases. A replay never rerolls contracts.
 function shower(c,t,x,top,w,h,count){
  c.save();
  for(let i=1;i<=count;i++){
   const d=key(i,5),k=key(i,7),u=(key(i,9)+t*(.82+k))%1;
   const a=x+w*d-h*.035*u,b=top+u*h;
   c.globalAlpha=.11+k*.32;
   line(c,a,b,a-h*.0007,b+h*(.004+.022*k),d<.55?'#ffe5b1':'#bcf5ff',.5+k);
  }
  c.restore();
 }
 function pool(c,x,y,u,size){
  if(u<0||u>=.46)return;
  c.save();c.translate(x,y);c.scale(size,size);c.globalAlpha=(1-u/.46)*.84;
  const r=.04+.5*u;
  c.strokeStyle='#fff8dc';c.lineWidth=.004;
  c.beginPath();c.ellipse(0,0,r,r*.125,0,0,2*Math.PI);c.stroke();
  c.fillStyle='#ffdf9f';
  for(let i=0;i<10;i++){
   const dy=-u*(.55+key(i,6)*.76)+u*u*4.1;
   if(dy<0)c.fillRect((key(i,2)-.5)*1.1*u,dy,.005,.009);
  }
  c.restore();
 }
 function approach(c,hero,t,W,H){
  const walk=1-ease((t-1.33)/.17),move=poses(t),push=ease((t-1.45)/.64);
  const h=Math.max(W/1.777*1.19,H*1.035)*(1+.042*push),w=h*1.777;
  const foot=.863*H;
  const cx=W*.492+Math.min(.095*W,.15*H)*(1-move);
  const x=cx-w*.5,y=Math.min(0,foot-.889*h);
  const size=Math.min(.457*H,W*.67)*(1+.042*push);
  const person=q=>W*.475-Math.min(W*.56,H*1.02)*(1-poses(q));
  if(ok(gate))c.drawImage(gate,x,y,w,h);
  else {
   tint(c,cx,H*.6,W*.5,H*.78,'#b25824',.8);
   tint(c,W,H*.7,W*.5,H*.62,'#267679',.88);
  }
  c.save();c.globalCompositeOperation='lighter';
  const beam=.22+Math.sin(21*t)*.035+Math.sin(15*t)*.04;
  tint(c,cx,y+.32*h,w*.095,h*.62,'#ff9220',beam);
  tint(c,x+w*.1,y+.41*h,w*.11,h*.19,'#ff9824',beam);
  tint(c,cx,foot,w*.135,h*.04,'#ffba47',beam);
  for(let i=1;i<=6;i++){
   const f=(.17*t+i*.54)%1;
   tint(c,cx+(.34*Math.sin(i*22)+f*.23-.14)*w,foot-(.03+.17*f)*h,
    .13*w,.052*h,'#91d7d7',.105*Math.sin(f*Math.PI));
  }
  c.restore();
  shower(c,t,cx-w*.067,y+.1*h,w*.15,h*.75,56);
  shower(c,t,x+w*.686,y+.18*h,w*.153,h*.67,24);
  // Something behind the penultimate bars catches the light before the cut.
  const watch=ease((t-1.26)/.22)*(1-ease((t-1.83)/.1));
  for(const i of [-1,1]){
   const px=x+w*(.738+i*.014),py=y+.54*h;
   tint(c,px,py,w*.024,h*.025,'#d2ff31',watch*.47);
   line(c,px-i*w*.004,py+h*.002,px+i*w*.005,py-h*.003,'rgba(234,255,109,'+watch+')',2);
  }
  const drawn=G.Q69Stride?.draw(c,{hero,x:person(t),foot,h:size,seconds:t,walk,phase:(t-.18)/.52+.25});
  if(!drawn)return false;
  for(const at of steps)pool(c,person(at)+(at<1.4?.075:0)*size,foot,t-at,size);
  shower(c,t+.15,0,0,W,H,23);
  return true;
 }
 // Start in each recruit's own neighbourhood. The cast sheets share foot
 // pivots with combat so the ripples and reflections stay on the waterline.
 function neighbourhood(c,hero,t,W,H){
  const market=hero===3,bg=exterior[hero],push=ease(t/2.18),col=ink[hero];
  const h=Math.max(H,W/2)*(1.02+.12*push),w=2*h;
  const size=Math.min(H*.61,W*.8)*(.81+.19*push);
  const foot=H*.856,x=W*.5-size*(market?.11:.16);
  const left=(W-w)*.5+(market?-1:1)*Math.min((w-W)*.5,(1-push)*h*.09);
  if(ok(bg))c.drawImage(bg,left,(H-h)*.76,w,h);
  c.fillStyle=market?'#0b112945':'#12072150';c.fillRect(0,0,W,H);
  // Keep the location visible above and below the strip on tall screens,
  // but don't leave a second copy of the recruit standing under the title.
  if(t>=2.19)return;
  if(market){
   shower(c,t,0,0,W,H,109);
   const v=clamp((t-.16)/.74);
   if(v<1&&G.Q72Art.ready('thien.swallow')){
    const xx=x-(1-v)*(.49*W+size*.34)+size*.08;
    const yy=foot-size*(.45+.86*(1-v)*(1-v));
    const r=size*(.12+.31*v);
    tint(c,xx,foot,.84*r,.08*r,col,v*.75);
    G.Q72Art.draw(c,'thien.swallow',xx,yy,r,1,1,Math.atan2(1.72*size*(1-v),.49*W+size*.34));
   }
  }else{
   shower(c,t,left+w*.33,0,.12*w,foot,34);
   tint(c,x,foot-.48*size,size*.7,size*.76,'#ac57dc',.42*push);
  }
  const appear=market?ease((t-.86)/.075):ease((t-.22)/.88);
  tint(c,x,foot,size*.53,size*.065,'#020309',.99*appear);
  c.save();c.translate(0,foot);c.scale(1,-.68);
  G.Q72Art.draw(c,arrival[hero],x,0,size,1,appear*.27);c.restore();
  if(market)G.Q72Art.draw(c,arrival[hero],x,foot,size,1,appear);
  else G.Q72Art.walk(c,arrival[hero],x,foot,size,1,appear,0,t);
  if(market){
   flash(c,x+size*.18,foot-size*.32,size*.94,col,pulse(t-.91,.079));
   flash(c,x+size*.394,foot-size*.528,size*.39,col,pulse(t-1.52,.12));
   pool(c,x+size*.19,foot,t-.91,size);
   pool(c,x-size*.18,foot,t-.96,size*.72);
   shower(c,t+.15,0,0,W,H,24);
  }else{
   const lamp=x+.276*size,fire=foot-.36*size;
   const flame=(.34+.066*Math.sin(18*t)+.044*Math.sin(9*t))*ease(t/.65);
   tint(c,lamp,fire,.38*size,.39*size,'#ff9e29',flame);
   tint(c,lamp,foot+.044*size,.21*size,.15*size,'#ff9726',flame);
   for(let i=0;i<5;i++){
    const q=t*3.2+i*2.4,a=Math.cos(q),b=Math.sin(q);
    G.Q72Art.draw(c,'moth',lamp+(a*.26+.05*i)*size,fire+(b*.18-i*.11)*size,
     (.065+.03*b)*size,1,.9*ease((t-.3-i*.08)/.25),a*.62);
   }
   pool(c,lamp,foot,t-.5,size*.85);
   pool(c,x-.24*size,foot,t-1.22,size*.62);
  }
 }
 // Same diagonal cut as the B3 eye strip. Locate the lens, blade and lantern
 // from the atlas pivots instead of squeezing a landscape pose on a phone.
 function gesture(c,hero,t,W,H,middle,opening,slide){
  const market=hero===3,accent=ink[hero],strike=ease((t-2.15)/.3);
  const s=Math.min(opening*4.03,W*(market?.9:.865))*(1+.1*slide);
  const x=market?W*.413-s*(.15+.1*(1-strike)):W*.5-s*.25;
  const y=middle+s*(market?.712:.84);
  c.fillStyle=market?'#12172c':'#180d28';c.fillRect(0,0,W,H);
  const bg=exterior[hero],h=Math.max(H,W*.5)*(1.32+.2*slide);
  if(ok(bg)){
   c.save();c.globalAlpha=.25;c.drawImage(bg,W*.5-h,middle-h*.42,h*2,h);c.restore();
  }
  tint(c,x+s*.21,middle,s*.61,s*.54,market?'#eda644':'#9955c6',.64);
  for(let i=0;i<44;i++){
   const z=key(i,2),p=(key(i,5)+t*(.28+z*.43))%1;
   const a=p*(W+.5*s)-.25*s,b=middle+(key(i,6)-.5)*opening*2.4;
   if(market)line(c,a,b,a-s*.22*z,b+s*.02*z,'#fff6cb40',1.8*z);
   else tint(c,a,b+.04*s*Math.sin(t*4+i),2+z*4,2+z*4,'#ffd368',.72*z);
  }
  G.Q72Art.draw(c,closeup[hero],x,y,s);
  if(market){
   const hand=x+.55*s,blade=y-.633*s;
   const flight=clamp((t-2.43)/.36);
   if(flight<1){
    const tip=hand+.082*s+flight*flight*W*.82;
    line(c,hand,blade,tip,blade,'#fff1ad90',2);
    G.Q72Art.draw(c,'knife',tip,blade,.081*s);
    flash(c,tip+.058*s,blade,.26*s,accent,pulse(t-2.49,.09));
   }
   flash(c,x+.222*s,y-.718*s,.32*s,accent,pulse(t-2.7,.19));
  }else{
   const lamp=x+.411*s,fire=y-.845*s;
   tint(c,lamp,fire,.29*s,.34*s,'#ffad24',.38+.32*pulse(t-2.5,.22));
   flash(c,lamp,fire,.42*s,'#ffe187',pulse(t-2.47,.14));
   for(let i=0;i<3;i++){
    const v=clamp((t-2.41-i*.16)/.86);
    const r=s*(.046+.26*v*v);
    const xx=lamp+s*(.18*Math.sin(v*5)-v*(1.2-.24*i));
    const yy=fire+s*(.15*i+v*(.18-i*.24)-.12*Math.sin(v*7));
    G.Q72Art.draw(c,'moth',xx,yy,r,-1,Math.sin(v*Math.PI),v*2.2-.85);
   }
  }
 }
 // Each crop has different eye, camera and arrow coordinates in the painted strip.
 // Project them into view space after aspect-ratio compensation, never stretch a face.
 function reveal(c,hero,t,W,H){
  if(t<1.96||(hero!==0&&!closeup[hero]&&!ok(faces)))return;
  const u=ease((t-1.96)/.245),slide=ease((t-2.06)/1.54),col=ink[hero];
  const middle=H*.468,opening=Math.min(.35*H,.258*W+.04*H),half=opening*u;
  const tilt=Math.min(H*.047,W*.042),slope=tilt*u;
  const a=middle-half,b=middle+half;
  c.save();c.fillStyle='rgba(2,6,9,'+u*.85+')';c.fillRect(0,0,W,H);
  c.beginPath();c.moveTo(0,a+slope);c.lineTo(W,a-slope);
  c.lineTo(W,b-slope);c.lineTo(0,b+slope);c.closePath();c.clip();
  if(closeup[hero])gesture(c,hero,t,W,H,middle,opening,slide);
  else eyeStrip(c,hero,t,W,H,middle,opening,tilt,slide,col);
  c.restore();
  line(c,0,a+slope,W,a-slope,col+'ba',1.4);
  line(c,0,b+slope,W,b-slope,col+'77',1.1);
 }
 function eyeStrip(c,hero,t,W,H,middle,opening,tilt,slide,col){
  if(hero===0){
   const ready=ok(beast),im=ready?beast:backup;
   if(!ok(im))return;
   const ratio=im.naturalWidth/im.naturalHeight;
   const h=Math.max(2*(opening+tilt)+3,W/(ready?ratio:1.45))*(1+.068*slide),w=h*ratio;
   const x=W*.5-w*(ready?.513:.495),y=middle-h*(ready?.5:.585);
   c.drawImage(im,x,y,w,h);flash(c,W*.5,middle,Math.min(H,W)*.16,'#ff3729',pulse(t-2.74,.20));return
  }
  const h=Math.max(2*(opening+tilt)+2,W*.332)*(1.05+.095*slide);
  const w=h*3.033;
  const x=Math.max(W-w,Math.min(0,W*(.516-.018*slide-(hero&&W<H?.1:0))-w*[.59,.545,.576][hero]));
  const y=middle-h*.5;
  const row=faces.naturalHeight/3;
  c.drawImage(faces,0,Math.round(row*hero)+3,faces.naturalWidth,Math.floor(row)-6,x,y,w,h);
  c.translate(x,y);c.scale(w/1254,h/412);
  if(hero===1){
   // Dual shutter on Dũng's camera, focused around the lens rather than the eye.
   const p=pulse(t-2.65,.048)+pulse(t-2.83,.043);
   const r=131+34*(1-ease((t-2.28)/.29));
   c.save();c.translate(1100,355);c.rotate(.28*slide);
   for(let j=0;j<9;j++){
    c.rotate(Math.PI*2/9);
    line(c,r,0,r*.88-70*p,r*.51,col+'82',2);
   }
   c.restore();
   flash(c,1100,355,370,col,p);flash(c,584,164,82,'#faffff',p*.8);
  }else{
   const v=ease((t-2.31)/.76),xx=490+694*v,yy=322-41*v;
   flash(c,xx,yy,163,col,pulse(t-2.86,.36));
   for(let j=0;j<12;j++){
    const q=(key(j,4)+.68*t)%1;
    c.save();c.globalAlpha=Math.sin(q*Math.PI)*.88;
    c.translate(426+key(j,11)*765,317-q*(126+key(j,3)*136));c.rotate(q*4+j);
    c.beginPath();c.moveTo(0,-12);c.lineTo(-3,0);c.lineTo(0,12);c.lineTo(3,0);
    c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#efffff';c.stroke();c.restore();
   }
  }
 }
 function captions(c,hero,t,W,H,contract,reduced){
  const u=ease((t-2.07)/.23),col=ink[hero];
  const pad=Math.max(16,W*.05),size=Math.min(Math.max(24,.082*H),W*.098,73);
  const sm=Math.max(12,Math.min(21,.031*H,W*.037));
  c.save();
  const shade=c.createLinearGradient(0,0,0,H);
  shade.addColorStop(0,'#020405ea');shade.addColorStop(.22,'#01030500');
  shade.addColorStop(.78,'#01030500');shade.addColorStop(1,'#010305e6');
  c.fillStyle=shade;c.fillRect(0,0,W,H);
  c.fillStyle='#030608';c.fillRect(0,0,W,H*.023);c.fillRect(0,H*.977,W,H*.023);
  c.shadowColor='#03090b';c.shadowBlur=5;c.shadowOffsetY=1;
  c.textBaseline='middle';c.font='700 '+sm+'px QUI, sans-serif';
  const y=Math.max(32,H*(W<H?.098:.08));
  c.fillStyle='#ff9552';c.beginPath();c.arc(pad,y,sm*.23,0,Math.PI*2);c.fill();
  const place=locations[hero];
  c.fillStyle='#ffdfaa';c.fillText('04:44    /    '+(place?.[0]||'CỐNG NGẦM B3'),pad+sm*.87,y,Math.min(W*.6,W-140));
  if(place){
   c.fillStyle='#ffe9d1';
   c.font='600 '+Math.max(11,sm*.75)+'px QUI, sans-serif';
   c.fillText(place[1],pad+sm*.87,y+sm*1.2,Math.min(W*.58,W-130));
  }
  if(u>0){
   const edge=pad+(1-u)*size*.66;
   const base=W<H?H*.535+Math.min(.35*H,.258*W+.04*H)+size*.42:H*.86;
   c.globalAlpha=u;
   c.font='800 '+size+'px Hem444Panel, QUI, sans-serif';
   c.fillStyle='#fff4de';c.fillText(cast[hero],edge,base,W*.86);
   c.font='700 '+sm+'px QUI, sans-serif';c.fillStyle=col;
   const sy=base+size*.82;
   line(c,edge,sy,edge+size*.59,sy,col,2);
   const mark=(contract.rank?'HẠNG '+contract.rank+'    /    ':'')+(contract.theme||contract.title||'QUẬN 444');
   c.fillText(mark.toUpperCase(),edge+size*.76,sy,W*.77);
  }
  c.restore();
  if(!reduced){
   const fade=1-ease(t/.16)+ease((t-3.53)/.25);
   if(fade>0){c.fillStyle='rgba(2,6,9,'+fade+')';c.fillRect(0,0,W,H)}
  }
 }
 function start({hero,contract,reduced}){
  const guest=!!arrival[hero];
  if(!cast[hero])return null;
  if(guest){
   if(!G.Q72Art?.ready(arrival[hero])||!G.Q72Art.ready(closeup[hero]))return null;
  }else if(!G.Q69Stride||(!ok(gate)&&!ok(faces)))return null;
  const root=D.createElement('section'),screen=D.createElement('canvas'),skip=D.createElement('button');
  const c=screen.getContext('2d',{alpha:false});if(!c)return null;
  root.id='film69';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
  root.setAttribute('aria-label',cast[hero]+(guest?'. ':' vào cống ngầm B3. ')+[
   'Cận mặt Quái Lê Duy, một mắt đỏ bừng lên dưới lớp kính xanh.',
   'Dũng đưa máy ảnh lên và bấm hai kiểu liên tiếp.',
   'Linh kéo căng dây cung, mũi tên kết tinh.',
   'Én chớp đáp xuống Chợ Mới, Quận 444. Thầy Thiện hiện hình rồi phóng dao.',
   'Trong cống ngầm vùng Hoang Vắng ngoài Quận 444, Khang giơ đèn gọi đàn thiêu thân.'][hero]);
  screen.setAttribute('aria-hidden','true');
  skip.type='button';skip.textContent='Bỏ qua';skip.setAttribute('aria-label','Bỏ qua cảnh mở màn');
  root.appendChild(screen);root.appendChild(skip);
  const duration=reduced?.85:3.8;
  let last=-1,stopped=false,portraitOnly=false;
  function frame(time){
   if(stopped)return;
   const W=root.clientWidth||G.innerWidth,H=root.clientHeight||G.innerHeight;
   if(!(W>0&&H>0))return;
   const k=Math.min(G.devicePixelRatio||1,2,Math.sqrt(2050000/(W*H)));
   const w=Math.round(W*k),h=Math.round(H*k);
   const resized=screen.width!==w||screen.height!==h;
   if(resized){screen.width=w;screen.height=h}
   else if(last>=0&&(reduced||time-last<1/60-.001))return;
   c.setTransform(w/W,0,0,h/H,0,0);
   c.fillStyle='#04090c';c.fillRect(0,0,W,H);
   const t=reduced?2.54:time;
   if(guest)neighbourhood(c,hero,t,W,H);
   else if(!portraitOnly&&!approach(c,hero,t,W,H))portraitOnly=ok(faces);
   const clock=portraitOnly?2.2+.34*t:t;
   reveal(c,hero,clock,W,H);
   captions(c,hero,clock,W,H,contract,reduced);
   if(!reduced){
    const hit=at=>last<at&&time>=at&&time-at<.15;
    const cue=(name,options)=>G.Q59Sound?.play(name,hero,options);
    if(guest){
     if(hit(.34))cue(hero===3?'dash':'attack');
     if(hero===3&&hit(.9))cue('land',{speed:234,material:'wet'});
     if(hit(2.44))cue(hero===3?'attack':'skill');
    }else{
     if(!portraitOnly){
      for(const at of steps)if(hit(at))cue(at===1.48?'land':'step',{speed:203,material:at===1.48?'wet':'metal'});
      if(hit(1.94))cue('dash');
     }
     if(hit([2.27,2.65,2.32][hero]))cue(hero===1?'support':'skill',{crystal:0});
    }
   }
   last=time;
  }
  function stop(){
   if(stopped)return;stopped=true;
   skip.onclick=null;root.remove();screen.width=screen.height=1;
  }
  D.body.appendChild(root);
  return {root,skip,duration,frame,stop};
 }
 G.Q69Film={start};
})();
