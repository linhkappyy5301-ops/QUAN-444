// Districts own locations. Save data only uses permanent hero IDs, never a district index.
const regions72=[
 {name:'Quận 444',zones:[
  {id:0,title:'Trụ sở Xuân Về',image:'ban71/z0a.webp',heroes:[0,1,2]},
  {id:1,title:'Chợ Mới',image:'ban71/z2a.webp',heroes:[3]}
 ]},
 {name:'Ngoài Quận 444',zones:[
  {id:2,title:'Cống ngầm',sub:'Vùng hoang vắng',image:'film69/b3.webp',heroes:[4]},
  {id:3,title:'Thủ Thiêm',sub:'Quận 2',image:'ghost/thuthiem.webp',heroes:[5]}
 ]}
];
function showRoster72(d){
 const api=globalThis.Q75;
 const ready=i=>!api||api.unlocked(i);
 const zones=regions72.flatMap(r=>r.zones);
 const bio=[
  ['Lê Duy','Cận chiến','Đánh thường tự áp sát. Hóa quái tốn máu.'],
  ['Dũng','Nhiếp ảnh','Dị thể triệu hồi hạ địch giúp Dũng hồi 12 HP.'],
  ['Linh','Cung thủ','Giữ cự ly. Đổi tinh thể để cứu đội.'],
  ['Thiện Tori','Thầy giáo','Phi dao đánh dấu. Ẩn mình rồi Xuyên ảnh.'],
  ['Lâm Di Khang','Pháp sư B3','Thả thiêu thân. Lên đèn, gọi xác.'],
  ['Dacol','Ghost Star · Quận 2','Ngưng bắn 1,5 giây để nhân đôi sát thương. Tích dấu rồi Siết Bóng.']
 ];
 const base=['human-idle.png','motion/dung-idle.webp','motion/linh-idle.webp','duo72/thien.idle.webp','duo72/khang.idle.webp','ghost/idle.webp'];
 const svg=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+path+'"/></svg>';
 const pin=svg('M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0');
 const flare=svg('M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z');
 function card(i){
  return '<button class="heroCard unit72'+(ready(i)?'':' seal75')+'" type="button" id="pick'+i+'" aria-label="'+chars[i].name+(ready(i)?'':' · Chưa mở · '+api.condition(i))+'" style="--hero:'+chars[i].color+'"><img alt="" src="'+portraitURL72(i)+'"><strong>'+bio[i][0]+'</strong>'+svg('M4 12l5 5L20 6')+'</button>';
 }
 function zone(z){
  return '<div class="zone72 '+(z.heroes.length===1?'solo72':'trio72')+'" id="zone72-'+z.id+'"><button type="button" class="area72" id="area72-'+z.id+'">'+pin+'<span>'+z.title+(z.sub?'<small>'+z.sub+'</small>':'')+'</span></button>'+z.heroes.map(card).join('')+'</div>';
 }
 d.innerHTML='<div class="roster72"><div class="map72"><h2>Chọn đội</h2>'+
   regions72.map(r=>'<section class="region72" aria-label="'+r.name+'"><div class="line72">'+r.name+'</div>'+r.zones.map(zone).join('')+'</section>').join('')+
  '</div><section class="stage72" id="stage72" aria-label="Người dẫn đội">'+
   '<div id="set72"></div><div id="actor72"></div>'+
   '<div class="read72" aria-live="polite" aria-atomic="true" id="read72"></div>'+
   '<button type="button" id="dacolSkin72" hidden aria-label="Chọn trang phục Dacol">'+svg('M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3c-1 4-7 4-8 0Z')+'<span>Trang phục</span></button>'+
   '<button type="button" id="form72">'+flare+'<span id="formLabel72"></span></button>'+
  '</section><div class="selectActions"><button class="secondary" id="backSelect">Về menu</button><button class="primary" id="enterHero">Chọn hợp đồng'+svg('M4 12h16m-7-7 7 7-7 7')+'</button></div></div>';
 const remembered=new Map();
 let evolved=false,shown=chosen;
 function preview(){
  const c=chars[shown];
  $('dacolSkin72').hidden=shown!==5||!ready(shown);
  const img=shown===5?'assets/'+globalThis.Q444Skins.dacolFile(evolved?'evolve':'idle'):evolved?(hunterArt74[c.evo]||'assets/'+(shown<3?c.evo+'.png':'duo72/'+c.evo+'.webp')):'assets/'+base[shown];
  $('actor72').innerHTML='<img alt="" id="figure72" data-lead="'+(evolved?'evo':shown)+'" src="'+img+'">';
  $('stage72').classList.toggle('evolution72',evolved);
  $('formLabel72').textContent=evolved?'Về dạng thường':'Xem tiến hóa';
  $('form72').setAttribute('aria-pressed',String(evolved));
  $('job72').textContent=evolved?c.evolution:bio[shown][1];
  if(!evolved&&shown<3)globalThis.Q444Skins?.refresh?.();
  stageActor73(shown,evolved);
 }
 function choose(i){
  shown=i;evolved=false;
  const canPlay=ready(i);
  if(canPlay)chosen=i;
  $('stage72').classList.toggle('preview75',!canPlay);
  $('enterHero').disabled=!canPlay;
  const practice=$('tap59start');if(practice)practice.disabled=!canPlay;
  const c=chars[i],z=zones.find(a=>a.heroes.includes(i)),lv=LD.upgrades[i]||0;
  remembered.set(z.id,i);
  for(const a of zones){
   $('zone72-'+a.id).classList.toggle('here72',z===a);
   $('area72-'+a.id).setAttribute('aria-pressed',String(z===a));
   for(const j of a.heroes){
    $('pick'+j).classList.toggle('chosen',i===j);
    $('pick'+j).setAttribute('aria-pressed',String(i===j));
   }
  }
  $('stage72').style.setProperty('--glow72',c.color);
  $('set72').style.backgroundImage='url("assets/'+z.image+'")';
  $('read72').innerHTML='<div id="job72"></div><div class="name72">'+c.name+'</div>'+
   '<div class="stats72">'+(c.hp+7*lv)+' HP　'+(c.atk+2*lv)+' ATK　'+c.speed+' SPD</div>'+
   '<div class="move72">'+(canPlay?bio[i][2]:api.condition(i))+'</div>'+
   (canPlay?'<div class="mates72"><button id="bench75" type="button" aria-label="Xếp đội và hỗ trợ">Xếp đội ›</button>'+
    crew72(i).map(j=>'<img src="'+portraitURL72(j)+'" alt="'+chars[j].name+'" title="'+chars[j].name+' · '+chars[j].support+'">').join('')+
    '<i aria-hidden="true"></i>'.repeat(Math.max(0,2-crew72(i).length))+'</div>':
    '<div class="mates72"><strong class="target75">'+api.progress(i)+'</strong></div>');
  if(canPlay&&api)$('bench75').onclick=()=>api.openTeam();
  preview();
 }
 for(const z of zones){
  $('area72-'+z.id).onclick=()=>choose(remembered.get(z.id)??z.heroes[0]);
  for(const i of z.heroes)$('pick'+i).onclick=()=>choose(i);
 }
 $('dacolSkin72').onclick=()=>globalThis.Q444Skins.open('dacol');
 $('dacolSkin72').refreshPreview=()=>{if(mode==='select'&&shown===5)preview()};
 $('form72').onclick=()=>{evolved=!evolved;preview();if(evolved)globalThis.Q59Sound?.play('evolve',shown)};
 $('backSelect').onclick=menu;
 $('enterHero').onclick=()=>{if(ready(shown))ldBoard(true)};
 choose(ready(chosen)?chosen:0);
}

// The same joint and prop animation as the street. Keep the source poster
// visible through loading, reduced motion, and the original costume atlas.
function stageActor73(i,evo){
 const G=globalThis,box=$('actor72'),photo=$('figure72');
 const skin=['current','currentDung','currentLinh'][i];
 if(!box.isConnected||!G.Q73Rig||G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches||
    (!evo&&skin&&(G.Q444Skins?.[skin]||'original')!=='original'))return;
 const cv=document.createElement('canvas'),pen=cv.getContext('2d');
 if(!pen)return;
 cv.id='stageActor73';cv.setAttribute('aria-hidden','true');box.appendChild(cv);
 const bird=i===3&&evo;
 let start=0,shown=false,last=-100,w=0,h=0;
 function draw(t){
  if(mode!=='select'||!cv.isConnected)return;
  if(document.hidden||t-last<40){requestAnimationFrame(draw);return}
  last=t;
  const W=box.clientWidth,H=box.clientHeight;
  if(W&&H){
   if(w!==W||h!==H){
    w=W;h=H;
    const ratio=Math.min(2,G.devicePixelRatio||1,820/Math.max(w,h));
    cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);
   }
   const time=shown?(t-start)/1000:0;
   const aim=evo&&time<.64;
   const height=Math.min(h*(evo?.856:.945),w/(evo?[.81,1.02,1.45,2.53,1.36,1.12][i]:[.64,.92,.97,.71,1.02,.72][i]));
   pen.setTransform(cv.width/w,0,0,cv.height/h,0,0);pen.clearRect(0,0,w,h);
   pen.save();
   pen.translate(w*(bird?.565:i===4?.53:i===2?.508:.5),bird?h*.53+34*height/51:h*.983);
   const ok=G.Q73Rig.draw(pen,{i,evo,face:1,dx:1,dy:0,move:aim?'evolve':'idle',time,progress:aim?time/.64:0,height});
   pen.restore();
   if(ok&&!shown){shown=true;start=t;photo.style.visibility='hidden';cv.classList.add('lit73')}
   if(!ok&&!shown&&photo.complete&&photo.naturalWidth===0)return;
  }
  requestAnimationFrame(draw);
 }
 requestAnimationFrame(draw);
}
