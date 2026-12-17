// Giúp xóm. Mỗi bảng tự giữ tiến độ tạm. Chỉ nút cuối mới trả việc về lịch tuần.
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
 function mount(dlg,{list,icon,button,esc,done,first}){
  const back=icon('back');
  function choose(first=0){
   dlg.innerHTML='<div class="viec79" data-screen="viec">'+
    '<div class="ve79">'+button('home',back,'l72square','aria-label="Về đảo"')+
    '<h2 id="lifeTitle72">Giúp xóm</h2><strong>+1 thân tình</strong></div>'+
    '<div class="choices79">'+list.map((t,i)=>action(i,
     img('assets/'+t.sprite+'.webp')+'<span><small>'+esc(t.who.name)+'</small><b>'+t.title+'</b><em>'+esc(t.reward)+'</em></span>',
     'style="--scene:url(assets/'+t.bg+'.webp)"')).join('')+'</div>'+
    '<p>Làm xong, nhận thưởng mới tốn 1 lượt.</p></div>';
   const board=dlg.querySelector('.choices79');
   board.onclick=e=>{
    const b=e.target.closest('[data-work]');
    if(b&&board.contains(b))start(+b.dataset.work);
   };
   focus(board.children[first]);
  }
  function start(i){
   const t=list[i],limit=t.id==='rice'?2:3;
   sound('leaf');
   dlg.innerHTML='<div class="viec79" data-screen="'+t.id+'" style="--scene:url(assets/'+t.bg+'.webp)">'+
    '<div class="ve79">'+action('back',back+'<span>Đổi việc</span>','aria-label="Đổi việc"')+
    '<h2 id="lifeTitle72">'+t.title+'</h2><strong aria-live="polite"></strong></div>'+
    '<div class="field79"></div><section class="talk79">'+
    '<div class="host79">'+img(t.who.face)+'<div><b>'+esc(t.who.name)+'</b><small>'+t.place+'</small></div></div>'+
    '<p>'+esc(t.ask)+'</p><div class="status79" role="status" aria-atomic="true"></div>'+
    '<div class="controls79"></div><div class="prize79"><b>'+esc(t.reward)+'</b><small>'+esc(t.timing)+'</small></div>'+
    '</section></div>';
   const root=dlg.firstElementChild,field=root.querySelector('.field79'),controls=root.querySelector('.controls79');
   const say=msg=>{root.querySelector('.status79').textContent=msg};
   const meter=n=>{root.querySelector('.ve79 strong').textContent=n+' / '+limit};
   const open=()=>dlg.open&&root.isConnected&&!field.inert;
   let n=0;
   root.querySelector('[data-work=back]').onclick=()=>choose(i);
   meter(n);
   const point=msg=>{
    if(!open())return;
    meter(++n);
    say(msg);
    if(n===limit){
     field.inert=true;root.classList.add('done79');
     controls.innerHTML=action('finish','Nhận thưởng · 1 lượt','class="l72primary"');
     const submit=controls.firstElementChild;
     submit.onclick=()=>{
      if(submit.disabled||!dlg.open||!root.isConnected)return;
      submit.disabled=true;sound('bell');done(i);
     };
     focus(submit);
    }
    return n;
   };
   tasks[t.id]({field,controls,icon,say,point,open});
   focus(controls.querySelector('button')||field.querySelector('button:enabled'));
  }
  if(Number.isInteger(first)&&list[first])start(first);else choose();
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

 // Biểu tượng Thu tinh thể của bảng hợp đồng (hopdong444.js).
 const gem='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 5 9l3 9 4 4 4-4 3-9zM5 9h14M12 2 9 9l3 13 3-13z"/></svg>';
 function mine({field,icon,say,point,open}){
  const veins=Array.from({length:3},()=>Math.floor(Math.random()*4));
  field.innerHTML='<div class="earth79">'+veins.map((_,row)=>'<div>'+
   [0,1,2,3].map(c=>action(4*row+c,'','aria-label="Đào hàng '+(row+1)+', ô '+(c+1)+'"')).join('')+'</div>').join('')+'</div>';
  const earth=field.firstElementChild;
  say('Chạm ô đá để đào. Chạm lần nữa để nhặt mảnh đá.');
  earth.onclick=e=>{
   const b=e.target.closest('[data-work]');
   if(!b||b.disabled||!open())return;
   const pos=+b.dataset.work,r=pos>>2,c=pos%4;
   if(c!==veins[r]){
    const left=veins[r]<c,move=left?'trái':'phải';
    b.disabled=true;b.className=left?'left79':'right79';b.innerHTML=icon('next');
    b.setAttribute('aria-label','Đào sang '+move);
    say('Hàng '+(r+1)+' · Đào sang '+move+'.');
    sound('land',2,{material:'metal'});
    const next=[...b.parentNode.querySelectorAll('button:enabled')].filter(el=>left?+el.dataset.work<pos:+el.dataset.work>pos);
    focus(left?next.at(-1):next[0]);
   }else if(!b.classList.contains('gem79')){
    b.innerHTML=gem+'<b>Nhặt</b>';b.className='gem79';b.setAttribute('aria-label','Nhặt mảnh tinh thể');
    say('Lộ mảnh đá rồi. Nhặt lên nào!');
    sound('attack',2);focus(b);
   }else{
    b.parentNode.className='dug79';
    for(const tile of b.parentNode.children)tile.disabled=true;
    b.innerHTML=gem;b.setAttribute('aria-label','Đã nhặt');
    sound('pickup',2,{kind:'iron',count:1});
    const n=point('Đủ ba mảnh, ghép được một viên!');
    if(n<3){
     say('Nhặt được một mảnh. Còn '+(3-n)+' hàng nữa.');
     focus(earth.querySelector('button:enabled'));
    }
   }
  };
 }

 // Tự tìm đường qua hẻm. Đứng đúng chỗ mới có thể giao, đi nhầm không trừ lượt.
 function rice({field,controls,icon,say,point,open}){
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
   say(place.name+' · '+(give.disabled?'Chạm từng ô kề bên để đi tới nơi sáng đèn.':'Tới nơi rồi. Bấm Giao cơm!'));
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
   n=point('Hai hộp cơm đã giao tận tay khách!');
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
