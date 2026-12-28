// Nhiễu sóng · tapes filmed by Khứa Dũng. No new mode, camera, saves or timers in the game loop.
(() => {
 'use strict';
 const G=globalThis;
 const tracks=[
  {tag:'Muỗng inox',hint:'Loa mất dây',color:'#ffbc70',art:'assets/tape/scenes/ho-kim-giay',wave:[0,7,14]},
  {tag:'Ống nước',hint:'Cuộn cáp B3',color:'#7eedea',art:'assets/tape/scenes/tay-troi',wave:[0,10]},
  {tag:'Chuông xe',hint:'Máy thu bên bến',color:'#ffd792',art:'ben-art99/river',wave:[0,6]}
 ];
 const tone=i=>`--ink59:${tracks[i].color};--art59:url(${tracks[i].art}.webp?v=1402)`;
 const still=()=>G.Q4J?.state?.reduce||document.body?.classList.contains('ui57-still');
 const sfx=(name,i)=>G.Q59Sound?.play(name,active,{stage:i});
 const figures=[
 // A steel spoon pivots down onto a ceramic bowl. Drawn here, no extra atlas.
 `<ellipse cx="91" cy="131" rx="79" ry="10" fill="#070d15" opacity=".88"/>
 <path d="M28 76Q37 118 68 123L69 130H112L115 123Q152 110 155 76Z" fill="#bc9568" stroke="#1b1720" stroke-width="4"/>
 <path d="M38 84Q60 121 95 121Q131 115 139 87L110 92L69 91Z" fill="#ffedc0"/>
 <path d="M36 95Q80 123 147 96M60 101L63 105L71 99L80 111L91 103L103 111L113 100L122 103" stroke="#a24e35" stroke-width="3" fill="none"/>
 <ellipse cx="91" cy="78" rx="64" ry="14" fill="#885a44" stroke="#291e22" stroke-width="3"/>
 <ellipse cx="91" cy="77" rx="61" ry="12" fill="#6f3a25" stroke="#fff1ba" stroke-width="4"/>
 <path d="M49 76Q82 86 135 75" fill="none" stroke="#f2a057" stroke-width="3"/>
 <g class="r59spoon"><path d="M147 17Q156 11 160 18Q161 22 149 27L85 63Q87 72 68 76Q47 79 43 71Q39 58 52 53Q69 46 81 55Z" fill="url(#r59steel)" stroke="#14151f" stroke-width="3"/>
 <path d="M46 66Q63 49 78 61M83 58L151 19" stroke="#fffdd8" stroke-width="3" fill="none"/></g>
 <path d="M26 57L14 46M40 45L37 31M60 41L64 25" class="r59ping"/>`,
 // Pipe with bolted joint and a tapping wrench.
 `<path d="M-4 84H169V123H-4Z" fill="url(#r59steel)" stroke="#101520" stroke-width="4"/>
 <path d="M15 87V77H66V87M17 122V129H70V122" fill="#77503c" stroke="#1e2125" stroke-width="4"/>
 <path d="M25 73H36V135H25Z M45 73H57V135H45Z M137 76H157V130H137Z" fill="url(#r59steel)" stroke="#202127" stroke-width="3"/>
 <path d="M137 79L143 74H149L154 79V87L149 91H142L137 86Z M137 119L143 114H149L154 119V127L149 131H142L137 126Z" fill="#e4b780" stroke="#2d2732" stroke-width="3"/>
 <path d="M67 91H119M68 115H89M113 117H131" stroke="#ffe1af" stroke-width="2" fill="none"/>
 <g class="r59tool"><path d="M80 67L94 62L87 51L72 52Q78 36 96 39L107 45L151 12Q164 7 169 19L164 26L112 59Q110 89 83 77L78 71Z" fill="url(#r59steel)" stroke="#101720" stroke-width="3"/>
 <path d="M109 50L151 20" stroke="#fff4d5" stroke-width="3"/><circle cx="158" cy="19" r="4" fill="#161f29"/></g>
 <path d="M61 55L51 49M71 41L64 26M92 31L93 20" class="r59ping"/>`,
 // A brass bicycle bell and its thumb lever.
 `<path d="M5 101H174V122H5Z" fill="url(#r59steel)" stroke="#0d1014" stroke-width="4"/>
 <path d="M5 96H52V127H5Z" fill="#563a31" stroke="#141319" stroke-width="4"/>
 <path d="M11 100V122M20 100V122M29 100V122M38 100V122" stroke="#b68047" stroke-width="4"/>
 <path d="M79 88L76 129H109L107 87Z" fill="url(#r59steel)" stroke="#21181c" stroke-width="3"/>
 <circle cx="93" cy="108" r="7" stroke="#252220" stroke-width="3" fill="#babab7"/>
 <g class="r59bell"><path d="M46 82Q49 34 92 34Q135 34 139 82L145 86V95H40V86Z" fill="url(#r59brass)" stroke="#2c191b" stroke-width="4"/>
 <path d="M56 72Q61 49 82 47M45 87H135" stroke="#fff4b3" stroke-width="4" fill="none"/>
 <path d="M84 29H100L99 34H84Z" stroke="#54352a" fill="#fcd89b" stroke-width="3"/></g>
 <path d="M129 99L147 73L161 70L156 63L140 68L120 99Z" fill="#d3cabb" stroke="#1e1718" stroke-width="3"/>
 <path d="M46 44L31 32M61 32L55 15M124 33L135 20M137 50L155 41" class="r59ping"/>`
 ];
 function instrument(i){
  return `<svg class="r59object" aria-hidden="true" viewBox="0 0 180 152">
   <defs>
    <linearGradient id="r59steel" x2="0" y2="1"><stop stop-color="#7f655c"/><stop offset=".2" stop-color="#e2ffff"/><stop offset=".36" stop-color="#809eaa"/><stop offset=".64" stop-color="#34414c"/><stop offset=".91" stop-color="#1d1c26"/><stop offset="1" stop-color="#bb906d"/></linearGradient>
    <linearGradient id="r59brass" x2=".9" y2=".4"><stop stop-color="#7f3c22"/><stop offset=".4" stop-color="#ffe096"/><stop offset=".6" stop-color="#dd9044"/><stop offset=".9" stop-color="#572a20"/><stop offset="1" stop-color="#fab953"/></linearGradient>
   </defs>${figures[i]}</svg>`;
 }
 // The same seven transients in the tape controls and the final joined recording.
 function wave(i){
  const a=tracks[i].wave;
  let d='';
  for(let k=0;k<26;k++){
   const distance=Math.min(...a.map(n=>Math.abs(n-k)));
   const h=1+Math.round((1+Math.cos(k*4.1))*.8+10*Math.exp(-distance*.68));
   d+='M'+(2+k*4)+' '+(13-h)+'v'+(2*h);
  }
  return `<svg viewBox="0 0 105 26" class="r59wave" aria-hidden="true" preserveAspectRatio="none"><path d="${d}" stroke="currentColor" stroke-width="2"/></svg>`;
 }
 function key(i,held){
  const name=tracks[i].tag;
  return `<button type="button" data-track59="${i}" style="--ink59:${tracks[i].color}" ${held?'aria-label="Nghe lại '+name+'"':'disabled aria-label="Chưa thu '+name+'"'}><span>${held?'▶':'—'} ${name}</span>${wave(i)}</button>`;
 }
 function resident(i,n,speech,memory){
  return `<section class="r59scene" style="${tone(i)}">
   <div class="r59shot"><div class="r59still"></div>
    <img src="${n.asset}" alt="" class="r59speaker">${instrument(i)}
    <span class="r59rec">REC　0${i+1}</span>
   </div>
   <p>${speech}</p>
   <div class="r59listen">${key(i,true)}<q>${memory.slice(memory.indexOf('“')+1,-1)}</q></div>
  </section>`;
 }
 function deck(mask,ending=false){
  const kicker=ending?'CẢ HẺM LÊN SÓNG':'BĂNG CƯ DÂN　'+tracks.filter((_,i)=>mask&(1<<i)).length+'/3';
  return `<section class="r59scene r59deck" style="${tone(2)}">
   <div class="r59shot"><div class="r59still"></div><span class="r59rec">${kicker}</span></div>
   <div class="r59tracks">${tracks.map((_,i)=>key(i,mask&(1<<i))).join('')}</div>
  </section>`;
 }
 let serial=0;
 function listen(autoplay=false){
  const scene=document.querySelector?.('#dialog .r59scene');
  if(!scene?.querySelectorAll)return;
  const keys=[...scene.querySelectorAll('button[data-track59]:not(:disabled)')],when=mode;
  function cue(list){
   const id=++serial;
   const live=()=>id===serial&&scene.isConnected&&mode===when&&!document.hidden;
   function highlight(button){
    if(!live())return;
    for(const key of keys)key.classList.remove('r59hot');
    scene.classList.remove('r59play');
    void scene.offsetWidth;
    if(!button)return;
    button.classList.add('r59hot');
    scene.classList.add('r59play');
    sfx('tape',Number(button.dataset.track59));
   }
   list.forEach((btn,i)=>i?setTimeout(()=>highlight(btn),625*i):highlight(btn));
   setTimeout(()=>highlight(null),625*list.length);
  }
  for(const key of keys)key.onclick=()=>cue([key]);
  if(autoplay&&keys.length)cue(keys);
 }
 // Replace only the existing location banner. This never grabs a pointer or game key.
 let banner=null;
 function skip(){
  if(!banner)return;
  banner.classList.remove('r59on');banner=null;
 }
 function advance(e){if(mode==='play'&&(e.type!=='keydown'||!e.repeat))skip()}
 document.addEventListener('pointerdown',advance,true);
 document.addEventListener('keydown',advance,true);
 function enter(spec,i){
  skip();
  const el=document.getElementById('q4Banner');
  if(!el?.classList)return;
  el.classList.remove('r59entry');
  if(!spec?.dem)return;
  const m=G.Q4DEM.maps[i];
  el.classList.remove('show');el.classList.add('r59entry');
  el.innerHTML=`<div class="r59slate" style="${tone(i)}"><div class="r59still"></div>
   <small>ẢI 0${spec.i+1} / 0${spec.n}　·　${tracks[i].hint.toUpperCase()}</small><b>${m.name}</b>
   <div class="r59bars">${wave(i)}</div>
  </div>`;
  banner=el;
 }
 function tick(before,now){
  if(!banner)return;
  if(now>3.1||player.attack>0||player.dash>0||enemies.some(e=>!e.dead&&dist(e,player)<162)){skip();return}
  if(before<.18&&now>=.18){
   banner.classList.add('r59on');sfx('entry',Q4.spec.chapter);
  }
 }
 // Sound waves emerge from the resident, not from the HUD. Muted players can still count each pulse.
 function signal(b,t){
  if(still()||mode!=='play'||!inView(b.x,b.y,88)||b.record==null)return;
  const p=pr(b.x,b.y,0),k=tracks[b.record],phase=(t+b.record*.25)%3.5;
  ctx.save();ctx.strokeStyle=k.color;ctx.lineWidth=1.4;
  for(const beat of k.wave){
   const r=(phase-beat*.024)*.96;
   if(r<0||r>=1)continue;
   ctx.globalAlpha=.69*(1-r);
   ctx.beginPath();ctx.ellipse(p[0],p[1],(18+42*r)*IZOOM,(8+17*r)*IZOOM,0,0,Math.PI*2);ctx.stroke();
  }
  ctx.restore();
 }
 G.Q59Reel={resident,deck,listen,enter,tick,signal};
})();
