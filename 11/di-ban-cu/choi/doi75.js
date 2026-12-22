// A draft lives only inside this dialog. Inspection never changes a saved team.
(()=>{
 'use strict';
 const G=globalThis,doc=G.document;
 if(!doc?.defaultView||typeof G.HTMLDialogElement?.prototype?.showModal!=='function')return;
 const art=['human-idle.png','motion/dung-idle.webp','motion/linh-idle.webp',
  'duo72/thien.idle.webp','duo72/khang.idle.webp','ghost/idle.webp'];
 const names=['QUÁI! lêDUY','Dũng','Linh','Thiện Tori','Lâm Di Khang','Dacol'];
 const roles=['Dẫn đội','Hỗ trợ 1','Hỗ trợ 2'];
 const svg=path=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="'+path+'"/></svg>';
 const lock=svg('M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 14v3');
 const pin=svg('M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0');
 const arrow=svg('M3 12h18 M14 5l7 7-7 7');
 let dialog=null;
 function open({main=0,supports=[],onConfirm,onCancel,rankS=false,confirmLabel='Chốt đội'}={}){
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
  function seatButton(_,s){
   return '<button type="button" data-seat="'+s+'"><span class="seatPic75"></span>'+
    '<span><small>'+roles[s]+'</small><b></b></span></button>';
  }
  function heroButton(i){
   return '<button type="button" data-hero="'+i+'" style="--hue:'+chars[i].color+'">'+
    '<img alt="" src="'+portraitURL72(i)+'"><span>'+names[i]+'</span><i></i></button>';
  }
  const zones=api.regions.map(z=>'<section class="zone75'+(z.heroes.length>1?' wide75':'')+'">'+
   '<h3>'+pin+'<span></span></h3>'+z.heroes.map(heroButton).join('')+'</section>').join('');
  sheet.innerHTML='<div class="wrap75">'+
   '<section class="view75" aria-live="polite" aria-atomic="true">'+
    '<div class="street75" aria-hidden="true"></div><div class="spot75"><img id="doi75Figure" alt=""></div>'+
    '<div class="read75"><div class="place75">'+pin+'<span></span></div>'+
    '<h3></h3><div class="move75"></div><div class="note75"></div></div></section>'+
   '<div class="desk75">'+
    '<header><h2 id="doi75Title">Xếp đội</h2><span>Đã mở <b>'+available.length+' / '+chars.length+'</b></span>'+switcher+'</header>'+
    '<div class="seats75" role="group" aria-label="Chọn vị trí cần đổi">'+roles.map(seatButton).join('')+'</div>'+
    '<p id="doi75Guide"></p><div class="zones75">'+zones+'</div>'+
    '<footer><button type="button" id="doi75Cancel">Trở lại</button><button type="button" id="doi75Confirm"><span></span>'+arrow+'</button></footer>'+
   '</div></div>';
  const seats=[...sheet.querySelectorAll('[data-seat]')],cards=[...sheet.querySelectorAll('[data-hero]')];
  sheet.querySelectorAll('.zone75 h3 span').forEach((el,i)=>{el.textContent=api.regions[i].name});
  one('#doi75Confirm span').textContent=confirmLabel;
  const toggle=one('#doi75Aid');
  function drawToggle(){
   if(!toggle)return;
   toggle.setAttribute('aria-checked',String(aid));
   toggle.title=aid?'Đồng đội tự ra chiêu khi cần.':'Bấm nút chân dung để gọi hỗ trợ.';
  }
  drawToggle();
  let seat=0,preview=-1,finished=false;
  function show(i){
   const c=chars[i],unlocked=api.unlocked(i);
   if(preview!==i){
    preview=i;
    const pic=one('#doi75Figure');
    pic.dataset.lead=i;
    pic.src='assets/'+(i===5?G.Q444Skins?.dacolFile?.('idle')||art[i]:art[i]);
    const guest=G.Q444Skins?.currentGuest?.(i);
    if(guest&&guest!=='original'&&(guest==='en-sieu-thanh'?G.Q995Jet?.ready():G.Q444Spring?.ready(i))){
     const cv=doc.createElement('canvas');cv.width=320;cv.height=340;
     if(G.Q444Skins.rewardPreview(cv,guest))pic.src=cv.toDataURL();
    }
    const skin=['current','currentDung','currentLinh'][i];
    if(skin&&G.Q444Skins?.[skin]!=='original')G.Q444Skins?.refresh?.();
    one('.street75').dataset.scene788=i;
    one('.view75').style.setProperty('--tone',c.color);
   }
   one('.view75').classList.toggle('locked75',!unlocked);
   one('.place75 span').textContent=api.region(i);
   one('.view75 h3').textContent=c.name;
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
     b.querySelector('.seatPic75').innerHTML=empty?lock:'<img src="'+portraitURL72(member)+'" alt="">';
     b.querySelector('b').textContent=empty?'Trống':names[member];
    }
   }
   for(const b of cards){
    const j=Number(b.dataset.hero),s=team.indexOf(j),available=api.unlocked(j);
    b.classList.toggle('locked75',!available);
    b.classList.toggle('picked75',s>=0);
    b.setAttribute('aria-pressed',String(j===i));
    b.setAttribute('aria-label',chars[j].name+', '+(available?s>=0?roles[s]:'Chọn vào vị trí '+roles[seat]:'Chưa mở, xem điều kiện'));
    b.querySelector('i').innerHTML=available?(s<0?'':s===0?'Dẫn':String(s)):lock;
   }
   const first=confirmLabel==='Vào trận'&&unlocked&&i===0&&!LD.completed;
   const touch=G.U4?.touch||doc.body.classList.contains('u4touch');
   const tip=touch?'Kéo bên trái để đi. Giữ ĐÁNH. Thấy vệt đỏ thì lướt né.':'WASD di chuyển. Giữ J để đánh. Bấm K né vệt đỏ.';
   one('#doi75Guide').textContent=first?tip:available.length===1?'Chọn chân dung có khóa để xem cách mở.':
    'Chọn vị trí, rồi chọn người thay vào.';
   if(rankS&&G.QRank992){
    const ok=G.QRank992.ready(team[0]);
    one('#doi75Guide').textContent='Hạng S · '+G.QRank992.summary(team[0]);
    if(ok&&seat===0&&unlocked&&G.QRank992.pressure(team[0]))
     one('.note75').textContent=G.QRank992.pressure(team[0]);
    one('#doi75Confirm').disabled=!ok;
    one('#doi75Confirm span').textContent=ok?confirmLabel:'Đổi đội trưởng';
   }
  }
  function inspectSeat(s){
   if(s>=team.length){
    const next=[2,1,3,4,5].filter(i=>!api.unlocked(i));
    show(next[s-team.length]??next[0]);return;
   }
   seat=s;show(team[s]);
  }
  function assign(i){
   if(api.unlocked(i)){
    const other=team.indexOf(i);
    if(other>=0)team[other]=team[seat];
    team[seat]=i;
   }
   show(i);
  }
  function finish(save){
   if(finished)return;
   finished=true;
   if(sheet.open)sheet.close();
   sheet.remove();dialog=null;
   if(save){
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
