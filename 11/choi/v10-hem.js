// Hẻm Trên Cao. The hunt, rehearsal and story share combat, never outcomes.
(()=>{
 'use strict';
 if(!window.V10Private)return;
 const G=globalThis,D=document;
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
 let root,canvas,ctx,arena,s,H,page,prev,frame,quiet,prior,wait,room,loadTimer;
 let story=false,oldMuted,fromBoard=false;
 let previewExit=null,previewWon=false,exitHandler=null;
 const q=sel=>root.querySelector(sel),isOpen=()=>root?.open;
 const eligible=()=>G.Q14Story?.rescued===true&&!G.Q14Story.won&&!G.Q14Story.previewing;
 const exitText=()=>previewExit?'Trở lại':fromBoard?'Về bảng':'Về đảo';
 const button=a=>[...root.querySelectorAll('[data-do="'+a+'"]')].find(b=>b.getClientRects().length);
 let film=null,rach=false; // 11.6: cảnh quay nằm ở v34-canh-cong.js
 const signal=(name,o)=>G.Q59Sound?.play(name,0,o);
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
   H=Math.max(411,Math.min(1200,h/w*960));
   ctx.setTransform(canvas.width/960,0,0,canvas.height/H,0,0);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='low';
 }
 function focus(a){button(a)?.focus({preventScroll:true})}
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
   shoot('cong',start)
 }
 function shoot(id,then){
   s=arena.newRound();view('intro');
   // Cảnh làm thử (nhánh dien-anh): Bà Tư chống cổng bản mới, tiếng riêng, nhạc game nghỉ.
   if(id==='cong'&&G.Q35Cong){
     duck(true);const m=G.Q4Music?._M,ac=m?.ctx||new (G.AudioContext||G.webkitAudioContext)();ac.resume?.().catch(()=>{});
     film=G.Q35Cong.play({root,ctx,arena,s,size:()=>H,quiet,tieng:G.Q35Tieng.mo(ac),done(){film=null;duck(false);if(isOpen())then()}});return
   }
   music('story');
   film=G.Q34Canh.play({id,root,ctx,arena,s,size:()=>H,quiet,sound:signal,duck,music,done(){film=null;if(isOpen())then()}})
 }
 // Hạ xong Bảy Móc ở đây rồi thì đuổi theo hắn qua các dị bản. Chặng nào xong được ghi lại,
 // nên lỡ thoát ra thì lần sau vào thẳng chặng còn dở.
 function pursue(){
   panel('joining','Kẻ Gác Cổng','Vết rách','Đuổi theo Bảy Móc…',[['close','Về đảo']]);
   G.Q11.run(()=>close('win'),()=>close('exit'))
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
     if(ok&&G.Q11){G.Q11.hem();return shoot('rach',pursue)}
     close(ok?'win':'loss');
     return;
   }
   if(!ok){
     music(prior);
     panel('loss','Bảy Móc   /   Hẻm trên cao','Thất bại','Né khỏi vùng báo đòn rồi phản công. Khi hắn còn nửa máu, coi chừng cú móc thứ hai.',
       [['start','Thử lại'],['close','Về bảng']]);
     return;
   }
   if(rach){previewWon=true;return shoot('rach',()=>close())}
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
     panel('won',error?'Kẻ Gác Cổng':'Khứa Dũng   /   Sau làn khói',error?'Chưa mở được phim':'Cái bọc khăn',
       error?'Đã hạ Bảy Móc. Chọn Xem lại để phát phim lần nữa.':
       '“Linh. Tay Duy còn nắm cái bọc khăn của bà kìa. Nãy giờ nó đâu có buông.”',
       [['close','Về bảng'],['movie','Xem lại'],['start','Đánh lại']])
   };
   if(!G.Q444Fall){complete('error');return}
   G.Q444Fall.play(root,complete,typeof mute!=='undefined'&&!!mute)
 }
 function close(reason='exit'){
   if(!isOpen())return;
   const report=story&&!previewExit&&reason!=='exit',back=previewExit,notify=exitHandler,wonPreview=previewWon;
   const island=report&&fromBoard;
   {const f=film;film=null;rach=false;if(f){f.stop?.();s.cut=null;duck(false)}}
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
   else if(a==='skip')film?.end();
   else if(a==='start')start();
   else if(a==='movie')movie();
   else if(a==='next'&&page==='intro')film?.next()
 }
 function tick(t){
   if(!isOpen())return;
   const dt=prev?Math.min(.067,(t-prev)/1000):0;prev=t;
   if(page==='load'){
     if(arena.ready()){
       if(!story)start();
       else if(!previewExit&&G.Q11?.hemDone())pursue();
       else briefing();
     }else if(t>wait)panel('failed','Hẻm trên cao','Thiếu hình','Kiểm tra thư mục choi và giải nén đầy đủ gói chơi thử.',[['close','Về bảng']])
   }
   if(page!=='film'&&!room&&arena.ready()){
     if(page==='intro'){const f=film;try{f?.frame(dt);if(f&&film===f)G.Q38Sang?.phim(ctx.canvas,.27)}catch(e){console.warn('Cảnh quay',e);f.end()}} // hỏng hình thì qua cảnh, không được kẹt
     else if(root.dataset.painted!=='yes'){G.Q38Sang?.roi(ctx.canvas);arena.paint(ctx,s,H,quiet);root.dataset.painted='yes'}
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
   if(film?.canGiu&&[' ','enter','j'].includes(k)){film.giu(e.type==='keydown');return}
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
    if(film?.canGiu&&btn?.dataset.do==='next')return;
    if(btn)action(btn.dataset.do);
    else if(page==='intro'&&e.target.closest('.talk111'))action('next')
   });
   // Nhịp GIỮ: chạm giữ ở đâu cũng được, thả ra là buông.
   root.addEventListener('pointerdown',e=>{if(film?.canGiu&&!e.target.closest('[data-do=close],[data-do=skip]'))film.giu(true)});
   for(const t of ['pointerup','pointercancel','pointerleave'])root.addEventListener(t,()=>film?.giu?.(false));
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
   preview(onClose,full=false){
     if(isOpen()||room||typeof mode==='undefined'||mode!=='menu'||!G.Q444Bridge)return false;
     previewExit=typeof onClose==='function'?onClose:()=>{};
     previewWon=false;rach=full;
     if(open())return true;
     rach=false;previewExit=null;return false;
   }
 });
 G.Q444Wanted={open:()=>typeof mode!=='undefined'&&mode==='board'&&open(),
   get active(){return !!isOpen()},get cleared(){return G.Q14Story?.won===true}};
})();
