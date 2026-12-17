// Districts own locations. Save data only uses permanent hero IDs, never a district index.
const regions72=[
 {name:'Quận 444',zones:[
  {id:0,title:'Trụ sở Xuân Về',image:'ban71/z0a.webp',heroes:[0,1,2]},
  {id:1,title:'Chợ Mối',image:'ban71/z2a.webp',heroes:[3]}
 ]},
 {name:'Ngoài Quận 444',zones:[
  {id:2,title:'Cống ngầm',sub:'Vùng hoang vắng',image:'film69/b3.webp',heroes:[4]}
 ]}
];
function showRoster72(d){
 const zones=regions72.flatMap(r=>r.zones);
 const bio=[
  ['Lê Duy','Cận chiến','Lao vô cào. Hóa quái tốn máu.'],
  ['Dũng','Nhiếp ảnh','Sáu tấm phim. Gọi quái đã quét.'],
  ['Linh','Cung thủ','Giữ cự ly. Đổi tinh thể để cứu đội.'],
  ['Thiện Tori','Thầy giáo','Phi dao đánh dấu. Ẩn mình rồi Xuyên ảnh.'],
  ['Lâm Di Khang','Nhà khoa học','Thả thiêu thân. Lên đèn, gọi xác.']
 ];
 const base=['human-idle.png','motion/dung-idle.webp','motion/linh-idle.webp','duo72/thien.idle.webp','duo72/khang.idle.webp'];
 const svg=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+path+'"/></svg>';
 const pin=svg('M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0');
 const flare=svg('M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z');
 function card(i){
  return '<button class="heroCard unit72" type="button" id="pick'+i+'" aria-label="'+chars[i].name+'" style="--hero:'+chars[i].color+'"><img alt="" src="'+portraitURL72(i)+'"><strong>'+bio[i][0]+'</strong>'+svg('M4 12l5 5L20 6')+'</button>';
 }
 function zone(z){
  return '<div class="zone72 '+(z.heroes.length===1?'solo72':'trio72')+'" id="zone72-'+z.id+'"><button type="button" class="area72" id="area72-'+z.id+'">'+pin+'<span>'+z.title+(z.sub?'<small>'+z.sub+'</small>':'')+'</span></button>'+z.heroes.map(card).join('')+'</div>';
 }
 d.innerHTML='<div class="roster72"><div class="map72"><h2>Chọn đội</h2>'+
   regions72.map(r=>'<section class="region72" aria-label="'+r.name+'"><div class="line72">'+r.name+'</div>'+r.zones.map(zone).join('')+'</section>').join('')+
  '</div><section class="stage72" id="stage72" aria-label="Người dẫn đội">'+
   '<div id="set72"></div><div id="actor72"></div>'+
   '<div class="read72" aria-live="polite" aria-atomic="true" id="read72"></div>'+
   '<button type="button" id="form72">'+flare+'<span id="formLabel72"></span></button>'+
  '</section><div class="selectActions"><button class="secondary" id="backSelect">Về menu</button><button class="primary" id="enterHero">Chọn hợp đồng'+svg('M4 12h16m-7-7 7 7-7 7')+'</button></div></div>';
 const remembered=new Map();
 let evolved=false;
 function preview(){
  const c=chars[chosen];
  const img=evolved?(chosen<3?c.evo+'.png':'duo72/'+c.evo+'.webp'):base[chosen];
  $('actor72').innerHTML='<img alt="" id="figure72" data-lead="'+(evolved?'evo':chosen)+'" src="assets/'+img+'">';
  $('stage72').classList.toggle('evolution72',evolved);
  $('formLabel72').textContent=evolved?'Về dạng thường':'Xem tiến hóa';
  $('form72').setAttribute('aria-pressed',String(evolved));
  $('job72').textContent=evolved?c.evolution:bio[chosen][1];
  if(!evolved&&chosen<3)globalThis.Q444Skins?.refresh?.();
 }
 function choose(i){
  chosen=i;evolved=false;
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
   '<div class="move72">'+bio[i][2]+'</div>'+
   '<div class="mates72"><span>Hỗ trợ</span>'+crew72(i).map(j=>'<img src="'+portraitURL72(j)+'" alt="'+chars[j].name+'" title="'+chars[j].name+' · '+chars[j].support+'">').join('')+'</div>';
  preview();
 }
 for(const z of zones){
  $('area72-'+z.id).onclick=()=>choose(remembered.get(z.id)??z.heroes[0]);
  for(const i of z.heroes)$('pick'+i).onclick=()=>choose(i);
 }
 $('form72').onclick=()=>{evolved=!evolved;preview();if(evolved)globalThis.Q59Sound?.play('evolve',chosen)};
 $('backSelect').onclick=menu;
 $('enterHero').onclick=()=>ldBoard(true);
 choose(chosen);
}
