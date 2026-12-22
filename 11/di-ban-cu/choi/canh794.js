// Three cuts per case. Use the same actors, camera backgrounds and idle rig as the island.
(()=>{
 'use strict';
 const G=globalThis;
 const cases=[
  ['ban71/z2b','Cô Tư','Duy, giấy khai tử này ghi cô chết tháng trước. Sáng nay ông ký giấy còn ghé ăn cơm. Ăn xong, ổng ký nợ.',
   'QUÁI! lêDUY','Ban giải tỏa ghi cả hẻm chết hết, trừ con. Chủ nhật họ ủi nhà, chỉ đền bù cho con. Cô giữ sổ nợ nghen!',
   'Duy, tìm người làm chứng. Gom đủ 4 manh mối, tối Chủ nhật tôi cho cả hẻm lên đài để chặn xe ủi.'],
  ['ghost/thuthiem','Dacol','Đò chở đi mười bốn người. Lúc về còn mười bốn đôi dép. Mày nghe tiếng gì dưới ghế không?',
   'QUÁI! lêDUY','Tiếng gõ. Tao tắt nhạc rồi mà dưới đó vẫn gõ theo. Dacol, có người bị nhốt dưới sàn đò!',
   'Tìm đủ 4 manh mối trước giờ phát Chủ nhật. Tôi nối đài vô loa đò, hai ông tìm cách cứu cả mười bốn người.'],
  ['ban71/z0a','Phương Linh','Anh được giải Giọng ca nhân dân rồi đó. Anh hát thêm lần nữa coi chung cư còn ai nói được không.',
   'QUÁI! lêDUY','Anh vừa hát chữ “nhà”, căn 401 mất tiếng. Giờ giọng cô ở căn đó nằm trong bài của anh.',
   'Gom đủ 4 manh mối trước giờ phát Chủ nhật. Mình phải tìm cách trả giọng cho cả chung cư.']
 ];
 const paths=['human-idle.png','motion/dung-idle.webp','motion/linh-idle.webp','ghost/npc0.webp','ghost/idle.webp'];
 function play(dlg,week,done,auto=false){
  if(!dlg?.open||!G.Q72Days?.chapters?.length){done();return}
  const idx=(week-1)%cases.length,script=cases[idx],partner=[3,4,2][idx];
  const root=document.createElement('section');
  root.className='scene794';root.dataset.screen='cinema';
  root.innerHTML='<div class="set794" aria-hidden="true"></div>'+
   '<header><div><small></small><h2 id="lifeTitle72"></h2></div><button class="skip794" type="button">Bỏ qua</button></header>'+
   '<div class="stage794"><canvas aria-hidden="true"></canvas></div>'+
   '<footer><div class="line794" aria-live="polite" aria-atomic="true"><b></b><p></p></div>'+
   '<button class="next794" type="button"></button></footer>';
  const q=s=>root.querySelector(s),cv=q('canvas'),ctx=cv.getContext('2d'),next=q('.next794');
  const still=!!(G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const sprites=new Map(),start=performance.now();
  let index=0,frame=0,last=-100,closed=false;
  root.classList.toggle('still794',still);
  q('h2').textContent=G.Q72Days.chapters[idx].title;
  dlg.classList.add('atlas72');dlg.replaceChildren(root);
  // Let the first visit run into the tour hands-free. Replays stay manual.
  let timer=0,paused=false,pause;
  function advance(){
   if(closed||!root.isConnected||!dlg.open)return;
   if(index===2){stop();return}
   index++;render();
  }
  function arm(){
   clearTimeout(timer);
   if(!pause||closed)return;
   pause.textContent=paused?'Tự chạy':'Tạm dừng';
   if(paused||document.hidden)return;
   const words=q('.line794 p').textContent.split(/\s+/).length;
   timer=setTimeout(advance,Math.max(5700,1000+words*255));
  }
  function clean(){
   clearTimeout(timer);
   document.removeEventListener('visibilitychange',arm);
   dlg.removeEventListener('close',clean);
  }
  if(auto){
   pause=document.createElement('button');pause.type='button';pause.className='auto795';
   q('.stage794').append(pause);
   document.addEventListener('visibilitychange',arm);
   dlg.addEventListener('close',clean);
  }
  function stop(){
   if(closed)return;
   closed=true;clean();cancelAnimationFrame(frame);resize?.disconnect();root.onclick=null;done();
  }
  // The first cut establishes the pair. Reverse the focus on Duy, then pull back to the team.
  function draw(now){
   if(closed||!dlg.open||!root.isConnected)return;
   if(now-last<1000/24-.5){frame=requestAnimationFrame(draw);return}
   last=now;
   const W=cv.clientWidth,H=cv.clientHeight;
   if(!W||!H){frame=requestAnimationFrame(draw);return}
   const d=Math.min(G.devicePixelRatio||1,2,1050/W,720/H);
   const w=Math.round(W*d),h=Math.round(H*d);
   if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
   ctx.clearRect(0,0,w,h);
   const time=still?0:(now-start)/1000;
   const actors=index===2?[1,0,2]:[partner,0];
   const gap=Math.min(w*.216,h*.40);
   let loaded=true;
   for(const [slot,i] of actors.entries()){
    const lead=slot===(index===0?0:1);
    const face=slot===actors.length-1?-1:1;
    const x=w/2+gap*(slot*2-actors.length+1)*(index===2?.73:1);
    const y=h*(lead?.955:.9);
    const size=Math.min(h*.9,w*(index===2?.455:.675))*(lead?1:.82);
    ctx.save();ctx.translate(x,y);
    ctx.beginPath();ctx.ellipse(0,0,size*.33,size*.047,0,0,2*Math.PI);ctx.fillStyle='#070c11ac';ctx.fill();
    if(i>=3||!G.Q73Rig?.draw(ctx,{i,face,time:time+i*.42,height:size,move:'idle'})){
     if(!sprites.has(i)){
      const image=new Image();image.src='assets/'+paths[i];sprites.set(i,image);
     }
     const im=sprites.get(i);
     if(im.naturalWidth){
      const width=im.naturalWidth/im.naturalHeight*size;
      ctx.scale(face,1);ctx.drawImage(im,-width/2,-size,width,size);
     }else if(!im.complete)loaded=false;
    }
    ctx.restore();
   }
   if(!still||!loaded)frame=requestAnimationFrame(draw);
  }
  const resize=still&&typeof ResizeObserver==='function'?new ResizeObserver(()=>{
   if(closed||!dlg.open||!root.isConnected){resize.disconnect();return}
   cancelAnimationFrame(frame);last=-100;draw(performance.now());
  }):null;
  function render(){
   const radio=index===2;
   root.dataset.cut=index;
   q('.set794').style.backgroundImage='url(assets/'+(radio?'xuan-ve':script[0])+'.webp)';
   q('small').textContent='Tuần '+week+'   ·   '+(index+1)+' / 3';
   q('.line794 b').textContent=radio?'Tín Radio  ·  04:44':script[1+index*2];
   q('.line794 p').textContent=script[radio?5:2+index*2];
   next.textContent=radio?'Vào đảo':'Tiếp';
   next.focus({preventScroll:true});arm();
   cancelAnimationFrame(frame);last=-100;draw(performance.now());
  }
  root.onclick=e=>{
   if(e.target.closest('.skip794')){stop();return}
   if(e.target===pause){paused=!paused;arm();return}
   advance();
  };
  if(resize)resize.observe(cv);
  render();
 }
 G.Q794Scene=Object.freeze({play});
})();
