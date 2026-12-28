// Quận 444 · action silhouettes. Reuse the original brass key stamps and
// the skill dock's pigment, shade and highlight paths at every preview size.
(()=>{
 'use strict';
 const G=globalThis, pads=G.Q67Pads, dock=G.Q59Verbs;
 if(!pads||!dock)return;
 const {marks}=pads,{signs,icons,glyph}=dock;
 // J, Q, L are single-ink stencils, like the existing 24px touch controls.
 Object.assign(marks,{
  rain:'M2 14 8 3 8 15Q5 21 2 14ZM10 19 16 8 16 20Q13 25 10 19ZM16 8 22 1 22 9Q19 14 16 8Z',
  bass:'M2 10H6L11 5V19L6 14H2ZM14 7Q20 12 14 17L12 15Q16 12 12 9ZM18 3Q28 12 18 21L16 19Q24 12 16 5Z',
  tarot:'M6 2H19V21H6ZM12.5 5 14 10 18 11.5 14 13 12.5 18 11 13 7 11.5 11 10ZM1 7 4 6V20ZM21 6 24 7 21 20Z',
  cut:'M8 12 16 4 23 1 20 8 12 16ZM5 10 14 19 12 21 9 18 4 23 1 20 6 15 3 12ZM11 12 13 14 20 5Z',
  fist:'M2 9Q2 4 6 5V11H7V4Q9 1 11 4V10H12V3Q14 1 16 4V10H17V5Q21 3 21 9V11H10Q7 11 7 14V16H9V14Q9 13 11 13H21L17 21H7L2 14Z',
  pulse:'M1 12Q9 -1 18 12Q9 25 1 12ZM5 12Q9 4 14 12Q9 20 5 12ZM8 12 23 10V14Z',
  frame:'M2 2H10V5H5V10H2ZM14 2H22V10H19V5H14ZM22 14V22H14V19H19V14ZM10 22H2V14H5V19H10ZM12 5 14 10 19 12 14 14 12 19 10 14 5 12 10 10Z',
  fairy:'M12 2 15 11 12 21 9 11ZM1 5 7 8 10 19 5 15ZM23 5 17 8 14 19 19 15ZM3 17 9 20 10 23 5 21ZM21 17 15 20 14 23 19 21Z',
  swift:'M1 2Q9 5 13 10L18 8 23 10 18 12Q17 19 20 22L12 16 3 21 7 15 1 13 10 12Q4 9 1 2Z',
  parasite:'M3 5 8 9 12 1 16 9 21 5Q24 14 16 18L15 22H9L8 18Q0 13 3 5ZM6 11 10 12V15L7 14ZM18 11 14 12V15L17 14Z',
  cobra:'M4 9Q3 1 12 1T20 9Q19 12 15 13L14 19 19 17 16 22H8L9 13Q4 12 4 9ZM6 6 11 7 10 10ZM18 6 13 7 14 10Z',
  maw:'M1 10Q12 -6 23 10L18 8 15 14 14 7H10L9 14 6 8ZM2 14 7 17 10 14 12 18 15 14 17 17 22 14Q12 30 2 14Z',
  mask:'M2 2Q12 9 22 2L20 16 12 23 4 16ZM5 8 11 10 10 14 6 12ZM19 8 13 10 14 14 18 12ZM9 18 12 16 15 18Z',
  film:'M2 3H22V21H2ZM4 5V8H7V5ZM4 11V14H7V11ZM4 16V19H7V16ZM17 5V8H20V5ZM17 11V14H20V11ZM17 16V19H20V16ZM9 7V17L16 12Z',
  fortune:'M3 3H21V21H3ZM14 6Q3 8 8 16Q13 22 18 14Q9 16 14 6ZM17 5 18 8 20 9 18 10 17 13 16 10 14 9 16 8Z',
  alien:'M2 9C2 -2 22 -2 22 9Q22 17 12 23Q2 17 2 9ZM5 9Q11 9 11 15Q5 15 5 9ZM19 9Q13 9 13 15Q19 15 19 9ZM12 3 14 6 12 9 10 6Z',
  jelly:'M2 16C5 15 1 5 9 4Q13 3 17 6C23 10 18 15 22 16Q25 21 19 21H5Q-1 21 2 16ZM6 11 11 13Q8 17 6 11ZM18 11 13 13Q16 17 18 11ZM7 9 12 6Q7 5 7 9Z',
  director:'M1 6 21 1 22 6 2 11ZM5 6 7 8 10 7 8 5ZM13 4 15 6 18 5 16 3ZM2 12H22V22H2ZM9 13V21L16 17Z',
  shower:'M2 12 7 11 10 6 11 11 16 13 11 15 10 21 7 16 1 17 5 13ZM3 10 6 3 9 1 6 9ZM13 9 20 1 17 10ZM15 16 23 9 19 18 13 22Z',
  gravity:'M2 9 8 1 14 9H10V17H6V9ZM10 15H14V7H18V15H22L16 23ZM2 20H10V23H2ZM14 1H22V4H14Z',
  echo:'M1 12 6 7 12 5 18 7 23 12 18 17 12 19 6 17ZM6 12Q12 3 18 12Q12 21 6 12ZM10 12 12 8 14 12 12 16ZM1 3 8 2 5 6ZM23 3 16 2 19 6ZM1 21 5 18 8 22ZM23 21 19 18 16 22Z'
 });
 Object.assign(signs,{
  tarotMoon:['#ff9686','M2 6 23 1 30 26 9 31Z','M19 6Q3 14 15 24Q22 26 26 18Q12 22 19 6Z','M7 8 21 4 9 10ZM22 7 23 11 27 12 23 13 22 17 20 13 17 12 20 11Z'],
  tarotTower:['#ffb25b','M5 10H10V14H14V10H18V14H22V10H27V17L24 19 27 30H5L8 19 5 17Z','M8 18H24V20H8ZM13 30V25Q16 20 19 25V30Z','M18 0H25L18 5H23L12 13 15 7H10ZM1 2 8 6 9 9 3 7Z'],
  jumpCut:['#6aeaf9','M1 19 10 6 17 2 10 12ZM3 28 16 8 29 1 16 19ZM14 30 23 16 31 11 25 23Z','M3 28 29 1 16 19ZM14 30 31 11 25 23Z','M1 19 10 6 17 2ZM3 28 16 8 29 1 18 10Z'],
  retake:['#a6efff','M2 2 7 7A14 14 0 1 1 3 23L8 21A9 9 0 1 0 10 10L15 15H2Z','M2 2 9 10 2 15Z','M17 14V23L10 18ZM24 14V23L17 18Z'],
  comet:['#ffdc6c','M1 19 8 16 11 9 14 16 22 18 16 22 16 30 10 26 3 29 6 22ZM15 10 27 1 18 14ZM20 15 31 8 24 18Z','M10 20 16 22 16 30 10 26 3 29Z','M1 19 8 16 11 9 10 20ZM4 12 8 2 11 1 9 7Z'],
  jellyWave:['#81f9cf','M1 24Q6 22 7 12Q8 4 16 4Q24 4 25 12Q26 22 31 24Q17 33 1 24Z','M5 23Q16 26 27 23Q16 30 5 23ZM10 14 15 16Q11 21 10 14ZM22 14 17 16Q21 21 22 14Z','M10 12Q10 6 17 7Q13 8 10 12ZM1 7 5 10 4 17 1 14ZM31 7 27 10 28 17 31 14Z'],
  ray:['#ff9eea','M1 14 20 13 18 7 31 16 18 25 20 19 1 18ZM2 4 14 8 16 11 5 10ZM2 28 14 24 16 21 5 22Z','M1 16H27L18 25 20 19 1 18Z','M1 15H25L28 16 1 17Z'],
  vortex:['#d6aaff','M16 1Q3 10 11 18Q12 22 16 22Q7 27 2 17Q-1 5 16 1ZM31 16Q22 3 14 11Q10 12 10 16Q5 7 15 2Q27 -1 31 16ZM16 31Q29 22 21 14Q20 10 16 10Q25 5 30 15Q33 27 16 31ZM1 16Q10 29 18 21Q22 20 22 16Q27 25 17 30Q5 33 1 16Z','M9 16A7 7 0 1 1 23 16A7 7 0 1 1 9 16Z','M16 10 18 14 22 16 18 18 16 22 14 18 10 16 14 14Z'],
  recall:['#ff86b4','M1 14 12 3V10Q31 10 30 29Q24 17 12 18V25Z','M1 14H12Q24 13 30 29Q24 17 12 18V25Z','M5 14 12 3V7Z'],
  borrow:['#d5ef91','M2 12 5 11 10 17V5Q12 2 14 5V14H15V2Q17 -1 19 2V14H20V4Q22 1 24 4V15H25V8Q27 5 29 8V19L24 29H11Z','M10 17Q18 15 25 19Q18 28 10 17Z','M14 19 17 16 20 19 17 22Z']
 });
 const attacks=['claw','shutter','bow','knife','moth','fang','rain','bass','tarot','fist'];
 const forms=['over','frame','fairy','swift','parasite','cobra','maw','mask','film','alien'];
 icons.anuni=['tarotMoon','tarotTower'];
 icons.slime=['comet','jellyWave'];
 const an=['jumpCut','retake'], spirit=['ray','vortex'];
 function skill(i,j,spec){
  if(i===8&&over>0)return an[j];
  if(i===9&&over>0)return spirit[j];
  if(!j&&i===6&&spec.name==='Trở về')return 'recall';
  if(!j&&i===0&&G.Q25Hero?.active)return G.Q25Hero.memory?'retake':'borrow';
 }
 function mark(i,key,evo,eye=false){
  if(key==='j')return evo&&i===8?'cut':evo&&i===9?'pulse':attacks[i];
  if(key==='q')return eye?'echo':evo&&i===8?'fortune':evo&&i===9?'jelly':forms[i];
  if(key==='l')return i===8?'director':i===9?(evo?'gravity':'shower'):'';
 }
 function stencil(id){
  return marks[id]?'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="'+marks[id]+'"/></svg>':'';
 }
 function action(i,j,evo){
  const pair=evo&&i===8?an:evo&&i===9?spirit:icons[chars[i].key];
  return pair[j]||'quartz';
 }
 function icon(i,key,evo=false){
  if(!Number.isInteger(i)||!attacks[i])return '';
  if(key==='u'||key==='i')return glyph(action(i,+(key==='i'),evo));
  if(key==='l'&&i===7)return document.querySelector('#flow27 svg')?.outerHTML||'';
  return stencil(mark(i,key,evo));
 }
 let last=-1;
 function sync(i,evo){
  const eye=i===0&&G.Q25Hero?.active, mode=i+(evo?16:0)+(eye?32:0);
  if(last===mode)return;
  last=mode;
  pads.icon(document.querySelector('#u4attack span'),mark(i,'j',evo,eye));
  pads.icon(document.querySelector('#u4over span'),mark(i,'q',evo,eye));
  if(i===8||i===9){
   const el=document.querySelector('#epicUlt svg');
   if(el)el.outerHTML=icon(i,'l',evo);
  }
 }
 const books=new WeakMap();
 function book(b,i,j,locked,sample){
  let slot=books.get(b);
  if(!slot){
   const art=document.createElement('span');
   art.style.cssText='display:inline-block;width:1.04em;height:1.04em;margin-right:.22em;vertical-align:-.16em;pointer-events:none';
   art.setAttribute('aria-hidden','true');
   b.prepend(art);
   books.set(b,slot={art,b:art});
  }
  const style=G.Q18Book.id(i,j);
  const id=locked?'locked':sample||(
   style!=='original'?'@'+i+'|'+style+'|'+j:action(i,G.Q82Combat.cycle(i,j)?0:j,false)
  );
  if(slot.id===id)return;
  dock.icon(slot,id);
  const svg=slot.art.querySelector('svg');
  if(svg)svg.style.cssText='display:block;width:100%;height:100%';
 }
 G.QGlyph1392=Object.freeze({icon,skill,sync,book});
 dock.refresh();
})();
