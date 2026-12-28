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
