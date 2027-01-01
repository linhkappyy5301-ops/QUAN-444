// A portable relay from the quay. Only the real contract desk can deal tickets.
(()=>{
 'use strict';
 const D=document,G=window;
 const onBoard=()=>D.querySelector('#dialog.ldBoard:not(.aux60) .live107');
 let unit;
 function mount(){
  const desk=D.querySelector('#dialog');
  if(!desk)return;
  function dial(){
   const head=desk.querySelector('.live107 .say71');
   if(!head||head.querySelector('#tune15'))return;
   const b=D.createElement('button');
   b.id='tune15';b.type='button';b.innerHTML='<svg viewBox="0 0 36 32" aria-hidden="true"><path d="M8 10L30 1" stroke="#e8c38a" stroke-width="3"/><path d="M2 10L34 8L33 30L3 29Z" fill="#99603a" stroke="#160e0b" stroke-width="2"/><circle cx="12" cy="20" r="7" fill="#19170f" stroke="#edc473"/><path d="M24 14V25M28 14V25M12 20L15 16" stroke="#ffe4a0" stroke-width="2.3"/></svg><span>Đài rỉ sét</span>';
   b.setAttribute('aria-haspopup','dialog');b.title='Đài rỉ sét';b.setAttribute('aria-label','Đài rỉ sét');
   b.onclick=e=>{e.stopPropagation();open(0)};
   head.append(b);
  }
  dial();new MutationObserver(dial).observe(desk,{childList:true,subtree:true});
 }
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 const K='#100c09',B='#92522f',A='#dda362',F='#ffe5a2',O='#746c3a';
 const {PI,sin,cos,min,max}=Math;
 function shell(cv,band){
  const r=cv.getBoundingClientRect(),W=r.width,H=r.height;
  if(!W||!H)return;
  const s=min(2,G.devicePixelRatio||1);
  cv.width=Math.ceil(W*s);cv.height=Math.ceil(H*s);
  const c=cv.getContext('2d');c.scale(s,s);c.lineCap='round';c.lineJoin='round';
  let seed=8307;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const path=(d,col,edge=K,width=1)=>{const p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}if(width){c.lineWidth=width;c.strokeStyle=edge;c.stroke(p)}};
  const ink=(x,y,X,Y,col=K,w=1)=>path('M'+x+' '+y+'L'+X+' '+Y,null,col,w);
  const tube=(d,w)=>{
   path(d,null,K,w+4);path(d,null,'#57301f',w);path(d,null,B,w*.65);
   c.save();c.translate(-1,-w*.22);path(d,null,A,w*.13);c.restore()
  };
  function screw(x,y,r){
   c.save();c.translate(x,y);c.rotate(rand()*PI);
   c.beginPath();c.arc(0,0,r,0,PI*2);c.fillStyle=B;c.fill();c.lineWidth=1.8;c.strokeStyle=K;c.stroke();
   ink(-r*.77,0,r*.78,0,K,r*.36);ink(-r*.5,-r*.5,r*.45,-r*.56,F,1.1);c.restore()
  }
  const m=min(W,H),L=W*.046,R=W-L,T=H*.073,U=H*.974,rad=m*.094;
  // Handle, wire and Bakelite couplings, cast edge with irregular facets.
  tube(`M${W*.28} ${T+10}q0 ${-T*.88} ${W*.06} ${-T*.88}l${W*.31} -2q${W*.067} 4 ${W*.07} ${T}`,m*.029);
  tube(`M${W*.358} ${T*.42}L${W*.648} ${T*.39}`,m*.052);
  for(let i=0;i<9;i++)ink(W*(.36+i*.035),T*.14,W*(.35+i*.035),T*.72,i%2?K:B,3);
  for(const sign of [-1,1]){
   const x=sign<0?L:R;
   tube(`M${x-sign*rad} ${T*2}q${sign*rad*1.31} ${-rad*.82} ${sign*rad*1.3} ${rad*.7}v${H*.42}q0 ${H*.2} ${-sign*rad} ${H*.2}`,m*.027);
   for(let i=0;i<9;i++)tube(`M${x-sign*rad*.14} ${H*(.29+i*.054)}q${sign*rad*.59} -16 ${sign*rad*.53} 1`,m*.009)
  }
  const body=`M${L} ${T+rad}Q${L-2} ${T} ${L+rad} ${T}Q${W*.55} ${T-5} ${R-rad} ${T}Q${R+7} ${T} ${R} ${T+rad}L${R-3} ${U-rad}Q${R} ${U} ${R-rad} ${U}L${L+rad} ${U-2}Q${L-4} ${U} ${L} ${U-rad}Z`;
  const metal=c.createLinearGradient(0,0,W,H);
  (band===1?['#ac7337','#795336','#876240','#5e3823']:band===2?['#694525','#342621','#572d21','#33201a']:['#7f8043','#4b4c26','#696831','#424122']).forEach((col,i)=>metal.addColorStop(i/3,col));
  path(body,metal,K,m*.036);path(body,metal,B,m*.02);path(body,metal,F,m*.009);path(body,metal,K,m*.005);
  c.save();c.clip(new Path2D(body));
  const wear=c.createRadialGradient(W*.46,H*.44,m*.12,W*.52,H*.47,W*.58);
  wear.addColorStop(0,'#06090305');wear.addColorStop(.72,'#40170520');wear.addColorStop(1,'#150a05bd');
  c.fillStyle=wear;c.fillRect(0,0,W,H);
  for(let i=0;i<W*H/165;i++){
   const x=rand()*W,y=rand()*H,a=rand();
   ink(x,y,x+a*12,y-9*a,i%2?'#f6ba6f29':'#2516094e',rand()*1.4+.3);
   if(i%17===0){
    for(let k=0;k<8;k++){
     c.fillStyle=k%3?'#26090338':'#be4e2539';c.beginPath();
     c.arc(x+(rand()-.5)*a*23,y+(rand()-.5)*a*16,a*rand()*7,0,PI*2);c.fill()
    }
   }
  }
  // Speaker slots under the tuning comb. Each station lifts its own reed.
  for(let i=0;i<9;i++){
   const x=W*(.195+i*.016),y=H*.919,h=m*(.013+.021*sin(i*PI/8));
   ink(x-3,y+h+1,x+2,y-h+2,A,m*.0108);
   ink(x-3,y+h,x+2,y-h,K,m*.009)
  }
  for(let i=0;i<3;i++){
   const x=W*(.695+i*.052),y=H*.918;
   c.fillStyle=K;c.beginPath();c.arc(x,y,m*.019,0,PI*2);c.fill();
   c.fillStyle=band===i?'#f2b052':'#63331e';c.beginPath();c.arc(x,y,m*.014,0,PI*2);c.fill();
   ink(x-m*.007,y-m*.005,x,y-m*.007,band===i?F:B,2)
  }
  // Folded vents engraved in the empty cheeks below each dial.
  for(const d of [-1,1]){
   const x=W*(.5+d*.272),y=H*.109;
   for(let i=0;i<5;i++){
    const X=x+i*W*.02,Y=y-3*sin(PI*i/4);
    ink(X-W*.006,Y+H*.018,X+W*.008,Y-H*.009,'#d4ac6666',m*.01);
    ink(X-W*.007,Y+H*.016,X+W*.007,Y-H*.012,'#130d0cd9',m*.009)
   }
  }
  c.restore();
  for(const x of [L+W*.018,R-W*.02])for(let j=0;j<9;j++)screw(x,(.21+.077*j)*H,m*(j%4?.005:.013));
  for(const y of [H*.211,H*.865]){
   tube(`M${L+.03*W} ${y}Q${W*.53} ${y-4} ${R-.03*W} ${y}`,m*.012);
   for(let j=0;j<6;j++)screw(W*(.14+.145*j),y,m*.009)
  }
  for(const x of [W*.14,W*.86])screw(x,H*.91,.016*m);
 }
 const hints=[
  ['Áp suất','Khi nồi cơm nháy đỏ, né khỏi đường phun.','M70 94H216L206 166Q141 190 80 164ZM60 93Q63 65 142 64T226 93ZM119 62L117 47H163L161 63M111 117L127 128M178 117L161 128M129 151L143 137L156 151M93 170L85 184M189 170L196 184M128 42Q109 24 129 14M151 42Q132 24 150 14','M278 57L350 103L278 150M332 57L404 103L332 150'],
  ['Ghi tiêu bản','Chạy tới lọ Tiêu bản để nhặt. Đánh trúng để đánh dấu quái.','M67 77L108 33L176 28L217 82L144 183ZM67 77L217 82M143 182L111 78L135 31L175 81L143 182','M273 44L273 22H308M373 22H410V49M410 152V179H378M310 179H273V151M303 100H383M344 58V141'],
  ['Máu & sắt','Đánh đủ bốn nhịp và nạp đầy thanh để biến hình.','M75 45L99 38L109 67L118 32L146 29L153 77L167 42L194 39L195 105L208 83Q220 71 232 88L202 137L183 145V177H104L103 145L76 111ZM151 80Q105 76 124 99L162 105L157 125M98 45L105 93','M262 64H422V132H262ZM301 66V130M341 66V130M382 66V130'],
  ['Đường vòng','Gặp kẻ có giáp trước, vòng ra sau lưng để đánh.','M69 52L143 33L213 54L208 124Q188 161 144 182Q100 162 77 120ZM141 67L171 101L141 139L110 101Z','M274 72Q356 10 405 83Q438 153 309 153L342 122M309 153L343 179']
 ];
 const chambers=[
  ['Lò Đúc Rỉ Sét','Nồi cơm bật nắp, cả xưởng né cùng một nhịp.','forge',7,'M-31 0H28L20 25H-21ZM-36 -3Q0 -26 34 -3M0 -14V-22M-15 -19Q-25 -28 -16 -32'],
  ['Chợ Đêm','Còn nghe lách cách là còn người gõ mì.','market',1,'M-36 -6Q-32 26 0 25T34 -6ZM-34 -8Q0 -20 34 -8M10 4L23 -30M16 5L31 -29'],
  ['Bến Hàm Cá','Hồi nước ròng, mấy đứa nhỏ thả ghe giấy ở đây.','river',6,'M-36 -1L-17 21H19L35 -1ZM-21 -2L1 -29L20 -2M-34 28Q-22 22 -11 28T12 28T35 28'],
  ['Cống Ngầm B3','Chìa rớt dưới song sắt, lấy nam châm câu lên.','drain',2,'M-4 -6A18 18 0 1 1 -12 6L14 32L28 20L19 12L11 16ZM-17 -14A5 5 0 1 0 -18 -14'],
  ['Phường Rỉ Sét','Đêm mưa cứ ngó đèn vàng mà tìm đường về.','pho',10,'M-20 -7A20 20 0 1 1 20 -7L8 12H-8ZM-7 19H7M-6 25H6M-38 -7H-30M30 -7H38'],
  ['Trạm Phát','Gió mạnh quá, cây ăng-ten bắt được cả tiếng chim.','market',15,'M-26 28L0 -22L26 28ZM-12 6H13M-14 -14Q-24 -24 -14 -34M14 -14Q24 -24 14 -34M25 -8Q41 -23 25 -40']
 ];
 const titles=['Sổ mối','Mẹo vặt','Ống nhớ'];
 const icon=(d,view='0 0 36 36')=>`<svg aria-hidden="true" viewBox="${view}"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 const prev=icon('M22 6L10 18L22 30ZM23 12V23M18 14V22');
 const note=icon('M4 6L31 4L30 29L4 32ZM10 13L24 12M10 18L25 17M10 24L18 23');
 const pulse=icon('M2 18H10L15 5L20 31L25 14L28 18H34');
 const valve=icon('M10 8L21 16L13 28M23 15L30 8M9 5H4V11H10ZM24 13L20 17L25 21L29 17ZM9 25H15V31H9Z');
 const channels=['Tần số sạch','Ghe giấy lạc sóng','Cá khô bơi ngược','Đài hắt hơi','Đảo lệch nhịp'];
 function click(n=234){
  try{if(typeof sound==='function'){sound(n,.061,'triangle',.034);sound(87,.077,'sine',.023)}}catch{}
 }
 function open(index=0,onClose,options={}){
  if(unit){unit.go(index);return true}
  let page=0,hint=0,place=0,channel=-1;
  const owner=!options.readOnly&&onBoard()?.offsetWidth>0,prior=D.activeElement;
  const dlg=D.createElement('dialog');
  dlg.id='radio15';dlg.setAttribute('aria-label','Đài rỉ sét');
  dlg.innerHTML=`<canvas aria-hidden="true"></canvas>
  <header><button data-s="back" aria-label="Kênh trước">${prev}</button><div><h2>ĐÀI RỈ SÉT</h2>
  <nav aria-label="Kênh đài">${titles.map((t,i)=>'<button data-s="'+i+'">'+t+'</button>').join('')}</nav></div>
  <button data-s="next" aria-label="Kênh sau">${prev}</button></header>
  <section></section><footer><button data-s="close" aria-label="Đóng đài">${icon('M6 8L29 28M29 6L7 29')}<span>Đóng</span></button></footer>`;
  const el=s=>dlg.querySelector(s),section=el('section'),cv=el('canvas');
  D.body.append(dlg);
  const draw=()=>shell(cv,page);
  const resize=new ResizeObserver(draw);resize.observe(dlg);
  function stop(){
   if(!unit||unit.dlg!==dlg)return;
   unit=null;resize.disconnect();dlg.close();dlg.remove();
   const back=prior?.isConnected?prior:owner?D.querySelector('#tune15'):null;back?.focus({preventScroll:true});
   if(typeof onClose==='function')onClose();
  }
  function slots(){
   const cards=owner?[...D.querySelectorAll('#dialog.ldBoard:not(.aux60) .ldContractGrid button.mission60')].slice(0,3):[];
   const actual=cards.length===3;
   const box=(i,j,label,act,id)=>`<button data-s="${id}" class="slot15"><i>${i}</i><span><small>${j}</small><strong>${label}</strong></span><b>${act}</b></button>`;
   const stalls=actual?cards.map((b,i)=>{
    const field=s=>(b.querySelector(s)?.textContent.trim()||'').replaceAll('&','&amp;').replaceAll('<','&lt;');
    return box(field('.badge60'),field('.place60'),field('.name60'),b.dataset.kind87==='hunt'?'Xem':'Làm','job'+i)
   }):hints.slice(0,3).map(([t],i)=>box(pulse,'Mẹo đi săn',t,'Xem','tip'+i));
   section.innerHTML=`<div class="ticker15">${pulse}<span>${actual?'Kèo đang mở · '+(D.querySelector('.cap60')?.textContent.trim()||''):'Thử máy · Chọn một cuộn để xem'}</span></div><div class="slots15">${[...stalls,
    actual?box('↻','Không mất lượt','Đổi hồ sơ','Đổi','deal'):box(pulse,'Mẹo đi săn',hints[3][0],'Xem','tip3'),
    box(valve,'Có người trực','Ống nhớ','Vào','2'),box(note,'Ngẫu nhiên','Dò sóng','Dò','scan')].join('')}</div>`;
  }
  function scan(){
   let n=crypto.getRandomValues(new Uint8Array(1))[0]%(channels.length-(channel<0?0:1));
   if(n>=channel&&channel>=0)n++;
   channel=n;click(360+n*81)
  }
  function crt(){
   if(channel<0)scan();
   const [label,tip,a,z]=hints[hint];
   section.innerHTML=`<div class="crt15" data-noise="${channel}" role="status"><small>FM ${[88,91,103,96,104][channel]}.${hint+1} · ${channels[channel]}</small>
    <svg viewBox="0 0 472 205" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
     <path d="M18 26V10H46M422 10H454V26M18 179V194H46M422 194H454V179" opacity=".43" stroke-width="3"/>
     <path class="signal15" d="${a}"/><path class="act15" d="${z}"/>
     <path class="noise15" stroke-width="3" d="${channel===2?'M0 0Q19 -18 39 -3L48 -9V8L39 2Q20 17 0 0ZM15 -3V0':channel===1?'M0 -3L11 12H42L51 -3ZM8 -2L25 -22L40 -2':channel===3?'M0 0L22 -9L11 3L36 -1M30 -10L54 -15':channel===4?'M-11 0L-7 -10L0 9L8 -9L15 0Z':''}"/>
    </svg>
    <strong>${label}</strong><span>${tip}</span>
   </div><div class="bands15"><button data-s="prevTip" aria-label="Mẹo trước">${prev}</button><button data-s="scan">Dò sóng · ${hint+1}/${hints.length}</button><button data-s="nextTip" aria-label="Mẹo sau">${prev}</button></div>`
  }
  function thought(){
   const [title,say,,id,pic]=chambers[place];
   for(const b of section.querySelectorAll('[data-room]'))b.setAttribute('aria-pressed',b.dataset.room==place);
   const t=el('.mind15');
   t.innerHTML=`<canvas width="155" height="174" aria-hidden="true"></canvas><span><strong>${title}</strong>${say}</span>${icon(pic,'-44 -43 88 84')}`;
   G.V10Residents?.draw(t.firstChild.getContext('2d'),78,171,165,id,.43)
  }
  function map(){
   section.innerHTML=`<div class="cut15">${chambers.map(([name,,art,id],i)=>`<button data-s="room" data-room="${i}" style="--room:url(${art==='river'?'ben-art99/river.webp':'v10-private/'+art+'.webp?v=1402'});--pos:${10+i*14}%"><canvas width="126" height="172" aria-hidden="true"></canvas><b>${name}</b></button>`).join('')}</div><div class="mind15" role="status"></div>`;
   section.querySelectorAll('canvas').forEach((c,i)=>G.V10Residents?.draw(c.getContext('2d'),63,169,159,chambers[i][3],i*.19,false,i%2?-1:1));
   thought()
  }
  function go(i){
   page=((Number(i)||0)%3+3)%3|0;dlg.dataset.band=page;
   for(const [j,b] of [...el('nav').children].entries())b.setAttribute('aria-pressed',page===j);
   [slots,crt,map][page]();draw();
  }
  function tune(d){
   hint=(hint+hints.length+d)%hints.length;crt();el('[data-s="'+(d>0?'nextTip':'prevTip')+'"]').focus()
  }
  function command(e){
   const b=e.target.closest('button[data-s]');if(!b)return;
   e.stopPropagation();const s=b.dataset.s;click();
   if(s==='close')return stop();
   if(s==='next'||s==='back')return go(page+(s==='next'?1:-1));
   if(s==='scan'){scan();hint=(hint+1)%hints.length;go(1);el('[data-s=scan]').focus();return}
   if(s==='room'){place=+b.dataset.room;return thought()}
   if(s==='prevTip'||s==='nextTip')return tune(s==='nextTip'?1:-1);
   if(s==='deal'){
    const old=D.querySelector('#dialog.ldBoard #draw87');if(owner&&old&&!old.disabled)old.click();slots();el('[data-s=deal]')?.focus();return
   }
   if(s.startsWith('job')){
    const card=D.querySelectorAll('#dialog.ldBoard .ldContractGrid button.mission60')[+s.slice(-1)];
    if(owner&&card){stop();card.click()}return
   }
   if(s.startsWith('tip')){hint=+s.slice(-1);go(1);el('[data-s=scan]').focus();return}
   go(+s)
  }
  dlg.onclick=command;dlg.oncancel=e=>{e.preventDefault();stop()};dlg.onclose=stop;
  unit={dlg,go,stop};
  dlg.showModal();go(index);el('nav [aria-pressed=true]').focus();click(173);
  return true
 }
 // Native dialog gives the key focus trap. Block game hotkeys, leave Tab,
 // Space and Enter to the browser so keyboard and switch users can operate it.
 function guard(e){
  if(!unit?.dlg.open)return;
  e.stopImmediatePropagation();
  if(e.type!=='keydown'||e.repeat)return;
  if(e.key==='Escape'){e.preventDefault();unit.stop()}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();unit.dlg.querySelector('[data-s='+(e.key==='ArrowLeft'?'back':'next')+']').click()
  }
 }
 for(const t of ['keydown','keyup','keypress'])G.addEventListener(t,guard,true);
 G.Q15Radio=Object.freeze({open,close:()=>unit?.stop(),get active(){return !!unit?.dlg.open}})
})();
