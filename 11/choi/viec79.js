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
   level:k,rank:'FEDCBAS'[k],locks:[3,2,2,1,1,0,0][k],
   stops:[2,2,2,3,3,3,4][k],blocks:[2,3,4,4,5,6,6][k],
   flyers:[3,3,4,4,5,5,6][k],people:[3,4,4,5,5,6,6][k]
  };
 }
 const tasks={photo,mine,rice,leaf};
 function mount(dlg,{list,icon,esc,done,first,shaft,field:inRun,back:goBack,fromDesk=false}){
  const back=icon('back');
  function start(i){
   const t=list[i],spec=rules(t.level);
   const limit=t.id==='rice'?(t.receipt?2:spec.stops):t.id==='leaf'?spec.flyers:3;
   const advice={
    photo:spec.locks?'Chạm quái để giữ yên rồi bấm Chụp.':'Canh chấm xanh vào khung rồi bấm Chụp.',
    mine:'Tìm 1 tiêu bản. Trượt cả 5 nhát là về tay không.',
    rice:spec.level<3?'Đi từng ô đến chỗ sáng đèn rồi giao cơm.':'Chọn đường ngắn. Hết bước thì đi lại chặng đó.',
    leaf:'Chạm đúng khách hoặc kéo tờ rơi đến chỗ họ.'
   };
   const quiet=still()||document.body.classList.contains('ui57-still');
   const sau=fromDesk&&G.Q444Sau?.task(t.id,spec,quiet);
   const host=sau?'<div class="host79 sauHost112"'+(quiet?' data-quiet':'')+'>'+img('v10-private/sau-loi-goi.png')+'<div><b>Mối của '+esc(t.who.name):
     '<div class="host79">'+img(t.who.face)+'<div><b>'+esc(t.who.name);
   const note=sau?'<p class="sauTask112"><b>Chú Sáu</b> · <span>'+esc(sau)+'</span></p>':'<p>'+esc(advice[t.id]||t.ask)+'</p>';
   sound('leaf');
   dlg.innerHTML='<div class="viec79" data-screen="'+t.id+'" style="--scene:url(assets/'+t.bg+'.webp)">'+
    '<div class="ve79">'+action('back',back+'<span>Đổi kèo</span>','aria-label="Đổi kèo"')+
    '<h2 id="lifeTitle72"><span class="rank86" aria-label="Hạng '+spec.rank+'">'+spec.rank+'</span>'+t.title+'</h2><strong aria-live="polite"></strong></div>'+
    '<div class="field79"></div><section class="talk79">'+
    host+'</b><small>'+t.place+'</small></div></div>'+
    note+'<div class="status79" role="status" aria-atomic="true"></div>'+
    '<div class="controls79"></div><div class="prize79"><b>'+esc(t.reward)+'</b><small>'+esc(inRun?'Giữa ải · Không tốn lượt':(t.timing||'1 lượt trên đảo'))+'</small></div>'+
    '</section></div>';
   const root=dlg.firstElementChild,field=root.querySelector('.field79'),controls=root.querySelector('.controls79');
   const say=msg=>{root.querySelector('.status79').textContent=msg};
   const meter=n=>{root.querySelector('.ve79 strong').textContent=n+' / '+limit+' '+({photo:'ảnh',leaf:'tờ',rice:'điểm'}[t.id]||'')};
   const open=()=>dlg.open&&root.isConnected&&!field.inert;
   let n=0;
   root.querySelector('[data-work=back]').onclick=goBack;
   meter(n);
   const point=msg=>{
    if(!open())return;
    meter(++n);
    say(msg);
    if(n===limit){
     field.inert=true;root.classList.add('done79');
     controls.innerHTML=action('finish',inRun?'Nhận thưởng · Về ngã rẽ':'Nhận thưởng · 1 lượt','class="l72primary"');
     const submit=controls.firstElementChild;
     submit.onclick=()=>{
      if(submit.disabled||!dlg.open||!root.isConnected)return;
      submit.disabled=true;sound('bell');done(i);
     };
     focus(submit);
    }
    return n;
   };
   tasks[t.id]({field,controls,icon,say,point,open,shaft,inRun,t,spec,limit,receipt:t.receipt});
   if(t.id!=='mine')focus(controls.querySelector('button:enabled')||field.querySelector('button:enabled'));
  }
  if(Number.isInteger(first)&&list[first])start(first);else goBack();
 }

 // Bấm trực tiếp lên dị thể để khóa nét hoặc canh khoảnh khắc nó vào khung giữa.
 function photo({field,controls,say,point,open,spec,limit}){
  const roll=shuffle(sg.USABLE).slice(0,limit);
  let shot=0,locks=spec.locks;
  field.innerHTML='<div class="lens79"><i></i><div class="still79"></div><small class="shots86"></small></div>'+
   '<div class="roll79">'+roll.map(()=>'<div></div>').join('')+'</div>';
  const lens=field.querySelector('.lens79'),frame=lens.firstChild,strip=field.querySelector('.roll79');
  const mark=lens.querySelector('.shots86'),layer=lens.querySelector('.still79');
  const noMotion=still()||document.body.classList.contains('ui57-still');
  lens.classList.toggle('rest79',noMotion);
  const advice=field.parentElement.querySelector('.talk79>p');
  const speaker=advice.querySelector('span');
  if(noMotion&&!speaker)advice.textContent='Khung đã đứng yên. Bấm Chụp để lấy đủ 3 ảnh.';
  lens.style.setProperty('--focus86',(42-spec.level*3)+'%');
  lens.style.setProperty('--speed86',(2.45-spec.level*.16)+'s');
  controls.innerHTML=action('snap','Chụp','class="l72primary"');
  const snap=controls.firstChild;
  const label=()=>{mark.textContent=noMotion?'Khung tĩnh':locks?'Khóa nét × '+locks:'Canh thủ công'};
  function target(){
   const monster=roll[shot];
   layer.innerHTML=action('aim',img(monster.asset)+'<em></em>','aria-label="'+(locks&&!noMotion?'Khóa nét ':'Chụp ')+monster.name+'"');
   const b=layer.firstElementChild;
   lens.classList.remove('lock79');
   lens.classList.toggle('flip86',shot%2===1);
   label();
   if(!locks&&!noMotion){
    if(!speaker)advice.textContent='Canh chấm xanh vào khung rồi bấm Chụp.';
    else if(spec.locks&&shot)speaker.textContent='Hết khóa rồi. Chấm xanh vô khung thì Chụp!';
   }
   say(monster.name+' · '+(noMotion?'Bấm Chụp!':locks?'Chạm quái để giữ yên.':'Chụp khi chấm vào khung.'));
   b.onclick=()=>{
    if(!open()||!b.isConnected)return;
    if(lens.classList.contains('lock79'))return;
    if(noMotion||!locks){snap.click();return}
    locks--;label();lens.classList.add('lock79');
    mark.textContent='Đã khóa · Còn '+locks;
    say('Đã giữ nét. Bấm Chụp!');
    sound('leaf');focus(snap);
   };
  }
  snap.onclick=()=>{
   if(!open())return;
   const b=layer.firstElementChild,r=b.getBoundingClientRect(),f=frame.getBoundingClientRect();
   const x=r.left+r.width/2;
   sound('attack',1);
   if(x<f.left||x>f.right){
    say(locks?'Hụt rồi! Chạm quái để khóa nét.':'Hụt rồi! Chụp khi chấm vào khung.');
    return;
   }
   strip.children[shot].innerHTML=img(roll[shot].asset);
   shot=point('Đủ 3 ảnh rõ nét. Mang về cho Dũng!');
   if(shot<limit)target();
   else{lens.classList.add('lock79');mark.textContent='Đã chụp đủ'}
  };
  target();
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
   meter.textContent=result==='hit'?'Trúng rồi!':result==='dry'?'Hết nhát':'Còn '+(5-n)+' nhát';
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
   say(hit?'Nhát thứ '+count+' · Linh lượm được tiêu bản!':'Hụt cả 5 nhát. Đá nằm ở '+label(stone).toLowerCase()+'.');
   prize.firstElementChild.textContent=hit?t.reward:'Về tay không';
   prize.lastElementChild.textContent=inRun?'Đã dùng lượt phụ giữa ải':'Đã dùng 1 lượt trên đảo';
   controls.innerHTML=action('finish',inRun?'Về ngã rẽ':hit?'Xem kết quả':'Về đảo','class="l72primary"');
   const next=controls.firstElementChild;
   next.onclick=()=>{if(!next.disabled&&root.isConnected){next.disabled=true;shaft.finish(hit)}};
   if(hit)sound('pickup',2,{kind:'iron',count:1});
   focus(next);
  };
 }

 // Walk the same graph for controls, validation and the per-leg budget.
 // Sampling never accepts a stranded customer or an isolated passable cell.
 function rice({field,controls,icon,say,point,open,receipt,spec,limit}){
  const level=spec.level,cols=level<2?4:level<5?5:6,size=cols*3,home=cols*2;
  const cells=Array.from({length:size},(_,i)=>i);
  const sites={0:'sua-xe',[cols-1]:'bai-xe',[size-1]:'oc'};
  if(limit===4)sites[cols+2]='chot-bao-ve';
  const stops=shuffle(Object.keys(sites).map(Number)).slice(0,limit);
  const neighbors=cells.map(i=>cells.filter(j=>
   Math.abs(i%cols-j%cols)+Math.abs(Math.floor(i/cols)-Math.floor(j/cols))===1));
  const room=cells.filter(i=>i!==home&&!sites[i]);
  let blocked;
  function distances(start){
   const queue=[start],dist=[];dist[start]=0;
   for(const i of queue)for(const j of neighbors[i]){
    if(dist[j]!=null||blocked.has(j))continue;
    queue.push(j);dist[j]=dist[i]+1;
   }
   return dist;
  }
  for(let tries=0;;tries++){
   // A U-shaped clear path through the top row is always possible.
   const pool=tries<30?shuffle(room):room.filter(i=>i>=cols&&i%cols!==0&&i%cols!==cols-1);
   blocked=new Set(pool.slice(0,spec.blocks));
   if(tries===30||distances(home).filter(Number.isInteger).length===size-blocked.size)break;
  }
  const places={...sites,[home]:'com-tam'};
  for(const x of blocked)places[x]='rao';
  let at=home,n=0,origin,budget,left;
  field.innerHTML='<div class="road79" style="--cols86:'+cols+'">'+cells.map(j=>{
   const place=sg.PROP[places[j]];
   return action(j,place?img(place.asset):icon('next'),'aria-label="'+(place?.name||'Đi tới ô '+(j+1))+'"');
  }).join('')+'<div class="rider79">'+img('assets/human-run.png')+'</div></div>';
  const road=field.firstElementChild,tiles=road.querySelectorAll('button'),rider=road.lastChild;
  controls.innerHTML=action('deliver','Giao cơm','class="l72primary"');
  const give=controls.firstElementChild;
  function move(to,again=false){
   if(to%cols!==at%cols)rider.firstChild.style.transform=to%cols<at%cols?'scaleX(-1)':'none';
   at=to;rider.style.left=100*(at%cols)/cols+'%';rider.style.top=100/3*Math.floor(at/cols)+'%';
   const next=stops[n],place=sg.PROP[sites[next]];
   tiles.forEach((b,j)=>{
    b.disabled=at===next||!neighbors[at].includes(j)||blocked.has(j);
    b.classList.toggle('to79',j===next);
    b.classList.toggle('at79',j===at);
    b.style.setProperty('--dir',(j===at+1?0:j===at-1?180:j>at?90:-90)+'deg');
   });
   give.disabled=next!==at;
   const hint=again?'Hết bước, đi lại! ':receipt&&n?'Đã ký 1/2 · ':'';
   say(hint+place.name+' · '+(give.disabled?(budget?'Còn '+left+' bước.':'Đi tới ô sáng đèn.'):receipt?'Giao cơm để khách ký sổ.':'Bấm Giao cơm!'));
   focus(give.disabled?road.querySelector('button:enabled'):give);
  }
  function leg(){
   origin=at;
   budget=level<3?0:distances(at)[stops[n]]+(level<5?2:0);
   left=budget;move(at);
  }
  road.onkeydown=e=>{
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
   if(!delta||!open())return;
   e.preventDefault();
   if(!e.repeat)tiles[at+delta]?.click();
  };
  road.onclick=e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled||!open())return;
   const pos=+b.dataset.work;
   sound('step');
   if(budget&&--left===0&&pos!==stops[n]){
    left=budget;move(origin,true);return;
   }
   move(pos);
  };
  give.onclick=()=>{
   if(!open()||at!==stops[n])return;
   sound('bell');tiles[at].classList.add('sent79');
   n=point(receipt?'Cả hai nhà đã ký sổ. Đem về cho cô Tư!':'Giao đủ '+limit+' hộp cơm rồi!');
   if(n<limit)leg();
  };
  leg();
 }

 // A larger crowd, changing requests and more hand-offs at higher ranks.
 // Wrong answers identify the mismatched customer instead of costing a turn.
 function leaf({field,controls,say,point,open,spec,limit}){
  const stalls=shuffle([
   ['Sạp vải','Mua lụa','ban71/z2b','May áo dài'],
   ['Sạp đá','Tìm thạch anh','ban71/z1b','Mua đá quý'],
   ['Sạp băng','Mua băng nhạc','xuan-ve','Nghe nhạc'],
   ['Tiệm sửa xe','Vá bánh xe','ban71/z0a','Xe thủng lốp'],
   ['Quán ốc','Ăn ốc hương','ban71/z2a','Thèm ốc xào'],
   ['Xe bánh mì','Mua bánh mì','ban71/z3a','Ổ đặc biệt']
  ].slice(0,spec.people));
  const people=shuffle(['chu-bay','ong-sau','ba-ve-chai','anh-dai','hoa','ket','bac','reu','muc']);
  let n=0;
  function offer(){
   const row=shuffle(stalls);
   field.innerHTML='<div class="walk79" data-crowd="'+row.length+'">'+row.map((s,j)=>{
    const p=sg.ACT[people[(row.length*n+j)%people.length]];
    const text=spec.level>=3&&Math.random()<.65?s[3]:s[1];
    return action(j,img(p.asset)+'<b>'+text+'</b>','aria-label="'+p.name+' · '+text+'"');
   }).join('')+'</div>';
   controls.innerHTML='<div class="flyer79" style="--ad:url(assets/'+stalls[n][2]+'.webp)"><small>Chợ Đêm</small><b>'+stalls[n][0]+'</b></div>';
   const paper=controls.firstChild,crowd=field.firstChild;
   say('Tìm khách cần đến '+stalls[n][0]+'.');
   function hand(b){
    if(!open()||!b||!crowd.isConnected||!crowd.contains(b))return;
    if(row[+b.dataset.work]!==stalls[n]){
     say('Họ cần “'+b.querySelector('b').textContent+'”. Thử người khác nha!');
     sound('leaf');return;
    }
    sound('paper');b.classList.add('sent79');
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
