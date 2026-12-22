// QUẬN 444 • The lost signal. This instrument knows nothing about the wallet,
// recruits or calendar. The result screen still owns every actionable choice.
(()=>{
 'use strict';
 const G=window,D=document,board=D.getElementById('dialog');
 const ink='#100b17',dark='#22132c',shade='#3a2353',iris='#67469b',violet='#9873e5',
       shine='#ead4ff',ember='#f68554',bone='#ffe7a0',rust='#a33c38';
 const stations=[
  ['04.44','Bốn tiếng chuông',294],['07.12','Cá mắc sóng',392],
  ['08.08','Máy ảnh hết phim',330],['00.00','Kênh trống',220]
 ];
 let serial=Date.now()&3,openDialog,lastTone=-Infinity;
 function sound(freq,first){
  if(D.hidden||typeof mute==='undefined'||mute)return;
  const a=typeof ac!=='undefined'&&ac?.state==='running'?ac:G.Q4Music?._M?.ctx;
  if(a?.state!=='running'||performance.now()-lastTone<120)return;
  lastTone=performance.now();
  for(const [ratio,t,v] of [[1,0,.033],[2.017,0,.01],[1.499,.14,.017],[.75,.29,.018]].slice(0,first?4:2)){
   const at=a.currentTime+t,n=a.createOscillator(),m=a.createGain();
   n.frequency.value=ratio*freq;m.gain.setValueAtTime(0,at);
   m.gain.linearRampToValueAtTime(v,at+.012);m.gain.exponentialRampToValueAtTime(.00001,at+.95);
   n.connect(m).connect(a.destination);n.start(at);n.stop(at+1)
  }
 }
 function paint(cv,key){
  const c=cv.getContext('2d');
  const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
  function path(d,col,out,w=1.4){
   const p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}
   if(out){c.strokeStyle=out;c.lineWidth=w;c.stroke(p)}
  }
  function dot(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,6.29);c.fill()}
  function bloom(x,y,r,col){
   const g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,r*2,r*2,g)
  }
  function both(fn){for(let i of [-1,1]){c.save();c.scale(i,1);fn(i);c.restore()}}
  function wraith(x,y,k,lit){
   c.save();c.translate(x,y);c.scale(k,k);
   path('M-95 194L-84 98Q-77 59 -46 59L-23 17Q-5 -6 10 5L37 42L41 57Q75 54 82 98L101 188Z',ink,ink,5);
   both(i=>{
    // Torn sailcloth, stiff ribs at the shoulder and a frayed hem.
    path('M0 2Q16 0 24 21L43 56 67 63 78 80 98 184 30 178 21 94 0 82Z',shade,ink,2);
    path('M0 3L14 9 28 34 30 49 49 62 65 65 72 73 50 69 39 72 62 78 74 96 79 121 59 86 60 98 48 85 61 120 30 99 0 86Z',dark);
    path('M1 3Q13 7 19 19L25 37 22 30 28 53 41 63 39 57 45 60 41 53 58 62 46 58 41 51 22 16 11 5Z',iris);
    path('M1 2Q15 2 25 21L35 39 28 31 35 51 25 40 21 20 14 12Z',violet);
    path('M22 16L33 36 31 34 42 54 56 60 39 57 33 49 26 31Z',shine);
    path('M42 54Q70 54 81 89L85 111 69 76 56 63 46 65 51 61Z',violet);
    path('M54 59L65 61 77 74 70 70 66 65Z',shine);
    path('M6 12Q22 18 19 44L26 53 17 49 24 64 13 61 8 72 -5 68 -6 13Z',ink);
    path('M14 31L8 36 15 35 19 30 15 29Z',rust);
    path('M7 34L15 31 12 36 8 36Z',ember);
    rect(10,33,3,2,bone);
    bloom(11,34,12,'#ff764e59');
    path('M2 68L22 54 39 62 29 61 34 66 15 63Z',iris);
    path('M0 76L25 61 33 63 27 64 8 76 23 71 19 77 4 80Z',shade);
    path('M29 84Q62 101 68 182L42 182 33 119Z',ink);
    path('M40 91Q53 103 60 140L49 114 60 168 42 119Z',rust);
    path('M45 106L54 119 60 143 53 124Z',ember);
    path('M71 88L86 119 92 158 80 132 82 143 75 129 75 110 59 82Z',iris);
    path('M75 87L85 108 97 164 92 153 83 113Z',violet);
    for(let j=0;j<8;j++)path('M'+(23+j*2)+' '+(39+2*j)+'l-5 -11',null,shade,.75);
    for(let j=0;j<15;j++)path('M'+(63+j*1.6)+' '+(96+j*4)+'l-5 -9',null,dark,.85);
    for(let j=0;j<4;j++){dot(17+j*9,69+j*3,4,ink);dot(18+j*9,68+j*3,2,rust);dot(17+j*9,67+j*3,.9,bone)}
   });
   if(!lit){
    // One echo wears the photographer's round glasses, one carries a quiver.
    if(x<0){
     path('M-30 36L-22 29 21 29 29 38M-6 35Q0 31 6 35',null,ink,4);
     path('M-28 35L-22 29 21 29 28 35M-6 35Q0 31 6 35',null,violet,1.5);
     both(()=>{
      path('M1 35a10 10 0 1 0 20 0a10 10 0 1 0 -20 0',null,ink,5);
      path('M1 35a10 10 0 1 0 20 0a10 10 0 1 0 -20 0',null,violet,2);
      path('M5 31L8 28 14 27',null,shine,1.4)
     });
     path('M-47 49L-28 21 -13 6 9 2 26 19 38 40 28 35 16 26 -6 22 -29 32Z',dark,ink,3);
     path('M-47 49L-33 27 -8 16 18 17 31 27 17 23 -6 23 -30 33Z',iris);
     path('M-45 48L-35 33 -10 23 12 24 29 31 8 26 -8 25 -31 35Z',shine)
    }else{
     for(let j=0;j<3;j++){
      c.save();c.translate(25+8*j,55);c.rotate(.17+j*.21);
      rect(-1,-40,2,47,iris);
      path('M-4 -33L0 -48 4 -39 3 -30 0 -24Z',violet,ink,1.5);
      path('M0 -47L3 -36 0 -29 -1 -34Z',shine);
      c.restore()
     }
    }
    c.restore();return
   }
   // The clasp catches the same warm light as the lamp. Bolt heads and
   // feeding tubes echo the district's exposed metalwork.
   both(()=>{
    path('M7 82Q15 87 26 103L38 115M7 84L12 92 14 106',null,ink,5);
    path('M7 81Q15 86 26 102L38 114M7 83L12 91 14 105',null,rust,1.5);
    for(let j=0;j<4;j++){
     const n=27+j*5,m=81-j;
     dot(n,m,3,ink);dot(n,m,1.8,iris);rect(n-1,m-1,1.5,1.5,shine)
    }
    for(let j=0;j<8;j++){
     path('M'+(64+j*1.7)+' '+(122+j*7)+'l-7 -14',null,iris,.8);
     path('M'+(32+j*4)+' '+(84+j*2)+'l-2 -5',null,shade,1.3)
    }
   });
   path('M-5 48L2 49 7 47 4 50 -2 51Z',ember);
   // Porthole lantern, hanging on the chain.
   for(let j=0;j<6;j++){dot(0,73+j*5,4,ink);rect(-2,71+j*5,4,3,rust);rect(-1,71+j*5,2,1,bone)}
   bloom(0,128,65,'#ff72255e');
   for(let [r,col] of [[32,ink],[30,rust],[28,dark],[25,ember],[24,ink],[23,rust],[22,ink]])dot(0,128,r,col);
   both(()=>{
    path('M2 100L18 104 26 114 28 127 25 118 14 105Z',bone);
    for(let j=0;j<7;j++){
     dot(27*Math.sin(.45*j),128-27*Math.cos(.45*j),1.4,bone)
    }
    path('M67 171L61 146 48 129 25 121 26 130 20 134 18 144 26 153 45 173Z',shade,ink,3);
    for(let j=0;j<4;j++){
     c.save();c.translate(21-j*2,123+j*6);c.rotate(j*.19);
     path('M0 0L6 -3 18 2 25 11 14 8 6 3 0 5Z',rust,ink,2);
     path('M-1 3L2 -2 8 -2 16 1 6 0Z',bone);c.restore()
    }
   });
   const signs=[
    'M-14 -1Q-16 -15 0 -16Q16 -15 14 0L11 5 7 6 6 13 -6 13 -7 6 -11 5Z M-11 -3L-10 2 -4 2 -3 -2 -8 -5Z M11 -3L8 -5 3 -2 4 2 10 2Z M-2 5L2 5 0 1Z',
    'M-16 -9L-7 -3Q5 -15 16 0Q5 14 -7 3L-16 9 -14 0Z M10 -4L6 -4 6 0 10 0Z',
    'M-14 -8L-5 -8 -3 -12 5 -12 7 -8 14 -8 14 10 -14 10Z M-7 0A7 7 0 1 0 7 0A7 7 0 1 0 -7 0',
    'M-14 -13L-8 -10 -5 -8 6 -8 14 -13 13 -3Q21 12 0 13Q-21 11 -13 -3Z M-10 -1L-8 4 -4 4 -4 -1Z M4 -1L4 4 8 4 10 -1Z'
   ];
   c.translate(0,128);c.fillStyle=bone;c.fill(new Path2D(signs[key]),'evenodd');
   if(!key)for(let n=-1;n<=1;n++)rect(n*3-1,9,1,5,dark);
   if(key===2)dot(0,1,4,ember);
   bloom(0,0,24,'#ffbb4e45');c.restore()
  }
  c.save();rect(0,0,316,186,'#0d0913');c.translate(158,0);
  bloom(0,61,165,'#593278ec');
  dot(0,68,59,'#613774');dot(-4,73,56,'#3e2051');
  both(()=>{
   path('M0 14Q55 63 114 -2Q115 74 160 67M15 -3Q96 76 165 10M37 -3Q86 44 156 3',null,ink,2);
   for(let i=0;i<9;i++){
    let x=57+i*13,y=40+(i*11%29);
    rect(x,y,12,110,dark);rect(x-1,y-2,12,3,ink);
    for(let j=0;j<6;j++)rect(x+3,y+4+j*10,2,4,j%3?iris:ember)
   }
  });
  c.globalAlpha=.78;wraith(-101,54,.81);wraith(102,42,.9);c.globalAlpha=1;
  wraith(0,10,1.08,true);
  // Old dockside bulbs hang from the sagging wire across both alleys.
  both(i=>{
   for(let j=0;j<3;j++){
    const x=61+j*37, y=[25,14,28][j]+(i<0?4:0);
    rect(x,0,1,y,ink);rect(x-4,y,9,2,ink);
    rect(x-2,y+2,5,6,rust);rect(x-1,y+2,3,5,bone);
    rect(x-3,y+8,7,1,ember);
    bloom(x,y+5,16,'#ff904f84')
   }
  });
  let seed=444;
  for(let i=0;i<5500;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   rect((seed%316)-158,(seed>>>9)%186,1,1,i%2?'#f0c2ff19':'#10051244')
  }
  c.restore()
 }
 function receiver(channel){
  const el=D.createElement('div');el.className='e15receiver';
  el.innerHTML='<div class="e15glass"><canvas width="316" height="186" role="img" aria-label="Ba bóng áo choàng tím nâng ngọn đèn giữa bến"></canvas><i></i></div>'+
    '<button type="button" class="e15dial" title="Dò kênh khác"><span class="e15knob" aria-hidden="true"></span>Dò sóng<output aria-live="polite"></output></button>';
  const dial=el.querySelector('button'),cv=el.querySelector('canvas');
  function tune(first){
   const [freq,name,pitch]=stations[channel];
   dial.style.setProperty('--tune',(-65+44*channel)+'deg');
   dial.querySelector('output').textContent=freq+' · '+name;
   paint(cv,channel);
   cv.setAttribute('aria-label','Ba bóng áo choàng tím nâng ngọn đèn khắc '+['đầu lâu','cá','máy ảnh','mặt mèo'][channel]);
   sound(pitch,first);
   if(!G.V10Camera?.still()&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    cv.animate?.([{opacity:.68,transform:'translateX(2%)'},{opacity:.95,transform:'translateX(-1%)'},{opacity:1,transform:'none'}],{duration:210,easing:'steps(5)'})
   }
  }
  dial.onclick=()=>{channel=(channel+1)%stations.length;tune(false)};
  tune(true);return el
 }
 // Listen only to children of the report. interface57 groups its actions
 // after settlement, including the high-risk cost, alternate job and roster.
 new MutationObserver(()=>{
  if(mode!=='end'||board.querySelector(':scope>.e15receiver')||!board.querySelector(':scope>.summary75 .a5grade.fail'))return;
  serial=(serial+1+Date.now()%3)%4;
  board.append(receiver(serial))
 }).observe(board,{childList:true});
 function open(channel=0,onClose){
  if(openDialog)return false;
  const box=D.createElement('dialog');openDialog=box;box.id='echo15';
  box.setAttribute('aria-labelledby','e15title');
  box.innerHTML='<div class="e15head"><span>THỬ CẢNH　 /　 THÁM HIỂM</span><h2 id="e15title">Bể kèo rồi!</h2></div>'+
   '<footer><button type="button">Trở lại</button><button type="button">Phát lại</button></footer>';
  let screen=receiver(channel&3);box.querySelector('footer').before(screen);
  const [back,again]=box.querySelectorAll('footer button');
  back.onclick=()=>box.close();again.onclick=()=>{
    const next=receiver(channel&3);screen.replaceWith(next);screen=next
  };
  box.onclose=()=>{box.remove();openDialog=null;onClose?.()};
  (D.fullscreenElement||D.body).append(box);box.showModal();return true
 }
 G.Q15Echo=Object.freeze({open})
})();
