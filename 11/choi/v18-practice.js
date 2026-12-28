// Đấu thử · one disposable guest inside the same game. The ordinary Q59Tap
// room owns movement, collision, enemy AI, damage, cooldowns and respawns.
(()=>{
 'use strict';
 const G=window,D=document;
 const profileOf=id=>G.Q18Duy?.info?.(id)||G.Q18Crew?.info?.(id);
 const outfit=(id,i)=>i>=6&&id==='original'?{hero:i,name:chars[i].name}:id==='original'&&G.Q444Skins?.skinIds(i)?.includes(id)?{name:'Áo gốc',hero:i}:G.Q82?.outfit(id);
 const frame=G.frameElement;
 if(frame?.matches('#practice18 > iframe')){
  D.addEventListener('DOMContentLoaded',async()=>{
   const bridge=frame.practice18;
   if(!bridge)return;
   try{
    if(!G.V10Preview||!G.Q59Tap||!G.Q16Skins)throw Error('Thiếu sân tập');
    bridge.loaded?.();
    // Áo gốc chỉ chờ nhóm nhân vật đang mượn. Kho trang phục tải riêng.
    if(bridge.hero<8){
     const cast=bridge.hero<3?G.Q15Team:bridge.hero<6?G.Q16Cast:G.Q27Art;
     if(bridge.eye27)await G.Q25Hero?.loaded27;
     else if(bridge.id==='original')await (cast?.readyFor?.(bridge.hero)??cast?.ready);
     else await Q16Skins.ready
    }
    if(!frame.isConnected)return;
    const {id,leave,hero:i}=bridge;
    G.Q18Practice=Object.freeze({id,hero:i,active:true,liveCost:!!bridge.liveCost});
    const look=bridge.eye27?{name:'Tổng Đài · O nối số',hero:0}:outfit(id,i);
    // Fresh in-memory guest. No grant or recruitment API runs for a trial.
    if(!G.Q75.unlocked(i))LD.roster75.joined.push(i);
    if(i<6&&!G.Q444Skins.spar18(id,i))throw Error('Không có bộ đồ này');
    G.QCompass991?.skip();G.Q14Story?.skipIntro();
    D.getElementById('titleScreen').classList.add('hidden');
    D.body.classList.add('practice18');
    for(const flag of ['ui57-still','ui57-contrast'])D.body.classList.toggle(flag,bridge[flag]);
    G.Q4J.state.reduce=bridge.reduced;mute=bridge.muted;
    G.Q82.state.second[i]=true;
    chosen=i;mode='select';U4.grid=false;
    Q59Tap.start();
    buildings=buildings.filter(b=>b.kind!=='ghostGuest');
    if(!Q59Tap.active||mode!=='play'||active!==i||Q444Next.skillSpec(1).locked)throw Error('Chưa vào sân');
    const exit=D.getElementById('tap59exit'),bar=D.getElementById('tap59bar');
    exit.textContent='Trở về';exit.onclick=leave;G.Q59Tap.exit=leave;
    const sign=D.createElement('strong');sign.textContent=i===7?'HEAVEN · L bay':id==='original'&&!bridge.eye27?chars[i].name:look.name;
    bar.insertBefore(sign,exit);
    // Keep the built-in damage counter. Replace the evasion drill and
    // party switches with the loan name. The practice room has one actor.
    const meter=D.getElementById('beat76');
    meter.onclick=null;meter.tabIndex=-1;meter.setAttribute('aria-disabled','true');
    meter.removeAttribute('aria-label');
    const stats=D.getElementById('tap59stats'),sub=D.getElementById('sub76');
    const sync=()=>{
     if(!Q59Tap.chain.hits&&stats.textContent!=='0 đòn'){sub.textContent=bridge.liveCost?'ĐI SĂN':'TỰ DO';stats.textContent='0 đòn'}
     meter.title='Chuỗi đòn · tổng sát thương';
    };
    sync();new MutationObserver(sync).observe(stats,{childList:true});
    const retry=()=>{
     if(mode==='pause')play();
     G.Q18Duy?.reset?.();G.Q18Crew?.reset?.();
     Q59Tap.regroup();
    };
    D.getElementById('tap59reset').onclick=retry;
    function command(key,title,click){
     const b=D.createElement('button');b.type='button';b.id=key;b.textContent=title;
     b.onclick=click;bar.insertBefore(b,exit);
     return b;
    }
    if(id!=='original'){
     const shirt=command('coat18','Áo gốc',()=>{
      if(mode!=='play')return;
      const base=G.Q16Skins.current(i)!=='original';
      if(!G.Q444Skins.spar18(base?'original':id,i))return;
      sign.textContent=base?'Áo gốc':look.name;
      shirt.textContent=base?'Áo thử':'Áo gốc';
      shirt.title=base?'Mặc lại '+look.name:'Mặc áo gốc, giữ bộ chiêu';
      retry();toast('Giữ nguyên bộ chiêu');
     });
     shirt.title='Mặc áo gốc, giữ bộ chiêu';
    }
    const choose=()=>{
     if(mode!=='play'||!G.Q18Book)return;
     clearKeys();mode='pause';
     const resume=()=>{
      if(!frame.isConnected)return;
      clearKeys();mode='play';retry();
      book.focus({preventScroll:true});
     };
     if(!G.Q18Book.open(i,undefined,undefined,resume))resume();
    };
    const book=command('bookOpen18',bridge.eye27?'Nối số · O':'Kho chiêu',bridge.eye27?()=>G.Q25Hero?.hook():choose);
    book.title=bridge.eye27?'Nối nhầm số · O':'Kho chiêu · M';
    book.setAttribute('aria-keyshortcuts',bridge.eye27?'O':'M');
    Q59Tap.swap=()=>{};
    pause=()=>{
     if(mode!=='play')return;
     clearKeys();
     ldModal('ĐẤU THỬ',sign.textContent,'<p>'+(bridge.liveCost?'Máu tự hồi. Tiêu hao và hồi chiêu như khi đi săn.':profileOf(G.Q18Book?.id(i))?.passive||'Máu và năng lượng tự hồi. Không tính vào nhiệm vụ.')+'</p>',
      [['TẬP TIẾP',play],['TẬP LẠI',retry],['TRỞ VỀ',leave]],'pause');
    };
    G.addEventListener('keydown',e=>{
     if(e.ctrlKey||e.metaKey||e.altKey||mode!=='play')return;
     const k=e.key.toLowerCase();
     if(!bridge.eye27&&k==='m'&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();choose()}
     if(k==='c'){e.preventDefault();e.stopImmediatePropagation()}
     if(k==='b'&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();retry()}
    },true);
    toastTimer=0;D.getElementById('notice').style.opacity=0;
    requestAnimationFrame(()=>{if(frame.isConnected)bridge.ready()});
   }catch(e){bridge.fail(e)}
  },{once:true});
  return;
 }
 let dlg=null;
 function open(id,back,hero=0,eye27=false,liveCost=false){
  const look=eye27?{name:'Tổng Đài Nửa Đêm',hero:0}:outfit(id,hero);
  if(dlg||!look||!G.V10Preview){back?.();return false}
  const dialog=D.createElement('dialog');
  dlg=dialog;dialog.id='practice18';dialog.setAttribute('aria-label','Đấu thử · '+look.name);
  dialog.innerHTML='<section><small>ĐẤU THỬ</small><h2></h2><div></div><p role="status">Đang vào sân…</p><button type="button">Trở về</button></section>';
  dialog.querySelector('h2').textContent=id==='original'&&!eye27?chars[look.hero].name:look.name;
  dialog.querySelector('section div').textContent=liveCost?'Giữ nguyên năng lượng và thời gian hồi chiêu như trong trận.':profileOf(id)?.passive||'Máu và năng lượng tự hồi.';
  const keys=D.createElement('small');
  keys.textContent=U4.touch?'Chạm mũi tên vòng để tập lại.':'J đánh · K né · U / I ra chiêu · Q biến hình · B tập lại';
  dialog.querySelector('section div').after(keys);
  const iframe=D.createElement('iframe'),button=dialog.querySelector('button');
  iframe.title='Đấu thử · '+look.name;
  let timer;
  const music=D.getElementById('music'),audio=G.Q4Music?._M?.ctx;
  const muted=music?.muted,running=audio?.state==='running';
  function leave(){
   if(dlg!==dialog)return;
   dlg=null;clearTimeout(timer);
   dialog.close();dialog.remove();
   if(music)music.muted=muted;
   if(running&&audio.state==='suspended')audio.resume().catch(()=>{});
   back?.();
  }
  function loaded(){
   if(dlg!==dialog||!iframe.isConnected)return;
   clearTimeout(timer);
   dialog.querySelector('p').textContent='Đang chuẩn bị nhân vật…';
   timer=setTimeout(fail,30000);
  }
  function fail(error){
   if(dlg!==dialog)return;
   clearTimeout(timer);iframe.remove();
   dialog.querySelector('p').textContent='Chưa vào được sân. Hãy thử lại.';
   if(error)console.warn('Đấu thử',error);
   button.focus();
  }
  function ready(){
   if(dlg!==dialog||!iframe.isConnected)return;
   clearTimeout(timer);dialog.dataset.ready='';
   if(music)music.muted=true;
   if(running)audio.suspend().catch(()=>{});
   iframe.focus();iframe.contentWindow.focus();
  }
  iframe.practice18={id,eye27,liveCost,hero:look.hero,leave,fail,ready,loaded,muted:mute,reduced:!!G.Q4J?.state?.reduce,
   'ui57-still':D.body.classList.contains('ui57-still'),'ui57-contrast':D.body.classList.contains('ui57-contrast')};
  button.onclick=leave;
  dialog.oncancel=e=>{e.preventDefault();leave()};
  dialog.onclose=leave;
  D.body.append(dialog);dialog.showModal();
  timer=setTimeout(fail,60000);
  // Load only on demand. Both entries run v10-preview before any save code.
  const url=new URL(location.href);url.hash='';
  iframe.src=url.href;dialog.append(iframe);
  return true;
 }
 function choose(i,from){
  if(dlg||D.getElementById('drill140')||!chars[i])return;
  const modal=D.createElement('dialog');
  modal.id='drill140';modal.setAttribute('aria-labelledby','hero140');
  modal.innerHTML=`<header>TRỤ SỞ XUÂN VỀ · SÂN TẬP</header>
   <h2 id="hero140"></h2>
   <button data-free140><svg viewBox="0 0 36 36"><path d="M30 16a12 12 0 1 0-5 12M30 6v10h-9M14 19l4-5 4 5-4 5z"/></svg><span>Tập tự do<small>Tự nạp năng lượng, rút ngắn hồi chiêu.</small></span></button>
   <button data-cost140><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="11"/><path d="M18 2v9m0 14v9M2 18h9m14 0h9M16 18h4"/></svg><span>Luyện như đi săn<small>Tiêu hao và hồi chiêu như trong trận.</small></span></button>
   <p>Mượn nhân vật và bộ chiêu trong sân. Kết quả tập không tính vào nhiệm vụ.</p>
   <button data-back140>Trở về</button>`;
  modal.querySelector('h2').textContent=chars[i].name;
  const back=()=>from?.focus({preventScroll:true});
  let run=false;
  modal.onclose=()=>{modal.remove();if(!run)back()};
  modal.onclick=e=>{
   const btn=e.target.closest('button');if(!btn)return;
   run=!btn.hasAttribute('data-back140');modal.close();
   if(run)open('original',back,i,false,btn.hasAttribute('data-cost140'));
  };
  D.body.append(modal);modal.showModal();
 }
 G.Q18Practice=Object.freeze({open,choose,get active(){return !!dlg}});
})();
