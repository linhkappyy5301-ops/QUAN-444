// Visual 10 · Đảo 08. Swap only the non-interactive scenery, after it decodes.
// No artwork, data, hotkeys, menu actions or persistence in this adapter.
(() => {
 'use strict';
 const G = globalThis;
 const base = 'v10-private/island/';
 const W = 1600, H = 900;
 // Keep the shoreline and the eye clear of the existing mission pin. Measure
 // the real CSS box so font changes, rotation and compact controls all count.
 function layout(w, h, pinTop) {
   const ah = Math.max(1, Math.min(w * 1.115 * H / W, h * 1.25, (pinTop - 6) / .321));
   // Preserve the oblique, shallow harbour perspective in wide map slots.
   const aw = Math.min(w*1.115, ah*W/H*(w>h*1.48 ? 1.125 : 1));
   const x = (w - aw) / 2;
   const y = Math.min((h - ah) * .42, pinTop - .445 * ah - 6);
   return {x, y, w: aw, h: ah};
 }
 let view = null, loading = null, seconds = 0, disabled = false, lastError = '';
 const api = G.V10Island = Object.freeze({
   layout, get active() { return !!view; },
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
 #life72 .home86.isle10 {
   background:radial-gradient(ellipse at 45% 0%,#60271b,#210f0c 39%,#080d09 78%,#060804);
 }
 #life72 .home86.isle10.dark72 {
   background:radial-gradient(ellipse at 45% 0%,#3b1d18,#1a100e 39%,#070d0a 78%,#040603);
 }
 #life72 .home86.isle10::before{
   inset:0;opacity:1;filter:none;
   background:linear-gradient(180deg,#1c0c0580,transparent 30%,transparent 67%,#06070450),url("${src("bleed.webp")}") center/100% 100%
 }
 #life72 .home86.isle10::after,#life72 .home86.isle10 .map87::before,
 #life72 .home86.isle10 .map87::after{content:none}
 #life72 .home86.isle10 .harbour10 {
   pointer-events:none;user-select:none;position:absolute;z-index:-2;
   mask-image:linear-gradient(90deg,transparent,#000 9% 91%,transparent),linear-gradient(transparent,#000 10% 80%,transparent);
   -webkit-mask-composite:source-in;mask-composite:intersect;
 }
 #life72 .home86.isle10 .harbour10 :is(img,canvas) {
   display:block;position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;
 }
 #life72 .home86.dark72.isle10 .harbour10 img {filter:brightness(.77) contrast(1.08) saturate(.88)}
 html.q97-focus #life72 .home86.isle10 .harbour10 {scale:1.1;transform-origin:50% 40%}
 @keyframes harbour10-pan {from{transform:scale(1.38)}to{transform:scale(1)}}
 @media (prefers-reduced-motion:no-preference) {
   body:not(.ui57-still) #life72 .home86.isle10.landing93 .harbour10 {
     animation:harbour10-pan 3.3s ease-out both;transform-origin:51% 78%
   }
 }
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
     const img = new Image();
     img.alt = ''; img.draggable = false; img.decoding = 'async';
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
     s.src = src('district.js');
     D.head.append(s);
   });
 }
 async function load() {
   const [renderer,paper,sheet,occ,ships] = await Promise.all([
     district(),image(compact?'plate-mobile.webp':'plate.webp'),image('motion.png'),
     image('occlusion.png'),image('ships.png')
   ]);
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
   v.observer?.disconnect();
   v.root.classList.remove('isle10');
   v.wrapper.replaceWith(v.terrain);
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
   v.assets.paint(p,seconds,v.assets);
 }
 function fit() {
   const v = view;
   if (!v) return;
   try {
     const w = v.map.clientWidth,h = v.map.clientHeight;
     if (!w || !h) return;
     const top = v.pin.offsetTop - v.pin.offsetHeight*.5;
     const b = v.box = layout(w,h,v.root.classList.contains('landing93') ? h : top);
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
   if (delta >= v.interval-1) {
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
   const paused = D.hidden || motion?.matches || D.body.classList.contains('ui57-still') ||
     G.Q4J?.state?.reduce || D.querySelector('dialog[open]:not(#life72)');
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
   const v = view = {map,pin,root,wrapper,canvas,pen,terrain,assets,
     ready:false,previous:null,frame:0,interval:1000/(compact?20:30)};
   // The legacy light pass watches direct children of #life72. Inserting
   // the scoped stylesheet there also lets it retire its old canvas.
   terrain.replaceWith(wrapper);
   root.classList.add('isle10');
   dialog.append(style);
   if (G.ResizeObserver) {
     v.observer = new ResizeObserver(fit);
     v.observer.observe(map);
     v.observer.observe(pin);
   }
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
