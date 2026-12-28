// A draft lives only inside this dialog. Inspection never changes a saved team.
(()=>{
 'use strict';
 const G=globalThis,doc=G.document;
 if(!doc?.defaultView||typeof G.HTMLDialogElement?.prototype?.showModal!=='function')return;

 // The tags use the same short names as loadout. The full stage name stays on the preview.
 const names=['lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'];
 const roles=['Dẫn đội','Hỗ trợ 1','Hỗ trợ 2'];
 const svg=path=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="'+path+'"/></svg>';
 const lock=svg('M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3');
 const crown=svg('M3 6l5 5 4-7 4 7 5-5-2 11H5z M6 20h12');
 const pin=svg('M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0');
 const arrow=svg('M3 12h18 M14 5l7 7-7 7');
 let dialog=null;
 function open({main=0,supports=[],onConfirm,onCancel,mission=null,rankS=false,confirmLabel='Chốt đội'}={}){
  const api=G.Q75;
  if(dialog||!api||!doc.body?.prepend)return false;
  const available=chars.map((_,i)=>i).filter(i=>api.unlocked(i));
  if(!available.length)return false;
  const team=[...new Set([main,...supports,...available].filter(i=>available.includes(i)))].slice(0,3);
  let aid=!!LD.aid;
  const switcher=team.length<2?'':'<button type="button" id="doi75Aid" role="switch" aria-label="Tự động gọi hỗ trợ">'+
   'Tự hỗ trợ <i aria-hidden="true"></i></button>';
  const sheet=doc.createElement('dialog');
  sheet.id='doi75';sheet.setAttribute('aria-labelledby','doi75Title');
  const one=q=>sheet.querySelector(q);
  if(mission)sheet.classList.add('hunt75');
  const badge=mission?'<button type="button" id="doi75Brief" aria-haspopup="dialog">Kèo '+mission.rank+' '+svg('M12 2a10 10 0 1 0 .01 0 M12 11v6 M12 7v.5')+'</button>':
   '<span>Đã mở <b>'+available.length+' / '+chars.length+'</b></span>';
  const dressButton=mission?'<button type="button" id="doi75Dress" aria-haspopup="dialog">Đổi skin</button>':'';
  function seatButton(_,s){
   return '<button type="button" data-seat="'+s+'"><span class="seatPic75"></span>'+
    '<span><small>'+roles[s]+'</small><b></b></span></button>';
  }
  // Equal-sized portrait windows use each actor's own art, including costumes.
  // An and U Nhi share one roster ID. Only the artwork alternates.
  const regions=api.regions,regionOf=i=>regions.findIndex(z=>z.heroes.includes(i));
  const findFace=i=>portraitURL72(i);
  const grid=svg('M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z');
  const left=svg('M15 4l-8 8 8 8'),right=svg('M9 4l8 8-8 8');
  const nav='<div class="area75" role="group" aria-label="Chọn khu vực">'+
   '<button type="button" id="doi75Prev" aria-label="Khu trước">'+left+'</button>'+
   '<label class="pick75"><span></span>'+svg('M6 9l6 6 6-6')+'<select id="doi75Region" aria-label="Khu vực">'+
    regions.map((z,k)=>'<option value="'+k+'">'+z.name+'</option>').join('')+'</select></label>'+
   '<button type="button" id="doi75Next" aria-label="Khu sau">'+right+'</button>'+
   '<button type="button" id="doi75All">'+grid+'Tất cả</button></div>';
  function heroButton(i){
   return '<button type="button" data-hero="'+i+'" style="--hue:'+chars[i].color+'">'+
    '<picture class="print75"><img alt="" src="'+findFace(i)+'"></picture><span>'+(i===8?'U Nhi':names[i])+'</span><i aria-hidden="true"></i></button>';
  }
  const portraits=chars.map((_,i)=>heroButton(i)).join('');
  sheet.innerHTML='<div class="wrap75">'+
   '<section class="view75" aria-live="polite" aria-atomic="true">'+
    '<div class="street75" aria-hidden="true"></div><div class="spot75"><img id="doi75Figure" alt=""></div>'+
    '<div class="read75"><div class="place75">'+pin+'<span></span></div>'+
    '<h3></h3><div class="move75"></div><div class="note75"></div></div></section>'+
   '<div class="desk75">'+
    '<header><h2 id="doi75Title">Xếp đội</h2>'+badge+switcher+'</header>'+
    '<div class="seats75" role="group" aria-label="Chọn vị trí cần đổi">'+roles.map(seatButton).join('')+'</div>'+
    '<p id="doi75Guide"></p><div class="browse75">'+nav+'<div class="zones75" role="group" aria-describedby="doi75Guide">'+portraits+'</div></div>'+
    '<footer><button type="button" id="doi75Cancel">Trở lại</button>'+dressButton+'<button type="button" id="doi75Confirm"><span></span>'+arrow+'</button></footer>'+
   '</div></div>';
  const seats=[...sheet.querySelectorAll('[data-seat]')],cards=[...sheet.querySelectorAll('[data-hero]')];
  one('#doi75Confirm span').textContent=confirmLabel;
  const toggle=one('#doi75Aid');
  function drawToggle(){
   if(!toggle)return;
   toggle.setAttribute('aria-checked',String(aid));
   toggle.title=aid?'Đồng đội tự ra chiêu khi cần.':'Bấm nút chân dung để gọi hỗ trợ.';
  }
  drawToggle();
  let seat=0,preview=-1,finished=false,leadAssigned=false;
  const eye=!!G.Q25Hero?.enabled?.();
  const zone=one('.zones75'),picker=one('#doi75Region'),all=one('#doi75All');
  let area=-1,overview=false,second=false;
  const clip=G.QTeamMotion1403;
  function portrait(box,i){
   if(!clip?.icon||!box)return;
   const cv=doc.createElement('canvas');
   cv.width=cv.height=box.classList.contains('seatPic75')?128:256;
   cv.setAttribute('aria-hidden','true');box.append(cv);
   const paint=()=>{
    if(finished||!box.contains(cv))return true;
    const an=i===8&&second;
    if(!clip.icon(cv,i,an))return false;
    cv.dataset.face=i===8?(an?'an':'unhi'):String(i);
    box.classList.add('ink75');return true;
   };
   if(!paint())clip.ready?.then(paint);
  }
  function half(an){
   if(second===an||finished)return;
   second=an;
   cards[8].querySelector('span').textContent=an?'An':'U Nhi';
   for(const cv of sheet.querySelectorAll('[data-hero="8"] canvas,[data-member="8"] canvas')){
    if(clip.icon(cv,8,an))cv.dataset.face=an?'an':'unhi';
   }
  }
  function layout(k){
   area=k;picker.value=String(k);
   const z=regions[k],ids=overview?cards.map((_,i)=>i):z.heroes;
   one('.pick75 span').textContent=overview?'Chọn khu':z.name+'　'+(k+1)+'/'+regions.length;
   all.setAttribute('aria-pressed',String(overview));
   zone.setAttribute('aria-label',overview?'Tất cả đồng đội':z.name);
   zone.classList.toggle('all75',overview);
   for(const [i,b] of cards.entries())b.hidden=!ids.includes(i);
   for(const id of ids)zone.append(cards[id]);
   if(overview)picker.selectedIndex=-1;
  }
  function browse(k){
   overview=false;
   k=(k+regions.length)%regions.length;
   const ids=regions[k].heroes;
   layout(k);
   show(ids.includes(preview)?preview:ids.find(i=>api.unlocked(i))??ids[0]);
  }
  picker.onchange=()=>browse(+picker.value);
  for(const [i,b] of cards.entries())portrait(b.querySelector('picture'),i);

  function show(i){
   const c=chars[i],unlocked=api.unlocked(i);
   if(!overview&&area!==regionOf(i))layout(regionOf(i));
   if(preview!==i){
    preview=i;
    const pic=one('#doi75Figure');
    pic.dataset.lead=i;
    pic.style.setProperty('--stand16',QPortrait1421.scale(i));
    pic.src=QPortrait1421.stand(i);
    const guest=i>=3&&G.Q16Skins?G.Q16Skins.current(i):G.Q444Skins?.currentGuest?.(i);
    if(guest&&guest!=='original'&&(G.Q16Skins||(guest==='en-sieu-thanh'?G.Q995Jet?.ready():G.Q444Spring?.ready(i)))){
     const cv=doc.createElement('canvas');cv.width=320;cv.height=340;
     if(G.Q16Skins){
      const paint=()=>{if(preview===i&&G.Q16Skins.current(i)===guest&&G.Q16Skins.preview(cv,guest))pic.src=cv.toDataURL()};
      G.Q16Skins.ready.then(paint);
     }else if(G.Q444Skins.rewardPreview(cv,guest))pic.src=cv.toDataURL();
    }
    const skin=['current','currentDung','currentLinh'][i];
    if(skin&&G.Q444Skins?.[skin]!=='original')G.Q444Skins?.refresh?.();
    // The roster pages split Xuân Về in two. Look up the member, never the
    // page index, so a seat, a region and the full roster use the same room.
    const room=QRooms1392.pages.find(p=>p.heroes.includes(i));
    const street=one('.street75');
    street.dataset.scene788=i;
    street.dataset.room=room.id;
    const url=room.image+(room.image.startsWith('assets/')?'?v=1402':'');
    sheet.style.setProperty('--wall75','url("'+url+'")');
    one('.view75').style.setProperty('--tone',c.color);
    half(false);clip?.show(sheet,i,half);
   }
   one('.view75').classList.toggle('locked75',!unlocked);
   one('.place75 span').textContent=api.region(i);
   const line=one('.place75');
   line.querySelector('.try27')?.remove();
   if(i>=6){
    const trial=doc.createElement('button');trial.type='button';trial.className='try27';
    trial.textContent='Đấu thử';trial.setAttribute('aria-label','Đấu thử '+c.name);
    trial.onclick=e=>{e.stopPropagation();G.Q27Team.trial(i,trial)};
    line.append(trial)
   }
   one('.view75').dataset.epic=i>=8?'yes':'no';
   one('.view75 h3').textContent=c.name;
   if(i===7){
    one('.view75 h3').innerHTML='BRING<wbr>HEAVEN<wbr>TOYOU';
    const cm=doc.createElement('small');cm.textContent='  '+c.height;cm.style.cssText='font:normal .62em/1 BangDo444,sans-serif;color:#9fe9ce';one('.view75 h3').append(cm)
   }
   one('.move75').textContent=unlocked?c.role:api.condition(i);
   const roleNote=seat===0?'Tiến hóa  ·  '+c.evolution:'Hỗ trợ  ·  '+c.support;
   one('.note75').textContent=unlocked?roleNote:'Chưa mở  ·  '+api.progress(i);
   for(const [s,b] of seats.entries()){
    const member=team[s],empty=member==null;
    b.classList.toggle('empty75',empty);
    b.setAttribute('aria-pressed',String(s===seat));
    b.setAttribute('aria-label',roles[s]+', '+(empty?'Còn trống, xem cách mở đồng đội':chars[member].name));
    if(b.dataset.member!==String(member)){
     b.dataset.member=String(member);
     const box=b.querySelector('.seatPic75');box.classList.remove('ink75');
     const old=box.querySelector('canvas');if(old)G.Q37Nha?.(old);
     box.innerHTML=empty?lock:'<img src="'+findFace(member)+'" alt="">';
     if(!empty)portrait(box,member);
     b.querySelector('b').textContent=empty?'Trống':names[member];
    }
   }
   for(const b of cards){
    const j=Number(b.dataset.hero),s=team.indexOf(j),available=api.unlocked(j);
    b.classList.toggle('locked75',!available);
    b.classList.toggle('picked75',s>=0);
    b.setAttribute('aria-pressed',String(j===i));
    b.setAttribute('aria-label',chars[j].name+', '+(available?s>=0?roles[s]:'Chọn vào vị trí '+roles[seat]:'Chưa mở, xem điều kiện'));
    b.querySelector('i').innerHTML=available?(s<0?'':s===0?crown:String(s)):lock;
   }
   const first=confirmLabel==='Vào trận'&&unlocked&&i===0&&!LD.completed;
   const touch=G.U4?.touch||doc.body.classList.contains('u4touch');
   const tip=touch?'Kéo bên trái để đi. Giữ ĐÁNH. Thấy vệt đỏ thì lướt né.':'WASD di chuyển. Giữ J để đánh. Bấm K né vệt đỏ.';
   one('#doi75Guide').textContent=first?tip:available.length===1?'Chọn chân dung có khóa để xem cách mở.':
    'Chọn vị trí, rồi chọn người thay vào.';
   if(mission){
    const dress=one('#doi75Dress');
    dress.disabled=!unlocked;
    dress.setAttribute('aria-label',(unlocked?'Đổi skin · ':'Chưa mở · ')+c.name);
    one('#doi75Guide').textContent='✚ Cứu thương ×1 · '+mission.title;
    if(mission.loss68)one('#doi75Guide').textContent+=' · Thua mất tối đa '+mission.loss68+' xu';
   }
   if(eye&&!leadAssigned&&!rankS)one('#doi75Guide').textContent='Mắt Xanh đang dẫn kèo săn. Chọn người dẫn để đổi lại.';
   if(rankS&&G.QRank992){
    const ok=G.QRank992.ready(team[0]);
    one('#doi75Guide').textContent='Hạng S · '+G.QRank992.summary(team[0]);
    if(ok&&seat===0&&unlocked&&G.QRank992.pressure(team[0]))
     one('.note75').textContent=G.QRank992.pressure(team[0]);
    one('#doi75Confirm').disabled=!ok;
    one('#doi75Confirm span').textContent=ok?confirmLabel:'Đổi đội trưởng';
   }
  }
  // Keep the original dossier optional. No re-roll, second voice line,
  // reservation, or mutation of the selected captain while reading it.
  function details(){
   const info=doc.createElement('dialog');
   info.id='dossier75';info.setAttribute('aria-labelledby','dossier75Title');
   const add=(tag,copy)=>{
    const elem=doc.createElement(tag);elem.textContent=copy;info.append(elem);return elem;
   };
   add('h2',mission.rank+' · '+mission.title).id='dossier75Title';
   add('strong',ldObjective(mission).map(t=>t.label+' × '+t.need).join(' · '));
   add('p','✚ Túi cứu thương miễn phí · '+LD_GEARS.medkit.desc);
   if(mode==='brief'){
    const dossier=doc.getElementById('dialog');
    for(const n of dossier.querySelectorAll('.payout60,.pin1393,.terms68,.style792,.radio60,.file60 p')){
     const line=n.matches('.style792')?Array.from(n.children,t=>t.textContent).join(' · '):n.textContent;
     if(line.trim())add('p',line.trim());
    }
   }
   const back=add('button','Trở lại xếp đội');
   back.type='button';back.onclick=()=>info.close();
   info.addEventListener('close',()=>info.remove(),{once:true});
   doc.body.prepend(info);info.showModal();info.scrollTop=0;
  }
  function dress(){
   const wardrobe=doc.getElementById('skin444');
   if(!wardrobe||wardrobe.open||!api.unlocked(preview))return;
   const worn=i=>G.Q16Skins?.current(i);
   const before=chars.map((_,i)=>worn(i));
   G.Q444Skins.open(preview);
   if(!wardrobe.open)return;
   wardrobe.addEventListener('close',()=>{
    if(finished||!sheet.open)return;
    // The wardrobe can switch actors. Refresh both the region and the
    // draft, including seats whose saved role hasn't changed.
    for(const [i,old] of before.entries()){
     if(worn(i)===old)continue;
     const box=cards[i].querySelector('picture');
     box.querySelector('img').src=findFace(i);
     const cv=box.querySelector('canvas');
     if(cv)clip?.icon(cv,i);
     const b=seats.find(b=>b.dataset.member===String(i));
     if(b)delete b.dataset.member;
    }
    const i=preview;preview=-1;show(i);
    one('#doi75Dress').focus({preventScroll:true});
   },{once:true});
  }
  function inspectSeat(s){
   if(s>=team.length){
    const next=api.order.filter(i=>!api.unlocked(i));
    show(next[s-team.length]??next[0]);return;
   }
   seat=s;show(team[s]);
  }
  function assign(i){
   if(api.unlocked(i)){
    const other=team.indexOf(i);
    if(seat===0||other===0)leadAssigned=true;
    if(other>=0)team[other]=team[seat];
    team[seat]=i;
   }
   show(i);
  }
  function finish(save){
   if(finished)return;
   finished=true;
   G.QTeamMotion1403?.stop(sheet);
   for(const cv of sheet.querySelectorAll('.print75 canvas,.seatPic75 canvas'))G.Q37Nha?.(cv);
   if(sheet.open)sheet.close();
   sheet.remove();dialog=null;
   if(save){
    if(eye&&leadAssigned)G.Q25Hero.enable(false);
    if(toggle)LD.aid=aid;
    onConfirm?.(team[0],team.slice(1));
   }
   else onCancel?.();
  }
  sheet.addEventListener('click',e=>{
   const b=e.target.closest?.('button');if(!b)return;
   if(b===toggle){aid=!aid;drawToggle();return}
   if(b.id==='doi75Confirm'){finish(true);return}
   if(b.id==='doi75Cancel'){finish(false);return}
   G.Q59Sound?.play('leaf');
   if(b.id==='doi75Dress'){dress();return}
   if(b.id==='doi75Brief'){details();return}
   if(b.id==='doi75Prev'){browse(area-1);return}
   if(b.id==='doi75Next'){browse(area+1);return}
   if(b===all){overview=!overview;layout(regionOf(preview));return}
   if(b.dataset.seat!=null)inspectSeat(Number(b.dataset.seat));
   else if(b.dataset.hero!=null)assign(Number(b.dataset.hero));
  });
  // The existing keyboard router owns arrows, Tab, Enter and Escape. It closes
  // the first open dialog directly, including when the island is underneath.
  sheet.addEventListener('close',()=>finish(false),{once:true});
  doc.body.prepend(sheet);dialog=sheet;
  show(team[0]);sheet.showModal();(one('#doi75Confirm').disabled?seats[0]:one('#doi75Confirm')).focus({preventScroll:true});
  return true;
 }
 G.Q75Team=Object.freeze({open,get active(){return !!dialog?.open}});
})();
