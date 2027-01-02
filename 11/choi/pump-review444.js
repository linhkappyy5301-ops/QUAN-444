(()=>{'use strict';const real=globalThis;let current=null;function enter(done,source='city'){const returnText=source==='island'?'Về đảo':source==='menu'?'Về việc làm':'Về phố';if(current||typeof done!=='function')return false;const host=document.createElement('dialog');host.id='pumpReview444';host.setAttribute('aria-label','Khu đào đá · Xưởng Bơm 08');host.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#100e0b';const pane=document.createElement('div');host.append(pane);const root=pane.attachShadow({mode:'open'});root.innerHTML="<style>\n@font-face{font-family:ButDe444;src:url(ChuDe1477.woff2)}\n@font-face{font-family:moc;src:url(ChuHem1477.woff2)}\n*{box-sizing:border-box;touch-action:none;user-select:none}\n:host{margin:0;background:#100e0b;color:#ffe6a5;font:18px moc,sans-serif;overflow:hidden}\ncanvas,#entry{position:fixed;inset:0;width:100%;height:100%;display:block}\n#entry{background:#100e0b url(pump444/dao.webp) center/contain no-repeat;display:grid;place-items:end center;padding:8vh 0}\n[hidden]{display:none!important}\nbutton,.plate{background:#1a1911f2;color:#ffdf9b;font:inherit;border:1px solid #b07737;box-shadow:0 0 0 3px #100d09, inset 0 0 18px #0006;padding:8px 14px}\nbutton{cursor:pointer;min-height:46px}\nbutton:active{color:#1b110b;background:#ffc461}\n#play{font-size:25px;padding:10px 28px}\n#hud,#hint,#act,#exit{position:fixed}\n#hud{top:16px;left:16px}#exit{right:16px;top:16px}\n#hint{bottom:22px;left:50%;transform:translateX(-50%);max-width:55%;text-align:center;width:max-content;pointer-events:none}\n#act{right:20px;bottom:25px;max-width:152px;color:#ffcf76;font-size:21px}\ndialog{background:#16170f;color:#ffe3ac;border:1px solid #d39247;text-align:center;width:min(385px,92vw);box-shadow:0 0 0 5px #19120f}\ndialog::backdrop{background:#090a066e}\ndialog img{height:96px;display:block;margin:auto}p{font:16px BangDo444,sans-serif}dialog button{margin:5px}\n@media(max-width:720px),(max-height:460px){:host{font-size:15px}#hint{bottom:128px;max-width:92%}#act{font-size:17px}#hud{max-width:70%}#entry{background-size:cover}}\n@media(max-height:460px){#hint{bottom:12px;max-width:48%}dialog img{height:63px}}\n\n:host{display:block!important;position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;font-family:ButDe444,serif;isolation:isolate}button,#hint,#hud{font-family:ButDe444,serif}dialog{position:fixed;inset:auto;max-height:85vh;overflow:auto;margin:auto}#entry{padding:0;place-items:center}\n#entry{background:#131911!important;display:grid;place-items:center!important;padding:18px!important}\n#entry[hidden]{display:none!important}\n.load1508{width:min(370px,92vw);padding:20px;text-align:center;background:#1a2118;border:2px solid #957548;box-shadow:inset 0 0 0 4px #0d120d;color:#eedcb2}\n.load1508 strong{display:block;line-height:1.3;font-size:clamp(20px,5vw,28px);color:#d8e79d}\n.load1508 p{font-size:16px;line-height:1.4;margin:9px 0 14px}\n.load1508 button{min-height:44px;min-width:105px;margin:4px;touch-action:manipulation}\n@media(max-height:500px){.load1508{padding:12px}.load1508 p{margin:4px 0 8px}}\n</style>\n<canvas></canvas>\n<div hidden id=\"ui\"><span id=\"hud\" class=\"plate\"></span><button id=\"exit\">V\u1ec1 ph\u1ed1</button><span id=\"hint\" class=\"plate\"></span><button id=\"act\">E \u00b7 D\u00f2</button></div>\n<div id=\"entry\" role=\"status\" aria-live=\"polite\"><div class=\"load1508\"><strong id=\"mineLoad1508\">\u0110ANG M\u1ede KHU \u0110\u00c0O \u0110\u00c1\u2026</strong><p id=\"mineDetail1508\">\u0110ang chu\u1ea9n b\u1ecb l\u1ed1i xu\u1ed1ng v\u00e0 d\u1ee5ng c\u1ee5.</p><div><button id=\"mineRetry1508\" hidden>TH\u1eec L\u1ea0I</button><button id=\"mineBack1508\">TR\u1ede V\u1ec0</button></div></div></div>\n<dialog><img id=\"portrait\" hidden src=\"pump444/khang.webp\"><div id=\"title\"></div><p id=\"details\"></p><button id=\"back\">Quay l\u1ea1i</button><button id=\"ok\"></button></dialog>\n";document.body.append(host);host.showModal();const controller=new AbortController(),signal=controller.signal;const privateG={matchMedia:real.matchMedia.bind(real)};const globalThis=privateG,window=privateG;let closed=false;const finish=()=>{if(closed)return;closed=true;controller.abort();host.close();host.remove();current=null;done()};current={host,finish};host.addEventListener('cancel',e=>{e.preventDefault();if(typeof leave==='function')leave();else finish()});
// district25.js · 14.3.9
const IW=1840,IH=1200,IX=.9888,IY=.14925,IZ=.91,IZOOM=1.04;
let ID=.555; // Depth scale. The low camera changes it only while painting a frame.
function pr(x,y,z=0){let dx=x-ixCam,dy=y-iyCam;return [VW*.5+(IX*dx+IY*dy)*IZOOM,VH*(VH>VW?.55:.59)+(-IY*dx+IX*dy)*ID*IZOOM-z*IZ*IZOOM]}
function moveO(o,dx,dy,r=14){if(clearAt(o.x+dx,o.y,r))o.x+=dx;if(clearAt(o.x,o.y+dy,r))o.y+=dy}
function poly(v,fill,stroke=null){ctx.beginPath();for(let k=0;k<v.length;k++){let [x,y]=pr(...v[k]);k?ctx.lineTo(Math.round(x),Math.round(y)):ctx.moveTo(Math.round(x),Math.round(y))}ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function ground(x,y,w,d,col,edge){poly([[x,y,0],[x+w,y,0],[x+w,y+d,0],[x,y+d,0]],col,edge)}
function front(x,y,z,w,h,col,edge){poly([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],col,edge)}
function side(x,y,z,d,h,col,edge){poly([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],col,edge)}
function roof(x,y,z,w,d,col,edge){poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],col,edge)}
function box3(x,y,z,w,d,h,a,b,c){side(x,y,z,d,h,b,'#0a1118');front(x,y+d,z,w,h,a,'#11151b');roof(x,y,z+h,w,d,c,'#11151b')}
function hash(a,b){return ((Math.imul(a+41,1103515245)^Math.imul(b+17,2654435761))>>>0)%997/997}
function move444(p,dt,speed){
 let sx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,sy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;let mag=Math.hypot(sx,sy);
 let dx=IX*sx-IY*sy,dy=IY*sx+IX*sy,dd=Math.hypot(dx,dy);if(dd>.08){dx/=Math.max(1,dd);dy/=Math.max(1,dd);if(!p.dash){p.dx=dx/(Math.hypot(dx,dy)||1);p.dy=dy/(Math.hypot(dx,dy)||1);if(Math.abs(sx)>.08)p.face=sx<0?-1:1}}else{dx=dy=0}// Only the held repeat needs a target. A fresh key/touch and a buffered tap
 // dashes and on release so momentum cannot push a thumb past a pickup.
 const instant=p.dash||(typeof U4!=='undefined'&&U4.grid);
 const turning=p.vx*dx+p.vy*dy<0;
 const response=dd<=.08?48:turning?66:38;
 const blend=instant?1:1-Math.exp(-dt*response);
 if(p.attack>0&&!p.dash)speed*=.89;
 p.vx+=(dx*speed-p.vx)*blend;p.vy+=(dy*speed-p.vy)*blend;if(Math.abs(p.vx)<.4)p.vx=0;if(Math.abs(p.vy)<.4)p.vy=0;moveO(p,p.vx*dt,p.vy*dt,16);
 const look=!globalThis.Q4J?.state.reduce&&VW>VH&&p.ground&&!p.dash ? .107 : 0;
 const ease=1-Math.exp(-dt*7.7);
 ixCam+=(p.x+clamp(p.vx*look,-18,18)+(globalThis.Q4J?.state.aimX76||0)-ixCam)*ease;
 iyCam+=(p.y+clamp(p.vy*look,-13,13)+(globalThis.Q4J?.state.aimY76||0)-iyCam)*ease;
}
// Quận 444 · Mực in 10.9. Location miniatures use windows onto Đảo 08. No external requests or access to the encounter RNG.
(()=>{
 'use strict';
 const G=globalThis;
 // The second layer of the colour font supplies the pen marks. Paint once
 // at normal weight so the browser never thickens or outlines the glyphs.
 const titleFont=px=>px+'px ButDe444, BangDo444, sans-serif';
 function title(g,s,x,y,w,red=false){
   const px=g.font.match(/[\d.]+(?=px)/)?.[0]||16;
   g.save();
   g.font=titleFont(px);
   g.shadowColor='transparent';
   g.fillStyle=red?'#c44529':'#fff';
   if(w==null)g.fillText(s,x,y);
   else g.fillText(s,x,y,w);
   g.restore();
 }
 // Frame each district through its own printed plate, matched to its shops.
 // Keep the original docks and ferry in the distance. The type and grade
 // live in the DOM so their legibility does not depend on the texture.
 const masters={hem:[9,24,149,'pho'],cong:[80,51,164,'drain'],ben:[12,71,390],cho:[33,44,148,'market'],
  photo:[70,20,175,'pho'],rice:[83,61,184,'market'],mine:[15,45,188,'drain'],leaf:[3,31,152,'market'],
  phao81:[50,84,370],mai81:[60,5,180,'pho'],cho81:[77,15,177,'market'],lo81:[52,44,149,'forge'],
  rap88:[34,37,142,'pho'],lan88:[24,12,133,'market'],da88:[82,21,184,'forge'],bong88:[36,51,510]};
 function choose(c,id){
   if(id!=='hunt'&&masters[id])return id;
   if(G.Q81Atlas?.featured(c)&&masters[c?.street81])return c.street81;
   return ['hem','cong','cho','ben'][c?.zone]||'hem';
 }
 function header(shift,line,tier,topic='open'){
   return '<div class="bay71 live107" data-level="'+tier+'">'+
    '<div class="mast107"><span class="shift107">'+shift+'</span><strong>NHẬN <em>KÈO</em></strong></div>'+
    '<div class="beam107" '+(G.V10Camera?.still()?'data-quiet ':'')+'aria-hidden="true"><span></span></div>'+
    '<div class="say71" data-sau="'+topic+'"><b>CHÚ SÁU <i></i></b><span class="quip112" aria-live="polite" aria-atomic="true">'+line+'</span></div></div>';
 }
 function art(id){
   const [x,y,zoom,sheet]=masters[id]||masters.hem;
   const stock=sheet?'url(v10-private/'+sheet+'.webp?v=1402)':'var(--q12-island)';
   return '<span aria-hidden="true" class="plate107" style="--portX:'+x+'%;--portY:'+y+'%;--portZoom:'+zoom+'%;--stock107:'+stock+'">'+
     '<svg viewBox="0 0 480 216" preserveAspectRatio="xMidYMid slice" focusable="false" stroke="#100d09" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">'+
     (cuts[id]||cuts.hem)+'</svg></span>';
 }
 // Black key plate, burnt orange, spot red, kraft and green. Viewport is 480x216.
 // Centre the subject in the middle third so the same shot works in portrait.
 const K='#130f0b',D='#312217',R='#ba301c',O='#ef7638',P='#ffdd99',M='#c88a50',L='#ccea65',A='#fff3c2';
 const n=(num,fn)=>Array.from({length:num},(_,i)=>fn(i)).join('');
 const path=(d,f='none',w=4,s=K)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const circle=(x,y,r,f,w=3,s=K)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const at=(x,y,s,draw,angle=0)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')">'+draw+'</g>';
 const bars=(x,y,num,h,col,gap=9)=>n(num,i=>path('M'+(x+gap*i)+' '+y+'l-3 '+h,'none',2,col));
 const lamp=(x,y,s)=>at(x,y,s,path('M0-190V-21M-9-20H9L23-9H-22Z',K)+path('M-14-8L-10 12Q0 21 11 11L15-8Z',O,4)+path('M-4-7V10L3 8L6-7',A,1,P)+path('M0 15V25M-17 11L-21 14M15 11L22 15','none',3,M));
 const eye=(x,y,s,color=L)=>at(x,y,s,path('M-54-1Q-3-35 54-2Q4 31-54-1Z',color,6)+circle(0,-2,17,K,2)+path('M1-15L4-1L0 11L-4 0Z',color,0)+circle(-9,-9,3,A,0));
 const wires=path('M-8 7Q139 88 310 1M-5 11Q124 72 359-14M142-1Q350 80 486 22M250-8Q401 66 488 33','none',3)+path('M40-5Q231 83 486-5M78 3Q186 102 342-13','none',1.45);
 const moon=(x,y,r)=>circle(x,y,r,'#e76d2e',0)+circle(x-4,y-4,r-5,'#ea9449',1.3,P)+path('M'+(x-r)+' '+y+'l'+r+' 3 -40 4 72 7 -58 2 -24 2Z','#c7461c',0);
 const pole=at(122,88,.85,path('M-6-79H6L10 182H-9ZM-42-55H47V-47H-42ZM-24-34H44V-27H-24Z',K)+path('M6-39L9 130M-39-55H32','none',2,M)+n(5,i=>path('M'+(i*19-36)+' -54v-12h5v12',D)),6);
 const hook=(x,y,s)=>at(x,y,s,path('M-13-120L-9-37M14-130L12-39','none',5)+path('M-17-45L14-46L20-30L11-13L-9-12L-19-31Z',R,4)+path('M-15-35L-6-44H5L-12-25ZM0-16L16-34V-23L10-16Z',P,1)+path('M-6-12V-1C-32 24-5 55 18 35Q29 20 14 9Q22 33 1 27Q-7 23 0 14L8 4V-13Z',M,5)+path('M-12 11Q-22 27-3 35','none',2,P));
 const toothPipe=at(247,142,1,circle(0,0,105,D,7)+circle(0,0,100,'#4b4933',3,M)+circle(0,0,83,K,5)+
   n(25,i=>at(0,0,1,i%2?path('M-3-100L2-90H-4Z',D,1):circle(1,-92,4,M,2),i*14.4))+
   n(13,i=>at(0,0,1,path('M-11-81L-4-'+(51+i%3*6)+'L7-79Z',i%3?M:P,2),i*13-78))+
   path('M-61-40L-38-35L-59-27L-36-20M57-43L35-35L56-28L30-18','none',2,'#692f19')+eye(0,-5,.88,'#f54521'));
 const stone=path('M-24 20L-17-48L3-91L25-63L31 8L1 55Z','#2b745a',5)+path('M-15-46L3-88L5-39L-3 37Z',L,2)+path('M6-38L23-62L28 3L3 41Z','#4eaa80',2)+path('M-18-29L-15-46L-6-66M5-34L15-49','none',4,A);
 const lantern=(x,y,s)=>at(x,y,s,path('M0-160V-44M-14-47H14V-38H-14ZM-9 35V68M-2 33V74M5 33V64','none',4)+path('M-11-39C-39-35-35 30-12 35H13C36 29 39-34 11-39Z',R,4)+path('M-7-35Q-24-1-6 30M4-36Q22-8 6 31M-24-11Q-5-18 21-12M-26 14Q-6 9 24 14','none',3,O)+path('M-21-30L-28-10M3-32L10-19','none',3,P)+path('M-12 33H13V39H-12Z',M,3));
 const awning=path('M129 96L173 46L316 44L377 93L368 149H356L358 109H153L148 168L135 165V105Z',K)+
   n(9,i=>path('M'+(174+i*16)+' 47l15-1L'+(155+i*27)+' 92q-9 16-25 0Z',i%2?P:R,2))+
   path('M129 93L370 89M168 53L322 51','none',2,M)+lamp(219,128,.78)+lamp(278,125,.75);
 const back=moon(284,70,57)+wires;
 const cable=path('M-4 26Q159 121 235 49M344-7Q359 66 499 54','none',3);
 const baseDoor=path('M134 199L150 73H335L346 207Z',K)+path('M180 198V125H309V199ZM131 201L142 106H157L151 201ZM329 199L318 102H333L344 201Z',R,4)+bars(187,129,13,65,M);
 const scenes={
  hem:moon(262,79,66)+path('M219 19L239 41L275 54L294 22L294 59L313 77L299 101L312 118L282 127L264 145L243 123L210 115L223 93L205 83L222 65Z',K)+eye(260,82,.76,'#fe603a')+pole+wires+lamp(353,91,.92)+lamp(140,126,.66),
  cong:toothPipe+path('M0 144Q78 115 135 136L159 129M350 89L379 78L420 85L487 58','none',7)+
   n(8,i=>path('M'+(86+i*32)+' '+(172+i%3*6)+'h36m-6 7h-57','none',2.5,i%3?M:'#97ad53')),
  cho:wires+awning+lantern(141,84,.9)+lantern(336,58,.82)+lantern(392,84,.54)+lantern(79,52,.47),
  ben:back+path('M300-10L376 155M294-8L356 164M58 161V92L163 75L165 149','none',9)+hook(244,96,1.28)+
   path('M60 152L324 145L366 166L48 184Z',R,5)+bars(74,155,20,22,K,13),
  phao81:moon(262,73,64)+wires+path('M85 142L178 144L184 80H218L208 29L228 26L237 80H302L311 127L391 123L361 173L134 181Z',K)+path('M109 148L382 131L360 152L137 168ZM168 79L310 74L332 91L161 95Z',R)+path('M188 98H300L305 119L187 124Z',P)+bars(204,97,6,27,K,17)+path('M100 193L182 184L308 188L402 176M317 194H397M248 203L115 201','none',4,M),
  mai81:moon(234,86,63)+pole+path('M177 159L247 19L292 173M247 51L269 108L221 85L258 62L233 53M216 92L276 119L194 141M247 19V-10','none',6)+circle(248,16,7,R,2)+path('M-5 176L163 121L265 144L360 91L500 135L491 231L-17 224Z',K)+path('M246 149L359 98L457 130M112 143L164 128L203 134','none',4,M)+wires,
  cho81:wires+lantern(86,100,.64)+lantern(142,56,.78)+lantern(205,110,1)+lantern(283,70,1.15)+lantern(352,98,.75)+lantern(405,63,.52)+eye(282,68,.46,P),
  lo81:path('M133 192V128L178 37L306 28L343 127L354 198Z',D,5)+circle(241,134,85,R,5)+circle(241,134,70,K,5)+path('M205 169C169 135 206 120 196 87L228 119Q205 84 254 40Q237 92 268 116L284 84C318 124 269 152 286 171Z',O,3)+path('M218 169L213 126L235 149L245 92L254 140L269 129L261 172Z',A,0)+hook(139,71,.77)+hook(352,86,.84),
  rap88:wires+baseDoor+circle(239,92,78,R,6)+circle(239,92,66,D,4,P)+n(13,i=>at(239,92,1,path('M0 0L-4-66H4Z',O,1),-90+i*15))+
   path('M119 76L247 67L363 77L345 127L130 130Z',R,6)+path('M131 84L246 76L351 85L339 119L139 122Z',K,2,P)+
   n(14,i=>circle(148+i*14,101,3.5,P,0))+eye(246,100,.84,P)+path('M87 92L108 108L96 118M376 100L397 87L387 122','none',6,O),
  da88:wires+hook(244,35,.76)+at(247,138,1.06,path('M-92-48L36-66L91-43V32L-43 49L-93 30Z','#48847b',5)+path('M-91-47L-43-23L88-43L35-65Z','#cad7ae')+path('M-43-22V46M-78-37V25M-16-21L-20 26M-4-24L-6 17M44-34V16M59-32L56 22','none',3,'#b4f2cf')+path('M-37-19L70-37M21-25L11-15L26-2L10 21','none',4,A),-6),
  lan88:wires+lantern(133,64,.76)+lantern(355,77,.8)+at(245,112,1,path('M-79 3L-96-48L-53-40L-40-68L-9-52L7-97L35-61L57-71L63-46L95-51L72 21L42 45L18 63L-42 50Z',R,6)+
    [-1,1].map(d=>circle(d*40,-16,33,P,6)+circle(d*36,-13,23,K)+circle(d*32,-17,9,R)+circle(d*35,-22,5,A,0)).join('')+
    path('M-67 11Q-36 44 0 25Q32 43 65 11L33 55Q0 68-33 55Z',P)+path('M-13 9Q1-6 14 9L5 21H-7ZM-25 35L-27 48M-2 32V49M24 33L25 49','none',6)+eye(0,-51,.42,O),-8),
  bong88:back+path('M252 170L253 70M162 32H315L306 121H167ZM193 54L274 53L268 95L196 98Z',D,6)+path('M165 34H313L305 118H167ZM193 54L274 53L268 95L196 98Z','none',4,P)+circle(286,76,38,O,5)+path('M249 83L321 66M274 43Q299 53 295 111M309 49Q281 69 272 111','none',4)+n(6,i=>path('M'+(194+16*i)+' 98l10 61L'+(275-i*16)+' 99','none',2,A))+path('M185 100H289','none',8,R),
  photo:back+at(239,111,.96,path('M-105 56L-102-42L-61-43L-44-65L5-67L30-45L101-42L103 57Z',M,7)+path('M-97 43V-11H95V43ZM-80-52V-40H-55V-52ZM39-35H83V-21H39Z',K)+bars(-90,0,5,33,D,8)+circle(4,5,59,D,5)+circle(4,5,50,M,3)+circle(4,5,43,K,4)+circle(4,5,35,'#375048',2,L)+eye(4,6,.67,L)+circle(-83,-24,7,R,2)+path('M66-43L59-83L79-60L111-89L103-56L141-54L102-38Z',A,2),-12),
  mine:at(239,117,.92,path('M-33-63L33-63V-43L55-23L55 57L43 70H-40L-54 55L-54-26L-33-44Z','#285345',6)+
    path('M-45-3Q-25-13 2-4T46-8L46 51L36 61H-35L-46 52Z','#9fcd6b',3)+
    path('M-43-83H43V-58H-43Z',M,5)+bars(-36,-79,9,17,D,9)+
    path('M-21 24Q-26-4-7-14Q14-23 19-1Q22 11 6 15Q-11 18-6 30T16 40Q32 42 33 22Q43 55 6 53Q-21 52-21 24Z',D,4)+
    eye(1,-1,.46,L)+circle(-29,18,4,A,1)+circle(25,-25,7,L,2)+path('M-42 37V-18L-29-33M-30 47V49','none',5,A),8)+
    path('M319 46h33M335 25V64M132 124h35M149 107v35','none',5,A),
  rice:back+at(244,126,1,path('M-91-12Q-79-48-50-42Q-20-72 13-53Q51-68 80-20L101 0L-89 9Z',P,4)+path('M-105-13L97-16L94 0H-99ZM-95 0Q-84 40-33 49V58H36V46Q85 34 93 0Z',R,6)+path('M-79 9Q0 21 76 9M-49 38Q2 45 44 34','none',5,P)+path('M12-11L88-97M32-12L114-89','none',7,K)+path('M-35-61Q-7-72-28-91M-56-47Q-87-65-60-79','none',4,A)+circle(-8,-32,19,O,3),-7),
  leaf:back+at(191,111,.72,path('M-63-60L42-71L45 63L-49 67Z',R)+bars(-40,-34,5,39,P,15),-28)+at(260,107,1,path('M-53-72L44-66L56 59L-52 71Z',P,5)+path('M-37-54H32V-31H-37Z',R)+eye(0,-5,.72,O)+path('M-32 23L36 21M-33 35L33 31M-34 45H9','none',4),14)+path('M319 117L353 84L393 98L363 147L337 142Z',P,3)
 };
 const cuts={};
 for(const [key,draw] of Object.entries(scenes)){
   cuts[key]=(key==='mine'||key==='cong'?cable:'')+draw+
    path('M0 62L11 115L7 88L15 159L36 186L13 180L85 216H0ZM480 84L469 159L455 153L459 179L431 171L452 189L388 210L464 206L450 216H480Z',K,0)+
    n(22,i=>path('M'+(i*213%480)+' '+(20+i*79%169)+'l'+(4+(i*7%16))+' -2','none',i%3===0?1.6:.9,i%2?'#ffc28870':'#2a080995'));
 }

 G.V10Ink=Object.freeze({header,choose,title,titleFont,art});
})();

// Quận 444 • Sau cơn mưa. World units, same orthographic basis as pr().
// A mesh is flattened once per lot, never per frame. Gameplay owns the lot.
(()=>{
 'use strict';
 const G=globalThis,src='assets/ngo90.webp',A=IX*IZOOM,B=IY*IZOOM,C=IZ*IZOOM;
 const art=()=>G.Q4SG?.img(src),live=()=>player&&Q4.spec&&!G.Q444StreetHub?.active&&(ldAccepted||G.Q59Tap?.active);
 const still=()=>G.Q4J?.state?.reduce||media?.matches,media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
 const r=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const pts=(g,ps,col,stroke=0)=>{g.beginPath();for(const p of ps)g.lineTo(...p);
  if(stroke){g.lineWidth=stroke;g.strokeStyle=col;g.stroke()}else{g.closePath();g.fillStyle=col;g.fill()}};
 function grad(g,w,h,top,bot){let l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,top);l.addColorStop(1,bot);r(g,0,0,w,h,l)}
 const lamps=new Map();
 function glow(g,x,y,w,h,c,a=1){
  let n=lamps.get(c);
  if(!n){
   n=canvas(160,160);const pen=n.getContext('2d'),k=pen.createRadialGradient(80,80,0,80,80,80);
   for(const [i,m] of [[0,'ff'],[.16,'bf'],[.49,'52'],[.77,'10'],[1,'00']])k.addColorStop(i,c+m);
   r(pen,0,0,160,160,k);lamps.set(c,n);
  }
  let q=g.globalAlpha;g.globalAlpha*=a;g.drawImage(n,x-w,y-h,w*2,h*2);g.globalAlpha=q;
 }
 G.Q90Block={canvas,glow};})();
// Quận 444 • Nền đá in tay. One plate per room, before reflections and signals.
// All strokes are in world coordinates. This layer never touches gameplay RNG.
(()=>{
 'use strict';
 const G=globalThis, TAU=2*Math.PI, ink='#0e0c0b';
 function floor(g,W,H,theme,drain,dawn){
  let seed=741;for(const ch of theme||'')seed=(seed*31+ch.charCodeAt(0))|0;
  function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const cold=theme==='da88'||theme==='lanh',fire=theme==='lo'||theme==='lo81';
  const stone=cold?['#354349','#35444a','#26353b','#34414b']:
    fire?['#563321','#573722','#412d22','#59372a']:
    drain?['#21302c','#333d31','#2d3734','#2c3430']:
    dawn?['#50402d','#624a36','#453d30','#5b463b']:['#38352c','#333635','#332e29','#322c27'];
  const lip=cold?'#a4cbc6':drain?'#9da973':fire?'#ec9155':'#c8a873';
  function line(x,y,u,v,w,s){
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=s;g.lineWidth=w;g.stroke()
  }
  function circle(x,y,r,f,w=0,c=ink){
   g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=f;g.fill();
   if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  }
  // Stepped edges, broken highlights, patches of dry nib. Clear strip down the centre.
  g.save();g.lineCap='round';g.lineJoin='round';
  g.fillStyle='#171713';g.fillRect(0,0,W,H);
  let row=0;
  for(let y=-6;y<H;row++){
   const h=31+r()*15;
   for(let x=-99*r();x<W;){
    const w=57+r()*62,a=x+2,b=x+w-1,l=y+1+r(),d=y+h-r()*2;
    const worn=Math.abs(y-H/2)<H*.225;
    g.beginPath();g.moveTo(a,l+5);g.lineTo(a+r()*9,l);g.lineTo(b-6,l+r()*2);
    g.lineTo(b,l+2+r()*3);g.lineTo(b-1,d-5);g.lineTo(b-4-r()*7,d);
    g.lineTo(a+2,d-r()*2);g.lineTo(a,d-6);g.closePath();
    g.fillStyle=stone[~~(4*r())];g.fill();g.lineWidth=1.4;g.strokeStyle='#100e0b';g.stroke();
    line(a+6,l+1,a+7+w*r()*.76,l+2,1.2,lip+(worn?'30':'72'));
    line(b-1,l+7,b-2,d-7,1,lip+'48');line(a+4,d-3,b-8,d-2,1.7,'#0f0c0b99');
    const n=2+Math.floor(8*r());
    for(let i=0;i<n;i++){
     const u=a+3+i*3.7,v=d-4;
     line(u,v,u+5+r()*5,v-r()*10-3,.6+r(),i%6?'#0c0c0c7f':lip+'34')
    }
    if(r()<.21){
     const e=a+w*.48;
     line(e,l,e-9,l+7,1.5,ink);line(e-9,l+7,e-3,l+10,1.1,ink);line(e-3,l+10,e-17,l+h*.64,.96,ink);
     line(e-4,l+11,e-19,l+17,1.1,'#0b0d0ace');
    }
    x+=w
   }
   y+=h
  }
  // Worn stone under running feet is quieter than the two curbs.
  const v=g.createLinearGradient(0,0,0,H);
  for(const [f,a] of [[0,'30'],[.26,'00'],[.42,'ac'],[.57,'ad'],[.75,'00'],[1,'47']])v.addColorStop(f,stone[3]+a);
  g.fillStyle=v;g.fillRect(0,0,W,H);
  // Tập trung nét trượt xuống mép rãnh, chừa lòng đường cho vùng né.
  for(const side of [-1,1])for(let x=16;x<W-24;x+=86){
   for(let j=0;j<3;j++){
    const y=H*(.5+side*.28);
    line(x+4*j,y,x+4*j+6-j,y-side*(7-1.5*j),1,'#100c0c4f')
   }
  }
  for(const dir of [-1,1]){
   const base=H*.5+dir*H*.297;
   line(0,base,W,base,7,'#0a0a09bd');
   line(0,base-2,W,base-2,1.5,lip+'a4');
   for(let x=0;x<W;x+=34){
    line(x+3,base-1,x+17+r()*11,base-1,2,r()<.27?'#9b411d':'#584736');
    circle(x+3,base,1.1,lip)
   }
   for(let i=0,x=90+138*r();x<W-55;i++,x+=322+110*r()){
    const y=base+dir*(28+r()*18);g.save();g.translate(x,y);g.rotate(-.24+r()*.44);
    circle(0,0,23,'#342f28',2.2,ink);circle(0,0,20,'#69583f',1.2,lip+'9a');circle(0,0,17,ink,1);
    for(let a=0;a<8;a++){
     g.rotate(TAU/8);circle(0,19,1.6,ink);circle(-.6,18.5,.6,lip);
     line(0,17,0,20,1,'#1a161299')
    }
    for(let j=-2;j<=2;j++){
     const n=16-j*j;line(j*6,-n,j*6+1,n,3.3,'#63543d');
     line(j*6-1,-n,j*6,n*.5,1,lip+'a6')
    }
    g.restore()
   }
  }
  g.restore()
 }
 // Docks and combat yards share a block print. Etch this into the existing
 // view-independent atlas, before projecting its scan lines or drawing actors.
 function wet(c,W,H,zone,day,combat=false,theme=""){
  let seed=33071+377*zone;
  const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const {sin,cos,PI}=Math;
  const wood=zone===1,port=zone===2,market=zone===3,forge=zone===4;
  const brass=port?'#b9b578':forge?'#fdad57':'#e3b366';
  const dark=port?'#101b19':'#130e0a';
  const palette=port?['#23302d','#354237','#42442e','#3b3e33']:
   forge?['#483026','#643922','#52392e','#422c25']:
   market?['#513625','#493630','#614327','#453a26']:
   ['#493a29','#3b3529','#59432c','#493e2b'];
  const k=combat?1.35:1;
  const mid=combat?H*.5:164,spread=combat?H*.29:117;
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function line(x,y,a,b,w,col){
   c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  function wash(x,y,w,h,tint){
   c.save();c.translate(x,y);c.scale(w,h);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');box(-1,-1,2,2,g);c.restore()
  }
  function lip(x,y,r){
   c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=dark;c.fill();
   box(x-r*.52,y-r*.53,r*.98,r*.63,brass+'bf')
  }
  c.save();c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.rect(0,0,W,H);c.clip();
  if(combat){
   // Preserve bespoke sports markings, ice and theatre carpets. Inset
   // the working floor only where walkable stone or dock boards belong.
   const quiet=zone===2||theme==='bong88'||theme==='rap88'||theme==='da88';
   c.save();
   c.globalAlpha=quiet?.28:.94;
   const span=wood?43:54;
   for(let y=0,n=0;y<H;y+=span,n++){
    if(n%4===0&&(n<3||y>H*.61)){
     box(0,y-6,W,12,'#0d0b08c2');
     box(0,y-4,W,6,'#59402ed4');
     for(let i=0;i<W;i+=55){
      line(i,y-3,i+41,y-3,1.8,brass+'bb');
      lip(i+5,y,2.7);lip(i+40,y,2.7);
      box(i+46,y-5,7,9,'#15110e')
     }
    }
    for(let x=-rnd()*107;x<W;){
     const w=wood?162+rnd()*171:76+rnd()*63,v=y+span-1;
     const tone=rnd()>.5?'#de9b4b17':'#16110c34';
     box(x,y,w,span,tone);
     line(x+2,y,x+w-2,y,2.4,'#090a09bc');
     line(x,y+2,x,v-2,2,'#0c0b0abe');
     line(x+5,y+2,x+8+w*rnd()*.85,y+2.7,2.1,brass+'b6');
     line(x+2,y+3,x+2,y+9+rnd()*15,1.4,brass+'7f');
     line(x+5,v-2,x+w-5,v-2,1.7,'#100d0b99');
     if(wood){
      for(const a of [x+8,x+w-9])for(const b of [y+8,v-7])lip(a,b,2.4);
      line(x+w*.10,y+span*.68,x+w*.45,y+span*.69,1,'#180f0b66');
      line(x+w*.56,y+span*.29,x+w*.92,y+span*.28,1.2,'#e7914540');
      if((n+Math.floor(x/200))%3===0){
       const a=x+w*.39,b=y+13;
       c.beginPath();c.ellipse(a,b,18,4,0,0,TAU);c.strokeStyle=ink;c.lineWidth=1.2;c.stroke();
       line(a-8,b,a+42,b+1,1.4,'#0d0907c1')
      }
     }else for(let j=0;j<3;j++){
      const a=x+5+j*4;
      line(a,v-3,a+7-j,v-11+j,1,ink+'72')
     }
     x+=w
    }
   }
   c.restore()
  }
  if(!wood&&!combat){
   // The foreground reads like masonry, not the repeated rectangle of
   // a screenshot. Damage clusters around corners and drainage slots.
   box(0,0,W,H,dark+'b3');
   for(let y=-8;y<H;){
    const h=28+rnd()*14;
    for(let x=0;x<W;){
     let w=44+rnd()*43;
     if(W-x-w<30)w=W-x;
     const t=y+rnd()*1.6,l=x+1,r=x+w-1,b=y+h-1;
     const scuff=2+6*rnd();
     c.beginPath();c.moveTo(l,t+scuff);c.lineTo(l+scuff,t);
     c.lineTo(r-7,t+.6);c.lineTo(r,t+5);c.lineTo(r-1,b-5);
     c.lineTo(r-4,b);c.lineTo(l+5,b-1);c.lineTo(l,b-4);c.closePath();
     c.fillStyle=palette[~~(rnd()*4)]+(day?'eb':'a2');c.fill();
     c.strokeStyle=ink;c.lineWidth=1.3;c.stroke();
     line(l+6,t+1.3,l+9+(w-15)*rnd(),t+1.4,.92,brass+'99');
     line(l+1,t+6,l+1,t+10+rnd()*(h*.46),.92,brass+'6e');
     line(l+7,b-2,r-5,b-2,2,'#0b0a087f');
     if(rnd()<.23){
      const a=l+21+rnd()*(w-37);
      line(a,t,a-8,t+8,1.55,ink);line(a-8,t+8,a-3,t+10,1.24,ink);
      line(a-3,t+10,a-14,t+18,1.19,ink);line(a-8,t+8,a-18,t+10,.78,ink)
     }
     if(y<mid-spread*.7||y>mid+spread*.7){
      for(let k=0;k<3;k++)line(r-7-k*4,b-4,r-4-k*4,b-9-k,1,'#100e0a70')
     }
     if(forge&&rnd()>.4){lip(l+6,t+6,1.8);lip(r-7,b-6,1.8)}
     if(port)line(l+3,b-3,l+12+rnd()*14,b-4,2,'#6e803680');
     x+=w
    }
    y+=h
   }
   const wear=c.createLinearGradient(0,mid-spread,0,mid+spread);
   for(const [u,a] of [[0,'00'],[.37,'6b'],[.67,'72'],[1,'00']])wear.addColorStop(u,palette[1]+a);
   box(0,mid-spread,W,spread*2,wear);
  }
  // Spine of a cast-iron storm drain. On the quay it becomes a bolted strap.
  if(!combat)for(const side of [-1,1]){
   const y=mid+side*spread;
   box(0,y-7,W,17,'#100d09e3');
   box(0,y-9,W,2,brass+'7a');box(0,y+7,W,1.2,brass+'89');
   for(let x=0;x<W;x+=64){
    box(x+1,y-5,62,10,wood?'#583821':'#69482c');
    line(x+2,y-4,x+23+rnd()*26,y-4,1,brass+'c5');
    for(const i of [5,57])lip(x+i,y,2.4);
    if(wood)continue;
    for(let j=0;j<8;j++){
     const a=x+11+j*5.6;
     line(a,y+4,a+3,y-3,3.6,dark);
     line(a+2,y+3,a+4,y-1,.74,brass)
    }
   }
   for(let x=94;x<W;x+=312){
    c.save();c.translate(x,y);c.rotate(side>0?0:PI);
    for(const d of [-1,1]){
     c.save();c.scale(d,1);
     c.beginPath();c.moveTo(2,-7);c.lineTo(19,-8);c.lineTo(37,-21);
     c.quadraticCurveTo(23,-2,8,3);c.closePath();c.fillStyle='#72502d';c.fill();
     c.strokeStyle=ink;c.lineWidth=2;c.stroke();
     line(8,-5,21,-6,.9,brass);line(21,-6,30,-14,.9,brass);c.restore()
    }
    c.beginPath();c.arc(0,0,12,0,TAU);c.fillStyle='#916238';c.fill();c.strokeStyle=ink;c.lineWidth=2.5;c.stroke();
    lip(0,0,8);
    for(let j=0;j<5;j++){c.rotate(TAU/5);line(0,1,0,8,1.8,'#87613f')}
    lip(0,0,2.8);c.restore()
   }
  }
  // Broken silhouettes in still water. Jagged scan bands are paper cuts,
  // never a moving video overlay. World X repeats after exactly W units.
  for(let j=0,x=75;j<(combat?5:9);j++,x+=W/(combat?5:9)){
   const tint=j%4===0&&port?'#c7db84':forge&&j%2?'#ff6831':market&&j%3===1?'#fa7e34':'#ffb443';
   const y=mid+spread*((j%2?-.59:.39)+rnd()*.46);
   const a=k*(36+36*rnd()),b=k*(40+49*rnd());
   const power=combat?.77:1;
   c.save();c.globalAlpha=power;
   wash(x,y,a*1.65,b*1.65,tint+(day?'6e':'7a'));
   for(let i=-8;i<=8;i++){
    const v=i/9,u=1-v*v,dx=sin(i*.74+j)*a*.12;
    const w=(.54+.09*sin(i*1.63))*u*a,Y=y+b*v;
    box(x+dx-w,Y,w*2,3.1,port?'#0e292687':'#150f0b67');
    box(x+dx-w*.66,Y,w*1.24,1.8,tint+'83');
    if(Math.abs(i)<5)box(x+dx-w*.2,Y,w*.46,1.5,'#ffe391ad');
   }
   wash(x,y-b*.12,a*.72,b*1.1,tint+'45');c.restore()
  }
  if(!combat){
   // The low sun throws loose cables and lantern cages into long
   // broken shadows, skewed with the camera by the atlas projector.
   for(let i=0;i<6;i++){
    const x=i*256+118;
    for(let j=0;j<2;j++){
     c.beginPath();c.moveTo(x-157,10+j*9);
     c.quadraticCurveTo(x-109,175+j*13,x+99,10+j*9);
     c.strokeStyle='#110a0673';c.lineWidth=j?1.1:2.1;c.stroke()
    }
    line(x+12,7,x-69,145,7,'#0e080549');
    for(let j=0;j<3;j++)line(x-57+j*5,124,x-74+j*6,155,3,'#0806045e');
    line(x-78,151,x-59,160,2.6,'#0d08076b');
    for(let j=0;j<4;j++){
     const a=x+16+j*36;
     wash(a,290+rnd()*24,55+rnd()*13,34+rnd()*16,'#0d080790')
    }
   }
   // Rubbed-in silhouette of the raised curb, fixed to the stone.
   for(let x=0;x<W;x+=93){
    wash(x,7,122,36+rnd()*24,'#0c0a07df');
    line(x,2,x+15,26+rnd()*23,7,'#0c0b0976')
   }
  }
  c.restore()
 }
 G.Q14Paving={floor,wet}
})();

// Quận 444 • woodcut elevations. Redistribute the original lot in projection,
// never touch collision, room layout, gameplay RNG, depth or clocks.
(()=>{
 'use strict';
 const G=globalThis,P=G.Q90Block;
 if(!P||G.Q14Front)return;
 const {PI,sin,cos,ceil,round,floor,max,min}=Math,T=PI*2;
 const K='#0d0b0a',coal='#211a16',bronze='#865134',rim='#c38846',gold='#e8af56',bone='#ffe7ae',rust='#af391f',wine='#59221d',sage='#70744a';
 const kinds={
  rap88A:['RẠP MA MỊ','stage'],rap88B:['VÉ ĐÊM','ticket'],
  lan88A:['LÒ LÂN','lion'],lan88B:['KHO TRỐNG','drum'],
  bong88A:['SÂN RỔ','hoop'],bong88B:['ĐỘI NHÀ','score'],
  da88A:['ĐÁ CÂY 444','ice'],da88B:['MÁY NÉN','freeze'],
  house:['','house'],'nha-pho':['','house'],chungcu:['NHÀ 444','home'],
  photo:['RỬA ẢNH','photo'],pawn:['CẦM ĐỒ','pawn'],radio:['RADIO 444','radio'],
  repair:['VÁ VỎ','repair'],'sua-xe':['SỬA XE','repair'],
  'bai-xe':['GIỮ XE','garage'],'chot-bao-ve':['VÉ','guard'],
  'com-tam':['CƠM TẤM','meal'],com:['CƠM SƯỜN','meal'],oc:['ỐC ĐÊM','snail'],'bep-than':['BẾP THAN','grill'],
  hall:['NHÀ LỒNG','hall'],stall:['SẠP ĐÊM','stall'],tower:['444','tower'],
  warehouse:['KHO 07','shed'],container:['444','box'],power:['TRẠM ĐIỆN','power'],pump:['TRẠM BƠM','pump'],cabinet:['CAO THẾ','fuse']
 };
 const tenants=[['TIỆM LỬA','grill'],['CÀ PHÊ','brew'],['TIỆM ẢNH','photo'],['CÁ KHÔ','stall'],['THUỐC','pills'],['MÌ GÕ','meal'],['HỚT TÓC','barber'],['','home']];
 const paintFor={stage:'#83261f',ticket:'#8f3224',ice:'#336373',freeze:'#375556',radio:'#59643a',power:'#73502c',pump:'#4d5840',stall:'#85311f',hall:'#a53f27',grill:'#913427',meal:'#8f3520',lion:'#ae301d',snail:'#546439',photo:'#305043',guard:'#8b591e',drum:'#73161a',barber:'#8d3424'};
 const has=k=>Object.prototype.hasOwnProperty.call(kinds,k);
 const stats={bakes:0,painted:0,failures:0};
 let models=new WeakMap();
 // Each lot is drawn once onto its own sheet. Ragged surfaces and shadows
 // follow the grain of the individual timber, not a global screen filter.
 function tools(c,seed){
  let n=(seed||414)>>>0;
  const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,j=(v=1)=>(r()-.5)*2*v;
  c.lineJoin='round';c.lineCap='round';
  function art(p,f,w=0,s=K){
   if(f){c.fillStyle=f;c.fill(p)}
   if(w>0){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
  }
  function poly(a,f,w=1.2,s=K){
   const p=new Path2D();p.moveTo(a[0],a[1]);
   for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);
   if(f)p.closePath();art(p,f,w,s);return p;
  }
  const line=(x,y,u,v,s=K,w=1.4)=>poly([x,y,u,v],null,w,s);
  const path=(d,f,w=1.5,s=K)=>art(new Path2D(d),f,w,s);
  function disc(x,y,w,h,col,k=1.65,s=K){
   const p=new Path2D();p.ellipse(x,y,w,h,0,0,T);art(p,col,k,s)
  }
  function local(x,y,a,fn,sx=1,sy=sx){c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(sx,sy);fn();c.restore()}
  function glow(x,y,w,h,col,alpha){P.glow(c,x,y,w,h,col,alpha)}
  function nib(x,y,u,v,s=K,w=1.5){
   const dx=u-x,dy=v-y,len=Math.hypot(dx,dy)||1,vx=dy*w/len,vy=-dx*w/len;
   poly([x,y,x+dx*.38-vx*.56,y+dy*.38-vy*.56,u,v,x+dx*.17+vx*.5,y+dy*.17+vy*.5],s,0);
  }
  function hatch(x,y,w,h,d=1,step=3,s=K){
   if(w<=0||h<=0)return;
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
   const gap=Math.max(step*1.45,4);
   for(let i=0,k=0;i<w;i+=gap,k++){
    if(k%6>3)continue;
    const a=x+i,t=h*(.91-.14*(k%6));
    nib(a,y,a+d*t*.56,y+t,s,1.12)
   }
   c.restore()
  }
  function board(x,y,w,h,col,slant=0){
   const p=poly([x,y,x+w,y+slant,x+w,y+h+slant,x,y+h],col,2.3);
   c.save();c.clip(p);
   const vein=(a,b,f,k,t)=>nib(x+a*w,y+h*f+a*slant,x+b*w,y+h*f+b*slant,k,t);
   vein(.02,.86,.14,'#ffdc918a',1.65);
   if(h>6){
    vein(.12,.48,.69,'#27140980',1.3);vein(.58,.94,.48,'#30180c60',.95);
    if(w>25)for(const u of [.06,.94])disc(x+u*w,y+h*.54+u*slant,1.25,1.25,'#ba8452',.85);
   }
   c.restore()
  }
  function cog(x,y,R,reel=false){
   local(x,y,0,()=>{
    if(!reel)for(let i=0;i<12;i++)local(0,0,T*i/12,()=>poly([-3,-19,-3,-24,3,-24,3,-19],bronze,1));
    disc(0,0,20,20,reel?rim:bronze,2.6);disc(0,0,17,17,reel?'#c69659':coal,1.3);
    for(let i=0;i<6;i++)local(0,0,T*i/6,()=>{
     if(reel)disc(0,-11,3.9,4.6,K,.8);
     else poly([-2,-2,-3,-16,1,-16,3,-3],rim,1);
     nib(0,-18,9,-16,bone,1.4)
    });
    disc(0,0,5,5,rim,1.1);disc(0,0,2,2,K,0)
   },R/20)
  }
  function lamp(x,y,h,col=gold){
   line(x,y-3,x+j(1),y+h,K,1.55);
   local(x,y+h,j(.13),()=>{
    glow(0,0,31,36,col,.36);
    poly([-6,-6,0,-10,6,-7,4,6,0,9,-4,6],col,2.4);
    poly([-2,-5,2,-6,1,6,-1,5],bone,0);
    line(-7,-6,7,-7,K,2.8);line(-5,6,5,5,K,2);
    nib(0,7,1,14,K,2.2);
    glow(0,-1,11,14,col,.29)
   });
  }
  function patina(w,h,density=1){
   c.save();c.globalCompositeOperation='source-atop';
   const pat=c.createLinearGradient(0,0,w*.24,h);
   pat.addColorStop(0,'#ffcf7a19');pat.addColorStop(.46,'#1b180a00');pat.addColorStop(1,'#100c0c38');
   c.fillStyle=pat;c.fillRect(0,0,w,h)
   c.restore()
  }
  return {r,j,art,poly,line,path,disc,local,glow,nib,hatch,board,cog,lamp,patina}
 }
 function build(b,h,k,scale=1.5){
  const {w,d}=b,A=IX*IZOOM,B=IY*IZOOM,C=IZ*IZOOM;
  const code=(round(b.x||0)*1009+round(b.y||0)*43+(b.seed|0)*17+533)>>>0;
  let [label,trade]=kinds[k];
  if(trade==='house')[label,trade]=tenants[code%tenants.length];
  if((trade==='lion'||trade==='hoop')&&typeof Q4_KINDS!=='undefined')label=Q4_KINDS[k]?.name||label;
  // The curbside oyster pan and the alley snail stall share a footprint.
  const quay=trade==='snail'&&b.y>440;
  if(quay)label='ỐC BẾN';
  const TINT=quay?'#8c3224':paintFor[trade]||['#68462e','#4c5737','#71452b','#484638'][code%4];
  const isMain=trade==='stage',cold=trade==='ice'||trade==='freeze',hot=trade==='grill',isMarket=trade==='stall'||trade==='hall';
  const machine=['pump','fuse','power','tower','freeze','ice','box','shed','garage'].includes(trade);
  const lampCol=cold?'#93dbca':hot?'#fb7028':gold;
  const pad=36,extra=trade==='radio'?126:trade==='home'||trade==='shed'||trade==='garage'?94:72;
  const top=ceil(w*B*ID+(h+extra)*C)+10,sw=ceil(w*A+d*B)+pad*2,sh=top+ceil(d*A*ID)+18;
  const sheet=P.canvas(sw*scale,sh*scale),c=sheet.getContext('2d');
  c.scale(scale,scale);
  const {r,j,art,poly,line,path,disc,local,glow,nib,hatch,board,cog,lamp,patina}=tools(c,code);
  const lean=j(4)+([1,2].includes(code%4)?4:-4),rise=j(4);
  const u=pad+d*B,v=top+d*A*ID;
  const fx=localX=>u+A*localX,fy=localX=>v-localX*B*ID;
  const glints=[],motion=[];
  // Shadowed return wall leans into the gable. Feet remain on the original curb.
  poly([pad,top,pad+lean-1,top-h*C,u+lean,v-h*C,u,v],coal,3.6);
  for(let i=0;i<6;i++){
   const y=top-h*C+i*h*C/6,x=pad+lean*(1-i/6);
   nib(x,y,x+d*B,y+d*A*ID,'#040302',2.8)
  }
  for(let i=0;i<4;i++){
   const x=pad+d*B*i/4,y=top+d*A*ID*i/4;
   nib(x,y,x+lean,y-h*C,i%2?K:bronze,2.1)
  }
  const peak=(machine?.11:.22)*d,edge=h*C;
  const backX=pad+lean,backY=top-edge,frontX=u+lean,frontY=v-edge;
  const ridgeX=backX+d*B*.39,ridgeY=backY+d*A*ID*.39-peak;
  poly([backX-6,backY+1,ridgeX,ridgeY-6,frontX+6,frontY+3,frontX,frontY+8],coal,3);
  const spread=w*A,sag=w*B*ID,len=frontY-ridgeY;
  // An uneven roof of folded iron. The dark lips flare at each end.
  const roofPt=t=>[ridgeX+t*spread+j(1.5),ridgeY-t*sag+sin(PI*t)*6+j(1)];
  const lip=t=>[frontX+t*spread+j(1),frontY-t*sag+sin(PI*t)*4+j(1.75)-4];
  const corr=[...Array(ceil(w/9)+1)].map((_,i,a)=>[roofPt(i/(a.length-1)),lip(i/(a.length-1))]);
  poly([ridgeX-8,ridgeY,ridgeX+spread+7,ridgeY-sag,frontX+spread+9,frontY-sag,frontX-9,frontY],K,4);
  for(let i=0;i+1<corr.length;i++){
   const [[x,y],[a,b]]=corr[i],[[m,n],[o,p]]=corr[i+1];
   const hue=cold?['#567477','#30434a','#3f5452']:isMain?['#6e3227','#391912','#844331']:isMarket?['#9d4325','#62321b','#aa653d','#73321a']:machine?['#475736','#39452f','#5c6945','#464c34']:['#5f523a','#39412e','#4d603f','#6a744d','#35422c'];
   poly([x,y,m,n,o,p,a,b],hue[floor(r()*hue.length)],1.2);
   nib(x+1,y,a+2,b,r()>.6?rim:'#bda66a',1.37);
   for(let h=0;h<5;h++){const t=r(),sx=x+(a-x)*t+j(3)+3,sy=y+t*len;nib(sx,sy,sx+1.9,sy+5+r()*9,K,1.1)}
  }
  board(ridgeX-7,ridgeY-4,spread+12,6,bronze,-sag);
  function chimney(x,y,a,R){
   local(x,y,a,()=>{
    poly([-6,2,-9,-28,-3,-37,6,-39,5,-31,1,-26,6,4],bronze,2.4);
    nib(-4,0,-7,-27,rim,2.3);
    board(-7,-41,16,5,coal,-1);board(-10,-21,15,4,'#614128',1);
    hatch(-5,-14,9,10,-1,2.2)
   },R)
  }
  // The footprint stays on the original oblique basis. Give each trade a
  // silhouette before drawing its sign. The tiny moving pieces have a real
  // pivot on this sheet and are rendered later, under the same occlusion.
  const machinery=machine&&trade!=='box'&&trade!=='shed'&&trade!=='garage';
  const kitchen=hot||quay||trade==='meal'||trade==='brew'||trade==='snail';
  const pos=(t,depth=.38)=>[ridgeX+t*spread+(frontX-ridgeX)*depth,ridgeY-t*sag+len*depth];
  function flue(x,y,a,R){
   chimney(x,y,a,R);
   motion.push({kind:'smoke',x:x+R*(40*sin(a)-2*cos(a)),y:y-R*(40*cos(a)+2*sin(a)),r:R})
  }
  function vane(x,y,s){
   local(x,y,0,()=>{
    line(0,2,-1,-46,K,4.1);line(1,1,0,-44,rim,1.2);
    board(-5,-5,12,6,bronze);disc(-1,-46,3,3,gold,1.5);
    line(-7,-33,7,-33,K,3.2);disc(-1,-33,2,2,rim,1);
    line(-10,-2,-1,-14,K,3.4);line(-1,-14,11,-2,K,3.4)
   },s);
   motion.push({kind:'pennant',x:x-s,y:y-43*s,r:s})
  }
  function blower(x,y,R){
   local(x,y,0,()=>{
    for(let s of [-1,1]){
     line(s*17,2,s*23,-22,K,6);line(s*17,1,s*23,-22,bronze,3)
    }
    board(-24,-5,48,8,'#344331',1);
    disc(0,-27,28,27,'#39351d',3);
    disc(0,-27,25,24,'#78412b',1.8);
    disc(0,-27,21,20,'#121813',1.7,rim);
    for(let i=0;i<8;i++)local(0,-27,T*i/8,()=>{
     disc(0,-23,1.75,1.75,rim,1);nib(2,-26,10,-24,bone,1.25)
    })
   },R/27);
   motion.push({kind:'vent',x,y:y-R,r:R*.748})
  }
  function cistern(x,y,s){
   local(x,y,0,()=>{
    for(let i of [-1,1]){
     line(i*22,2,i*17,-31,K,7);line(i*22,2,i*17,-31,rim,2);
     line(i*22,1,-i*16,-21,bronze,3)
    }
    disc(0,-22,32,10,coal,2.7);
    poly([-32,-24,-31,-53,-18,-70,6,-73,20,-69,31,-55,32,-24,18,-17,0,-14,-22,-17],'#293f2d',3);
    poly([-31,-54,-18,-69,-5,-71,-17,-58,-17,-20,-29,-24],'#667249',1);
    poly([3,-71,16,-62,18,-18,31,-25,30,-54,17,-69],K,0);
    for(let j of [-53,-29]){
     const d='M-33 '+j+'q31 18 66 0';
     path(d,null,8,K);path(d,null,4,bronze);
     for(let u=-2;u<=2;u++)disc(u*13,j+9-u*u*1.6,1.5,1.6,gold,.8)
    }
    board(-7,-79,15,7,bronze);
    path('M-26 -25v-28q0-9 11-14',null,1.1,bone);
    path('M7 -39h21q11 0 11 12v32',null,8,K);path('M7 -39h21q11 0 11 12v32',null,4,rust);
    for(let u of [-12,-2])line(u,-51,u,-15,K,3.3);
    for(let j=0;j<6;j++)line(-12,-48+j*6,-2,-48+j*6,rim,1.5)
   },s)
  }
  if(trade==='radio'){
   local(ridgeX+spread*.52,ridgeY-sag*.52+12,.13,()=>{
    poly([-19,4,1,-111,17,4],coal,2);
    for(let i=0;i<6;i++){
     const y=-i*16,z=15-i*2;nib(-z,y,z-2,y-15,rim,4);nib(z,y,-z+2,y-15,bronze,4)
    }
    line(-28,-77,23,-81,K,5);line(-18,-84,16,-88,K,4);
    disc(1,-111,4,5,rust,1);glow(1,-111,19,19,rust,.33)
   });
   vane(...pos(.21),.89)
  }else if(machinery||trade==='repair'){
   const R=min(29,w*.206);
   const [x,y]=pos(.26);
   if(w>119){
    const [m,n]=pos(.73);
    const d='M'+x+' '+(y-19)+'L'+(m-12)+' '+(n-24)+'q16 0 16 12v16';
    path(d,null,16,K);path(d,null,11,'#8c391e');c.save();c.translate(0,-2);path(d,null,2,rim);c.restore();
    flue(...pos(.84),.09,.9)
   }
   blower(x,y,R)
  }else if(trade==='home'||trade==='shed'||trade==='garage'){
   cistern(...pos(.23),min(.9,w/189));
   blower(...pos(.73),min(24,w/8));
  }else if(kitchen){
   flue(...pos(.74),.05,1.04);
   flue(...pos(.60),-.12,.77);
   vane(...pos(.15),.65)
  }else if(isMarket||trade==='box'){
   vane(...pos(.19),1);
   if(isMarket)flue(...pos(.86),.08,.68)
  }else if(!isMain){
   blower(...pos(.72),min(21,w/5))
  }
  c.save();c.transform(A,-B*ID,-lean/h,C,u+lean,v-edge);
  poly([-1,0,w,0,w-1,h,w*.3,h+1,0,h],coal,3.2);
  const doorway=h>135&&h<184?h-4:min(h-4,135),sill=h-doorway,head=sill+min(39,doorway*.32);
  // Doors are always on the same world plane. Balcony geometry narrows
  // toward the floors, while upper casements lean the opposite way.
  // Offset lean-to rooms leave a solid return wall for the old hot-water
  // stack. A broad olive ledge catches the light instead of a repeated grid.
  function upper(y,ht,floorNo){
   const left=11,right=w-11,bottom=y+ht-5,span=right-left;
   const dark='#252f24',green='#485437',crown='#707951';
   poly([left,y,right,y+2,right-1,bottom,left,bottom+2],floorNo%2?dark:'#35402d',2);
   const wide=w>138;
   const count=wide&&floorNo%2===0?3:2;
   const step=(span-(wide?35:4))/count;
   for(let i=0;i<count;i++){
    const a=left+(wide?29:0)+i*step+5,W=step-9;
    const ht1=min(ht-18,47),u=a+W*.5,t=y+7,b=t+ht1;
    if(W<8||ht1<9)continue;
    if(wide&&i===0&&floorNo%2===1){
     poly([a,t+3,a+W-2,t,a+W,b+5,a+2,b+2],green,2.6);
     const X=u-2,Y=t+ht1*.54,R=min(16,ht1*.4);
     disc(X,Y,R+2,R+1,bronze);disc(X,Y,R,R*.92,dark);
     for(let j=-2;j<3;j++)line(X-R*.79,Y+j*4,X+R*.79,Y+j*4,j<0?rim:K,2.75);
     path('M'+(X+R+2)+' '+Y+'h7q6 0 6 7v16',null,5,K);
     path('M'+(X+R+2)+' '+Y+'h7q6 0 6 7v16',null,2,bronze);
     continue
    }
    const lit=(floorNo+i+(code%3))%3!==1;
    const tall=i===0&&wide,lo=tall?bottom:b;
    poly([a,t,a+W,t+1,a+W-1,lo,a,lo],K,2);
    poly([a+4,t+5,a+W-4,t+4,a+W-5,lo-5,a+4,lo-3],lit?'#bc8138':'#1b291f',1);
    if(lit){
     poly([a+4,t+5,u+3,t+5,u-6,lo-4,a+5,lo-4],'#e4a855',0);
     if((code+i+floorNo)%4===2){
      const z=lo-t;disc(u+4,t+z*.47,4.5,5,K,0);
      poly([u-4,lo-4,u-2,t+z*.63,u+4,t+z*.54,u+10,t+z*.61,u+15,lo-4],K,0)
     }
    }
    line(a+3,t+ht1*.42,a+W-3,t+ht1*.42,K,2.3);
    line(u+2,t+1,u,lo-1,K,2.5);
    if(W>34){
     const L=7+(i%2)*5;
     poly([a+3,t+1,a+L,t+3,a+L+3,lo-3,a+2,lo-1],green,2);
     for(let k=t+6;k<lo-1;k+=6)nib(a+4,k,a+L+1,k-2,rim,1.7);
     line(a+L+2,t+7,a+L+4,lo-4,K,2.3)
    }
    hatch(a+4,t+3,W-8,9,1,3);nib(a,t,a+W,t+2,crown,2);
    if(!tall){
     poly([a-1,lo,a+W,lo,a+W+3,lo+5,a+1,lo+5],green,2);
     nib(a,lo,a+W,lo,rim,2.2)
    }
   }
   // Balcony depth is foreshortened in the same direction as the roof.
   const u=wide?left+26:left-2,L=right-u,down=wide?14:8;
   poly([u,bottom-4,right,bottom-4,right+4,bottom+down,u+5,bottom+down],green,2.2);
   for(let x=u+3;x<right;x+=10)nib(x,bottom-4,x+9,bottom+down,crown,2.4);
   poly([u+5,bottom+down,right+4,bottom+down,right+4,bottom+down+7,u+6,bottom+down+7],dark,2.4);
   nib(u+6,bottom+down,right+4,bottom+down,rim,2.8);
   for(let k=0;k<3;k++){
    const a=u+11+k*(L-18)/2;line(a,bottom+down+7,a-4,bottom+down+14,K,3)
   }
   if(wide&&floorNo%2===0){
    const x=u+L*.6,yy=bottom-9;
    line(x-23,yy-8,x-22,yy+12,K,2.4);
    line(x+37,yy-9,x+38,yy+12,K,2.4);
    path('M'+(x-22)+' '+(yy-5)+'q28 8 59 -1',null,1.7,K);
    for(let i=0;i<3;i++){
     const a=x-18+i*19,t=yy-(i-1)**2*2;
     poly([a,t,a+14,t-1,a+16,t+14+i*2,a+1,t+13+i*3],[sage,'#9e3d2a','#bfac73'][i],1.2);
     nib(a+4,t+1,a+6,t+10,K,1.4)
    }
   }
   for(let x=u+6;x<right+4;x+=22)line(x,bottom+down-18,x+1,bottom+down+1,K,2);
   line(u+4,bottom+down-16,right+4,bottom+down-16,K,3);
   nib(u+4,bottom+down-18,right+3,bottom+down-18,bronze,1.3);
   if(wide){
    poly([left,y,left+25,y+4,left+25,bottom+9,left,bottom+14],dark,1);
    line(left+7,y,left+7,bottom+12,K,10);line(left+7,y,left+7,bottom+11,'#76321e',6);
    line(left+5,y,left+5,bottom+9,rim,1.3);
    for(let z of [y+8,bottom-6])board(left,z,15,5,bronze)
   }
  }
  if(sill>20){const n=max(1,round(sill/86));for(let i=0;i<n;i++)upper(i*sill/n,(sill-8)/n,i)}
  board(-6,-4,w+12,8,TINT,1);
  for(let e of [0,w-10]){
   const side=e===0?1:-1;
   poly([e-2,1,e+13,1,e+7+side*3,h*.5,e+12,h,e,h,e+2,h*.64],TINT,2.1);
   nib(e+4,h,e+2,1,rim,2.5);
   for(let i=5;i<h;i+=27)board(e-1,i,13,4,bronze,1.1)
  }
  function marquee(x,y,W,H,txt,main){
   if(!txt)return;
   local(x,y,j(.025),()=>{
    const b=W*.5,a=H*.5;
    poly([-b-4,-a-2,-b*.2,-a+1,b+5,-a-6,b,3,b+2,a+2,2,a+1,-b-4,a+4,-b+2,1],main?rim:bronze,3.7);
    poly([-b,-a,-1,-a+2,b+1,-a-3,b-3,0,b-1,a,-1,a-2,-b,a+1,-b+4,1],main?'#451911':'#1b1512',2.2);
    for(let s of [-1,1]){
     nib(-b+1,s*a-1,b-4,s*a-2,rim,1.6);
     disc(s*(b-7),0,2.5,2.3,gold,.9);
    }
    c.textAlign='center';c.textBaseline='middle';
    c.font=G.V10Ink.titleFont(main?22:min(H*.73,18));
    c.fillStyle=main?'#fac566':'#deb574';c.shadowColor='transparent';c.fillText(txt,0,1,W-22)
   })
  }
  function stage(){
   const mid=w/2;
   c.save(); c.translate(mid,0);
   // A fan of film with perforations punched in the ribs.
   for(let i=-5;i<=5;i++)local(0,40,i*.197,()=>{
    const tip=62-3*Math.abs(i)+j(5);
    poly([-4,-2,-7,-tip,1,-tip-7,7,-tip,-1,0],i%2?bronze:rim,2.8);
    nib(1,-tip,1,-17,bone,3);
    for(let dy=15;dy<tip-5;dy+=6)nib(-6,-dy,-2,-dy+1,K,3.9)
   });
   for(let s of [-1,1]){
    const X=s*mid*.72;
    cog(X,-2,24,true);
    path('M'+(X-16)+' -17 Q'+(X+s*22)+' -37 '+(X+s*26)+' 6 T'+(X+s*39)+' 31',null,3);
    local(0,0,0,()=>{
     // velvet drape with brass rope and a narrow tassel
     path('M8 38 Q34 80 79 109 L52 151 L109 151 L113 31 Z',wine,3);
     path('M32 48 Q49 85 93 106 L63 149 L91 148 L109 100 L104 47Z',rust,1.8);
     for(let j=0;j<6;j++){
      const a=12+j*16;
      path('M'+a+' 51 Q'+(a+4)+' '+(77-j*2)+' '+(83+j*4)+' 103',null,2.9);
      nib(a+4,64,88+j*3,104,'#e57f44',1.8)
     }
     hatch(43,58,60,15,-1,2.2);
     for(let k=0;k<6;k++)nib(87+k*4,107,61+k*8,154,K,3.8);
     path('M72 100 Q89 108 110 99',null,7);
     path('M72 100 Q89 107 110 99',null,3,rim);
     line(78,102,76,122,gold,2);poly([76,116,71,125,80,126],gold,1.3);
     // Proscenium's two carved masks.
     local(93,80,-.14,()=>{
      poly([-11,-12,0,-7,12,-13,10,7,3,17,-6,11,-11,4],bone,2);
      poly([-10,-4,-1,0,-6,4],K,1);poly([9,-4,3,0,6,4],K,1);
      path(s<0?'M-4 9Q1 2 5 8':'M-6 4Q1 9 6 3Q4 14 -6 4',K,1)
     });
    },s,1)
   }
   path('M-41 151 L-45 102 Q-47 72 0 62 Q42 70 43 99 L41 151 Z',K,4);
   for(let s of [-1,1])local(0,0,0,()=>{
    path('M3 151 L2 76 Q32 76 35 103 L36 148Z','#772019',2.7);
    path('M7 145 L6 82 Q31 85 30 106 L31 143 Z','#321514',1.7,bronze);
    hatch(7,95,19,20,1,2,'#a3462f');
    line(1,79,1,152,gold,1);disc(11,119,6,6,bronze,2);disc(10,118,2,2,bone,0);
    for(let i=0;i<6;i++){const x=1+i*6,y=67+i*i*.32;poly([x,y,x+7,y+2,x+2,y+r()*9+7],bone,1.2)}
   },s,1);
   // Bulbs run around a deliberately crooked, serrated canopy.
   path('M-119 20 L-57 27 L4 29 L116 13 L122 39 L67 55 L0 62 L-77 54 L-122 49 Z','#7c2916',4);
   path('M-118 43 L-53 52 L0 57 L70 49 L120 34',null,2,rim);
   for(let i=-10;i<=10;i++){
    const x=i*10.9,y=52-Math.abs(i)*1.24-i*.34;
    disc(x,y,3,3,i%3?gold:'#fff1bf',1.3);
    glow(x,y,14,13,'#ffaf36',i%3?.34:.48);
    if(!(i%2))glints.push([mid+x,y])
   }
   marquee(0,28,181,29,label,true);
   c.restore();
  }
  function trophy(x,y,size,key){
   local(x,y,j(.15),()=>{
    if(key==='photo'){
     poly([-24,-13,-8,-12,-6,-19,3,-19,8,-13,24,-13,23,15,-23,14],bronze,2.9);
     disc(2,1,14,14,coal,2);disc(2,1,9,9,'#568165',1);
     disc(-2,-3,3,3,bone,0);line(-20,-6,-13,-6,gold,3);
    }else if(key==='pawn'||key==='guard'){
     path('M-23 -14L24 -17L18 -8Q10 -7 17 -3L15 12L-22 15L-18 3Q-10 0 -21 -2Z',gold,3);
     path('M-8 4Q-6 -11 6 -8Q14 -4 2 2V7H-3V0L1 -2Q6 -6 1 -5L-2 -2Z',K,1);
     disc(-1,10,2,2,K,0);
    }else if(key==='meal'||key==='brew'){
     path('M-25 -3 Q-12 27 14 13 L24 -5 Z',rust,2.7);
     path('M-23 -4 Q-16 -15 -9 -12 Q2 -25 18 -7L25 -4Q13 2 -23 -4Z',bone,2);
     for(let s=0;s<2;s++)line(-1+s*7,-7,19+s*7,-25,K,2.8);
     path('M-15 4 Q-3 10 10 6',null,2,rim)
    }else if(key==='grill'){
     path('M-2 18Q-29 12 -11 -9L-6 -3Q-7 -14 5 -22L6 -7L17 -16Q24 13 -2 18Z',rust,2.8);
     path('M-3 14Q-17 6 0 -6L5 1L10 -3Q12 11 -3 14Z',gold,1);
    }else if(key==='stall'||key==='hall'){
     path('M-28 0Q-10 -20 15 -4L25 -12L25 11L14 4Q-11 20 -28 0Z','#b7a465',2.4);
     disc(-15,-2,3,3,K,0);path('M-8 -9Q-3 0 -9 8M-3 1L17 -1M1 -5L5 0L1 6M7 -5L11 0L7 6',null,2);
    }else if(key==='pills'){
     path('M-7 -20L8 -20L7 -8L14 -5L15 16L-14 17L-15 -5L-7 -9Z',sage,2.6);
     board(-7,-22,16,5,bronze);line(-9,4,9,3,bone,4);line(0,-4,1,11,bone,4)
    }else if(key==='barber'){
     for(let s of [-1,1]){disc(s*10,10,6,6,bronze,2);line(s*7,7,-s*15,-19,coal,5);nib(s*7,7,-s*15,-19,bone,3.5)}
    }else if(key==='snail'){
     path('M-24 15L-15 10Q-21 -12 2 -16Q16 -16 17 8L25 12L23 17Z',rim,2.6);
     path('M15 3Q8 15 -5 9Q-17 5 -7 -6Q0 -13 6 -6Q11 3 2 3Q-4 3 -2 -3',null,3)
    }else if(key==='lion'){
     path('M-21 -4L-29 -17 -14 -12 -7 -20 0 -13 8 -19 17 -12 28 -18 18 -3 23 6 11 16 -12 20 -20 7Z',rust,3);
     for(let s of [-1,1]){disc(11*s,-2,8,9,bone,2);disc(9*s,-3,4,5,K,1)}
     path('M-13 6Q0 12 14 5Q4 20 -13 6Z',bone,1.6)
    }else if(key==='hoop'||key==='score'||key==='drum'){
     disc(0,0,19,19,'#ce5d26',3);
     path('M0 -19L1 18M-18 0L19 -1M-12 -15Q-2 0 -14 13 M15 -12Q2 0 14 12',null,1.7)
    }else if(key==='ice'||key==='freeze'){
     for(let i=0;i<3;i++)local(0,0,PI*i/3,()=>{line(0,-23,0,23,K,6);line(0,-22,0,22,'#99d2cb',3)})
    }else if(key==='radio'){
     poly([-22,-10,-7,-7,21,-22,18,16,-9,5,-21,7],sage,3);
     disc(20,-3,6,19,rim,3);disc(21,-3,4,15,K,1.5)
    }else if(key==='power'||key==='fuse'){
     path('M17 -24L0 -4L12 -5L-11 21L-4 3L-16 5L-4 -19Z',gold,3)
    }else cog(0,0,19,key==='ticket');
   },size/20)
  }
  function counterScene(y,bottom){
   const H=bottom-y,X=w*.5,W=w-25;
   const hang=(x,f)=>{const z=y+H*f;line(x,y-5,x+1,z,K,1.5);return z};
   const brazier=trade==='grill',fish=isMarket,porcelain=trade==='meal'||trade==='brew';
   const col=brazier?rust:quay?'#355654':trade==='snail'?'#6c8148':fish?'#69683d':trade==='photo'?wine:'#976233';
   poly([13,y-4,w-12,y-3,w-14,bottom,13,bottom],col,1);
   for(let a=14;a<w-18;a+=9+r()*10){
    nib(a,y,a+3,bottom,'#17120888',5+r()*8);
    nib(a+2,y+2,a+1,bottom-j(2),'#daa15765',.9+r()*2)
   }
   hatch(14,y,W-2,H*.66,-1,3.1,'#100d0a8b');
   for(let a=0;a<3;a++)nib(13,bottom-a*6,w-13,bottom-a*6-3,'#0d0a09ca',3.2);
   glow(X,bottom-8,W*.71,H*.95,brazier?'#ff632b':'#edaf53',.37);
   const rack=(x,y,w)=>{board(x,y,w,5,bronze,j(2));for(let t=x+2;t<x+w-3;t+=11)disc(t,y+3,1,1,K,0)};
   if(fish){
    const count=max(3,floor(W/22)),w1=W/count;
    for(let i=0;i<count;i++){
     const x=12+(i+.5)*w1,z=hang(x,.42+j(.12)),h=min(19,H*.34);
     local(x,z,j(.28),()=>{
      path('M-7 -19L0 -13L7 -18L3 -9Q14 9 0 19Q-15 7 -4 -8Z',i%3?'#aaa171':'#7c8860',2);
      disc(-1,9,2.4,2.5,K,.8);line(-5,6,6,4);
      for(let k=0;k<3;k++){line(-5,-k*4+2,1,-k*4+4);line(1,-k*4+4,5,-k*4+1)}
     },h/20)
    }
    for(let x=18;x<w-17;x+=7)disc(x,bottom-r()*6,4+r()*3,4,r()>.52?rust:sage,1.4);
   }else if(porcelain){
    const l=W*.29;
    local(18,y+8,-.08,()=>{
     board(0,0,l,H*.64,coal);
     for(let i=5;i<H*.59;i+=6){nib(3,i,l-10,i-1,gold,1.8);nib(l-8,i,l-2,i-1,bone,1.8)}
    });
    for(let i=0;i<2;i++){
     const x=X+W*(i*.31),z=bottom-4;
     local(x,z,.02,()=>{
      path('M-12 -8L12 -9Q9 1 -2 4Q-10 4 -12 -8Z',bone,1.7);
      disc(0,-8,12,3,rust,1.4);line(-3,-8,10,-23,K,2.1);line(2,-9,15,-20,K,1.8);
      path('M-6 -11Q-12 -17 -5 -21Q-2 -23 -5 -28',null,1.4,'#f5e0b684');
     },trade==='brew'?.72:1)
    }
    const x=X+W*.2;disc(x,hang(x,.32),9,8,coal,2);
    disc(x-1,y+H*.31,5,4,bronze,1.2);
    rack(15,bottom-4,17)
   }else if(quay){
    local(X,bottom-5,-.04,()=>{
     path('M-39 -16L38 -16Q32 9 -8 5L-32 2Z',wine,2.7);
     path('M-36 -13Q-20 -1 34 -11',null,1.7,rim);
     disc(-1,-15,38,8,coal,2.4);
     for(let i=0;i<3;i++)local(i*20-22,-18-i%2*7,j(.31),()=>{
      path('M0 6L-12 -3Q-12 -9 -9 -8Q-7 -15 -4 -12Q0 -18 5 -11Q11 -14 13 -3L6 6Z',i===1?gold:bone,2.4);
      for(let a=-1;a<=1;a++)nib(2,3,7*a,-9,bronze,1.5);
     });
     line(27,-16,40,-41,K,4);line(27,-17,39,-40,rim,2);
     for(let i=0;i<3;i++)disc(-17+i*14,2,1.6,1.6,gold,1);
    },min(1,W/93,H/49));
   }else if(trade==='snail'||brazier){
    local(X,bottom-4,0,()=>{
     path('M-37 -17Q-21 11 22 2L36 -15Z',coal,3);
     path('M-31 -13Q-7 6 25 -9',null,2,bronze);
     disc(-1,-15,35,7,brazier?rust:sage,2.4);
     if(brazier){
      for(let i=0;i<5;i++){
       const x=-21+i*10;
       local(x,-16,.25,()=>{
        path('M-6 2Q-11 -5 -7 -16L-1 -11L6 -27Q3 -15 8 -11Q10 -2 4 1Z',i%2?'#e59226':rust,1.5);
        nib(0,-1,4,-18,bone,4)
       },.6+r()*.5)
      }
      glow(0,-15,42,26,'#ff6322',.5);
     }else for(let i=0;i<3;i++)trophy(16*i-18,-23-i%2*7,10,'snail');
     line(-30,-14,-43,-23,K,5);line(33,-14,43,-18,K,5)
    },min(1,W/99,H/44));
    for(let a=0;a<3;a++){
     const x=X-20+a*18,z=y+7+j(4);
     path('M'+x+' '+(z+13)+'q-7 -10 0 -13t-2 -11',null,1.2,'#fff5b286')
    }
   }else if(trade==='repair'||trade==='radio'){
    const R=min(27,H*.37);
    for(let x of [X-W*.24,X+W*.26]){
     if(trade==='radio')trophy(x,bottom-H*.48,R*.73,'radio');
     else{
      const z=hang(x,.47);
      disc(x,z,R,R,K,2);cog(x,z,R*.61);
      for(let j=0;j<11;j++)local(x,z,j*T/11,()=>nib(-2,-R+2,3,-R+5,rim,1.8))
     }
    }
    const hh=min(H*.65,37);board(X-11,bottom-hh,22,hh,coal);
    for(let s of [-1,1])disc(X,bottom-hh*.51+s*hh*.22,5,5,s<0?sage:rust,2);
   }else if(trade==='lion'||trade==='drum'||trade==='hoop'||trade==='score'){
    const l=trade==='lion'||trade==='drum';
    for(let s of [-1,1]){
     const x=X+s*W*.3;
     local(x,bottom-5,j(.16),()=>{
      poly([-17,-18,17,-19,14,4,-14,4],wine,2.5);
      disc(0,-18,17,6,rim,2);hatch(-12,-12,22,11,1,4);
      for(let j=0;j<5;j++)disc(-11+j*5.5,-9,1.3,1.3,rim,0)
     },min(1,H/27))
    }
    trophy(X,bottom-H*.55,min(34,H*.52),l?'lion':'hoop')
   }else if(trade==='photo'||trade==='ticket'||trade==='guard'){
    const count=trade==='photo'?3:2;
    for(let i=0;i<count;i++){
     const x=15+(i+.45)*W/count,z=hang(x,.39+j(.04));
     local(x,z,j(.28),()=>{
      poly([-8,-8,8,-8,9,12,-8,12],bone,1.5);
      if(count===3){
       poly([-6,-6,6,-6,6,7,-6,7],sage,.7);disc(-2,-2,2,2,K,1);poly([-5,6,-1,0,5,6],K,0)
      }else{
       for(let j=0;j<4;j++)nib(-6,3*j-4,5,3*j-4,K,1.6)
      }
      line(-1,-11,0,-5,K,3)
     },min(1,W/56,H/25))
    }
    if(count===2)for(let a=17;a<w-14;a+=8)line(a,y,a+1,bottom,K,1.65)
   }else{
    for(let a=17;a<w-16;a+=10+r()*7){
     const z=bottom-10-r()*H*.47;
     poly([a-4,bottom,a-4,z+5,a,z,a+4,z,a+6,bottom],r()>.5?wine:'#2c2c16',1.7);
     line(a,z,a+3,z+1,K,3.5);nib(a,z+5,a+1,bottom,rim,1.7);
    }
   }
  }
  function bay(){
   const y=head+3,H=h-y,right=w-12;
   const across=machine?max(2,floor(w/60)):1;
   poly([9,y-4,right,y-8,right+2,h-2,11,h],K,2.6);
   if(machine){
    for(let i=0;i<across;i++){
     const step=(w-24)/across,x=12+i*step,z=x+step-1;
     const cabinet=['power','fuse','pump','tower'].includes(trade),port=trade==='garage'||trade==='shed';
     if(port&&i===0)continue;
     poly([x,y-4,z,y-5,z-2,h-3,x+1,h],cold?'#2f4644':TINT,2.4);
     for(let k=x+6;k<z-4;k+=8){line(k,y,k+j(3),h-3,K,1.2);nib(k-2,y+3,k-2,h-4,'#e1b9759e',1.8)}
     for(let p of [y+5,h-11])board(x-1,p,step,4,bronze);
     if(cabinet||cold)cog(x+step*.5,y+H*.48,min(15,H*.36,step*.38));
     else{line(x+step*.5,y+6,x+step*.5+1,h-10,K,4.2);nib(x+step*.5,y+8,x+step*.5+1,h-12,gold,2)}
    }
    if(cold)for(let x=7;x<w-12;x+=7+r()*9){
     const l=7+r()*19;poly([x,y-2,x+9,y-1,x+3,y+l],'#80b1ad',1.4);nib(x+3,y,x+2,y+l-2,bone,1.8)
    }
    if(trade==='pump'){
     for(let s of [0,1]){const z=h-11-s*17;board(-4,z,w+10,9,wine,-2);for(let x=12;x<w-10;x+=27)board(x,z-4,7,13,bronze)}
    }
   }else if(trade==='home'){
    const H=h-y,X=w*.5,rad=min(42,w*.27,H*.45);
    poly([11,y,w-10,y-3,w-11,h,10,h],'#34412d',3);
    for(let side of [-1,1])local(X,h,0,()=>{
     const slope=H-rad;
     path('M-1 0V-'+H+' Q'+rad+' -'+H+' '+rad+' -'+slope+'V0Z','#1c1813',2.6);
     path('M0 -'+(H-4)+' Q'+(rad-4)+' -'+(H-4)+' '+(rad-4)+' -'+slope+'V0',null,4.3,'#77502c');
     const L=rad-12;
     if(L>1){
      poly([0,-slope-13,L,-slope-12,L+2,-3,1,-3],'#4b291c',1.7);
      for(let k=1;k<L;k+=7)nib(k,-slope-12,k+2,-4,'#89603a',2.7);
      line(2,-5,L,-slope-9,K,4);nib(2,-6,L,-slope-10,bronze,2.7);
      disc(6,-slope*.55,2.6,2.6,rim,1.3);
     }
     if(w>132){
      const x=rad+10,W=w/2-rad-24;
      board(x,-H+19,W,37,'#2a3022',1);
      for(let j=0;j<5;j++)line(x+2,-H+23+j*7,x+W-1,-H+21+j*7,j===1?rim:K,2.6);
      board(x-3,-H+59,W+4,6,bronze,-2);
      hatch(x,-H+65,W,25,-1,4);
     }
    },side,1);
    // The canopy's underside and cut metal ribs aim into the same arch.
    poly([0,y-14,w-5,y-15,w+10,y+7,4,y+10],'#374834',3);
    for(let x=8;x<w;x+=13)nib(x,y-13,x+7,y+9,'#879251',3);
    board(4,y+7,w+5,6,bronze,-2);
    disc(X,y+9,4,4,gold,1.5)
   }else{
    const cash=trade==='ticket'||trade==='guard',top=y+3;
    const counter=h-min(31,H*.3);
    counterScene(top,counter);
    board(8,counter,w-16,7,bronze,-2);
    for(let x=12;x<right-4;x+=12)board(x,counter+8,10,h-counter-9,TINT,2);
    if(!cash&&['meal','brew','stall','grill','snail','hall','pills'].includes(trade)){
     const count=max(5,round(w/16)),step=(w+6)/count;
     for(let i=0;i<count;i++){
      const x=-5+i*step,y1=y-7+4*sin(PI*i/count),l=10+j(3);
      poly([x,y-12,x+step,y-10,x+step+2,y1+l-4,x+step*.46,y1+l+3,x-1,y1+l-3],i%2?TINT:'#ccaf73',2);
      hatch(x+4,y-7,step-6,l*.56,-1,3,'#291609cc')
     }
    }
    hatch(12,top,w-20,9,-1,3,'#0b0907af')
   }
   const icon=min(19,w*.176),ox=w*.45;
   if(trade!=='home'&&sill>20)trophy(ox,sill-15,icon,trade);
   else if(trade!=='home'){
    line(ox,-6,ox+4,13,K,6);trophy(ox,-1,icon,trade)
   }
   const signH=min(26,doorway*.32),signW=min(w-6,max(77,label.length*11+33));
   marquee(w*.5,head-signH*.49-6,signW,signH,label,false);
   const hang=machine?13:15+r()*8;
   for(let x of (w<90?[w-10]:[12,w-11])){
    lamp(x,head-2,hang,lampCol);glints.push([x,head-2+hang])
   }
   hatch(8,h-7,w-20,7,-1,2.5,'#030201ac');
  }
  if(isMain)stage();else bay();
  board(-4,h-4,w+8,6,bronze,-1);hatch(2,h-2,w-4,4,-1,2.5);
  c.restore();
  // Roving scuffs and shadows remain within the ink silhouette.
  patina(sw,sh,3.7);
  return {sheet,sw,sh,top,pad,motion,phase:(code%123)*.1,light:glints.map(([x,y])=>[fx(x)+lean-lean*y/h,fy(x)-edge+y*C]),lampCol,angle:ID}
 }
 // One compact brass rotor for the whole district. The spindle and bearings
 // remain still while the skewed blades turn behind the guard wire.
 let rotor;
 function blades(){
  if(rotor)return rotor;
  const n=P.canvas(96,96),g=n.getContext('2d');
  g.translate(48,48);g.lineJoin='round';
  const {path,nib,disc}=tools(g,444);
  for(let i=0;i<5;i++){
   g.rotate(T/5);
   path('M-5 -5 Q-22 -21 -10 -42 L6 -45 L15 -42 Q23 -26 6 -6Z','#8e9959',3);
   path('M-5 -12 Q-10 -20 1 -39 L12 -40 Q16 -27 3 -13Z','#434d33',1.4);
   nib(-9,-41,8,-43,bone,5);nib(-11,-40,-11,-21,rim,4.7);
   path('M-7 -38L-10 -30M-3 -38L-7 -29',null,1.5)
  }
  disc(0,0,12,12,bronze,3);disc(0,0,5,5,gold,2);
  rotor=n;return n
 }
 function move(c,model,tx,ty,seconds){
  const beat=seconds+model.phase;
  for(const m of model.motion){
   const x=tx+m.x,y=ty+m.y,r=m.r;
   if(x< -83||x>VW+48||y< -55||y>VH+93)continue;
   c.save();c.translate(x,y);
   if(m.kind==='vent'){
    c.scale(1,.948);c.rotate(beat*2.14+sin(beat*2.8)*.11);
    c.drawImage(blades(),-r,-r,r*2,r*2)
   }else if(m.kind==='pennant'){
    c.scale(r,r);
    const a=sin(beat*3.7),b=sin(beat*3.7-1.5),d=sin(beat*3.7-3.6);
    const nodes=[[0,0],[12,2+1.7*a],[24,4+3*b],[35,5+5*d],[47,6+8*d]];
    c.strokeStyle=K;c.lineWidth=1;
    for(let j=0;j<4;j++){
     const [x,y]=nodes[j],[u,v]=nodes[j+1];
     c.fillStyle=j===1?'#963017':j===3?'#a34026':'#c55727';
     c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineTo(u,v+13-j*2);c.lineTo(x,y+15-j*2);c.closePath();c.fill();c.stroke()
    }
    c.fillStyle=bone;c.fillRect(4,4+a,3,7);c.fillRect(9,5+a,2,5)
   }else{
    const alpha=c.globalAlpha;
    for(let j=0;j<5;j++){
     const a=(beat*.59+j*.2)%1,rise=a*r*47;
     const u=rise*.39+sin(beat*2.31+j)*rise*.14,rad=(3+9*a)*r;
     c.fillStyle=j%2?'#bea579':'#817960';
     c.globalAlpha=alpha*(1-a)*min(a*7,1)*.37;
     c.beginPath();c.ellipse(u,-rise,rad,rad*.86,-.38,0,T);c.fill()
    }
   }
   c.restore()
  }
 }
 // The bitmaps are held weakly by each physical lot and released on room exit.
 const quiet=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 function lot(b,t){
  if(b.lw||b.sgActor)return false;
  const k=b.sgId||b.kind;
  if(!has(k)||!b.d||!b.w)return false;
  let model=models.get(b);
  if(!model||model.angle!==ID){
   try{
    G.Q37Nha?.(model?.sheet);
    model=build(b,G.Q4KHOI?.visualHeight(b)||b.h,k);
    models.set(b,model);stats.bakes++
   }catch(e){
    if(!stats.failures++)console.warn('Quận 444 • Bỏ qua mặt dựng lỗi',e);return false
   }
  }
  const {sheet,sw,sh,top,pad,lampCol,light}=model;
  const [x,y]=pr(b.x,b.y),u=x-pad,v=y-top;
  const fade=G.Q802Quay?.occludes(b)?.13:q4Fade(b)?.38:1;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=fade;
  ctx.drawImage(sheet,u,v,sw,sh);
  const active=fade===1&&!G.Q4J?.state?.reduce&&!quiet?.matches&&!document.hidden&&!document.body?.classList.contains('ui57-still');
  const seconds=active?floor((typeof areaTime==='number'?areaTime:t||0)*24)/24:0;
  move(ctx,model,u,v,seconds);
  if(active){
   t=seconds;
   for(let i=0;i<light.length;i++){
    const [a,d]=light[i],n=light.length>4?max(0,sin(t*3.2-i*.78)):.51+.14*sin(t*2+i);
    if(n>.1)P.glow(ctx,u+a,v+d,21,17,lampCol,.38*n)
   }
  }
  ctx.restore();stats.painted++;return true
 }
 G.Q14Front=Object.freeze({lot,build,get stats(){return {...stats}}});
 if(document.fonts)document.fonts.ready.then(()=>{models=new WeakMap()})
})();

// QUẬN 444 • Xe thồ, sạp nổi, cây và đò. Draw once into transparent stamps.
// The same drawings feed the resident stage, delivery grid and overhead blocks.
// Positions stay in the gameplay renderer so cover, depth and visibility still agree.
(()=>{
'use strict';
const G=globalThis,PI=Math.PI,cache=new Map();
const black='#100e0d',ink='#191413',rust='#963f27',wine='#552c20',wood='#694634',ochre='#996338',metal='#39362f',ash='#777260',olive='#575738',light='#b28a53',cream='#e3bf80',wax='#ffeab1',moss='#858455';
const styles=[[olive,moss],[rust,'#db7237'],['#3c5045','#739382'],[ochre,'#b78242']];
function cut(id,variant=0) {
 const key=id+'-'+variant;
 if(cache.has(key))return cache.get(key);
 let seed=871+variant*333;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const cv=document.createElement('canvas'),g=cv.getContext('2d');
 const [paper,edge]=styles[variant%4];
 function sheet(w,h){
  cv.width=w*2;cv.height=h*2;g.scale(2,2);g.lineJoin='round';g.lineCap='round';
 }
 function paint(path,fill,w=3,c=black){
  if(fill){g.fillStyle=fill;g.fill(path)}
  if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(path)}
  if(w>=3&&fill){
   g.save();
   g.translate(-1.5,-1.3);g.strokeStyle='#e4ac6dce';g.lineWidth=.93;
   g.setLineDash([10,7,5,11,1,18]);g.stroke(path);
   g.translate(3.7,3.7);g.strokeStyle=black;g.lineWidth=1.05;
   g.setLineDash([7,4,13,4,3,8]);g.stroke(path);
   g.restore()
  }
  return path;
 }
 const P=(d,f,w,c)=>paint(new Path2D(d),f,w,c);
 const L=(d,c=black,w=2)=>P(d,null,w,c);
 const O=(x,y,a,b,f,w,c)=>{const p=new Path2D();p.ellipse(x,y,a,b,0,0,2*PI);return paint(p,f,w,c)};
 const path=(x,y,u,v)=>'M'+x+' '+y+'L'+u+' '+v;
 function local(x,y,sx,sy,theta,fn){
  g.save();g.translate(x,y);g.rotate(theta);g.scale(sx,sy);fn();g.restore();
 }
 // Dry nib across curved steel or a plane of wood. Two densities, lifted tails.
 function hatch(p,x,y,w,h,step=5,col='#100c09ad',rev=false){
  g.save();g.clip(p);g.beginPath();
  for(let a=x-h,j=0;a<x+w+h;a+=step*1.45,j++){
   if(j%7>3)continue;
   const t=.36+.17*(j%7),v=rev?1:-1;
   g.moveTo(a,y+h);g.lineTo(a-v*h*t*.46,y+h*(1-t))
  }
  g.lineWidth=step*.32;g.strokeStyle=col;g.stroke();g.restore();
 }
 function rivet(x,y,n=3){O(x,y,n,n,light,1.4);O(x+.4,y-.8,n*.38,n*.32,wax,0)}
 function rail(d,w=7,c=ochre){
  L(d,black,w+4);L(d,c,w);g.save();g.translate(-.65,-w*.24);L(d,cream,Math.max(.8,w*.2));g.restore()
 }
 function disk(x,y,R,wide=1){
  local(x,y,wide*R/30,R/30,-.1,()=>{
   O(3,1,30,30,black,5);O(0,0,30,30,metal,3);O(0,0,24,24,ink,2,ochre);
   for(let i=0;i<12;i++)local(0,0,1,1,i*PI/6,()=>{
    L('M-2 28l4-1',black,2);if(i%2)L('M0 0l5-20',ash,2);
   });
   L('M-27-9Q-19-32 3-27M12-25l6 3',cream,2);O(0,0,9,9,ochre,3);rivet(0,0,4);
  })
 }
 function wick(x,y,s=1){
  local(x,y,s,s,0,()=>{
   P('M-9-10L3-14L10-9L8 8L0 13L-9 10Z',ochre,3);
   P('M-7-6L5-8L6 6L-5 8Z','#ffa342',1.6);P('M-3-4L3-6L0 7L-4 4Z',wax,0);
   L('M-12-7L-2-15L11-11M-9 9L9 7',black,3)
  })
 }
 // The handlebar and lamp are the feeler. Keep two counter-rotating silhouettes,
 // a spoked rear wheel and a small iron roller under the chin.
 function hauler(){
  sheet(240,154);
  disk(61,111,34,.85);disk(185,113,26,.77);
  rail('M25 105L117 114L185 113L155 48',8);
  rail('M64 113L98 66L117 114L151 80L156 43',5);
  P('M51 78L82 44L117 75L159 65L163 99L142 111L76 106Z',ink,4);
  // Stepped cargo rack and strapped canister.
  P('M68 66L32 68L18 16L30 13L36 23L47 58L72 53Z',metal,4);
  rail('M36 55L24 16M53 59L49 34L43 20',4,ash);
  L('M12 18L33 12M15 24L30 21M36 20L50 15',black,5);
  const bin=P('M14 72L16 42L62 37L74 49L70 73L26 80Z',wood,4);
  hatch(bin,10,46,77,34,5);L('M17 42L61 38L74 49M28 53L49 51',light,3);
  L('M26 41L30 53L32 76M50 38L55 49L56 75M15 58L21 75',black,4);
  P('M28 87Q47 56 85 67L108 82L94 92Q63 66 28 99Z',paper,4);
  L('M36 81Q50 66 76 70',edge,3);
  P('M69 35Q76 30 93 39L121 43L109 56L73 53Z',wine,4);
  L('M73 36Q82 34 95 40L111 43',light,2);
  rail('M86 56L90 73',6);
  // Ribbed boiler and valve.
  const body=P('M82 75Q111 36 164 50L171 72Q150 118 111 109L96 89Z',paper,4.5);
  hatch(body,76,76,111,36,4.5);L('M91 70Q107 51 144 51M101 67L108 63',edge,4);
  for(let i=0;i<4;i++)local(102+i*13,62-i*2,1,1,0,()=>{
   P('M0 0Q4 16 18 32L12 29Q-3 18-4 4Z',light,2.6);L('M-1 4L4 16',cream,1.4);
  });
  P('M146 56L135 27L152 33L162 41L181 29L177 56L213 63L209 77L197 91L164 85Z',paper,4);
  L('M143 33L157 54L201 63',edge,3);
  P('M167 69L206 70L197 78L172 76Z',ink,2);L('M174 71L194 73',cream,1.7);
  rail('M158 50L153 24L143 22M168 43Q170 4 195 11Q212 12 214 34',4);
  L('M138 20L161 25',black,6);wick(213,37,.82);
  disk(103,100,16);L('M61 110L96 100M188 114L163 65',black,6);
  L('M63 108L97 98M186 114L162 66',light,2);
  rivet(70,80);rivet(166,59);rivet(188,113);
  if(variant===1){
   // Folded canopy and spools strapped high on the delivery model.
   const canopy=P('M7 24L56 8L91 18L76 30L48 25L20 38Z',wine,3);
   hatch(canopy,15,8,68,21,4);L('M15 24L46 15L59 14',cream,1.9);
   L('M71 25L60 42M19 35L25 47',black,5);
   disk(39,56,16,.96)
  }else if(variant===3){
   P('M54 42L53 20L82 18L88 36L84 43Z',olive,3);L('M62 20L67 41M74 21L79 39',black,3);
   L('M51 23L78 20',cream,1.6);
  }else if(variant===2){
   P('M61 48L75 15L87 18L72 58Z',ash,3);
   L('M57 44L72 31L84 33M53 50L74 42',black,3.2);rivet(73,31)
  }
 }
 function slattedGate(){
  sheet(232,130);
  for(const x of [39,185])local(x,62,1,1,x===39?.045:-.053,()=>{
   P('M-12 54L-6 22L-11-38L-5-54L10-39L8 32L19 48L11 57Z',wood,4);
   L('M-7-36L-3 29M5 32L12 46',light,3);L('M-18 57L22 53',black,5);
  })
  const plate=P('M17 49L39 44L39 40L208 16L220 23L214 63L203 60L18 95L8 88L12 57Z',wood,5);
  for(let i=0;i<7;i++)local(23+i*28,56-i*4,1,1,-.15,()=>{
   P('M-11 19L2-8L24-9L10 22L6 28L-13 28Z',i%2?'#c19e69':rust,1.5);
   L('M-6 18L4-4L15-6',i%2?cream:'#c05b32',2)
  })
  hatch(plate,8,21,228,95,7,'#150e0c71');L('M17 49L40 48L195 24M17 85L137 66M152 63L206 55',black,3);
  L('M26 93Q63 70 99 88T190 65',black,5);
  for(const [x,y] of [[37,57],[39,78],[182,37],[184,56]])rivet(x,y,4);
 }
 function tank(x,y,s=1,shade=paper){
  local(x,y,s,s,0,()=>{
   const p=P('M-30-75L-14-85L14-83L25-70L32-18L22-6L-10 0L-30-7Z',shade,5);
   hatch(p,-26,-65,44,70,4);hatch(p,-31,-63,29,70,7,'#100d0bc7',true);
   O(-3,-75,28,10,ash,4);O(-3,-76,21,6,metal,2);O(-11,-75,6,4,black,1);
   L('M-27-71Q-2-58 23-71M15-57L19-39',light,3);
   for(let y of [-59,-27,-13]){
    rail('M-32 '+y+'q27 10 62-4',4);rivet(5,y+2,3);
   }
  })
 }
 function chest(x,y,s=1){
  local(x,y,s,s,0,()=>{
   const q=P('M-49-54L18-63L43-51L45-11L-18 3L-48-6Z',wood,5);
   hatch(q,-42,-54,85,55,5);
   P('M-49-54L15-68L44-55L-22-41Z',ochre,4);
   L('M-40-54L7-63M-26-46L29-57M-21-40L-18 1M-44-37L-19-29L41-40M-43-20L-16-15L41-25',black,3);
   for(let i of [-9,32]){rail('M'+i+' '+(-43-i*.2)+'l2 38',6);rivet(i,-36-i*.2);rivet(i+2,-12-i*.2)}
   L('M-20-44L21-52M-37-49L-22-43',cream,2)
  })
 }
 function vat(){
  sheet(210,152);
  tank(112,119,1.22,metal);tank(58,142,1.16,paper);tank(162,128,1.05,wine);
  rail('M58 46Q46 11 84 22Q114 25 105 43',7);
  local(121,105,.76,.76,0,()=>disk(0,0,40));
 }
 function pipe(){
  sheet(225,114);
  const p=P('M41 36L175 13Q209 8 214 49Q217 75 178 84L52 103Z',metal,5);
  hatch(p,32,51,198,61);L('M72 39L190 19M83 43L134 35',ash,4);
  for(let i=0;i<3;i++)rail('M'+(77+i*48)+' '+(31-i*9)+'q28 29 3 68',6);
  O(46,71,33,37,ochre,4);O(46,70,24,26,black,6);L('M25 58Q30 39 49 42',cream,2);
  L('M8 72Q4 100 45 111M26 104L42 108',black,2)
 }
 function teahouse(bread){
  sheet(200,222);disk(60,185,29);disk(151,173,23,.8);
  // Cap folds curl up into spines.
  for(let x of [41,149])rail('M'+x+' 47l5 121',6);
  P('M39 83L144 74L159 129L43 142Z',ink,3);P('M73 87L142 79L145 128L75 132Z',light,3);
  L('M77 107L144 100M78 128L147 122',black,5);
  if(bread)for(let i=0;i<8;i++)local(81+16*(i%4),98+22*(i>>2)-i%4*2,1,1,.42,()=>{
   O(0,0,5.8,10,'#c77830',2);L('M-3-5L1-2M-4 0L1 3',wax,1.4)
  });else{
   for(const x of [95,124]){
    O(x,96,8,8,wine,3);P('M'+(x-12)+' 111l22-1l-4 12l-12 1Z',cream,3)
   }
  }
  rail('M61 99L48 77L47 60',4);O(54,116,15,15,metal,3);O(54,105,14,4,cream,3);
  const bar=P('M24 126L160 116L175 124L168 159L31 178Z',paper,5);hatch(bar,10,127,175,55);
  rail('M20 128L166 115',6);
  P('M68 141L138 132L145 149L76 160Z',light,3);
  L('M77 145L128 138M88 148L139 141M93 154L135 147',metal,2.2);
  disk(47,175,20);L('M174 155L186 98L168 96',black,6);
  const roof=P('M8 31L40 39L101 9L146 27L183 8L175 38L194 57L155 58L36 76L11 72L26 56Z',paper,5);
  hatch(roof,1,16,204,68,5);L('M29 52L93 16L134 31M43 59L168 39',edge,4);
  for(let i=0;i<6;i++)local(30+i*24,61-i*3,1,1,-.14,()=>{
   P('M-9-2L16-3L11 13L1 17L-11 14Z',i%2?light:rust,3);L('M-8 1L12 1',cream,1.8)
  });
  L('M163 47L172 82',black,3);wick(173,83,1);
 }
 function seat(x,y,s){
  local(x,y,s,s,0,()=>{
   P('M-28-23L-4-38L22-35L27-30L3-16Z',ochre,3);
   L('M-24-19L-22-10L-27 1M19-30L23-6M3-18L5 4M-24-10L3-4L20-16',black,5);
   L('M-14-24L17-32M-26-20L4-17',light,2)
  })
 }
 function table(){
  sheet(200,144);seat(49,95,1.13);seat(153,92,.92);
  L('M85 74L59 114M132 69L111 120M71 72L106 117M120 67L148 103',black,9);
  L('M111 115L132 69M100 105L73 69',ash,2);
  const p=P('M45 59L115 44L152 55L157 74L86 87L43 76Z',wood,4);
  hatch(p,46,43,116,49);L('M46 62L86 74L154 59M114 47L134 54M98 77L133 71',light,3);
  tank(81,60,.45);rail('M80 24L79 10M76 23L67 9M84 23L87 8',1.8);
  P('M94 50L120 48L117 63L102 64Z',cream,4);O(107,49,14,5,metal,3);L('M103 46L115 25M108 51L121 29',black,2);
  seat(35,127,1.15);seat(154,134,1.1)
 }
 function fruit(x,y,s){
  local(x,y,s,s,.23,()=>{
   P('M-12 3L-12-8L-6-13L-3-9L0-17L5-11L9-9L13-3L9 8L0 21L-7 13Z','#7d3520',2);
   P('M-7-6L-3 1L-1 13L4 0L7-6L2-2L-3-7Z','#d57b3d',0);
   L('M-6-6L-2 6M1 4L5-3',cream,1.3);
  })
 }
 function branch(x,y,s,f,theta,bloom){
  local(x,y,s*f,s,theta,()=>{
   const q=P('M-8 2Q-3-26 29-42L53-42L79-22L97-22L83-17L66-24L60-15L30-22L17-12L16-4L4-3Z',olive,3);
   hatch(q,-10,-46,90,52,4);
   L('M-6 2Q10-41 52-38L73-26',ash,2.4);
   for(let i=0;i<10;i++){
    const n=i/10;local(9+67*n,-34+61*(n-.52)**2,.6+.5*r(),.8+r()*.28,-.34+n*.8,()=>{
     const v=P('M-5 0Q3-8 25 24L29 30L16 23L16 27Q-2 14-5 0Z',r()>.5?olive:metal,2);
     hatch(v,-6,0,38,30,4);L('M-3 0L7 9L18 21',r()>.35?moss:ash,2);
     if(bloom&&i%4===0)fruit(16,27,.86)
    })
   }
   L('M8-20Q38-57 64-38L76-32M30-43L40-48L50-48',light,2.1)
  })
 }
 function tree(){
  sheet(336,256);
  const b=variant===1;
  const trunk=P('M75 240L115 217L141 193L159 167L155 125L136 86L173 106L186 59L202 75L188 126L196 168L183 202L218 216L258 241L208 230L177 215L165 221L172 235L182 248L160 238L144 220L118 238L109 231Z',wood,5);
  hatch(trunk,81,62,161,179,5);hatch(trunk,106,103,76,148,5,'#130e0ab9',true);
  L('M97 230L144 207L167 171L158 123M172 203L180 159L172 125M168 216L208 222',black,5);
  L('M106 225L139 204L155 184M168 192L181 160L171 107M191 214L219 220',light,2);
  L('M175 172Q238 115 242 75M162 182L101 129L81 79',black,12);
  L('M181 167L223 119L238 82M165 181L106 128L96 110',wood,5);
  for(const k of [-1,1]){
   const l=b?-k*.23:k*.16;
   branch(168+k*60,127,.88,k,l-.17,b);
   branch(168+k*52,90,.87,k,l+.09,b);
   branch(168+k*26,68,1.06,k,l+.07,b);
   branch(168+k*15,107,.92,k,l+.61,b);
   branch(168+k*76,119,.69,k,l+.85,b);
   branch(168+k*3,76,.8,k,l-.14,b);
  }
  local(169,152,1,1,0,()=>{
   P('M-21-16Q-1-8 21-18L21-6L-18 0Z',wine,3);
   L('M-17-14L7-13L18-17',light,2)
  });
 }
 function lamp(){
  sheet(146,240);
  const p=P('M12 227L21 185L32 182L30 100L16 49L23 20L29 37L58 11L39 49L45 96L41 171L52 179L55 194L62 231L39 235Z',metal,4);
  hatch(p,18,10,59,228,6);
  L('M29 57L37 119L34 186L28 216',ash,2);
  rail('M30 97Q63 92 73 61Q86 2 113 32L117 51',6);
  L('M31 61Q69 64 78 34M41 83L57 65L63 49M32 50L77 34',black,4);
  for(let i=0;i<3;i++)L('M18 '+(190+i*8)+'l32 -3',ochre,4);
  L('M29 42Q50 64 56 119Q62 166 32 184M32 55C9 95 71 127 36 161M38 64Q79 101 116 50',black,2);
  P('M81 63L99 53L111 37L122 41L139 59L135 64L118 60L109 68Z',paper,4);
  L('M86 62L106 51L116 43',light,2);wick(116,75,1.03)
 }
 function shrine(){
  sheet(204,232);
  const q=P('M19 217L31 157L38 74L168 67L183 207L191 219L82 229Z',wine,5);
  hatch(q,20,70,172,151,4);
  P('M61 74L142 69L156 172L62 178Z',black,4);
  for(let i=0;i<3;i++)wick(79+i*24,118+i%2*13,.81);
  for(let i=0;i<2;i++)rail('M'+(45+i*103)+' 60l8 117',7);
  for(let i=0;i<2;i++)rail('M25 '+(183+i*19)+'l150 -6',6);
  const p=P('M10 30L50 42L81 31L102 8L144 36L198 20L185 58L201 70L26 83L32 72Z',olive,5);
  hatch(p,7,18,194,69,6);L('M25 51L64 49L96 22M54 71L189 60',light,4)
 }
 function ship(){
  sheet(376,205);
  // The prow beam is located at (329,124) in this drawing. Existing indexed
  // samples read the hull and cabin in reverse for the canal reflection.
  P('M18 111L126 101L285 88L352 84L304 145L101 175Z',black,4);
  for(let i=0;i<3;i++)rail('M'+(55+i*96)+' '+(68-i*9)+'l9 88',6);
  rail('M44 111L289 84',4);
  local(133,119,.86,.86,0,()=>tank(0,0,.8,paper));
  chest(223,116,.82);chest(78,137,.5);
  const q=P('M11 41L35 53Q130 13 225 17L265 12L303 51Q179 47 61 81Z',wood,6);
  hatch(q,5,8,300,79,6);
  for(let i=0;i<10;i++){
   L('M'+(27+i*23)+' '+(49-i*4+.4*i*i)+'l31 32',black,3.4);
  }
  L('M33 53Q130 14 225 16L265 11M62 77L143 59',light,3);
  wick(51,84,1.2);wick(254,67,1.25);
  const h=P('M13 94L38 112L69 136Q220 144 307 101L361 61L344 105L354 103L294 161L227 187L136 197L43 181Z',paper,6);
  hatch(h,15,111,300,93,4);hatch(h,24,154,240,51,7,'#140f0cb7',true);
  L('M24 110L65 143Q255 150 341 88M28 154L62 177Q254 205 334 127',ochre,6);
  L('M72 146Q235 146 300 114M95 185L141 190L189 184M298 113L350 79',cream,2);
  for(let i=0;i<5;i++)rail('M'+(95+i*38)+' '+(141-i*i*1.24)+'l17 '+(43-i*1.2),4);
  P('M309 134L313 116L324 106L350 102L340 123L338 127Z',ink,4);
  wick(329,122,.85);L('M10 179L89 198L126 201M212 194L260 182M275 166L312 158',black,2.3)
 }
 function moor(){sheet(126,208);for(const i of [1,0]){
  const x=i?88:40;
  const a=P('M'+x+' 22l26 -5l4 166l-21 15l-26 -5l-9 -157Z',wood,5);
  hatch(a,x-25,16,58,192,5);O(x+1,25,28,11,ochre,4)
  for(let j=0;j<4;j++)rail('M'+(x-28)+' '+(57+j*9)+'l56 -6',4);
 }disk(70,117,39)}
 function plant(){sheet(210,196);
  for(let i=-2;i<=2;i++)branch(104,112,.78,i<0?-1:1,-1.22+Math.abs(i)*.6,false);
  const p=P('M52 100L155 93L141 165L112 181L72 172Z',paper,5);hatch(p,51,122,108,65,5);rail('M49 102L155 95',9);rail('M61 126L147 121',4)
 }
 // Bake the A-rank mutant into the ordinary 4×5 sheet at export time.
 // Hinge points stay independent. The jaw, feeler, wheels and arms each
 // lead the spring chassis at different times during the pounce.
 function ghoul(){
  sheet(192,192);
  seed=721;
  const row=variant>>2,k=variant&3,beat=[0,1,0,-1][k],run=row===1,drop=row===4?k/3:0;
  const swing=run?[.12,.44,.02,-.39][k]:.1*beat;
  const pounce=row===2?[0,-.7,1,.09][k]:0,hit=row===3?[1,.55,.18,0][k]:0;
  const lift=(run?Math.abs(beat)*-5:beat*2)-pounce*7+hit*4+drop*12;
  const chew=.035*beat+Math.max(0,pounce)*.22-hit*.05;
  const rotate=run?k*PI/24:0;
  function wheel(x,y,s){
   local(x,y,.8*s,s,0,()=>{
    disk(0,0,28);
    for(let j=0;j<3;j++)local(0,0,1,1,-rotate*3+j*PI*2/3,()=>{
     P('M-4-8L-2-21L4-16L8-9Z',rust,2);L('M-1-19L5-15',cream,1.6)
    })
   })
  }
  function arm(x,y,dir,theta,size){
   local(x,y,dir*size,size,theta,()=>{
    const nail=P('M0-5L37-22L42-18L37 14L31 0L24-5L6 9Z',rust,4);
    hatch(nail,8,-16,30,26,3);L('M12-6L33-18',cream,2);rivet(1,0,5);rivet(35,-12,4);
    local(35,-12,1,1,swing*.42,()=>{
     P('M-3 6L4 3L10 29L17 39L6 32L1 22L-1 32L2 44L-7 33L-9 18Z',ash,3);
     L('M2 7L5 18L10 29',cream,2);
    })
   })
  }
  wheel(146,145,.79);wheel(72,158,.95);
  arm(51,143,-1,swing*.74-.1,.81);
  local(96,137+lift,1,1-drop*.22,-.14*hit+.11*pounce+.34*drop,()=>{
   g.translate(-96,-137);
   rail('M71 152L107 107L147 144L111 155L71 152',5);
   P('M123 117L148 85L173 73L164 90L179 81L159 116Z',metal,3);
   L('M138 107L161 85M150 108L167 94',cream,1.7);
   const trunk=P('M52 103Q97 79 141 96L172 123L146 118L96 153L59 132Z',rust,4);
   hatch(trunk,70,112,89,41,3);L('M70 95L102 89L135 94M138 98L158 114',light,3);
   for(let i=0;i<4;i++)local(88+i*12,94+i*.8,1,1,.12,()=>{
    P('M-6-2Q-5 16-22 34L-18 35Q6 23 1 0Z',light,2);
    L('M-3 3L-6 15',cream,1.6)
   });
   P('M88 85L117 61L126 64L121 83L100 92Z',wine,4);
   L('M101 78L117 65',light,2);
   const ang=hit*.27-pounce*.21;
   local(64,117,1,1,ang,()=>{
    g.translate(-64,-117);
    P('M21 81L77 77L102 103L88 131L52 144L21 129L13 106Z',black,4);
    local(84,111,1,1,-chew,()=>{
     g.translate(-84,-111);
     P('M13 114L30 123L64 124L95 104L81 132L55 141L22 135Z',rust,4);
     for(let i=0;i<5;i++)local(27+i*12,123-i*.6,1,1,.1,()=>{
      P('M-6 4L-3-11L5 3Z',cream,2)
     })
     L('M28 130L51 134L73 129',light,2)
    });
    local(82,87,1,1,chew*.72,()=>{
     g.translate(-82,-87);
     for(let i=0;i<6;i++)local(25+i*11,99+i*.54,1,1,.05,()=>{
      P('M-6-3L-4 14L6 0Z',i%2?cream:wax,2);
     });
     const brow=P('M10 104L23 85L51 75L84 49L76 75L98 61L86 84L96 110L67 101L37 98Z',rust,4);
     hatch(brow,43,64,51,40,3.3);
     L('M14 99L26 86L48 78M61 73L76 59',light,2.5);
     P('M26 84L64 73L49 92L36 95Z',black,3);
     P('M32 85L57 79L43 90Z','#ff8a2c',0);
     rail('M65 73Q44 31 20 '+(71+beat*4),3.2);
     wick(18,73+beat*4,.78);
     rivet(81,94,4)
    })
   });
  });
  arm(108,138+lift,1,-.12-swing*.61-pounce*.37,.91);
 }
 switch(id){
  case 'ghoul':ghoul();break;
  case 'bike':hauler();break;
  case 'barrier':slattedGate();break;
  case 'juice':case 'cafe':case 'bread':teahouse(id==='bread');break;
  case 'drum':case 'barrel':sheet(84,110);tank(43,102);break;
  case 'fuel':vat();break;
  case 'grub':table();break;
  case 'seat':sheet(80,61);seat(40,51,1.18);break;
  case 'lamp':lamp();break;
  case 'tree':tree();break;
  case 'pipe':pipe();break;
  case 'ship':ship();break;
  case 'moor':moor();break;
  case 'shrine':shrine();break;
  case 'plant':plant();break;
  case 'trash':case 'pallet':case 'crates':sheet(138,111);chest(66,100,1.23);if(id==='trash')disk(95,74,30,.89);break;
  default:throw Error('Unknown street prop '+id)
 }
 // Fine tooth of the paper is cut into the fill once, never over gameplay.
 g.globalCompositeOperation='source-atop';
 for(let i=0;i<cv.width*cv.height/440;i++){
  const x=r()*cv.width/2,y=r()*cv.height/2;
  L(path(x,y,x+r()*4,y-1-r()*2),r()<.31?'#ffe2ae4f':'#120b0985',.35+r()*1.2)
 }
 cache.set(key,cv);
 return cv
}
function lantern(b){
 const [a,d]=pr(b.x+21,b.y+4,b.h<100?62:b.h-2),[u,v]=pr(b.x+2,b.y+3);
 const h=240*(v-d)/158,w=(a-u)*146/79;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(cut('lamp',0),a-w*116/146,d-h*75/240,w,h);ctx.restore();
}
G.Q14Props={cut,lantern};})();
// QUẬN 444 • Con vật xưởng máy. All poses share one ground pivot at (60,100).
// The artist's marks are attached to parts, not to screen space. Nothing here rolls gameplay RNG.
(()=>{
'use strict';
const G=globalThis,reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
const palettes=[
 ['#a84422','#db8435','#ffca4b'],['#657037','#aaad52','#d6fa53'],['#3e5e50','#719976','#79ffd5'],
 ['#7b4041','#cd7851','#ffa675'],['#97602a','#da9e47','#fff28a'],['#4d4852','#928194','#b7e69d'],
 ['#852f1e','#d55424','#ff9942'],['#525239','#92805c','#f5ed91']
];
const models=new Map();
function species(form,ids){
 for(const [name,palette,mark=''] of ids)models.set(name,{form,palette,mark});
}
species('dog',[['pounce',0,'ear'],['meo',5,'cat'],['foe-vo',6,'pipe'],['ho-kim-giay',4,'clock'],['lion',0,'lion']]);
species('bone',[['crawler',6],['bo',7,'mouth'],['hut81',2,'mouth'],['ghe-mat-den',3,'hook'],['cua-kim-sat',0,'hook'],['rac81',1,'bin'],['foe-mai',4,'armor'],['gac',7,'armor'],['banh-mi-rang',4,'mouth']]);
species('kite',[['bat',5,'bat'],['fly',1,'fly'],['dieu81',0,'kite'],['angel',4,'halo'],['guong',5,'shard']]);
species('float',[['bao',1,'cap'],['foe-nhieu',5,'cap'],['song',3,'radio'],['luoi81',2,'net'],['loa81',4,'radio'],['ma-lon',2,'can'],['ma-ao-mua',4,'hood'],['ca-phe',4,'cup'],['ca-phe-sua-da',4,'cup'],['sos',2,'lantern'],['tay-troi',6,'net']]);
species('slug',[['spit',1],['oc-mat-nguoi',3,'face'],['foe-kim',4,'needle'],['loc',2,'fins'],['tre',1,'fish']]);
species('petal',[['hoa',6],['nhan',5,'iris'],['trieu-cuong',2,'drain'],['boss',0,'furnace'],['doom',6,'furnace'],['than-bep-than',0,'stove']]);
species('tower',[['cot',7,'pole'],['tru-dien',2,'pole'],['neo81',0,'anchor'],['sac81',4,'charge'],['cau81',3,'fuse'],['xi81',6,'kiln'],['ren81',4,'hammer'],['mieu',0,'shrine'],['may-doi-no',6,'clock'],['lu-ga',0,'kiln'],['pha-lau-song',0,'pot'],['com-suon-quy',4,'pot']]);
species('cart',[['ba-gac',6,'pipe'],['nuoc-mia',1,'stalk'],['hu-tieu',4,'pot'],['nuoc-sam',2,'root'],['banh-trang',0,'claw'],['kem-dao',2,'horn']]);
species('coil',[['ret',6,'millipede'],['snake',4,'hood'],['helix',2,'twin']]);
species('veil',[['z0',7,'fray'],['z1',6,'hat'],['z2',2,'helm'],['z3',4,'helm'],['reaper',5,'scythe']]);
species('engine',[['xe-may-quy',6]]);
species('sky',[['hook',7],['meteor',0]]);
const great=new Set(['hook','meteor','ret','nhan','tre','mieu','guong','boss','helix','snake','lion','reaper','angel','doom','sos','ho-kim-giay','may-doi-no','tay-troi']);
const K='#100d0b',B='#24241c',R='#762d1d',S='#62422a',O='#ad6534',D='#d2ad72',P='#f4da93',W='#fff2ae';
// Hệ số cố định cho cả tám dáng trong sổ. Đo theo biên mực của từng mẫu,
// chừa hai đơn vị ở mép. Tọa độ trong trận và vùng trúng đòn giữ nguyên.
const plateFit={
 'hoa':[.925,5,3],
 'boss':[.98,7,0],
 'meteor':[.862,9,5],

 'pounce':[1,10.165,0],
 'meo':[0.982,13.458,0.868],
 'foe-vo':[1,10.165,0],
 'ho-kim-giay':[0.987,13.034,0.644],
 'lion':[0.977,9.838,1.12],
 'crawler':[1,0,-1.804],
 'bo':[1,0,-1.804],
 'hut81':[1,0,-1.804],
 'ghe-mat-den':[1,1.345,-1.804],
 'cua-kim-sat':[1,1.345,-1.804],
 'rac81':[1,1.345,-1.804],
 'foe-mai':[1,0,-1.804],
 'gac':[1,0,-1.804],
 'banh-mi-rang':[1,0,-1.804],
 'bat':[0.966,2.067,12.473],
 'fly':[0.918,4.944,9.144],
 'dieu81':[0.839,9.663,9.789],
 'angel':[0.947,3.168,11.74],
 'guong':[0.84,9.626,9.497],
 'tay-troi':[1,0,-2.362],
 'foe-kim':[1,-6.385,0],
 'cot':[1,0,0.603],
 'tru-dien':[1,0,0.603],
 'sac81':[1,0,0.603],
 'cau81':[1,0,0.603],
 'may-doi-no':[0.912,5.273,4.842],
 'ret':[1,0,-4.615],
 'helix':[0.985,0.895,2.909],
 'xe-may-quy':[1,7.645,0]
};
const stats={built:0,drawn:0,peak:0,ids:{}},cache=new Map();
// Codes 0–7 retain the catalogue plates. Additional codes are live bones,
// keyed by stance and exposure only. All billboards still use (60,100).
// 13.5: một dáng là bộ số {v,u,rot,load,punch,spent,gait,breathe,blink}. Mã cũ vẫn dùng được cho hình trong sổ.
// Hoa Huyết dùng bản vẽ khổ lớn, giữ nhịp cũ khi không có dữ liệu chuyển động.
const largePlate=id=>id==="hoa"||great.has(id);
function engrave(id,n=0){
 const live=n>=8;
 const phase=n<32?0:n<48?1:n<62?2:n<70?3:4;
 const idx=n-[8,32,48,62,70][phase];
 const f=idx/[24,16,13,7,7][phase],pi=Math.PI;
 const load=phase===2?f*(2-f):phase===3?Math.max(0,1-f*4):0;
 const punch=phase===3?Math.sin(pi*Math.pow(f,.58)):0;
 const spent=phase===4?Math.cos(pi*f*.5):phase===3?Math.max(0,f*2-1):0;
 const gait=phase===1?1:0;
 const a=live?(phase<=1?2*pi*f:phase===2?f*pi*.5:phase===3?(f+1)*pi*.5:(f+2)*pi*.5):n*pi/4;
 return carve(id,{v:Math.sin(a),u:Math.cos(a),rot:a*.333,load,punch,spent,gait,breathe:phase===0?Math.sin(a):0,blink:+(phase===0&&idx===18)},live,null)
}
function carve(id,dang,live,pen){
 const {form,palette,mark:m}=models.get(id),[body,hi,fire]=palettes[palette];
 const {v,u,rot,load,punch,spent,gait,breathe,blink}=dang;
 const size=largePlate(id)?(live?170:208):live?102:124;let cv=null,c;
 if(pen)c=pen.c;else{
 cv=document.createElement('canvas');
 cv.width=Math.ceil(size*(live?1.82:1.5));cv.height=Math.ceil(size*(live?1.55:1.15));cv.v10Inked=true;
 c=cv.getContext('2d');
 c.scale(size/100,size/100);c.translate(live?31:15,live?32:10);c.lineJoin='round';c.lineCap='round';
 if(!live){
  const [scale,dx,dy]=plateFit[id]||[1,0,0];
  c.translate(dx,dy);c.scale(scale,scale)
 }
 }
 const leaf=(k,a,raw)=>pen?pen.leaf(k,a,raw):raw();
 // Co giãn không đều (mí mắt, hàm) là một khớp riêng để phần bên trong cắt được một lần.
 const flex=(k,fn)=>{if(!live)return fn();if(pen&&!pen.inside)return pen.node('f'+k.toFixed(4),()=>c.scale(1,k),fn);c.scale(1,k);fn()};
 function at(x,y,r,s,fn,f=1){
  if(pen&&!pen.inside)return pen.node(x.toFixed(3)+','+y.toFixed(3)+','+r.toFixed(4)+','+s.toFixed(4)+','+f,()=>{c.translate(x,y);c.rotate(r);c.scale(f*s,s)},fn);
  c.save();c.translate(x,y);c.rotate(r);c.scale(f*s,s);fn();c.restore()
 }
 function line(d,col=K,w=1.8){
  if(pen&&!pen.inside)return leaf('l',d+col+w,()=>line(d,col,w));
  c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d==='string'?new Path2D(d):d)
 }
 function cut(d,col=body,w=3){
  if(pen&&!pen.inside)return leaf('c',d+col+w,()=>cut(d,col,w));
  const path=new Path2D(d);
  c.fillStyle=col;c.fill(path);
  // Ánh đồng nằm trong mép trên. Mỗi tấm chỉ có một đường bao.
  if(w>=2.8&&col!==K){
   c.save();c.clip(path);
   c.translate(.55,1.25);line(path,'#ffe3a270',w+.8);
   c.translate(-1.1,-2.8);line(path,'#25141172',w+1.6);
   c.restore()
  }
  if(w)line(path,K,w)
 }
 function disk(x,y,r,col,k=1.7,ry=r){
  if(pen&&!pen.inside)return leaf('d',x+','+y+','+r+col+k+','+ry,()=>disk(x,y,r,col,k,ry));
  c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();
  if(k){c.strokeStyle=K;c.lineWidth=k;c.stroke()}
 }
 function bolt(x,y,r=3){disk(x,y,r,O);disk(x-.28*r,y-.34*r,.28*r,P,0)}
 function hose(d,w=4,col=body){
  if(pen&&!pen.inside)return leaf('h',d+col+w,()=>hose(d,w,col));
  line(d,K,w+3);line(d,col,w);
  if(w>=3){c.save();c.translate(-.32,-.55);line(d,'#ffdda668',w*.24);c.restore()}
 }
 function etch(x,y,r=0,count=5,len=7){
  at(x,y,r,1,()=>{for(let i=0;i<count;i++)line('M'+(2.33*i)+' 0l-2 '+(len-i*.67),K,i%3===1?1.45:.98)})
 }
 function eye(x,y,r,tilt=0,f=fire){
  at(x,y,tilt,r/11,()=>{
   // The brass shutter looks down as the animal coils, opening at contact.
   flex(1-.22*load+.16*punch-.43*spent-.53*blink,()=>{
   disk(0,0,12,O,2.4,11);disk(0,0,10,K,0);
   cut('M-10 0Q-3-13 10-3Q3 12-10 0',f,0);
   cut('M2-8Q-3-1 2 7Q7-1 2-8',K,0);
   disk(-2.8,-2.5,1.45,W,0);line('M-10-4Q-6-10 1-10',P,1.35)
   })
  })
 }
 function grin(x,y,r,scale,count=6,gap=20){
  at(x,y,r,scale,()=>{
   flex(1+load*.52-.22*punch-.08*spent,()=>{
   cut('M-28-12Q1 0 29-14L25 5Q5 22-17 11L-26 8Z',K,2.6);
   for(let i=0;i<count;i++){
    const d=52/count,X=-26+d*i,Y=-5-5*Math.pow((i-count*.5)/(count*.5),2);
    cut('M'+X+' '+Y+'l'+d*.85+' 0 -'+d*.39+' '+(i%3?gap*.38:gap*.57)+'Z',i%3?P:W,0);
    cut('M'+(X+2)+' '+(Y+gap*.84)+'l'+d*.65+' -1 -'+d*.25+' -'+(i%2?7:5)+'Z',D,0)
   }
   line('M-28-14Q0-4 28-16',hi,2);
   });
  })
 }
 function ribs(x,y,r,s,k=4){
  at(x,y,r,s,()=>{
   for(let i=k-1;i>=0;i--)at(i*7,-Math.sin(i*.9)*4,-.14+i*.035,1-i*.04,()=>{
    cut('M-3-12Q-8 6 8 16L3 20Q-14 8-8-10Z',D,2.2);
    line('M-7-8Q-12 2 3 16',P,1.7);line('M-6 9L-10 10M-4 12L-7 14',S,1.2)
   })
  })
 }
 function spike(x,y,r,s,col=D){
  at(x,y,r,s,()=>{cut('M-6 1Q-2-16 7-24L4 0Z',col,2.25);line('M-4-2L3-17',P,1.5)})
 }
 function valve(x,y,r,s){
  at(x,y,r,s,()=>{
   cut('M-6 0L-8-25L5-26L7 0Z',S);
   line('M-8-17L7-18M-7-9L7-10',K,3);line('M-6-19L5-20M-4-24L-2-5',D,1.3);
   disk(-1,-25,10,K,1.5,5);disk(-1,-25,7,fire,0,2.4)
  })
 }
 function leg(x,y,r,s,dir=1){
  const beat=dir*(y>=70?1:-1);
  at(x+dir*(5*load-4*punch)-gait*9*beat*u,
     y-Math.max(0,beat*v)*10*gait+spent*2,
     r+gait*beat*.28*u+dir*(.22*load-.28*punch),s,()=>{
   cut('M-5 3L9-21 26-28 18-18 32 4 29 12 23 5 11-11 5 6Z',S,3.2);
   cut('M-3 0L10-19 24-26 8-11 5-1Z',hi,0);bolt(15,-16);
   cut('M26 1L32 5 36 21 30 14Z',D,2);etch(10,-9,.2,4,5)
  },dir)
 }
 function wheel(x,y,s){
  at(x,y,rot,s,()=>{
   disk(0,0,17,K,2.1);disk(0,0,14,S,2);disk(0,0,10,B,1.2);
   for(let i=0;i<3;i++)at(0,0,i*2.094,1,()=>{line('M0 0L3-11',D,2.5);line('M-5-13L2-14',P,1.3)});
   bolt(0,0,4)
  })
 }
 // Tán đinh và các bản lề cùng tựa vào khung xương, không trượt theo hình nền.
 const nod=1.6*breathe+1.9*gait*Math.abs(v), dip=8*load-5*punch+3*spent;
 const lunge=11*punch-7*load,turn=.04*v-.16*load+.13*punch;
 const split='#382b20',shade='#181918',red='#8c3721',patina='#465146';
 function hinge(x,y,r){
  disk(x,y,r,K,1.1);disk(x-.4,y-.6,r*.78,O,0);disk(x+.6,y+.35,r*.48,split,0);line('M'+(x-r*.64)+' '+y+'l'+r+' -'+r*.53,D,1.35)
 }
 // Gót chân đi qua cung nâng rồi lùi bằng đúng nhịp tiến của thân khi tì đất.
 // Hai đốt cứng: giải góc gối từ khoảng cách hông–gót, lật gối ở chân sau.
 function shank(x,y,heel,z,phase,bend,far,claw=false){
  const a=Math.atan2(v,u)+phase,co=Math.cos(a),lift=Math.max(0,Math.sin(a));
  const stride=(claw?16:20)*gait;
  const tx=heel-co*stride+bend*(4*load-3*punch),ty=z-(claw?13:17)*gait*lift+1.1*breathe;
  const dx=tx-x,dy=ty-y,L=claw?24:28,N=claw?25:28;
  const d=Math.min(L+N-.01,Math.max(1,Math.hypot(dx,dy)));
  const ang=Math.atan2(dy,dx)+bend*Math.acos(Math.max(-1,Math.min(1,(d*d+L*L-N*N)/(2*d*L))));
  const kx=x+L*Math.cos(ang),ky=y+L*Math.sin(ang);
  const low=Math.atan2(ty-ky,tx-kx),reach=Math.min(1.23,Math.hypot(tx-kx,ty-ky)/N);
  const dark=far?shade:body,lit=far?S:hi;
  at(x,y,ang,L/28,()=>{
   cut('M-4-4L6-10 21-6 30-2 29 5 9 8-4 3Z',dark,2.7);
   cut('M-3-4L6-9 24-4 7-3 0 2Z',lit,0);
   line('M10-2L21 0M8 3L14 4',K,1.6);
   if(!far)hinge(2,0,4.8);
  });
  at(kx,ky,low,reach*N/28,()=>{
   cut('M-5-4L8-6 24-3 32 1 21 4 4 5-6 2Z',far?S:split,2.4);
   line('M4-3L24-1',far?O:D,2);line('M10 3L18 2',K,1.6);
   if(!far){line('M6-4L7 4M11-3L12 3',O,2);hinge(0,0,5.6)}
  });
  at(tx,ty,gait*lift*.65*co+(claw?.28*bend:0),far?.85:1,()=>{
   if(claw){
    cut('M-4-5L3-4 9 9 0 5Z',far?O:D,2.2);line('M0-3L6 6',P,1);
   }else{
    cut('M-5-4L4-4 8 0 13 6-7 6Z',dark,2.5);
    cut('M4 1L10 1 15 7 7 5Z',far?O:P,1.6);line('M-3-1L4-2',lit,2);
   }
  });
 }
 function fangJaw(x,y,r,s,long=false){
  const gap=.08+.1*breathe+.05*gait*u+.46*load+.13*spent-.08*punch;
  at(x,y,r,s,()=>{
   cut('M-7-6L27-7 34-10 28 2 32 8 7 12-6 7Z',K,2);
   at(-3,3,gap,1,()=>{
    cut('M-4-3L14 3 35-2 27 7 4 10-5 4Z',red,2.8);
    cut('M0 2L13 5 29 1 23 6 5 8Z',O,0);
    cut('M4 0L8-5 10 2 13 3 16-4 19 2 29-7 26 3 8 5Z',D,1.45);
    hinge(-2,0,5)
   });
   cut('M-6-12L15-7 37-13 32-4 10 0-4-4Z',body,2.5);
   line('M3-9L16-6 32-10',hi,2);
   for(let j=0;j<4;j++)at(4+7*j,-4+(j===1?1:-j*.6),-.12,.95,()=>cut(j===3&&long?'M0 0L6-2 2 17-1 12Z':'M-1 0L5-1 3 7Z',j%2?P:D,1.1));
  })
 }
 function snake1434(){
  const scale='#242323',slate='#48413a',burnish='#d79946';
  const flow=.8*v+gait*1.6*u;
  // Vòng đuôi phía sau và mũi đuôi bọc sắt.
  at(17+u*1.9,76,.055*v-.16*load+.2*punch,1,()=>{
   cut('M9 7C-26 7-28-18-11-27C-15-21-12-17-12-14C-10-5 6-10 14-8Z',scale,3.2);
   cut('M-20-15L-16-25-6-34-8-21-14-11Z',body,2.5);
   line('M-18-16L-13-23-8-29',P,1.5);
   line('M-14-3L-9-12M-8 0L-4-9',O,2)
  });
  at(54+3*gait*u,79,0,1,()=>{
   cut('M-50 3C-54-17-27-27 5-23C30-22 55-13 51 1C46 17-9 9-25 9Z',scale,3.6);
   cut('M-44-3Q-32-19-3-17L19-15Q-1-12-13-7L-30-1Z',slate,0);
   line('M-44-4Q-29-22 2-20M16-20L26-18',D,1.8);
   line('M-38-10L-29-5-26 7M-24-17L-17-9-15 6M-8-20L-2-14',K,2.3);
   cut('M-28-16L-20-20-10-9-8 3-16 5-19-6Z',body,2.1);bolt(-20,-13,2.3)
  });
  // Cổ xoắn chữ S, trụ vào vòng đuôi.
  at(57+flow,61,-.03*v-.12*load+.17*punch,1,()=>{
   cut('M-25-46Q-33-23-8-9C10 2 18 7-3 19L18 26C45 5 32-13 14-25L1-44Z',scale,3.7);
   cut('M-14-39L2-40Q6-29 22-15Q35-4 28 9L19 18 7 14Q19 2 3-9Q-13-19-14-39Z',body,2.1);
   cut('M-10-28L0-33 15-19 8-13-3-19ZM12-11L20-15 27-6 18-4ZM20 0L28-3 27 5 20 10Z',P,0);
   line('M-7-13L8-13 16-22M7-4L18-4 27-10M12 5L22 3 31-3M9 13L21 12 28 8',K,2.1);
   line('M-15-14L-3-5 6 5',slate,2.5)
  });
  // Mang bành mở cùng đốt cổ.
  at(52+flow-7*load+16*punch,39+1.4*v+9*load-4*punch+5*spent,.034*u-.22*load+.27*punch+.09*spent,1,()=>{
   at(-3,-5,.08*v-.12*load+.17*punch,1+.065*load-.075*punch,()=>{
    cut('M10-19Q-13-37-35-31L-29-27Q-46-26-51-12L-45-13-51-3-48 13-43 10-41 21-31 27-30 22-19 28-6 22 9 24 5 15Z',scale,3.5);
    cut('M6-16Q-11-31-29-28L-22-23-38-21-45-12-39-12-45-3-41 8-35 5-33 15-24 19-23 14-9 22 5 19Z',R,2);
    for(let j=0;j<6;j++)at(1,-6,j*.327-.49,1-.045*j,()=>{
     cut('M0-3Q-29-3-47 5L-35 7-29 4-9 3 0 6Z',j%2?O:body,1.9);
     line('M-40 4Q-27 0-13 0',j%2?D:burnish,1.6)
    });
    cut('M13-19C-22-22-28 0-7 19L13 27-1 11C-9 1-4-11 13-11Z',body,2.4);
    line('M5-17Q-24-12-11 9L-6 16',P,2);
    hinge(-13,0,4.4)
   });
   cut('M-8-25L13-19 21-12Q1-3 20 12L23 16 14 22-6 9-15-4Z',scale,2.2);
   cut('M1-17L18-12 13-5 14 4 22 13 14 19-1 8-6-4Z',D,1.8);
   line('M-6-8L3-4 15-10M-4 0L4 4 15-2M1 9L12 12 17 6',K,2.2);
   // Mở hàm và thè lưỡi theo đà vồ.
   at(6,-18,.038*v-.095*load+.085*punch,1,()=>{
    cut('M4-4L40-5 46 1 16 3 29 21 13 16Z',K,2.5);
    at(11,1,.05*v+.32*load-.31*punch+.18*spent,1,()=>{
     cut('M-4-5Q8 7 30 16L24 23 14 22 5 16Z',scale,2.8);
     cut('M0 1L29 16 18 17 8 12Z',red,1.6);
     line('M8 15L17 20 23 20',D,2);
     cut('M23 15L29 7 28 16Z',W,1.35)
    });
    at(27,13,.087*u-.135*load+.062*punch,1-.25*load+.06*punch,()=>{
     cut('M-4-2Q10-4 20 7Q25 13 30 11L44 6 37 13 31 15 43 23Q30 22 20 14Q10 3-4 3Z','#c03822',1.3);
     line('M6 1Q15 3 19 9','#ff6435',1.4)
    });
    cut('M43-2L53 0Q52 11 46 18Q47 9 41 4Z',D,2);
    cut('M30-2L41 0Q42 11 34 22Q36 9 29 4Z',W,2.1);
    cut('M-18-25L-1-19-5-25 14-17 25-16 36-12 46-12 55-4 53 3 32 1 18 3 9 11 1 5-13 4-5-2-17-10-7-11Z',scale,3.2);
    cut('M-15-22L1-16 22-12 30-7 8-10 2-6Z',body,1.7);
    cut('M7-9L18-7 34-10 43-8 49-5 35-3 14 0Z',K,1.1);
    at(25,-6,.23,1.13,()=>{
     flex(1-.48*blink-.2*load+.13*punch,()=>{
      cut('M-12-4Q-5 9 9 2L12-3 4-2Z','#ffbe30',1.2);
      cut('M0-4L1.6 0 0 4-1.6 0Z',K,0);disk(-4,0,1,W,0)
     })
    });
    cut('M-4-19L4-14 17-15 36-10 28-7 13-9Z',burnish,2);
    line('M8-14L18-13 27-10',P,1.5);
    line('M14 2L30-1 40 0 52 1',D,1.8);
    line('M45-5L49-4',K,2.5);
    cut('M-7-8L8-6 14-2 7 5 1 2Z',body,1.8);hinge(6,-2,3.6)
   })
  });
  at(59+1.3*u*gait,86,.02*v,1,()=>{
   cut('M-52-6C-42-20-24-10-6-6Q11-2 25-10Q41-20 44-29C58-20 62 0 42 9Q18 20-7 12Q-31 7-43 13Q-57 6-52-6Z',scale,3.6);
   cut('M-49-3Q-42-11-25-7L-10-3Q8 4 27-4L37-10 29 1Q12 12-13 4Q-33-3-46 4Z',slate,0);
   line('M-49-2Q-42-14-17-6M-3-4Q25 4 40-17L44-23',D,2.1);
   line('M-42-9L-36-3-39 9M-28-8L-22-2-26 7M-14-4L-9 4-11 9M1-2L6 5 6 12M20-5L28 1 32 10M38-16L46-11 52-5',K,2);
   cut('M9-3L17-4 22 4 21 13 12 14 14 6Z',body,2.1);
   line('M13-1L17 5 16 11',burnish,1.5);bolt(17,6,2.4);
   cut('M37-17L43-25 52-20 56-12 53-5 48-12Z',body,2);
   line('M43-20L49-16 53-10',burnish,2)
  })
 }

 function reaper1434(){
  // Both hands ride the shaft. Brace on the back foot before the blade
  // comes through. The trailing hem follows the last shoulder turn.
  const night='#2a2431',violet='#655567',edge='#ae8891';
  const rise=1.9*v-2.4*gait*Math.abs(v)-5*load+5*punch+3*spent;
  const X=60+lunge-7*punch+gait*u*2,Y=49+rise;
  const angle=.24+.035*u-.43*load+.7*punch+.18*spent;
  const handX=X+35-3*load+2*punch,handY=Y+5-4*load-4*punch;
  const px=handX+Math.sin(angle)*14,py=handY-Math.cos(angle)*14;
  const qx=handX-Math.sin(angle)*5,qy=handY+Math.cos(angle)*5;
  at(X,Y,.027*u-.11*load+.14*punch,1,()=>{
   // Back skirt, torn pennants and the sweep of the long overcoat.
   at(-11,5,.073*u+.11*gait+.15*punch,1,()=>{
    cut('M9-13Q-20-21-48-10L-34-8L-55 5L-46 5L-53 16Q-38 7-9 13Z',body,3.3);
    cut('M-49 1L-29-8L-34-10Q-16-16-4-11L-20-8Z',hi,0)
   });
   at(-14,8,.082*v+.15*gait-.08*load+.1*punch,1,()=>{
    cut('M19-14Q-13-6-44 9L-31 8L-51 28L-41 24L-46 34L-22 23L-31 34L1 26Z',night,3.3);
    cut('M-45 22L-13 2L-20 12L4 2L-27 20L-24 14Z',violet,0)
   });
   cut('M-18-9L9-16L23-8L18 9L26 34L19 30L23 49L4 42L-9 50L-5 34L-37 44L-26 30L-45 36L-26 11Z',night,3.8);
   cut('M-4 4L15 3L18 41L10 33L9 39L3 37L7 17L-1 27Z',violet,0);
   cut('M-1-4L-9 32L-24 38L-14 21L-34 30L-17-4Z',body,2.5);
   cut('M-10 12L-27 25L-16 8Z',hi,0);
   cut('M4 0L9 1L1 34L-5 42L-1 26Z',D,2);
   line('M-15 25L-21 32M8 13L12 28',K,1.5);
   // Hood folds forward over an unbroken black mask, with one green slit.
   at(5,-11,.038*v-.13*load+.19*punch,1,()=>{
    cut('M-19 10L-10-10L-19-15L8-22L20-17L28-8L22-8L18 7L8 14Z',violet,3.2);
    cut('M-11-14L9-20L18-16L5-16L-7-7L-2-12Z',hi,0);
    cut('M-6 6L1-9L13-15L22-9L17 8L10 14Z',K,2.7);
    line('M-7 4L1-10L13-16L22-10',D,1.8);
    at(12,-3,.24,.9,()=>flex(1-.45*blink-.16*load+.12*punch,()=>{
     cut('M-10-3Q0-8 9-4Q3 8-10-3Z',fire,0);
     cut('M2-5L5-2L2 3L0-2Z',K,0);disk(-3,-3,1.4,W,0)
    }));
    cut('M-18 1L-9-2L7 12L17 10L6 18L-18 7Z',body,2.1)
   });
   // Bone pauldron and brass fulcrum.
   at(-16,-5,.041*u+.14*load-.1*punch,1,()=>{
    for(let j=0;j<3;j++)at(-12+8*j,1-1.8*j,.1*j-.2,.94-.12*j,()=>{
     cut('M-3-4L5-5Q0 5 1 18Q-6 10-3-4Z',D,2.2);
     line('M-1 1L-1 9',P,1.7)
    });
    cut('M-27 5Q-8-16 10-8L19 1L13 7Q-1-6-27 5Z',D,3.1);
    cut('M-20 1Q-6-10 7-7L10-4Q1-7-20 1Z',P,0);
    hinge(10,2,5.5)
   })
  });
  hose('M'+(X+11)+' '+(Y+2)+'L'+(X+21)+' '+(Y+7)+'L'+px+' '+py,5,D);
  at(handX,handY,angle,1,()=>{
   hose('M0-46V39',4.4,S);
   cut('M-4 28L4 28L0 44Z',D,2.1);
   // Counterhook and a broken cutting edge framing the head.
   cut('M-94 3Q-76-36-42-46L-25-46L-27-50L-6-52L8-49L19-36L5-39L-2-34L-14-38L-35-35L-39-38L-42-33Q-69-25-94 3Z',D,3.4);
   cut('M-85-7Q-56-38-9-42L-13-39L-35-36L-39-39L-43-34Q-66-28-85-7Z',W,0);
   line('M-62-33L-57-31L-55-28M-31-42L-25-42',S,1.6);
   etch(-22,-49,.14,3,6);
   cut('M-10-51L0-56L10-47L5-35L0-26L-5-37Z',S,2.7);
   hinge(0,-44,6);
   cut('M-3-28L4-29L3-24L-4-23Z',D,1.8);
   cut('M-6-17L0-20L5-16L4-10L-3-9L-7-13Z',D,2.2);
   line('M-4-16H3M-5-13H3',K,1.4)
  });
  // Forward sleeve pivots at the gilded clasp. Keep its cuff on the shaft.
  const dx=qx-(X-5),dy=qy-(Y-1);
  at(X-5,Y-1,Math.atan2(dy,dx),Math.hypot(dx,dy)/40,()=>{
   cut('M-1-5L13 0L24-5L30 7L18 26L17 17L6 23L8 13L-2 5Z',body,3);
   cut('M4 1L12 3L21 0L12 8Z',hi,0);
   cut('M14 4L31-8L40-4L40 2L22 6L15 10Z',D,2.7);
   line('M24 2L34-3',S,1.65);
   cut('M35-5L40-7L45-4L46 1L42 6L35 4Z',P,2.4);
   line('M39-3L44-2M38 0L44 1M38 3L43 4',K,1.45);
   hinge(0,0,5)
  })
 }

 // Sao Băng · sao tám mũi vỡ vỏ. Vành sao xoay quanh một mắt cố định.
 function meteor1434(){
  const r=.09*v-.67*load+.49*punch-.1*spent;
  const x=66+2*u+1.8*gait*v+lunge*.84,y=51+v*2+gait*3*u+5*load-5*punch;
  const coal='#322021',ash='#73251b',hot='#e34720',flash='#ffb32f';
  at(x,y,0,1,()=>{
   // Ba dải mảnh vỡ cùng hướng bay, trễ pha so với tâm.
   at(-20,-17,.07*v+.11*load-.1*punch,1,()=>{
    cut('M12 8L-29-1-20-7-52-18-28-20-37-34-3-23Z',ash,2.6);
    cut('M-6-6L-46-16-24-15-18-12-25-23 2-16Z',hot,0);
    cut('M8-2L-18-14-11-13-27-25-14-20-24-43 5-24Z',K,2.2);
    cut('M-12-21L-19-37-2-23 1-12Z',O,0);
    line('M-12-19L-4-12M-33-15L-18-10',flash,1.6)
   });
   at(-38,-9,.09*u-.1*load,1+gait*.09,()=>{
    cut('M-29-6L-17-7-3-1-10 1Z',red,2);cut('M-13-22L-24-28-12-28-5-20Z',O,1.9);
    cut('M-21 12L-12 6 1 8-11 12Z',hot,1.8)
   });
   at(0,0,r,1,()=>{
    // Vành giáp tán đinh. Không xoay nhãn cầu.
    for(let j=0;j<8;j++)at(0,0,j*Math.PI/4+.19,1,()=>{
     const long=j%2===0;
     at(0,-18-2.8*load+1.5*punch,.06*u,1,()=>{
      cut(long?'M-14-2L-8-16 0-37 5-21 6-15 14-4 3 3Z':'M-13-5L-7-13 1-31 12-6 7 0Z',j%3?coal:ash,3.1);
      cut(long?'M-10-7L-1-29 1-14-3-17-1-8Z':'M-10-6L1-21-2-9Z',j%2?O:hot,0);
      line(long?'M-8-12L0-31':'M-6-11L0-26',long?P:D,1.5);
      line('M3-14L9-6',red,1.7)
     })
    });
    disk(0,0,30,split,2.9);disk(0,0,26,K,1.6);
    for(let j=0;j<6;j++)at(0,0,j*Math.PI/3,.93,()=>{
     cut('M-17-22L-10-32 7-32 15-28 10-23-6-23Z',j%2?S:O,2.1);
     line('M-12-28L-8-31 5-31',D,1.7);bolt(-6,-27,2.1)
    });
   });
   at(.8,0,-.39+.055*u,1,()=>{
    flex(1-.42*blink-.2*load+.05*punch,()=>{
     cut('M-26 0Q-5-33 26-4Q14 14-4 15Q-21 13-26 0Z',hot,2.6);
     cut('M-22-1Q-8-20 19-8Q4-7-2 11Q-14 11-22-1Z',flash,0);
     cut('M-23-2Q-18-6-7-10L-13 0-18 3Z',P,0);
     at(3+u*2,0,.22,1,()=>{
      cut('M-1-16C-8-7-8 4 0 14Q10 0-1-16Z',K,1.5);
      disk(-4,-7,2.5,W,0)
     });
     line('M-18 5L-9 7M14-5L20-5M12 6L17 3',ash,1.3);
     line('M-24-3Q-6-25 24-8',K,3.6)
    })
   })
  })
 }

 // Mồm Cống. Hai nửa hàm sập quanh trục van phía sau. Các ống
 // hợp thành chân đế để cả khối giữ nguyên điểm chạm khi ngửa cổ.
 function sewer1434(){
  const sludge='#38432b',moss='#777844',wine='#571d19',flame='#e64923';
  const x=42+.5*lunge+1.7*gait*u,y=56+nod+.7*dip;
  for(const s of [-1,1]){
   at(52+25*s,76,s*.12+.04*v,.92,()=>{
    hose('M3-5C38-15 45-1 27 10Q18 17 38 17',6,sludge);
    at(11,5,s*.16*u+.27*load-.09*punch,1,()=>{
     cut('M-14 8L-4-4Q13-12 24 5L33 13 22 10 24 16 8 11-4 17-16 15Z',sludge,3.2);
     line('M-10 7Q3-6 15 3',moss,2);etch(8,6,.13,3,6)
    })
   },s)
  }
  at(x,y,.04*v-.15*load+.095*punch,1,()=>{
   // Song sắt cong và hai ống xả.
   at(-6,-17,-.16-.15*load,1.04,()=>{
    valve(-15,-7,-.37,.93);valve(12,-11,.08,1);
    disk(0,0,28,S,3.7);disk(0,0,23,K,2.8);
    for(let i=-2;i<=2;i++)line('M'+(i*8)+' '+(-21+1.62*i*i)+'v30',O,3.7);
    line('M-22-11Q-1-38 21-11',D,1.8);
    bolt(-24,-4,3);bolt(-7,-24,2.7)
   });
   hose('M-19 23C-55-18-17-17-33-39',6,sludge);
   hose('M-13 26C-44-7-23-19-7-18',7,moss);
   cut('M-26 15L-27-7-13-23Q21-40 60-20L38-11 23 3Q36 19 61 22L38 34 0 35Z',sludge,3.6);
   cut('M-5-5Q13-35 54-21L48-14 24-4 27 9 58 25 19 32 2 20Z',wine,3.1);
   cut('M8-2Q17-21 49-23L28-11 20 2 23 12 13 14Z',K,0);
   // Lưỡi chẻ neo ở vòm họng.
   at(12,7,.07*v-.08*load-.24*punch,1,()=>{
    cut('M0 3Q17 5 31-4T62-1L50-3 57 4Q45-2 36 6L24 18 6 22Z','#a63325',2.6);
    line('M9 9Q17 7 33-2',flame,2.6)
   });
   at(0,9,.046*u+.115*load-.22*punch,1,()=>{
    cut('M-9-2Q12 12 36 11L74 4 66 19 41 30 9 27-11 12Z',sludge,3.2);
    cut('M-1 2Q30 23 73 6L66 13 38 21 12 18Z',moss,0);
    for(let i=0;i<7;i++)at(12+i*8.6,10+3*Math.sin(i*.71),.22-i*.066,i===6||i===2?1.14:.8,()=>{
     cut('M-4 2L-1-9 5-14 3-4 5 3Z',D,1.9);
     line('M-1-2L2-9',W,1.35)
    });
    line('M1 14Q35 34 65 17',moss,2.2);bolt(22,21,3);bolt(49,21,3)
   });
   at(-2,-5,-.11-.04*u-.14*load+.39*punch,1,()=>{
    cut('M-20 13Q-10-25 25-34L44-34 39-30Q63-30 78-14L73-13 80-2 61-9Q33-16 8 10L-5 16Z',sludge,3.6);
    cut('M-13 3Q4-31 36-31L25-25 48-26 63-17 36-21 13-14Z',moss,0);
    cut('M4 1Q32-26 71-12L67-7 48-9 16 3Z',wine,2.4);
    for(let j=0;j<7;j++)at(12+9.4*j,-2-9*Math.sin(j*.43),.13-j*.047,j===2||j===6?1.23:.85,()=>{
     cut('M-5-3L4-2Q0 3 3 16Q-3 12-5-3Z',P,1.9);
     cut('M-4-1L0 1 1 12-3 6Z',O,0)
    });
    hose('M-6 4Q29-28 75-10',4,sludge);
    line('M20-11Q32-17 54-16',D,1.65);
    for(let i=0;i<4;i++)at(36-12*i,-23+3.8*i+1*i*i,-.18,1-i*.109,()=>{
     disk(0,0,7,red,2.4);disk(0,0,4.8,flame,1.45);
     disk(1,-.6,2.4+1.05*load,'#ffcd54',0);disk(2,-1.75,1.2,W,0)
    })
   });
   at(-13,10,.1*u+.28*load-.3*punch,1,()=>{
    cut('M-2-17L12-10 19 5 8 20-8 21-16 9-12-9Z',S,3.3);
    disk(0,2,12,K,2.8);disk(0,2,9,red,1.9);
    line('M-8 2H8M0-6V10',D,2.8);hinge(0,2,4.6)
   });
   hose('M-23 14Q-44 6-34-9Q-26-18-21-8',4,sludge);
   hose('M-17 21Q-8 34 14 29T34 36',4,sludge)
  })
 }

 // Hoa Huyết. Chân rễ giữ đất, đài hoa rướn một nhịp trước khi cắn.
 function flower1434(){
  const stem='#464527',vein='#938044',blood='#a12b1c',rose='#dc4926',umber='#541d17';
  const x=60+2*u+1.8*v*gait+lunge,y=45+1.6*v+dip+1.3*gait*u;
  for(const s of [-1,1]){
   at(59+s*12,64,.08*u*s+.16*load,.91,()=>{
    cut('M-7 1L13-4 36-2 47 8 36 5 22 13 11 27 12 16-5 22Z',stem,3.3);
    at(31,6,-.24+s*.21*v+.33*load-.36*punch+.24*gait*s*u,1,()=>{
     cut('M-9-6L11-5 23 5 31 30 20 16 10 14 8 6-8 4Z',stem,3.1);
     cut('M11 0Q29 10 29 28L18 14 14 12Z',D,2.3);
     line('M-4-4L9-3 16 1',vein,2.1);hinge(4,1,4)
    });
    at(9,14,-.14+.27*gait*s*u-.12*s*v,1,()=>{
     cut('M-3-6L14-2 20 11 15 25 11 13 4 12-7 7Z',B,3);
     cut('M12 3L18 9 15 23 13 12 9 9Z',P,1.8);
     line('M-3 0L7 1',O,2)
    })
   },s)
  }
  at(x,y,.045*v-.21*load+.14*punch,1,()=>{
   // Hai tầng cánh không đều, xoắn ngược vào lõi.
   for(let j=0;j<7;j++){
    const a=j*.8976+.21;
    at(0,0,a+.04*u,.94-.16*Math.cos(a+Math.PI/2),()=>{
     at(0,-12,.13*u+.32*load-.16*punch,.99,()=>{
      cut('M-13 1Q-27-16-10-29L-3-30 3-38 8-30Q22-25 16-6L9-7 2 4Z',umber,3.1);
      cut('M-12-6Q-16-19 2-34L3-25 12-24 5-16-3-15Z',blood,0);
      line('M-13-12Q-11-21-3-24',O,1.8)
     })
    })
   }
   for(let j=0;j<6;j++){
    const a=j*1.0472-.16;
    at(0,0,a+.027*v,1+.09*Math.sin(2*a)-.04*Math.cos(a*3),()=>{
     at(0,-16,.06*u+.37*load-.22*punch,1-.09*load,()=>{
      cut('M-14 1C-26-9-18-26-10-30L-11-23Q-3-37 14-35L22-28 13-28 18-17 10-6 0 4Z',blood,3.2);
      cut('M-14-4Q-13-21 9-32L1-22 13-22 4-17 8-14Z',rose,0);
      cut('M-14-1L-5-7 2-20 4-13 14-19 6-3Z',umber,0);
      cut('M3-31Q17-39 27-27Q16-31 10-24Z',D,1.8);
      line('M7-31Q16-35 21-30',P,1.5);line('M-12-9L-6-20-8-14',P,1.35);
      etch(-14,-15,.18,3,6)
     })
    })
   }
   disk(0,1,26,umber,2.8);disk(0,1,23,K,1.3);
   for(let j=0;j<12;j++)at(0,1,j*Math.PI/6+.06*u-.46*load+.51*punch,1,()=>{
    at(0,-21,.15*u+.15*load-.3*punch,.95,()=>{
     cut('M-5-3Q-1-6 3-4Q0 4 6 12Q-4 8-5-3Z',j%3?P:D,1.55);
     line('M-4-3L-1 3',O,1.2)
    })
   });
   eye(2,1,8+3*load-2*punch,-.37,'#ff7135')
  })
 }

 function hound(){
  const cat=m==='cat',lion=m==='lion',pipe=m==='pipe',tiger=m==='clock';
  const x=52+lunge,y=53+dip+nod;
  // Échine et queue : les deux sections de câble suivent le bassin en retard.
  at(x-27,y-2,-.25+.34*u-.45*load+.14*punch,1,()=>{
   hose('M5 3Q-16 3-16-19',cat?5:7,pipe?O:split);
   at(-16,-17,-.49+.43*v,.96,()=>{
    if(cat||tiger){hose('M0 0Q-10-33 18-31Q33-23 18-17',4.5,body);spike(20,-16,2.93,.62,hi)}
    else{cut('M-3 3L-9-7-6-25 4-16 6-3Z',body,2.6);line('M-5-17L1-5',hi,2.4)}
    hinge(0,0,4)
   })
  });
  shank(x-17,y+4,23,86,Math.PI,1,true);
  shank(x+23,y+1,84,87,0,-1,true);
  at(x,y,turn,1,()=>{
   cut('M-33 6L-28-14-6-16 14-28 41-20 35 12 20 16 9 8-17 15Z',shade,3.8);
   cut('M-32-4L-23-18-3-19 13-28 32-24 23-12-4-5-15-9Z',body,2.5);
   cut('M-27-12L-21-18-3-18 13-26 26-24 17-19-7-13Z',hi,0);
   for(let i=0;i<4;i++)at(-13+8*i,-6-i*1.6,-.38+i*.07,.82,()=>{
    cut('M-3-7L3-8 1 1 7 13 0 10-5 0Z',i%2?S:O,1.8);line('M-2-4L-1 4',D,1.5)
   });
   if(pipe){valve(-16,-13,-.82,.95);valve(-1,-17,-.48,1.11)}
   else if(tiger){wheel(-6,-10,1.15);line('M-8-21L-6-10 1-6',P,2)}
   else for(let i=0;i<(cat?2:4);i++)spike(-17+i*10,-16-i*2,-.93,.54+i*.09,i%2?D:body);
   if(lion)for(let i=-3;i<=3;i++)spike(24,0,1.08*i,1.45,hi);
   hinge(-22,1,7);hinge(22,-5,8)
  });
  shank(x-19,y+4,31,91,0,1,false);
  shank(x+22,y,78,91,Math.PI,-1,false);
  if(lion)return at(85-14*load+14*punch,46+4*u+9*load-6*punch+6*spent,.08*v-.31*load+.25*punch,.96,()=>{
   for(let j=0;j<10;j++)spike(Math.cos(j*.63)*23,Math.sin(j*.63)*22,j*.63+1.3,.75,hi);
   cut('M-24-8L-30-33-6-19 12-33 16-7 31-5 23 20-12 24-26 8Z',body,3.9);
   cut('M-22-6L-25-23-10-11 15-4 0 8-21 10Z',B,1);
   eye(0,-4,11,.25);grin(4,15+2*v,-.06,.92,6);
   bolt(-18,7);line('M-20-17L-9-9 8-7',P,1.9);
    eye(-13,-10,11,.43);eye(12,-13,13,-.5);
    spike(1,-21,-.32,.87);disk(2,1,6,R);ribs(-14,34,.08,.96,5)
  });
  // Crâne basculant, cou en soufflet, gueule indépendante.
  at(77+lunge,43+dip+nod+2*u,turn*1.4+.035*u,1,()=>{
   cut('M-15-2L-15-24-3-18 4-14 22-16 32-3 18 14-6 16Z',split,3);
   if(cat){spike(-7,-15,-.38,1.17,hi);spike(17,-13,.45,1.12,body)}
   else {cut('M-14-7L-26-31-4-21 5-8Z',body);line('M-20-24L-8-13',P,2)}
   if(tiger)for(let j=0;j<4;j++)spike(-10,j*7-14,-1.75+.32*j,1.14,hi);
   cut('M-16-9L-3-22 19-17 33-4 40-3 32 5 1 10Z',body,3.4);
   cut('M-13-10L-2-20 17-16 25-8 10-12Z',hi,0);
   cut('M-6-3L2-12 26-7 19 4 1 5Z',K,1);
   eye(11,-4,10,.19);hinge(-9,3,5);
   fangJaw(7,13,-.08,cat?.72:1,tiger);
   if(cat)line('M22 5L44-1M21 8L41 12M8 7L-17 8',D,1.5);
   if(pipe)valve(-16,-6,-.92,.8);
   if(tiger)line('M2-18L3-11M12-16L14-11',K,2.8)
  })
 }
 function crab(){
  const armor=m==='armor',hook=m==='hook'||m==='bin',mouth=m==='mouth',classic=armor||id==='crawler';
  const x=58+lunge*.7,y=53+dip+nod,fork=id==='cua-kim-sat';
  for(let s of [-1,1]){
   if(hook)shank(x+s*18,y,57+s*41,81,s>0?0:Math.PI,s,true,true);
   else leg(59+s*21,64+v*s*4,-s*.16,1.02,s);
   shank(x+s*11,y+4,60+s*17,86,s>0?Math.PI:0,s,true,true)
  }
  if(classic)at(59-5*load+8*punch,53+2*v+9*load-9*punch+4*spent,.04*v-.16*load+.16*punch,1,()=>{
   if(armor){valve(-22,-15,-.36,.92);valve(16,-20,.43,.76)}
   else for(let i=-2;i<=2;i++)spike(13*i,-15+Math.abs(i)*5,i*.41,.88,hi);
   cut('M-37 7Q-42-25-6-30L21-24 39-9 38 14 9 26-27 21Z',B,3.7);
   cut('M-39-2Q-22-45 12-33L36-19 43-4 16-11-4-1-26-6Z',body,3.5);
   line('M-34-6Q-19-29-6-29L5-26',hi,3.1);etch(7,-28,.24,8,10);
    eye(-9,-7,10,.29);eye(14,-9,12,-.28);grin(4,13,.03,.99,7);
   if(armor){cut('M-42-4L-19-29-3-38 26-34 40-10 14-15-11-11Z',hi);etch(-9,-29,0,11,10);bolt(19,-23)}
   if(id==='gac'){
    cut('M-36-28L-21-44 24-39 46-18 23-25 0-21Z',S);
    line('M-21-9L-13 19M24-11L17 16M-3-9L1 17',O,4)
   }
  });
  else at(x,y,turn*.84,1,()=>{
   cut('M-36-5L-24-22 1-29 34-14 39 2 27 22-9 23-31 9Z',shade,3.8);
   cut('M-36-6L-25-28-5-36 24-28 39-10 6-5-16 3Z',body,3.5);
   cut('M-34-8L-23-26-2-34 24-27-8-22-14-10Z',hi,0);
   cut('M-28-4L-10-24 15-21 31-14 1-15-8-4Z',split,1.55);
   if(mouth){
    for(let j=0;j<3;j++)spike(j*12-15,-24-Math.sin(j+1)*3,j*.45-.92,.56+j*.11,j===1?D:body);
   }
   if(m==='bin'){valve(-21,-20,-.45,.79);valve(12,-22,.24,.69)}
   if(id==='rac81')at(-26,-25,-.24-.61*load+.16*u,1,()=>{
    cut('M-12 0L-5-12 18-16 49-11 62-3 52 0Z',S,3);line('M-5-6L53-7',D,2);
    hose('M12-12L19-21 35-18 36-11',3)
   });
   if(id==='banh-mi-rang'){cut('M-43 4Q-44-22-14-34Q17-45 42-14L-1-6Z',hi);line('M-28-23L-17-15M-13-30L0-18M3-33L17-21',S,3)}
   at(-2,0,.13*v-.28*load,1,()=>{
    if(mouth){
     disk(24,10,20,O,3);disk(24,10,16,K);at(24,10,rot+load*.4-punch*.6,1,()=>{
      for(let j=0;j<10;j++)at(0,0,j*.628,.42,()=>spike(2,34,0,1.1))
     });disk(24,10,5,fire,1);eye(-5,-6,12);
    }else{
     eye(-7,-5,10,.35);eye(16,-7,11,-.31);
     at(3,13,.08+.09*breathe,.87,()=>grin(1,0,0,1,7))
    }
   });
   if(id==='ghe-mat-den')cut('M-32-4L-26-36 21-46 31-8 22-5 16-34-17-29-19-2Z',red);
  });
  for(const s of [-1,1]){
   shank(x+19*s,y+2,58+35*s,91,s>0?.35:Math.PI+.35,s,false,true);
   if(hook)at(x+s*25,y+1,s*(.22*v-.7*load+.55*punch),.88,()=>{
    hose('M0 0L17 12 29-5',6,S);hinge(16,11,4);
    at(28,-5,-.25+.19*v,1,()=>{
     cut('M-5 8L-10-12-1-36 5-10 12-2 3 9Z',fork?O:body);
     at(3,-1,.56*load-.27*punch+.1*v,1,()=>cut('M-1 1L12-28 18-10 9 2Z',hi));
     hinge(0,0,5)
    })
   },s)
  }
 }
 function wing(){
  const fly=m==='fly',bat=m==='bat',halo=m==='halo';
  const sweep=(fly?.53:.74)*v-.58*load+.59*punch+gait*.09*u;
  const lift=2*u+nod+dip;
  for(const s of [-1,1])at(60+s*8,46+lift,s*(sweep-.11),.92,()=>{
   if(fly){
    for(let i=0;i<2;i++)at(0,0,i*(.66+.24*u),1,()=>{
     cut('M0 0Q12-47 43-51L55-40 44-18 17-4Z','#a5985b',2.4);
     cut('M2-2L43-47 52-40 44-29 13-3Z','#d4c787',0);
     line('M2-2L43-46M22-22L27-41M26-25L47-33',S,1.7)
    })
   }else{
    cut('M-5 2L13-17 25-26 32-22 21 9 5 26Z',body,3);
    cut('M3 2L24-21 16 11 6 19Z',split,1);
    at(25,-21,.41*u-.46*load+.5*punch,.98,()=>{
     cut('M-3-4L15-13 40-9 33-1 37 25 26 15 13 37 9 25-8 31Z',body,3);
     cut('M3 0L29-6 21 15 14 29 11 13-3 21Z',shade,1.5);
     line('M-1-2L15-10 34-8M2 1L24 12M0 2L11 22',hi,2.2);
     if(halo)for(let j=0;j<3;j++)spike(14+j*8,9-j*4,2.77,1.3-j*.17,D);
     if(bat)spike(5,-3,-.68,.62,D);
     hinge(0,0,4.7)
    })
   }
  },s);
  at(60+5*punch,51+lift,.09*u-.14*load+.19*punch,.97,()=>{
   if(m==='shard'||m==='kite'){
    cut('M0-43L31-6 1 42-33-8Z',hi,4);cut('M0-35L-23-5 1 31 18-9Z',B);
    line('M-12-9L0-3-7 21M21-4L8 4 13 19',D,1.5);
    for(let i=-1;i<=1;i+=2)at(0,35,i*.5+.34*v,1,()=>hose('M0 0Q15 7 13 18',2),i)
   }else{
    cut('M-19-17L-6-28 15-25 24-5 18 20 1 38-19 12Z',B,3.4);
    cut('M-16-11L-6-26 11-22-3-18-13 2Z',body,0);
    if(bat){
     for(let s of [-1,1])at(12*s,-16,s*(.21+.15*u),1,()=>{
      cut('M-4 4L-7-19 9-31 8-5Z',O);line('M0-5L4-20',S,2.5)
     },s);
     for(let j=0;j<3;j++)line('M-10 '+(20+4*j)+'l'+(18-2*j)+' 1',O,2)
    }else if(fly){
     for(let s of [-1,1])at(8*s,-6,s*.33,1,()=>{eye(1,-4,12);hose('M0-9L1-21 11-29',2.5,O)},s);
     at(0,2,.36*u-.76*load+.43*punch,1,()=>{hose('M0 0L6 21 2 31',5,O);spike(2,24,3.05,.97,D)})
    }
   }
   if(halo){
    at(0,-33,.21*u,1,()=>{disk(0,0,26,O,2.3,6);disk(0,0,21,K,0,3);line('M-21-2L16-5',P,1.8)});
    ribs(-13,25,0,.93,5);for(let i=-1;i<=1;i+=2)spike(i*18,18,Math.PI+i*.31,.89)
   }
   if(m==='shard')for(let i=-1;i<=1;i+=2)at(i*(39+14*load-14*punch),8+12*punch,i*(.33-.9*load+1.34*punch),.89,()=>{
    cut('M-10-19L9-31 12 2-2 30Z',hi);line('M4-20L1 9',P,3)
   });
   if(!fly){eye(1,-4,16,.09);grin(2,14+4*load,0,.6,5)}
  })
 }
 // Hổn tạp thiết bị của khu bến và băng đêm. Mỗi khớp gắn vào mốc trên bản vẽ.
 function scooter(){
  const tilt=-.27*load+.15*punch,hop=2*nod+3*spent;
  for(const s of [-1,1])at(56+34*s,78+hop*(s>0?.4:.2),0,1,()=>{
   wheel(0,0,s<0?.97:1.12);
   cut('M-20-12Q-9-29 16-16L19-9Q-5-20-20-6Z',body,2.6);
   line('M0 1L-9-27',K,7);line('M0 1L-9-27',O,3)
  });
  at(54+lunge*.4,50+hop,tilt,1,()=>{
   cut('M-41-5L-7-23 36-13 51 5 25 20-7 20-40 11Z',body,3.8);
   cut('M-43-5L-32-28-12-17 8-28 30-20 17-6-18 2Z',split,3);
   line('M-36-3L-16-10 2-13M-3 13L18 15 35 7',hi,3.4);
   at(-36,-7,.13*v,.95,()=>{
    valve(-3,3,-.93,1.29);valve(4,-1,-.42,1.04)
   });
   ribs(-24,2,-.1,.75);hinge(4,3,8);
   at(27,0,.14*v-.2*load,1,()=>{
    cut('M-16 0L-17-23-5-30 15-27 30-9 22 2Z',body,3.3);
    line('M-15-21L6-28 16-22',hi,2.9);
    fangJaw(1,1,0,.89);eye(10,-14,11);
    hose('M-14-14Q-6-50 25-38',3,S);disk(24,-38,6,P,2);
    line('M-11-18L-18-34-26-34',D,2)
   })
  })
 }
 function sentinel(){
  // Móc câu gập đuôi thành một ống sống. Quán tính của đầu trễ hơn cuống.
  for(let i=0;i<10;i++){
   const r=i/9,a=r*3.94+1.01;
   at(61+30*Math.cos(a)+v*(6-4*r)+r*lunge,52+35*Math.sin(a)+r*dip,1.43+a+.11*u,.51+.59*r,()=>{
    cut('M-15-6L-4-13 11-9 15 2 8 9-9 8Z',i%2?split:body,2.4);
    line('M-10-7L-3-10 8-7',i%2?S:hi,2.2);
    spike(-3,-6,-.91,.68,body);hinge(4,2,4)
   })
  }
  at(81+2*v+lunge,34+dip+3*u,.08*u-.24*load+.25*punch,1,()=>{
   cut('M-24-11L-12-22 6-22 23-8 16 12 0 29-17 8Z',D,3.4);
   cut('M-21-11L-10-21 6-20 16-12-5-14-8 13Z',P,0);
   cut('M-16-6L-6-12 7-6 12 12 3 9-5 21Z',K,2.6);
   eye(-1,-1,9,.25);hinge(-17,2,4);
   at(8,12,.16*u-.62*load+.47*punch,1,()=>cut('M-5 1L6-5 4 19-8 25-2 15Z',O))
  })
 }
 function hand(){
  // Phần cổ tay xoáy theo làn khói. Năm ngón gập từ xa đến gần.
  at(55+lunge,44+dip+nod,.1*u+.15*load+.21*punch,1,()=>{
   for(let j=3;j>=0;j--)at(-9+j*5,-6-j*6,rot*.46+j*.41,1,()=>{
    disk(0,0,30-j*3,j%2?red:body,2,16-j*2);
    line('M-19-1Q-2-13 14-4L2 1',j%2?hi:O,2.5)
   });
   for(let j=-2;j<=2;j++)at(j*12,7-Math.abs(j)*3,-j*.31+.083*j*v,1-Math.abs(j)*.115,()=>{
    cut('M-9-5L9-8 6 21-5 26Z',patina,2.9);line('M-4-4L-3 18',D,2.1);
    at(0,20,j*(.13*u+.38*load-.19*punch),1,()=>{
     cut('M-6-2L6-6 7 12 0 31-3 13Z',body,2.9);
     line('M3 0L3 13 0 23',hi,2);hinge(0,0,4.9)
    })
   });
   cut('M-32-5L-22-23 8-29 31-14 30 8 6 19-19 14Z',shade,3.7);
   line('M-23-5L-14-18 6-22M-14 9L6 13 24 2',O,2.2);
   eye(0,-3,17,-.15,'#fa5e35')
  })
 }
 function deck(){
  at(60+lunge*.7,52+nod+dip,turn*.7,1,()=>{
    for(const s of [-1,1])at(38*s,10,s*(.18+.25*v-.44*load),1,()=>{
     cut('M-6-7L8-4-1 11 5 19-10 35-4 19-8 11Z',D);line('M-4 6L3 0M-5 20L0 15',red,2.5)
    },s);
    at(0,-19,.17*v-.3*load,1,()=>{
     hose('M-29 8C-52-42 23-21 11-39Q57-38 20-6Q11 5-4 3Q-31-6-3-18T17 2',4.1,O);
     line('M-3-31L-19-22 3-11',P,1.5)
    });
    cut('M-43-14L-27-27 39-20 48-9 42 21-21 25-44 13Z',patina,3.6);
    cut('M-43-14L-27-26 39-20 47-11-24-5Z',hi,1.6);
    cut('M-23-4L43-10 40 19-20 22Z',shade,2.4);
    for(const j of [-1,1])wheel(-4+8*j,7,.47);
    eye(26,4,13,-.12);hinge(-32,0,6);
    for(const s of [-1,1])shank(15*s,20,23*s,40,s>0?0:Math.PI,s,false,true)
  })
 }
 function jelly(){
  // Ống áp lực lệch pha với buồng hơi.

  const cap=m==='cap',hood=m==='hood'||m==='net',radio=m==='radio';
  for(let i=-2;i<=2;i++){
   const x=60+i*8,h=(i%2?39:35)+5*Math.sin(i)*u+3*punch;
   hose('M'+x+' 50q'+(i*(13+5*load-6*punch)+8*v)+' 13 '+(i*(9-8*load+5*punch)+7*u)+' 24t'+(12*v-i*3)+' '+(h-22),i===0?6:3.5,i%2?hi:body)
  }
  at(60-5*load+6*punch,40+v*4-8*load+7*punch+6*spent,.09*u-.2*load+.28*punch,1,()=>{
   if(m==='cup'){
    for(const side of [-1,1])at(side*17,-1,side*(-.8*load+1.15*punch+.18*u),1,()=>{
     hose('M-2 0Q28-14 30 13Q32 32 15 25',4.8,red);
     hinge(25,0,3.8)
    },side)
   }
   if(cap||hood){
    cut('M-43 11Q-39-31 6-31Q40-28 44 11L29 7 16 16-5 11-25 19Z',body,3.8);
    line('M-36 3Q-26-26 9-27',hi,4);
    if(cap){
     cut('M-37 3L-21-20 1-29 16-24 8-6 1 13-23 18Z',patina,1.5);
     for(let j=0;j<3;j++)at(-20+j*16,-19-j%2*5,(j-1)*.48+.16*v,1,()=>{hose('M0 1L0-9',3);disk(0,-10,4+j%2,D,1.65)})
    }
    if(id==='foe-nhieu'){
     for(let i=-1;i<=1;i+=2)hose('M'+i*29+' -3q'+i*12+' 32 '+i*19+' 49',3);
     cut('M-29-14L-18-28-10-21 3-39 19-22 29-19 22-10Z',hi)
    }
    if(hood){if(m==='hood'){cut('M-44 12L-24-15 4-38 36-17 50 12 14-6-27 7Z',hi,3);line('M-31 4L-10-22 6-29',D,2)}cut('M-29 13L-24-9 0-17 26-10 31 11 4 24Z',B);etch(-20,-21,.16,8)}
   }else{
    if(m==='cup')at(9,-17,.15*v+.14*load,.97,()=>hose('M0 0L9-13 26-16',5,D));
    if(radio||m==='lantern'){valve(7,-13,.46,.8);valve(-6,-13,-.7,.84)}
    cut('M-31-20L29-25 25 18-18 27Z',body,4);
    cut('M-31-20L-14-13-10 21-20 23Z',B,1);etch(-6,-19,0,8,6);bolt(21,-16);bolt(-22,-14);
    if(m==='can'){cut('M-32-20L-25-29 25-32 32-24 19-18-19-15Z',patina);disk(4,-25,10,S,2,4);line('M-27-8L-22 11',D,2.1)}
    if(m==='cup'){cut('M-36-21L-33-28 29-31 35-22 14-18-33-15Z',P,2.8);line('M-23-9L-14 17M-18-11L-14-2',D,1.5)}
    if(radio){line('M-20-19L-30-35M-17-20L-6-33',P,2);disk(-29,-35,4,fire)}
   }
   eye(2,1,cap?18:14,.04);grin(3,20,.02,.68,6);
   if(id==='loa81')for(let i=-1;i<=1;i+=2)at(i*19,-2,-.45*i,1,()=>{
    cut('M0-6L29-20 27 15 0 5Z',hi);disk(27,-2,7,K,2,17);disk(28,-2,4,fire,0,8)
   },i);
   if(m==='net')line('M-30 24L19 45 34 17M29 28L-14 42-29 25M-4 28L-31 46M9 33L22 54',D,1.4)
  })
 }
 function snail(){
  const fish=m==='fish'||m==='fins';
  if(fish)at(24+7*load,51+8*v*live,.2*v+.75*load-.74*punch+.12*gait*v,1,()=>cut('M8 2L-23-33-14 6-22 36 16 14Z',hi));
  else{
   cut('M2 91L18 70 40 63 76 59 105 90 88 95 34 96Z',split);
   for(let j=0;j<5;j++)at(18+j*17+3.2*gait*(j%2?u:-u),88+(j%2?1:-1)*3*gait*v,.06*(j-2),1,()=>{
    cut('M-11 5L-7-9 2-12 12-1 7 6-4 8Z',j%2?body:S,2.3);line('M-6-6L4-9',D,1.9)
   })
  }
  at(46-6*load+4*punch,49+3*u+9*load-4*punch,.04*v-.27*load+.18*punch,1,()=>{
   if(fish){
    for(let i=0;i<5;i++)spike(4+i*6,-16,-.6,.86,hi);
    cut('M-27-2Q7-41 47-17L42 22 18 31-27 10Z',body);
    ribs(-8,-3,0,1.2);valve(16,-15,-.4,1);
    if(m==='fish'){
     spike(-2,-23,-.88,1.27,hi);
     hose('M-19-8Q-19-44 19-41L6-34',3);
     spike(-17,13,-2.49,1.19,hi)
    }
   }else{
    cut('M-39-5L-20-32 5-39 29-27 39-2 26 28 0 38-33 25Z',body,3.6);
    cut('M-34-8L-17-31 4-36 19-29-9-25-30 5Z',hi,0);
    disk(-3,0,29,split,3);
    for(let j=0;j<8;j++)at(-3,0,.785*j,.95,()=>line('M-4-32L3-35',O,2.6));
    hose('M13 26C-32 42-41-16-7-23C29-32 24 17 1 14Q-19 9 0-5',6,hi);
    bolt(-1,-3,6);etch(-30,-20,.45,7,11);
    if(m==='needle'){valve(-15,-24,-.55,.84);spike(-30,-9,-1.03,.78,hi)}
    if(m==='face'){eye(3,-3,19,-.24);line('M-15-8L-5-21 12-21',D,2)}
   }
  });
  at(82-12*load+13*punch,59+v*4-10*load+4*punch+6*spent,.08*v-.39*load+.28*punch,1,()=>{
   if(fish){
    hose('M12-8Q50-30 20-51',3);disk(20,-51,5,fire);
    hose('M23 3Q48 16 19 31',3);
    cut('M-15-22Q24-35 34 3L10 24-24 15Z',body);eye(5,-7,12);grin(9,12,-.16,.89)
   }else{
    hose('M-7 25Q-19-12-3-35',15);
    for(let j=0;j<4;j++)line('M-17 '+(j*8-21)+'l12 2',O,2);
    at(-9,-16,.18*u+.35*load,.95,()=>{hose('M0 1L3-15',5);eye(3,-17,12)});
    if(m!=='face')at(-4,-8,-.11*u,.93,()=>{hose('M0 0L13-17',4);eye(14,-18,9)});
    valve(0,6,1.8,m==='needle'?1.37:1.18);
    at(26-6*load+4*punch,10,.05*v,1,()=>{
     if(m==='needle'){cut('M-7-9L29-1 0 7-7 6Z',D);line('M-2-3L20-1',W,2)}
     else{disk(0,0,15,O,2.5);disk(1,0,11,B);disk(4,-2,4+2*v+3*load,fire)}
    });
   }
  })
 }
 function bloom(){
  const iris=m==='iris',furnace=m==='furnace'||m==='drain'||m==='stove';
  for(let i=-2;i<=2;i++)hose('M60 62q'+(i*(25+5*load))+' 9 '+(i*(23-7*load)+7*u)+' 32',5);
  at(60,49+3*u-9*load+8*punch,.046*v-.24*load+.18*punch,1,()=>{
   for(let i=0;i<9;i++)at(0,0,i*.698+u*.11+load*1.9-.58*punch,1-.22*load+.2*punch,()=>{
    if(furnace)valve(0,-19,.12,.91);
    else {cut('M-5-18Q-24-35 1-47L14-33 7-16Z',body);line('M-4-24L2-42',hi,3);etch(-4,-36,0,4)}
   });
   disk(0,0,35,S,3);disk(0,0,31,K,1.5);
   for(let i=0;i<13;i++)at(0,0,i*.483-.06*v-.9*load+.65*punch,.88,()=>{
    if(!iris)cut('M-7-34L6-32 1-'+(13+3*v+i%3*4)+'Z',i%2?D:P,1);
    bolt(0,-37,2)
   });
   if(furnace){
    for(let i=-1;i<=1;i++)eye(i*16,-24+Math.abs(i)*3,i?8:11,i*.32);
    for(let i=-1;i<=1;i+=2)at(i*27,18,i*-.42,.8,()=>ribs(-5,-3,0,.92),i);
    hose('M-18 40Q-59 23-45-12T-16-27',3.3);
    hose('M17 37Q67 22 40-24',3.2);
   }
   eye(1,0,iris?26-9*load+6*punch:10+2*v+6*load,.07);
   if(iris)for(let i=-1;i<2;i++)eye(i*18,28-3*Math.abs(i),8);
   if(m==='stove')spike(0,-26,0,.99,hi)
  })
 }
 function tower(){
  const big=m==='shrine',pole=m==='pole';
  for(let s of [-1,1]){
   shank(60+s*12+lunge*.5,61+nod+dip,60+s*20,91,s<0?0:Math.PI,s,s<0);
   // Shrine, forge and pole enemies ratchet their shoulders independently.
   at(60+s*(30+5*load),46+s*3*v-14*load+14*punch+6*spent,
       .11*u+s*(-1.32*load+.72*punch+.21*gait*v+.09*breathe),s===1?1:.92,()=>{
    hose('M-9-8L13-4 18 17',7);hinge(13,-4,6);
    if(m==='anchor')cut('M9 20L25 5 24 30-6 38 9 26Z',D);
    else if(m==='hammer'&&s>0)cut('M-6 1L25-5 28 24 0 33Z',hi);
    else{cut('M4 12L23 8 27 31 10 38 0 30Z',S);ribs(8,18,-.1,.54)}
   },s)
  }
  at(60-6*load+6*punch,46+v*2-6*load+11*punch+3*spent,.05*u-.15*load+.23*punch,1,()=>{
   if(pole||m==='charge'||m==='fuse'){
    hose('M-36-13L-35-32 33-35 34-9',6);
    hose('M-35-29Q-26-7 4-38T29-14',3);
    for(const i of [-1,1])valve(i*26,-20,-.21*i,.84)
   }else{valve(-13,-11,-.46,1);valve(14,-14,.24,1)}
   cut('M-32-24L26-28 33 10 13 37-19 31-29 13Z',body,4);
   cut('M-29-21L-17-10-10 28-22 21Z',B,1.7);etch(-14,-19,-.21,11);
   if(big){
    cut('M-45-31L-32-29-4-42 31-32 48-39 28-16-32-13Z',B);
    line('M-37-27L-2-38 29-29 40-33',P,2.4);
    for(let j=-3;j<=3;j++)line('M'+j*8+' -29l4 11',O,2.1);
    eye(-10,-4,12,.29);eye(15,-6,12,-.29)
   }
   else eye(3,-4,15);
   grin(1,18,.05,.91);bolt(-23,-7);bolt(24,2);
   if(m==='charge')cut('M-19-9L-8-12-15-3-8-5-22 16-17 3-25 5Z',P,1.7);
   if(m==='fuse')hose('M19-9Q44-19 37-38',4);
   if(m==='pot'){
    cut('M-40-23L46-30 31-10-28-11Z',hi);
    line('M-33-19L39-23',P,2.5);
    if(id==='com-suon-quy'){cut('M-24-22L-16-34 0-41 21-37 28-25Z',D);line('M-11-32L10-35M3-30L21-30',red,3)}
    else{hose('M-26-16L-42-28-35-44',3.7,D);disk(-34,-42,7,S)}
    for(let i=0;i<3;i++)hose('M'+(i*13-12)+' -24q-9 -5 1 -10t-2 -12',2.5,D)
   }
   if(m==='kiln')for(let i=-1;i<=1;i++)spike(i*10,-18,i*.4,1.1,hi)
  })
 }
 function cart(){
  const pot=m==='pot';
  for(let sign of [-1,1]){
   if(m==='claw')shank(62+sign*19,63+nod,61+sign*33,89,sign<0?0:Math.PI,sign,false,true);
   else wheel(60+sign*28,80,1)
  }
  at(58-8*load+11*punch,50+v*2-9*load+6*punch,.03*v-.28*load+.15*punch,1,()=>{
   if(m==='stalk'||m==='root')for(let i=-1;i<=1;i++)hose('M-24-8L'+(-24+i*10)+' -42',5);
   if(m==='horn')at(20,-25,.41+.29*u-.52*load,1,()=>{cut('M-5 6L-7-13-14-22 14-22 7-12 4 6Z',O);disk(0,-22,14,K,2,5);disk(0,-22,10,D,0,2)});
   if(id==='hu-tieu'){hose('M-6-26L-3-44 27-45 31-24',5,patina);disk(10,-44,18,D,2.3,4)}
   if(id==='nuoc-sam')spike(33,-24,.63,1.03,hi);
   if(pot||m==='pipe')valve(-31,-12,-.36,1);
   cut('M-40-26L42-20 38 17 21 28-36 21Z',body,4);
   cut('M-46-17L-29-39 17-35 49-14 22-17-3-12Z',hi,3);
   for(let j=-3;j<=3;j++)line('M'+j*9+' -32l4 14',S,2.8);
   cut('M-37-13L-13-12-11 20-31 17Z',B,2);ribs(-30,1,.1,.69);
   eye(13,-4,12);grin(13,15,.07,.95,7);bolt(33,-2);
   if(m==='root')hose('M-21 0Q-62-3-46 32',4);
   if(m==='pipe')wheel(-23,20,1.33);
   if(m==='stalk')for(let i=0;i<3;i++)wheel(-24+i*14,17,.48);
   if(m==='claw')for(const side of [-1,1])at(side*(42-8*load+7*punch),-2,side*(v*.18+.61*load-.42*punch),.74,()=>{
    cut('M-5 29L-6 3-12-9 9-33 6-12 22-21 14-1 3 6 4 27Z',hi);bolt(0,2)
   },side)
  })
 }
 function coil(){
  const cent=m==='millipede';
  for(let i=0;i<14;i++){
   const ang=i/13*6.3,k=i/13;
   const x=60+Math.cos(ang*1.4+1.2+gait*v*.34)*(32+5*load-5*punch)+u*4
       +k*(live?5*(Math.sin(ang)*u-Math.cos(ang)*v)-9*load+13*punch:0),
       y=88-i*(4.7-.82*load+.52*punch)+3*k*spent;
   at(x,y,Math.sin(ang)*.15,1,()=>{
    if(cent)for(const s of [-1,1])at(11*s,0,s*.5*(i%2?v:u),.7,()=>cut('M0 0L16-7 30 14 15 1 0 6Z',O,2),s);
    cut('M-17-6L-7-14 12-11 19 0 9 12-12 11Z',i%2?B:body,2.5);
    line('M-15 4L-3 7 12 4',hi,2);bolt(9,-2);
    if(!i)eye(0,1,8)
   })
  }
  at(76+u*5-17*load+16*punch,30+v*3+9*load-8*punch+7*spent,.13*u-.27*load+.38*punch,1,()=>{
   if(m==='twin'){valve(-16,-10,-.95,1);valve(11,-9,.58,.96);ribs(-16,9,.12,.94,4)}
   if(m==='hood')cut('M-4 26Q-58-39 4-24Q50-30 16 22Z',body);
   if(cent)for(const s of [-1,1])hose('M0 0Q'+s*25+' -34 '+s*37+' -20',3.6);
   cut('M-26-13L-6-19 25-11 33 6 6 24-17 13Z',body,3.5);
   eye(-7,-4,10,.35);eye(15,-5,10,-.38);
   grin(5,12,.02,.85);
   for(const i of [-1,1])spike(4+17*i,14,3.14+i*.29,.88)
  })
 }
 function veil(){
  at(58-9*load+10*punch,38+2*u-8*load+7*punch,.07*v-.25*load+.29*punch,1,()=>{
   if(m==='scythe')at(29,16,.12*breathe-1.15*load+.86*punch,1-.16*(punch+load),()=>at(-29,-16,0,1,()=>{hose('M29 50L38-26',4);cut('M-4-30L42-33 65-4Q34-25-4-19Z',D)}));
   cut('M-14-20L6-33 25-13 21 6 35 45 4 37-7 57-23 40-42 52-25 12Z',body,3.5);
   cut('M-9-15L12-21 22-9 14 12-10 10-17 1Z',K);eye(7,-7,10);grin(4,6,.08,.57);
   ribs(-11,23,.12,.86);
   at(11,20,.27*v-.78*load+.7*punch,.91,()=>{
    hose('M-2 0L20-10',7,body);hinge(18,-8,5);
    at(19,-9,.31*u+.54*load-.69*punch,1,()=>{
     hose('M0 0L18 12',5,D);for(let i=0;i<3;i++)spike(18,10,1.71+i*.39,.66,i===1?P:O)
    })
   });
   for(let j=-1;j<=1;j++)at(-14+j*14,29,.27*v+j*.13,1,()=>cut('M-10 1L3-4 6 13-11 29-4 13Z',j?body:split,2));
   if(id==='z3'){valve(-18,-12,-.94,.94);cut('M-14-15L-8-32 14-39 26-19Z',S)}
   else if(m==='hat'||m==='helm')cut('M-34-9L1-35 36-13Z',m==='hat'?D:hi);
   etch(-28,28,.13,6,15)
  })
 }
 if(id==='snake')snake1434();
 else if(id==='reaper')reaper1434();
 else if(id==='meteor')meteor1434();
 else if(id==='boss')sewer1434();
 else if(id==='hoa')flower1434();
 else if(id==='tay-troi')hand();
 else if(id==='may-doi-no')deck();
 else ({engine:scooter,sky:sentinel,dog:hound,bone:crab,kite:wing,float:jelly,slug:snail,petal:bloom,tower,cart,coil,veil})[form]();
 if(pen)return;
 return cv
}
// 13.5 · Khớp thật: mỗi loài được cắt một lần thành các mảnh cứng (thân, chân, hàm, mắt, răng), rồi mỗi khung hình
// chỉ xoay và ghép lại. Mảnh nào đổi hình theo dáng (xúc tu, ống) thì vẽ thẳng. Nét và màu lấy đúng từ bản khắc cũ.
const rigs=new Map(),slots=[],own=new WeakMap(),scrap=new Map();
const perf={ms:0,frame:-1,sum:0,every:1,made:0,rigs:0};
let desk=null;
function samples(){
 const out=[];let k=.37;const q=()=>(k=(k*7.13+.291)%1);
 for(let i=0;i<5;i++)out.push({v:q()*2-1,u:q()*2-1,rot:q()*6,load:q(),punch:q(),spent:q(),gait:q(),breathe:q()*2-1,blink:q()});
 return out;
}
function record(id,P){
 const root={k:'',ch:[]};let cur=root;
 carve(id,P,true,{inside:false,c:null,leaf(k,a){cur.ch.push({k:k+a,ch:[]})},node(k,tf,fn){const n={k,ch:[]},up=cur;up.ch.push(n);cur=n;fn();cur=up}});
 return root;
}
function* build(id){
 const rig={ready:false,cnt:[],end:[],spr:[]};rigs.set(id,rig);
 const logs=samples().map(P=>record(id,P)),K=(largePlate(id)?170:102)/100*1.5;
 yield;
 let n=-1;const jobs=[];
 // Hai dáng khác nhau mà nút vẫn y nguyên thì là phần cứng.
 const walk=list=>{
  const a=list[0];
  if(list.some(x=>x.ch.length!==a.ch.length))throw Error('dáng '+id+' đổi cấu trúc');
  const me=++n;rig.cnt[me]=1;
  const kids=a.ch.map((_,i)=>walk(list.map(x=>x.ch[i])));
  rig.cnt[me]=n-me+1;
  const still=list.every(x=>x.k===a.k)&&kids.every(k=>k.still);
  return {me,still,kids,sig:a.k+'('+kids.map(k=>k.sig).join('|')+')'};
 };
 const top=walk(logs);rig.cnt.shift();
 const group=node=>{
  for(let i=0;i<node.kids.length;i++){
   if(!node.kids[i].still){group(node.kids[i]);continue}
   let j=i;while(j+1<node.kids.length&&node.kids[j+1].still)j++;
   const a=node.kids[i].me-1,b=j+1<node.kids.length?node.kids[j+1].me-2:node.me-1+(node.me?rig.cnt[node.me-1]-1:n);
   jobs.push({a,b,sig:palettes[models.get(id).palette][0]+K+node.kids.slice(i,j+1).map(k=>k.sig).join('/')});i=j;
  }
 };
 group(top);
 for(const {a,b,sig} of jobs){
  if(!scrap.has(sig)){scrap.set(sig,raster(id,a,b,K,rig));yield}
  rig.spr[a]=scrap.get(sig);rig.end[a]=b;
 }
 rig.ready=true;perf.rigs++;
}
function raster(id,a,b,K,rig){
 const S=600;
 if(!desk){desk=document.createElement('canvas');desk.width=desk.height=S}
 const c=desk.getContext('2d',{willReadFrequently:true});c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,S,S);
 c.lineJoin='round';c.lineCap='round';
 const pen={inside:false,c,i:-1,
  leaf(k,q,raw){const i=++pen.i;if(i<a||i>b)return;c.save();c.setTransform(K,0,0,K,S/2,S/2);pen.inside=true;raw();pen.inside=false;c.restore()},
  node(k,tf,fn){const i=++pen.i;if(i<a)return fn();if(i<=b){c.save();c.setTransform(K,0,0,K,S/2,S/2);tf();pen.inside=true;fn();pen.inside=false;c.restore()}pen.i=i+rig.cnt[i]-1}};
 carve(id,{v:0,u:1,rot:0,load:0,punch:0,spent:0,gait:0,breathe:0,blink:0},true,pen);
 const px=new Uint32Array(c.getImageData(0,0,S,S).data.buffer);
 let x0=S,y0=S,x1=-1,y1=-1;
 for(let y=0,i=0;y<S;y++)for(let x=0;x<S;x++,i++)if(px[i]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}
 if(x1<0)return null;
 x0--;y0--;x1+=2;y1+=2;const w=x1-x0,h=y1-y0;
 const im=document.createElement('canvas');im.width=w;im.height=h;im.getContext('2d').drawImage(desk,x0,y0,w,h,0,0,w,h);
 return {im,x:(x0-S/2)/K,y:(y0-S/2)/K,w:w/K,h:h/K};
}
// Cắt dần trong lúc rảnh, mỗi lượt tối đa 4 ms, để vào trận không khựng.
const queue=[];let ticking=0;
function warm(id){
 id=mapKey(id);if(!id||rigs.has(id))return;
 rigs.set(id,{ready:false});queue.push([id,build(id)]);
 if(!ticking)ticking=setTimeout(chop,0);
}
function chop(){
 ticking=0;const t0=performance.now();
 while(queue.length&&performance.now()-t0<4){
  try{if(queue[0][1].next().done)queue.shift()}
  catch(err){rigs.set(queue[0][0],{ready:false,bad:true});queue.shift();if(!perf.err){perf.err=String(err);console.warn('Q444 · Quái dùng dáng cũ',err)}}
 }
 if(queue.length)ticking=setTimeout(chop,12);
}
function play(id,rig,P,c){
 const pen={inside:false,c},{cnt,end,spr}=rig;let i=-1,skip=-1;
 const put=s=>s&&c.drawImage(s.im,s.x,s.y,s.w,s.h);
 pen.leaf=(k,a,raw)=>{i++;if(i<=skip)return;if(end[i]!==undefined){put(spr[i]);skip=end[i];return}pen.inside=true;raw();pen.inside=false};
 pen.node=(k,tf,fn)=>{
  i++;
  if(i<=skip){i+=cnt[i]-1;return}
  if(end[i]!==undefined){put(spr[i]);skip=end[i];i+=cnt[i]-1;return}
  c.save();tf();fn();c.restore();
 };
 carve(id,P,true,pen);
}
// Mỗi con quái giữ một tấm riêng, con chết thì trả lại cho con sau dùng.
// Máy chậm hoặc tạm dừng có thể mất hơn 250 ms cho một khung.
// Cùng đồng hồ với P.tick, không bỏ dáng còn dùng trong mô phỏng.
function stale(s,now,seconds){
 const t=G.Q4J?.state?.clock??(typeof elapsed==='number'?elapsed:null);
 return Number.isFinite(t)&&s.at>=0?t<s.at||t-s.at>seconds:now-s.used>seconds*1000;
}
function slot(e,big,now){
 let s=own.get(e);if(s&&s.e===e&&s.big===big)return s;
 s=slots.find(q=>q.big===big&&(q.e.dead||stale(q,now,.9)));
 if(!s){
  const size=big?170:102,cv=document.createElement('canvas');
  cv.width=Math.ceil(size*1.82);cv.height=Math.ceil(size*1.55);cv.v10Inked=true;
  s={cv,c:cv.getContext('2d'),big,size,no:slots.length};slots.push(s);
 }
 s.e=e;s.at=-1;own.set(e,s);return s;
}
function alive(id,P,e){
 const rig=rigs.get(id);if(!rig){warm(id);return null}
 if(!rig.ready)return null;
 const t0=performance.now(),s=slot(e,largePlate(id),t0);
 s.used=t0;
 if(P.tick!==perf.frame){
  // Máy đuối thì nửa số quái ghép ở khung này, nửa kia khung sau.
  perf.ms+=(perf.sum-perf.ms)*.05;perf.every=perf.ms>5?2:perf.ms<2.5?1:perf.every;perf.sum=0;perf.frame=P.tick;perf.no=(perf.no||0)+1;
 }
 if(s.at===P.tick||s.at>=0&&perf.every>1&&(perf.no+s.no)%2)return s.cv;
 const c=s.c,k=s.size/100;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,s.cv.width,s.cv.height);c.setTransform(k,0,0,k,31*k,32*k);c.lineJoin='round';c.lineCap='round';
 play(id,rig,P,c);s.at=P.tick;perf.made++;perf.sum+=performance.now()-t0;
 return s.cv;
}
// Bản sao dáng cuối cùng của một con vừa bị hạ, cho cú ngã.
function last(e){
 const s=own.get(e);if(!s||s.e!==e||s.at<0||stale(s,performance.now(),.25))return null;
 const cv=document.createElement('canvas');cv.width=s.cv.width;cv.height=s.cv.height;cv.v10Inked=true;cv.getContext('2d').drawImage(s.cv,0,0);
 return {cv,face:s.face};
}
const mapKey=k=>models.has(k)?k:models.has('foe-'+k)?'foe-'+k:k==='zombie64'?'z0':k==='mom'?'boss':null;
function frame(key,n=0){
 const id=mapKey(key);if(!id)return null;
 const tag=id+'#'+n;
 let im=cache.get(tag);
 if(!im){
  im=engrave(id,n);stats.built++;
  if(cache.size>=104)cache.delete(cache.keys().next().value);
  cache.set(tag,im);stats.peak=cache.size;
 }else if(n>=8){cache.delete(tag);cache.set(tag,im)}
 return im
}
function pose(desc,t,x,y,w,h,entity,sheet){
 if(!desc||!['foe','boss'].includes(desc.kind))return;
 if(desc.kind==='foe'&&entity){
  const odd=G.Q15Beasts?.battle(entity,entity.frozen>0?null:(t??G.Q4J?.state?.clock),x,y,w,h);
  if(odd)return odd;
 }
 const key=desc.key,id=mapKey(key);if(!id)return;
 if(id==='meteor'&&!entity)entity=G.Q64Meteor?.state?.entity;
 const phase=entity?.phase||0;
 // Một số lệnh vẽ chỉ truyền quái và bỏ qua tham số t. Dùng nhịp trận cho các lệnh đó.
 const moving=entity&&!entity.dead&&!(entity.frozen>0)&&typeof mode!=='undefined'&&mode==='play';
 const n=(!moving&&t==null)||entity?.frozen>0||reduce?.matches||G.Q4J?.state?.reduce?0:
   G.Q23Beasts?.exposure(entity,id)??(Math.floor(t*(great.has(id)?7:10)+phase*3)&7);
 const P=entity&&n>=8&&G.Q23Beasts?.motion?.(entity),fresh=P&&alive(id,P,entity);
 const im=fresh||frame(id,n),mo=sheet&&G.Q4SG?.MON[id]?.motion;
 const height=mo?h*mo.contentHeight/mo.frameHeight:h;
 const cx=x+w*.5,foot=y+h*(mo?mo.anchorPx[1]/mo.frameHeight:1);
 const left=!!G.Q62Hem?.byId[id]||!!G.Q4SG?.MON[id]||id.startsWith('foe-')||['mieu','tre','ret','guong','nhan'].includes(id);
 const width=height*(n>=8?1.82:1.5);
 stats.drawn++;stats.ids[id]=(stats.ids[id]||0)+1;
 if(fresh){
  const s=own.get(entity);s.left=left;s.face=typeof ctx==='undefined'?1:(ctx.getTransform().a<0?-1:1)*(left?-1:1);
  // Nén, giãn quanh bàn chân: lấy đà, bung đòn, chạm đất.
  // Giữ chân đã đặt trên đất, không co giãn cả hình một lần nữa.
  const fixed=['dog','bone','engine','tower','cart'].includes(models.get(id).form);
  const sx=fixed?1:1+P.squash*.58,sy=fixed?1:1-P.squash*.8;
  return {im,x:cx-width*.5*sx,y:foot-height*1.32*sy-height*(fixed?0:P.bob),w:width*sx,h:height*1.55*sy,left};
 }
 return {im,x:cx-width*.5,y:foot-height*(n>=8?1.32:1.1),w:width,h:height*(n>=8?1.55:1.15),left}
}
G.Q14Beasts=Object.freeze({frame,pose,warm,last,rig:id=>rigs.get(mapKey(id)),draw:(id,P,c)=>play(id,rigs.get(id),P,c),get perf(){return {...perf,slots:slots.length,scraps:scrap.size}},has:id=>!!mapKey(id),ids:[...models.keys()],get stats(){return {...stats}}});
})();

// QUẬN 444 · Mắt Xanh · isolated review cast
// Local projections of the game's rigs in v10-motion, v15-team and v16-moc.
// Loaded once from the host's image table, without game globals or save writes.
(()=>{
 'use strict';
 const files = Object.freeze(Object.fromEntries(
   ['quai','dung','linh','idle','run','wind','attack','hit','down'].map(name => ['mx_cast_'+name,'cast/'+name+'.webp'])
 ));
 const image=(images,key)=>images['mx_cast_'+key];
 const crew=(()=>{
 const tau=Math.PI*2,ease=x=>(x=cap(x),x*x*(3-2*x));
 const lerp=(a,b,t)=>a+(b-a)*t,kick=(a,b,t)=>ease((t-a)/(b-a));
 const gait={
  // ground time, peak heel lift, toe pitch, then [phase, x, dx, lift, pitch]
  run:{plant:.325,rise:47,angle:1.04,swing:[
   [.325,-.5,-1/.325,0,.52],[.448,-.925,-1.07,.43,.98],
   [.552,-.783,3.68,.94,1],[.706,-.11,4.48,1,.48],
   [.813,.373,3.63,.76,.01],[.927,.602,0,.37,-.16],[1,.5,-1/.325,0,-.145]
  ]},
  walk:{plant:.56,rise:12,angle:.56,swing:[
   [.56,-.5,-1/.56,0,.76],[.613,-.565,0,.4,.94],
   [.75,-.211,4.39,1,.42],[.899,.423,3.26,.58,-.19],
   [.966,.534,0,.27,-.34],[1,.5,-1/.56,0,-.32]
  ]}
 };
 const weights=[1,.83,.82,1.05,.68,.83];
 const lean=[.16,.103,.1,.19,.068,.107];
 function pose(m){

  const run=m.move==='run',walk=m.move==='walk';
  if(!run&&!walk)m.run=0;
  if((run||walk)&&m.run){
   const w=m.i??0,r=m.run,step=m.phase*2*tau;
   const load=Math.cos(step-1.41),pitch=Math.sin(step-.68);
   const weight=(weights[w]??1)*(m.evo&&w===0?1.05:1);
   // Lowest pelvis follows impact by a tenth of a stride. At a walk the
   // pelvis instead rises above the support leg as the free foot passes.
   m.axis=r*(3+1.65*pitch);
   m.sink=r*(walk?5.5+weight*4.2*Math.cos(step-.5):
      6+weight*(12.4*load+1.4*Math.sin(2*step-1.2)));
   m.tilt=r*((lean[w]??.145)+(walk?.011:.024)*pitch)*(walk?.42:1);
   m.striding=true;
  }else if(m.move==='attack'){
   const k=m.k;
   m.planted=true;
   m.snap=kick(.18,.35,k)*(1-kick(.45,.83,k));
   m.wind=kick(0,.17,k)*(1-kick(.17,.35,k));
   m.settle=kick(.45,.72,k)*(1-kick(.72,1,k));
   m.act=.47+.53*kick(0,.18,k)*(1-kick(.75,1,k));
   const force=m.i?-.25:m.step===2?.77:1;
   m.axis=(-12*m.wind+(m.step===1?26:20)*m.snap)*force;
   m.tilt=.052-.119*m.wind+force*(m.step===2?-.079:.15)*m.snap;
   m.sink=6+(m.step===2?17:8)*m.wind+(m.step===2?-8:6)*m.snap+4*m.settle;
   m.stance=.64;
  }
 }
 function stepFoot(m,j,hy,heel,tip,thick){
  const side=j?1:-1,walk=m.move==='walk',g=walk?gait.walk:gait.run;
  const r=cap(m.run),q=(m.phase+.5*j)%1,cycle=q/g.plant;
  const distance=400*(m.stride??(walk?.22:.34));
  let xFoot=.5-cycle,lift=0;
  let pitch=walk?-.32+.32*kick(0,.24,cycle)+.76*kick(.69,1,cycle):
                 -.145+.145*kick(0,.28,cycle)+.52*kick(.56,1,cycle);
  if(q>g.plant){
   const s=g.swing;
   let k=1;while(k<s.length-1&&q>s[k][0])k++;
   const a=s[k-1],b=s[k],len=b[0]-a[0],u=(q-a[0])/len,v=1-u;
   const t=u*u*(3-2*u);
   xFoot=lerp(a[1],b[1],t)+u*v*len*(a[2]*v-b[2]*u);
   lift=g.rise*lerp(a[3],b[3],u);
   pitch=lerp(a[4],b[4],u);
  }
  // Roll about the loaded end of the tread. Hold its floor point until
  // release, then recover under the hips. The cloth of long coats hides
  // the upper thigh, so solve the hidden joint too.
  const hipY=Math.min(hy,285),rest=400-thick-hipY;
  const gaitWeight=m.i===4?.82:m.i===1?.94:1;
  const roll=g.angle*r*pitch,pivot=roll<0?-heel:tip;
  const C=Math.cos(roll),S=Math.sin(roll);
  const x=m.axis+side*(17-7*r)+r*(walk?4.7:9.6)*Math.cos(q*tau+.56);
  const y=hipY+m.sink;
  let X=lerp(side*33,xFoot*distance+side*4,r)+pivot*(1-C)+thick*S;
  let Y=400-thick*C-pivot*S-r*lift*gaitWeight;
  // Protect the short trouser legs from overreaching during flight.
  const free=kick(0,9,lift)*r,d=Math.hypot(X-x,Y-y)||1;
  if(free&&d>1.107*rest){
   const w=lerp(1,1.107*rest/d,free);
   X=x+(X-x)*w;Y=y+(Y-y)*w;
  }
  const dx=X-x,dy=Y-y,L=Math.max(1,Math.hypot(dx,dy));
  const soft=(rest*rest*1.046-L*L)*.25;
  const bend=Math.min(.463*rest,Math.sqrt(27+.5*(soft+Math.sqrt(soft*soft+27000))));
  // Positive (dy,-dx) always bends the knee forward, even in a mirror.
  const midX=x+dx*.51+dy/L*bend,midY=y+dy*.51-dx/L*bend;
  return [x,y,midX,midY,X,Y,roll];
 }
 function brace(m,j,hy,thick){
  const side=j?1:-1, x=m.axis+side*19, y=hy+m.sink;
  const X=side*(m.i?49:61),Y=400-thick;
  const knee=(x+X)/2+(j?21:5)+m.wind*8+m.snap*(j?8:1);
  return [x,y,knee,(y+Y)*.5-(X-x)*.14,X,Y,0];
 }
 function armPose(m,j,cx,sy){
  const side=j?1:-1, sx=cx+side*44;
  if(m.striding){
   const walk=m.move==='walk',r=m.run,q=tau*(m.phase+j*.5);
   const pump=Math.cos(q+.34),lag=Math.cos(q-.11);
   const force=(m.evo?.92:1)*r;
   // At near heel strike the near elbow is behind the jacket. Let the
   // hand turn over later instead of translating the whole sleeve.
   const x=sx-(j?.06:.21)*pump*force*(walk?26:56);
   const shoulder=force*((walk?.17:.32)+(walk?.48:.887)*pump-(m.tilt||0));
   const a=x-53*Math.sin(shoulder),b=sy+53*Math.cos(shoulder);
   const forearm=.18+force*((walk?.38:1.11)-(walk?.42:.61)*lag);
   return [x,sy,a,b,a+44*Math.sin(forearm),b+44*Math.cos(forearm)];
  }
  const front=m.step===1?0:1, striking=j===front;
  const wind=m.wind,snap=m.snap,rise=m.step===2;
  const x=sx+(striking?(j?8:48)*snap-11*wind:-12*snap);
  // Both fists guard the rib cage. Only the striking arm opens at contact.
  const a=x+(j?8:1)-(striking?24*wind:14*snap),b=sy+51;
  const A=a+38+(striking?-14*wind:0), B=sy+9+(striking?wind*23:12*snap);
  if(!striking)return [x,sy,a,b,A,B];
  return [x,sy,lerp(a,x+(rise?51:60),snap),lerp(b,sy+(rise?1:8),snap),
      lerp(A,x+(rise?78:117),snap),lerp(B,sy+(rise?-56:-8),snap)];
 }

 const TAU=2*Math.PI,{sin,cos}=Math,cap=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>(x=cap(x),x*x*(3-2*x)),mix=(x,y,a)=>x+(y-x)*a;
 const beat=(t,a,b,d)=>smooth((t-a)/(b-a))*smooth((d-t)/(d-b));

 // x,y is the source origin in the artist's registration sheet, bx the belt centre.
 // Artwork extracted losslessly at native resolution, including thin antenna & bowstring.
 const forms=[
 null,
 {name:'quai',x:304,y:11,bx:455,by:319,neck:[451,149],trouser:'#392d28',lining:'#48332d',
  legs:[[423,336,410,406,401,460,351,435],[482,334,485,405,471,460,435,544]],
  head:[302,0,556,0,560,164,510,167,481,167,447,158,401,144,380,142,340,151,293,144],
  collar:[362,141,399,140,457,157,492,165,520,194,512,237,518,277,499,317,481,338,404,332,390,281,394,222,352,207],
  flap:[290,162,375,145,400,159,361,204,351,223,329,291,293,291],
  shoulder:[388,205],elbow:[378,270],wrist:[388,320],
  upper:[336,221,354,185,385,173,409,177,434,195,417,252,404,271,391,278,354,261],
  lower:[343,264,365,250,388,254,405,274,407,308,396,326,354,337],
  fist:[349,332,383,316,404,320,418,341,413,361,392,373,357,362],
  thigh:[[399,348,417,322,467,325,436,421,376,422,364,382],[466,326,510,318,505,372,516,407,497,432,448,430,436,404]],
  shins:[[363,398,391,383,436,395,430,436,418,472,371,470,356,432],[448,384,509,380,508,424,495,471,447,467,434,423]],
  shoe:[[368,439,420,441,422,471,435,488,435,520,349,520,347,471],[443,443,492,439,501,466,546,480,548,520,435,519,436,466]]},
 {name:'dung',x:583,y:21,bx:714,by:324,neck:[719,149],trouser:'#63482c',lining:'#503425',
  legs:[[687,340,677,418,665,463,626,708],[739,339,747,411,736,461,708,807]],
  head:[600,8,814,6,819,155,782,163,759,170,732,167,689,150,674,151,617,154,599,148],
  collar:[659,151,687,145,741,162,759,174,789,222,776,278,765,331,701,344,648,344,626,256],
  pack:[566,148,671,149,699,177,667,210,638,301,644,330,673,340,656,372,568,356],
  lens:[622,277,638,242,652,250,674,257,715,265,744,243,747,221,795,221,835,235,837,327,773,320,756,303,657,317],
  sleeve:[627,244,649,195,663,188,690,190,707,205,694,250,686,272,665,296,632,288],
  thigh:[[645,325,716,327,709,384,686,442,639,443,629,389],[716,327,787,326,778,402,767,420,741,429,716,422,701,401]],
  shins:[[640,395,700,390,712,407,687,472,644,471,630,425],[715,409,744,392,765,403,774,420,763,470,712,471,707,424]],
  shoe:[[642,443,689,443,695,475,706,490,709,519,622,519,623,478,639,467],[710,444,759,441,767,465,810,485,811,519,707,520]]},
 {name:'linh',x:875,y:26,bx:990,by:323,neck:[999,146],trouser:'#30332c',lining:'#253433',
  legs:[[969,336,951,417,947,464,903,985],[1010,335,1016,418,1011,465,985,1078]],
  head:[877,0,1093,0,1091,156,1079,162,1071,204,1050,204,1048,159,1015,154,982,143,973,151,968,164,940,160,906,119,866,113],
  collar:[934,152,970,149,995,142,1026,177,1045,198,1060,226,1045,264,1052,329,984,333,938,308,930,239],
  pack:[862,111,897,113,911,132,953,174,955,216,939,273,919,271,868,200],
  bow:[1047,199,1084,152,1139,184,1138,422,1040,422,1049,357,1063,316,1049,308,1048,275,1058,257],
  sleeve:[905,252,914,227,937,192,955,189,974,201,984,229,970,278,934,305,919,300],
  forearm:[927,298,949,284,960,283,998,301,1017,307,1033,329,1012,347,990,332,940,314],
  thigh:[[936,318,999,321,987,390,969,427,944,439,919,425,915,372],[998,319,1050,325,1049,377,1033,425,1000,437,980,414]],
  shins:[[928,392,987,399,984,426,964,468,914,465,907,436],[992,410,1016,397,1033,408,1046,435,1028,469,990,468,984,422]],
  shoe:[[915,445,970,448,972,479,989,488,985,519,905,519,902,480],[984,448,1031,441,1035,466,1079,487,1082,519,986,520]]}
 ];
 const clip=(c,pts)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let j=2;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);c.closePath()};
 function cut(r,poly){
  const a=poly.filter((_,i)=>!(i&1)),b=poly.filter((_,i)=>i&1);
  const x=Math.min(...a),y=Math.min(...b),cv=document.createElement('canvas');
  cv.width=Math.max(...a)-x;cv.height=Math.max(...b)-y;cv.v10Inked=true;
  const g=cv.getContext('2d');g.translate(-x,-y);clip(g,poly);g.clip();g.drawImage(r.im,r.x,r.y);
  return {cv,x,y};
 }
 function prepare(r){
  const p={};for(const key of ['head','collar','flap','upper','lower','fist','pack','lens','sleeve','bow','forearm']){
   if(r[key])p[key]=cut(r,r[key]);
  }
  for(const key of ['thigh','shins','shoe'])p[key]=r[key].map(q=>cut(r,q));
  // Under the source hands, draw only the occluded strip of garment. Otherwise
  // the still shutter hand would appear a second time when the camera is raised.
  function mend(part,shape,color,texture){
   const c=part.cv.getContext('2d');c.save();c.setTransform(1,0,0,1,-part.x,-part.y);
   clip(c,shape);c.clip();c.clearRect(part.x,part.y,part.cv.width,part.cv.height);
   if(color){
    c.fillStyle=color;c.fillRect(part.x,part.y,part.cv.width,part.cv.height);
    if(texture)texture(c);
   }
   c.restore();
  }
  // The two trailing scarves turn behind the shoulder even at rest. Keep an
  // intact copy for still mode and remove the loose ends from the moving cel.
  if(p.flap){
   const X=r.x+r.im.naturalWidth,Y=r.y+r.im.naturalHeight;
   p.rest=cut(r,[r.x,r.y,X,r.y,X,Y,r.x,Y]);
   mend(p.rest,r.name==='duy'?[19,195,75,180,70,201,55,222,42,258,25,271]:
    [289,160,364,147,377,162,350,205,342,226,325,287,294,291],null);
  }
  if(r.name==='dung'){
   const {cloth,light,edge}=r.trim||{};
   mend(p.collar,[610,239,696,228,725,241,741,220,800,217,814,315,614,313],cloth||'#5f3921',c=>{
    if(cloth){c.fillStyle='#19131873';c.fillRect(610,213,210,110)}
    for(let j=0;j<7;j++){
     const x=626+j*26,y=212+j*22;
     line(c,x,217,x+8,317,6,cloth?'#241920a0':'#432714');
     line(c,x+1,217,x+9,317,3,edge||'#b48341');
     line(c,625,y+3,787,y,4,cloth?'#23171bb0':'#3a2819');line(c,625,y,787,y-6,2,light||'#cb9a52');
    }
    for(let j=0;j<19;j++){
     const x=645+(j%3)*43,y=232+(j%7)*11;
     for(let z=0;z<6;z++)line(c,x+3*z,y+3,x+3*z+5,y-4,1,'#261c179e');
    }
    for(let x of [703,758]){
     backing(c,x,212,x+7,312,20,cloth||'#513122');
     line(c,x+4,214,x+11,310,2,edge||'#996443');
     line(c,x-6,264,x+10,261,6,'#211310');
     line(c,x-5,262,x+9,260,2,light||'#c99251');
    }
    line(c,742,214,751,314,7,'#281810');
    line(c,766,276,718,308,6,'#311e16');
    line(c,761,281,722,310,2,'#b57833');
    line(c,778,217,780,263,10,'#160f0c');line(c,780,263,771,318,10,'#160f0c');
    line(c,771,211,773,262,2,'#cb9a52');
    line(c,640,308,780,306,10,'#170e0c');
    line(c,640,311,781,309,4,'#633c22');
   });
   mend(p.collar,[782,200,807,216,792,307,774,318,783,263],null);
   mend(p.pack,[623,230,665,221,669,314,652,323,629,301],'#43291e');
  }
  if(r.name==='linh'){
   const {cloth,light,edge}=r.trim||{};
   p.cuff=cut(r,[928,246,954,243,965,253,968,278,962,287,951,281,928,295,924,286]);
   mend(p.collar,[904,199,936,177,954,189,987,211,980,276,1017,300,1050,309,1041,338,939,337,912,289],cloth||'#263537',c=>{
    if(cloth){c.fillStyle='#19131886';c.fillRect(902,177,150,163)}
    for(let l=0;l<7;l++){
     line(c,938+l*18,188,956+l*18,332,2.5,light?light+'80':'#656456');
     line(c,934,208+l*18,1028,200+l*18,2.5,edge||'#545452');
    }
    backing(c,945,303,1050,227,19,'#68442e');
    line(c,939,315,1044,310,14,'#28201a');line(c,939,310,1040,306,3,'#8d603d');
   });
   mend(p.thigh[0],[932,290,1013,303,1018,348,991,348,937,333],'#343a32');
   mend(p.thigh[1],[981,301,1036,305,1029,345,992,352],'#353832');
   mend(p.bow,[1046,177,1076,185,1053,287,1042,322,1027,319],null);
   // The original string crosses the model. Remove it from the bow and
   // reattach its ends at the rotating nocks before moving the draw hand.
   mend(p.bow,[1071,162,1096,198,1066,287,1041,283],null);
   mend(p.bow,[1037,325,1064,332,1055,390,1043,399],null);
   mend(p.bow,[1043,283,1068,277,1061,312,1042,309],null);
   mend(p.thigh[1],[1042,322,1066,334,1054,390,1036,414,1040,376],null);
   mend(p.collar,[1048,234,1067,231,1069,314,1046,322,1041,305],null);
   mend(p.collar,[948,314,1037,305,1042,317,1015,328,942,336],'#201816',c=>{
    backing(c,947,315,1038,311,17,'#70472d');
    line(c,976,318,1020,316,2,'#a4744d');
   });
   mend(p.pack,[909,221,954,206,954,285,921,287],'#493429');
  }
  // A pocket, belt and buckle overlap both trousers on the flat drawing.
  // Keep only the hem that ought to travel with each leg. Otherwise an
  // adjacent strip of cotton appears in the air at the top of the knee.
  const trouser=r.trouser;
  if(r.name==='duy'){
   mend(p.thigh[0],[64,335,144,335,125,370,89,377],trouser);
   mend(p.thigh[1],[200,329,235,329,235,375,217,378,207,364],trouser);
   mend(p.thigh[1],[142,370,155,364,161,410,159,444,140,444],null);
   mend(p.shoe[1],[145,469,158,469,158,522,145,522],null);
  }
  if(r.name==='quai'){
   mend(p.thigh[0],[364,329,420,321,399,374,367,377],trouser);
   mend(p.thigh[1],[501,308,530,308,526,377,494,375],trouser);
   mend(p.shoe[1],[430,443,440,443,440,522,430,522],null);
   mend(p.shoe[0],[431,443,439,443,439,522,431,522],null);
  }
  if(r.name==='dung'){
   mend(p.thigh[0],[604,300,678,300,660,345,641,375,621,396],null);
   mend(p.thigh[1],[693,342,714,342,723,395,720,427,688,427],null);
   mend(p.thigh[1],[781,318,793,318,797,370,773,366],null);
   mend(p.shins[1],[700,387,713,391,716,425,713,463,700,466],null);
   mend(p.shoe[1],[705,452,712,452,712,519,705,519],null);
  }
  if(r.name==='linh'){
   mend(p.thigh[1],[1028,321,1078,321,1078,426,1024,426,1034,357],null);
   mend(p.thigh[1],[953,322,1001,321,1008,356,984,404,962,407],trouser);
   mend(p.collar,[1023,300,1049,313,1051,339,1026,337],null);
   mend(p.shoe[0],[981,440,995,440,995,519,981,519],null);
   mend(p.shoe[1],[978,440,987,440,987,519,978,519],null);
  }
  r.p=p;
 }
 // Transform separated parts about their authored joints. Use an orthonormal width
 // across each bone, so a compressed step will not fatten a sleeve or trouser leg.
 function link(c,p,x,y,u,v,X,Y,U,V){
  const dx=u-x,dy=v-y,dx2=U-X,dy2=V-Y,d=dx*dx+dy*dy,e=1/Math.sqrt(d*(dx2*dx2+dy2*dy2)||1);
  c.save();c.transform(dx2*dx/d+dy2*dy*e,dy2*dx/d-dx2*dy*e,dx2*dy/d-dy2*dx*e,dy2*dy/d+dx2*dx*e,X,Y);
  c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function part(c,p,x=0,y=0,angle=0,X=x,Y=y){
  if(!angle&&x===X&&y===Y){c.drawImage(p.cv,p.x,p.y);return}
  c.save();c.translate(X,Y);c.rotate(angle);c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function line(c,x,y,u,v,w,color){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineCap='round';c.lineWidth=w;c.strokeStyle=color;c.stroke();
 }
 function backing(c,x,y,a,b,w,col){line(c,x,y,a,b,w,'#171110');line(c,x,y,a,b,w-8,col)}
 function glint(c,x,y,s,color){
  if(s<.012)return;
  c.save();c.translate(x,y);c.scale(s,s);
  clip(c,[-18,0,-4,-3,0,-21,3,-4,16,0,3,3,0,19,-4,4]);
  c.fillStyle=color;c.fill();c.restore()
 }
 function shimmer(c,n,t,strength){
  if(n===1){
   const f=(t+.13)%4.8/.96;
   if(f>1)return;
   c.save();
   // Keep the black centre rib solid as the reflection crosses the visor.
   clip(c,[411,64,433,63,461,88,471,111,426,101,401,83]);
   c.moveTo(445,67);c.lineTo(465,75);c.lineTo(498,109);c.lineTo(480,110);c.closePath();c.clip();
   c.globalAlpha*=sin(f*Math.PI)*.6*strength;c.fillStyle='#edfc98';
   c.translate(385+f*145,81);clip(c,[-13,-34,7,-34,-12,40,-31,40]);c.fill();
   c.fillRect(-5,-34,3,75);c.restore();
  }else if(n===2){
   glint(c,799,264,beat((t+.7)%5.2,.1,.32,.8)*strength,'#a2e7e9');
  }else if(n===3){
   for(let j=0;j<3;j++)glint(c,889+j*18,154-j*9,beat((t+1.15-j*.15)%6,.26,.56,.92)*strength*.7,'#c9ecfe');
  }
 }
 // 10.17. Pose keys measured on the same 400-unit skeleton as the soles.
 // Each contact is [spine degrees, hand height offset, weight over toe, bend].
 // The last column is the turn after contact, in hand units. Move clocks
 // still come from combat: even the slowest wind-up lands at .36.
 const signature=(pull,pace,drive,attack,skill,ult,follow)=>({pull:pull/100,pace,drive,attack,skill,ult,follow});
 const legends=[
  signature(17,1,20,[10,0,20,12],[18,-21,24,15],[-6,-46,26,1],29),
  signature(17,1,20,[0,0,1,6],[6,8,12,14],[-9,-9,6,2],-18),
  signature(17,1,20,[0,0,3,6],[6,2,8,14],[-9,-22,7,1],-16),
  signature(17,1,20,[6,0,6,6],[10,16,12,11],[-6,-28,8,0],-24),
  signature(17,1,18,[4,-6,6,6],[9,21,11,11],[-6,-25,6,2],24),
  signature(17,1,20,[6,0,6,6],[11,12,12,12],[-6,-28,14,0],28)
 ];
 function choreograph(m,o,action){
  m.skinId=o.skinId||o.skin||'original';m.action=action;
  const s=legends[m.i],{k,t,i}=m;
  const wild=!!o.evo,rate=s.pace*(wild?1.13:1),swing=s.follow/48;
  m.awakened=wild;m.rate=rate;m.swing=swing;m.aim=0;m.after=0;m.pulse=0;
  m.breath=sin(t*2.52*rate+.7*i);
  m.flow=sin(t*1.8*rate+.4*i)*swing;
  if(m.planted){
   const ult=action==='ult',assist=action==='support',basic=action==='attack';
   const [lean,height,advance,bend]=assist?s.skill:s[action];
   const a=s.pull+(ult?.02:basic?-.025:0)-(wild?.012:0);
   const tail=basic?.69:assist?.88:ult?.86:.77;
   const hold=.4+(ult?.075:0)+(.24-s.pull)*.33;
   const pull=m.wind=beat(k,0,a,.36);
   const push=m.snap=smooth((k-a)/(.36-a))*(1-smooth((k-hold)/(tail-hold)));
   const after=m.settle=m.after=beat(k,hold,tail-.08,1);
   const pulse=m.pulse=beat(k,.34,.42,.6);
   const rise=basic&&m.step===2,cross=basic&&m.step===1;
   const force=wild?1.16:1;
   m.act=Math.max(push,pull,after);
   m.axis=-(s.drive*.52+3)*pull+(assist?-9:advance+(cross?5:0))*force*push-(wild?7:4)*after;
   m.sink=(6+s.drive*.28+(ult||rise?10:0))*pull+(assist?4:rise?-3:bend)*push+(swing*4+6)*after;
   m.tilt=((assist?-9:rise?-5:lean)*force*push-(lean<0?-7:7)*pull+(swing*6-2)*after)/57.3;
   const pitch=assist?-32+swing*11:height+(i&&cross?16:i&&rise?-25:0);
   m.aim=pitch*push*force+(ult||cross?1:.65)*s.follow*after-(pitch<0?-18:17)*pull;
   m.stance=(assist?-8:ult?10:2)+(s.drive-18)*.55;
  }else if(m.striding){
   const power=m.run*(action==='walk'?.45:1);
   m.tilt+=(s.drive-19)*power*.009+(wild?.05:0)*power;
   m.sink+=(rate-1)*power*12*cos(m.phase*2*TAU);
   m.axis+=power*3*swing;
  }else if(m.dash){
   const lunge=beat(k,0,.39,.99);
   m.tilt=(s.drive+(wild?5:0))*(.48+.52*lunge)/57.3;
   m.sink=(6+s.drive*.69)*lunge;m.axis=s.drive*lunge;
   m.aim=s.follow*lunge;
  }else if(m.hit){
   m.tilt-=.14*rate*m.hit-.1*beat(k,.27,.67,1);
   m.axis-=s.drive*.5*m.hit;m.aim=s.follow*m.hit;
  }else if(m.air||m.land){
   m.tilt+=swing*(m.air*.2*cos(k*Math.PI)+m.land*.09);
   m.sink+=m.land*(s.drive-19)*.72;
   m.aim=s.follow*m.air*sin(k*Math.PI);
  }else if(action==='evolve'){
   const rise=beat(k,.15,.48,.94);
   m.aim=-48*rate*rise;m.tilt+=swing*.1*rise;
   m.sink=21*beat(k,0,.14,.37)-13*rate*rise;
  }
 }
 function leg(c,r,m,j){
  const a=r.legs[j], [hx,hy,kx,ky,ax,ay,lo,hi]=a, fac=r.unit;
  const base=(hy-r.y)/fac,thick=(518-ay)/fac;
  let b;
  if(m.striding)b=stepFoot(m,j,base,(ax-lo)/fac,(hi-ax)/fac,thick);
  else if(m.planted){
   b=brace(m,j,base,thick);
   b[4]+=(j?1:-1)*m.stance;b[2]+=(j?1:-1)*m.stance*.57;
  }
  else{
   const side=j?1:-1,hop=beat(m.k,0,.5,1)*m.air,bend=m.air*.25+hop*.75+m.dash*.65;
   const x=m.axis+side*18,y=base+m.sink,X=side*(31+(j?45:74)*bend+21*m.land)+(m.dash?-45:0),Y=400-thick-bend*(j?22:52);
   b=[x,y,(x+X)*.5+15+24*bend+16*m.land,(y+Y)*.5-(j?22:-8)*bend,X,Y,bend*(j?-.15:.85)];
  }
  if(m.striding&&m.run<.58){
   const rest=[(hx-r.bx)/fac,base,(kx-r.bx)/fac,(ky-r.y)/fac,(ax-r.bx)/fac,(ay-r.y)/fac];
   const amount=smooth(m.run/.58);
   for(let i=0;i<6;i++)b[i]=mix(rest[i],b[i],amount);
  }
  const [x,y,u,v,X,Y,toe]=b.map((value,idx)=>idx===6?value:value*fac+(idx%2?r.y:r.bx));
  const p=r.p;
  backing(c,x,y,u,v,47,r.trouser);backing(c,u,v,X,Y,42,r.trouser);
  link(c,p.thigh[j],hx,hy,kx,ky,x,y,u,v);
  link(c,p.shins[j],kx,ky,ax,ay,u,v,X,Y);
  part(c,p.shoe[j],ax,ay,toe,X,Y);
  if(m.striding&&r.name!=='quai'){
   // Reconnect the bent seam and hide the hard crop through the fold.
   const fold=Math.abs(X-2*u+x)/fac;
   c.save();c.translate(u,v);c.rotate(-.3*Math.atan2(X-u,Y-v));
   line(c,7,10,28,4,3.2,'#201713');
   line(c,11,7,23,3,1.5,r.name==='linh'?'#666444':'#85603d');
   if(fold>16)line(c,17,5,27,-4,2.5,'#251917');
   c.restore();
  }
 }
 function arm(c,r,m,j){
  const p=r.p,[sx,sy]=r.shoulder,[ex,ey]=r.elbow,[wx,wy]=r.wrist;
  const f=r.unit;
  let [x,y,u,v,X,Y]=armPose(m,j,0,(sy-r.y)/f).map((v,i)=>v*f+((i%2)?r.y:r.bx));
  const striking=m.step===1?!j:j;
  if(m.planted){
   if(striking){
    // Open the elbow at contact, then let the wrist complete the arc.
    const short=m.action==='support'?36:Math.max(0,Math.abs(m.aim)-27)*.32;
    X+=f*((m.evo?8:0)-short)*m.snap;
    Y+=f*m.aim;v+=f*(m.aim*.52+10*m.swing*m.after);u-=f*short*.34*m.snap;
   }else{
    const guard=m.action==='support'||m.action==='ult';
    X+=f*(guard?56:13)*m.snap;Y-=f*((guard?37:13)*m.snap+12*m.swing*m.wind);
    u+=f*(guard?39:11)*m.snap;v-=f*(guard?23:10)*m.snap;
   }
  }else if(m.striding){
   // Match the ink at rest before opening the elbows. Without this
   // the first few centimetres of travel already show a fighting guard.
   const weight=smooth(m.run/.69);
   x=mix(j?r.bx+56:sx,x,weight);y=mix(sy,y,weight);
   u=mix(j?r.bx+66:ex,u,weight);v=mix(ey,v,weight);
   X=mix(j?r.bx+71:wx,X,weight);Y=mix(wy,Y,weight);
   const swing=m.run*(m.rate-.95)*f;
   u+=(u-x)*swing*.22;X+=(X-x)*swing*.21;Y-=28*swing;
  }else if(m.dash){
   const k=(j?1:-1);u=x+47*k;v=y+35+m.aim*.33;X=u+k*53;Y=v-8+m.aim*.44;
  }else if(!m.air){
   Y+=f*(m.aim*(j?1:.47)+m.land*33-27*m.hit);
   v+=f*(m.aim*.5+m.land*19-15*m.hit);u-=f*11*m.hit;
  }
  if(m.air){
   const lift=sin(m.k*Math.PI);
   u=x+(j?40:-57)*lift;v=y+53-22*lift;
   X=u+(j?52:-20);Y=v+(j?-39:42)-16*lift+m.aim*.36;
  }
  const tone=r.trim?.cloth||(m.evo?'#413330':'#53492f');
  backing(c,x,y,r.bx+(j?19:-19),y+15,m.striding?38:51,tone);
  backing(c,x,y,u,v,45,tone);backing(c,u,v,X,Y,37,tone);
  link(c,p.upper,sx,sy,ex,ey,x,y,u,v);link(c,p.lower,ex,ey,wx,wy,u,v,X,Y);
  const a=Math.atan2(Y-v,X-u)-Math.atan2(wy-ey,wx-ex);
  part(c,p.fist,wx,wy,a,X,Y);
  if(m.evo&&m.snap>.4&&striking){
   c.save();c.translate(X,Y);c.rotate(a);
   for(let k=-1;k<2;k++){
    clip(c,[k*12,33,k*12+6,59,k*12+9,74,k*12+13,58,k*12+9,28]);
    c.fillStyle='#d3c4a3';c.fill();c.lineWidth=2;c.strokeStyle='#271e1b';c.stroke();
   }c.restore()
  }
 }
 function ranged(c,r,m){
  const p=r.p,{wind,snap,run,phase,act,t}=m;
  const focus=cap(wind*.84+snap+m.settle*.46),fired=act*beat(m.k,.29,.36,.55);
  const pace=run*(m.move==='walk'?.49:1),sway=pace*cos(TAU*phase+.15);
  const wave=pace*m.rate*sin(TAU*phase-.6)-1.4*m.air*sin(TAU*m.k)+m.land;
  const angle=m.aim*.007-m.tilt*.6,sweep=m.swing*m.after;
  if(m.i===1){
   const kick=m.pulse*(m.awakened?1.35:1);
   // Dũng steadies the lens against the drop through his knees.
   const dx=9*snap+11*wind-24*kick+13*sweep-7*sway,
    dy=-83*focus+wave*6+m.aim*.59-9*kick-11*pace-(m.striding?.55*m.sink:0);
   const X=660+dx,Y=272+dy;
   backing(c,666,224,X,Y,40,r.trim?.cloth||'#915c34');
   link(c,p.sleeve,669,220,661,269,666,220,X,Y);
   c.save();c.translate(661+dx,271+dy);c.rotate(.042*wave+angle-.045*pace-.11*kick-.07*wind);c.translate(-661,-271);
   part(c,p.lens);shimmer(c,2,t,.8);glint(c,801,265,fired*2,'#e4f7e2');c.restore()
  }else{
   const release=m.planted?smooth((m.k-.352)/.067):0;
   // Tilt the bow forward for shin clearance. The free arm travels
   // opposite her near knee, trailing at the point of heel strike.
   const d=focus*36,dy=wave*8-84*focus+m.aim*.58-29*pace+7*sway,
    dx=34*focus+10*m.pulse+20*pace+11*sway;
   const X=1077+dx,Y=311+dy;
   backing(c,1036,212,X,Y,31,'#b68a63');
   const sleeve=focus*.15+.35;
   const sx=mix(1036,X,sleeve),sy=mix(212,Y,sleeve);
   link(c,p.cuff,948,247,949,281,1036,212,sx,sy);
   for(let l=0;l<5;l++){
    const place=mix(sleeve,.99,l/5),u=mix(1036,X,place),v=mix(212,Y,place);
    line(c,u-1,v+6,u+4,v-2,1,'#7b502d');
   }
   const a=-.09*wave+angle-.15*m.pulse+.1*sweep-.19*pace,C=cos(a),S=sin(a);
   part(c,p.bow,1080,311,a,1080+dx,311+dy);
   const topX=X+12*C+124*S,topY=Y+12*S-124*C;
   const tipX=X-25*C-91*S,tipY=Y-25*S+91*C;
   const tx=1013-d-19*m.pulse-64*sway-19*pace,
    ty=326-103*focus+wave*4-.23*m.aim-42*pace+27*sway;
   const e=938-25*focus-9*m.pulse-40*sway-9*pace,
    b=287-37*focus-9*m.pulse-19*sway*sway;
   // Release the string independently. The drawing hand stays at the cheek.
   const tension=focus*(1-release);
   const handX=mix(topX*.45+tipX*.55,tx,tension)+4*m.pulse*sin(90*m.k);
   const handY=mix(topY*.45+tipY*.55,ty,tension);
   for(const [width,color] of [[5,'#201812'],[2,'#d3b888']]){
    line(c,topX,topY,handX,handY,width,color);
    line(c,handX,handY,tipX,tipY,width,color);
   }
   backing(c,952,217,e,b,39,'#d1b28d');
   link(c,p.sleeve,955,214,939,284,955,214,e,b);
   backing(c,e,b,tx,ty,30,'#b58664');
   link(c,p.forearm,943,297,1011,322,e,b,tx,ty);
   if(focus>.18&&release<1){
    c.save();c.globalAlpha*=cap((focus-.18)*2)*(1-release);
    c.translate(handX,handY);c.rotate(Math.atan2(Y-handY,X-handX));
    const reach=Math.hypot(X-handX,Y-handY)+65+107*release;
    line(c,-7,0,reach,0,4,r.trim?.light||'#93bed2');
    clip(c,[reach-7,-10,reach+18,0,reach-7,11,reach-5,0]);c.fillStyle='#dfedff';c.fill();
    glint(c,reach+4,0,fired*1.2,'#c6efff');c.restore()
   }
   shimmer(c,3,t,.8);
  }
 }
 function torso(c,r,m){
  const p=r.p,x=r.bx,y=r.by,f=r.unit,[nx,ny]=r.neck;
  const cadence=m.phase*TAU,pace=m.run*(m.move==='walk'?.42:1);
  const load=pace*cos(2*cadence-2.1);
  c.save();c.translate(x+f*m.axis,y+f*m.sink);c.rotate(m.tilt);c.translate(-x,-y);
  r.trim?.back(c,m);
  if(p.flap)part(c,p.flap,x-66,ny+26,.076*sin(m.t*4.4*m.rate)+pace*(.42+.16*sin(2*cadence-1.9))+.25*m.dash+.26*m.air*sin(m.k*Math.PI)+.23*m.pulse-.12*m.wind);
  if(p.pack)part(c,p.pack,x-38,214,.08*pace*sin(cadence-.36)+.045*load+.018*sin(m.t*3.07*m.rate)+.1*m.pulse-.06*m.after);
  if(!m.i)arm(c,r,m,1);
  backing(c,x,y-84,x,y-15,80,r.lining);
  backing(c,x-20,y-14,x+20,y-12,54,r.trouser);
  if(p.lens||p.bow)backing(c,x-28,217,x-32,301,49,r.lining);
  if(m.striding&&r.name==='linh'){
   // Chest facing stays behind the white sleeve when her hand swings.
   backing(c,1022,255,1010,320,44,'#293434');
   line(c,1025,292,1020,331,5,'#141412');
   line(c,962,326,1020,330,7,'#141412');
  }
  part(c,p.collar);
  c.save();c.translate(nx,ny-4*load);c.rotate(-.59*m.tilt+.031*load+.023*m.breath+m.hit*.11+.0018*m.aim);c.translate(-nx,-ny);
  part(c,p.head);r.trim?.hat(c,m);if(m.evo)shimmer(c,1,m.t,1);c.restore();
  if(!m.i)arm(c,r,m,0);else ranged(c,r,m);
  c.restore();
 }
 function draw(c,o){
  const n=o.i+1,r=forms[n],im=r.im;
  if(!r.p)return false;
  const height=o.height||[75,75*175/172,70,72][n],face=o.face||1;
  const still=o.still;
  const move=o.move||'idle',portrait=still&&o.poseOnly&&move!=='idle';
  const t=portrait?1.4:o.time||0,k=portrait?.36:cap(o.progress||0),step=portrait?0:o.step||0;
  c.save();
  try{
   c.globalAlpha*=o.alpha??1;
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
   const s=height/(518-r.y);
   c.scale(s*face,s);c.translate(-r.bx,-518);
   if(still&&!portrait||move==='idle'){
    const rest={t:still?0:t,i:o.i,evo:n===1,run:0,phase:0,snap:0,wind:0,dash:0,hit:0,k:0,act:0};
    choreograph(rest,o,'idle');
    if(!still){
     c.translate(r.bx,518);c.transform(1,0,.009*rest.flow,1+.008*rest.breath,0,0);c.translate(-r.bx,-518);
    }
    r.trim?.back(c,rest);
    if(!still&&r.p.flap)part(c,r.p.flap,r.bx-75,r.neck[1]+26,.015+.083*sin(t*3.3*rest.rate+n));
    if(!still&&r.p.rest)part(c,r.p.rest);else c.drawImage(im,r.x,r.y);
    r.trim?.hat(c,rest);
    if(!still)shimmer(c,n,t,1);
    return true;
   }
   const attack=['attack','skill','ult','support'].includes(move),phase=portrait?.27:((o.cycle||0)%1+1)%1;
   const dash=+(move==='dash'),air=+(move==='jump'),hit=move==='hit'?beat(k,-.09,.19,1):0;
   const land=move==='land'?beat(k,-.07,.23,.96):0,charge=move==='evolve'?beat(k,0,.4,1):0;
   const isRun=move==='run'||move==='walk';
   const m={step,i:o.i,evo:n===1,stride:o.stride,move:attack?'attack':move,run:isRun?cap(o.run??1):0,phase,t,k,
    wind:0,snap:0,settle:0,act:0,hit,land,air,dash,travel:(o.span||height*.94)*416/height,
    axis:21*dash-18*hit,sink:21*dash+28*land+13*hit+6*air,tilt:.34*dash+.16*land-.21*hit-.12*charge+.04*air};
   // In the fitting room and viewfinder the user can request a different
   // still pose. Do not advance the gait clock or unfreeze the rest of play.
   if(portrait){
    if(isRun)Object.assign(m,{striding:true,run:1,axis:3,sink:-6,tilt:.15});
    if(attack)Object.assign(m,{planted:true,snap:1,act:1,axis:m.i?-5:20,sink:6,tilt:m.i?.015:.202});
   }else pose(m);
   choreograph(m,o,move);
   if(charge)c.translate(0,-43*charge*r.unit);
   leg(c,r,m,1);leg(c,r,m,0);torso(c,r,m);
   return true;
  }finally{c.restore()}
 }

 // Floor supports sampled from the artwork at 16 intervals, relative to actor height.
 const supports=[
   [0,.013,.028,.041,.056,.069,.084,.097,.109,.119,.128,.138,.172,.219,.266,.309,.356],
   [0,.013,.025,.037,.053,.063,.075,.087,.097,.109,.119,.125,.153,.191,.231,.272,.316],
   [0,.013,.025,.041,.053,.066,.081,.091,.103,.113,.122,.131,.141,.147,.206,.269,.334],
 ];
 return function renderCrew(c,images,i,height,face,time,move,p,still){
   const r=forms[i+1],im=image(images,r.name);
   if(!im?.naturalWidth)return false;
   if(r.im!==im){
     r.im=im;
     r.unit=(518-r.y)/400;
     prepare(r);
   }
   const cycle=time*(i===1?1.86:i===2?1.91:1.78);
   const heavy=move==='heavy',dead=move==='dead';
   if(dead){
     const q=still?1:ease(p);
     // Roll on the hip instead of tipping the boots through the floor.
     const f=Math.min(15,Math.floor(q*16)),row=supports[i];
     const support=still?[.347,.300,.313][i]:lerp(row[f],row[f+1],q*16-f);
     c.translate(face*height*.40*q*q,-height*support);
     c.rotate(-face*1.45*q);
   }
   return draw(c,{i,evo:i===0,height,face,time,cycle,still,
       step:heavy?2:1,poseOnly:still,progress:dead?.2:p,
       move:dead||move==='hurt'?'hit':heavy?'ult':move});
 };
 })();
 const beast=(()=>{
 const {sin,cos,min,max,PI}=Math;
 const frames={
   idle:[.433,.993,1],run:[.44,.993,.94],wind:[.408,.994,1.067],
   attack:[.308,.991,.902],hit:[.518,.994,1.042],down:[.425,.975,.841]
 };
 // The guard is a seven-taloned animal. Each expression is drawn as a
 // separate cel. Cut joints from those cels just once at natural resolution.
 function strip(image,points){
   const cv=document.createElement('canvas');
   cv.width=image.naturalWidth||image.width;cv.height=image.naturalHeight||image.height;cv.v10Inked=true;
   const c=cv.getContext('2d');
   c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
   c.closePath();c.clip();c.drawImage(image,0,0);return cv;
 }
 function separate(src,outline){
   const limb=strip(src,outline),body=document.createElement('canvas');
   body.width=src.width;body.height=src.height;body.v10Inked=true;
   const g=body.getContext('2d');g.drawImage(src,0,0);
   g.globalCompositeOperation='destination-out';g.drawImage(limb,0,0);
   return {limb,body};
 }
 function pivot(c,im,x,y,angle,X=x,Y=y){
   c.save();c.translate(X,Y);c.rotate(angle);c.drawImage(im,-x,-y);c.restore()
 }
 let gait,head,swipe,lift,rest;
 function parts(){
   const im=frames.run.im;
   const sprint=strip(im,[0,0,541,0,541,321,398,321,363,282,353,257,315,245,292,250,286,238,275,238,258,269,237,273,183,315,125,319,102,300,0,300]);
   return {
    ...separate(sprint,[0,53,104,51,148,66,151,126,132,154,120,232,0,241]),
    thigh:strip(im,[223,257,290,232,323,239,371,266,368,287,328,326,272,307,269,289,223,278]),
    shin:strip(im,[282,280,313,277,360,290,357,346,327,363,284,358,279,328]),
    foot:strip(im,[280,344,326,330,348,339,410,339,410,388,270,388]),
   };
 }
 function joint(c,x,y,X,Y,r){
   c.save();c.strokeStyle='#100e0c';c.lineWidth=r;c.lineCap='round';
   c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.restore()
 }
 function run(c,cycle){
   gait??=parts();
   const phase=cycle%1,hop=6*cos(phase*4*PI);
   // Two-link solve. Movement is driven by distance covered, so a planted
   // claw stays on its patch of floor as the guard changes speed.
   function leg(near){
     const p=(phase+(near?.5:0))%1,air=p<.5?0:sin((p-.5)*2*PI);
     const hip=near?217:255,base=255+hop;
     const dx=(p<.5?1-4*p:-cos((p-.5)*2*PI))*83,dy=381-air*68-base;
     const reach=min(161,Math.hypot(dx,dy)),axis=Math.atan2(dx,dy);
     const bend=Math.acos(reach/162),top=axis+bend,bottom=axis-bend;
     const kx=hip+81*sin(top),ky=base+81*cos(top);
     const ax=kx+81*sin(bottom),ay=ky+81*cos(bottom);
     c.save();
     joint(c,hip,base,kx,ky,56);joint(c,kx,ky,ax,ay,48);
     pivot(c,gait.thigh,260,255,1.14-top,hip,base);
     pivot(c,gait.shin,326,288,-.32-bottom,kx,ky);
     pivot(c,gait.foot,310,346,.10+.45*air*cos((p-.5)*2*PI),ax,ay);
     c.restore()
   }
   leg(false);leg(true);
   c.save();c.translate(0,hop);
   c.drawImage(gait.body,0,0);
   joint(c,150,99,123,108,48);
   pivot(c,gait.limb,141,103,-.12*sin(phase*PI*2));
   c.restore()
 }
 // Eyes remain part of the print. The little brass slit brightens only as
 // the claw starts to lift. No wash over the arena or HUD.
 function eye(c,x,y,angle,a){
   if(a<.01)return;
   c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(angle);
   c.strokeStyle='#ffdb62';c.lineWidth=3;c.lineCap='round';
   c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.stroke();
   c.fillStyle='#fff7bc';c.fillRect(-2,-2,4,4);c.restore();
 }
 function draw(c,{height=245,face=1,move='idle',time=0,progress=0,still=false,cycle=time*1.9,rage=false}={}){
   const frame=frames[move]||frames.idle;
   const [ox,oy,ratio]=frame,im=frame.im;
   if(!im)return false
   const k=max(0,min(1,progress)),t=still?0:time,unit=height*ratio/im.naturalHeight;
   const x=ox*im.naturalWidth,y=oy*im.naturalHeight;
   c.save();c.scale(face*unit,unit);c.translate(-x,-y);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
   if(still)c.drawImage(im,0,0);
   else if(move==='run'){run(c,cycle)}
   else if(move==='idle'){
     head??=separate(im,[202,34,245,20,356,21,368,147,336,191,296,197,245,169,238,134,228,111]);
     const breath=sin(t*(rage?4.4:2.45));
     rest??=separate(head.body,[0,110,50,107,96,134,71,178,117,229,166,247,167,365,155,402,111,391,60,352,37,298,26,255,0,232]);
     c.drawImage(rest.body,0,0);joint(c,71,158,58,185,47);
     pivot(c,rest.limb,71,143,.025*sin(t*2.2-.49));
     joint(c,231,94,247,112,53);
     pivot(c,head.limb,232,115,.032*breath,232+1.4*breath,115+3.1*breath);
   }else if(move==='wind'){
     lift??=separate(im,[0,0,320,0,320,97,166,93,172,141,164,174,127,187,81,151,0,121]);
     c.drawImage(lift.body,0,0);joint(c,134,172,122,147,55);
     pivot(c,lift.limb,126,152,-.16*(1-k)**2+.031*sin(PI*k));
     eye(c,289,171,.6,.34+.65*k);
   }else if(move==='attack'){
     swipe??=separate(im,[375,101,589,88,589,244,384,213,348,181,365,165,376,140]);
     c.drawImage(swipe.body,0,0);
     joint(c,366,150,396,143,38);
     pivot(c,swipe.limb,378,142,-.64*(1-min(k*4,1))**2+.38*max(0,(k-.32)/.68)**2);
   }else if(move==='hit')pivot(c,im,x,y,-.062*sin(k*PI));
   else c.drawImage(im,0,0);
   c.restore();return true;
 }

 return function renderBeast(c,images,height,face,time,action,p,still){
   if(frames.idle.im!==image(images,'idle')){
      for(const key of Object.keys(frames)){
        const im=image(images,key);
        if(!im?.naturalWidth)return false;
      }
      for(const key of Object.keys(frames))frames[key].im=image(images,key);
      gait=head=swipe=lift=rest=null;
   }
   let move=action,progress=p;
   if(action==='attack'||action==='heavy'){
     if(p<.40){ move='wind'; progress=p/.40 }
     else if(p<.91){ move='attack';progress=(p-.40)/.51 }
     else move='idle';
   }else if(action==='strike')move='attack';
   else if(action==='hurt')move='hit';
   else if(action==='dead')move='down';
   else if(action==='dash')move='run';
   if(action==='heavy'&&!still){
     // Drive the long claw into the floor after the lunge.
     const s=max(0,min(1,(p-.76)/.24));
     c.translate(face*height*.064*sin(PI*p)*(1-s),0);
   }
   // Keep only the authored soles on the line, below thin transparent edge pixels.
   const bottom={run:.004,idle:.004,wind:.002,attack:.008,hit:.004,down:.017}[move]||0;
   c.translate(0,-height*bottom);
   return draw(c,{height,face,move,time,progress,still,
     cycle:action==='dash'?p*1.2:time*1.68});
 };
 })();
 const actor={duy:0,dung:1,linh:2};
 function draw(ctx,images,who,x,y,h,dir,t=0,action='idle',p=0,reduce=false){
   if(!ctx||!images||!(h>0)||!(who==='beast'||Object.prototype.hasOwnProperty.call(actor,who)))return false;
   const time=Math.floor(t*24+1e-6)/24;
   const face=dir<0?-1:1;
   p=Math.min(1,Math.max(0,p||0));
   ctx.save();
   try{
     ctx.translate(x,y);
     if(who==='beast')return beast(ctx,images,h,face,time,action,p,reduce);
     return crew(ctx,images,actor[who],h,face,time,action,p,reduce);
   }finally{ctx.restore()}
 }
 window.MXCast=Object.freeze({files,draw});
})();

const {V10Ink,Q90Block,Q14Paving,Q14Front,Q14Props,Q14Beasts,MXCast}=privateG;
const Shaft=(()=>{
 const decks=[[40,405,530,370],[510,165,225,915],[735,165,630,215],[735,852,630,228],[1365,165,217,915],[1582,430,465,320]]
 const bridge=[735,526,630,142]
 const seams=[[925,198,0],[1120,1026,1],[1870,480,2],[3330,452,0],[4020,458,1],[3700,918,2]]
 const cavern=[[3000,396,1330,329],[3290,725,760,258]]
 const fixtures=[[202,513],[1452,527],[525,556]]
 const labels=['Rỉ âm','Tinh vọng','Tủy đèn','Rỉ âm','Tinh vọng','Tủy đèn']
 const init=()=>({rev:0,ore:[0,0,0],bag:[0,0,0],lamp:false,winch:false,heals:0,incubator:0,district:0,report:'',ids:[]})
 const z=y=>Math.min(75,Math.max(-75,(620-y)*.32))
 function walk(s,x,y,r=15){
  if(!s.lamp&&x+r>1582)return false
  const yards=s.cave?cavern:[...decks,...(s.winch?[bridge]:[])]
  const inside=(a,b)=>yards.some(([l,t,w,d])=>a>=l&&a<=l+w&&b>=t&&b<=t+d)
  if(![r,-r].every(i=>[r,-r].every(j=>inside(x+i,y+j))))return false
  return !seams.some(([a,b],i)=>s.ore[i]<2&&Math.hypot((x-a)*.68,y-b)<34+r)
 }
 function near(s,p){
  const at=([a,b],r)=>Math.hypot(p.x-a,p.y-b)<r
  if(s.lamp&&at(s.cave?[3074,602]:[2010,622],97))return s.cave?'return08':'enter08'
  if(at(fixtures[0],119))return 'brew'
  if(at(fixtures[1],128))return 'lamp'
  if(at(fixtures[2],98)&&!s.winch)return 'winch'
  const i=seams.findIndex((v,j)=>s.ore[j]<2&&at(v,128))
  return i<0?'':'hit'+i
 }
 function apply(s,a){
  if(s.ids.includes(a.id))return s
  if(!a.id||a.rev!==s.rev||!walk(s,a.x,a.y,0))throw Error('Vị trí đã đổi')
  const n=structuredClone(s),b=n.bag,k=a.kind,i=+k.slice(-1)
  if(k.startsWith('get')){
   if(!seams[i]||n.ore[i]!==2||Math.hypot(a.x-seams[i][0],a.y-seams[i][1])>138)throw Error('Ngoài tầm')
   b[seams[i][2]]++;n.ore[i]=3
  }else{
   if(near(s,a)!==k||!k)throw Error('Đến gần hơn')
   if(k==='enter08'||k==='return08'){
    n.cave=k==='enter08'
    while(n.ore.length<seams.length)n.ore.push(0)
   }
   if(k.startsWith('hit'))n.ore[i]++
   if(k==='lamp'){
    if(s.lamp||!b[0]&&!b[1])throw Error('Cần Rỉ âm hoặc Tinh vọng')
    b[b[0]?0:1]--;n.lamp=true;n.winch=true
   }
   if(k==='winch'){
    if(!b[0])throw Error('Cần Rỉ âm trên giàn cao')
    b[0]--;n.winch=true;n.district++
   }
   if(k==='brew'){
    if(!b.some(Boolean))throw Error('Chưa có khoáng')
    if(b[2]){b[2]--;n.heals+=2;n.report='Tủy đèn · 2 liều hồi sức cho chuyến săn'}
    else if(b[1]){b[1]--;n.incubator++;n.report='Tinh vọng · bớt 1 lượt chăm khi bổ sung dinh dưỡng'}
    else {b[0]--;n.district++;n.report='Rỉ âm · giảm phí Khu bảo hộ và Chốt gác'}
   }
  }
  n.ids.push(a.id);n.rev++
  return n
 }
 return {decks,cavern,bridge,seams,fixtures,labels,init,z,walk,near,apply}
})()
const MinePort={read:()=>real.QReview444.snapshot().mine||Shaft.init(),commit:async a=>{const old=MinePort.read(),n=Shaft.apply(old,a);if(n===old)return old;const ok=real.QReview444.change('mine:'+a.id,d=>{if((d.mine?.rev||0)!==a.rev)return false;d.mine=n;return true});if(!ok)throw Error('Hồ sơ đã đổi hoặc chưa lưu được');return n}};
'use strict'
const $=id=>root.querySelector("#"+id);$('exit').textContent=returnText;const screen444=root.querySelector('canvas'),g=screen444.getContext('2d',{alpha:false})
const {sin,cos,PI,hypot}=Math,clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),{z,seams,decks,bridge}=Shaft

// Font load is decorative, not a condition to enter the game. Safari can leave
// FontFace.load()/fonts.load()/decode() pending when a web view resumes.
if(typeof real.FontFace==='function'&&document.fonts)for(const [name,file] of [['MineCopy1459','ChuHem1477.woff2'],['MineBrush1459','ChuDe1477.woff2']]){
 try{new real.FontFace(name,'url('+new URL(file,document.baseURI).href+')',{weight:'400 900'}).load().then(font=>document.fonts.add(font)).catch(()=>{})}catch{}
}
const miningStyle=document.createElement('style');miningStyle.textContent=`
@font-face{font-family:MineCopy1459;src:url(ChuHem1477.woff2) format('woff2')}
@font-face{font-family:MineBrush1459;src:url(ChuDe1477.woff2) format('woff2')}
:host{font-family:MineCopy1459,sans-serif;color:#e9d8ab}
#hud,#hint,#act,#exit,dialog button{border:0;box-shadow:none;background:url(../tieu-ban-chien/asset/khung/nut.webp) center/100% 100% no-repeat;color:#eeddb4}
#hud{top:8px;left:9px;right:110px;max-width:none;padding:10px 12px;font:700 clamp(16px,4.9vw,24px) MineBrush1459,serif;line-height:1.05;min-height:44px;background:#111b13e8;border-left:3px solid #c0d78a}
#bag1459{position:fixed;top:57px;left:9px;max-width:calc(100vw - 18px);padding:6px 9px;background:#18251be8;border-left:3px solid #b8ac71;color:#d9e2aa;font:700 12px MineCopy1459,sans-serif;line-height:1.2;pointer-events:none}
#exit{top:8px;right:9px;min-height:44px;padding:8px 12px;min-width:89px;font:700 14px MineCopy1459,sans-serif}
#hint{bottom:max(162px,calc(146px + env(safe-area-inset-bottom)));padding:7px 12px;max-width:calc(100vw - 18px);font:700 13px MineCopy1459,sans-serif;background:#141e14e8;border-left:3px solid #c6d58b;text-align:left;line-height:1.2}
#act{right:max(11px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));min-width:112px;min-height:53px;padding:7px 10px;font:700 17px MineCopy1459,sans-serif;background-image:url(../tieu-ban-chien/asset/khung/a-het.webp)}


dialog{inset:0;margin:auto;height:fit-content;font-family:MineCopy1459,sans-serif;text-align:left;background:#182018;color:#eedbb7;border:1px solid #b39762;box-shadow:0 0 0 100vmax #080a06b0}
dialog #title{font:700 21px MineBrush1459,serif;color:#dfecaf}dialog p{font:700 15px MineCopy1459,sans-serif;line-height:1.4}
dialog button{min-height:44px;font:700 15px MineCopy1459,sans-serif;padding:8px 13px}
@media(orientation:landscape) and (min-width:530px){#hud{right:auto;min-width:190px;font-size:20px}#bag1459{top:57px}#hint{bottom:15px;max-width:min(48%,calc(100vw - 322px))}#act{min-width:104px;min-height:47px;bottom:14px}}
`;root.append(miningStyle);
const actSkin1464=document.createElement('style');actSkin1464.textContent='/* 1464 : pump instrument panel, calibrated ore bag and existing interaction. */\n:host{--act-ticket:url(assets/ink-ui444-ticket.svg);--act-plate:url(assets/ink-ui444-labplate.svg);--act-paper:url(assets/lab-paper444.webp);--act-red:url(../tieu-ban-chien/asset/khung/nut-do.webp)}\n#hud{background:var(--act-plate) center/100% 100% no-repeat;color:#ffe1ab;border:1px solid #a67c46;border-left:3px solid #d4de9b;box-shadow:0 2px #120e0a}\n#bag1459,#hint{background:linear-gradient(95deg,#312315ea,#17271beb),var(--act-paper) center/220px repeat;color:#dcebb2;border:1px solid #a58452;border-left:3px solid #c7d987;box-shadow:0 1px #0d140c}\n#exit,dialog button{background:var(--act-ticket) center/100% 100% no-repeat;color:#f6dfb5;border:1px solid transparent;box-shadow:none}\n#act,#play,dialog #ok{background:var(--act-red) center/100% 100% no-repeat;color:#fff0c3;border:1px solid transparent}\ndialog{background:linear-gradient(145deg,#2d1d12ef,#15241af5),var(--act-paper) center/300px repeat;border:1px solid #bc8d56;box-shadow:inset 0 0 0 2px #15120b,inset 0 0 0 3px #bb8b52,0 0 0 100vmax #080a06b0}\ndialog #title{color:#f9dba3}\nbutton:focus-visible{outline:2px solid #d7f59e;outline-offset:-3px}\n';root.append(actSkin1464);
const typography1465=document.createElement('style');typography1465.textContent='/* 1465 • natural leading for existing instrument and inventory labels. */\n#hud{font-size:clamp(19px,4.5vw,23px);line-height:1.35;white-space:normal}\n#bag1459,#hint{font-size:clamp(12px,3vw,14px);line-height:1.35}\n#exit{font-size:clamp(12px,3.5vw,15px);line-height:1.3;white-space:nowrap}\n#act{font-size:clamp(16px,4vw,19px);line-height:1.3}\ndialog #title{font-size:clamp(19px,5vw,23px);line-height:1.35}\ndialog p,dialog button{line-height:1.35}\n@media(max-width:350px){#hud{font-size:17px;padding-block:8px;line-height:1.32}#bag1459{font-size:12px}}\n@media(orientation:landscape){#hud{font-size:20px;line-height:1.28}}\n';root.append(typography1465);
const bag1459=document.createElement('div');bag1459.id='bag1459';root.querySelector('#ui').append(bag1459);

const art={mx_cast_quai:new Image(),dao:new Image()}
art.mx_cast_quai.src='pump444/quai.webp'
// The static yard is prepared from the exact approved bake(), not a new drawing.
// Runtime only loads the image; no giant canvas allocation / createImageBitmap stall.
const readyArt=Object.fromEntries([['plate','webp'],['bridge','png'],['fly','png'],['mist','png'],['grain','png']].map(([name,ext])=>{const im=new Image();im.src='pump444/baked1508-'+name+'.'+ext;return [name,im]}));
// Native environment review: ALL terrain, rail, pool, supports, ore and actor
// are drawn in one explicit affine 2.5D world coordinate system. No generated plate.
const authW=1800,authH=940,authWorld=document.createElement('canvas');
const authModules=['strata-amber','strata-jade','pump-native','ore-native','native-pigment','crystal-amber','crystal-jade','crystal-amethyst','crystal-blood'].map(n=>{const im=new Image();im.src='assets/mining1460/'+n+'.webp';return im});
authWorld.width=authW;authWorld.height=authH;authWorld.dataset.mining1459='true';
const ac=authWorld.getContext('2d',{alpha:false}),authActor={},authReduce=real.matchMedia('(prefers-reduced-motion: reduce)');
let authLast=-10,authSize='',authStatic=null,authDeck=null,authEntered=-1;
const authProject=(x,y,h=0)=>[146+(x-3000)*1.1+(y-396)*.16,431+(y-396)*.665-(x-3000)*.09-h];
const authColors=['#ffc45b','#59efd5','#dca2ff','#b75040'];
const NINK='#18191c', pal=['#26292b','#343638','#3c4240','#484a41','#595044','#4a3831','#32383b'];
const cavePoly=[[3000,396],[4330,396],[4330,725],[4050,725],[4050,983],[3290,983],[3290,725],[3000,725]];
const pools=[[[2825,748],[2994,736],[3280,745],[3280,980],[3170,1025],[2830,990]],[[4061,742],[4335,733],[4464,765],[4480,1002],[4147,1029],[4061,982]]];
const waterPoly=pools[0];
const outerRock=[[2830,375],[4480,375],[4490,1050],[2850,1050]];
const P=(x,y,h=0)=>authProject(x,y,h);
function pathAt(c,pts){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()}
function fillAt(c,pts,col,stroke=NINK,width=2){pathAt(c,pts);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.stroke()}}
function polyW(c,pts,col,stroke=NINK,width=2){fillAt(c,pts.map(v=>P(...v)),col,stroke,width)}
function lineAt(c,a,b,col,w=1){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.stroke()}
function lineW(c,a,b,col,w=1){lineAt(c,P(...a),P(...b),col,w)}
const prng=(a,b)=>(((Math.imul(a+393,1103515245)^Math.imul(b+891,2654435761))>>>0)%997)/997;
function hatch(c,pts,seed,intensity=1){
 c.save();pathAt(c,pts);c.clip();const xs=pts.map(x=>x[0]),ys=pts.map(x=>x[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0;
 const n=Math.min(180,Math.floor(w*h/330*intensity));
 for(let k=0;k<n;k++){const x=x0+w*prng(seed,k*3),y=y0+h*prng(seed+11,k*3+1),l=3+prng(seed+21,k*3+2)*11;lineAt(c,[x,y],[x+l,y-l*.63],k%5===0?'#c3a48548':'#14151a45',k%13===0?1.5:.8)}
 c.restore()
}
function authOval(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function authLight(c,x,y,rx,ry,col,alpha){
 c.save();c.translate(x,y);c.scale(1,ry/rx);const z=c.createRadialGradient(0,0,1,0,0,rx);z.addColorStop(0,col+Math.round(alpha*255).toString(16).padStart(2,'0'));z.addColorStop(1,col+'00');c.fillStyle=z;c.fillRect(-rx,-rx,2*rx,2*rx);c.restore()
}
// Bright core + local bounce light; every emitter attached to a crystal
// facet or a lamp. Keep outlines dark and never brighten empty screen areas.
function crystalBloom(c,x,y,rx,ry,col,strength){
 c.save();c.globalCompositeOperation='screen';
 authLight(c,x,y,rx,ry,col,strength);c.restore()
}
function facetStar(c,x,y,r,col,a){
 c.save();c.globalAlpha=a;c.translate(x,y);c.fillStyle=col;
 c.beginPath();c.moveTo(0,-r);c.lineTo(r*.15,-r*.15);c.lineTo(r*.75,0);c.lineTo(r*.15,r*.15);c.lineTo(0,r);c.lineTo(-r*.15,r*.15);c.lineTo(-r*.75,0);c.lineTo(-r*.15,-r*.15);c.closePath();c.fill();c.restore()
}
const crystalFacetUV=[
 [[.719,.12],[.597,.298],[.181,.393]],
 [[.968,.03],[.811,.137],[.536,.247]],
 [[.554,.03],[.452,.193],[.637,.288]],
 [[0.841, 0.077], [0.629, 0.216], [0.213, 0.346]]
];
function gemSprite(c,kind,x,y,width,t,decor=false,cracked=false){
 const i=5+kind,im=authModules[i],h=width*im.height/im.width,[u,v]=P(x,y),col=authColors[kind],
 still=authReduce.matches||real.Q4J?.state?.reduce,phase=still?0:t,
 pulse=.86+.14*Math.sin(phase*1.8+kind*1.9+x*.007),intensity=decor?.53:1;
 // Painted silhouette remains native, bounce follows its foot on the deck.
 crystalBloom(c,u,v-h*.52,width*.72,h*.79,col,.23*intensity*pulse);
 crystalBloom(c,u,v+1,width*.92,Math.max(14,width*.25),col,.33*intensity*pulse);
 c.save();if(decor)c.globalAlpha=.82;nativeSprite(c,i,x,y,width,1);c.restore();
 // Tiny refractions across actual model tips; no full-frame stars.
 for(const [k,[fx,fy]] of crystalFacetUV[kind].entries()){
  const a=still?(k===0?.87:.30):.17+.83*Math.pow(Math.max(0,Math.sin(phase*.95+k*2.4+x*.008)),5);
  const gx=u-width/2+width*fx,gy=v-h+h*fy;
  crystalBloom(c,gx,gy,width*.062,width*.062,col,a*.27*intensity);
  facetStar(c,gx,gy,(decor?3.4:5.3)*(width/155)*(.85+.22*a),'#fff0cf',a*intensity*(cracked?.65:1))
 }
 if(cracked){
  // Cracks sit on the same crystalline face, base and sprite scale never shift.
  const [fx,fy]=crystalFacetUV[kind][1],cx=u-width/2+width*fx,cy=v-h+h*fy;
  const a=[cx-width*.12,cy+h*.06],b=[cx-width*.025,cy+h*.16],d=[cx+width*.07,cy+h*.10],e=[cx+width*.12,cy+h*.23];
  for(const [j,k] of [[a,b],[b,d],[d,e],[b,[b[0]-width*.05,b[1]+h*.17]]]){
   lineAt(c,j,k,'#171a22',Math.max(1.7,width*.017));lineAt(c,[j[0]+1,j[1]+1],[k[0]+1,k[1]+1],col,.9);
  }
 }
}
const caveGems=[
 // Red earth is the geological blood motif, not an additional resource.
 // All decorative crystal feet remain outside the walkable shaft polygon.
 [3,2885,357,118],[0,3040,358,115],[3,3200,352,133],
 [1,3405,368,162],[3,3570,338,143],[2,3770,365,155],
 [3,3990,349,129],[1,4340,382,118],[3,4410,356,113],
 [1,2960,1000,136],[2,4300,1005,154],[3,3140,1037,130],[3,4125,1040,138]
];
function nativeSprite(c,index,x,y,w,flip=1){
 const im=authModules[index],[u,v]=P(x,y),h=w*im.height/im.width;
 c.save();c.translate(u,v);c.scale(flip,1);c.imageSmoothingEnabled=true;c.drawImage(im,-w/2,-h,w,h);c.restore()
}
function stone(c,x,y,h,w,seed){
 const [u,v]=P(x,y);const tip=u+(prng(seed,6)-.5)*w*.48,ledge=v-h*(.46+.27*prng(seed,4));
 const outline=[[u-w*.55,v-h*.05],[u-w*.45,v-h*.57],[tip,v-h],[u+w*.39,v-h*.79],[u+w*.58,v-h*.23],[u+w*.39,v],[u-w*.11,v+9]];
 fillAt(c,outline,pal[seed%pal.length],NINK,3.3);
 const ridge=[[u-w*.45,v-h*.57],[tip,v-h],[u+w*.06,ledge],[u-w*.11,v+9],[u-w*.55,v-h*.05]];
 fillAt(c,ridge,pal[(seed+2)%pal.length],NINK,1.5);
 const facet=[[tip,v-h],[u+w*.39,v-h*.79],[u+w*.58,v-h*.23],[u+w*.06,ledge]];
 fillAt(c,facet,'#626053',NINK,1.7);hatch(c,outline,seed,.85);
 lineAt(c,[tip,v-h],[u+w*.06,ledge],'#a28f725b',2);
}
function inkBeam(c,a,b,w,col,seed=7){
 const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2;
 const pts=[[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]];
 fillAt(c,pts,col,NINK,2.8);const side=[[a[0]-nx,a[1]-ny],[b[0]-nx,b[1]-ny],[b[0]-nx*.5,b[1]-ny*.5],[a[0]-nx*.5,a[1]-ny*.5]];
 fillAt(c,side,'#302b27',null);lineAt(c,pts[0],pts[1],'#c78b567f',1.6);hatch(c,pts,seed,1.5);
}
function pillar(c,x,y,h,w){ // support with a base sharing the floor plane
 const a=P(x-w/2,y),b=P(x+w/2,y),d=P(x+w/2,y-18);
 polyW(c,[[x-w/2,y,0],[x+w/2,y,0],[x+w/2,y,h],[x-w/2,y,h]],'#6b4534',NINK,3);
 polyW(c,[[x+w/2,y,0],[x+w/2,y-18,0],[x+w/2,y-18,h],[x+w/2,y,h]],'#38322e',NINK,2);
 for(let z=20;z<h;z+=34)lineW(c,[x-w/2,y,z],[x+w/2,y,z+2],'#ac795d',1.3);
 polyW(c,[[x-w/2-9,y+8],[x+w/2+9,y+8],[x+w/2+9,y-21],[x-w/2-9,y-21]],'#403732',NINK,2);
}
const supports=[3150,3670,4190];
function arch(c,x,y){
 const h=210,w=190;pillar(c,x-w/2,y,h*.57,24);pillar(c,x+w/2,y,h*.57,24);
 const A=[];for(let i=0;i<=9;i++){const a=Math.PI*i/9;A.push(P(x+Math.cos(a)*w/2,y,h*.57+Math.sin(a)*h*.44))}
 for(let i=1;i<A.length;i++){inkBeam(c,A[i-1],A[i],17,'#654536',i+21);authOval(c,...A[i],3.6,3.6,'#251d19');authOval(c,A[i][0],A[i][1]-1,1.6,1.6,'#aa8454')}
}
function pipe(c,pts,col='#855139',w=23){
 const p=pts.map(a=>P(...a));for(let i=1;i<p.length;i++){
  inkBeam(c,p[i-1],p[i],w,col,i+440);
  const a=p[i-1],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L*w*.5,ny=dx/L*w*.5;
  for(let j=28;j<L;j+=70){const qx=a[0]+dx*j/L,qy=a[1]+dy*j/L;lineAt(c,[qx+nx,qy+ny],[qx-nx,qy-ny],NINK,6);lineAt(c,[qx+nx+2,qy+ny],[qx-nx+2,qy-ny],'#9d7550',1.8)}
 }
}
function lamp(c,x,y,h=145){const [u,v]=P(x,y,h);
 lineW(c,[x,y,h+60],[x,y,h+12],NINK,4);fillAt(c,[[u-15,v-16],[u+15,v-16],[u+10,v+20],[u-10,v+20]],'#c9994a',NINK,3);fillAt(c,[[u-12,v-10],[u+11,v-10],[u+7,v+15],[u-7,v+15]],'#efc66c',NINK,1);lineAt(c,[u,v-12],[u,v+15],NINK,2);
}
function tile(c,x,y,w,d,seed){
 const pts=[[x+2,y+2],[x+w-3,y+2],[x+w-3,y+d-3],[x+2,y+d-3]].map(a=>P(...a));
 const tint=['#494137','#42423a','#403e38','#4b443b','#383932','#443e34'][seed%6];
 fillAt(c,pts,tint,'#242622',1.8);lineAt(c,pts[0],pts[1],'#8e82705e',1.4);lineAt(c,pts[0],pts[3],'#8d7a6155',1);hatch(c,pts,seed,1.85);
 if(seed%7===0){const u=(pts[0][0]+pts[2][0])/2,v=(pts[0][1]+pts[2][1])/2;lineAt(c,[u-11,v-2],[u+7,v+4],'#242623',1.6);lineAt(c,[u+7,v+4],[u+15,v],'#242623',1.5)}
}
function rail(c){
 for(let x=3020;x<=4300;x+=42){
  polyW(c,[[x-9,550,1],[x+9,550,1],[x+9,643,1],[x-9,643,1]],'#624634',NINK,1.8);
  lineW(c,[x-7,556,2],[x-7,636,2],'#a178505e',1.5)
 }
 for(const y of [568,627]){
  lineW(c,[3007,y,0],[4324,y,0],'#121616',12);
  lineW(c,[3007,y,3],[4324,y,3],'#6c655a',7);
  lineW(c,[3007,y,6],[4324,y,6],'#a49a7c',2);
  for(let x=3020;x<=4300;x+=42)for(let k of [-5,5]){const [u,v]=P(x+k,y,5);authOval(c,u,v,1.7,1.2,'#201e1a')}
 }
}
function buildNative(){
 // Separate backs/water and deck/walls, in world coordinates.
 const base=document.createElement('canvas');base.width=authW;base.height=authH;
 const b=base.getContext('2d');b.fillStyle='#10181a';b.fillRect(0,0,authW,authH);polyW(b,outerRock.map(([x,y])=>[x,y,-11]),'#303430','#171e1e',2);
 // The walkable rail bed is an inlaid paved shelf cut out of solid basalt,
 // not a rectangular island floating on water. Connect surrounding terrain.
 for(let j=0;j<24;j++){
  let x=2835+(j*137)%1630,y=404+(j*89)%638;
  const pts=[[x,y,-13],[x+100+prng(j,3)*120,y-15,-13],[x+143,y+65,-13],[x+31,y+91,-13]].map(q=>P(...q));
  fillAt(b,pts,j%2?'#363934':'#2b302d','#1b2423',1.5);hatch(b,pts,60+j,1.2)
 }

 // Depth silhouette. Discrete matte geological strata, no photographic plate.
 // Backmost strata uses the same granular native modules, darkened by depth.
 // Deep cavern behind the nearer strata. Full matte inked silhouettes and
 // high piles at the rear give distance, never a flat empty void.
 for(const [idx,x,y,w,f] of [[0,2910,295,500,-1],[0,3240,310,675,1],[1,3570,300,740,-1],[0,3860,300,660,-1],[1,4220,300,770,1],[0,4480,295,530,1]]){b.save();b.globalAlpha=.48;nativeSprite(b,idx,x,y,w,f);b.restore()}
 for(const [idx,x,y,w,f] of [[1,3050,332,650,-1],[0,3460,328,440,1],[1,3910,320,680,1],[0,4380,330,550,-1]]){b.save();b.globalAlpha=.82;nativeSprite(b,idx,x,y,w,f);b.restore()}
 // Individually authored native-style rock props, real ground-foot anchors;
 // they overlap the low rear rock silhouette to create a coherent cave depth.
 for(const [idx,x,y,w,f] of [[0,3040,370,490,1],[1,3350,385,610,1],[0,3680,370,510,-1],[1,4060,385,660,-1],[0,4370,380,395,1]])nativeSprite(b,idx,x,y,w,f);

 // Biomechanical mineral ribs embedded in rear strata; colored channels are local.
 for(let k=0;k<5;k++){
  const x=3030+k*310;for(let j=0;j<3;j++){const y=394;lineW(b,[x+j*14,y,66],[x+26+j*14,y,179+prng(k,j)*55],NINK,6);lineW(b,[x+j*14,y,66],[x+26+j*14,y,179+prng(k,j)*55],j===1?'#3b9184':'#425952',2)}
 }
 // Small ferric mineral channels embedded in actual rock (only at red ledges).
 for(const [wx,wy] of [[3200,352],[3570,338],[3990,349]]){
   const pts=[[wx-24,wy,33],[wx-35,wy,65],[wx+8,wy,84],[wx+3,wy,112]];
   for(let j=1;j<pts.length;j++){lineW(b,pts[j-1],pts[j],'#1e191c',7);lineW(b,pts[j-1],pts[j],'#8f4939',3.4);lineW(b,pts[j-1],pts[j],'#c77354',1.2)}
 }
 // Water lies below the same physical floor. Render the exact projected pool.
 for(const q of pools){
  // Draw the sloped bank face from the rocky surface down to liquid, at
  // every boundary vertex; terrain and water explicitly share x/y.
  polyW(b,q.map(([x,y])=>[x,y,-31]),'#102f36','#101e1e',3);
  for(let j=0;j<q.length;j++){const a=q[j],e=q[(j+1)%q.length],pts=[P(...a,-10),P(...e,-10),P(...e,-31),P(...a,-31)];fillAt(b,pts,'#292d29','#161d1c',1.2);hatch(b,pts,20+j,1.1)}
 }
 // Shadow strata partly submerged, built on the same lower plane.

 const deck=document.createElement('canvas');deck.width=authW;deck.height=authH;const d=deck.getContext('2d');
 // Cut vertical basalt edges, visible around the union of the walkable cavern.
 for(let i=0;i<cavePoly.length;i++){
  const a=cavePoly[i],b=cavePoly[(i+1)%cavePoly.length];if(i===0)continue;
  const f=[P(...a),P(...b),P(...b,-12),P(...a,-12)];fillAt(d,f,i%2?'#333936':'#30352e',NINK,3);hatch(d,f,81+i,1.1);
  lineAt(d,P(...a),P(...b),'#9b8970a0',2)
 }
 d.save();pathAt(d,cavePoly.map(a=>P(...a)));d.clip();
 fillAt(d,cavePoly.map(a=>P(...a)),'#3a3d38',null);
 for(let y=396,j=0;y<983;y+=62,j++)for(let x=2960+(j%2)*35,k=0;x<4330;x+=94,k++)tile(d,x,y,94,62,j*19+k+19);
 // Material tooth from approved game mural pigment, stripped of low-frequency
 // image content. It cannot introduce another perspective, rail or object.
 d.save();d.globalCompositeOperation='overlay';d.globalAlpha=.9;d.fillStyle=d.createPattern(authModules[4],'repeat');d.fillRect(0,0,authW,authH);d.restore();
 rail(d);d.restore();
 // Exact support feet on rear edge, not a floating decorative backdrop.
 for(const x of [3150,3670])arch(d,x,412);
 pipe(d,[[3018,412,118],[3080,412,118],[3080,412,175],[3470,412,175],[3470,412,124],[4130,412,124],[4130,412,77],[4290,412,77]],'#77503a',20);
 for(const x of [3100,3450,3860,4215])lamp(d,x,412,146);
 // One pump asset built on the exact rear edge, pipe remains geometry.
 const [pumpX,pumpY]=P(4150,413);authOval(d,pumpX,pumpY+2,102,12,'#151b18c0');nativeSprite(d,2,4150,413,236,1);
 // Mineral rim stones outside playable area, not in the path.
 for(const [idx,x,y,w,f] of [[1,2900,530,170,-1],[0,2915,700,155,1],[1,4450,555,179,1],[0,4410,725,164,-1],[1,3010,1020,276,-1],[0,4310,1035,218,1],[1,3180,1060,235,1],[1,4110,1060,235,-1]])nativeSprite(d,idx,x,y,w,f);
 authStatic=base;authDeck=deck;
}
function drawWater(t){
 const still=authReduce.matches||real.Q4J?.state?.reduce;
 ac.save();ac.beginPath();for(const q of pools){q.forEach(([x,y],i)=>i?ac.lineTo(...P(x,y,-31)):ac.moveTo(...P(x,y,-31)));ac.closePath()}ac.clip();
 // The visible crystal clusters at each pool rim produce colored bands only inside water.
 for(const [kind,x,y,w] of [[1,2960,1000,136],[3,3140,1037,130],[2,4300,1005,154],[3,4125,1040,138]]){
  const [u,v]=P(x,y-48,-31),col=authColors[kind],phase=still?0:t;
  crystalBloom(ac,u,v,w*.72,w*.31,col,.29+.045*Math.sin(phase*1.7+kind));
  for(let j=0;j<15;j++){
   const yy=v-j*3.1,xx=u+Math.sin(phase*2+j*1.72+kind)*6,
    span=(w*.42)*(1-j/18)*(.43+.57*prng(j,kind+6));
   ac.globalAlpha=(.23+.20*Math.sin(phase*1.8+j*.53)**2)*(1-j/22);
   lineAt(ac,[xx-span*.5,yy],[xx+span*.5,yy-1],col,j%4===0?2:1);
  }ac.globalAlpha=1
 }
 for(let j=0;j<300;j++){
  const x=2920+prng(j,4)*1490,y=390+prng(j,8)*670,l=18+prng(j,15)*44,t0=still?0:t;
  let dx=Math.sin(t0*.85+j*.72)*9;lineW(ac,[x+dx,y,-31],[x+l+dx,y+2,-31],j%7===0?'#83b3a09c':j%3===0?'#4c817b9c':'#345f5e98',j%9===0?2.5:1.6)
 }
 ac.restore()
}
function valve(x,y,h,t){const [u,v]=P(x,y,h);authOval(ac,u,v,21,21,NINK);authOval(ac,u,v,17,17,'#8f6245');authOval(ac,u,v,13.5,13.5,'#292b29');const theta=(authReduce.matches||real.Q4J?.state?.reduce?0:t)*.31;
 for(let j=0;j<6;j++){const a=j*Math.PI/3+theta;lineAt(ac,[u,v],[u+12*Math.cos(a),v+12*Math.sin(a)],'#b27c51',3.3)}authOval(ac,u,v,4,4,'#ae8654')
}
function crystal(c,x,y,h,w,col,seed){const a=[[x-w*.5,y],[x-w*.43,y-h*.56],[x-w*.06,y-h],[x+w*.42,y-h*.67],[x+w*.52,y-h*.14],[x+w*.18,y+1]];fillAt(c,a,col,NINK,2.7);
 fillAt(c,[a[1],a[2],[x+w*.03,y-h*.18],a[0]],'#2e3938',NINK,1.2);
 fillAt(c,[a[2],a[3],[x+w*.03,y-h*.18]],seed%2?'#a5c3ad':'#c1a984',NINK,1.2);
 lineAt(c,a[2],[x+w*.03,y-h*.18],'#f2d6ab9b',1.6);hatch(c,a,seed,.8);
}
// Reflected color travels over actual stone plane, clipped to the walkable deck.
// Narrow hatching strokes, broken by regular seams, not a glowing floor sticker.
function floorMineralLight(t){
 const still=authReduce.matches||real.Q4J?.state?.reduce,phase=still?0:t;
 ac.save();pathAt(ac,cavePoly.map(a=>P(...a)));ac.clip();
 for(const i of [3,4,5]){
  const [x,y,kind]=seams[i],level=s.ore[i];if(level>=3)continue;
  const col=authColors[kind],[u,v]=P(x,y),strength=(level===2?.14:.34)*(.9+.1*Math.sin(phase*1.2+i));
  crystalBloom(ac,u,v+12,level===2?52:115,level===2?16:40,col,strength);
  ac.globalCompositeOperation='screen';
  const maxRadius=level===2?40:102;
  for(let j=0;j<23;j++){
   const dx=(prng(i*317+j,21)-.5)*maxRadius*2,dy=prng(i*317+j,72)*maxRadius*.8,
    fall=Math.exp(-(dx*dx+dy*dy*1.5)/(maxRadius*66)),pulse=.75+.25*Math.sin(phase*1.4+j*.7)**2;
   ac.globalAlpha=fall*.24*pulse*(level===2?.45:1);
   const start=[x+dx,y+dy,.6],end=[x+dx+8+prng(i,j)*17,y+dy,.6];
   lineW(ac,start,end,col,j%7===0?1.9:1)
  }
  ac.globalAlpha=1;ac.globalCompositeOperation='source-over';
 }
 ac.restore()
}
function authOre(i,t){
 const [x,y]=P(...seams[i].slice(0,2)),kind=seams[i][2],level=s.ore[i],col=authColors[kind];
 if(level===3){authOval(ac,x,y+1,40,8,'#191e1b99');return}
 authOval(ac,x,y+1,61,13,'#101b1a88');
 if(level===2){crystalBloom(ac,x,y-19,36,38,col,.23);crystal(ac,x,y-3,35,27,col,i);facetStar(ac,x,y-31,4,'#fff4da',.85);return}
 const width=kind===2?186:kind===1?169:158;
 gemSprite(ac,kind,seams[i][0],seams[i][1],width,t,false,level===1);
}

function authText(x,y,txt,col='#e8dbaf'){
 ac.save();ac.font='700 20px MineBrush1459,serif';ac.textAlign='center';const w=ac.measureText(txt).width+18;ac.fillStyle='#152018e8';ac.fillRect(x-w/2,y-29,w,31);ac.strokeStyle='#9b8155';ac.strokeRect(x-w/2+.5,y-28.5,w-1,30);ac.fillStyle=col;ac.fillText(txt,x,y-6);ac.restore()
}
function authCavePaint(t){
 const still=authReduce.matches||real.Q4J?.state?.reduce,key=screen444.width+'x'+screen444.height;if(t-authLast<1/24&&authSize===key)return;
 authLast=t;authSize=key;if(!authStatic)buildNative();
 ac.setTransform(1,0,0,1,0,0);ac.drawImage(authStatic,0,0);drawWater(t);
 for(const [kind,x,y,w] of caveGems)if(y<420)gemSprite(ac,kind,x,y,w,t,true);
 ac.drawImage(authDeck,0,0);floorMineralLight(t);
 for(const [kind,x,y,w] of caveGems)if(y>=420)gemSprite(ac,kind,x,y,w,t,true);
 valve(3470,412,125,t);valve(4129,412,124,-t);
 // Outlet water descends into right pool. Source and landing use same plane.
 const [wx,wy]=P(4318,743,-10),[tx,ty]=P(4318,743,-31),flow=still?0:t;
 for(let j=0;j<4;j++){const dx=j*2.2-3.8,phase=(flow*1.5+j*.21)%1;lineAt(ac,[wx+dx,wy+phase*8],[tx+dx,ty-2],'#66b0a1a8',1.7)}
 for(let j=0;j<3;j++){const r=8+((flow*.65+j*.31)%1)*16;ac.save();ac.strokeStyle='#73b1a175';ac.lineWidth=1.2;ac.beginPath();ac.ellipse(tx,ty,r,r*.34,0,0,Math.PI*2);ac.stroke();ac.restore()}
 for(const x of [3100,3450,3860,4215]){const [u,v]=P(x,412,146),[gx,gy]=P(x,440);const light=still?.28:.24+.055*Math.sin(t*1.7+x*.01);crystalBloom(ac,u,v,44,51,'#ffd27b',light);crystalBloom(ac,gx,gy,67,20,'#ffb962',light*.70)}
 const [u,w]=P(p.x,p.y),move=hypot(p.vx,p.vy)>9,swing=(t-swingTime)/.44;
 const draw=[3,4,5].map(i=>({y:seams[i][1],fn:()=>authOre(i,t)}));
 draw.push({y:p.y,fn:()=>{
  authOval(ac,u,w+1,25,8,'#090e0fba');
  ac.save();ac.translate(u,w);const opts={i:0,skin:'original',evo:true,face:p.face,height:1.75*80,time:still?0:t,actor20:authActor,cycle:(t*1.78)%1,move:swing<1?'attack':move?'walk':'idle',run:+move,progress:swing<1?clamp(swing,0,1):0,poseOnly:true,still};
  if(!real.Q15Team?.draw?.(ac,opts))real.Q73Rig?.draw?.(ac,opts);
  if(swing<1){ac.save();ac.translate(p.face*17,-63);ac.scale(p.face,1);ac.rotate(-1.20+Math.sin(swing*Math.PI)*1.6);lineAt(ac,[1,4],[52,4],NINK,8);lineAt(ac,[1,4],[52,4],'#b18b59',4);lineAt(ac,[52,-10],[52,17],NINK,10);lineAt(ac,[52,-10],[52,17],'#8c9290',6);ac.restore()}
  ac.restore()
 }});
 draw.sort((a,b)=>a.y-b.y).forEach(o=>o.fn());
 for(const q of dust){const f=(t-q.t)/.66;if(f>1||f<0)continue;const [x,y]=P(q.x,q.y);ac.globalAlpha=1-f;for(let j=0;j<9;j++){const a=j*2.399,factor=25+10*(j%3);authOval(ac,x+Math.cos(a)*factor*f,y-30-Math.sin(Math.PI*f)*factor*.65,2+2*(1-f),1+1.5*(1-f),j%2?q.col:'#9f805d')}ac.globalAlpha=1}
 const k=Shaft.near(s,p);
 if(k.startsWith('hit')){const i=+k[3],[a,b]=P(...seams[i].slice(0,2));authText(a+(u<a?90:-90),b-110,Shaft.labels[i],authColors[seams[i][2]])}
 else if(k==='return08'){const [a,b]=P(3074,602);authText(a+25,b-65,'‹ Bơm 08')}
 const ratio=screen444.width/screen444.height;let viewW,viewH,viewX,viewY;
 if(ratio>=authW/authH){viewW=authW;viewH=viewW/ratio;viewX=0;viewY=clamp(w-viewH*.65,0,authH-viewH)}
 else{viewH=authH;viewW=viewH*ratio;viewX=clamp(u-viewW*.46,0,authW-viewW);viewY=0}
 g.setTransform(1,0,0,1,0,0);g.drawImage(authWorld,viewX,viewY,viewW,viewH,0,0,screen444.width,screen444.height);
 host.dataset.visualCandidate='mining1459';if(authEntered<0){authEntered=t;if(!still)screen444.animate?.([{opacity:.25},{opacity:1}],{duration:235,easing:'ease-out'})}
}

const q4Fade=()=>false,ink='#100e0a',rust='#a04420',rim='#c28d53',hues=['#ff9746','#83ebca','#e0ff62','#ffc573','#84efd1','#efaece']
let VW=1120,VH=630,ixCam=0,iyCam=0,ctx=g,plate,short,water,grain
const project=(x,y,h=0)=>pr(x,y,z(y)+h)
function size(){
 const scale=Math.min(innerWidth/480,innerHeight/630)
 VW=clamp(innerWidth/scale,480,1450);VH=clamp(innerHeight/scale,540,1020)
 if(innerWidth/innerHeight>1450/630)VH=VW*innerHeight/innerWidth
 if(innerHeight/innerWidth>1020/480)VW=VH*innerWidth/innerHeight
 screen444.width=Math.round(VW);screen444.height=Math.round(VH)
}
function line(x,y,u,v,w,col){
 ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
}
function beam(a,b,w,col){line(...a,...b,w+3,ink);line(...a,...b,w,col);line(a[0],a[1]-w*.3,b[0],b[1]-w*.3,.85,'#eab369a0')}
function oval(x,y,w,h,col){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,PI*2);ctx.fill()}
function glow(x,y,w,h,col,a){Q90Block.glow(ctx,x,y,w,h,col,a)}
function prop(id,x,y,w,v=0){
 const im=Q14Props.cut(id,v),[u,b]=project(x,y),h=im.height*w/im.width
 ctx.drawImage(im,u-w/2,b-h,w,h)
 if(id==='lamp'){glow(u+w*.29,b-h*.68,58,60,'#ffaa3d',.6);glow(u+w*.28,b,108,46,'#ffc953',.23)}
}
function sign(x,y,text,col='#ffe1a1',h=24){
 ctx.save();ctx.translate(x,y);ctx.rotate(-.083);ctx.font=h*.72+'px ButDe444';ctx.textAlign='center';let w=ctx.measureText(text).width+20
 ctx.fillStyle='#17150ff5';ctx.fillRect(-w/2,-h*.58,w,h*1.16);ctx.strokeStyle='#bd894d';ctx.lineWidth=1;ctx.strokeRect(-w/2+2,-h*.58+2,w-4,h*1.16-4)
 ctx.fillStyle=col;ctx.fillText(text,0,h*.23);ctx.restore()
}
function wheel(x,y,r,t){
 ctx.save();ctx.translate(x,y);ctx.scale(1,.94);ctx.rotate(t)
 for(let j=0;j<25;j++){ctx.rotate(2*PI/25);ctx.fillStyle='#42271a';ctx.fillRect(-r*.063,r*.86,r*.126,r*.16);line(-r*.064,r*.9,-r*.064,r,1.5,rim)}
 for(const [rad,w,color] of [[.9,.17,ink],[.9,.115,'#79472a'],[.94,.012,rim],[.86,.012,'#c38345'],[.75,.04,ink],[.75,.015,rim]]){
 ctx.strokeStyle=color;ctx.lineWidth=r*w;ctx.beginPath();ctx.arc(0,0,rad*r,0,7);ctx.stroke()}
 for(let j=0;j<8;j++){ctx.rotate(PI/4);beam([0,0],[0,r*.85],r*.084,'#74432b');oval(0,r*.89,r*.027,r*.027,'#f6bd65')}
 for(const [rad,col] of [[.34,ink],[.31,rim],[.28,'#34251a'],[.19,'#94623c'],[.145,ink]])oval(0,0,r*rad,r*rad,col)
 ctx.restore()
}
function deck([x,y,w,d],i){
 const Y=y+d,X=x+w,a=project(x,y),b=project(X,y),c=project(x,Y),e=project(X,Y)
 const material=Q90Block.canvas(w,d),m=material.getContext('2d')
 Q14Paving.floor(m,w,d,'port',i===3,false);Q14Paving.wet(m,w,d,i===3?2:4,0,true)
 ctx.save();ctx.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(c[0]-a[0])/d,(c[1]-a[1])/d,...a);ctx.drawImage(material,0,0);ctx.restore()
 if(i===2||i===3||i===6){
  for(let u=x;u<X;u+=24)beam(project(u,y+d*.31),project(u,y+d*.69),6,'#553a28')
  for(let f of [.38,.62])beam(project(x,y+d*f),project(X,y+d*f),4,'#aa8d68')
 }
 if(i!==1&&i!==4){
  for(let u=x;u<X;u+=65){
   let v=Math.min(u+65,X);beam(project(u,Y),project(v,Y,-39),5,'#673822');beam(project(u,Y,-39),project(v,Y),4,'#613721')
   if(((u-x)/65)%4===0){beam(project(u,Y,-30),project(u,Y,-220),16,'#342820');beam(project(u,Y,-112),project(u+60,Y,-38),7,'#73401f')}
  }
  for(let k of [2,-37])beam(project(x,Y,k),project(X,Y,k),8,'#5f3a22')
 }
 for(let f of i===1||i===4?[]:[y,Y]){
  for(let u=x;u<X;u+=70)beam(project(u,f),project(u,f,27),4,'#60422f')
  beam(project(x,f,28),project(X,f,28),3,'#895634')
 }
}
function wire(x,y,u,v,sag=42){
 ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)/2,(y+v)/2+sag,u,v);ctx.lineWidth=4;ctx.strokeStyle='#100b08';ctx.stroke()
}
function factory(x,y,w,d,h,kind){
 ctx.save();ctx.translate(0,-z(y+d)*IZ*IZOOM);Q14Front.lot({x,y,w,d,h,kind,seed:x===74?((4-(1009*x+43*y+533))%8+8)%8:0},0);ctx.restore()
}
// Bơm 08: Khang's anchored workbench. Three glass vessels, each has a
// structurally different silhouette, clamps and local glass highlights.
// Original world projection, walk mesh, workbench interaction unchanged.
function alchemyStation1461(x,y){
 const [u,v]=project(x,y),edge='#15130e',brass='#92734b',light='#c1a16b',dark='#332b21';
 ctx.save();ctx.translate(u,v);
 const poly=(a,c,e=edge,w=1.5)=>{ctx.beginPath();for(let i=0;i<a.length;i++)i?ctx.lineTo(...a[i]):ctx.moveTo(...a[i]);ctx.closePath();ctx.fillStyle=c;ctx.fill();if(w){ctx.strokeStyle=e;ctx.lineWidth=w;ctx.stroke()}};
 const outlined=(d,c,w=1.5)=>{let q=new Path2D(d);ctx.fillStyle=c;ctx.fill(q);ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke(q);return q};
 const screw=(a,b)=>{oval(a,b,1.8,1.8,edge);oval(a,b-.35,.8,.8,light)};
 // Foot shadows and projected top; table is a proper depth-bearing iron frame.
 oval(0,2,60,12,'#08090870');oval(-43,3,9,3,'#08090694');oval(42,0,9,3,'#08090694');
 for(let [a,b,h] of [[-43,-5,31],[39,-12,30],[-32,2,32],[45,-4,33]]){
  poly([[a-3,b],[a+3,b-1],[a+3,b-h],[a-3,b-h+1]],dark);line(a-1,b-1,a-1,b-h+2,1,brass);poly([[a-5,b],[a+5,b-1],[a+5,b+2],[a-5,b+3]],'#4f402e',edge,1);
 }
 beam([-39,-12],[39,-18],3,'#58482d');beam([-32,-2],[43,-8],3,'#695139');
 // The near lip occludes the vessel base; worn copper bevels and timber hatching.
 poly([[-57,-39],[45,-46],[59,-35],[-45,-28]],'#585548');
 poly([[-45,-28],[59,-35],[58,-28],[-45,-21]],'#513f2e');
 poly([[-57,-39],[-45,-28],[-45,-21],[-57,-32]],'#2f2920');
 line(-53,-38,44,-44,1.2,'#a08a61');line(-43,-28,57,-35,1.4,light);
 for(let j=0;j<19;j++){const a=-50+j*5.5;line(a,-37-j*.31,a+6,-33-j*.31,.75,j%3?'#26251c90':'#b79a6c80')}
 for(const a of [-38,-5,27,51])screw(a,-25-(a+40)*.065);
 // Tool rack: metal pipe posts behind the three different containers.
 beam([-49,-40],[-49,-84],4,'#59462d');beam([48,-47],[48,-90],4,'#59462d');
 beam([-49,-84],[-17,-86],3,'#6a5338');beam([15,-88],[48,-90],3,'#6a5338');line(-47,-85,-19,-87,1,'#b59a69');line(17,-89,46,-91,1,'#b59a69');
 // Glass rendering is dark mineral glass, not flat coloured fill.
 const vessel=(ox,oy,shape,liquid,base,cap)=>{
  ctx.save();ctx.translate(ox,oy);oval(0,1,13,3,'#11100cb3');
  const q=outlined(shape,'#232c28',2);ctx.save();ctx.clip(q);
  const gr=ctx.createLinearGradient(-13,0,13,-37);gr.addColorStop(0,'#19231f');gr.addColorStop(.3,base);gr.addColorStop(.6,liquid);gr.addColorStop(1,'#252f29');
  ctx.fillStyle=gr;ctx.fillRect(-16,-22,32,28);
  oval(0,-22,12,3,liquid+'b0');line(-11,-20,10,-20,1.2,liquid+'88');
  const glassShard=new Path2D('M-3 -5 L-6 -12 L2 -18 L5 -11 L3 -4 Z');ctx.fillStyle=liquid+'92';ctx.fill(glassShard);ctx.strokeStyle='#17211d';ctx.lineWidth=1;ctx.stroke(glassShard);line(2,-18,0,-7,.8,liquid);
  for(let j=0;j<7;j++){const a=-7+j*2.5,b=-3-((j*7)%16);oval(a,b,.8+(j%3)*.3,.9,liquid+'aa')}
  line(-10,-28,-10,-5,2.3,'#d1c69b85');line(-8,-28,-7,-12,.9,'#f0e0afba');line(9,-28,9,-4,1.4,'#101715bd');
  ctx.restore();
  // Antiqued brackets, cap flanges and seams, not a cartoon outline.
  beam([-10,-2],[10,-2],3,dark);line(-8,-3,8,-3,1.1,brass);
  cap();ctx.restore();
 };
 // Acid retort, rebreather canister, reagent ampoule.
 vessel(-29,-35,'M-5 -43 L5 -43 L5 -30 Q15 -20 13 -7 Q10 0 -1 0 Q-14 -1 -14 -9 Q-14 -21 -5 -30 Z','#ce9852','#68422d',()=>{beam([-7,-43],[7,-43],4,'#746342');line(-5,-48,5,-48,3,dark);beam([-4,-44],[-4,-32],2,'#9b815b')});
 vessel(0,-37,'M-10 -47 Q0 -52 10 -47 L11 -6 Q5 1 0 1 Q-10 1 -11 -6 Z','#75c7b4','#355d56',()=>{beam([-12,-46],[12,-46],4,'#746342');beam([-13,-33],[13,-33],3,'#6f5b3f');beam([-13,-7],[13,-7],3,'#6f5b3f');line(-13,-45,-13,-7,2,brass);line(13,-45,13,-7,2,brass);screw(-11,-32);screw(11,-8);line(0,-51,0,-55,4,brass)});
 vessel(31,-40,'M-5 -45 L5 -45 L6 -34 Q12 -30 12 -20 L10 -5 Q4 3 -4 1 Q-11 0 -12 -9 L-12 -23 Q-11 -29 -5 -34 Z','#a4ba68','#4f653e',()=>{beam([-7,-45],[7,-45],4,'#6a5c3e');beam([-11,-13],[11,-13],3,'#756240');line(-12,-32,-11,-6,1.8,brass);screw(8,-14)});
 // One braided copper hose and valve run along the existing rack.
 const hose=new Path2D('M-29 -82 Q-29 -86 -17 -86 L-7 -87 Q0 -87 0 -92 M31 -85 Q31 -89 43 -90 L48 -90');
 ctx.lineWidth=4;ctx.strokeStyle=edge;ctx.stroke(hose);ctx.strokeStyle='#8f6745';ctx.lineWidth=2;ctx.stroke(hose);line(-16,-86,-8,-87,.8,light);
 oval(48,-68,7,7,edge);oval(48,-68,5.2,5.2,'#69563c');line(48,-68,51,-71,1.2,'#dfb678');
 // Subtle material-bound light spills onto tabletop only.
 ctx.save();ctx.globalCompositeOperation='screen';glow(-29,-34,13,6,'#bf8d47',.19);glow(0,-36,13,6,'#60b2a1',.18);glow(31,-39,13,6,'#91ad62',.17);ctx.restore();
 ctx.restore();
}
// Local alchemy motion: bubbles stay inside each vessel, existing lamp hue
// never brightens the whole scene; reduced-motion keeps the exact static plate.
function alchemyLife1461(t){
 if(authReduce.matches||real.Q4J?.state?.reduce)return;
 const [u,v]=project(202,543);
 if(u<-75||u>VW+75||v<-30||v>VH+96)return;
 ctx.save();ctx.translate(u,v);
 const phases=[[-29,-35,'#ce9852'],[0,-37,'#75c7b4'],[31,-40,'#a4ba68']];
 for(let i=0;i<phases.length;i++){const [x,y,c]=phases[i];for(let j=0;j<3;j++){const f=(t*.34+j/3+i*.16)%1,xx=x+(j-1)*3+sin(f*4+i)*.7,yy=y-5-f*15;oval(xx,yy,.8+.25*(1-f),.85,c+Math.round((.17+.42*sin(f*PI))*255).toString(16).padStart(2,'0'));}glow(x,y-12,8,10,c,.05+.04*sin(t*1.7+i));}
 ctx.restore();
}
// Ore trolley: original foundry palette, 3D bin, visible reinforcing ribs,
// mechanical axles and raw angular crystals. Animation is visual only.
let trolley1461,cartAngle1461=0,cartOld1461=null,trolleyWheel1461;
function makeTrolley1461(){
 const body=Q90Block.canvas(116,86),old=ctx;ctx=body.getContext('2d');ctx.translate(58,63);
 const e='#14110e',b='#8a6644',p=(pts,c,w=1.4)=>{ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=e;ctx.lineWidth=w;ctx.stroke()};
 // Far axle & undercarriage are behind the deep hopper.
 beam([-31,1],[28,-4],5,'#494132');beam([-22,1],[-22,-12],3,'#7b6b4b');beam([24,-4],[24,-16],3,'#7b6b4b');
 p([[-43,-25],[-31,-38],[42,-41],[50,-29],[39,-25],[-35,-20]],'#3a3a31');
 p([[-38,-31],[42,-36],[44,-28],[-34,-23]],'#171a16');
 p([[-43,-25],[-34,-8],[34,-13],[48,-28],[39,-25],[-35,-20]],'#332d24');
 p([[-34,-20],[39,-25],[33,-9],[-29,-4]],'#6c392d');p([[39,-25],[50,-30],[40,-13],[33,-9]],'#3b2c22');
 // Oxidized iron panel seams and battered top band.
 for(let j=0;j<5;j++){const x=-28+j*13,y=-20-j*.8;line(x,y,x+3,y+14,3,'#251d17');line(x+1,y,x+4,y+13,.9,'#b78a59');oval(x+2,y+3,1.3,1.3,'#c2a16d');oval(x+4,y+11,1.2,1.2,'#4a2c1c')}
 beam([-40,-24],[39,-29],4,'#72543c');beam([-30,-6],[34,-11],4,'#574739');line(-35,-23,34,-28,1, '#c7a06a');
 for(let j=0;j<13;j++){let x=-28+j*4.9;line(x,-16-j*.28,x+4,-12-j*.22,.65,j%3?'#251c1788':'#c5976577')}
 ctx=old;
 trolley1461=body;
 trolleyWheel1461=part(30,30,()=>{wheel(0,0,12,.1);oval(0,0,3.1,3.1,'#aaa07a');oval(-.5,-.5,1.1,1.1,'#e0c18a')});
}
function drawTrolley1461(u,w,t,moving,bag){
 if(!trolley1461)makeTrolley1461();
 const face=p.face<0?-1:1,cx=u-face*73,cy=w-3;
 if(cartOld1461!==null&&moving&&!authReduce.matches&&!real.Q4J?.state?.reduce)cartAngle1461+=hypot(p.x-cartOld1461[0],p.y-cartOld1461[1])*.065;
 cartOld1461=[p.x,p.y];
 ctx.save();ctx.translate(cx,cy);ctx.scale(face,1);
 oval(0,4,45,7,'#09090688');oval(-25,4,13,4,'#090906b5');oval(25,0,13,4,'#090906b5');
 // Connected drawbar, ring joint, actual wheel rotation only when advancing.
 beam([38,-13],[57,-23],4,'#4b3a2c');beam([57,-23],[73,-19],3,'#8e7652');
 oval(57,-23,4,4,'#211c16');oval(57,-23,2,2,'#aa8960');
 for(const [x,y] of [[-25,-1],[24,-4]]){ctx.save();ctx.translate(x,y);ctx.rotate(cartAngle1461);ctx.drawImage(trolleyWheel1461,-15,-15);ctx.restore()}
 ctx.drawImage(trolley1461,-58,-63);
 // Individual rough ore pieces, angular facets and narrow edges, not spheres.
 const palette=[['#412c20','#8f6440','#d9a566'],['#20433e','#438c7e','#93d9c1'],['#3a2d43','#785b83','#caabce']];
 for(let i=0;i<3;i++)if(bag[i]){
  const col=palette[i],x=-23+i*21,y=-29-i*.65;
  for(let j=0;j<Math.min(3,bag[i]);j++){
   const a=x+j*5-3,h=12+(i+j)%3*4;
   ctx.save();ctx.translate(a,y);const gem=authModules[5+i],gw=16+j*2,gh=gw*gem.height/gem.width;ctx.imageSmoothingEnabled=true;ctx.drawImage(gem,-gw/2,-gh+1,gw,gh);ctx.restore();
  }
  glow(x,y+3,12,8,col[2],.13);
 }
 ctx.restore();
}
function bake(){
 let old=[VW,VH,ixCam,iyCam]
 VW=2700;VH=1740;ixCam=1020;iyCam=650
 plate=Q90Block.canvas(VW,VH);ctx=plate.getContext('2d')
 ctx.save()
 ctx.translate(...pr(0,0));ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,0,0)
 ctx.drawImage(art.dao,0,0,1600,245,-400,-616,3010,465)
 ctx.fillStyle='#3d211475';ctx.fillRect(-400,-615,3010,480);ctx.restore()
 for(let j=0;j<14;j++){
 let x=j*196-248
 box3(x,-210,-94,196,351,154,'#312820','#2e281d','#423524')
 if(j===4||j===10)factory(x,-117,116,90,215,'tower')
 }
 for(let [x,y,w,h,k] of [[70,70,198,224,'warehouse'],[282,36,192,165,'repair'],[579,-72,147,251,'tower'],[724,-46,183,154,'bai-xe'],[1090,-56,189,144,'container'],[1430,-64,205,256,'hall'],[1740,87,224,204,'warehouse']])factory(x,y,w,124,h,k)
 for(let x of [1960]){
   for(let i=0;i<4;i++){
    const a=project(x-100,470+i*40),b=project(x+140,470+i*40);beam(a,b,17,i%2?'#775533':rust)
   }
   wheel(...project(x-73,604),136,.6)
 }
 const [a,b]=project(1170,702)
 wheel(a,b+20,148,.28)
 wheel(a-192,b+96,84,.4)
 for(let i=0;i<4;i++){
  const [x,y]=project(762,419+i*20),[u,v]=project(1362,419+i*20)
  beam([x,y],[u,v],12,i%2?rust:'#756039')
  for(let j=0;j<11;j++)beam([x+20+j*55,y-9-j*4.6],[x+20+j*55,y+9-j*4.6],4,'#4d3725')
 }
 for(let x of [550,1440]){
  let [u,v]=project(x,320);beam([u,v-410],[u,v+425],23,'#33271c')
  for(let i=0;i<10;i++)beam([u-12,v-395+i*78],[u+12,v-395+i*78],5,'#634128')
 }
 box3(40,140,-18,452,264,93,'#191a11','#17120f','#343123')
 box3(1590,140,-18,445,290,89,'#191a11','#17120f','#343123')
 for(let j=0;j<9;j++)beam(project(735+70*j,154),project(735+70*j,86,12),7,'#583824')
 foundry()
 decks.forEach(deck)
 for(const [a,b] of [[300,690],[602,518],[1460,690],[1740,621]]){
  let [u,v]=project(a,b)
  ctx.save();ctx.translate(u,v);ctx.transform(1,-.08,.15,.53,0,0)
  for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(0,0,48-j*5,0,2*PI);ctx.strokeStyle=j?'#100c0962':'#bd905d80';ctx.lineWidth=j?3:2;ctx.stroke()}
  for(let j=-3;j<=3;j++)beam([j*8,-25],[j*8,25],2,'#66543b')
  ctx.restore()
 }
 for(let j=0;j<5;j++){
  let [x,y]=project(90+j*65,780);beam([x,y],[x,y+38],7,'#593819')
  glow(x,y+20,35,32,'#f88739',.23)
 }

 factory(74,292,197,122,143,'house');factory(278,276,177,136,165,'pump')
 factory(1630,286,186,138,168,'power')
 factory(1218,30,132,123,113,'cabinet')
 for(let x of [508,1378]){
  for(let i=0;i<14;i++){let y=335+i*38;line(...project(x+10,y),...project(x+196,y),1.7,'#d7b98455')}
 }
 for(const [x,y] of [[88,448],[460,441],[545,323],[718,804],[771,199],[1315,198],[1399,709],[757,886],[1272,887],[1695,476],[1989,715]]){
  prop('lamp',x,y,80)
 }
 for(let v of [['fuel',103,650,102],['crates',368,468,76],['drum',434,463,48],['pipe',1360,1020,108],['crates',1521,295,82],['plant',64,762,97],['plant',2008,726,94],['barrel',1693,726,66],['pipe',494,756,112]])prop(...v)
 for(let [x,y,u,v] of [[30,300,545,323],[545,323,771,199],[771,199,1315,198],[757,886,1272,887],[1315,198,1695,476]]){
  let p=project(x,y,147),q=project(u,v,147);wire(...p,...q,140);wire(...p,...q,169)
 }
 for(let [x,y,txt] of [[208,434,'LÂM DI KHANG'],[598,397,'GIÀN CAO'],[640,844,'HẦM NGẬP'],[1470,452,'TỜI 08']])sign(...project(x,y,x===208?16:46),txt)
 alchemyStation1461(202,543)
 for(const [x,y] of [[1452,527],[525,556]]){
 let [u,v]=project(x,y);beam([u,v],[u,v-50],18,'#693625');wheel(u,v-43,30,.9)}
 short=Q90Block.canvas(VW,VH);ctx=short.getContext('2d');deck(bridge,6)
 water=Q90Block.canvas(700,445);ctx=water.getContext('2d')
 let gr=ctx.createLinearGradient(0,0,0,445);gr.addColorStop(0,'#18231f');gr.addColorStop(1,'#14201f');ctx.fillStyle=gr;ctx.fillRect(0,0,700,445)
 for(let j=0;j<2500;j++){
  let x=hash(j,4)*700,y=hash(5,j)*445
  line(x,y,x+hash(j,12)*37,y-1,1+hash(j,6),j%3?'#1013117a':j%11?'#57716345':'#d78b3d66')
 }
 grain=Q90Block.canvas(300,300);ctx=grain.getContext('2d')
 for(let j=0;j<17000;j++){ctx.fillStyle=j%2?'#ffcb701f':'#07060a43';ctx.fillRect(hash(j,6)*300,hash(47,j)*300,1,1)}
 const outer=Q90Block.canvas(3900,2600);ctx=outer.getContext('2d',{alpha:false})
 ctx.fillStyle=ctx.createPattern(water,'repeat');ctx.fillRect(0,0,3900,2600)
 ctx.translate(600,430)
 for(let i=0;i<6;i++){
  let [u,w]=project(75+i*370,680)
  glow(u,w,145,230,'#ffc964',.12);for(let j=0;j<54;j++){let off=sin(j*293)*29;line(u+off,w-100+j*4,u+off+11,w-101+j*4,1,'#e490385b')}
 }
 ctx.drawImage(plate,0,0)
 for(let [a,b] of [[184,511],[393,502],[619,322],[1486,597],[1372,986],[1124,220],[1837,592]]){let [u,w]=project(a,b);glow(u,w-75,120,155,'#ffb054',.24);glow(u,w,157,60,'#ffc569',.18)}
 for(let [a,b] of [[88,448],[460,441],[545,323],[718,804],[771,199],[1315,198],[1399,709],[757,886],[1272,887],[1695,476],[1989,715]]){
  const [u,w]=project(a,b)
  ctx.globalCompositeOperation='lighter'
  glow(u+23,w-90,22,26,'#ffc565',.78);glow(u+23,w-90,94,111,'#ff9639',.20);glow(u+23,w,117,38,'#ffcb74',.21)
  ctx.globalCompositeOperation='source-over'
 }
 for(let [a,b] of [[31,875],[156,937],[263,1056],[540,1272],[1310,1300],[1790,974],[2028,911]])prop('tree',a,b,168,0)
 for(let j=0;j<6;j++){
  const [u,v]=project(60+340*j,910)
  for(let k=0;k<98;k++){
   let x=u+sin(k*8)*72,y=v+hash(k,j)*175
   line(x,y,x+hash(k,4)*32,y-1,1,k%4?'#f6973724':'#e4cc7c50')
  }
 }
 ctx.fillStyle=ctx.createPattern(grain,'repeat');ctx.globalAlpha=.48;ctx.fillRect(-600,-430,3900,2600);ctx.globalAlpha=1
 plate=outer
 ;[VW,VH,ixCam,iyCam]=old;ctx=g
}
function vein(i,t){
 const [a,b]=seams[i], [x,y]=project(a,b),state=s.ore[i],col=hues[i]
 ctx.save();ctx.translate(x,y);if(i===1)ctx.scale(-1,1)
 oval(0,0,95,32,'#0d0907b0')
 if(state<2){
  let lift=sin(2.7*t+i)*3
  for(let j=0;j<12;j++){
   let f=j/12*PI*2
   ctx.save();ctx.translate(85*cos(f),sin(f)*21-11);ctx.rotate(cos(f)*1.1)
   let horn=new Path2D('M-10 4Q-17 -14 11 -39Q2 -21 11 6Z')
   ctx.strokeStyle=ink;ctx.lineWidth=4;ctx.stroke(horn);ctx.fillStyle=j%2?'#a78a53':'#7b794c';ctx.fill(horn)
   line(-6,2,3,-19,2,'#41301c');ctx.restore()
  }
  for(let j=0;j<9;j++){
   ctx.save();ctx.translate((j-4)*19,5+sin(j*4)*8);ctx.rotate((j-4)*.11+sin(j*31+i*112)*.17)
   let h=(95-Math.abs(j-4)*13+sin(4*j+i*2)*24+lift)*(state===1?.68:1)
   ctx.scale(1,h/100)
   const cut=new Path2D('M-24 0L-13 -32Q-37 -64 13 -100L4 -73L17 -54L14 -26L24 -7L14 4Z')
   ctx.fillStyle=['#453825','#5a422a','#39382c','#5e5638'][j%4];ctx.fill(cut);ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.stroke(cut)
   ctx.clip(cut)
   for(let k=0;k<24;k++){let m=k*4;line(-24,-m,19,-m-18,1.6,k%3?'#100d09aa':'#d59a5d77')}
   line(-14,-27,7,-87,4,'#e2b77799');line(3,-71,14,-21,7,'#191713')
   for(let k=0;k<5;k++)oval(-9+k*4,-40-k*3,2,3,col)
   ctx.restore()
  }
  for(let j=0;j<3;j++){
   let path=new Path2D(['M-79 -16Q-52 -43 -30 -28L-18 -51L0 -36L10 -51L24 -48L51 -78','M-67 -26L-50 -35L-29 -23L-15 -28L-3 -45L16 -20Q34 -54 62 -37L79 -26','M-19 -40L-23 -22L-32 -18L-27 -11L-38 -9'][j])
   ctx.save();ctx.translate(j*3,j*9+(state?17:0));ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke(path);ctx.strokeStyle=col;ctx.lineWidth=1.3+j*.36;ctx.stroke(path);ctx.restore()
  }
  if(state)for(let j=0;j<5;j++)line(-36+j*15,-3,-16+j*16,-55,4,ink)
  glow(0,-37,99,78,col,.24+sin(t*3)*.09)
 }else{
  for(let j=0;j<24;j++)oval(sin(j*55)*62,cos(j*43)*19,6+j%9,5,j%3?'#463321':'#806143')
 }
 ctx.restore()
 if(state===2){
  const f=clamp((t-breaks[i])/.57,0,1),u=x+12*f,v=y-28-58*sin(f*PI)+5*sin(t*4)
  glow(u,v,47,47,col,.7);oval(u,v,10,12,ink);oval(u,v,6,9,col);oval(u-2,v-3,2,3,'#ffffde')
 }
}
const rocks=[],poses=new Map()
function rig(x,y,t,move,f){
 const phase=Math.floor((t*1.78%1)*16)
 const tag=move==='attack'?'a'+Math.floor(f*12):move==='run'?'r'+phase:'idle'
 let cv=poses.get(tag)
 if(!cv){
  cv=part(180,150,()=>MXCast.draw(ctx,art,'duy',0,37,76,1,move==='run'?phase/16/1.78:t,move,f))
  poses.set(tag,cv)
 }
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(p.face,1);g.drawImage(cv,-90,-112);g.restore()
}
// Hang Vọng • one physical yard beyond the lamp gate, projected by district25.
let grotto,portal,rockFace
const spectrum=[
 ['#361a1a','#793722','#c57733','#ffc573','#ffe5a3'],
 ['#102c35','#12564f','#228a78','#84efd1','#e3fff2'],
 ['#26182e','#482653','#926597','#efaece','#fff4de'],
 ['#16212f','#294767','#457baa','#85cfe4','#e0faff']
]
function slab(points,col,edge='#110f10',w=2){
 ctx.beginPath();for(const [a,b] of points)ctx.lineTo(a,b)
 ctx.closePath();ctx.fillStyle=col;ctx.fill()
 if(w){ctx.strokeStyle=edge;ctx.lineWidth=w;ctx.stroke()}
}
function prism444(x,y,h,width,tilt,id,seed){
 const pal=spectrum[id],r=n=>hash(seed+7,n+40)
 ctx.save();ctx.translate(x,y);ctx.rotate(tilt)
 let a=[-width*.5,-h*(.68+r(0)*.16)],b=[width*.45,-h*(.66+r(1)*.24)],peak=[width*(r(2)-.45)*.34,-h],ridge=[width*(r(3)-.6)*.4,-h*.62],foot=[ridge[0]+2,0]
 const left=[-width*.45,-4],right=[width*.51,-6]
 slab([left,a,peak,b,right,foot],pal[0],'#0e0b10',Math.max(3,width*.09))
 slab([a,ridge,foot,left],pal[1],pal[0],1.4)
 slab([b,right,foot,ridge],pal[2],pal[0],1.4)
 slab([peak,a,ridge],pal[3]);slab([ridge,b,peak],pal[2])
 slab([foot,[b[0]*.93,b[1]+5],right],pal[1],ink,0)
 slab([a,[-width*.35,-h*.39],ridge],pal[2],ink,0)
 line(...peak,...a,1.6,pal[4]);line(...ridge,...foot,1.5,pal[3])
 line(...b,...ridge,2,pal[4]);line(...a,...left,1.3,pal[3])
 for(let k=0;k<25;k++){
  const f=r(17+k),u=width*(r(41+k)-.5)*.73,v=-h*(.05+f*.55)
  line(u,v,u+width*.08,v-h*.044,.7,k%3?pal[0]+'90':pal[4]+'80')
 }
 for(let k=0;k<3;k++){
  let v=-h*(.14+k*.18+r(k+10)*.08)
  line(-width*.39,v,ridge[0],v+width*.16,1.2,pal[3]+'99')
  line(ridge[0],v+width*.16,width*.39,v-width*.11,.9,pal[4]+'70')
 }
 ctx.restore()
}
function shale(x,y,w,h,j){
 const pal=['#171719','#28282a','#383831','#484337','#665449']
 ctx.save();ctx.translate(x,y)
 let tip=w*(hash(j,94)-.5),ledge=h*(.35+hash(j,42)*.42)
 let outline=[[0,0],[-w*.58,-h*.18],[-w*.42,-ledge],[tip,-h],[w*.38,-h*.74],[w*.58,-h*.15],[w*.46,0]]
 slab(outline,pal[1]);ctx.clip()
 slab([[tip,-h],[-w*.1,-ledge],[0,0],[-w,-h*.1],[-w,-h]],pal[2+j%2])
 slab([[tip,-h],[w*.38,-h*.74],[w*.1,-h*.38]],pal[4])
 for(let k=0;k<30;k++){
  let v=-hash(j,k)*h
  line(-w*.55,v,w*.53,v-h*.26,k%4?1:3,k%3?'#130f1299':'#c7a57349')
 }
 ctx.restore()
}
function cluster(x,y,h,id,n,seed){
 for(let j=n;j>=0;j--){
  let q=(j%2?1:-1)*j/n
  prism444(x+q*h*.17,y-3,h*(1-.62*Math.abs(q))*(.82+hash(j,seed)*.28),h*(.13+hash(j,seed+3)*.11),q*.93,id,seed+j)
 }
 for(let j=0;j<7;j++)shale(x+h*(j-3)*.096,y+5,h*.14,h*(.1+.17*hash(j,seed)),j+seed)
 glow(x,y-h*.55,h*.52,h*.81,spectrum[id][3],.16)
}
function threshold(){
 return part(214,242,()=>{
  ctx.lineCap='round'
  const arch=new Path2D('M-65 84V-25 A65 65 0 0 1 65 -25V84')
  ctx.fillStyle='#080e12';ctx.fill(arch)
  for(let [w,c] of [[33,ink],[26,'#75432a'],[19,'#412b22'],[10,'#98653b'],[3,'#f1b970']]){
   ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke(arch)
  }
  for(let k=0;k<13;k++){
   const a=k*PI/12
   beam([54*cos(a),-25-54*sin(a)],[81*cos(a),-25-81*sin(a)],6,'#936436')
  }
  for(let i of [-1,1]){
   beam([65*i,-13],[65*i,79],14,'#745339')
   cluster(58*i,84,44,1,4,7)
  }
  glow(0,34,74,90,'#7de6d0',.45)
  for(let j=0;j<6;j++)line(-40,72-j*6,42,71-j*6,2,'#907256')
 })
}
function doorway(x,y,text,t){
 let [u,v]=project(x,y)
 if(u< -120||u>VW+120)return
 if(!portal)portal=threshold()
 ctx.drawImage(portal,u-107,v-205)
 sign(u,v-120,text,'#c4ffe3',23)
 glow(u,v,86,23,'#8ae6c5',.28+sin(t*2)*.09)
}
function bakeCave(){
 const saved=[ctx,VW,VH,ixCam,iyCam]
 VW=2900;VH=1800;ixCam=3660;iyCam=606
 const cv=Q90Block.canvas(VW,VH);ctx=cv.getContext('2d',{alpha:false})
 const [cx,cy]=project(3660,408)
 ctx.fillStyle='#0d1116';ctx.fillRect(0,0,VW,VH)
 glow(cx,cy-237,978,590,'#338f85',.68)
 for(let j=0;j<55;j++){
  let x=cx-1480+j*57,y=cy-140+130*hash(j,52)
  shale(x,y,131,182+hash(j,2)*290,j)
  if(j%3===0)cluster(x,y-150,100+hash(j,8)*180,j%4,4,j)
 }
 ctx.fillStyle='#07141e88';ctx.fillRect(0,0,VW,VH)
 for(let i=0;i<9;i++){
  let x=cx+(i-4)*230
  beam([x,cy-115],[x,cy+97],12,'#332d27')
  beam([x,cy-115],[x+230,cy+36],7,'#533d29')
  wire(x,cy-354,x+239,cy-342,95)
  glow(x,cy-112,23,52,'#ffac40',.67)
 }
 beam([cx-1100,cy-114],[cx+1100,cy-114],13,'#4b3826')
 for(let j=0;j<67;j++){
  let x=cx-1450+j*44
  shale(x,cy+85+hash(j,392)*75,94,60+hash(j,14)*177,20+j)
 }
 for(let j=0;j<15;j++){
  let x=cx+(j-7)*139
  if(Math.abs(x-cx)>245)cluster(x,cy+52,148+hash(j,9)*169,[3,2,0,1][j%4],6,23+j)
 }
 glow(cx,cy-176,408,365,'#54e7c0',.4)
 ctx.save();ctx.translate(cx,cy-165)
 for(let j=0;j<42;j++){
  ctx.rotate(2*PI/42)
  beam([0,-258],[0,-211],15,'#755235')
  beam([0,-234],[40,-231],18,'#90512e')
  oval(0,-234,5,5,'#191716');oval(0,-235,3,3,'#ffcd83')
  if(j%3===0)prism444(0,-245,80+hash(j,54)*115,24,0,3,j)
 }
 ctx.restore()
 for(let j=0;j<7;j++){
  const x=cx-210+j*70
  slab([[x,cy-610],[x+23,cy-606],[x+150,cy+140],[x+65,cy+140]],'#95ffea0b',null,0)
 }
 cluster(cx,cy+24,365,1,12,42)
 cluster(cx+115,cy+72,135,0,7,45)
 for(let j=0;j<36;j++){
  let x=cx-1310+j*75
  shale(x,cy-658,160,-(104+hash(j,3)*224),j)
  if(j%3===1)prism444(x,cy-604,168+hash(j,4)*178,42,PI+.05,3,j)
 }
 const floor=Q90Block.canvas(1500,690),m=floor.getContext('2d')
 Q14Paving.floor(m,1500,690,'port',true,false);Q14Paving.wet(m,1500,690,2,0,true)
 for(let [x,y,w,d] of Shaft.cavern){
  let a=project(x,y),b=project(x+w,y),c=project(x,y+d)
  ctx.save();ctx.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(c[0]-a[0])/d,(c[1]-a[1])/d,...a)
  ctx.drawImage(floor,x-3000,y-396,w,d,0,0,w,d);ctx.restore()
  beam(a,b,4,'#967047')
 }
 for(let j=0;j<44;j++){
  let x=3020+j*30,y=x<3290||x>4050?736:1004
  let [u,v]=project(x,y)
  shale(u,v+124,89,114+hash(j,32)*46,10+j)
  if(j%5===0)cluster(u,v+102,84+hash(j,401)*132,j%4,6,j)
 }
 for(let x of [2960,4390]){
  for(let j=0;j<10;j++){
   let [u,v]=project(x,466+j*44)
   shale(u,v,162,110+hash(j,49)*224,j)
   if(j%3===1)cluster(u,v,126,j%4,7,j+18)
  }
 }
 for(let j=0;j<4;j++){
  const [u,v]=project(3475+j*115,925)
  glow(u,v+166,145,206,spectrum[j][3],.16)
  for(let k=0;k<130;k++){
   const X=u+70*sin(k*19),Y=v+160+k*1.75
   line(X,Y,X+9+hash(j,k)*24,Y-1,1.4,spectrum[j][3]+'62')
  }
 }
 for(let x=3060;x<4320;x+=29)beam(project(x,553),project(x,646),6,'#594333')
 for(let y of [568,631])beam(project(3061,y),project(4317,y),4,'#a5835c')
 for(let [x,y] of [[3110,437],[3488,431],[3850,956],[4220,451]]){
  prop('lamp',x,y,83);const [u,v]=project(x,y);glow(u+25,v-92,45,54,'#ffb955',.64)
 }
 for(let [x,y,r,id] of [[3660,455,282,1],[3310,570,141,0],[4010,549,188,1],[3690,861,188,2]]){
  const [u,v]=project(x,y)
  glow(u,v,r,r*.83,spectrum[id][3],.35)
  for(let i=0;i<64;i++){
   let X=u+r*.68*sin(i*49),Y=v+hash(i,7)*r*.42
   line(X,Y,X+9,Y-1,1,spectrum[id][4]+'5d')
  }
 }
 ctx.fillStyle=ctx.createPattern(grain,'repeat');ctx.globalAlpha=.65;ctx.fillRect(0,0,VW,VH)
 ;[ctx,VW,VH,ixCam,iyCam]=saved;grotto=cv
}
function cavernFrame(t,dz){
 if(!grotto)bakeCave()
 const [u,v]=pr(3660,606)
 ctx.drawImage(grotto,Math.round(1450-u),Math.round(1062-v-dz),screen444.width,screen444.height,0,0,screen444.width,screen444.height)
 ctx.translate(0,dz)
 doorway(3074,602,'BƠM 08',t)
 let [a,b]=project(3660,408)
 glow(a,b-186,201,238,'#82e9ca',.13+.07*sin(t*1.5))
 for(let j=0;j<19;j++){
  let x=a+(hash(j,83)-.5)*1390,y=b-54-251*hash(13,j)
  let f=Math.max(0,sin(t*1.64+j*5.19))**18
  if(f<.04||x<0||x>VW)continue
  line(x-6*f,y,x+6*f,y,1,'#fffedf');line(x,y-11*f,x,y+11*f,1,'#dbffef')
  glow(x,y,14,15,'#bcffe2',f*.7)
 }
}

function paint(t){
 if(s.cave){authCavePaint(t);return}
 ctx=g;ctx.setTransform(screen444.width/VW,0,0,screen444.height/VH,0,0)
 const dz=z(iyCam)*IZ*IZOOM
 ctx.save();ctx.translate(0,dz)
 const [x,y]=pr(1020,650),l=x-1350,v=y-1740*.59
 const srcX=Math.round(600-l),srcY=Math.round(430-v-dz)
 ctx.setTransform(1,0,0,1,0,0)
 if(s.cave)cavernFrame(t,dz)
 else{
 ctx.drawImage(plate,srcX,srcY,screen444.width,screen444.height,0,0,screen444.width,screen444.height)
 ctx.translate(0,dz)
 pistons(t)
 alchemyLife1461(t)
 for(let j=0;j<9;j++){
  const X=(j*211+t*10)%VW,Y=(j*137+VH-(t*9)%VH)%VH
  ctx.fillStyle=j%4?'#e8ca7659':'#fff9c894';ctx.fillRect(X,Y,2,1)
 }
 if(s.winch&&l+750<VW&&l+1830>0)ctx.drawImage(short,0,0,800,400,Math.round(l)+950,Math.round(v)+830,800,400)
 if(!s.lamp&&project(1580,600)[0]<VW+120){for(let j=0;j<10;j++){let u=439+j*33;beam(project(1580,u),project(1580,u,104),7,j%2?'#753422':'#876142')}
 beam(project(1580,432,56),project(1580,746,56),9,rust)
 sign(...project(1576,594,66),'KHÓA','#ffc865',20)}
 if(s.lamp)doorway(2010,622,'HANG VỌNG',t)
 }
 seams.forEach(([a,b],i)=>{
  if((i>=3)!==!!s.cave)return
  let [x,y]=project(a,b)
  if(x< -140||x>VW+140||y< -120||y>VH+220)return
  let id=i*5+s.ore[i]
  if(s.ore[i]===2)return vein(i,t)
  if(!rocks[id]){
    let cv=Q90Block.canvas(280,240);ctx=cv.getContext('2d');ctx.translate(140-x,173-y);if(i>=3&&s.ore[i]<2)cluster(x,y,s.ore[i]?60:118,i-3,8,i+25)
    else vein(i,0)
    rocks[id]=cv;ctx=g
  }
  let breath=s.ore[i]<2?sin(t*2.75+i)*3:0
  ctx.drawImage(rocks[id],x-140,y-173+breath,280,240-breath)
  if(s.ore[i]<2)glow(x,y-30,i>=3?145:110,i>=3?125:70,hues[i],i>=3?.24+.10*cos(t*2.5+i):.07+.06*cos(t*3))
 })
 const [ex,ey]=project(enemy.x,enemy.y)
 oval(ex,ey,60,16,'#0c09069c')
 if(ex>-120&&ex<VW+120&&ey>-130&&ey<VH+200)ctx.drawImage(Q14Beasts.frame('ret',32+Math.floor(t*12)%16),ex-78,ey-130,156,156)
 const [u,w]=project(p.x,p.y)
 if(s.bag.some(Boolean))drawTrolley1461(u,w,t,hypot(p.vx,p.vy)>9,s.bag)
 glow(u,w,100,48,s.lamp?'#c8ff65':'#ffc47c',.31)
 oval(u,w,28,10,'#090802c9')
 ctx.beginPath();ctx.ellipse(u,w,20,8,0,0,7);ctx.strokeStyle='#d8e78c';ctx.lineWidth=1.5;ctx.stroke()
 const swing=(t-swingTime)/.44,moving=hypot(p.vx,p.vy)>9
 rig(u,w,t,swing<1?'attack':moving?'run':'idle',swing<1?swing:0)
 if(s.bag.some(Boolean)){
  let a=u-p.face*24;beam([a,w-13],[a,w-28],13,'#503b29')
  beam([a-5,w-29],[a+5,w-29],3,'#876745')
  for(let i=-1;i<=1;i++)line(a+i*3,w-23,a+i*3,w-15,.8,'#b39561')
  s.bag.forEach((n,i)=>{if(n){line(a-4+i*4,w-30,a-3+i*4,w-27,1.2,['#a57943','#78b4a1','#ad8ea5'][i])}})
 }
 if(s.lamp)glow(u+p.face*18,w-49,37,35,hues[2],.5)
 if(swing<1){
  ctx.save();ctx.translate(u,w-32);ctx.scale(p.face,1);ctx.rotate(-.88+1.35*sin(swing*PI));beam([6,0],[60,0],5,rim);beam([60,-13],[60,14],13,'#93785b');glow(60,0,34,32,'#ffd57b',.77);ctx.restore()
 }
 for(let q of dust){
  let f=(t-q.t)/.66;if(f>1)continue
  let [a,b]=project(q.x,q.y)
  for(let j=0;j<14;j++)oval(a+sin(j*9)*f*97,b-40+f*58-sin(PI*f)*(j%7)*12,4*(1-f),3*(1-f),j%2?q.col:rim)
 }
 let n=Shaft.near(s,p)
 if(n.startsWith('hit'))sign(u,w-100,Shaft.labels[+n[3]],hues[+n[3]],22)
 ctx.restore()
 let vign=ctx.createRadialGradient(VW*.5,VH*.54,100,VW*.5,VH*.54,Math.max(VW,VH)*.64)
 vign.addColorStop(0,'#04060400');vign.addColorStop(1,'#0b08058b');ctx.fillStyle=vign;ctx.fillRect(0,0,VW,VH)

}

// Original pump module in world coordinates. Static frame is inked into the pier.
let fly,smallWheel,mist
function part(w,h,fn){
 const old=ctx,cv=Q90Block.canvas(w,h)
 ctx=cv.getContext('2d');ctx.translate(w/2,h/2);fn();ctx=old
 return cv
}
function duct(d,r,col){
 const path=new Path2D(d)
 ctx.save();ctx.lineJoin='round'
 for(let [width,tint] of [[r+6,ink],[r+1,'#421911'],[r-3,col],[r*.49,'#b25029'],[r*.12,'#f3af61']]){
  ctx.strokeStyle=tint;ctx.lineWidth=width;ctx.stroke(path);ctx.translate(-.8,-.9)
 }
 ctx.restore()
}
function foundry(){
 const [u,v]=project(-45,585)
 ctx.save();ctx.translate(u,v)
 for(let j=0;j<4;j++){
  const a=j*27
  duct('M-235 '+(-151+a)+' H-86 Q-66 '+(-151+a)+' -66 -104 V98',17,'#873827')
 }
 for(let i=0;i<4;i++){
  let x=-106+61*i
  beam([x,-116],[x,154],23,'#433a27')
  beam([x-9,89],[x+57,139],6,'#6c4e33')
  for(let y of [-112,-86,38,91,125])beam([x-16,y],[x+15,y],6,'#805436')
 }
 for(let j=0;j<3;j++){
  const x=-66+63*j,h=[206,249,183][j]
  beam([x,-60],[x,-h],40,'#46472c')
  for(let k=0;k<8;k++){
   let X=x+k*5-19
   line(X,-68,X,-h,2,k===6?'#99724b':'#181810')
  }
  for(let y of [-h,-h+13,-h+61,-93]){
   beam([x-25,y],[x+25,y],8,'#76442a')
   for(let k=-2;k<3;k++)oval(x+k*9,y,1.4,1.4,'#ecbe78')
  }
 }
 duct('M-92 123V-184Q-92 -227 -52 -227H-15Q23 -227 23 -178V-82',18,'#90311e')
 duct('M87 126V-119Q87 -166 135 -166H177',16,'#812518')
 for(let j=0;j<6;j++)beam([76,106-42*j],[98,106-42*j],6,'#ab723b')
 beam([-129,95],[91,95],24,'#694026')
 for(let j=0;j<18;j++)line(-119+j*11,86,-123+j*11,102,4,'#271b11')
 glow(-11,-110,155,140,'#dc6b1b',.28)
 for(let [r,col] of [[109,ink],[103,rim],[99,'#502317'],[91,'#241914'],[84,'#12110c']])oval(0,0,r,r,col)
 for(let j=0;j<34;j++){
  let a=j*PI/17
  oval(96*cos(a),96*sin(a),3,3,ink);oval(96*cos(a),96*sin(a)-1,1.8,1.8,'#e0a257')
 }
 for(let j=0;j<7;j++){
  let x=-111+j*33
  beam([x,104],[x,69],3,'#765037')
 }
 beam([-116,68],[96,68],4,'#9c623a')
 sign(0,116,'BƠM  08','#ffce72',29)
 for(let j=0;j<80;j++){
  let y=137+j*1.6,x=sin(j*113)*75
  line(x,y,x+9+24*hash(j,80),y-2,1.7,j%3?'#f8993e47':'#ffcf6b87')
 }
 ctx.restore()
 fly=part(186,186,()=>{
  wheel(0,0,86,.12)
  for(let j=0;j<9;j++){
   ctx.rotate(PI*2/9)
   const vane=new Path2D('M-5 -25Q-37 -40 -16 -69L-4 -73Q-22 -48 4 -27Z')
   ctx.fillStyle=j%3?'#966132':'#a64122';ctx.fill(vane);ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.stroke(vane)
   line(-5,-31,-19,-48,1.6,'#efc880')
  }
 })
 smallWheel=part(20,20,()=>wheel(0,0,8,0))
 mist=part(84,76,()=>{
  for(let j=0;j<9;j++)glow(sin(56*j)*16,cos(83*j)*11,24,22,'#fff6d6',.34)
 })
}
function pistons(t){
 const [u,v]=project(-45,585)
 if(u< -181||u>VW+190||v< -155||v>VH+367)return
 const a=t*1.6,dx=43*cos(a),dy=43*sin(a)
 ctx.save();ctx.translate(u,v)
 ctx.save();ctx.rotate(a);ctx.drawImage(fly,-93,-93);ctx.restore()
 const h=dy-Math.sqrt(123*123-dx*dx)
 beam([dx,dy],[0,h],10,'#bd874d')
 beam([0,h],[0,-192],11,'#92845b')
 for(let [X,Y] of [[dx,dy],[0,h]]){oval(X,Y,10,10,ink);oval(X,Y,7,7,rim);oval(X,Y,4,4,'#423824')}
 for(let j=-1;j<=1;j+=2){beam([j*21,-200],[j*21,-98],4,'#6a4832')}
 beam([-28,-194],[28,-194],19,'#503420')
 let pulse=(1+sin(a))*.5
 glow(0,-194,56,52,'#ffae35',.28+.6*pulse)
 oval(0,-194,6,6,'#ffdf76')
 for(let j=0;j<6;j++){
  let f=(t*.49+j/6)%1,w=18+71*f
  ctx.globalAlpha=(1-f)*.73;ctx.drawImage(mist,(j%2?-66:-3)-w/2+f*26,-219-128*f-(j%2?0:40),w,w*.86)
 }
 ctx.restore()
}

'use strict'
const modal=root.querySelector('dialog'),joy={x:0,y:0},keys={},p={x:358,y:613,ground:true,face:1,vx:0,vy:0},enemy={x:1220,y:956},breaks=seams.map(()=>-5)
let s=MinePort.read(),dust=[],swingTime=-1,t=0,busy=false,playing=false,last=0,alertUntil=0,notice='',until=0
real.Q444SFX?.setScene(s.cave?'activity.cave':'activity.pump');
function arrive(){
 if(s.cave)authEntered=-1;
 resetInput()
 ixCam=p.x=s.cave?3150:1950;iyCam=p.y=624
 p.face=s.cave?1:-1;p.vx=p.vy=0;dust=[]
}
const clearAt=(x,y,r)=>Shaft.walk(s,x,y,r)
const tell=(msg,duration=2.3)=>{notice=msg;until=t+duration}
const controls=real.QStick1502.mount(root,{
 enabled:()=>playing&&!closed&&!modal.open,
 onMove(x,y){joy.x=x;joy.y=y}
});
signal.addEventListener('abort',()=>controls.stop(),{once:true});
modal.addEventListener('close',()=>controls.refresh(),{signal});
function resetInput(){for(let k in keys)keys[k]=false;controls.reset();joy.x=joy.y=0}
function dialog(title,detail,ok,fn,portrait=false){
 resetInput();$('title').textContent=title;$('details').textContent=detail;$('portrait').hidden=!portrait;$('ok').textContent=ok;$('ok').onclick=()=>{modal.close();fn()};modal.showModal();controls.refresh()
}
$('back').onclick=()=>modal.close()
async function commit(kind){
 const a={kind,x:p.x,y:p.y,id:crypto.randomUUID(),rev:s.rev}
 try{s=await MinePort.commit(a);real.Q444SFX?.setScene(s.cave?'activity.cave':'activity.pump');const event=kind.startsWith('hit')?(s.ore[+kind[3]]===2?'mine.break':'mine.hit'):kind.startsWith('get')?'mine.pickup':({brew:'mine.brew',lamp:'mine.lamp',winch:'mine.winch',enter08:'mine.gate',return08:'mine.gate'}[kind]);if(event)real.Q444SFX?.emit(event);return true}catch(e){s=MinePort.read();tell(e.message);return false}
}
async function use(){
 if(!playing||busy||modal.open)return
 let k=Shaft.near(s,p)
 if(k==='enter08'||k==='return08'){
  busy=true
  try{if(await commit(k)){arrive();tell(s.cave?'Hang Vọng · theo ray tìm đá sáng':'Bơm 08 · qua cầu về Khang')}}finally{busy=false}
 }else if(k.startsWith('hit')){
  const i=+k[3],[x,y]=seams[i];p.face=x>p.x?1:-1;busy=true;swingTime=t
  try{
   while(s.ore[i]<2){
    swingTime=t
    await new Promise(r=>setTimeout(r,260))
    if(!await commit(k))break
    dust.push({x,y,t,col:hues[i]})
    if(s.ore[i]===2){breaks[i]=t;tell('Đến nhặt khoáng rơi')}
    if(i===1)alertUntil=t+6
    await new Promise(r=>setTimeout(r,230))
   }
  }finally{busy=false}
 }else if(k==='brew'){
  const what=s.bag[2]?'1 Tủy đèn → 2 liều hồi 12% máu khi săn':s.bag[1]?'1 Tinh vọng → giảm 1 lượt chăm ở bình ươm kế tiếp':s.bag[0]?'Rỉ âm → giảm 5% phí xây và nâng Khu bảo hộ, Chốt gác':''
  if(!what)return tell('Khang cần khoáng · qua tời rồi rẽ lên hoặc xuống')
  dialog('LÂM DI KHANG',what,s.bag[2]||s.bag[1]?'Pha thuốc':'Gia cố',async()=>{if(await commit('brew'))dialog('ĐÃ VỀ XƯỞNG',s.report,returnText,leave,true)},true)
 }else if(k==='lamp'){
  if(s.lamp)return tell('Đèn búa đã sáng · lối sâu bên phải')
  if(!s.bag[0]&&!s.bag[1])return tell('Thiếu khoáng · tìm vân sáng trên hai giàn')
  dialog('TỜI 08','Dùng 1 '+(s.bag[0]?'Rỉ âm':'Tinh vọng')+' để gắn đèn búa, mở cửa và kéo cầu về xưởng.','Lắp đèn',async()=>{if(await commit(k))tell('Cửa mở · Tủy đèn phía đông')})
 }else if(k==='winch'){
  if(!s.bag[0])return tell('Giàn cao phía trên · hầm ngập phía dưới')
  dialog('CẦU THỢ','Dùng Rỉ âm để kéo cầu từ phía xưởng. Cần Tinh vọng để mở cửa sâu.','Kéo cầu',()=>commit(k))
 }else {
  const dest=seams.map(([a,b],i)=>[a-p.x,b-p.y,i]).filter(q=>(q[2]>=3)===!!s.cave&&s.ore[q[2]]<3&&(q[2]!==2||s.lamp)).sort((a,b)=>hypot(a[0],a[1])-hypot(b[0],b[1]))[0]
  tell(dest?Shaft.labels[dest[2]]+' · '+(dest[0]>0?'phải':'trái')+(Math.abs(dest[1])>120?(dest[1]<0?' / lên':' / xuống'):''):'Về xưởng phía trái')
 }
}
function leave(){if(busy)return;playing=false;resetInput();finish()}
$('exit').onclick=()=>!busy&&dialog('RỜI XƯỞNG','Giữ khoáng và các lối đã mở khi quay lại.',returnText,leave)
$('act').onclick=use
real.addEventListener('keydown',e=>{if(!playing||modal.open)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();leave();return}if(e.key!=='Tab')e.stopImmediatePropagation();let k=e.key.toLowerCase();keys[k]=true;if(['e',' ','j'].includes(k)){e.preventDefault();if(!e.repeat)use()}},{capture:true,signal});
real.addEventListener('keyup',e=>{if(playing&&!modal.open)e.stopImmediatePropagation();keys[e.key.toLowerCase()]=false},{capture:true,signal});real.addEventListener('blur',resetInput,{signal});
function frame(ms){
 try{
 let dt=Math.max(0,Math.min(.09,(ms-last)/1000));last=ms
 if(!playing)return
 if(document.hidden){last=ms;resetInput();requestAnimationFrame(frame);return}
 if(!modal.open){
  t+=dt
  dust=dust.filter(q=>t-q.t<.7)
  let danger=hypot(enemy.x-p.x,enemy.y-p.y)<97
  let speed=(danger?112:252)-s.bag.reduce((a,b)=>a+b,0)*13
  if(!busy)for(let n=Math.ceil(dt/.016);n>0;n--){move444(p,dt/n,speed);dt-=dt/n}
  enemy.x+=(clamp(t<alertUntil&&p.y>815?p.x:1050+238*sin(t*.65),808,1320)-enemy.x)*.035
  enemy.y=930+sin(t*1.5)*25
  seams.forEach(([x,y],i)=>{
   if(!busy&&s.ore[i]===2&&t-breaks[i]>.6&&hypot(x-p.x,y-p.y)<75){
    busy=true;commit('get'+i).then(ok=>{busy=false;if(ok)tell('Đã nhặt '+Shaft.labels[i]+' · '+(s.cave?'lối ra bên trái':s.lamp?'về xưởng':'tời bên phải hoặc mang về'))})
   }
  })
  paint(t);host.dataset.pose=Math.round(p.x)+","+Math.round(p.y);
  const k=Shaft.near(s,p)
  const write=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v}
  write('hud',s.cave?'HANG VỌNG · BƠM 08':'KHU ĐÀO ĐÁ · BƠM 08');write('bag1459','Rỉ âm '+s.bag[0]+' · Tinh vọng '+s.bag[1]+' · Tủy đèn '+s.bag[2]+(s.lamp?' · Đèn sáng':''))
  write('act',(matchMedia('(pointer:coarse)').matches?'':'E · ')+(k==='enter08'?'Vào hang':k==='return08'?'Ra hang':k.startsWith('hit')?'Đập mạch':k==='brew'?'Gặp Khang':k==='lamp'?'Tời 08':k==='winch'?'Cầu thợ':'Dò mạch'))
  write('hint',until>t?notice:k==='enter08'?'Đèn búa mở đường xuống hang':k==='return08'?'Quay lại Bơm 08':s.cave?(k.startsWith('hit')?'Đập vỉa sáng · bước tới để nhặt':'Rẽ xuống hồ hoặc theo ray · ra bên trái'):danger?'Rết bám chân · lách sát mép giàn':p.x<505?'Bàn pha bên trái · Hai giàn bên phải':k.startsWith('hit')?'Đập tại chỗ để tách lớp vỏ':p.x>1580?'Tủy đèn phía trên · cửa hang bên phải':s.lamp?'Qua cầu giữa để về · cửa sâu bên phải':p.y<404?'Giàn cao · Rỉ âm':p.y>815?'Hầm ngập · tránh Rết Ngàn Đốt':'Đi lên giàn cao hoặc xuống hầm ngập')
 }
 requestAnimationFrame(frame)
 }catch(err){failMine1508('Không vẽ được khu đào đá. Tiến trình vẫn được giữ.')}
}
function failMine1508(msg){
 if(closed)return;playing=false;resetInput();controls.refresh();host.dataset.ready='error';
 $('entry').hidden=false;$('ui').hidden=true;
 $('mineLoad1508').textContent='CHƯA MỞ ĐƯỢC KHU ĐÀO ĐÁ';
 $('mineDetail1508').textContent=msg;$('mineRetry1508').hidden=false;
}
function waitImage1508(im,ms=8500){
 return new Promise((resolve,reject)=>{
  if(closed)return reject(Error('closed'));
  let timer=0,settled=false;
  const stop=(ok)=>{if(settled)return;settled=true;clearTimeout(timer);im.removeEventListener('load',onload);im.removeEventListener('error',onerror);signal.removeEventListener('abort',onerror);ok?resolve(im):reject(Error('image'))};
  const onload=()=>stop(im.naturalWidth>0),onerror=()=>stop(false);
  if(im.complete)return stop(im.naturalWidth>0);
  im.addEventListener('load',onload,{once:true});im.addEventListener('error',onerror,{once:true});
  signal.addEventListener('abort',onerror,{once:true});
  timer=setTimeout(()=>stop(false),ms);
  if(im.complete)onload();
 })
}
let attempt1508=0,positioned1508=false;
function placeMine1508(){
 if(positioned1508)return;
 positioned1508=true;
 if(s.cave){arrive();return}
 if(source!=='menu')return;
 // Menu means mining, not walking from the workshop. Place the player on the
 // first remaining accessible seam, with the same authored collision plane.
 const spawn=[[850,245],[1040,980],[1785,536]];
 const i=s.ore.findIndex((n,j)=>j<3&&n<3&&(j!==2||s.lamp));
 const point=i>=0?spawn[i]:!s.lamp&&s.bag.some(Boolean)?[1428,610]:[358,613];
 if(point&&Shaft.walk(s,point[0],point[1],16)){p.x=point[0];p.y=point[1];p.vx=p.vy=0}
}
async function openMine1508(retry=false){
 const seq=++attempt1508;
 if(closed||playing)return;
 host.dataset.ready='loading';$('entry').hidden=false;$('mineRetry1508').hidden=true;
 $('mineLoad1508').textContent='ĐANG MỞ KHU ĐÀO ĐÁ…';$('mineDetail1508').textContent='Đang chuẩn bị lối xuống và dụng cụ.';
 try{
  const imgs=[art.mx_cast_quai,...Object.values(readyArt),...authModules];
  if(retry)for(const im of imgs)if(!im.complete||!im.naturalWidth){
   const url=new URL(im.src,document.baseURI);url.searchParams.set('lai1508',String(seq));im.src=url.href;
  }
  await Promise.all(imgs.map(im=>waitImage1508(im)));
  if(closed||seq!==attempt1508)return;
  plate=readyArt.plate;short=readyArt.bridge;fly=readyArt.fly;mist=readyArt.mist;grain=readyArt.grain;
  placeMine1508();ixCam=p.x;iyCam=p.y;
  // Paint and confirm the actual world before removing only the temporary loading notice.
  paint(t);host.dataset.pose=Math.round(p.x)+','+Math.round(p.y);playing=true;
  $('entry').hidden=true;$('ui').hidden=false;controls.refresh();host.dataset.ready='playing';
  last=performance.now();requestAnimationFrame(frame);
 }catch(err){if(!closed&&seq===attempt1508)failMine1508('Kết nối hoặc tài nguyên tải chậm. Thử lại hoặc trở về. Không mất lượt hay khoáng.')}
}
$('mineBack1508').onclick=finish;$('mineBack1508').textContent=returnText;
$('mineRetry1508').onclick=()=>openMine1508(true);
real.addEventListener('resize',()=>{size();if(playing&&modal.open)paint(t)},{signal});size();
signal.addEventListener('abort',()=>{screen444.width=1;screen444.height=1;authWorld.width=1;authWorld.height=1;},{once:true});
openMine1508();

return true;}real.QPumpReview444=Object.freeze({enter,get active(){return !!current}});})();
