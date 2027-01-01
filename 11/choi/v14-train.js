// Lò đúc · buổi tập của Chú Sáu. Isolated from the campaign clock and save.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.Q14Train)return;
 let active=null;
 const clamp=(x,l,h)=>Math.max(l,Math.min(h,x)),pi=Math.PI;
 const css=`
 #train14 {
   --paper:#ffedca;--clay:#c63821;--title:ButDe444,BangDo444,sans-serif;
   --body:BangDo444,sans-serif;--side:max(3.2vw,env(safe-area-inset-left),env(safe-area-inset-right));
   --edge:max(2vh,env(safe-area-inset-bottom));--key:clamp(48px,8.5vh,88px);
   all:revert;display:block;box-sizing:border-box;position:fixed;inset:0;margin:0;padding:0;
   width:100%;height:100%;max-width:none;max-height:none;background:#120d0a;color:var(--paper);
   overflow:hidden;border:0;touch-action:none;user-select:none;-webkit-user-select:none;
   font:400 clamp(17px,2.65vh,30px)/1.14 var(--body);outline:none;
 }
 #train14 .keyHint59{display:none!important}
 #train14::backdrop{background:#0b0806}
 #train14 *{box-sizing:border-box;pointer-events:none}
 #train14 canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block;image-rendering:auto}
 #train14 button{
   all:unset;display:flex;box-sizing:border-box;pointer-events:auto;justify-content:center;align-items:center;
   cursor:pointer;touch-action:none;color:var(--paper)!important;font:400 1em/1.12 var(--body)!important;
   -webkit-tap-highlight-color:transparent;user-select:none;min-height:44px;min-width:44px;
 }
 #train14 button:focus-visible{outline:3px solid #fff1aa;outline-offset:3px}
 #train14 .skip14{position:absolute;right:var(--side);top:max(env(safe-area-inset-top),2.4vh);
   padding:.35em .74em;gap:.45em;max-width:calc(100% - 2 * var(--side));background:#120e0cee;border:1px solid #b38657;box-shadow:inset 0 0 0 3px #391f17}
 #train14 .skip14:hover{background:#752818}
 #train14 .skip14 i{font:inherit;color:#f4b572}
 #train14 .brief14{position:absolute;top:max(env(safe-area-inset-top),2.2vh);left:var(--side);
   right:calc(var(--side) + 6.4em);display:flex;align-items:center;gap:1.5vw}
 #train14 .brief14.launch14{right:calc(var(--side) + 11.3em)}
 #train14 .speaker14{display:flex;align-items:center;gap:1.5vw;min-width:0}
 #train14 canvas.sample14{position:relative;inset:auto;width:clamp(108px,32vh,230px)!important;
   height:auto!important;aspect-ratio:2/1;flex:none;background:radial-gradient(ellipse at bottom,#313b20e8,#12120fed 70%);
   border-block:1px solid #c5a864;box-shadow:0 2px 7px #12090380}
 #train14.finished14 canvas.sample14{display:none}
 #train14 .speaker14 canvas{position:relative;inset:auto;width:clamp(75px,21vh,228px)!important;
   height:auto!important;aspect-ratio:1;flex:none;mix-blend-mode:screen}
 #train14 .speaker14 article{flex:1;max-width:23em;min-width:0;padding:.45em .62em .65em .65em;
   background:linear-gradient(101deg,#0e0c08ed,#100c0bcc 78%,#120c0800);
   clip-path:polygon(0 0,96% 0,100% 12%,100% 99%,3% 100%,0 83%)}
 #train14 .voice14{display:flex;align-items:center;gap:.6em;margin-bottom:.2em}
 #train14 .voice14 span{font:400 1.18em/1.25 var(--title)!important;white-space:nowrap;color:#fff5de!important}
 #train14 .voice14 i{width:3.4em;height:.82em;background:repeating-linear-gradient(90deg,#b4df5b 0 2px,transparent 2px 4px);
   clip-path:polygon(0 47%,10% 22%,23% 42%,35% 3%,45% 35%,52% 20%,66% 45%,75% 12%,86% 40%,94% 24%,100% 46%,100% 56%,85% 75%,77% 57%,63% 89%,48% 60%,36% 97%,27% 69%,11% 83%,0 52%)}
 #train14 .line14{display:block;font:400 1em/1.32 var(--body)!important;overflow-wrap:anywhere;text-shadow:0 2px 2px black;color:var(--paper)!important}
 #train14 header{position:absolute;bottom:calc(var(--edge) + .3vh);left:24%;width:52%;text-align:center}
 #train14 .steps14{display:flex;gap:.34em;align-items:center;justify-content:center;letter-spacing:.05em;
    font:400 .85em/1.3 var(--body)!important;color:#edba7a!important;text-shadow:1px 2px 1px #000}
 #train14 .steps14 i{width:1.05em;height:.32em;transform:skew(-23deg);background:#554537}
 #train14 .steps14 i.lit14{background:#d24325;box-shadow:0 1px #ff9160 inset}
 #train14 .steps14 i.past14{background:#dadd8c}
 #train14 .goal14{font:400 clamp(21px,4.4vh,50px)/1.34 var(--title)!important;color:#fff5e5!important;
   text-shadow:0 3px 1px #120803;display:block;padding:.05em .2em 0}
 #train14 .pad14,#train14 .actions14{position:absolute;bottom:var(--edge);display:flex;gap:.5em;align-items:center}
 #train14 .pad14{left:var(--side);width:calc(var(--key)*1.65);height:calc(var(--key)*1.65);position:absolute}
 #train14 .pad14 svg{width:100%;height:100%;overflow:visible}
 #train14 .pad14 span{position:absolute;inset:28%;display:grid;place-content:center;color:#ffdeb0;
   background:radial-gradient(ellipse at 40% 25%,#653b24,#251811 75%);border-radius:50%;border:2px solid #ac7d4f;
   box-shadow:0 3px 0 #090805,inset 0 0 0 3px #1b100d;font:400 .82em var(--body)}
 #train14 .actions14{right:var(--side)}
 #train14 .actions14 button{
   flex-direction:column;width:var(--key);height:var(--key);gap:.15em;position:relative;
   background:var(--grain444,none),linear-gradient(135deg,#452b1e,#1c1311 64%,#472b1c);
   box-shadow:0 3px 0 1px #0c0908,inset 0 0 0 3px #27150e,inset 0 0 0 4px #916744;border:2px solid #90603a;
   transform:rotate(-3deg);border-radius:16% 9% 17% 8%;
 }
 #train14 .actions14 button:last-child{transform:rotate(4deg);margin-bottom:.42em}
 #train14 .actions14 button i{font:400 1.2em/1 var(--title)!important;color:#fff5db}
 #train14 .actions14 button em{font:400 .87em/1 var(--body)!important;color:#ffe4b9}
 #train14 .actions14 button.lit14{background:var(--grain444,none),linear-gradient(118deg,#ac3723,#6f2116);border-color:#f4b667}
 #train14 .pad14.cue14 span,#train14 .actions14 button.cue14{border-color:#eaffaa;box-shadow:0 0 .72em .15em #d6f96c99,inset 0 0 0 3px #614024}
 #train14 .pad14.cue14 svg{filter:drop-shadow(0 0 5px #d6f96caf)}
 #train14 .actions14 button.down14{translate:0 3px;background:#b95027;box-shadow:inset 2px 3px 4px #1b0a07}

 #train14.finished14 header{width:90%;left:5%;bottom:calc(var(--edge) + 65px)}
 #train14.finished14 .skip14{
  top:auto;bottom:var(--edge);right:50%;transform:translateX(50%);
  width:min(88%,280px);min-height:50px;justify-content:center;
  background:var(--grain444,none),linear-gradient(118deg,#ac3723,#6f2116);
  border:2px solid #eab176;box-shadow:inset 0 0 0 3px #46261b,0 4px 0 #100c08;
 }
 #train14.finished14 .skip14 i{display:none}
 #train14.finished14 .steps14 i{background:#dadd8c}
 #train14 .steps14 span{white-space:nowrap}
 #train14 .goal14{overflow-wrap:anywhere;text-wrap:balance}

 #train14.finished14 .pad14,#train14.finished14 .actions14{display:none}
 @media (pointer:coarse),(max-width:740px){
  #train14 .pad14 span,#train14 .actions14 button i,#train14 .skip14 i{font-size:0!important}
  #train14 .actions14 button em{font:400 1.15em/1 var(--title)!important;color:#fff5de}
 }
 @media(max-aspect-ratio:9/10){
  #train14{--key:clamp(55px,16vw,84px);--edge:max(4vh,env(safe-area-inset-bottom));--side:5vw;font-size:clamp(16px,4.45vw,26px)}
  #train14 .brief14,#train14 .brief14.launch14{right:var(--side);top:max(9.6vh,calc(2.4vh + 48px),calc(env(safe-area-inset-top) + 51px));flex-direction:column;gap:.8vh}
  #train14 .speaker14{width:100%}
  #train14 .speaker14 canvas{width:min(26vw,15vh)!important}
  #train14 canvas.sample14{width:min(49vw,25vh)!important}
  #train14 .speaker14 article{max-width:none}
  #train14 header{left:3%;width:94%;bottom:calc(var(--edge) + var(--key)*1.65 + .65em)}
  #train14 .goal14{font-size:clamp(22px,6.5vw,38px)!important}
  #train14 .actions14{gap:.6em}
  #train14 .skip14{padding:.35em .56em}
 }
 @media(min-aspect-ratio:2/3) and (max-aspect-ratio:4/3){
  #train14 .brief14,#train14 .brief14.launch14{right:var(--side);top:max(9.6vh,calc(2.4vh + 48px),calc(env(safe-area-inset-top) + 51px));flex-direction:row}
  #train14 .speaker14 canvas{width:16vw!important}
  #train14 canvas.sample14{width:27vw!important}
 }
 @media(max-height:440px) and (min-aspect-ratio:9/10){
  #train14{font-size:15px;--edge:max(2vh,env(safe-area-inset-bottom))}
  #train14 .speaker14 article{max-width:27em}
  #train14 .brief14{gap:8px}
  #train14 .speaker14{gap:6px}
  #train14 .voice14 i{width:2em}
  #train14 .goal14{font-size:clamp(16px,2.65vw,22px)!important}
  #train14 .line14{font-size:1.04em!important}
 }`;
 const image=src=>{const im=new Image();im.src=src;return im};
 const quiet=G.matchMedia('(prefers-reduced-motion:reduce)');
 const reduced=()=>!!G.Q4J?.state?.reduce||quiet.matches||D.body.classList.contains('ui57-still');
 // One isolated actor per lesson. Only the lesson's own draw loop drives the sample.
 function demo(canvas){
  const c=canvas.getContext('2d'),actor20={};
  canvas.width=384;canvas.height=192;c.scale(2,2);
  let last='',cue=false;
  return (kind,age,still=reduced())=>{
   const walk=kind==='move',dash=kind==='dash',rush=kind==='skill';
   const duration=walk?24:dash?9:rush?16:13;
   const f=still?({move:11,attack:5,skill:6,dash:4})[kind]:Math.floor(age*24)%(duration+12);
   const key=kind+f+still;
   if(last===key)return cue;
   const p=clamp(f/duration,0,1),stride=walk?p:dash?Math.min(1,.12+p):rush?clamp((p-.12)*3.7,0,1):0;
   const x=walk||dash?32+109*stride:rush?31+55*stride:77;
   cue=f<duration;
   c.clearRect(0,0,192,96);
   c.save();c.translate(x,82);
   const ready=G.Q73Rig?.draw(c,{i:0,skin:'original',evo:false,face:1,actor20,poseOnly:true,
    move:cue?(walk?'run':kind):'idle',time:f/24,cycle:(f%12)/12,progress:p,step:0,height:75,span:68,still});
   c.restore();
   if(!ready)return cue;
   last=key;
   // Tint only the figure, keeping its original ink and proportions.
   c.save();c.globalCompositeOperation='source-atop';c.fillStyle='#a3feca41';c.fillRect(0,0,192,96);
   c.globalCompositeOperation='destination-over';
   const ink=(d,fill,edge,w=2)=>{
    const path=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(path)}
    if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(path)}
   };
   if(walk){
    c.beginPath();c.ellipse(141,82,31,9,0,0,2*pi);c.strokeStyle='#c3ffa1';c.lineWidth=3;c.stroke();
    if(f<14)ink('M119 35L137 35L137 28L155 42L137 56L137 48L119 48Z','#fbd785','#1b1712');
   }else if(dash){
    if(f>=4&&f<16)ink('M119 64L73 49L81 59L20 38L30 54L3 55L31 79L45 73L99 80L87 71Z','#ff681a','#ffc664');
    if(f<18){
     ink('M25 56L17 68L25 80M49 59L42 68L49 77M70 60L64 68L70 75',null,'#ffca85',3);
     ink('M8 43L116 61L116 74L8 91Z','#bf2818de','#ff795a');
    }
   }else{
    const hit=p>.23&&p<.67;
    c.globalCompositeOperation='source-over';
    c.save();c.translate(hit?154:147,51);c.rotate(hit?.18:0);
    ink('M-8 32L-7 -10L8 -10L7 32Z','#845232','#21140d');
    for(const r of [22,12,4]){
     c.beginPath();c.arc(0,0,r,0,2*pi);c.fillStyle=r===12?'#ffd286':'#aa341d';c.fill();
     c.strokeStyle='#301709';c.lineWidth=2;c.stroke();
    }
    c.restore();
    if(hit){
     ink('M83 17Q175 28 116 80Q150 35 83 17Z',rush?'#8fffdd':'#ffae5a','#fff5c4');
     ink('M127 45L146 31L141 47L163 51L140 55L148 72L126 56L111 63L119 51L110 35Z','#fff7c4','#ff973c');
    }
   }
   c.globalCompositeOperation='destination-over';
   ink('M9 84L122 83M125 83L177 85',null,'#cbe39f82',1.5);
   if((dash||rush)&&stride>0&&(stride<1||rush&&f<9)){
    c.translate(x,0);
    ink('M-18 39L-84 45L-10 45M1 55L-89 62L-6 61M-19 70L-64 75L-15 75','#affece');
   }
   c.restore();
   return cue;
  };
 }
 function start(done){
  if(active)return false;
  const root=D.createElement('dialog'),prevent=new AbortController(),signal=prevent.signal;
  const prev=D.activeElement;
  root.id='train14';root.setAttribute('aria-label','Sân tập lò đúc');
  root.innerHTML=`<style>${css}</style><canvas class="pit14" aria-hidden="true"></canvas>
    <div class="brief14"><div class="speaker14"><canvas width="248" height="248" aria-hidden="true"></canvas><article>
      <div class="voice14"><span>CHÚ SÁU</span><i></i></div><span class="line14"></span></article></div>
      <canvas class="sample14" aria-hidden="true"></canvas></div>
    <button type="button" class="skip14" aria-keyshortcuts="Escape"><i>Esc</i><span>Bỏ qua</span></button>
    <header aria-live="polite" aria-atomic="true"><div class="steps14"><span>LÒ ĐÚC</span> <i></i><i></i><i></i></div><div class="goal14"></div></header>
    <button type="button" class="pad14" aria-label="Kéo để di chuyển hoặc dùng WASD">
    <svg viewBox="-48 -48 96 96"><path d="M-43 -15L-16 -43L17 -43L43 -17L44 15L17 43L-15 44L-44 16Z" fill="#21150ee8" stroke="#bd8751" stroke-width="1.5"/>
    <circle r="31" fill="#0d0907" stroke="#614025" stroke-width="4"/><path fill="#f5c58b" d="M-7 -35L0 -41L7 -35ZM-7 35L0 41L7 35ZM-35 -7L-41 0L-35 7ZM35 -7L41 0L35 7Z"/></svg>
    <span>WASD</span></button>
    <div class="actions14"><button type="button" data-key="j" aria-label="Giữ J để đánh"><i>J</i><em>Đánh</em></button><button type="button" data-key="k" aria-label="K để lướt né"><i>K</i><em>Né</em></button></div>`;
  const find=s=>root.querySelector(s),pad=find('.pad14'),stick=find('.pad14 span'),
    btnJ=find('[data-key="j"]'),btnK=find('[data-key="k"]'),skip=find('.skip14');
  if(G.Q27Skip&&D.documentElement.dataset.scene14==='train'&&!G.Q14Story?.previewing){
   find('.brief14').classList.add('launch14');
   skip.querySelector('span').textContent='Bỏ qua · Vào trận F';
   skip.title='Bỏ qua hướng dẫn, nhận một kèo hạng F (1 buổi)';
  }
  const pit=find('.pit14'),c=pit.getContext('2d',{alpha:false}),face=find('.speaker14 canvas').getContext('2d');
  const bg=image('v10-private/forge.webp?v=1402'),sau=image('v10-private/sau-pixel.png'),idle=image('v10-private/team15/duy.png');
  const sample=find('.sample14'),show=demo(sample);
  let still=reduced(),since=0;
  const touch=G.matchMedia('(pointer:coarse), (max-width:740px)').matches;
  let time=0,last=0,frame,step=0,hits=0,swing=0,swung=false,combo=0,cycle=0,dir=1,run=0,flash=0,dash=0,dx=1,dy=0,
    cooldown=0,warn=0,redDelay=0,stun=0,over=0,freeze=0,go=0,landing=0,foil=0,tx=.68;
  let width=960,height=540,scale=1,deck=370,small=false,x=.205,z=0;
  const keys=new Set(),pointers=new Map(),dust=[];
  const isPressed=k=>keys.has(k)||[...pointers.values()].includes(k);
  let mx=0,my=0;
  const on=(el,type,fn,o={})=>el.addEventListener(type,fn,{signal,...o});
  const voice=s=>find('.line14').textContent=s;
  const goal=s=>find('.goal14').textContent=s;
  function progress(i){
   step=i;since=time;
   find('.steps14 span').textContent=i===3?'LÒ ĐÚC · 3/3':'LÒ ĐÚC · '+(i+1)+'/3';
   [...root.querySelectorAll('.steps14 i')].forEach((node,k)=>node.className=k===i?'lit14':k<i?'past14':'');
   btnJ.classList.toggle('lit14',i===1);btnK.classList.toggle('lit14',i===2);
   if(!i){voice('Duy, tới gõ cửa thằng nồi cơm kia coi!');goal(touch?'Kéo cần tới vòng phấn':'WASD · Tới vòng phấn')}
   if(i===1){voice('Gõ mạnh vô! Nó bị lãng tai.');goal(touch?'Giữ Đánh · 0/3':'Giữ J để đánh · 0/3')}
   if(i===2){voice('Nó khè lửa kìa! Thấy đỏ là né nghen!');goal(touch?'Vệt đỏ · Chạm Né':'Thấy vệt đỏ · Bấm K');redDelay=0;cooldown=0}
   if(i===3){voice('Chú kêu gõ cửa, con đập luôn cái nhà!');goal('Qua bài rồi, Duy!');root.classList.add('finished14');skip.querySelector('span').textContent='Đi tiếp';skip.setAttribute('aria-label','Hoàn tất tập luyện · Đi tiếp');skip.title='Hoàn tất tập luyện · Đi tiếp';over=2.55;skip.focus({preventScroll:true})}
  }
  let audio,ownAudio=false;
  function blip(a,b,d=.13,vol=.05,wave='triangle'){
   if(D.hidden||typeof mute!=='undefined'&&mute)return;
   try{
    if(!audio){
     audio=G.Q4Music?._M?.ctx||(typeof ac!=='undefined'&&ac);
     if(!audio){audio=new (G.AudioContext||G.webkitAudioContext)();ownAudio=true}
    }
    if(audio.state==='suspended')audio.resume().catch(()=>{});
    const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
    o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);o.type=wave;
    g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.01);
   }catch{}
  }
  function close(silent=false,skipped=false){
   if(active!==close)return;
   active=null;cancelAnimationFrame(frame);prevent.abort();
   if(ownAudio&&audio)audio.close().catch(()=>{});
   if(root.open)root.close();root.remove();prev?.focus?.({preventScroll:true});
   G.Q37Nha?.(sample);
   if(!silent&&typeof done==='function')done(skipped?'skip':undefined);
  }
  active=close;D.body.append(root);root.showModal();root.tabIndex=-1;root.focus({preventScroll:true});
  on(root,'cancel',e=>{e.preventDefault();close(false,step!==3)});
  on(root,'close',()=>close());
  on(skip,'click',e=>{e.stopPropagation();close(false,step!==3)});
  on(root,'contextmenu',e=>e.preventDefault());
  const key=e=>({ArrowLeft:'a',ArrowRight:'d',ArrowUp:'w',ArrowDown:'s'})[e.key]||
    (/^Key[WASDJK]$/.test(e.code)?e.code.slice(3).toLowerCase():e.key.toLowerCase());
  function slide(){
   if(cooldown>0||step===3)return;
   const [a,b]=axis();dx=a||(!b?dir:0);dy=b;
   dash=.19;cooldown=.85;blip(270,48,.2,.048,'sawtooth');
   swing=0;if(dx)dir=Math.sign(dx);
   if(step===2&&warn>0){
    warn=0;progress(3);blip(670,1200,.28);go=.28;
    landing=x+dx*154*scale/width>.615?.42:.83;
   }
  }
  function axis(){
   const a=+keys.has('d')-keys.has('a')+mx,b=+keys.has('s')-keys.has('w')+my;
   const mag=Math.max(1,Math.hypot(a,b));return [a/mag,b/mag];
  }
  function keyevent(e){
   e.stopImmediatePropagation();
   if(e.key==='Tab')return;
   e.preventDefault();const k=key(e);
   if(e.type==='keyup'){keys.delete(k);return}
   if(e.repeat)return;
   if(k==='escape'||step===3&&k==='enter'){close(false,k==='escape'&&step!==3);return}
   if((k==='enter'||k===' ')&&D.activeElement?.matches('#train14 button')){D.activeElement.click();return}
   keys.add(k);if(k==='k')slide();
  }
  on(G,'keydown',keyevent,{capture:true});on(G,'keyup',keyevent,{capture:true});
  function drag(e){
   const r=pad.getBoundingClientRect(),a=e.clientX-r.x-r.width/2,b=e.clientY-r.y-r.height/2,m=Math.hypot(a,b);
   mx=m<4?0:a/Math.max(r.width*.24,m);my=m<4?0:b/Math.max(r.width*.24,m);
  }
  on(root,'pointerdown',e=>{
   const b=e.target.closest('button');if(!b||b===skip||e.button!==0)return;
   e.preventDefault();e.stopPropagation();b.setPointerCapture(e.pointerId);
   pointers.set(e.pointerId,b.dataset.key||'pad');
   if(b===pad)drag(e);if(b===btnK)slide();
  });
  on(root,'pointermove',e=>{if(pointers.get(e.pointerId)==='pad')drag(e)});
  function release(e){if(pointers.get(e.pointerId)==='pad')mx=my=0;pointers.delete(e.pointerId)}
  for(const k of ['pointerup','pointercancel','lostpointercapture'])on(root,k,release);
  function clear(){keys.clear();pointers.clear();mx=my=0;last=0}
  on(G,'blur',clear);on(D,'visibilitychange',clear);
  function resize(){
   const w=root.clientWidth||innerWidth,h=root.clientHeight||innerHeight;
   small=w/h<.9;width=small?650:clamp(540*w/h,760,1230);height=width*h/w;
   deck=height*(small?.61:.715);scale=Math.min(small?1.12:1.1,height/465,width/760+(small?.28:0));
   const d=Math.min(devicePixelRatio||1,1.8,1700/Math.max(w,h));
   pit.width=Math.round(w*d);pit.height=Math.round(h*d);
   c.setTransform(pit.width/width,0,0,pit.height/height,0,0);
  }
  resize();on(G,'resize',resize);
  let seed=444;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function sparks(origin,y,count){
   if(still)return;
   for(let i=0;i<count;i++){
    const t=.23+random()*.38;
    dust.push({x:origin,y,vx:(random()-.5)*410,vy:-95-random()*270,w:1+random()*3,t,m:t,col:i%3?'#ffd482':'#ff7233'});
   }
  }
  function tick(dt){
   time+=dt;
   if(freeze>0){freeze-=dt;return}
   const [ax,az]=axis(),px=x*width,target=tx*width;
   run=step===3?0:Math.hypot(ax,az);
   cooldown=Math.max(0,cooldown-dt);flash=Math.max(0,flash-dt);stun=Math.max(0,stun-dt);
   if(dash>0||step<3){
    const d=dash>0;
    if(!d&&ax)dir=Math.sign(ax);
    const v=(d?810:255)*scale*dt;
    x=clamp(x+(d?dx:ax)*v/width,.07,.935);
    z=clamp(z+(d?dy:az)*v*.65,-39,42);
    if(step<2&&x>tx-76*scale/width)x=tx-76*scale/width;
    if(d){dash=Math.max(0,dash-dt);if(!still)sparks(px,deck+z*scale-6,1)}
    cycle=(cycle+run*dt*2.12)%1;
   }
   const closeEnough=(tx-x)*width<=169*scale;
   if(!step&&closeEnough){
    progress(1);blip(440,730,.1);dir=1;
   }
   if(step===1&&closeEnough!==!!foil){
    foil=+closeEnough;since=time;
    if(!foil){goal('Lại gần nồi hơn');voice('Xa vầy, con tính đánh bằng niềm tin hả?')}
    else if(hits||time>2){voice('Gõ mạnh vô! Nó bị lãng tai.');goal((touch?'Giữ Đánh':'Giữ J để đánh')+' · '+hits+'/3')}
   }
   if(swing<=0&&isPressed('j')&&step<2&&dash<=0){
    swing=.34;swung=false;combo=hits%3;
    if(closeEnough)dir=1;
    blip(160,54,.11,.028,'sawtooth');
   }
   if(swing>0){
    swing=Math.max(0,swing-dt);
    if(!swung&&swing<.225){
     swung=true;
     if(step===1&&closeEnough){
      dir=1;hits++;flash=.17;freeze=still?0:.048;
      sparks(target-52*scale,deck-73*scale,14);
      blip(1020+hits*95,228,.18,.055,'triangle');blip(117,43,.13,.085,'sine');
      if(hits===3)progress(2);
      else goal((touch?'Giữ Đánh':'Giữ J để đánh')+' · '+hits+'/3');
     }
    }
   }
   if(step===2){
    if(redDelay>0)redDelay-=dt;
    else if(!warn){warn=2.05;blip(198,460,.32,.046,'triangle')}
    else if((warn=Math.max(0,warn-dt))===0){
     stun=.26;redDelay=.75;x=Math.max(.115,x-.052);blip(148,37,.22,.07,'sawtooth');
     voice('Khét rồi đó! Né ngay lúc thấy vệt đỏ.');
     sparks(x*width,deck-67*scale,12);
    }
   }
   if(step===3){
    over=Math.max(0,over-dt);
    if(go>0){
     go-=dt;
     if(go<=0){
      sparks(target,deck-35*scale,42);
      blip(128,39,.4,.12,'sine');blip(980,470,.42,.044);
      if(!still)freeze=.065;
     }
    }
    if(go<=0){
     tx=still?landing:tx+(landing-tx)*Math.min(1,dt*6.8);
     if(dash<=0)dir=x<landing?1:-1;
    }
    // Acknowledge a real win only when the player chooses to continue.
    // No timer eats the final lesson or advances the story while they read.
   }
   for(let i=dust.length-1;i>=0;i--){
    const s=dust[i];s.t-=dt;if(s.t<=0){dust.splice(i,1);continue}
    s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=690*dt;
   }
   const trans='translate('+(ax*63).toFixed(1)+'%,'+(az*63).toFixed(1)+'%)';
   if(stick.dataset.motion!==trans){stick.style.transform=trans;stick.dataset.motion=trans}
   btnJ.classList.toggle('down14',isPressed('j'));btnK.classList.toggle('down14',isPressed('k'));
  }
  const k='#110d0b',red='#f44219',paper='#ffedba',rust='#934323';
  const paths=new Map();
  // Build the dry brush and pitted iron once. The texture follows the cel.
  const grit=D.createElement('canvas');grit.width=348;grit.height=320;
  const g=grit.getContext('2d');g.scale(2,2);g.translate(87,150);
  for(let i=0;i<1000;i++){
   const a=random()*170-85,b=random()*149-148;
   g.strokeStyle=i%3?'#100b09a0':'#ffba6496';g.lineWidth=.45+random()*.65;
   g.beginPath();g.moveTo(a,b);g.lineTo(a+random()*2,b-2*random());g.stroke();
  }
  for(let i=0;i<240;i++){
   const a=random()*155-76,b=random()*146-146;
   g.strokeStyle=i%4?'#130d0994':'#ffc47183';g.lineWidth=.4+random()*.55;
   g.beginPath();g.moveTo(a,b);g.lineTo(a+3+random()*3,b-random()*7);g.stroke();
  }
  function hatch(d,alpha){
   c.save();c.clip(paths.get(d)||new Path2D(d));c.globalAlpha=alpha;
   c.drawImage(grit,-87,-150,174,160);c.restore();
  }
  function path(d,f,edge=k,w=2.4){
   let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}
   if(f){c.fillStyle=f;c.fill(p)}
   if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}
  }
  function oval(a,b,w,h,f,s,t=2){
   c.beginPath();c.ellipse(a,b,w,h,0,0,pi*2);
   if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=t;c.stroke()}
  }
  function bolt(x,y){
   oval(x,y,4,4,'#a97542',k,1.6);
   c.fillStyle='#251610';c.fillRect(x-3,y-.75,6,1.5);
  }
  // A squat pressure cooker with a spring-loaded lid and a coal mouth.
  function pot(t){
   const open=step===3&&go<=0,fall=clamp((2.25-over)*2.8,0,1);
   const pop=open&&!still?Math.sin(fall*pi):0;
   c.save();c.translate(tx*width,deck);c.scale(scale,scale);
   oval(0,-2,81,16,'#0e0705cb');
   if(!open){
    for(const a of [-1,1]){
     c.save();c.scale(a,1);
     path('M22 -37L39 -35L46 -15L57 -11L58 -3L48 0L19 -4L23 -14L32 -20Z','#482e25',k,4);
     path('M32 -22L46 -24M28 -17L48 -19M31 -11L50 -13',null,'#bb824c',3);bolt(36,-27);c.restore();
    }
   }
   c.translate((flash>0&&!still?flash*54:0)+pop*20,(open?19:0)+(!open&&stun<=0?Math.sin(t*4)*2:0));
   if(!still)c.rotate(open?.09:warn?Math.sin(t*31)*.024:-flash*.58);
   for(const a of [-1,1]){
    c.save();c.scale(a,1);
    path('M47 -83L82 -84L74 -68L53 -65Z','#712b15',k,4);
    path('M49 -78L74 -79',null,'#ffc883',2);
    c.restore();
   }
   path('M-61 -93L61 -91L57 -42Q52 -15 4 -17Q-56 -17 -58 -42Z','#524839',k,5);
   path('M-53 -90L-54 -76L-45 -66L-46 -87L-16 -79L3 -56L24 -84L49 -68L55 -86Z','#36281f',null);
   path('M-52 -51L-50 -42L-40 -29L-28 -26M-39 -30L-26 -23L0 -20M-29 -26L-11 -22M42 -35L49 -40L51 -52M49 -36L54 -43',null,'#ffb058',1.6);
   path('M-56 -88L-49 -45Q-35 -18 26 -23L4 -19L-28 -23L-52 -30Z','#221e1a',null);
   path('M41 -85L54 -86L47 -39L38 -33Z','#a36d39',null);
   path('M-57 -85L-45 -45M-49 -85L-41 -51M-39 -87L-38 -62M44 -80L42 -55',null,'#d69249',1.6);
   hatch('M-61 -93L61 -91L57 -42Q52 -15 4 -17Q-56 -17 -58 -42Z',.95);
   path('M-54 -58L-29 -47L-9 -53L10 -47L26 -55L50 -65Q23 -15 -29 -37Z',open?'#211411':'#40130c',k,3.4);
   if(!open){
    path('M-43 -52L-19 -41L29 -50L41 -56Q14 -28 -29 -41Z',warn?'#fffec8':'#fe741d',null);
    path('M-38 -52L-33 -43L-28 -48L-18 -40L-14 -49L-6 -44L2 -49L9 -41L16 -50L20 -43L24 -52L30 -51L34 -57L40 -51L46 -61L25 -54L12 -48L-9 -53L-30 -48Z','#eeca81',k,1.5);
   }
   for(const a of [-1,1]){
    c.save();c.scale(a,1);
    path('M8 -65L10 -78L39 -82L43 -70L30 -60L14 -59Z','#201310',k,3.2);
    path('M11 -68L39 -78L34 -67L20 -63Z',open?'#261811':warn?'#fffabd':'#ff9c38',k,1.2);
    if(!open)oval(23,-69,2.5,5,k);
    path('M6 -77L38 -90L46 -84L25 -76L10 -73Z','#b06c31',k,2);
    bolt(51,-68);bolt(35,-30);c.restore();
   }
   c.save();if(open){c.translate(41*fall,-pop*125+fall*75);c.rotate(fall*.73)}
   else if(warn)c.translate(0,-5-2*Math.sin(t*34));
   path('M-56 -92Q-53 -122 3 -122Q46 -122 58 -93Z','#72644a',k,4);
   path('M-41 -100Q-22 -125 32 -113L15 -111L-10 -110L-29 -102Z','#ffc16a',null);
   path('M-52 -98L-33 -102L-18 -110M-47 -102L-35 -110L-23 -113M-19 -117L-4 -120L25 -116L35 -113M-29 -101L-12 -106',null,'#583b1d',1.25);
   path('M-56 -98L-47 -109L-29 -118L-9 -120M5 -121L18 -119L30 -116',null,'#ffcb72',1.9);
   hatch('M-56 -92Q-53 -122 3 -122Q46 -122 58 -93Z',.94);
   path('M-61 -98L55 -101L66 -97L63 -87L-65 -87L-67 -95Z','#994320',k,4);
   path('M-58 -96L56 -98L44 -94L-60 -92Z','#fba759',null);
   path('M-3 -118L-5 -138L6 -140L10 -119M-10 -140L9 -144L13 -138L-9 -133Z',rust,k,3);
   oval(35,-113,17,17,'#693c23',k,3);oval(35,-113,12,12,'#efe2ad',k);
   c.save();c.translate(35,-113);c.rotate((open?0:warn?2.17+Math.sin(t*17)*.17:.38+hits*.45));
   path('M-8 0L3 -2L4 1L-7 2Z','#bc2919',k,1);c.restore();bolt(35,-113);
   hatch('M-61 -98L55 -101L66 -97L63 -87L-65 -87L-67 -95Z',.83);
   for(let j=-2;j<=2;j++)bolt(23*j,-92);
   c.restore();
   if(!still){
    const puff=open?7:4;
    for(let j=0;j<puff;j++){
     const age=(j/puff+t*(warn?1.33:.76))%1;
     c.save();c.translate(-5-(open?33:18)*age+Math.sin(t*4+j*3)*age*7,(open?-87:-141)-age*(open?101:44));
     c.globalAlpha=(open?.5:.28)*Math.sin(age*pi);c.scale(.26+age*.8,.3+age);
     path('M-12 0Q-19 -11 -9 -16Q-8 -25 3 -21Q14 -18 10 -12Q21 -5 13 0Q7 5 3 3Q0 10 -12 0Z','#ffe0a8','#dd9d4a',.84);
     c.restore();
    }
   }
   if(flash>0){c.globalAlpha=flash*3;oval(-4,-69,57,42,'#ffda9e');c.globalAlpha=1}
   if(!open){
    c.translate(0,-177);
    if(step===2&&warn){
     path('M-13 -8L-3 -20L11 -17L19 -1L6 14L-13 12Z',red,k,3);
     path('M-2 -14L5 -14L4 0L0 0ZM0 4H5V9H0Z',paper,null);
     path('M-34 15L38 14L35 22L-38 24Z',k,null);
     c.fillStyle='#ffc362';c.fillRect(-33,17,67*warn/2.05,3.8);
    }else{
     path('M-41 -7L46 -9L40 8H-45Z',k,null);
     for(let j=0;j<3;j++){c.save();c.translate(-27+j*26,0);path('M-10 -4L12 -5L9 5L-13 5Z',hits>j?'#59382a':'#ffb648',null);c.restore()}
    }
   }
   c.restore();
  }
  function player(t){
   c.save();c.translate(x*width,deck+z*scale);c.scale(scale,scale);
   oval(0,-3,55,10,'#070608ad');
   const move=dash>0?'dash':swing>0?'attack':stun>0?'hit':run>.06?'run':'idle';
   const progress=move==='dash'?1-dash/.19:move==='attack'?1-swing/.34:move==='hit'?1-stun/.26:0;
   const opts={i:0,skin:'original',evo:false,face:dir,time:t,cycle,step:combo,move,progress,height:143,span:135};
   if(!G.Q73Rig?.draw(c,opts)&&idle.naturalWidth){
    c.save();c.scale(dir,1);const w=143*idle.naturalWidth/idle.naturalHeight;c.drawImage(idle,-w/2,-143,w,143);c.restore();
   }
   if(swing>.035&&swing<.274){
    const phase=(.274-swing)/.239;
    c.save();c.translate(0,-66);c.scale(dir*(1.05+phase*.15),combo===1?-1:1);
    c.rotate((phase-.45)*1.15);c.globalAlpha=1-phase*.82;
    path('M-8 -61Q117 -73 120 5Q105 56 35 63Q141 15 74 -31Q43 -54 -8 -61Z','#d23a19',k,2);
    path('M26 -53Q166 -21 81 46Q147 -20 26 -53Z',paper,paper,2);
    path('M60 -59Q108 -39 122 -15M128 1L119 23',null,'#ffcf76',2.4);c.restore();
   }
   c.restore();
  }
  function backdrop(t){
   c.fillStyle='#150d0a';c.fillRect(0,0,width,height);
   const h=Math.max(deck/.76,width*.5625),w=h*16/9,y=deck-h*.768;
   if(bg.naturalWidth)c.drawImage(bg,(width-w)/2,y,w,h);
   const shade=c.createLinearGradient(0,0,0,height);
   for(const [p,a] of [[0,.84],[.19,.46],[.38,.16],[.7,.24],[.795,.36],[.88,.89],[1,.98]])shade.addColorStop(p,'rgba(15,10,9,'+a+')');
   c.fillStyle=shade;c.fillRect(0,0,width,height);
   if(!still){
    c.save();c.globalCompositeOperation='lighter';
    const light=c.createRadialGradient(width*.5,y+h*.61,0,width*.5,y+h*.61,h*.25);
    light.addColorStop(0,'#ed7100');light.addColorStop(1,'#ed410000');c.fillStyle=light;
    c.globalAlpha=.15+.038*Math.sin(t*6)+.018*Math.sin(t*15);c.fillRect(width*.5-.25*h,y+h*.36,h*.5,h*.5);c.restore();
   }
   if(!still)for(let i=0;i<24;i++){
    const f=((i*.617+t*.17)%1),u=width*(.5+Math.sin(2.5*i)*.195)+Math.sin(i+t*2)*11;
    c.globalAlpha=Math.sin(pi*f)*.79;c.fillStyle=i%3?'#ffcc5d':'#ff7831';
    c.fillRect(u,deck-44-f*269,2.1,2.4);
   }
   c.globalAlpha=1;
   if(stun>0&&!still){
    c.save();c.translate(tx*width-42*scale,deck-51*scale);c.scale(scale,scale);
    c.globalAlpha=clamp(stun*5,0,1);
    path('M-2 2L-75 -9L-92 -25L-115 -19L-169 -36L-154 -13L-212 -16L-187 7L-200 16L-112 20L-135 36L-36 21Z','#e9420f',k,3);
    path('M-6 5L-64 0L-89 -12L-102 -5L-158 -18L-130 -2L-187 1L-144 10L-71 12Z','#ffda5c',null);c.restore();
   }
   if(!step){
    c.save();c.translate(tx*width-125*scale,deck);c.scale(scale,scale);
    oval(0,-1,45,13,'#c2d66339','#fae4a6',2.3);
    c.setLineDash([10,7]);oval(-3,1.5,48,15,null,'#fff2be',1.5);c.setLineDash([]);
    c.translate(0,-29+Math.sin(t*5)*4);
    path('M-12 -8L-4 -7L-5 -21L6 -24L5 -9L16 -13L1 6Z','#ffe99a',k,2.5);c.restore();
   }
   if(warn>0||stun>0){
    c.save();c.translate(tx*width,deck);c.scale(scale,scale);
    const distance=width*(tx-.04)/scale;
    c.beginPath();c.moveTo(-18,-13);c.lineTo(-distance,-72);c.lineTo(-distance,73);c.lineTo(-18,13);c.closePath();
    c.fillStyle=warn?'#fe221aa6':'#ffa342ad';c.fill();c.lineWidth=3;c.strokeStyle=warn?'#ff8760':paper;c.stroke();c.clip();
    for(let i=0;i<distance+90;i+=32){c.save();c.translate(-i-(t*73)%32,0);path('M4 -43L-14 0L3 43',null,'#ffca8999',3);c.restore()}
    c.restore();
   }
  }
  let portrait=-1;
  function project(t){
   if(!sau.naturalWidth)return;
   const row=step===3?1:step===2?5:step===1?2:0;
   if(still&&portrait===row)return;
   portrait=row;
   const w=sau.naturalWidth/4,h=sau.naturalHeight/2;
   face.clearRect(0,0,248,248);face.imageSmoothingEnabled=false;
   face.globalAlpha=still?.96:.96-.035*Math.sin(t*13)-(t%3.23>.085?0:.17);
   const glitch=!still&&t%4.19<.072;
   for(let i=0;i<8;i++)face.drawImage(sau,Math.floor((row%4)*w)+1,Math.floor((row>>2)*h)+1+i*(h-3)/8,w-3,(h-3)/8,(glitch&&i===3?7:0),i*31,248,31);
   face.globalAlpha=1;
   face.globalCompositeOperation='destination-out';
   face.fillStyle='#0003';for(let j=1;j<248;j+=4)face.fillRect(0,j,248,1);
   const grad=face.createLinearGradient(0,187,0,248);grad.addColorStop(0,'#0000');grad.addColorStop(1,'#000');
   face.fillStyle=grad;face.fillRect(0,187,248,61);face.globalCompositeOperation='source-over';
  }
  function paint(){
   const t=still?0:time;
   if(step<3){
    const action=step===2?'dash':step===1&&foil?'attack':'move';
    const cue=show(action,step===2?(warn?2.05-warn:.78):time-since,still);
    pad.classList.toggle('cue14',action==='move'&&cue);
    btnJ.classList.toggle('cue14',action==='attack'&&cue);
    btnK.classList.toggle('cue14',action==='dash'&&warn>0&&cue);
   }
   c.save();c.lineJoin='round';c.lineCap='round';
   if(!still&&flash>.086)c.translate(Math.sin(t*60)*(flash-.086)*24*(G.Q38Rung?.he??1),0);
   backdrop(t);pot(t);player(t);
   for(const s of dust){
    c.globalAlpha=s.t/s.m;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*.026,s.y-s.vy*.026);c.lineWidth=s.w;c.strokeStyle=s.col;c.stroke();
   }
   c.restore();project(t);
  }
  function loop(ms){
   if(active!==close)return;
   const dt=last?clamp((ms-last)/1000,0,.05):.016;last=ms;
   if(!D.hidden){still=reduced();tick(dt);if(active!==close)return;paint()}
   frame=requestAnimationFrame(loop);
  }
  progress(0);frame=requestAnimationFrame(loop);return true;
 }
 G.Q14Train=Object.freeze({start,demo,get active(){return !!active},stop(){active?.(true)}});
})();
