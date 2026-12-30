// Districts own locations. Save data only uses permanent hero IDs, never a district index.
function showRoster72(d){
 const api=globalThis.Q75;
 const ready=i=>!api||api.unlocked(i);
 const zones=QRooms1392.pages;
 const form=duyForm994(0);
 const cost=(form?.name||'Hóa quái')+(form?' tốn 12 HP.':' tốn máu.');
 const bio=[
  ['QUÁI! lêDUY','Cận chiến',form?.sixArms?cost+' Ra chiêu để hiện sáu tay.':'Đánh thường tự áp sát. '+cost],
  ['Dũng','Nhiếp ảnh','Dị thể triệu hồi hạ địch giúp Dũng hồi 12 HP.'],
  ['Linh','Cung thủ','Giữ cự ly. Đổi tinh thể để cứu đội.'],
  ['Thiện Tori','Thầy giáo','Phi dao đánh dấu. Ẩn mình rồi Xuyên ảnh.'],
  ['Lâm Di Khang','Pháp sư · Cống Ngầm','Thả thiêu thân. Lên đèn, gọi xác.'],
  ['Dacol','Ghost Star · Quận 222','Ngưng bắn 1,5 giây để nhân đôi sát thương. Tích dấu rồi Siết Bóng.'],
  ['Bé Hồng','Pháp sư · Chợ Mù','Chừa chỗ rồi về ghế khi đèn thứ tư sáng để cắn thêm một lần.'],
  ['BRINGHEAVENTOYOU','Producer · Phỉ Thúy','Đánh đúng nhịp. Bấm L để tung cánh, bay bốn phách.'],
  ['An & U Nhi','XUÂNVỀ · Tarot','U Nhi phóng bài, Q đổi sang An. Nhấn L để phối hợp Director’s Cut.'],
  ['Giấc Mơ Có Thật','Slime ngoài hành tinh','U gọi sao băng. Q thoát xác bắn tia, đổi L từ Mưa sao băng thành Đảo trọng lực.']
 ];

 const svg=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+path+'"/></svg>';
 const flare=svg('M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z');
 function card(i){
  return '<button class="heroCard unit72'+(ready(i)?'':' seal75')+'" type="button" id="pick'+i+'" aria-label="'+chars[i].name+(ready(i)?'':' · Chưa mở · '+api.condition(i))+'" style="--hero:'+chars[i].color+'"><img alt="" src="'+portraitURL72(i)+'"><strong>'+(i===7?'HEAVEN':i===9?'Giấc Mơ':bio[i][0])+'</strong>'+svg('M4 12l5 5L20 6')+'</button>';
 }
 function zone(z){
  return '<section class="zone72" id="zone72-'+z.id+'">'+z.heroes.map(card).join('')+'</section>';
 }
 d.innerHTML='<div class="roster72"><div class="map72"><h2>Chọn đội</h2>'+
   zones.map(zone).join('')+'<div class="kit1392" aria-label="Bộ chiêu"></div>'+
  '</div><section class="stage72" id="stage72" aria-label="Người dẫn đội">'+
   '<div id="set72"></div><div id="actor72"></div>'+
   '<div class="read72" aria-live="polite" aria-atomic="true" id="read72"></div>'+
   '<button type="button" id="dacolSkin72" hidden aria-label="Chọn trang phục Dacol">'+svg('M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3c-1 4-7 4-8 0Z')+'<span>Trang phục</span></button>'+
   '<button type="button" id="form72">'+flare+'<span id="formLabel72"></span></button>'+
  '</section><div class="selectActions"><button class="secondary" id="backSelect">Trụ sở</button><button class="primary" id="enterHero">Chọn hợp đồng'+svg('M4 12h16m-7-7 7 7-7 7')+'</button></div></div>';
 QPortrait1421.fitPicker(d.querySelector('.map72'));
 const showZone=QRooms1392.mount(d.querySelector('.map72'),'map',72,[...d.querySelectorAll('.zone72')],choose);
 let evolved=false,shown=chosen;
 // Display the same two slots as the skill book. Show the second skill
 // even before the player buys it, and retain its locked state.
 function loadout(){
  const G=globalThis,marks=G.QGlyph1392,book=G.Q18Book,combat=G.Q82Combat;
  const strip=d.querySelector('.kit1392');
  if(!marks||!book||!combat||!strip)return;
  const form=shown===8?'an':'spirit',alt=shown>=8&&evolved?G.QEpicFight.book(form):null;
  strip.replaceChildren();
  function slot(key,label){
   const el=document.createElement('div'),art=document.createElement('i'),text=document.createElement('span');
   const hot=document.createElement('b');hot.textContent=key.toUpperCase();
   text.textContent=label;el.append(art,hot,text);strip.append(el);
   art.innerHTML=marks.icon(shown,key,evolved);
   return {art,b:el};
  }
  for(const [j,key] of ['u','i'].entries()){
   const sample=combat.sample(shown,j),look=book.id(shown,j);
   const label=sample?.name||alt?.[j].name||book.name(shown,j);
   const part=slot(key,label);
   if(sample)part.art.innerHTML=G.Q59Verbs.glyph(sample.sample);
   else if(look!=='original')G.Q59Verbs.icon?.(part,'@'+shown+'|'+look+'|'+j);
   else if(combat.cycle(shown,j))part.art.innerHTML=marks.icon(shown,'u',evolved);
   if(j&&!G.Q82.hasSecond(shown)){
    part.b.classList.add('sealed1392');
    part.b.title=label+' · Mở tại Xưởng Sắt';
    part.b.setAttribute('aria-label',part.b.title);
   }
  }
  if(shown>=7)slot('l',shown===7?'Flow State':shown===8?'Director’s Cut':evolved?'Đảo trọng lực':'Mưa sao băng');
 }
 function preview(){
  loadout();
  const c=chars[shown];
  $('dacolSkin72').hidden=shown<3||shown<6&&!ready(shown);
  $('dacolSkin72').querySelector('svg').style.display=shown>=6?'none':'';
  $('dacolSkin72').querySelector('span').textContent=shown>=6?'Đấu thử':'Trang phục';
  $('dacolSkin72').setAttribute('aria-label',(shown>=6?'Đấu thử ':'Chọn trang phục ')+c.name);
  const img=QPortrait1421.stand(shown,evolved);
  $('actor72').innerHTML='<img alt="" id="figure72" data-lead="'+(evolved?'evo':shown)+'" src="'+img+'">';
  const guest=globalThis.Q16Skins?Q16Skins.current(shown):globalThis.Q444Skins?.currentGuest?.(shown);
  if(evolved&&shown===1&&guest==='original'&&globalThis.Q15Team){
   const figure=$('figure72');
   const paint=()=>{
    if(!figure.isConnected||!evolved||shown!==1||Q16Skins.current(1)!=='original')return;
    const cv=document.createElement('canvas');cv.width=340;cv.height=320;
    const c=cv.getContext('2d');c.translate(158,308);
    if(Q15Team.draw(c,{i:1,evo:true,skin:'original',height:296,still:true,move:'idle'}))figure.src=cv.toDataURL();
   };
   Q15Team.ready.then(paint);
  }
  if(guest&&guest!=='original'){
   const canvas=document.createElement('canvas');canvas.width=340;canvas.height=320;
   canvas.id='figure72';canvas.dataset.lead=evolved?'evo':shown;
   $('actor72').replaceChildren(canvas);
   globalThis.Q444Skins.rewardPreview(canvas,guest,evolved);
  }
  if(!globalThis.Q16Skins&&evolved&&(shown===0||shown===2)){
   const api=globalThis.Q444Skins,skin=shown===0?api?.current:api?.currentLinh;
   if((shown===0&&skin&&skin!=='original')||skin==='trang-non'){
    const canvas=document.createElement('canvas');canvas.width=300;canvas.height=320;
    canvas.id='figure72';canvas.dataset.lead='evo';
    api.rewardPreview(canvas,skin,true);$('actor72').replaceChildren(canvas);
   }
  }
  $('stage72').classList.toggle('evolution72',evolved);
  $('formLabel72').textContent=shown===8?(evolved?'Xem U Nhi':'Xem An'):shown===9&&!evolved?'Xem Tâm Linh':evolved?'Về dạng thường':'Xem '+(duyForm994(shown)?.name.toLowerCase()||'tiến hóa');
  $('form72').setAttribute('aria-pressed',String(evolved));
  const tile=$('pick8');if(tile){const an=shown===8&&evolved;tile.querySelector('img').src=QPortrait1421.icon(8,an);tile.querySelector('strong').textContent=an?'An':'U Nhi'}
  $('job72').textContent=evolved?c.evolution:bio[shown][1];
  if(!evolved&&shown<3)globalThis.Q444Skins?.refresh?.();
  // Use the intact, native-resolution pose. The combat rig is segmented
  // for small, moving sprites and can split the hands at portrait size.
  $('figure72').draggable=false;
  $('actor72').style.setProperty('--stand16',QPortrait1421.scale(shown,evolved));
  const wide=shown===2||(shown<2&&$('figure72').nodeName==='CANVAS');
  $('stage72').classList.toggle('widePose72',wide);
  if(wide||shown===9){
   const stats=$('read72').querySelector('.stats72');
   stats.textContent=stats.textContent.replaceAll('　','\n');
  }
  if(shown===8||shown===9){
   const cm=globalThis.QTiLe999.cm(shown,evolved);
   $('job72').textContent=(shown===8?(evolved?'An':'U Nhi'):(evolved?'Tâm linh':'Slime'))+' · '+Math.floor(cm/100)+'m'+String(cm%100).padStart(2,'0');
  }
 }
 function choose(i){
  shown=i;evolved=false;
  $("stage72").dataset.id1392=i;
  const canPlay=ready(i);
  if(canPlay)chosen=i;
  $('stage72').classList.toggle('preview75',!canPlay);
  $('enterHero').disabled=!canPlay;
  const practice=$('tap59start');if(practice)practice.disabled=!canPlay;
  const c=chars[i],z=zones.find(a=>a.heroes.includes(i)),lv=LD.upgrades[i]||0;
  showZone(i);
  for(const a of zones){
   $('zone72-'+a.id).classList.toggle('here72',z===a);
   for(const j of a.heroes){
    $('pick'+j).classList.toggle('chosen',i===j);
    $('pick'+j).setAttribute('aria-pressed',String(i===j));
   }
  }
  $('stage72').style.setProperty('--glow72',c.color);
  $('set72').dataset.scene788=i;
  $('read72').innerHTML='<div id="job72"></div><div class="name72">'+(i===7?'BRING<wbr>HEAVEN<wbr>TOYOU':c.name)+'</div>'+
   '<div class="stats72">'+(i===7?c.height+'　':'')+(globalThis.Q999?.hpAt(i)??(c.hp+7*lv))+' HP　'+(globalThis.Q999?.atkAt(i)??(c.atk+2*lv))+' ATK　'+c.speed+' SPD</div>'+
   '<div class="move72">'+(canPlay?bio[i][2]:api.condition(i))+'</div>'+
   (canPlay?'<div class="mates72"><button id="bench75" type="button" aria-label="Xếp đội và hỗ trợ">Xếp đội ›</button>'+
    crew72(i).map(j=>'<img src="'+portraitURL72(j)+'" alt="'+chars[j].name+'" title="'+chars[j].name+' · '+chars[j].support+'">').join('')+
    '<i aria-hidden="true"></i>'.repeat(Math.max(0,2-crew72(i).length))+'</div>':
    '<div class="mates72"><strong class="target75">'+api.progress(i)+'</strong></div>');
  if(canPlay&&api)$('bench75').onclick=()=>api.openTeam();
  preview();
 }
 for(const z of zones){
  for(const i of z.heroes)$('pick'+i).onclick=()=>choose(i);
 }
 $('dacolSkin72').onclick=()=>shown>=6?globalThis.Q27Team.trial(shown,$('dacolSkin72')):globalThis.Q444Skins.open(shown);
 $('dacolSkin72').refreshPreview=()=>{
  if(mode!=='select'||!$('actor72'))return;
  preview();
  const crew=crew72(shown);
  $('read72').querySelectorAll('.mates72 img').forEach((pic,n)=>{
   if(crew[n]!=null)pic.src=portraitURL72(crew[n])
  });
 };
 $('form72').onclick=()=>{evolved=!evolved;preview();if(evolved)globalThis.Q59Sound?.play('evolve',shown)};
 $('backSelect').onclick=ldHQ;
 $('enterHero').onclick=()=>{if(ready(shown))ldBoard(true)};
 choose(ready(chosen)?chosen:0);
}
