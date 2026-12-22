// Private preview. Run before keys59 + the island tutorial.
// The original calendar still owns week changes, save receipts and later arrivals.
(()=>{
 'use strict';
 const G=globalThis,D=G.document;
 if(!G.V10Private||!D?.body||!G.MutationObserver)return;
 const ordinal=['','nhất','hai','ba','tư','năm','sáu','bảy','tám','chín','mười'];
 const reduced=()=>G.matchMedia?.('(prefers-reduced-motion: reduce)').matches||
    G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still');
 let firstSeen=false, active=null;
 // Render directly from the live island plates. This keeps the iris, hull
 // and reflected lights on the same clock, even when rotating the phone.
 function decorate(skip,week,still){
   const name='Tuần thứ '+(ordinal[week]||week);
   skip.classList.add('week104');
   skip.setAttribute('aria-label',name+' · Thuyền cập bến dưới Mắt Xanh · Bỏ qua');
   skip.innerHTML='<canvas aria-hidden="true"></canvas><span class="week104-name"></span><span class="week104-skip">Bỏ qua</span>';
   skip.querySelector('.week104-name').textContent=name;
   const canvas=skip.querySelector('canvas'), pen=canvas.getContext('2d');
   const started=performance.now();
   let last=-100, raf=0, art, heard=false;
   function paint(now){
     raf=0;
     if(!skip.isConnected||!dlg.open||!art)return;
     const w=skip.clientWidth,h=skip.clientHeight;
     if(!w||!h)return;
     if(now-last>1000/25-2 || still){
       last=now;
       const dt=still?1.9:Math.max(0,(now-started)*.001);
       const k=Math.min(devicePixelRatio||1,Math.sqrt(1700000/(w*h)));
       const a=Math.round(w*k),b=Math.round(h*k);
       if(canvas.width!==a||canvas.height!==b){canvas.width=a;canvas.height=b}
       const ease=1-(1-Math.min(dt/3.4,1))**2;
       const s=Math.max(b/900,Math.min(a/405,b/520)*(1+.055*ease));
       const px=Math.min(1600-a/s,Math.max(0,807+15*ease-a/(2*s)));
       const py=Math.min(900-b/s,Math.max(0,510-17*ease-b/(2*s)));
       const ox=a>1600*s?(a-1600*s)/2:-s*px;
       pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,a,b);
       pen.setTransform(s,0,0,s,ox,-s*py);
       art.paint(pen,2.2+dt,art,dt);
       pen.globalCompositeOperation='destination-over';
       pen.drawImage(art.paper,0,0,1600,900);
       pen.globalCompositeOperation='source-over';
       G.Q13Tide?.harbour(pen,dt);
       if(!heard&&dt>.6){heard=true;G.Q13Tide?.msg('boat')}
     }
     if(!still)raf=requestAnimationFrame(paint);
   }
   function resize(){last=-100;if(still)paint(performance.now())}
   skip.stopShot=()=>{cancelAnimationFrame(raf);G.removeEventListener('resize',resize);canvas.width=canvas.height=1};
   if(still)skip.classList.add('still105');
   G.V10Island?.reel()?.then(assets=>{
     if(!skip.isConnected||!pen)return;
     art=assets;G.addEventListener('resize',resize);
     paint(performance.now());
   }).catch(()=>skip.classList.add('noArt105'));
 }
 function sync(){
   const root=dlg.open&&dlg.querySelector('.home86[data-screen="home"]');
   if(active&&(!root||active.parentNode!==root)){
     active.stopShot?.();
     active=null;
   }
   if(!root||active||!G.Q72Life||root.querySelector('#tour788,[role=alert]'))return;
   const {week,slot}=G.Q72Life.read();
   if(slot!==0)return;
   const still=reduced();
   if(week===1){
     // life72 only makes an arrival from week two. First play uses a RAM flag.
     if(firstSeen)return;
     firstSeen=true;
     if(G.Q14Story?.skippedOpening){
       G.Q14KichBan?.goi('vaoDao',{week});
       root.querySelector('.mission72')?.focus({preventScroll:true});
       return;
     }
     const skip=D.createElement('button');
     skip.type='button';
     skip.className='week93';
     root.classList.add('landing93'); // QCompass991 waits until this is removed.
     root.append(skip);
     const timer=G.setTimeout(finish,still?1150:3400);
     function finish(){
       G.clearTimeout(timer);
       dlg.removeEventListener('close',finish);
       root.classList.remove('landing93');
       if(root.isConnected&&dlg.open)G.Q14KichBan?.goi("vaoDao",{week});
       skip.remove();
       if(root.isConnected&&dlg.open)root.querySelector('.mission72')?.focus({preventScroll:true});
     }
     // Only an explicit skip of the first landing enters combat. Timer and later weeks stay untouched.
     skip.onclick=()=>{finish();G.Q27Skip?.arrive()};
     dlg.addEventListener('close',finish);
     active=skip;
     decorate(skip,week,still);
     if(G.Q27Skip){
       skip.querySelector('.week104-skip').textContent='Bỏ qua · Vào trận F';
       skip.setAttribute('aria-label','Bỏ qua · Vào trận F, tính một buổi');
     }
     skip.focus({preventScroll:true});
   }else{
     // Reuse the native button and its existing dismissal timer, only on arrival.
     const skip=root.querySelector('button.week93');
     if(!skip)return;
     active=skip;
     decorate(skip,week,still);
   }
   const current=active;
   const watchEnd=new MutationObserver(()=>{
     if(!current.isConnected){
       current.stopShot?.();
       if(current===active)active=null;
       watchEnd.disconnect();
     }
   });
   watchEnd.observe(root,{childList:true});
   watchEnd.observe(dlg,{childList:true});
 }
 G.addEventListener('keydown',e=>{
   if(!active?.isConnected||!dlg.open||e.metaKey||e.ctrlKey||e.altKey)return;
   e.stopImmediatePropagation();
   e.preventDefault();
   if(!e.repeat&&['Escape','Enter',' '].includes(e.key))active.click();
 },true);
 // #life72 is parsed after keys59. Subscribe as soon as it is present so
 // dandao78 sees the first-week landing before it opens a tutorial.
 let dlg;
 const watch=new MutationObserver(attach);
 function attach(){
   dlg=D.getElementById('life72');
   if(!dlg)return;
   watch.disconnect();
   new MutationObserver(sync).observe(dlg,{childList:true,attributes:true,attributeFilter:['open']});
   sync();
 }
 watch.observe(D.body,{childList:true});
 attach();
})();
