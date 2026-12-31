// Mắt Xanh · Sáu Xe Ôm // 10.8. This scene only passes on the original
// mission-pin click. It never rolls a contract or advances the island clock.
(()=>{
 'use strict';
 const G=globalThis,D=document,C=G.V10Camera;
 if(!G.V10Private||!C)return;
 const TAU=2*Math.PI,{sin,cos,min,max}=Math;
 const sat=x=>max(0,min(1,x)),smooth=x=>{x=sat(x);return x*x*(3-2*x)};
 const between=(x,a,b)=>smooth((x-a)/(b-a));
 const pose=new Image();pose.decoding='async';pose.src='v10-private/sau-pixel.png';
 const gain={suck:.34,dial:.36,answer:.24,leads:.27,tick:.13},sounds={},pcm={},playing=new Set();
 let ctx;
 for(const name of Object.keys(gain)){
   const a=sounds[name]=new Audio();a.preload='none';addEventListener('load',()=>setTimeout(()=>{a.preload='auto'},4000),{once:true});a.src='v10-private/sau/'+name+'.wav';
 }
 function prime(){
   if(ctx||location.protocol==='file:')return;
   try{
     ctx=G.Q4Music?._M?.ctx||(typeof ac!=='undefined'&&ac)||new (G.AudioContext||G.webkitAudioContext)();
     for(const [k,a] of Object.entries(sounds)){
       fetch(a.src).then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(b=>{pcm[k]=b}).catch(()=>{});
     }
   }catch(_){}
 }
 D.getElementById('start')?.addEventListener('click',prime,{once:true});
 function sound(name){
   if(D.hidden||typeof mute!=='undefined'&&mute)return;
   try{
     if(ctx?.state==='running'&&pcm[name]){
       const src=ctx.createBufferSource(),amp=ctx.createGain();
       src.buffer=pcm[name];amp.gain.value=gain[name];src.connect(amp).connect(ctx.destination);
       playing.add(src);src.onended=()=>{playing.delete(src);src.disconnect();amp.disconnect()};src.start();return;
     }
     const a=sounds[name];a.currentTime=0;a.volume=gain[name];a.play()?.catch(()=>{});
   }catch(_){}
 }
 function hush(){
   for(const src of playing)try{src.stop()}catch(_){}
   playing.clear();
   for(const a of Object.values(sounds))a.pause();
 }
 const calls=[
   [
    [0,2240,'Chú thành máy rồi nè, mấy đứa!'],
    [1,3020,'Tưởng hết bị bào tiền xăng. Ai dè nó bào tiền điện.'],
    [2,2510,'Để chú gọi thằng đệ kiếm mối cho tụi bây.'],
    [3,2220,'A lô, Bảy! Có mối nào thơm hông?'],
    [4,2650,'Ba mối, anh Sáu. Thơm nhứt là mùi nhang.'],
    [5,2670,'Gửi qua đây. Đứa nào mạng lớn lựa trước!']
   ],
   [
    [0,2550,'Hồi xưa chú chạy xe. Giờ chú chạy ngầm.'],
    [2,2280,'Khoan, để chú gọi thằng Bảy coi.'],
    [3,1830,'Bảy ơi, có mối gần hông?'],
    [4,2050,'Ba mối. Gần lắm, anh Sáu.'],
    [5,2580,'Gần đây hay gần đất xa trời, cha nội?']
   ],
   [
    [1,2650,'Vô tới máy tính rồi mà còn bị nó bào.'],
    [2,2330,'Chú gọi đệ. Cước này tính cho ai ta?'],
    [3,2020,'Bảy! Kiếm mối nhẹ nhẹ nghen.'],
    [4,2660,'Ba mối. Xong một mối là nhẹ cả người.'],
    [5,2410,'Khoan… nhẹ là còn đủ tay chân hông?']
   ],
   [
    [0,2340,'Ủa, bây cũng chui vô đây trốn nợ hả?'],
    [2,2300,'Để chú gọi thằng đệ gỡ giùm một mớ.'],
    [3,1940,'Bảy! Bữa nay có gì ngon?'],
    [4,2350,'Ba mối. Bao luôn xe đưa đón.'],
    [5,2670,'Xe chú đón về. Mày dẹp cái xe tang đi!']
   ]
 ];
 let visits=0,live=null;
 // Perspective trails in the pupil. A point's travel is uniform in z, not
 // in projected radius. Short streaks accelerate as they cross the lens.
 const trails=Array.from({length:156},(_,i)=>{
   const a=2.39996323*i;return [cos(a),sin(a),(i*.513201)%1,(i*.343123)%1];
 });
 function tunnel(p,t,w,h,center){
   const f=min(w,h),r=max(w,h),x=center?.cx??w/2,y=center?.cy??h/2;
   const alpha=between(t,.22,.76)*(1-between(t,1.12,1.52));
   if(t>.58){
     p.fillStyle='rgba(2,7,4,'+between(t,.58,1.19)+')';p.fillRect(0,0,w,h);
   }
   if(!alpha)return;
   p.save();p.translate(x,y);
   p.globalCompositeOperation='lighter';
   for(let i=0;i<trails.length;i++){
     const [dx,dy,z,rand]=trails[i];
     const d=1.05-((z+.07*t+.68*t*t)%1);
     const radius=(.058+.105*rand)*f/d;
     const speed=radius*(.06+.19*t+.16*rand)/max(.4,d);
     const fade=sat((1.05-d)*3)*alpha;
     p.globalAlpha=fade*(.24+.53*rand);
     p.strokeStyle=i%7===0?'#ffb550':i%3?'#82dd47':'#bcff8a';
     p.lineWidth=(.42+rand**4*2.95)*min(1.8,f/570);
     p.beginPath();p.moveTo(dx*radius,dy*radius);p.lineTo(dx*(radius+speed),dy*(radius+speed));p.stroke();
   }
   for(let j=0;j<5;j++){
     const z=(j/5+t*t*.71)%1,R=.05*f/(1.02-z);
     p.globalAlpha=alpha*sat(z*2)*.32;
     p.strokeStyle=j%2?'#e59031':'#b7ff62';p.lineWidth=1.5;
     p.setLineDash([R*.37,R*.06,R*.96,R*.19]);
     p.beginPath();p.arc(0,0,R,j+t,j+t+6.28);p.stroke();
   }
   p.globalAlpha=alpha*between(t,.76,1.29);
   const halo=p.createRadialGradient(0,0,0,0,0,.34*r);
   halo.addColorStop(0,'#d2ff89');halo.addColorStop(.08,'#60b738');halo.addColorStop(.34,'#286019');halo.addColorStop(1,'#1a2d0500');
   p.fillStyle=halo;p.fillRect(-r,-r,r*2,r*2);
   p.restore();
 }
 function circle(p,x,y,r,color){
   const g=p.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,color);g.addColorStop(1,'#18340300');
   p.fillStyle=g;p.fillRect(x-r,y-r,2*r,2*r);
 }
 // Each exposure is a complete inked pose. Keep silhouettes in proportion.
 function exposure(kind,ms,still){
   if(still)return [1,0,4,7,6,7][kind]??0;
   if(kind===2)return ms<100?0:ms<418?2:ms<700?3:ms<1250?4:ms<1510?5:6;
   if(kind===4)return 6;
   if(kind===5)return ms<180?6:ms<1720?7:6;
   if(kind===3)return ms<210?6:ms<1110?7:6;
   const rest=kind===0?0:1;
   return ms<200?rest:ms<1080?1-rest:ms<1430?rest:ms<1870?1:0;
 }
 function celImage(index){return G.Q31Stage.radioCel(pose,index)}
 function projection(p,cel,clock,w,h,rise,still){
   const vertical=w/h<=1.1;
   const s=vertical?min(w*.98,h*.465):min(w*.477,h*.785);
   const x=w*(vertical?.5:.285),y=h*(vertical?.538:.873);
   const t=still?0:clock;
   p.save();p.translate(x,y);p.scale(s,s);
   // Signal emitted by a short slit across the pier. Keep the skyline
   // visible through the shoulders; no wheel or portrait frame behind him.
   p.fillStyle='#080a07';p.fillRect(-.304,-.013,.608,.025);
   p.fillStyle='#91c75c';p.fillRect(-.282,-.011,.564,.004);
   p.save();p.globalCompositeOperation='lighter';
   const cone=p.createLinearGradient(0,0,0,-.88);
   cone.addColorStop(0,'#86ec496e');cone.addColorStop(.22,'#69ff421e');cone.addColorStop(1,'#58d52800');
   p.fillStyle=cone;p.beginPath();p.moveTo(-.174,0);p.lineTo(.174,0);p.lineTo(.69,-.9);p.lineTo(-.69,-.9);p.fill();
   p.strokeStyle=cone;p.lineWidth=.002;
   for(let i=-10;i<=10;i++){
     const a=i/10+.02*sin(1.8*t+i);p.beginPath();p.moveTo(a*.156,0);p.lineTo(a*.636,-.87);p.stroke();
   }
   p.restore();
   // Expose from the projector up. The scan illuminates the film without
   // displacing the artwork. The green beam hides the crop at the jacket hem.
   p.save();p.beginPath();p.rect(-.51,-1.053*rise,1.02,1.06*rise);p.clip();
   p.globalCompositeOperation='screen';
   const image=celImage(cel);
   if(image){
     p.save();p.translate(-.5,-1.041);p.beginPath();p.rect(0,0,1,1);p.clip();
     G.V10Signal.draw(p,image,max(0,t-1.46),still);
     p.restore();
   }
   if(rise<1){
     const scan=-rise*1.053;
     const sweep=p.createLinearGradient(0,scan-.026,0,scan+.09);
     sweep.addColorStop(0,'#6bff4000');sweep.addColorStop(.25,'#cfff92c2');sweep.addColorStop(1,'#5fed3c00');
     p.fillStyle=sweep;p.fillRect(-.49,scan-.026,.98,.12);
   }
   p.restore();
   p.save();p.globalCompositeOperation='lighter';
   for(let j=0;j<69;j++){
     const u=(j*.811+.083*t*(1+(j%4)*.23))%1,b=sin(j*3.52)*(.31+.25*u)+.018*sin(t+j*2);
     p.globalAlpha=sin(Math.PI*u)*.69;p.fillStyle=j%3?'#8de350':'#ffc15a';
     p.fillRect(b,-u*1.15,.0028,j%6?.004:.017);
   }
   p.globalAlpha=.91;p.scale(1,.158);circle(p,0,-.227,.39,'#80f435ce');
   p.scale(1,.18);circle(p,0,-1.21,.46,'#edffac');p.restore();
   p.restore();
 }
 function play(eye,done,still){
   if(live)return;
   const script=calls[visits%calls.length];
   const start=still?0:1760;
   let end=start;
   const beats=script.map(([kind,duration,text])=>{
     const at=end;end+=duration;return {at,duration,kind,text};
   });
   const stopAt=end+(still?0:330);
   const root=D.createElement('section');root.id='sau106';root.tabIndex=-1;
   root.setAttribute('aria-label','Chú Sáu xe ôm gọi điện kiếm mối');
   root.innerHTML=`<div class="street106" aria-hidden="true"></div>
    <canvas aria-hidden="true"></canvas><div class="glass106" aria-hidden="true"></div>
    <div class="tube106">
     <div class="feed106" aria-hidden="true"><svg viewBox="0 0 54 30"><path d="M2 16 Q26 -10 52 14 Q27 40 2 16 Z M11 5 Q24 -2 39 4 M12 26 Q28 32 42 25"/><circle cx="27" cy="15" r="9"/><ellipse cx="27" cy="15" rx="2.2" ry="7" fill="#f04730"/></svg>KÊNH 444</div>
     <div class="copy106" aria-live="polite" aria-atomic="true">
       <div class="voice106"><span class="role106"></span><b class="who106"></b></div>
       <span class="wire106" aria-hidden="true"><span class="digits106"></span></span>
       <p class="words106"></p>
     </div>
     <span class="meter106" aria-hidden="true"></span>
     <button type="button" class="next106">Tiếp ›</button>
    </div>
    <button type="button" class="skip106">Bỏ qua</button>
    <button type="button" class="radio106" aria-haspopup="dialog">Đài rỉ sét ›</button>`;
   eye.append(root);
   const get=s=>root.querySelector('.'+s+'106');
   const street=get('street'),glass=get('glass'),tube=get('tube'),copy=get('copy'),wire=get('wire'),meter=get('meter'),
     next=get('next'),skip=get('skip'),radio=get('radio'),words=get('words'),role=get('role'),who=get('who');
   const digits=get('digits');
   const ticks=beats.map(()=>meter.appendChild(D.createElement('i')));
   const bars=Array.from({length:24},(_,i)=>{
     const el=wire.appendChild(D.createElement('i'));el.style.left=(11+1.63*i)+'%';return el;
   });
   const screen=root.querySelector('canvas'),p=screen.getContext('2d');
   let origin=performance.now(),seq=-1,released=false,raf=0,last=-1e6,hideAt=null,radioOpen=false,
     sent=false,closed=false,delivered=false,w,h,px,py;
   function resize(){
     w=root.clientWidth;h=root.clientHeight;
     if(!w||!h)return;
     const k=min(devicePixelRatio||1,Math.sqrt(1540000/(w*h)));
     screen.width=Math.round(w*k);screen.height=Math.round(h*k);
     px=screen.width/w;py=screen.height/h;last=-1e6;
   }
   function hide(){
     if(D.hidden){
       if(hideAt==null)hideAt=performance.now();
       hush();cancelAnimationFrame(raf);
     }else if(hideAt!=null&&!radioOpen){
       origin+=performance.now()-hideAt;hideAt=null;last=-1e6;raf=requestAnimationFrame(frame);
     }
   }
   function openRadio(){
     if(closed||radioOpen||!G.Q15Radio)return;
     radioOpen=true;if(hideAt==null)hideAt=performance.now();hush();cancelAnimationFrame(raf);
     G.Q15Radio.open(0,()=>{radioOpen=false;if(closed)return;if(!D.hidden&&hideAt!=null){origin+=performance.now()-hideAt;hideAt=null;last=-1e6;raf=requestAnimationFrame(frame)}},{readOnly:true});
   }
   function stop(){
     closed=true;if(radioOpen)G.Q15Radio?.close();cancelAnimationFrame(raf);
     D.removeEventListener('visibilitychange',hide);G.removeEventListener('resize',resize);
     root.remove();hush();live=null;
   }
   function finish(){
     if(closed||delivered)return;
     delivered=true;visits++;done();
   }
   function advance(){
     if(closed)return;
     if(seq>=beats.length-1){finish();return}
     const to=beats[seq+1].at;
     hush();origin=performance.now()-to;last=-1e6;
     cancelAnimationFrame(raf);frame();
   }
   function key(e){
     e.preventDefault();if(e.repeat)return;
     if((e.key==='Enter'||e.key===' ')&&D.activeElement===radio)openRadio();
     else if(e.key==='Escape'||((e.key==='Enter'||e.key===' ')&&D.activeElement===skip))finish();
     else if(['Enter',' ','ArrowRight'].includes(e.key))advance();
   }
   live={stop,skip:finish,key};
   const armedAt=performance.now()+(still?0:250);
   root.onclick=e=>{
     e.stopPropagation();
     if(radio.contains(e.target))openRadio();
     else if(skip.contains(e.target))finish();
     else if(performance.now()>=armedAt)advance();
   };
   root.focus({preventScroll:true});next.disabled=!still;
   D.addEventListener('visibilitychange',hide);G.addEventListener('resize',resize);
   resize();
   function updateLine(n){
     seq=n;
     const {kind,text}=beats[n],bay=kind===4;
     root.dataset.speaker=bay?'bay':'sau';root.dataset.line=n;
     who.textContent=bay?'Bảy Xe Ôm':'Chú Sáu';
     role.textContent=bay?'ĐẦU DÂY BÊN KIA':'XE ÔM GIẢ LẬP';
     words.textContent=text;
     next.disabled=false;next.textContent=n===beats.length-1?'Xem 3 mối ›':'Tiếp ›';
     if(kind===2)sound('dial');
     else if(kind===3)sound('answer');
     else sound('tick');
   }
   function paint(ms){
     const t=ms/1000;
     if(!released&&(ms>=1320||still)){C.exit();released=true}
     const paintIn=still?1:between(t,1.24,1.54);
     const paintOut=still?1:1-between(ms,end-45,stopAt);
     const copyIn=still?1:between(ms,start-60,start+155);
     street.style.opacity=paintIn;glass.style.opacity=paintIn;
     tube.style.opacity=paintOut*copyIn;
     skip.style.opacity=paintOut;
     p.setTransform(px,0,0,py,0,0);p.clearRect(0,0,w,h);
     if(!still&&ms<1540){
       const center=released?null:C.plunge(min(1,t/1.2));
       p.save();p.globalAlpha=1-paintIn;
       if(!G.Q21Isle?.passage(p,t,w,h,center))tunnel(p,t,w,h,center);
       p.restore();
     }
     let n=seq;while(n<beats.length-1&&ms>=beats[n+1].at)n++;
     if(n!==seq)updateLine(n);
     const beat=beats[seq],age=beat?ms-beat.at:0,kind=beat?.kind??0;
     if(ms>=1320||still){
       const cel=exposure(kind,age,still);
       root.dataset.pose=cel;
       p.save();p.globalAlpha=paintOut;
       projection(p,cel,t,w,h,still?1:between(ms,1350,1880),still);
       p.restore();
     }
     if(beat){
       const progress=sat(age/beat.duration);
       const keys=kind<2?'':kind===2?[779,937,1098].filter(k=>k<=age).map(()=>'4').join(' '):kind<5?'4 4 4':'';
       if(digits.textContent!==keys)digits.textContent=keys;
       copy.style.opacity=still?1:.53+.47*between(age,0,94);
       for(const [i,el] of ticks.entries())el.style.setProperty('--p',i<seq?1:i===seq?(still?1:progress):0);
       for(let j=0;j<bars.length;j++){
         const f=still?0:t;
         bars[j].style.height=(10+88*Math.abs(sin(f*9+j*.5)+.33*cos(f*14+j*4))*sin(Math.PI*(j+1)/25)**2*(still?.68:1-between(progress,.74,.97)))+'%';
       }
       if(kind===5&&age>=beat.duration-672&&!sent){sent=true;sound('leads')}
     }
     if(paintOut<1)root.style.setProperty('--out',1-paintOut)
   }
   function frame(){
     if(closed||hideAt!=null)return;
     const ms=performance.now()-origin;
     if(ms>=stopAt){finish();return}
     try{
       if(ms<1950||ms>end-60||ms-last>=(still?87:30)){
         paint(ms);last=ms;
       }
     }catch(error){console.warn('Đường dây 444',error);finish();return}
     raf=requestAnimationFrame(frame);
   }
   prime();ctx?.resume?.()?.catch(()=>{});
   if(!still)sound('suck');
   frame();
 }
 // Đường dây đầu truyện: cùng máy chiếu, cùng cel mực và hiệu ứng quét
 // như bảng nhận kèo; tuyệt đối không tạo/vận chuyển actor trên mặt đất.
 function storyProjection(p,clock,w,h,rise,still,speaking,loud,age){
   const cel=speaking?exposure(loud?1:0,Math.max(0,age)*1000,still):0;
   projection(p,cel,clock,w,h,rise,still);
   return !!pose.naturalWidth;
 }
 G.V10Sau=Object.freeze({
   storyProjection,play,stop:()=>live?.stop(),skip:()=>live?.skip(),key:e=>live?.key(e)
 });
})();
