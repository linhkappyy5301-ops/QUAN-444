// Dùng chung bốn thao tác cho bảng nhận kèo và chặng nghỉ giữa hai ải.
(()=>{
 'use strict';
 const G=globalThis,sg=G.Q4SG;
 if(!sg||!G.Q72Days?.errands)return;
 const sound=(part,i=0,data)=>G.Q59Sound?.play(part,i,data);
 const shuffle=items=>{
  const a=items.slice();
  for(let n=a.length-1;n>0;n--){
   const j=Math.floor(Math.random()*(n+1));
   [a[n],a[j]]=[a[j],a[n]];
  }
  return a;
 };
 const img=src=>'<img alt="" draggable="false" src="'+src+'">';
 const action=(code,body,attrs='')=>'<button type="button" data-work="'+code+'" '+attrs+'>'+body+'</button>';
 const focus=b=>b?.focus({preventScroll:true});
 const still=()=>G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 // One set of counts drives both the board copy and the real interactions.
 function rules(level=0){
  const k=Number.isInteger(level)?Math.max(0,Math.min(6,level)):0;
  return {
   level:k,rank:'FEDCBAS'[k],locks:[2,2,1,1,0,0,0][k],shots:[3,3,4,4,5,5,6][k],
   stops:[2,2,3,3,3,4,4][k],blocks:[2,3,4,5,5,6,6][k],
   flyers:[3,4,5,6,7,8,9][k],people:[3,4,5,5,6,6,6][k],
   // Seconds on the clock, and how often the crowd swaps places.
   clock:{photo:[34,32,32,28,28,25,24][k],rice:[40,36,40,34,30,32,27][k],leaf:[30,30,31,31,31,30,29][k]},
   shuffle:[0,0,0,5,4,3.2,2.5][k]
  };
 }
 const tasks={photo:p=>G.QViec143.photo(p),mine,rice:p=>G.QViec143.rice(p),leaf};
 function mount(dlg,{list,icon,esc,done,first,shaft,field:inRun,back:goBack,fromDesk=false,setRank=null}){
  const back=icon('back');
  function start(i,tries=0){
   const t=list[i],spec=rules(t.level),arcade=t.id==='photo'||t.id==='rice';
   const limit=t.id==='rice'?(t.receipt?2:spec.stops):t.id==='leaf'?spec.flyers:spec.shots;
   const advice={
    photo:'Khung sáng thì chụp.',
    mine:'Tìm 1 tiêu bản. Hụt hết nhát là về tay không.',
    rice:'Vuốt đường tới nhà sáng đèn.',
    leaf:'Chạm đúng khách hoặc kéo tờ rơi đến chỗ họ.'
   };
   const quiet=still()||document.body.classList.contains('ui57-still');
   const sau=fromDesk&&!arcade&&G.Q444Sau?.task(t.id,spec,quiet);
   const host=sau?'<div class="host79 sauHost112"'+(quiet?' data-quiet':'')+'>'+img('v10-private/sau-loi-goi.png')+'<div><b>Mối của '+esc(t.who.name):
     '<div class="host79">'+img(t.who.face)+'<div><b>'+esc(t.who.name);
   const note=sau?'<p class="sauTask112"><b>Chú Sáu</b> · <span>'+esc(sau)+'</span></p>':'<p>'+esc(advice[t.id]||t.ask)+'</p>';
   const backLabel=inRun?'Ngã rẽ':fromDesk?'Đổi kèo':'Việc lẻ';
   const home=arcade&&!inRun?'<button type="button" data-life="home" class="home143">Về đảo</button>':'';
   sound('leaf');
   dlg.innerHTML='<div class="viec79" data-screen="'+t.id+'" style="--scene:url(assets/'+t.bg+'.webp?v=1402)">'+
    '<div class="ve79">'+action('back',back+'<span>'+backLabel+'</span>','aria-label="'+backLabel+'"')+
    '<h2 id="lifeTitle72"><span class="rank86 hang'+spec.rank+'" aria-label="Hạng '+spec.rank+'">'+spec.rank+'</span>'+(arcade?t.label:t.title)+'</h2><strong aria-live="polite"></strong>'+home+'</div>'+
    '<div class="field79"></div><section class="talk79">'+
    host+'</b><small>'+t.place+'</small></div></div>'+
    note+'<div class="status79" role="status" aria-atomic="true"></div>'+
    '<div class="controls79"></div>'+(t.id==='mine'?'':'<div class="dong30" role="timer" aria-label="Thời gian còn lại"><i></i><b></b></div>')+
    (setRank&&!tries&&t.top30?'<div class="hang30">'+action('rank-down','‹ Hạ hạng',t.level?'':'disabled')+'<span>Hạng '+spec.rank+' / '+'FEDCBAS'[t.top30]+'</span>'+action('rank-up','Lên hạng ›',t.level<t.top30?'':'disabled')+'</div>':'')+
    '<div class="prize79"><b>'+esc(t.reward)+'</b><small>'+esc(inRun?'Giữa ải · Không tốn lượt':(t.timing||'1 lượt trên đảo'))+'</small></div>'+
    '</section></div>';
   const root=dlg.firstElementChild,field=root.querySelector('.field79'),controls=root.querySelector('.controls79');
   const say=msg=>{root.querySelector('.status79').textContent=msg};
   const meter=n=>{root.querySelector('.ve79 strong').textContent=n+' / '+limit+' '+({photo:'ảnh',leaf:'tờ',rice:'điểm'}[t.id]||'')};
   const open=()=>dlg.open&&root.isConnected&&!field.inert;
   const active=()=>open()&&!document.hidden&&!dlg.querySelector('#chi30')&&(!document.activeElement?.closest('dialog')||dlg.matches(':focus-within'));
   if(arcade){
    root.classList.add('viec143');
    if(quiet)root.classList.add('still143');
    const prize=root.querySelector('.prize79');
    prize.firstElementChild.textContent=(tries||inRun?'':'Tối đa ')+(inRun?t.benefit:t.pays143[tries===2?'D':tries?'C':'S']);
    prize.lastElementChild.textContent=inRun?'Giữa ải · Miễn lượt':t.jobTip143?t.jobTip143+' · 1 lượt':t.timing;
   }
   let n=0,slips=0;
   // Active play time only: the clock waits in a hidden tab and before the first move.
   const total=(spec.clock[t.id]||0)*(inRun?1.35:1),bar=root.querySelector('.dong30');
   let left=total,running=false,before=0,ticker=0;
   const paint=()=>{if(!bar)return;bar.firstChild.style.transform='scaleX('+Math.max(0,left/total)+')';bar.lastChild.textContent=Math.ceil(left)+' giây';bar.classList.toggle('gap30',left<total*.3)};
   const halt=()=>{clearInterval(ticker);ticker=0};
   const lose=seconds=>{left-=seconds;paint();if(left<=0)over()};
   const begin=()=>{if(!running){before=performance.now();running=true}};
   const slip=(seconds=3)=>{slips++;running=true;if(total)lose(seconds)};
   function over(){
    if(!open())return;
    halt();field.inert=true;root.classList.add('done79','thua30');sound('land',2,{material:'metal'});
    say('Hết giờ · '+n+'/'+limit+(tries===2?' · Hết lần thử':inRun?'':' · Thử lại còn '+(tries?50:75)+'%'));
    if(arcade){
     const prize=root.querySelector('.prize79');
     if(tries===2)prize.hidden=true;
     else prize.firstElementChild.textContent=inRun?t.benefit:t.pays143[tries?'D':'C'];
    }
    controls.innerHTML=(tries<2?action('again','Làm lại','class="l72primary"'):'')+action('quit',inRun?'Về ngã rẽ':'Đổi việc khác');
    controls.querySelector('[data-work=quit]').onclick=goBack;
    const again=controls.querySelector('[data-work=again]');
    if(again)again.onclick=()=>start(i,tries+1);
    focus(controls.querySelector('button'));
   }
   if(total){
    paint();
    ticker=setInterval(()=>{
     if(!root.isConnected||!dlg.open){halt();return}
     const now=performance.now(),dt=Math.min(.4,(now-before)/1000);before=now;
     if(!running||document.hidden||field.inert||arcade&&!active())return;
     left-=dt;paint();if(left<=0)over();
    },100);
    // Programmatic button clicks also cover the shared keyboard shortcuts.
    for(const type of ['pointerdown','click'])root.addEventListener(type,e=>{if(e.target.closest?.('.field79,.controls79'))begin()},{capture:true});
   }
   for(const [code,d] of [['rank-down',-1],['rank-up',1]]){const b=root.querySelector('[data-work='+code+']');if(b)b.onclick=()=>{halt();setRank(i,d)}}
   // Time in hand and clean work decide the grade. A retry pays C, then D.
   const grade=()=>tries?(tries>1?'D':'C'):left>total*.42&&!slips?'S':left>total*.2&&slips<2?'A':'B';
   root.querySelector('[data-work=back]').onclick=goBack;
   meter(n);
   const point=(msg,perfect=true)=>{
    if(!open())return;
    meter(++n);
    say(msg);
    if(n===limit){
     field.inert=true;root.classList.add('done79');halt();
     root.querySelector('.hang30')?.remove();
     const score=grade(),g=score==='S'&&!perfect?'A':score;
     root.dataset.grade30=g;
     if(arcade){
      say(msg+' · '+g);
      root.querySelector('.prize79 b').textContent=inRun?t.benefit:t.pays143[g];
      root.querySelector('.prize79 small').textContent=inRun?'Giữa ải · Miễn lượt':t.jobTip143||(g==='S'?'Điểm việc ×2':'Thưởng '+g);
     }else say(msg+' Hạng làm việc '+g+'.');
     controls.innerHTML=action('finish',inRun?'Nhận thưởng · Về ngã rẽ':'Nhận thưởng · 1 lượt','class="l72primary"');
     const submit=controls.firstElementChild;
     submit.onclick=()=>{
      if(submit.disabled||!dlg.open||!root.isConnected)return;
      submit.disabled=true;sound('bell');done(i,g);
     };
     focus(submit);
    }
    return n;
   };
   tasks[t.id]({field,controls,icon,say,point,open,shaft,inRun,t,spec,limit,slip,receipt:t.receipt,begin,active,quiet,action,focus,sound,img,shuffle});
   if(t.id!=='mine')focus(controls.querySelector('button:enabled')||field.querySelector('button:enabled'));
  }
  if(Number.isInteger(first)&&list[first])start(first);else goBack();
 }

 // A clue describes an area, never the exact stone. The same vein remains
 // under the same tiles for all three strikes, including a resumed shift.
 const whispers=[
  'Tui nghe đất rung phía bên trái.',
  'Bên phải có tiếng gì như thủy tinh…',
  'Mạch đá men theo một trong hai cột sát mép.',
  'Ánh xanh le lói ở hai cột giữa.',
  'Đất hàng trên cùng khô rang. Chắc ở dưới đó.',
  'Hàng giữa toàn bùn. Ngó trên với dưới coi!',
  'Nước ngập hàng cuối. Thử hai hàng trên đi.'
 ];
 const gem='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 2h8v4l3 3v11l-2 2H7l-2-2V9l3-3zM8 5h8M6 12h12M9 16l3-2 3 2-3 3z"/></svg>';
 const crack='<svg aria-hidden="true" viewBox="0 0 46 36"><path d="m3 7 10 4 6-1 5 5 4-4 6 1 7-6-3 8-9 5 6 11-10-6-3 2-3-5-8 5 4-9z"/><path d="m13 11 2 6m-3-2-6 1m17 9-3 7m15-13 6 2"/></svg>';
 function mine({field,controls,say,open,shaft,inRun,t}){
  const root=field.parentElement,back=root.querySelector('[data-work=back]'),prize=root.querySelector('.prize79');
  const meter=root.querySelector('.ve79 strong'),title=root.querySelector('h2');
  title.tabIndex=-1;focus(title);
  root.addEventListener('keydown',e=>{if(e.repeat&&(e.key===' '||e.key==='Enter'))e.preventDefault()});
  const cols=shaft.cols||4,rows=shaft.rows||3;
  const label=i=>'Hàng '+(1+Math.floor(i/cols))+', ô '+(i%cols+1);
  field.innerHTML='<div class="earth79" style="--cols86:'+cols+'">'+Array.from({length:rows},(_,r)=>'<div>'+
   Array.from({length:cols},(_,c)=>action(cols*r+c,'<i aria-hidden="true"></i>','aria-label="Đào '+label(cols*r+c)+'"')).join('')+'</div>').join('')+'</div>';
  const earth=field.firstElementChild,tiles=[...earth.querySelectorAll('button')];
  const hint=shaft.clue||whispers[shaft.hint];
  const missed=i=>{
   const b=tiles[i];b.disabled=true;b.className='miss85';b.innerHTML=crack;b.setAttribute('aria-label',label(i)+' trống');
  };
  const display=(n,result)=>{
   meter.textContent=result==='hit'?'Trúng rồi!':result==='dry'?'Hết nhát':'Còn '+((shaft.max||5)-n)+' nhát';
   if(n){
    back.onclick=shaft.pause;
    back.querySelector('span').textContent='Tạm dừng';back.setAttribute('aria-label','Tạm dừng đào');
   }
   const echo=shaft.echo?.();
   say(echo||hint);
   if(echo){
    const prev=shaft.dug.at(-1);
    if(prev!=null&&n===shaft.dug.length)tiles[prev].classList.add('latest23');
   }
   prize.firstElementChild.textContent='Trúng · '+t.reward;
   prize.lastElementChild.textContent=inRun?'Chỉ 1 lượt phụ giữa ải':(n?'Đã giữ 1 lượt':'Bắt đầu đào tốn 1 lượt')+(t.timing?' · '+t.timing:'');
  };
  shaft.dug.forEach(missed);
  let count=shaft.dug.length;
  display(count);
  earth.onkeydown=e=>{
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key],at=tiles.indexOf(e.target);
   if(!delta||at<0)return;
   e.preventDefault();
   for(let j=at+delta;tiles[j]&&(Math.abs(delta)===cols||Math.floor(j/cols)===Math.floor(at/cols));j+=delta){
    if(!tiles[j].disabled){focus(tiles[j]);break}
   }
  };
  earth.onclick=e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled||!open())return;
   const pos=+b.dataset.work,result=shaft.strike(pos);
   if(!result||!open())return;
   display(++count,result);
   const hit=result==='hit';
   if(!hit){
    missed(pos);tiles.forEach(b=>b.classList.remove('latest23'));tiles[pos].classList.add('latest23');
     sound('land',2,{material:'metal'});
    if(result==='miss'){
     focus(e.detail?title:tiles.slice(pos+1).concat(tiles).find(t=>!t.disabled));
     return;
    }
   }
   // All tiles become inert before showing the result, including the
   // unclaimed gem revealed only after three misses.
   field.inert=true;root.classList.add('done79',hit?'found85':'dry85');
   back.hidden=true;
   for(const tile of tiles)tile.disabled=true;
   const stone=shaft.reveal(),target=tiles[stone];
   target.className='gem79';target.innerHTML=gem;
   target.setAttribute('aria-label',label(stone)+(hit?' · Đã nhặt':' · Đá bỏ lỡ'));
   say(hit?'Nhát thứ '+count+' · Linh lượm được tiêu bản!':'Hụt hết nhát rồi. Đá nằm ở '+label(stone).toLowerCase()+'.');
   prize.firstElementChild.textContent=hit?t.reward:'Về tay không';
   prize.lastElementChild.textContent=inRun?'Đã dùng lượt phụ giữa ải':'Đã dùng 1 lượt trên đảo';
   controls.innerHTML=action('finish',inRun?'Về ngã rẽ':hit?'Xem kết quả':'Về đảo','class="l72primary"');
   const next=controls.firstElementChild;
   next.onclick=()=>{if(!next.disabled&&root.isConnected){next.disabled=true;shaft.finish(hit)}};
   if(hit)sound('pickup',2,{kind:'iron',count:1});
   focus(next);
  };
 }

 // A larger crowd, changing requests and more hand-offs at higher ranks.
 // Wrong answers identify the mismatched customer instead of costing a turn.
 function leaf({field,controls,say,point,open,spec,limit,slip}){
  const stalls=shuffle([
   ['Sạp vải','Mua lụa','ban71/z2b','May áo dài'],
   ['Sạp đá','Tìm thạch anh','ban71/z2a','Mua đá quý'],
   ['Sạp băng','Mua băng nhạc','xuan-ve','Nghe nhạc'],
   ['Tiệm sửa xe','Vá bánh xe','ban71/z1b','Xe thủng lốp'],
   ['Quán ốc','Ăn ốc hương','ban71/z2a','Thèm ốc xào'],
   ['Xe bánh mì','Mua bánh mì','ban71/z0a','Ổ đặc biệt']
  ].slice(0,spec.people));
  const people=shuffle(['chu-bay','ong-sau','ba-ve-chai','anh-dai','hoa','ket','bac','reu','muc']);
  let n=0,swap=0;
  // More flyers than stalls: come back around the same street in a new order.
  const queue=[];while(queue.length<limit){const next=shuffle(stalls);if(next[0]===queue.at(-1))next.push(next.shift());queue.push(...next)}
  function offer(){
   clearInterval(swap);
   const row=shuffle(stalls),want=queue[n];
   field.innerHTML='<div class="walk79" data-crowd="'+row.length+'">'+row.map((s,j)=>{
    const p=sg.ACT[people[(row.length*n+j)%people.length]];
    const text=spec.level>=3&&Math.random()<.65?s[3]:s[1];
    return action(j,img(p.asset)+'<b>'+text+'</b>','aria-label="'+p.name+' · '+text+'"');
   }).join('')+'</div>';
   controls.innerHTML='<div class="flyer79" style="--ad:url(assets/'+want[2]+'.webp?v=1402)"><small>Chợ Đêm</small><b>'+want[0]+'</b></div>';
   const paper=controls.firstChild,crowd=field.firstChild;
   say('Tìm khách cần đến '+want[0]+'.');
   if(spec.shuffle&&!still())swap=setInterval(()=>{
    if(!crowd.isConnected){clearInterval(swap);return}
    if(!open()||document.hidden||down)return;
    const focused=document.activeElement,kids=shuffle([...crowd.children]);
    kids.forEach(k=>crowd.append(k));crowd.classList.remove('doi30');void crowd.offsetWidth;crowd.classList.add('doi30');
    if(kids.includes(focused))focus(focused);
   },spec.shuffle*1000);
   function hand(b){
    if(!open()||!b||!crowd.isConnected||!crowd.contains(b))return;
    if(row[+b.dataset.work]!==want){
     say('Họ cần “'+b.querySelector('b').textContent+'”. Nhầm người, mất 3 giây!');
     sound('leaf');slip(3);return;
    }
    clearInterval(swap);sound('paper');b.classList.add('sent79');
    n=point('Phát đủ '+limit+' tờ rồi. Ai cũng tìm được đúng sạp!');
    if(n<limit){offer();focus(field.querySelector('button'))}
   }
   crowd.onclick=e=>hand(e.target.closest('button'));
   let down;
   const hover=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.walk79 button');
   const reset=()=>{down=null;paper.style.translate='';paper.classList.remove('drag79');crowd.querySelector('.over79')?.classList.remove('over79')};
   paper.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    down=e;paper.setPointerCapture(e.pointerId);paper.classList.add('drag79');
   };
   paper.onpointermove=e=>{
    if(e.pointerId!==down?.pointerId)return;
    paper.style.translate=(e.clientX-down.clientX)+'px '+(e.clientY-down.clientY)+'px';
    crowd.querySelector('.over79')?.classList.remove('over79');
    hover(e)?.classList.add('over79');
   };
   paper.onpointerup=e=>{if(e.pointerId===down?.pointerId){const b=hover(e);reset();hand(b)}};
   paper.onlostpointercapture=reset;
  }
  offer();
 }
 G.Q79Work=Object.freeze({mount,rules});
})();
