// Quận 444 · brass combat keys. The existing dock owns all input and timing.
// Inline silhouettes with broad highlights are readable down to 18 CSS pixels.
(() => {
 'use strict';
 const G=globalThis, N=G.Q444Next;
 if(!N || !N.state.dock || !document.createElementNS)return;
 const Q=N.state, amber='#ffbf57', frost='#8edaff', jade='#74e4d6';
 // Pigment, shadow and bone highlights on a dark inset. No external icon font.
 const signs={
  locked:['#e8cca1','M6 13H26V29H6Z M9 13V9A7 7 0 1 1 23 9V13H19V9A3 3 0 1 0 13 9V13Z',
    'M14 17H18L19 21L17 22V26H15V22L13 21Z','M7 14H25V15H7Z'],
  mom:['#a6ed95','M1 9L8 13L16 8L24 13L31 9V14L24 18L16 13L8 18L1 14Z M1 18L8 22L16 17L24 22L31 18V23L24 27L16 22L8 27L1 23Z',
    'M1 13L8 16L16 11L24 16L31 13L24 18L16 13L8 18Z','M7 8L16 2L25 8L16 6Z'],
  meteor:['#ffc369','M30 1L26 12L30 10L21 25L14 30L5 28L1 20L4 12L17 5L14 10Z',
    'M5 13L13 11L20 17L18 25L10 27L4 22Z','M4 19L8 13L13 15L8 17L6 22Z M19 13L29 2L22 14Z'],
  thanchet:['#cec1ff','M3 18Q3 0 20 4Q29 6 30 13Q20 6 13 15L24 28L21 30L10 16Z',
    'M9 13Q14 3 26 9Q19 8 13 15Z','M4 16Q5 2 20 5Q9 6 4 16Z'],
  hoa:['#ff7498','M16 1L22 11L31 10L24 21L26 30L16 25L6 30L8 21L1 10L10 11Z',
    'M16 8L22 18L16 24L10 18Z','M16 11L19 18L16 21L13 18Z'],

  rush:['#ff7555',
   'M1 29 13 17 6 17 25 4 20 12 31 8 21 21 20 16Z M4 12 4 7 16 6Z M11 29 24 21 19 27Z',
   'M13 17 20 12 31 8 20 16 1 29Z',
   'M1 29 17 15 31 8 22 15 20 14Z M4 7 16 6 9 8Z'],
  claw:['#ff9b6d',
   'M3 25Q4 10 14 3L13 11Q7 15 3 25 M8 29Q10 13 23 3L21 12Q14 16 8 29 M17 29Q20 16 30 8L28 17Q23 19 17 29',
   'M3 25 9 12 13 10 7 17Z M8 29 16 13 21 10 14 19Z M17 29 24 16 28 15 22 22Z',
   'M3 25Q6 10 14 3L11 9Z M8 29Q11 12 23 3L17 12Z M17 29Q21 15 30 8L24 16Z'],
  summon:[amber,
   'M1 11V2H11V5H4V11Z M21 2H30V11H27V5H21Z M1 21H4V27H11V30H1Z M21 27H27V21H30V30H21Z M6 7 12 12 16 8 20 12 26 7 24 21 19 24 16 29 13 24 8 21Z',
   'M6 7 14 16 15 23 9 19Z M26 7 18 16 17 23 23 19Z',
   'M8 14 14 16 14 20 10 18Z M24 14 18 16 18 20 22 18Z M14 22H18L16 25Z'],
  film:[amber,
   'M2 2H21V6H6V22H2Z M9 9H30V30H9Z',
   'M12 12H27V23H12Z M16 26H27V28H16Z',
   'M13 22 18 16 21 20 23 18 26 22Z M21 13H24V16H21Z'],
  quartz:['#bcf7ff',
   'M2 8 16 2 30 8 27 21 16 31 5 21Z',
   'M16 5 27 10 24 20 16 27 8 20 5 10Z',
   'M16 6 21 14 16 24 11 14Z M6 9 16 3 3 9 6 20Z'],
  burst:['#ce9aff',
   'M16 1 22 10 16 30 10 10Z M2 7 8 11 13 25 5 20Z M30 7 24 11 19 25 27 20Z M1 24 9 25 11 29Z M31 24 23 25 21 29Z',
   'M16 1 22 10 16 30Z M2 7 13 25 8 11Z M30 7 19 25 24 11Z',
   'M10 10 16 1 14 12 16 30Z M2 7 7 15 8 11Z M24 11 30 7 25 15Z'],
  moon:[frost,
   'M22 2C7 5 10 25 29 20A14 14 0 1 1 22 2 M23 4 30 11 23 19 17 11Z',
   'M23 4 30 11 23 19Z M6 12Q9 25 29 20Q15 36 6 20Z',
   'M17 11 23 4 21 11 23 19Z M3 19Q1 2 22 2Q5 3 3 19'],
  // Thiện's glinting lenses, then the blade passing through his shadow.
  silent:[jade,
   'M2 8H12L8 13H2ZM1 16H8L5 21H1ZM5 27L19 3H30L21 12H30L16 29L18 20Z',
   'M5 27L19 15L26 15L16 29L18 20Z',
   'M19 3H30L20 7L10 21Z M2 8H12L7 10H2Z'],
  coil:['#c1ffe3',
   'M9 8L16 2L25 3L30 8L25 14L19 11L20 8L16 10L27 18Q34 26 21 30L7 28L3 23L7 18L17 19L20 22L10 22L12 25L23 24L22 21L10 14Z',
   'M11 12L26 19L27 24L22 28L7 28L3 23L12 25L23 24L22 21Z',
   'M22 5L27 8L22 9Z M9 8L16 2L22 3L15 5Z M8 20L15 20L4 22Z'],
  vanish:['#90b9f2',
   'M2 28 10 19 7 14Q6 5 18 2L25 8 26 17 22 21 29 26 13 30 16 26Z M1 10H7L5 13H1Z M2 16H8L6 19H2Z',
   'M8 15 19 7 26 13 24 19 16 25 10 19Z M22 21 29 26 17 27Z',
   'M10 14 16 15 15 19 11 18Z M17 15 24 13 22 18 18 19Z M21 8 24 7 25 3 26 7 30 8 26 9 25 13 24 9Z'],
  pierce:['#ffe084',
   'M10 16 19 7 31 1 25 14 17 23Z M5 14 18 27 15 29 11 24 5 30 2 27 8 21 3 17Z M1 11 16 4 9 11Z M21 30 28 17 28 24Z',
   'M14 20 31 1 25 14 17 23Z M8 21 11 24 5 30 2 27Z',
   'M10 16 19 7 31 1 13 18Z M5 14 18 27 10 21Z'],
  // Match the amber flame and cool glow of Khang's two forms.
  lamp:[amber,
   'M11 7V4L16 1 21 4V7L27 12 25 14 23 24 26 27 24 29H8L6 27 9 24 7 14 5 12Z M1 12 5 15 5 21 1 18Z M31 12 27 15 27 21 31 18Z',
   'M14 7V5L16 4 18 5V7Z M9 13H23L21 24H11Z M6 27H26L24 29H8Z',
   'M16 23Q10 20 15 16L16 11Q23 21 16 23 M10 10 15 7H18L14 10Z M3 2 5 5 8 6 5 7 3 10 2 7 0 6 2 5Z'],
  revenant:['#c8a3ff',
   'M8 23Q0 18 6 9L10 3 11 9 16 1 21 9 22 3Q35 17 24 23L22 30H10Z',
   'M7 16 15 19 14 23 9 22Z M25 16 17 19 18 23 23 22Z M14 26 16 22 18 26Z M12 30V26L14 30Z M18 30 20 26V30Z',
   'M8 18 14 20 11 21Z M24 18 18 20 21 21Z M7 15Q10 10 17 10L12 13Z'],
  switch:[jade,
   'M2 13Q7 2 20 4V1L29 8 20 13V9Q8 7 2 13 M30 19Q25 30 12 28V31L3 24 12 19V23Q24 25 30 19',
   'M20 6V9Q8 7 2 13Q7 5 20 6 M12 26V23Q24 25 30 19Q25 27 12 26',
   'M16 10 21 16 16 22 11 16Z'],
  file:['#e5b77c',
   'M2 6H12L15 9H29V15H8L5 26H2Z M9 16H32L28 28H5Z',
   'M5 9H11L14 12H26V14H7L5 21Z M10 23H18V25H10Z',
   'M6 11H24V14H6Z M11 19H21V21H11Z'],
  reset:[jade,
   'M2 4 6 8A13 13 0 1 1 4 22L8 20A9 9 0 1 0 9 11L13 15H2Z',
   'M2 4 13 15H2Z',
   'M12 17 22 11V23Z M6 8A13 13 0 0 1 26 7Q15 1 7 9Z']
 };
 const crystals=['quartz','burst','moon'], names=['Trắng','Tím','Xanh'];
 const icons={
  anuni:['moon','film'],slime:['burst','quartz'],hong:['hongChair','hongMouth'], khoi:['khoiBeat','khoiPipe'], duy:['rush','claw'], dung:['summon','film'], linh:[null,'switch'],
  thien:['vanish','pierce'], khang:['lamp','revenant'], ghost:['silent','coil']
 };
 Object.assign(signs,{
  hongChair:['#ff77a5','M5 4H26L29 8L32 29H25L23 19H9L7 29H0L3 8Z','M6 10H26V14H6Z M8 4H23L25 7H7Z','M7 4H25V6H7Z M12 15H21V17H12Z'],
  hongMouth:['#ff77a5','M2 8L9 4L19 2L28 5L31 14L26 11L22 8L9 10L5 15L10 22L23 23L30 18L27 27L14 30L4 26L1 18Z','M3 12L8 21L22 26L8 24Z','M6 9L11 9L10 15Z M13 8L18 7L17 15Z M20 7L25 8L22 16Z M11 22L14 17L16 23Z M16 24L20 17L21 24Z M22 23L24 15L26 22Z'],
  khoiBeat:['#9eedd0','M1 10H8V23H1Z M9 4H15V28H9Z M17 1H23V31H17Z M25 8H31V24H25Z','M1 20H8V23H1Z M9 24H15V28H9Z M17 27H23V31H17Z M25 20H31V24H25Z','M10 4H15V8H10Z M17 1H23V5H17Z M25 8H31V11H25Z'],
  khoiPipe:['#f7d584','M2 15L7 13V28H2Z M8 7L13 5V28H8Z M14 2L19 0V28H14Z M20 7L25 5V28H20Z M26 15L31 13V28H26Z','M3 18L6 16V19L3 21Z M9 11L12 9V12L9 14Z M15 6L18 4V7L15 9Z M21 11L24 9V12L21 14Z M27 18L30 16V19L27 21Z','M1 27H31V30H1Z M15 10H16V25H15Z M9 15H10V24H9Z M21 15H22V24H21Z']
 });
 const mounts=new WeakMap();
 signs.randen=['#72e8d2',
  'M2 4L16 9L30 4L28 15L20 28L22 15L16 17L10 15L12 28L4 15Z',
  'M4 9L13 11L12 14L7 13Z M28 9L19 11L20 14L25 13Z',
  'M6 9L11 11L10 12Z M26 9L21 11L22 12Z M16 20L18 24L16 30L14 24Z'];
 function mount(b,key){
  if(mounts.has(b))return mounts.get(b);
  const art=document.createElement('i');
  art.className='v59-icon';
  art.setAttribute('aria-hidden','true');
  b.appendChild(art);
  b.classList.add('v59');
  b.setAttribute('aria-keyshortcuts',key);
  const slot={b,art,name:b.querySelector('span'),label:b.querySelector('small')};
  mounts.set(b,slot);
  return slot;
 }
 function icon(slot,id){
  if(slot.id===id)return;
  slot.id=id;
  if(id[0]==='@'&&G.Q16FX){
   const [who,key,j]=id.slice(1).split('|');
   const canvas=document.createElement('canvas');canvas.width=canvas.height=84;
   const pen=canvas.getContext('2d'),tone=G.Q27Skins?.kit(key,+who)?.color||G.Q16FX.palette(+who)[0];
   canvas.style.cssText='display:block;width:100%;height:100%;object-fit:contain';
   slot.b.style.setProperty('--v59-ink',tone);
   // Vẽ rộng rồi cắt sát hình: mỗi bộ chiêu có tâm khác nhau, vẽ thẳng vào ô thì bị cụt hoặc bé xíu.
   const wide=document.createElement('canvas');wide.width=wide.height=420;
   const w=wide.getContext('2d',{willReadFrequently:true});
   G.Q16FX.draw(w,{i:+who,id:key,kind:+j?'ult':'skill',height:92,x:170,y:270,
     face:1,evo:true,step:2,progress:.40,still:true,poseOnly:!!+j&&!!G.Q27Skins?.has(key)});
   const d=w.getImageData(0,0,420,420).data;let x0=420,y0=420,x1=0,y1=0;
   for(let y=0;y<420;y+=2)for(let x=0;x<420;x+=2)if(d[(y*420+x)*4+3]>70){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   if(x1>x0&&y1>y0){const f=Math.min(74/(x1-x0+4),74/(y1-y0+4)),W=(x1-x0+4)*f,H=(y1-y0+4)*f;pen.imageSmoothingQuality='high';
    const put=()=>pen.drawImage(wide,x0-2,y0-2,x1-x0+4,y1-y0+4,42-W/2,42-H/2,W,H);
    // Cuộn phim gần như đen, viền sáng để không chìm vào ô.
    if(key==='rap-deo-vai'&&+j){pen.shadowColor=tone;for(const [x,y] of [[2,0],[-2,0],[0,2],[0,-2]]){pen.shadowOffsetX=x;pen.shadowOffsetY=y;put()}pen.shadowColor='transparent'}
    put();slot.art.replaceChildren(canvas);return}
   // Some costume effects have no still frame. Retain the base silhouette.
   id=icons[chars[+who].key][+j]||crystals[Q.crystal];
  }
  slot.b.style.setProperty('--v59-ink',signs[id][0]);
  slot.art.innerHTML=glyph(id);
 }
 function glyph(id){
  const [color,face,shade,gleam]=signs[id];
  return '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">'+
    '<path fill="'+color+'" d="'+face+'"/><path fill="#100919" opacity=".46" d="'+shade+
    '"/><path fill="#fff7df" d="'+gleam+'"/></svg>';
 }
 // The smallest touch key is 58 px. Keep full names in the accessible
 // label and title while fitting the engraved name on one line.
 const short18={
  'Mắc cạn trên trời':'Mắc cạn','Ba hồi phá cửa':'Phá cửa','Gọi long ảnh':'Long ảnh','Vương miện mưa tên':'Mưa tên','Song én báo xuân':'Song én',
  'Lục thủ thắp trời':'Lục thủ','Thiết giáp hộ thân':'Thiết giáp','Xé tầng âm':'Xé âm',
  'Trảo đào nở':'Trảo đào','Liềm vọng nguyệt':'Liềm trăng','Đèn dẫn hồn':'Dẫn hồn',
  'Cá nuốt triều':'Cá triều','Hàm lò vỡ':'Hàm lò','Bạc thay da':'Thay da',
  'Bóng nguyệt':'Bóng trăng','Lông phượng':'Lông lửa','Phượng lửa':'Phượng'
 };
 const fmt=n=>String(Math.ceil(n*10)/10).replace('.',',')+' s';
 function skill(i,hero,practice,samples){
  if(G.Q59Tap?.fullCosts)practice=false;
  const b=document.getElementById('q4skill'+i), slot=mount(b,i?'I V':'U R');
  const spec=N.skillSpec(i), remaining=Q.cool[i], cost=practice?0:spec.cost;
  const duration=practice?(G.Q59Tap.cooldowns?.(active)?.[i]??spec.cd):spec.cd;
  const missing=Math.max(0,Math.ceil(cost-hero.energy));
  const empty=active===1&&!spec.sample&&!spec.style18&&!samples;
  const state=spec.locked?'locked':remaining>0?'cool':missing?'low':empty?'empty':cost||duration?'ready':'swap';
  const meter=state==='cool'?1-remaining/(duration||1):state==='low'?hero.energy/cost:1;
  const progress=Math.max(0,Math.min(100,Math.floor(meter*100)));
  const sign=spec.locked?'locked':spec.style18?'@'+active+'|'+spec.style18+'|'+i:spec.sample||G.QGlyph1392?.skill(active,i,spec)||icons[hero.key][spec.cycle?0:i]||crystals[Q.crystal];
  // The dial still shows actual seconds. Only allow a deliberate anticipatory
  // tap at the very end of recovery, under the same rules as the U / I keys.
  const disabled=state==='locked'||state==='low'||(state==='cool'&&
   (missing>0||empty||!(G.QEpicFight?.native(i)?remaining<=.100001:G.Q13Feel?.canLatch(remaining))));
  if(b.disabled!==disabled)b.disabled=disabled;
  if(slot.progress!==progress){
   b.style.setProperty('--v59-fill',progress+'%');
   slot.progress=progress;
  }
  let line;
  if(state==='locked')line='Khóa';
  else if(state==='cool')line='Hồi '+fmt(remaining);
  else if(state==='low')line='Thiếu '+missing+' EN';
  else if(state==='empty')line=i?'0 hồ sơ':'Quét trước';
  else if(state==='swap')line=active===1?(1+Q.selected%samples)+' / '+samples:'Sang '+names[(Q.crystal+1)%3];
  else line=practice?'Tập · '+fmt(duration):cost+' EN · '+fmt(duration);
  if(slot.id===sign&&slot.state===state&&slot.last===line&&slot.title===spec.name&&slot.desc===spec.desc)return;
  icon(slot,sign);
  if(b.dataset.sample!==(spec.sample||''))b.dataset.sample=spec.sample||'';
  if(slot.title!==spec.name||slot.desc!==spec.desc){
   slot.name.textContent=spec.name;
   // Keep the full name and description for keyboard, tooltips and screen readers.
   slot.name.dataset.short=spec.style18?(short18[spec.name]||spec.name):spec.short|| (sign==='rush'?'Đột kích':sign==='summon'?'Triệu hồi':
    active===2&&(!i||spec.cycle)?['Khiên','Bùng nổ','Hồi máu'][Q.crystal]:spec.name);
   b.title=spec.name+' · '+spec.desc;
   slot.title=spec.name;slot.desc=spec.desc;
  }
  // Tên dài thì thu chữ cho vừa ô, không để cụt.
  const long=(slot.name.dataset.short||'').length;b.style.setProperty('--vua59',long>8?Math.max(.66,8.4/long).toFixed(2):'1');
  if(slot.last!==line){
   slot.label.textContent=line;
   slot.last=line;
  }
  if(slot.state!==state){
   b.dataset.verb=state;
   slot.state=state;
  }
  b.setAttribute('aria-label',spec.name+' · '+(i?'I / V':'U / R')+(spec.locked?' · Đang khóa':''));
  b.setAttribute('aria-description',spec.name+'. '+line+'. '+spec.desc);
 }
 function refresh(){
  if(mode!=='play'||!party[active])return true;
  G.QGlyph1392?.sync(active,over>0);
  const practice=!!G.Q59Tap?.active, count=active===1?N.scans().length:0;
  skill(0,party[active],practice,count);
  skill(1,party[active],practice,count);
  const third=document.getElementById(practice?'tap59reset':'q4dossierBtn');
  if(third)icon(mount(third,'B'),practice?'reset':'file');
  return true;
 }
 G.Q59Verbs={refresh,signs,icons,glyph,icon};
 refresh();
})();
