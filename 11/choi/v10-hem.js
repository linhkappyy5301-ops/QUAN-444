// Hẻm Trên Cao. The hunt, rehearsal and story share combat, never outcomes.
(()=>{
 'use strict';
 if(!window.V10Private)return;
 const G=globalThis,D=document;
 const lines=[
  ['tu','Bà Tư','Duy, bồng thằng nhỏ qua trước! Bà giữ cổng cho.'],
  ['duy','QUÁI! lêDUY','Bảy! Khoan kéo xích! Bà Tư còn đứng dưới cổng!'],
  ['boss','Bảy Móc','Tao thấy.'],
  ['dung','Anh Dũng','Nó kéo sập cổng rồi! Linh, phụ tao nâng lên!'],
  ['linh','Phương Linh','Anh Duy… em bắt mạch rồi. Bà Tư mất rồi.'],
  ['dung','Anh Dũng','Vậy là Mắt Xanh nuốt bà rồi… Tụi mình hết đưa bà về được rồi, Duy.'],
  ['duy','QUÁI! lêDUY','Tao hẹn mai ghé trả cái hộp… Bà còn nói sẽ chừa xôi cho tao mà.'],
  ['duy','QUÁI! lêDUY','Buông anh ra, Linh. Anh phải đuổi theo nó.'],
  ['linh','Phương Linh','Rồi lỡ anh cũng chết ở đây, em biết đi đâu kiếm anh?'],
  ['dung','Anh Dũng','Duy! Nghe tao nói hết đã. Để tụi tao đi với mày!'],
  ['duy','QUÁI! lêDUY','Tao biết chết ở đây là sao. Kệ tao!'],
  ['quai','QUÁI! lêDUY','Bà giữ cổng cho cả xóm về nhà. Mày thấy bà. Mày vẫn kéo.']
 ];
 const content=`
  <div class="art111"><canvas aria-label="Sợi xích và cánh cổng bên lan can Hẻm Trên Cao"></canvas></div>
  <div class="story111 band111">
   <button data-do="close">‹ Về bảng</button>
   <div><small>HẺM TRÊN CAO</small><b>Kẻ Gác Cổng</b></div>
   <button data-do="skip">Bỏ qua thoại ›</button>
  </div>
  <section class="talk111" aria-live="polite">
   <div class="face111"></div>
   <div class="text111"><div><b></b><small></small></div><p></p></div>
   <button data-do="next" class="red111">Tiếp ›</button>
  </section>
  <section class="panel111" role="group">
    <small></small><b></b><p></p><div></div>
  </section>`;
 let root,canvas,ctx,arena,s,H,step,page,prev,frame,quiet,prior,wait,room,loadTimer;
 let story=false,oldMuted,fromBoard=false;
 let previewExit=null,previewWon=false,exitHandler=null;
 const q=sel=>root.querySelector(sel),isOpen=()=>root?.open;
 const eligible=()=>G.Q14Story?.rescued===true&&!G.Q14Story.won&&!G.Q14Story.previewing;
 const exitText=()=>previewExit?'Trở lại':fromBoard?'Về bảng':'Về đảo';
 const button=a=>[...root.querySelectorAll('[data-do="'+a+'"]')].find(b=>b.getClientRects().length);
 // 11.4: người trong cảnh đứng ngay dưới cổng. Bảy Móc giữ đầu xích bên trái, Bà Tư giữa hai trụ,
 // ba đứa bên phải. Toạ độ theo khung 960 của sân cầu, chân chạm vạch H*.72.
 const SPOT={
  boss:i=>i<4?[118,1]:null,tu:i=>i<3?[480,1]:null,
  linh:i=>i===4||i===5?[628,-1]:i>=7&&i<9?[668,-1]:[742,-1],
  duy:i=>i<4?[654,-1]:i<6?[700,-1]:i===6?[640,-1]:i<11?[600,-1]:[560,-1],
  dung:i=>i===3?[590,-1]:i>=9?[752,-1]:[844,-1]};
 let folk=null,heads={};
 function people(dt){
  // Hết câu cuối thì cảnh còn đứng chờ cổng mở: giữ nguyên câu cuối.
  const beat=Math.min(step,lines.length-1);
  const port=innerWidth/innerHeight<.93,y=H*.72,size=Math.min(384,H*.49)*(port?.62:.47),t=quiet?1.4:s.clock,now=lines[beat][0]==='quai'?'duy':lines[beat][0];
  folk||=Object.fromEntries(Object.keys(SPOT).map(k=>{const a=SPOT[k](0);return [k,{x:a[0],a:1,hop:9,f:a[1]}]}));
  G.Q16Moc?.ready||G.Q16Moc?.load();
  for(const k of ['boss','tu','dung','linh','duy']){
   const p=folk[k],to=SPOT[k](beat),mid=port&&to?480+(to[0]-480)*.86:to?.[0];
   if(p.said!==beat&&k===now)p.hop=0;p.said=beat;p.hop+=dt;
   // Cổng sập xong mới mất bóng Bà Tư, để tiếng sập đi trước.
   const live=!!to||k==='tu'&&beat===3&&s.clock-s.fallAt<.3;
   p.a=quiet?+live:Math.max(0,Math.min(1,p.a+(live?4:k==='tu'?-9:-2)*dt));
   if(!p.a)continue;
   const d=to?mid-p.x:0,go=quiet?d:Math.sign(d)*Math.min(Math.abs(d),dt*150),moving=Math.abs(d)>2&&!quiet;
   p.x+=go;p.f=moving?Math.sign(d):to?.[1]??p.f;
   const evo=k==='duy'&&lines[beat][0]==='quai',h=size*({boss:1.55,tu:.86,dung:.95,linh:.965}[k]||(evo?1.1:1)),hop=!quiet&&p.hop<.34?Math.sin(p.hop/.34*Math.PI)*size*.045:0;
   heads[k]=[p.x,y-h-hop];
   ctx.save();ctx.globalAlpha=p.a;ctx.fillStyle='#07050399';ctx.beginPath();ctx.ellipse(p.x,y+2,size*(k==='boss'?.5:.27),size*.05,0,0,7);ctx.fill();ctx.translate(p.x,y+3-hop);
   if(k==='boss')G.Q16Moc?.draw(ctx,{height:h,face:p.f,move:beat===2||beat===3?'attack':'idle',time:t,progress:beat===3?.5:beat===2?.16:0,still:quiet});
   else if(k==='tu')G.V10Residents?.draw(ctx,0,0,h,17,t,false,-p.f);
   else G.Q15Team?.draw(ctx,{i:{duy:0,dung:1,linh:2}[k],evo,height:h,poseOnly:true,time:t+(k==='linh'),face:p.f,move:moving?'run':'idle',cycle:t*1.75,progress:0,step:1,run:1,skin:'original'});
   ctx.restore();
  }
  const at=heads[now],box=q('.text111'),r=canvas.getBoundingClientRect();
  if(at&&box){
   const x=r.left+at[0]/960*r.width,by=r.top+at[1]/H*r.height,w=box.offsetWidth,bh=box.offsetHeight;
   const left=Math.max(10,Math.min(innerWidth-w-10,x-w/2)),top=Math.max(innerHeight*.13,by-bh-18);
   box.style.transform='translate('+left.toFixed(1)+'px,'+top.toFixed(1)+'px)';box.style.setProperty('--duoi',Math.max(26,Math.min(w-26,x-left)).toFixed(1)+'px');
  }
 }
 const signal=(name)=>G.Q59Sound?.play(name,0);
 const music=name=>G.Q4Music?.force(name);
 function duck(on){
   const m=G.Q4Music?._M,a=D.getElementById('music');
   if(on){
     if(a){oldMuted=a.muted;a.muted=true}
     if(m?.master&&m.ctx)m.master.gain.setTargetAtTime(.0001,m.ctx.currentTime,.03);
   }else{
     if(a&&oldMuted!==undefined)a.muted=oldMuted;
     oldMuted=undefined;
     if(m){m.lastLevel=null;G.Q4Music.refresh(true)}
   }
 }
 function view(v){
   page=v;root.dataset.view=v;prev=0;if(v==='intro')root.dataset.painted='no';
 }
 function resize(){
   if(!isOpen())return;
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const k=Math.min(2,devicePixelRatio,1900/w);
   canvas.width=Math.round(w*k);canvas.height=Math.round(h*k);
   H=Math.max(411,Math.min(982,h/w*960));
   ctx.setTransform(canvas.width/960,0,0,canvas.height/H,0,0);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='low';
 }
 function focus(a){button(a)?.focus({preventScroll:true})}
 function line(){
   const [face,title,text]=lines[step],pic=q('.face111');root.dataset.noi=face;
   pic.toggleAttribute('data-villain',face==='boss');
   pic.toggleAttribute('data-tu',face==='tu');
   if(face==='boss'||face==='tu')delete pic.dataset.face444;
   else pic.dataset.face444=face;
   s.scene=step;s.lineAt=s.clock;
   if(step===3){s.fallAt=s.clock;s.crash=!quiet;if(quiet)signal('hit')}
   root.dataset.painted='no';
   q('.text111 b').textContent=title;
   q('.text111 small').textContent=String(step+1).padStart(2,'0')+' / '+lines.length;
   q('.text111 p').textContent=text;
   button('next').textContent=step===lines.length-1?'Đánh ›':'Tiếp ›';
   focus('next')
 }
 function panel(v,id,title,desc,actions){
   view(v);const box=q('.panel111');
   box.querySelector('small').textContent=id;
   box.querySelector('b').textContent=title;
   box.querySelector('p').textContent=desc;
   const row=box.querySelector('div');
   row.replaceChildren(...actions.map(([a,title],i)=>{
    const el=D.createElement('button');el.dataset.do=a;el.type='button';
    el.textContent=a==='close'?exitText():title;if(!i)el.className='red111';return el
   }));
   row.firstChild?.focus({preventScroll:true})
 }
 function briefing(){
   s=arena.newRound();step=0;folk=null;heads={};
   view('intro');music('story');line()
 }
 // Run the same game in an isolated, disposable guest. This script loads
 // before the game reads its roster, clothes and skill bindings.
 const host=G.frameElement;
 if(host?.matches('#hem111 > iframe')&&G.V10Preview&&host.gate22){
   const port=host.gate22;
   for(const [key,value] of port.setup)localStorage.setItem('q98/'+key,value);
   D.addEventListener('DOMContentLoaded',async()=>{
     try{
       await Promise.all([G.Q16Moc.load(),G.Q16Skins.ready,G.Q18Tailor?.ready]);
       if(!host.isConnected)return;
       if(!G.Q16Moc.ready)throw Error('Thiếu hình Bảy Móc');
       G.Q444Bridge.battle(port);
     }catch(error){port.fail(error)}
   },{once:true});
   return;
 }
 function unload(){
   clearTimeout(loadTimer);
   if(!room)return;
   const wasPlaying=page==='fight';
   room.remove();room=null;
   if(wasPlaying)duck(false)
 }
 function start(){
   if(story&&!previewExit&&G.Q11&&!G.Q11.lowDone()){return G.Q11.low(start,false,()=>close("exit"))}
   unload();
   panel('joining','Kẻ Gác Cổng','Bảy Móc','Đang vào trận…',[['close','Về bảng']]);
   const child=room=D.createElement('iframe');
   child.title='Bảy Móc · Hẻm trên cao';
   const store=G.Q98Save.local;
   const setup=store.keys().filter(k=>k.startsWith('q444-skin-')||['q444-bo-chieu-v1','q444-chieu-v1','qt444-hiem991','qt444-ui','q444-music-level'].includes(k))
     .map(k=>[k,store.getItem(k)]);
   setup.push(['qt444-living-v1',JSON.stringify(LD)]);
   const fail=error=>{
     if(room!==child)return;
     unload();music(prior);
     panel('failed','Kẻ Gác Cổng','Chưa vào được trận','Kiểm tra thư mục choi rồi thử lại.',
       [['start','Thử lại'],['close','Về bảng']]);
     if(error)console.warn('Bảy Móc',error)
   };
   child.gate22={setup,fail,muted:mute,reduced:!!G.Q4J?.state?.reduce,
     still:D.body.classList.contains('ui57-still'),contrast:D.body.classList.contains('ui57-contrast'),
     exit:exitText(),story25:story&&!previewExit,
     ready(){
       if(room!==child)return;
       clearTimeout(loadTimer);duck(true);view('fight');
       child.focus({preventScroll:true});child.contentWindow.focus()
     },
     leave(){if(room===child)close()},
     retry(){if(room===child)start()},
     result(ok,hp,max){if(room===child&&page==='fight'){unload();end(ok,hp,max)}}
   };
   child.src=location.href.split('#')[0];
   loadTimer=setTimeout(fail,30000);
   root.append(child)
 }
 function end(ok,hp,max){
   // A result owns exactly one frame. Dismiss first so the next avatar
   // scene can open immediately and never sit behind the battle modal.
   if(story&&!previewExit){
     if(ok&&G.Q11&&!G.Q11.chaseDone()){G.Q11.chase(()=>close('win'),false,()=>close('loss'));return;}
     close(ok?'win':'loss');
     return;
   }
   if(!ok){
     music(prior);
     panel('loss','Bảy Móc   /   Hẻm trên cao','Thất bại','Né khỏi vùng báo đòn rồi phản công. Khi hắn còn nửa máu, coi chừng cú móc thứ hai.',
       [['start','Thử lại'],['close','Về bảng']]);
     return;
   }
   if(!story){
     music(prior);
     panel('won','Đấu tập   /   Hẻm trên cao','Đã hạ Bảy Móc','Máu còn lại · '+Math.ceil(hp)+' / '+max,
       [['close','Về bảng'],['start','Đánh lại']]);
     return;
   }
   // The original clip is still accessible by request in Thử cảnh alone.
   previewWon=true;
   music(prior);
   panel('won','Đấu tập   /   Hẻm Trên Cao','Đã hạ Bảy Móc','Đây là trận thử. Tiến độ cốt truyện vẫn giữ nguyên.',
     [['close','Trở lại'],['movie','Xem phim gốc'],['start','Đánh lại']])
 }
 function movie(){
   if(!previewExit||!previewWon||!isOpen()||page==='film')return;
   view('film');duck(true);
   const complete=reason=>{
     duck(false);
     if(!isOpen())return;
     music(prior);
     const error=reason==='error';
     panel('won',error?'Kẻ Gác Cổng':'Khứa Dũng   /   Sau làn khói',error?'Chưa mở được phim':'Cái hộp xôi',
       error?'Đã hạ Bảy Móc. Chọn Xem lại để phát phim lần nữa.':
       '“Linh, giữ giùm tao cái hộp. Duy rửa sạch rồi nè… Nó còn quấn lại cọng thun hai vòng, y như bà Tư.”',
       [['close','Về bảng'],['movie','Xem lại'],['start','Đánh lại']])
   };
   if(!G.Q444Fall){complete('error');return}
   G.Q444Fall.play(root,complete,typeof mute!=='undefined'&&!!mute)
 }
 function close(reason='exit'){
   if(!isOpen())return;
   const report=story&&!previewExit&&reason!=='exit',back=previewExit,notify=exitHandler,wonPreview=previewWon;
   const island=report&&fromBoard;
   unload();cancelAnimationFrame(frame);if(page==='film'){G.Q444Fall?.stop();duck(false)}
   view('closed');root.close();root.remove();root=null;music(prior);
   if(typeof clearKeys==='function')clearKeys();
   previewExit=null;previewWon=false;exitHandler=null;story=false;fromBoard=false;
   if(back){back(wonPreview);return}
   if(island&&mode==='board'){menu();G.Q72Life?.open(true)}
   if(report){
     if(reason==='win')G.Q14KichBan?.goi('haBayMoc',{source:'gate22'});
     else G.Q25Campaign?.gateLoss();
   }else D.getElementById('story111')?.focus({preventScroll:true});
   notify?.(reason)
 }
 function action(a){
   if(!isOpen())return;
   if(a==='close')close();
   else if(a==='intro')briefing();
   else if(a==='start'||a==='skip')start();
   else if(a==='movie')movie();
   else if(a==='next'&&page==='intro'){if(++step<lines.length){signal('leaf');line()}else start()}
 }
 function tick(t){
   if(!isOpen())return;
   const dt=prev?Math.min(.067,(t-prev)/1000):0;prev=t;
   if(page==='load'){
     if(arena.ready()){
       if(!story)start();
       else briefing();
     }else if(t>wait)panel('failed','Hẻm trên cao','Thiếu hình','Kiểm tra thư mục choi và giải nén đầy đủ gói chơi thử.',[['close','Về bảng']])
   }
   if(page!=='film'&&!room&&arena.ready()){
     if(page==='intro'&&!quiet)s.clock+=dt;
     if(page==='intro'&&s.crash&&(step>3||s.clock-s.fallAt>=.36)){
       signal('hit');s.crash=false;
     }
     if((page==='intro'&&!quiet)||root.dataset.painted!=='yes'){
       arena.paint(ctx,s,H,quiet);if(page==='intro')people(dt);root.dataset.painted='yes'
     }
   }
   frame=requestAnimationFrame(tick)
 }
 function press(e){
   if(!isOpen())return;
   if(page==='film'){if(e.type==='keydown')G.Q444Fall.key(e);else e.stopImmediatePropagation();return}
   if(e.metaKey||e.altKey||e.ctrlKey)return;
   e.stopImmediatePropagation();
   if(e.key==='Tab')return;
   e.preventDefault();const k=e.key.toLowerCase();
   if(e.type==='keyup'||e.repeat)return;
   if(page==='fight'){room?.contentWindow?.focus();return}
   if(page==='load'||page==='joining'){if(k==='escape')close();return} // bấm Enter liền tay lúc đang tải không được văng ra đảo
  if(k==='escape')close();
   else if(k==='enter'||k===' '||k==='arrowright'){
     const a=D.activeElement?.dataset.do;
     if(a&&D.activeElement.getClientRects().length)action(a);
     else if(page==='intro')action('next')
   }
 }
 function open(onExit){
   if(isOpen()||room||typeof mode==='undefined'||!G.Q444Bridge||!['menu','board'].includes(mode))return false;
   fromBoard=mode==='board';exitHandler=typeof onExit==='function'?onExit:null;
   story=!!previewExit||eligible();
   arena=G.Q444Bridge;arena.load();
   prior=G.Q4Music?._M?.force||null;
   quiet=!!G.V10Camera?.still();if(typeof clearKeys==='function')clearKeys();
   s=arena.newRound();
   root=D.createElement('dialog');root.id='hem111';root.setAttribute('aria-label',story?'Bảy Móc · Kẻ Gác Cổng':'Đấu tập · Bảy Móc');
   root.innerHTML=content;
   q('.band111 [data-do=close]').textContent='‹ '+exitText();
   root.addEventListener('cancel',e=>e.preventDefault());
   root.addEventListener('click',e=>{
    const btn=e.target.closest('button[data-do]');
    if(btn)action(btn.dataset.do);
    else if(page==='intro'&&e.target.closest('.talk111'))action('next')
   });
   root.oncontextmenu=e=>e.preventDefault();
   root.tabIndex=-1;(D.fullscreenElement||D.body).append(root);
   canvas=q('canvas');ctx=canvas.getContext('2d');
   panel('load',story?'Kẻ Gác Cổng':'Đấu tập','Hẻm trên cao','Đang vào đấu trường…',[['close','Về bảng']]);
   root.showModal();resize();wait=performance.now()+12000;frame=requestAnimationFrame(tick);
   return true
 }
 for(const type of ['keydown','keyup'])G.addEventListener(type,press,true);
 G.addEventListener('resize',()=>{if(isOpen()){resize();root.dataset.painted='no'}});
 G.Q14Gate=Object.freeze({
   campaign(onExit){return eligible()&&open(onExit)},
   get active(){return !!isOpen()},
   preview(onClose){
     if(isOpen()||room||typeof mode==='undefined'||mode!=='menu'||!G.Q444Bridge)return false;
     previewExit=typeof onClose==='function'?onClose:()=>{};
     previewWon=false;
     return open();
   }
 });
 G.Q444Wanted={open:()=>typeof mode!=='undefined'&&mode==='board'&&open(),
   get active(){return !!isOpen()},get cleared(){return G.Q14Story?.won===true}};
})();
