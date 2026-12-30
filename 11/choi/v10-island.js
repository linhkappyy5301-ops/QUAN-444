// Visual 10 · Đảo 08. Install the scenery and its seals after the plate decodes.
// No artwork, data, hotkeys, menu actions or persistence in this adapter.
(() => {
 'use strict';
 const G = globalThis;
 const base = 'v10-private/island/';
 const W = 1600, H = 900;
 // All landmarks use coordinates on the 1600×900 plate.
 // The crest is at y=86 and the lower dock at y=674. Keep the strip of
 // open water below the dock free for accepting a contract.
 function layout(w,h) {
   const along=w/h>1.53 && w>=470;
   const aw=along? Math.min(w*.868,Math.max(100,(h-(h<330?54:76))*2.48))
                 : Math.min(w*1.12,Math.max(150,(h-110)*2.42));
   const ah=aw*H/W;
   const y=along? (h-(h<330?53:79)-ah*.66)*.5-ah*.088
                : (h-ah*.66)*.47-ah*.094;
   return {x:(w-aw)/2,y,w:aw,h:ah,along};
 }
 const points={
   team997:[347,278,0,0],fishmap444:[1232,262,1,0],labmap444:[373,520,0,1], goals:[347,278,0,0], book:[1232,262,1,0],album:[1232,262,1,0], date82:[373,520,0,1],sau444:[373,520,0,1],
   crew:[373,520,0,1],forge:[1224,489,1,1], mission:[826,356,0,1]
 };
 // Duy's approved direction: arena ticket is centred at the very top.
 // Scan downward only in the top quarter on cramped layouts; never move
 // it into a side slot or over the central eye. Khám phá is the fallback.
 function cardSlot(w,h,obstacles,cw=76,ch=52){
   const gap=6,x=w/2,first=gap+ch/2,limit=Math.min(h-gap-ch/2,Math.max(first,h*.27));
   if(w<cw+2*gap||h<ch+2*gap)return null;
   for(let y=first;y<=limit;y+=4){
    const r={left:x-cw/2,right:x+cw/2,top:y-ch/2,bottom:y+ch/2};
    if(obstacles.every(a=>r.right+gap<=a.left||r.left-gap>=a.right||r.bottom+gap<=a.top||r.top-gap>=a.bottom))return {x,y};
   }return null;
 }
 function placeCard(v,w,h){
   const btn=v.map.querySelector('.tbcMap444');if(!btn)return;
   const frame=v.map.getBoundingClientRect(),obstacles=[...v.pins,v.gate,...v.map.querySelectorAll('.goal144:not([hidden])')].map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height).map(r=>({left:r.left-frame.left,right:r.right-frame.left,top:r.top-frame.top,bottom:r.bottom-frame.top}));
   const tight=h<275||w<335;btn.classList.toggle("tbcCompact444",tight);
   const fit=cardSlot(w,h,obstacles,tight?70:76,tight?44:52);btn.hidden=!fit;
   if(fit){btn.style.left=fit.x+'px';btn.style.top=fit.y+'px'}
 }
 function guides(v,w,h,b) {
   const {along}=b, small=w<370||h<305;
   v.map.style.setProperty('--type105',Math.max(12,Math.min(18,w/24,h/22))+'px');
   v.map.classList.toggle('short105',h<410);
   const bottom=h-(h>410?14:7);
   const missionTop=bottom-v.pin.offsetHeight;
   const missionLeft=(w-v.pin.offsetWidth)/2;
   // Match the two columns to the wider label, even after the font loads.
   const half=Math.max(0,...v.pins.filter(pin=>pin!==v.pin).map(pin=>pin.offsetWidth))/2;
   const margin=Math.max(half+6,Math.min(w*.09,(w-b.w)*.5+.019*b.w));
   const edge=along?margin:Math.max(half+8,w*(small?.155:.194));
   for(const pin of v.pins){
     const key=pin.dataset.life, point=points[key];
     if(!point)continue;
     const [u,z,right,low]=point;
     const lead=key==='mission',pw=pin.offsetWidth,ph=pin.offsetHeight;
     // Pixel-align the translated seal to avoid soft type on low-DPI displays.
     const x=Math.round((lead?w*.5:right?w-edge:edge)-pw/2)+pw/2;
     let y;
     if(lead)y=bottom-ph*.5;
     else if(along)y=h*(low?.692:.223);
     else if(low)y=b.y+.775*b.h+ph*.5+Math.max(6,(h-b.h)*.09);
     else y=b.y+.135*b.h-ph*.5-Math.max(8,(h-b.h)*.1);
     // On a narrow phone, step both side seals up one row to keep the
     // larger red contract ticket clear. Measure after font/viewport changes.
     if(!lead&&low&&edge+half+9>missionLeft)y=Math.min(y,missionTop-ph/2-9);
     const cy=Math.max(6,Math.min(h-ph-7,Math.round(y-ph/2)))+ph/2;
     pin.style.left=x+'px';pin.style.top=cy+'px';
     if(lead){
       // A second hit area inside the same native button keeps its keyboard
       // focus, trusted click, locked state, tutorial and mission logic intact.
       Object.assign(v.gate.style,{
         left:(b.x+u*b.w/W-x+pw/2)+'px',top:(b.y+z*b.h/H-cy+ph/2)+'px',
         width:Math.max(48,b.w*.116)+'px',height:Math.max(44,b.h*.15)+'px'
       });
     }
   }
   placeCard(v,w,h);
 }
 let view = null, loading = null, seconds = 0, disabled = false, lastError = '';
 const api = G.V10Island = Object.freeze({
   // The private menu and briefing reuse the same decoded 08 layers.
   reel() { return G.V10Private ? (loading ||= load()) : null; },
   layout, cardSlot, anchor(key){return points[key]?.slice(0,2)}, get active() { return !!view; },
   get error() { return lastError; },
   get seconds() { return seconds; },
   get bounds() { return view?.box && {...view.box}; },
   get surface() { return view?.canvas ?? null; }
 });
 const D = G.document;
 if (!D?.defaultView || !G.MutationObserver || !G.requestAnimationFrame ||
     !(G.V10Private || G.V10District)) return;
 const dialog = D.getElementById('life72');
 if (!dialog) return;
 const motion = G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const compact = G.matchMedia?.('(pointer: coarse), (max-width: 880px)')?.matches
      || (G.navigator?.deviceMemory || 8) <= 4;
 const style = D.createElement('style');
 style.textContent = `
 /* The bleed plate is 1440 × 855. Cover crops it uniformly. On narrow
    screens put back just its left and right margins at the SAME scale.
    Slide gears out of the way of the tickets instead of squeezing them. */
 #life72 .home86.isle10 {
   --rim10:linear-gradient(180deg,#1c0c0580,transparent 30%,transparent 67%,#06070450),url("${src("bleed.webp")}");
   --sea10:radial-gradient(ellipse at 45% 0%,#60271b,#210f0c 39%,#080d09 78%,#060804);
   background-image:var(--rim10),var(--sea10);
   background-position:center;background-size:cover;background-repeat:no-repeat;
 }
 #life72 .home86.isle10.dark72 {
   --sea10:radial-gradient(ellipse at 45% 0%,#3b1d18,#1a100e 39%,#070d0a 78%,#040603);
   background-image:var(--rim10),var(--sea10);
   background-position:center;background-size:cover;background-repeat:no-repeat;
 }
 #life72 .home86.isle10::before,#life72 .home86.isle10::after,
 #life72 .home86.isle10 .map87::before,#life72 .home86.isle10 .map87::after{content:none}
 @media (max-aspect-ratio:32/19) {
   #life72 .home86.isle10::before,#life72 .home86.isle10::after {
     --shift10:clamp(-3.2vh,7vw - 7.5vh,0px);--opaque10:28%;
     content:"";position:absolute;inset:0 auto 0 0;width:min(12vw,14vh);
     pointer-events:none;z-index:-3;opacity:1;filter:none;
     background-image:var(--rim10);background-position:left var(--shift10) center;
     background-size:auto 100%;background-repeat:no-repeat;
     -webkit-mask-image:linear-gradient(to right,#000 var(--opaque10),transparent);
     mask-image:linear-gradient(to right,#000 var(--opaque10),transparent);
   }
   #life72 .home86.isle10::after {
     left:auto;right:0;background-position:right var(--shift10) center;
     -webkit-mask-image:linear-gradient(to left,#000 var(--opaque10),transparent);
     mask-image:linear-gradient(to left,#000 var(--opaque10),transparent);
   }
   /* As the crop approaches the native ratio, carry the entire lower
      wheel cluster over the matching edge so its teeth never double. */
   @media (min-aspect-ratio:11/10) {
     #life72 .home86.isle10::before,#life72 .home86.isle10::after{width:min(45vw,48vh);--opaque10:73%}
   }
   @supports(height:1dvh) {
     #life72 .home86.isle10::before,#life72 .home86.isle10::after{--shift10:clamp(-3.2dvh,7vw - 7.5dvh,0px)}
   }
 }
 #life72 .home86.isle10 .harbour10 {
   pointer-events:none;user-select:none;position:absolute;z-index:-2;
   mask-image:linear-gradient(90deg,transparent,#000 9% 91%,transparent),linear-gradient(transparent,#000 10% 80%,transparent);
   -webkit-mask-composite:source-in;mask-composite:intersect;
 }
 #life72 .home86.isle10 .harbour10 :is(img,canvas) {
   display:block;position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;
 }
 #life72 .home86.dark72.isle10 .harbour10 img {filter:brightness(.77) contrast(1.08) saturate(.88)}
 #life72 .home86.isle10 .map87 {width:100%}
 #life72 .home86.isle10 .map87 button.mission72{
   overflow:visible;transform:translate(-50%,-50%)
 }
 #life72 .home86.isle10 .map87 .gate1402{
   position:absolute;transform:translate(-50%,-50%);border-radius:50%;cursor:inherit;
 }
 #life72 .home86.isle10 .map87 button.mission72:is(:disabled,[aria-disabled=true]) .gate1402{
   pointer-events:none
 }
 #life72 .home86.isle10 .map87 button.pier72 {
   font-size:var(--type105,15px);z-index:1;align-items:center;justify-content:center;
   min-width:44px;min-height:44px;gap:0;
 }
 #life72 .home86.isle10 .map87 button.pier72 .disc72{width:2.26em;height:2.26em}
 #life72 .home86.isle10 .map87 button.pier72 strong{
   font:400 1.07em/1.16 BangDo444,sans-serif;letter-spacing:.018em;padding:.31em .61em .24em;
   margin-top:-.06em;min-width:0
 }
 #life72 .home86.isle10 .map87 button.pier72.mission72 .disc72{width:2.55em;height:2.55em}
 #life72 .home86.isle10 .map87 button.pier72.mission72 strong{
   font-size:1.26em;letter-spacing:.02em;padding:.27em .74em;
 }
 #life72 .home86.isle10 .map87.short105 button.pier72.mission72{flex-direction:row}
 #life72 .home86.isle10 .map87.short105 button.pier72.mission72 strong{margin-left:-.34em}
 #life72 .home86.isle10 .map87 button.pier72::after{display:none!important}
 #life72 .home86.isle10 .map87 button.pier72[data-lit98] .disc72{outline-offset:3px}
 #life72 .home86.isle10 .map87 button.pier72:hover .disc72{filter:brightness(1.22)}
 body:not(.ui57-contrast) #life72 .home86.isle10 .map87 button.pier72 .disc72 {
   background:radial-gradient(ellipse at 40% 14%,#ad9762,#373023 29%,var(--shade98) 50%,#110e08 77%);
   border-color:#bd9a62;
   box-shadow:inset 0 0 0 2px #151006,inset 0 0 0 3px #a3824b,0 0 0 2px #181009,0 0 0 3px #72512f,0 2px 8px 3px #080704df
 }
 body:not(.ui57-contrast) #life72 .home86.isle10 .map87 button.mission72 .disc72 {
   background:radial-gradient(ellipse at 44% 18%,#bc5426,#7f1e0c 42%,#3b0e07 82%);border-color:#e4c28d
 }
 body:not(.ui57-contrast) #life72 .home86.isle10 .map87 button.pier72[data-lit98] .disc72 {
   box-shadow:inset 0 0 0 2px #341a0e,inset 0 0 0 3px #d2b377,0 0 0 2px #170f0b,0 1px 14px 3px var(--edge98)
 }
 body:not(.ui57-contrast) #life72 .home86.isle10 .map87 button.pier72 strong {
   color:#f5e7c1;border-color:#af8450;
   background:radial-gradient(circle at 5px 50%,#c9ad72 1px,#251b09 1.5px,transparent 2px),
     radial-gradient(circle at calc(100% - 5px) 50%,#c9ad72 1px,#251b09 1.5px,transparent 2px),
     var(--grain444,none),linear-gradient(176deg,#55442b 0%,#271d14 18%,#161a11 51%,#080905 52%,#211a11);
 }
 body:not(.ui57-contrast) #life72 .home86.isle10 .map87 button.mission72 strong {
   border-color:#e5b375;color:#fef1c6;
   background:var(--grain444,none),linear-gradient(177deg,#ffde8455,transparent 50%,#3a0a0866 51%),linear-gradient(90deg,#561806,#9b321b,#4a1009)
 }
 body:not(.ui57-contrast) #life72 .home86.isle10 :is(.quick997,.dock92) button:not([data-life=hq]) {
   background:var(--grain444,none),linear-gradient(172deg,#473523,#1f2014 49%,#101208 50%,#19170f);
   border-color:#9d7950;color:#f4e4be;--lamp:#ccd78c
 }
 body:not(.ui57-contrast) #life72 .home86.isle10 .skyline72 {
   background:linear-gradient(100deg,#0d0c08e8,#2f1f12d7,#0d130ded);border-color:#79512b
 }
 `;
 function makeCanvas(w,h) {
   const c = D.createElement('canvas');
   c.width = w; c.height = h;
   return c;
 }
 function src(file) {
   const path = base + file;
   return G.V10Private?.[path] || path;
 }
 function image(file) {
   return new Promise((resolve,reject) => {
     const img = new Image();img.fetchPriority='high'; // hình của bìa và đảo: màn đầu cần trước nhất
     img.alt = ''; img.draggable = false; img.decoding = file.startsWith('plate') ? 'sync' : 'async';
     img.onload = () => resolve(img);
     img.onerror = () => reject(new Error('Missing '+file));
     img.src = src(file);
   });
 }
 function district() {
   if (G.V10District) return Promise.resolve(G.V10District);
   return new Promise((resolve,reject) => {
     const s = D.createElement('script');
     s.onload = () => resolve(G.V10District);
     s.onerror = () => reject(new Error('Missing district.js'));
     const district=src('district.js');
     s.src = district===base+'district.js'?district+'?v=1432':district;
     D.head.append(s);
   });
 }
 async function load() {
   const [renderer,paper,sheet,occ,ships] = await Promise.all([
     district(),image(compact?'plate-mobile.webp':'plate.webp'),image('motion.png'),
     image('occlusion.png'),image('ships.png')
   ]);
   // Start the overview with the city itself. A large asynchronously-decoded
   // print can otherwise leave only the lights and moving iris for a frame.
   if (paper.decode) await paper.decode().catch(() => {
     if (!paper.naturalWidth) throw new Error('Không đọc được bản đồ');
   });
   return {paint:renderer(makeCanvas),paper,sheet,occ,ships};
 }
 function stop(v) {
   G.cancelAnimationFrame(v.frame);
   v.frame = 0;
   v.previous = null;
 }
 function remove() {
   if (!view) return;
   const v = view;
   view = null;
   stop(v);
   v.observer?.disconnect();v.stateObserver?.disconnect();
   v.root.classList.remove('isle10');
   v.gate.remove();v.wrapper.replaceWith(v.terrain);
   v.canvas.width = v.canvas.height = 1;
   style.remove();
 }
 function fail(e) {
   disabled = true;
   lastError = String(e?.message || e);
   remove();
 }
 function render(v) {
   const c = v.canvas, p = v.pen;
   p.setTransform(1,0,0,1,0,0);
   p.clearRect(0,0,c.width,c.height);
   p.setTransform(c.width/W,0,0,c.height/H,0,0);
   v.assets.paint(p,seconds,v.assets);G.Q38Sang?.roi(); // tấm này trong suốt, nền nằm ở thẻ hình bên dưới: không được phủ lớp ánh sáng lên
 }
 function fit() {
   const v = view;
   if (!v) return;
   try {
     const w = v.map.clientWidth,h = v.map.clientHeight;
     if (!w || !h) return;
     const b = v.box = layout(w,h);
     guides(v,w,h,b);
     Object.assign(v.wrapper.style,{left:b.x+'px',top:b.y+'px',width:b.w+'px',height:b.h+'px'});
     const pixels = Math.min(compact ? 880 : 1600,Math.ceil(b.w*Math.min(G.devicePixelRatio||1,2)));
     if (v.canvas.width!==pixels || !v.ready) {
       v.canvas.width = pixels;
       v.canvas.height = Math.max(1,Math.round(pixels*H/W));
       render(v);
       v.ready = true;
     }
   } catch(e) { fail(e); }
 }
 function tick(ms) {
   const v = view;
   if (!v) return;
   v.frame = 0;
   if (D.hidden || !v.map.isConnected || !dialog.open) return;
   if (v.previous===null) v.previous = ms;
   const delta = ms-v.previous;
   if (delta >= v.interval-1 && !D.querySelector('.canh36,.canh37,#q25lines[open]')) { // đang chiếu cảnh truyện thì đảo bên dưới nghỉ vẽ
     seconds += Math.min(delta,125)/1000;
     v.previous = ms;
     const t = G.performance.now();
     try { render(v); } catch(e) { fail(e); return; }
     // Slow hardware gets fewer repaints. Clock speed and game loop stay independent.
     if (G.performance.now()-t>23) v.interval = 1000/12;
   }
   v.frame = G.requestAnimationFrame(tick);
 }
 function updateMotion() {
   const v = view;
   if (!v) return;
   const paused = v.root.classList.contains("landing93") || D.hidden || motion?.matches || D.body.classList.contains('ui57-still') ||
     G.Q4J?.state?.reduce || D.querySelector('dialog[open]:not(#life72)');
   v.gate.toggleAttribute('data-still',!!paused);
   if (paused) stop(v);
   else if (!v.frame) v.frame = G.requestAnimationFrame(tick);
 }
 function mount(map,assets) {
   const terrain = map.querySelector('.terrain72'),pin = map.querySelector('.mission72');
   if (!terrain || !pin || view || map!==current()) return;
   const root = map.closest('.home86'),wrapper = D.createElement('div');
   wrapper.className = 'harbour10'; wrapper.setAttribute('aria-hidden','true');
   const canvas = makeCanvas(1,1),pen = canvas.getContext('2d');
   if (!pen) return;
   wrapper.append(assets.paper,canvas);
   const gate=D.createElement('span');
   gate.setAttribute('aria-hidden','true');gate.className='gate1402';
   pin.append(gate);
   const pins=Array.from(map.querySelectorAll('button.pier72'));
   const v = view = {map,pin,root,wrapper,canvas,pen,terrain,assets,pins,gate,
     ready:false,previous:null,frame:0,interval:1000/(compact?20:30)};
   // The legacy light pass watches direct children of #life72. Inserting
   // the scoped stylesheet there also lets it retire its old canvas.
   terrain.replaceWith(wrapper);
   root.classList.add('isle10');
   dialog.append(style);
   if (G.ResizeObserver) {
     v.observer = new ResizeObserver(fit);
     v.observer.observe(map);
     pins.forEach(b=>v.observer.observe(b));
   }
   v.stateObserver=new MutationObserver(()=>{fit();updateMotion()});
   v.stateObserver.observe(root,{attributes:true,attributeFilter:['class']});
   fit(); updateMotion();
 }
 function current() {
   return dialog.open && dialog.querySelector('.home86 .map87');
 }
 function sync() {
   if (disabled) return;
   const map = current();
   if (view && view.map!==map) remove();
   if (!map || view) { updateMotion(); return; }
   if (!loading) loading = load();
   loading.then(assets => mount(map,assets)).catch(fail);
 }
 const watch = new MutationObserver(sync);
 watch.observe(dialog,{childList:true,attributes:true,attributeFilter:['open']});
 for(const el of D.querySelectorAll('dialog:not(#life72)'))
   watch.observe(el,{attributes:true,attributeFilter:['open']});
 watch.observe(D.body,{attributes:true,attributeFilter:['class']});
 D.addEventListener('visibilitychange',sync);
 motion?.addEventListener?.('change',updateMotion);
 G.addEventListener('resize',fit);
 sync();
})();
