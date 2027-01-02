// Two jobs, one settlement path. The calendar owns the wallet, rank, awards and replay limits.
(()=>{
 'use strict';
 const G=globalThis,sg=G.Q4SG;
 const id=kind=>kind==='food'||kind==='rice'?2:-1;
 function preview(kind){
  const life=G.Q72Life;
  if(id(kind)<0)return '';
  if(!life?.shift86())return '';
  if(life.shift86()==='Hết tuần')return 'Hết tuần';
  return life.jobs86().find(t=>t.i===id(kind))?.benefit||'Đào dở ở B3';
 }
 function open(kind){
  const i=id(kind);
  return i>=0&&!!G.Q72Life?.work992(i);
 }
 const touch=()=>G.U4?.touch||matchMedia('(pointer:coarse)').matches;
 const graph=(path,title='')=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(title?'<title>'+title+'</title>':'')+path+'</svg>';
 const camera=graph('<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/><path d="M18 10h.1"/>');
 const fire=graph('<path d="M12 2c1 5-5 7-3 11a5 5 0 0 1-3-4c-6 8 0 13 6 13 7 0 12-7 5-14 0 2-1 4-2 4 2-5-1-8-3-10Z" fill="currentColor" stroke="none"/><path d="M12 13c-.3 2-4 5-2.4 7 1.3 1.9 5.2 1.5 5.2-1.5 0-1.5-1.5-3.9-2.8-5.5" fill="#fff3c5" stroke="none"/>');
 const star=graph('<path d="M12 2 15.2 8.6 22.5 9.6 17 14.7 18.5 22 12 18.4 5.5 22 7 14.7 1.5 9.6 8.8 8.6Z" fill="currentColor" stroke="none"/>');
 const arrow=graph('<path d="M5 12h14m-6-6 6 6-6 6"/>');
 const bind=new WeakMap();
 function key(e){
  if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return false;
  const root=e.target?.closest?.('#life72[open] .viec143');
  if(!root||root.querySelector('#chi30'))return false;
  const k=e.key;
  if(k==='Escape'){
   if(!e.repeat)root.querySelector('[data-work=back]')?.click();
   return true;
  }
  if(root.classList.contains('done79'))return false;
  if(k.startsWith('Arrow')||k.toLowerCase()==='f'){
   return !!bind.get(root)?.(k,e.repeat);
  }
  return false;
 }
 function pulse(el,quiet,bad=false){
  if(quiet)return;
  el.animate?.([{boxShadow:'inset 0 0 0 4px '+(bad?'#e78b56':'#e5c77d')},{boxShadow:'inset 0 0 0 4px transparent'}],{duration:320});
 }
 function roads(spec,limit,shuffle){
  const cols=spec.level<2?4:spec.level<5?5:6,size=cols*3,home=cols*2;
  const cells=Array.from({length:size},(_,i)=>i);
  const sites={0:'sua-xe',[cols-1]:'bai-xe',[size-1]:'oc'};
  if(limit===4)sites[cols+2]='chot-bao-ve';
  const stops=shuffle(Object.keys(sites).map(Number)).slice(0,limit);
  const adjacent=cells.map(i=>cells.filter(j=>Math.abs(i%cols-j%cols)+Math.abs(Math.floor(i/cols)-Math.floor(j/cols))===1));
  const room=cells.filter(i=>i!==home&&!sites[i]);
  let blocked;
  function distances(start,avoid=-1){
   const q=[start],d=[];d[start]=0;
   for(const i of q)for(const j of adjacent[i]){
    if(j===avoid||blocked.has(j)||d[j]!=null)continue;
    q.push(j);d[j]=d[i]+1;
   }
   return d;
  }
  for(let tries=0;tries<=36;tries++){
   // The last layout leaves a U-shape with all customer sites reachable.
   const pool=tries<36?shuffle(room):room.filter(i=>i>=cols&&i%cols!==0&&i%cols!==cols-1);
   blocked=new Set(pool.slice(0,spec.blocks));
   if(distances(home).filter(Number.isInteger).length===size-blocked.size)break;
  }
  const legs=stops.map((dest,n)=>{
   const from=n?stops[n-1]:home,here=distances(from,dest),end=distances(dest);
   const fuel=shuffle(cells.filter(i=>i!==from&&i!==dest&&here[i]!=null&&here[i]+end[i]<=end[from]+2));
   // Prefer an optional two-step detour after the introductory rank.
   const order=i=>Math.abs(here[i]+end[i]-end[from]-(spec.level?2:0))+((sites[i]||i===home) ? .2 : 0);
   fuel.sort((a,b)=>order(a)-order(b));
   const fireAt=fuel[0]??null,steps=fireAt==null?end[from]:here[fireAt]+end[fireAt];
   return {from,dest,end,fireAt,heat:fireAt==null?null:distances(fireAt,dest),budget:spec.level<3?0:steps+(spec.level<5?2:0)};
  });
  return {cols,cells,sites,home,adjacent,blocked,legs};
 }
 function rice({field,controls,say,point,open,receipt,spec,limit,slip,begin,quiet,action,focus,sound,img,shuffle}){
  const root=field.parentElement,help=root.querySelector('.talk79>p');
  const {cols,cells,sites,home,adjacent,blocked,legs}=roads(spec,limit,shuffle);
  let at=home,n=0,hot=false,served=0,left=0,walk=[],drag=null;
  const places={...sites,[home]:'com-tam'};
  for(const x of blocked)places[x]='rao';
  const label=i=>sg.PROP[places[i]]?.name||'Ô '+(i+1);
  field.innerHTML='<div class="route143"><b></b><span></span></div>'+
   '<div class="road79" style="--cols86:'+cols+'">'+cells.map(j=>{
    const prop=sg.PROP[places[j]];
    return action(j,(prop?img(prop.asset):'')+'<span class="move143">'+arrow+'</span><span class="heat143">'+fire+'</span><span class="marker143"></span>',
     'aria-label="'+label(j)+'" class="'+(blocked.has(j)?'block143':prop?'shop143':'')+'"');
   }).join('')+'<div class="rider79">'+img('assets/human-run.png')+'</div></div>';
  const road=field.lastChild,tiles=[...road.querySelectorAll('button')],rider=road.lastChild;
  // Roads are drawn from the same graph that accepts moves. One stroke shows
  // the lane, a second traces the actual route as the player drags.
  const xy=j=>(j%cols*100+50)+' '+(Math.floor(j/cols)*100+50);
  const paths=cells.filter(i=>!blocked.has(i)).map(i=>adjacent[i].filter(j=>j>i&&!blocked.has(j)).map(j=>'M'+xy(i)+'L'+xy(j)).join('')).join('');
  road.insertAdjacentHTML('afterbegin','<svg class="plan143" viewBox="0 0 '+cols*100+' 300" preserveAspectRatio="none" aria-hidden="true">'+
    '<path d="'+paths+'"/><path d="'+paths+'"/><path class="path143"/></svg>');
  const trace=road.querySelector('.path143');
  if(spec.level>1)road.classList.add('expert143');
  const route=field.firstChild;
  controls.innerHTML=action('deliver','Giao cơm','class="l72primary" disabled');
  const give=controls.firstChild;
  help.textContent=touch()?'Vuốt qua các ô tới cờ vàng.':'Dùng ↑ ↓ ← → tới cờ vàng.';
  function show(){
   const {dest,budget,heat,fireAt,end}=legs[n],arrived=at===dest;
   const toFire=!hot&&heat?.[at]!=null&&(!budget||heat[at]+end[fireAt]<=left);
   const guide=toFire?heat:end;
   const suggest=adjacent[at].find(j=>guide[j]===guide[at]-1);
   trace.setAttribute('d',walk.length?'M'+[...walk,at].map(xy).join('L'):'');
   rider.style.left=100*(at%cols)/cols+'%';rider.style.top=100/3*Math.floor(at/cols)+'%';
   tiles.forEach((b,j)=>{
    b.disabled=arrived||!adjacent[at].includes(j)||blocked.has(j);
    const goal=j===dest,here=j===at,fuel=j===fireAt&&!hot&&!arrived;
    for(const [c,on] of Object.entries({to79:goal,at79:here,fuel143:fuel,trace143:walk.includes(j),hint143:j===suggest&&!arrived}))b.classList.toggle(c,on);
    b.style.setProperty('--turn',(j===at+1?0:j===at-1?180:j>at?90:-90)+'deg');
    b.setAttribute('aria-label',label(j)+(goal?' · Giao cơm':fuel?' · Giữ nóng':here?' · Bạn ở đây':''));
    b.querySelector('.marker143').textContent=goal?String(n+1):'';
   });
   route.firstChild.textContent=(n+1)+'. '+label(dest);
   route.lastChild.innerHTML=fire+(served+Number(hot))+'/'+limit+(budget?' · '+left+' bước':'');
   give.disabled=!arrived;
   give.textContent=arrived?'Giao cơm'+(touch()?'':' · Enter'):'Tới '+label(dest);
   say(arrived?(hot?'Cơm nóng! Giao ngay.':'Giao ngay trước khi nguội.'):hot?'Đã giữ nóng · Đi tới cờ vàng.':'Ghé ô lửa để giao cơm nóng.');
   focus(arrived?give:tiles[suggest]||road.querySelector('button:enabled'));
  }
  function start(){
   const l=legs[n];left=l.budget;at=l.from;walk=[];hot=l.fireAt===null;show();
  }
  function move(j){
   if(!open()||!tiles[j]||tiles[j].disabled)return;
   begin();
   const l=legs[n];
   if(l.budget&&--left<=0&&j!==l.dest){
    slip(4);if(!open())return;
    drag=null;start();say('Hết bước · −4 giây. Đi lại nhé!');return;
   }
   if(j%cols!==at%cols)rider.firstChild.style.transform=j%cols<at%cols?'scaleX(-1)':'none';
   walk.push(at);if(walk.length>32)walk.shift();at=j;
   const fresh=at===l.fireAt&&!hot;
   if(fresh){hot=true;pulse(road,quiet)}
   sound(fresh?'pickup':'step',0,fresh?{kind:'iron',count:1}:undefined);
   show();
  }
  road.onclick=e=>{
   const b=e.target.closest('button');if(!b||b.disabled||!open())return;move(+b.dataset.work);
  };
  road.onpointerdown=e=>{
   if(!open()||!e.isPrimary||e.button!==0)return;
   const b=e.target.closest('button');
   if(!b||+b.dataset.work!==at&&b.disabled)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY};
   road.setPointerCapture(e.pointerId);move(+b.dataset.work);
  };
  road.onpointermove=e=>{
   if(e.pointerId!==drag?.id||!open()||at===legs[n].dest)return;
   // Sample long strokes as individual orthogonal moves, never through a wall.
   const r=road.getBoundingClientRect(),dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   const count=Math.ceil(Math.max(Math.abs(dx)*cols/r.width,Math.abs(dy)*3/r.height)*2);
   for(let i=1;i<=count&&drag&&open();i++){
    const col=Math.floor((drag.x+dx*i/count-r.left)*cols/r.width),row=Math.floor((drag.y+dy*i/count-r.top)*3/r.height);
    if(col>=0&&col<cols&&row>=0&&row<3)move(row*cols+col);
   }
   if(drag){drag.x=e.clientX;drag.y=e.clientY}
  };
  road.onlostpointercapture=road.onpointerup=road.onpointercancel=()=>{drag=null};
  give.onclick=()=>{
   if(!open()||at!==legs[n].dest)return;
   sound('bell');if(hot)served++;
   tiles[at].classList.add('sent79');
   n=point(receipt?'Đủ hai chữ ký':served+'/'+limit+' phần nóng',served===limit);
   if(n<limit)start();
   else {tiles[at].classList.remove('to79');route.firstChild.textContent='Giao đủ rồi!';route.lastChild.innerHTML=fire+served+'/'+limit}
  };
  bind.set(root,(k,repeat)=>{
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[k];
   if(!delta)return false;
   if(!repeat)move(at+delta);
   return true;
  });
  start();
 }
 G.QViec143=Object.freeze({open,preview,rice,key});
})();
