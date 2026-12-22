// QUẬN 444 • Montage at 20 fps. Each silent reel is a sheet of six columns.
// The panel samples wall time, never the simulation clock or the combat RNG.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.Q444Cut||typeof Q4==='undefined')return;
 // Frames, height, priority, repeat lockout (s), accent, caption, width.
 // A zero width selects the second camera. No camera frames are persisted.
 const reels={
  // Xác Thiên Thần & Quá Tải Tại TXN ĐXN
  horde:    [30,208,1, 70,'#ff7548','BẦY QUÁI ẬP TỚI'],
  danger:   [24,208,2, 80,'#ff4b50','RÁNG THỞ!'],
  boss:     [36,216,3, 45,'#ff6556','NÓ DẬY RỒI.'],
  transform:[30,208,4, 54,'#8afcbb','QUÁ TẢI!'],
  meteor:   [48,270,5, 45,'#9fecff','ĐỪNG BUÔNG TAY.'],
  victory:  [36,226,6, 35,'#fed180','CÒN SỐNG.'],
  // Đài 444. New negatives from the two music films.
  pursuit:  [30,200,1, 34,'#bcff44','CÓ ĐUÔI!',480],
  trace:    [30,200,3, 38,'#bcff44','THẤY DẤU RỒI!',480],
  fever:    [30,200,3, 40,'#f28262','CHÁY MÁY!',480],
  watch:    [36,200,2, 42,'#ef795d','NÓ ĐANG RÌNH!',480],
  embers:   [36,200,5, 42,'#ef795d','NÓ NỔI ĐIÊN!',480],
  escape:   [30,200,4, 33,'#bcff44','ĐƯỜNG THÔNG RỒI!',480],
  // Bãi Xe Vô Chủ, Bánh Mì Mang Đi, Cô Tư Hóa Ma, Săn Sao Băng, Quái to White Form
  garage:   [24,160,1,100,'#ff8c77','AI NỔ MÁY VẬY?',432],
  market:   [30,172,1,100,'#ffc473','BÁNH MÌ BIẾT CẮN!',432],
  cotu:     [30,194,4, 80,'#9cf9e1','CÔ TƯ…?',432],
  shard:    [24,166,5, 45,'#ffdb80','LỤM SAO!',432],
  storm:    [24,160,1, 95,'#bde6ff','GIÔNG TỚI RỒI!',432],
  // Frame the actual player, costume and VFX, including guest characters.
  burst:    [20,214,4, 36,'#ffcf75','XẢ CHIÊU',0],
  cast:     [22,214,3, 75,'#97f9ec','KÍCH HOẠT TIÊU BẢN',0],
  specimen: [30,222,6, 45,'#ffd586','TIÊU BẢN ĐẶC BIỆT',0],
  chain:    [20,208,2, 78,'#ffc077','LIỀN TAY!',0],
  ascend:   [24,222,4, 54,'#bcdcff','TIẾN HÓA',0],
  catch:    [24,212,5, 45,'#ffdb80','LỤM SAO!',0]
 };
 const tags={
  pursuit:'Truy đuổi',trace:'Manh mối',fever:'Liên kích',watch:'Cảnh giới',embers:'Trùm · Nguy cấp',escape:'Mở đường',
  horde:'Báo động',danger:'Mất máu',boss:'Chạm trán',transform:'Biến hình',meteor:'Sao băng',victory:'Hạ trùm',
  garage:'Bãi xe',market:'Chợ đêm',cotu:'Cơm tấm',shard:'Săn sao',storm:'Dự báo',
  burst:'Tuyệt chiêu',cast:'Kích hoạt',specimen:'Thu thập',chain:'Liên kích',ascend:'Chuyển dạng',catch:'Săn sao'
 };
 const reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduce?.matches||G.Q4J?.state?.reduce;
 const clear=()=>mode==='play'&&ldAccepted&&!ldRewarded&&!D.hidden&&!quiet()&&party[active]?.hp>0&&
   !Q4.spec?.practice&&!G.Q69Entry?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&
   !G.Q444StreetHub?.active&&!D.querySelector('dialog[open]')&&!(typeof U4!=='undefined'&&U4.expanded);
 const box=D.createElement('div'),film=D.createElement('canvas');
 box.id='q444Film';box.setAttribute('aria-hidden','true');
 const panel=G.Q84Film.plate(box,film);panel.frame.classList.add('rolling84');
 const pencil=film.getContext('2d',{alpha:false}),locks=new Map();
 // Fast insert from the original film, then cut on impact to the player's real skill.
 const inserts=[['pulse',6],['wire',21],['night',10],['stage',26],['route',14],['memory',29]];
 let editIndex=0,ambient=0;
 const recent=[];
 let running=null,lastCut=-Infinity,firstCut=0,job=0,lastRoom,lastParty,shown=0;
 function close(){
  if(!running)return;
  clearTimeout(running.wait);
  cancelAnimationFrame(job);running=null;
  box.remove();delete box.dataset.cut;
 }
 D.addEventListener('visibilitychange',()=>{if(D.hidden)close()});
 function valid(shot){
  return shot===running&&shot.room===Q4.spec&&shot.party===party&&clear()&&
   (shot.key!=='meteor'||G.Q64Meteor?.active)&&(!Q4.clear||!['horde','watch','pursuit','market','storm','garage'].includes(shot.key));
 }
 // Second camera. Follow the character in logical world coordinates, then crop
 // the already painted canvas at the actual backing density. Never rerun draw().
 function live(shot,t){
  const x=canvas.width/VW,y=canvas.height/VH;
  const w=film.width,h=film.height;
  const [px,py]=pr(player.x,player.y,(player.z||0)+38);
  const full=shot.key==='burst'||shot.key==='cast'||shot.key==='ascend';
  const zoom=full?1-Math.pow(1-t,3):Math.min(1,t*4);
  const span=Math.min(VW,VH*w/h,full?282+116*zoom:390-96*zoom);
  const tall=span*h/w;
  const left=clamp(px-span/2+(player.face||1)*span*.075,0,VW-span);
  const top=clamp(py-tall*.50,0,VH-tall);
  pencil.drawImage(canvas,left*x,top*y,span*x,tall*y,0,0,w,h);
  pencil.save();
  const ink=shot.tone;
  // Sliding registration marks and a single travelling scanner pass.
  const pad=Math.round(38+24*(1-zoom)),d=17;
  pencil.strokeStyle=ink;pencil.lineWidth=3;pencil.globalAlpha=.87;
  pencil.beginPath();
  for(const i of [-1,1])for(const j of [-1,1]){
   const a=i<0?pad:w-pad,b=j<0?16:h-16;
   pencil.moveTo(a-i*d,b);pencil.lineTo(a,b);pencil.lineTo(a,b-j*d);
  }
  pencil.stroke();
  const edge=w*t;
  const line=pencil.createLinearGradient(edge-60,0,edge,0);
  line.addColorStop(0,ink+'00');line.addColorStop(1,ink+'46');
  pencil.fillStyle=line;pencil.fillRect(edge-60,0,60,h);
  pencil.fillStyle=ink+'88';pencil.fillRect(edge,0,2,h);
  pencil.restore();
 }
 function draw(shot,now){
  if(shot!==running)return;
  const [length,h]=reels[shot.key],w=film.width;
  const frame=Math.max(0,Math.floor((now-shot.start)/50));
  if(!valid(shot)||frame>=length){close();return}
  if(frame!==shot.frame){
   shot.frame=frame;
   if(shot.insert&&frame<7){
    const n=shot.offset+frame;
    pencil.drawImage(shot.insert,n%6*480,Math.floor(n/6)*200,480,200,0,0,w,h);
   }else if(shot.im)pencil.drawImage(shot.im,frame%6*w,Math.floor(frame/6)*h,w,h,0,0,w,h);
   else live(shot,frame/length);
  }
  job=requestAnimationFrame(t=>draw(shot,t));
 }
 function reveal(shot,im){
  if(shot!==running||shot.start!=null)return;
  clearTimeout(shot.wait);
  const now=performance.now(),k=shot.key;
  const [length,h,,lock,tone,caption,width=576]=reels[k];
  if(!valid(shot)||now-shot.request>1250){close();return}
  if(im?.naturalWidth===6*width&&im.naturalHeight===length/6*h)shot.im=im;
  // Start the cooldown on the first visible frame, not the network request.
  locks.set(k,now+lock*1000);locks.set(shot.event,now+reels[shot.event][3]*1000);
  recent.push(k);if(recent.length>3)recent.shift();
  lastCut=now;if(!shown)firstCut=now;shown++;
  film.width=shot.im?width:576;film.height=h;
  const skill=k==='cast'&&G.Q82Combat?.samples?.[shot.sample];
  shot.tone=k==='ascend'||k==='burst'?chars[active].color:skill?.tone||tone;
  panel.title(tags[k],k==='burst'?String(shot.sample||caption).toUpperCase():k==='ascend'?chars[active].evolution.toUpperCase():
   skill?.name?'TIÊU BẢN · '+skill.name.toUpperCase():caption);
  box.dataset.cut=k;
  box.classList.toggle('guardian',!!boss||k==='victory');
  box.classList.toggle('lens82',!shot.im);
  box.style.setProperty('--ink',shot.tone);
  box.style.setProperty('--duration',(length*50)+'ms');
  box.style.setProperty('--ratio',film.width+' / '+h);
  (D.fullscreenElement||D.body).append(box);
  shot.start=now;
  if(k==='horde'&&typeof sound==='function')sound(135,.32,'triangle',.036);
  draw(shot,now);
 }
 function show(k,sample){
  if(!Object.prototype.hasOwnProperty.call(reels,k)||!pencil||!clear())return false;
  const now=performance.now(),event=k;
  // Cut to Cô Tư's counter only if Duy transforms near a rice stall.
  if(k==='transform'&&!boss&&!Q4.spec.z&&active===0&&!(locks.get('cotu')>now)&&
    buildings.some(b=>(b.shop==='com'||b.sgId==='com-tam')&&dist(player,b)<320))k='cotu';
  const rank=reels[k][2],width=reels[k][6];
  if(lastRoom!==Q4.spec||lastParty!==party){lastRoom=Q4.spec;lastParty=party;shown=0}
  // Reserve the second shot for a decisive moment in a long fight.
  if(rank<3&&++ambient%5!==0)return false;
  if(k!=='burst'&&recent.includes(k))return false;
  const gap=rank>=5?12000:20000;
  if(locks.get(event)>now||locks.get(k)>now||now-lastCut<gap||shown&&rank<3||
     shown>=2||shown>=1&&(now-firstCut<30000||rank<4))return false;
  // Upgrade a pending decode only. Never interrupt a visible shot or queue
  // an old event for later, even when multiple enemies die in a single tick.
  if(running&&running.room===Q4.spec&&running.party===party&&rank<=running.rank)return false;
  close();
  const shot=running={key:k,event,sample,request:now,frame:-1,room:Q4.spec,party,rank};
  const connection=G.navigator?.connection;
  if(k==='burst'&&!connection?.saveData&&!/2g/.test(connection?.effectiveType||'')){
   const [source,offset]=inserts[editIndex++%inserts.length];
   shot.offset=offset;
   // Only delay the overlay, never the skill. Cut straight to gameplay on slow decodes.
   shot.wait=setTimeout(()=>reveal(shot),180);
   G.Q84Film.load(source).then(im=>{
    if(shot!==running||shot.start!=null)return;
    shot.insert=im;reveal(shot);
   });
   return true;
  }
  if(width===0||connection?.saveData||/2g/.test(connection?.effectiveType||'')){
   reveal(shot);return true;
  }
  // Request only the reel that won the current beat. Slow connections and
  // unreadable assets cut to the live camera before the moment is lost.
  if(width===480){
   shot.wait=setTimeout(()=>reveal(shot),980);
   G.Q84Film.load(k).then(im=>reveal(shot,im));
   return true;
  }
  const im=new Image();
  im.decoding='async';
  im.src='assets/'+(width===432?'phim82':'phim811')+'/'+k+'.webp';
  shot.wait=setTimeout(()=>reveal(shot),800);
  im.decode().then(()=>reveal(shot,im),()=>reveal(shot));
  return true;
 }
 show.warmSkill=()=>G.Q84Film?.warm?.(inserts[editIndex%inserts.length][0]);
 G.Q444Cut=show;
})();
