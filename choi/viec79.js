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
 const tasks={photo,mine,rice,leaf};
 function mount(dlg,{list,icon,esc,done,first,shaft,field:inRun,back:goBack}){
  const back=icon('back');
  function start(i){
   const t=list[i],limit=t.id==='rice'?2:3;
   sound('leaf');
   dlg.innerHTML='<div class="viec79" data-screen="'+t.id+'" style="--scene:url(assets/'+t.bg+'.webp)">'+
    '<div class="ve79">'+action('back',back+'<span>Đổi việc</span>','aria-label="Đổi việc"')+
    '<h2 id="lifeTitle72">'+t.title+'</h2><strong aria-live="polite"></strong></div>'+
    '<div class="field79"></div><section class="talk79">'+
    '<div class="host79">'+img(t.who.face)+'<div><b>'+esc(t.who.name)+'</b><small>'+t.place+'</small></div></div>'+
    '<p>'+esc(t.ask)+'</p><div class="status79" role="status" aria-atomic="true"></div>'+
    '<div class="controls79"></div><div class="prize79"><b>'+esc(t.reward)+'</b><small>'+esc(inRun?'Giữa ải · Không tốn lượt':t.timing)+'</small></div>'+
    '</section></div>';
   const root=dlg.firstElementChild,field=root.querySelector('.field79'),controls=root.querySelector('.controls79');
   const say=msg=>{root.querySelector('.status79').textContent=msg};
   const meter=n=>{root.querySelector('.ve79 strong').textContent=n+' / '+limit};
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
   tasks[t.id]({field,controls,icon,say,point,open,shaft,inRun,t,receipt:t.receipt});
   if(t.id!=='mine')focus(controls.querySelector('button')||field.querySelector('button:enabled'));
  }
  if(Number.isInteger(first)&&list[first])start(first);else goBack();
 }

 // Bấm trực tiếp lên dị thể để khóa nét hoặc canh khoảnh khắc nó vào khung giữa.
 function photo({field,controls,say,point,open}){
  const roll=shuffle(sg.USABLE).slice(0,3);
  let shot=0;
  field.innerHTML='<div class="lens79"><i></i><div class="still79"></div></div>'+
   '<div class="roll79">'+roll.map(()=>'<div></div>').join('')+'</div>';
  const lens=field.querySelector('.lens79'),frame=lens.firstChild,strip=field.querySelector('.roll79');
  controls.innerHTML=action('snap','Chụp','class="l72primary"');
  function target(){
   const monster=roll[shot];
   lens.lastChild.innerHTML=action('aim',img(monster.asset),'aria-label="Lấy nét '+monster.name+'"');
   const b=lens.querySelector('button');
   if(still())lens.classList.add('rest79');
   else lens.classList.remove('rest79');
   lens.classList.remove('lock79');
   say(monster.name+' · Chạm quái để lấy nét.');
   b.onclick=()=>{
    if(!open())return;
    lens.classList.add('lock79');
    say('Rõ nét rồi. Bấm Chụp!');
    sound('leaf');focus(controls.firstChild);
   };
  }
  controls.firstChild.onclick=()=>{
   if(!open())return;
   const b=lens.querySelector('button'),r=b.getBoundingClientRect(),f=frame.getBoundingClientRect();
   const x=r.left+r.width/2;
   sound('attack',1);
   if(x<f.left||x>f.right){
    say('Hụt rồi! Chạm quái để giữ nó giữa khung.');
    return;
   }
   strip.children[shot].innerHTML=img(roll[shot].asset);
   shot=point('Đủ ba tấm rõ nét. Đem về cho Dũng thôi!');
   if(shot<3)target();
   else lens.classList.add('lock79');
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
 const gem='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 5 9l3 9 4 4 4-4 3-9zM5 9h14M12 2 9 9l3 13 3-13z"/></svg>';
 const crack='<svg aria-hidden="true" viewBox="0 0 46 36"><path d="m3 7 10 4 6-1 5 5 4-4 6 1 7-6-3 8-9 5 6 11-10-6-3 2-3-5-8 5 4-9z"/><path d="m13 11 2 6m-3-2-6 1m17 9-3 7m15-13 6 2"/></svg>';
 function mine({field,controls,say,open,shaft,inRun,t}){
  const root=field.parentElement,back=root.querySelector('[data-work=back]'),prize=root.querySelector('.prize79');
  const meter=root.querySelector('.ve79 strong'),title=root.querySelector('h2');
  title.tabIndex=-1;focus(title);
  root.addEventListener('keydown',e=>{if(e.repeat&&(e.key===' '||e.key==='Enter'))e.preventDefault()});
  const label=i=>'Hàng '+(1+(i>>2))+', ô '+(i%4+1);
  field.innerHTML='<div class="earth79">'+[0,1,2].map(r=>'<div>'+
   [0,1,2,3].map(c=>action(4*r+c,'<i aria-hidden="true"></i>','aria-label="Đào '+label(4*r+c)+'"')).join('')+'</div>').join('')+'</div>';
  const earth=field.firstElementChild,tiles=[...earth.querySelectorAll('button')];
  const hint=whispers[shaft.hint];
  const missed=i=>{
   const b=tiles[i];b.disabled=true;b.className='miss85';b.innerHTML=crack;b.setAttribute('aria-label',label(i)+' trống');
  };
  const display=(n,result)=>{
   meter.textContent=result==='hit'?'Trúng rồi!':result==='dry'?'Hết nhát':'Còn '+(3-n)+' nhát';
   if(n){
    back.onclick=shaft.pause;
    back.querySelector('span').textContent='Tạm dừng';back.setAttribute('aria-label','Tạm dừng đào');
   }
   say((n?'Hụt rồi! ':'')+hint);
   prize.firstElementChild.textContent='Trúng · '+t.reward;
   prize.lastElementChild.textContent=inRun?'Đào là dùng lượt phụ giữa ải':(n?'Đã giữ 1 lượt':'Bắt đầu đào tốn 1 lượt')+' · '+t.timing;
  };
  shaft.dug.forEach(missed);
  let count=shaft.dug.length;
  display(count);
  earth.onkeydown=e=>{
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[e.key],at=tiles.indexOf(e.target);
   if(!delta||at<0)return;
   e.preventDefault();
   for(let j=at+delta;tiles[j]&&(Math.abs(delta)===4||j>>2===at>>2);j+=delta){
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
    missed(pos);sound('land',2,{material:'metal'});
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
   say(hit?'Nhát thứ '+count+' · Linh lượm được tinh thể!':'Hụt cả 3 nhát. Đá nằm ở '+label(stone).toLowerCase()+'.');
   prize.firstElementChild.textContent=hit?t.reward:'Về tay không';
   prize.lastElementChild.textContent=inRun?'Đã dùng lượt phụ giữa ải':'Đã dùng 1 lượt trên đảo';
   controls.innerHTML=action('finish',inRun?'Về ngã rẽ':hit?'Xem kết quả':'Về đảo','class="l72primary"');
   const next=controls.firstElementChild;
   next.onclick=()=>{if(!next.disabled&&root.isConnected){next.disabled=true;shaft.finish(hit)}};
   if(hit)sound('pickup',2,{kind:'iron',count:1});
   focus(next);
  };
 }

 // Tự tìm đường qua hẻm. Đứng đúng chỗ mới có thể giao, đi nhầm không trừ lượt.
 function rice({field,controls,icon,say,point,open,receipt}){
  const stops=shuffle([0,3,11]).slice(0,2);
  const sites={0:'sua-xe',3:'bai-xe',11:'oc'};
  const blocked=shuffle([[1,10],[2,5],[6,9]])[0];
  const places={...sites,8:'com-tam'};
  for(const x of blocked)places[x]='rao';
  let at=8,n=0;
  field.innerHTML='<div class="road79">'+Array.from({length:12},(_,j)=>{
   const place=sg.PROP[places[j]];
   return action(j,place?img(place.asset):icon('next'),'aria-label="'+(place?.name||'Đi tới ô '+(j+1))+'"');
  }).join('')+'<div class="rider79">'+img('assets/human-run.png')+'</div></div>';
  const road=field.firstElementChild,tiles=road.querySelectorAll('button'),rider=road.lastChild;
  controls.innerHTML=action('deliver','Giao cơm','class="l72primary"');
  const give=controls.firstElementChild;
  function move(to){
   if(to%4!==at%4)rider.firstChild.style.transform=to%4<at%4?'scaleX(-1)':'none';
   at=to;rider.style.left=25*(at%4)+'%';rider.style.top=100/3*(at>>2)+'%';
   const next=stops[n],place=sg.PROP[sites[next]];
   tiles.forEach((b,j)=>{
    const distance=Math.abs(j%4-at%4)+Math.abs((j>>2)-(at>>2));
    b.disabled=distance!==1||blocked.includes(j);
    b.classList.toggle('to79',j===next);
    b.classList.toggle('at79',j===at);
    b.style.setProperty('--dir',({1:0,'-1':180,4:90,'-4':-90})[j-at]+'deg');
   });
   give.disabled=next!==at;
   say((receipt&&n?'Đã ký 1/2 · ':'')+place.name+' · '+(give.disabled?'Đi từng ô tới chỗ sáng đèn.':receipt?'Giao cơm để khách ký sổ.':'Bấm Giao cơm!'));
   focus(give.disabled?road.querySelector('button:enabled'):give);
  }
  road.onclick=e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled||!open())return;
   sound('step');move(+b.dataset.work);
  };
  give.onclick=()=>{
   if(!open()||at!==stops[n])return;
   sound('bell');tiles[at].classList.add('sent79');
   n=point(receipt?'Cả hai nhà đã ký sổ. Đem về cho cô Tư!':'Hai hộp cơm đã giao tận tay khách!');
   if(n<2)move(at);
  };
  move(at);
 }

 // Chạm người nhận hoặc kéo thẳng tờ rơi tới họ. Cùng một luật cho phím và cảm ứng.
 function leaf({field,controls,say,point,open}){
  const stalls=shuffle([
   ['Sạp vải','Mua lụa','ban71/z2b'],
   ['Sạp đá','Tìm thạch anh','ban71/z1b'],
   ['Sạp băng','Mua băng nhạc','xuan-ve']
  ]);
  const people=shuffle(['chu-bay','ong-sau','ba-ve-chai','anh-dai','hoa','ket','bac','reu','muc']);
  let n=0;
  function offer(){
   const row=shuffle(stalls);
   field.innerHTML='<div class="walk79">'+row.map((s,j)=>{
    const p=sg.ACT[people[3*n+j]];
    return action(j,img(p.asset)+'<b>'+s[1]+'</b>','aria-label="'+p.name+' · '+s[1]+'"');
   }).join('')+'</div>';
   controls.innerHTML='<div class="flyer79" style="--ad:url(assets/'+stalls[n][2]+'.webp)"><small>Chợ Đêm</small><b>'+stalls[n][0]+'</b></div>';
   const paper=controls.firstChild,crowd=field.firstChild;
   say('Kéo tờ rơi hoặc chạm người cần đến '+stalls[n][0]+'.');
   function hand(b){
    if(!open()||!b||!crowd.contains(b))return;
    if(row[+b.dataset.work]!==stalls[n]){
     say('Khách cần '+b.querySelector('b').textContent.toLowerCase()+'. Thử người khác nha!');
     sound('leaf');return;
    }
    sound('paper');b.classList.add('sent79');
    n=point('Cả ba người đều tìm được sạp!');
    if(n<3){offer();focus(field.querySelector('button'))}
   }
   crowd.onclick=e=>hand(e.target.closest('button'));
   let down;
   const hover=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('.walk79 button');
   const reset=()=>{down=null;paper.style.translate='';paper.classList.remove('drag79');crowd.querySelector('.over79')?.classList.remove('over79')};
   paper.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    down=e;paper.setPointerCapture(e.pointerId);
   };
   paper.onpointermove=e=>{
    if(e.pointerId!==down?.pointerId)return;
    paper.classList.add('drag79');
    paper.style.translate=(e.clientX-down.clientX)+'px '+(e.clientY-down.clientY)+'px';
    crowd.querySelector('.over79')?.classList.remove('over79');
    hover(e)?.classList.add('over79');
   };
   paper.onpointerup=e=>{if(e.pointerId===down?.pointerId){const b=hover(e);reset();hand(b)}};
   paper.onlostpointercapture=reset;
  }
  offer();
 }
 G.Q79Work=Object.freeze({mount});
})();
