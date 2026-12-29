// Khu phố • six lots on the quay. LD owns both purchases and the wallet,
// so a stale tab, failed save or imported account cannot split a payment.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.QPho143||!G.Q72Life)return;
 const shops=[
  {id:'food',name:'Quán cơm',art:'com-tam',stat:'hp',cost:120,up:1600,job:'Giao cơm',discount:120},
  {id:'bread',name:'Xe bánh mì',art:'banh-mi',stat:'hp',cost:700,up:4200},
  {id:'photo',name:'Tiệm ảnh',stat:'atk',cost:180,up:2200,job:'Săn ảnh',discount:60},
  {id:'shop',name:'Sửa xe',art:'sua-xe',stat:'atk',cost:900,up:6400}
 ];
 const statName={hp:'Máu',atk:'Sát thương'};
 const cellNames=['A1','A2','A3','B1','B2','B3'];
 const money=n=>G.QTien999?.balance(n)??(n+' xu');
 const fmt=n=>'+'+Math.round(n*100)+'%';
 const valid=n=>Number.isInteger(n)&&n>=0&&n<6;
 function read(){
  const lots=Array(6).fill(null),used=new Set();
  if(LD.pho143?.v===1&&Array.isArray(LD.pho143.lots)){
   for(let i=0;i<6;i++){
    const b=LD.pho143.lots[i];
    if(b&&shops.some(s=>s.id===b.id)&&[1,2].includes(b.lv)&&!used.has(b.id)){
     lots[i]={id:b.id,lv:b.lv};used.add(b.id);
    }
   }
  }
  return lots;
 }
 const slot=(lots,i)=>lots.findIndex(b=>b?.id===shops[i].id);
 const row=i=>Math.floor(i/3);
 function pair(lots,i){
  const a=slot(lots,i),b=slot(lots,i^1);
  return a>=0&&b>=0&&(Math.abs(a-b)===3||row(a)===row(b)&&Math.abs(a-b)===1);
 }
 function buffs(lots){
  const score={hp:0,atk:0};
  for(let i=0;i<shops.length;i++){
   const lv=lots[slot(lots,i)]?.lv||0;
   score[shops[i].stat]+=lv+(i%2===0&&pair(lots,i)?1:0);
  }
  return {hp:Math.min(5,score.hp)/100,atk:Math.min(5,score.atk)/100};
 }
 const bonus=()=>buffs(read());
 function hint(){
  const b=bonus();
  return [b.hp&&'Máu '+fmt(b.hp),b.atk&&'Công '+fmt(b.atk)].filter(Boolean).join(' · ')||'Xây quán · +1% máu';
 }
 const eligible=s=>s.id==='food'?G.Q72Life.deliveries()>0:G.Q72Life.read().work86[0]>0;
 function jobTip(kind){
  const i=shops.findIndex(s=>s.job&&s.id===kind);
  if(i<0||slot(read(),i)>=0||eligible(shops[i]))return '';
  return shops[i].name+(kind==='food'?' miễn phí':' −'+money(shops[i].discount));
 }
 const asset='assets/saigon444/props/';
 const svg=(d,v='0 0 24 24')=>'<svg aria-hidden="true" viewBox="'+v+'" fill="currentColor"><path d="'+d+'"/></svg>';
 const icons={
  hp:svg('M12 22 2 12C-4 4 6-1 12 6 18-1 28 4 22 12Z'),
  atk:svg('M2 19 6 15 3 12 5 10 8 12 17 2 23 1 22 7 12 16 14 19 12 21 9 18 5 22Z'),
  coin:svg('M1 8 12 2 23 7 12 12ZM1 10 12 14 23 9 23 13 12 18 1 14ZM1 16 12 20 23 15 23 18 12 23 1 19Z'),
  back:svg('M10 2 12 5 6 10 23 9 23 14 6 14 12 19 10 22 0 12Z'),
  move:svg('M12 0 18 6H14V10H18V6L24 12 18 18V14H14V18H18L12 24 6 18H10V14H6V18L0 12 6 6V10H10V6H6Z'),
  plus:svg('M10 1 14 1 14 10 23 10 23 14 14 14 14 23 10 23 10 14 1 14 1 10 10 10Z')
 };
 // All coordinates are in each building's own source pixels. The eaves and
 // masonry stay registered with the lot while the moving parts work inside.
 const overlay=(size,content)=>`<svg aria-hidden="true" viewBox="0 0 ${size}" preserveAspectRatio="xMidYMax meet" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none">${content}</svg>`;
 const darkroom=overlay('260 328',`
  <g stroke="#160e09" stroke-width="6" stroke-linejoin="round">
   <path fill="#130e0b" d="M9 308 38 289 239 276 259 300 53 327 20 320Z"/>
   <path fill="#352619" d="M7 84 29 53 227 44 247 294 38 317 18 293Z"/>
   <path fill="#6b472d" d="M28 84 224 67 246 293 40 316Z"/>
   <path fill="#1e1610" d="M35 136 223 116 238 283 48 300Z"/>
   <path fill="#954429" d="M50 183 111 177 121 287 59 295Z"/>
   <path fill="#e0863d" data-actor="lamp" d="M59 193 102 188 107 241 64 245Z"/>
   <path fill="#e1af6d" d="M136 179 213 170 220 230 141 238Z"/>
   <path fill="#4d593a" d="M140 241 222 232 228 278 145 284Z"/>
   <path stroke="#382218" fill="none" d="M139 210 213 201M175 176 181 234M61 219 105 215M80 192 85 242M148 258 222 250M149 272 224 264"/>
   <path fill="#c28b47" d="M27 302 247 278 251 292 33 316ZM41 174 38 124 54 120 54 171Z"/>
   <path fill="#955632" d="M41 165 49 298 33 300 24 163ZM210 143 223 284 240 282 225 142Z"/>
   <path fill="#3b3425" d="M177 54 175 22 187 16 185 7 204 6 205 23 193 29 198 52Z"/>
   <path fill="#686444" d="M6 42 215 24 247 95 25 113Z"/>
   <path fill="#364338" d="M9 46 29 45 46 108 26 110ZM68 41 105 38 129 101 89 105ZM150 35 190 31 212 95 170 99Z"/>
   <path stroke="#2b2117" stroke-width="3" fill="none" d="M30 43 49 107M43 41 60 104M56 43 76 105M90 38 105 103M130 35 153 99M178 30 197 92M203 29 228 95"/>
   <path stroke="#b58f54" stroke-width="3" fill="none" d="M36 55 46 96M63 42 68 61M78 48 88 87M138 40 143 60M169 49 181 86M199 38 208 60"/>
   <path fill="#97502b" d="M4 38 221 20 224 29 6 47ZM20 105 243 86 247 96 18 115Z"/>
   <path fill="#315041" d="M17 111 239 91 231 144 15 162Z"/>
   <path stroke="#b57b45" fill="none" stroke-width="3" d="M25 120 70 117M182 106 228 101M31 150 66 147M191 139 222 136M44 175 51 268M221 155 229 242M53 306 128 297"/>
   <g transform="rotate(-5 126 108)">
    <path fill="#17130f" d="M62 138V73H92L103 55H147L159 73H190V140Z"/>
    <path stroke="#c98a4a" stroke-width="5" fill="none" d="M68 131V80H97L107 63H141L154 80H185V131Z"/>
    <path fill="#d6b677" d="M75 86H98V99H75ZM159 89H179V105H159Z"/>
    <circle cx="126" cy="112" r="42" fill="#bb733a"/>
    <circle cx="126" cy="112" r="32" fill="#152520"/>
    <g data-actor="iris"><path fill="#699779" stroke-width="3" d="M104 123 114 89 136 89 117 107ZM115 135 104 121 132 119 148 103 141 128ZM135 89 148 102 129 122 116 108Z"/></g>
    <circle cx="126" cy="112" r="11" fill="#130f0d"/><path stroke="none" fill="#fcdea0" d="M112 103 117 95 126 99 119 106Z"/>
   </g>
   <path stroke-width="4" fill="none" d="M36 150Q122 188 226 140"/>
   <g data-actor="prints" stroke-width="3">
    <path fill="#ecc892" d="M73 162 108 166 102 204 66 198ZM119 167 151 164 156 202 121 205ZM160 164 194 155 204 193 170 201Z"/>
    <path fill="#32251a" d="M77 167 100 171 97 191 73 187ZM126 173 145 171 149 191 128 192ZM168 169 189 162 195 181 175 187Z"/>
    <path stroke="none" fill="#997147" d="M75 185 86 174 90 181 96 177 96 188ZM130 190 139 179 148 189ZM175 184 181 172 187 180 191 176 193 181Z"/>
   </g>
   <path fill="#b7945c" stroke-width="3" d="M85 154 91 157 89 169 84 168ZM133 159 139 158 141 171 135 171ZM174 152 180 150 183 165 178 165Z"/>
   <path stroke-width="3" fill="none" stroke="#211810" d="M83 267 111 263M69 276 93 272M153 250 168 235M187 274 216 237M55 206 44 221M70 80 83 58M154 70 175 45M196 68 205 57"/>
   <path fill="#231709" opacity=".5" stroke="none" d="M32 165 43 165 50 253ZM60 202 98 209 101 216 75 211 66 241ZM63 249 107 246 109 259 80 255 75 277 69 285ZM140 215 212 207 214 216 151 218 145 235ZM148 245 192 240 154 252 156 272 146 280ZM20 50 72 43 29 59 29 73ZM154 40 206 33 207 43 180 41Z"/>
   <path fill="none" stroke-width="2.2" stroke="#24180f" opacity=".78" d="M31 80 40 66M37 102 51 77M56 92 69 69M56 98 65 84M127 49 137 37M173 60 186 45M188 77 201 51M210 66 218 48M215 82 223 65M40 192 53 174M32 210 43 194M44 233 55 214M49 288 68 263M59 289 85 252M71 285 92 254M91 285 108 262M101 284 115 267M140 262 153 241M157 263 169 246M162 270 183 244M166 271 192 241M183 266 201 246M195 269 209 250M210 268 222 251M217 214 233 195M230 260 236 247"/>
   <path fill="none" stroke-width="2.3" stroke="#d6b678" stroke-dasharray="11 5 2 12 17 4 2 2" opacity=".8" d="M9 42 221 24M26 109 225 92M36 181 44 285M219 158 231 271M36 306 245 284M66 242 96 239M143 235 210 229M182 129 226 126M28 133 65 130M201 20 194 12M162 78 172 81M65 96 62 121M24 56 42 99"/>
  </g>`);
 const steam=(x,y)=>`<g transform="translate(${x} ${y})"><path data-actor="steam" fill="none" stroke-linecap="round" stroke="#ffdfa1" stroke-width="8" opacity=".5" d="M0 0Q-14 -12 0 -22T0 -44"/></g>`;
 const lights=(x,y)=>`<path data-actor="lamp" d="M${x-7} ${y-10}l17 -1 -3 23 -12 2Z" fill="#fff7b4"/>`;
 const effects=[
  overlay('421 508',steam(210,402)+steam(306,397)+lights(80,348)+lights(372,324)),
  overlay('400 444',steam(102,201)+lights(346,165)),
  '',
  overlay('425 469',`<g transform="translate(146 344)"><circle r="31" fill="#241710" stroke="#b17d44" stroke-width="5"/><path data-actor="flywheel" stroke="#cb8c47" stroke-width="8" d="M0 -30V30M-26 -15 26 15M-26 15 26 -15"/><circle r="9" fill="#26190e" stroke="#e8ad62" stroke-width="4"/></g>`+lights(68,325)+lights(373,299))
 ];
 function art(i,live=false){
  const s=shops[i],face=i===2?darkroom:`<img alt="" draggable="false" src="${asset}${s.art}.webp">${live?effects[i]:''}`;
  return '<span class="house143 '+s.id+'143" aria-hidden="true">'+face+'</span>';
 }
 // The courier leans into the handlebars. The saddle remains fixed on the frame.
 const courier=`<svg aria-hidden="true" viewBox="0 -164 490 472" preserveAspectRatio="xMinYMax meet" style="position:absolute;bottom:0;left:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:1">
   <ellipse cx="241" cy="286" rx="194" ry="18" fill="#130c07" opacity=".66"/>
   <image href="${asset}xe-may.webp" width="480" height="308"/>
   <g fill="none" stroke="#bc8647" stroke-width="8" stroke-dasharray="45 30 12 66">
    <circle data-actor="wheel" cx="132" cy="220" r="71"/><circle data-actor="wheel" cx="376" cy="226" r="41"/>
   </g>
   <g stroke="#130f0a" stroke-width="12" stroke-linejoin="round">
    <path fill="#534033" d="M155 57 213 49 305 118 268 197 296 224 226 222 240 140 160 119 138 94Z"/>
    <path fill="#13100c" d="M235 187 272 192 305 226 223 226Z"/>
    <g data-actor="rider">
     <path fill="#515739" d="M125 71 158 -22 194 -53 238 -12 200 73Z"/>
     <path fill="#b88045" d="M184 -67 230 -99 270 -75 245 -28 201 -32Z"/>
     <path fill="#a54b26" d="M160 -58Q145 -144 224 -145L263 -119 276 -81 222 -80 201 -47Z"/>
     <path fill="#182a21" d="M221 -85 282 -88 263 -57 235 -55Z"/>
     <path stroke="#e4b271" d="M176 -97 192 -119 211 -126M245 -79 237 -64"/>
     <path data-actor="scarf" fill="#9d3520" d="M203 -39 65 -42 175 -7Z"/>
     <path fill="#b18455" d="M215 -12 245 31 310 53 300 80 219 64 183 17Z"/>
     <path fill="#515739" d="M177 9Q211 -35 227 0L248 31 202 45Z"/>
    </g>
    <path fill="#171410" d="M286 48 310 43 329 61 307 84 287 79Z"/>
   </g>
   ${lights(423,73)}
  </svg>`;
 const reduced=G.matchMedia('(prefers-reduced-motion: reduce)');
 let actors=[],timer,elapsed=0,last=0;
 function paintStreet(t){
  for(const el of actors){
   const v=el.dataset.actor;
   let transform;
   if(v==='wheel'){
    const r=el.r.baseVal.value;
    transform=`rotate(${t*36000/r} ${el.cx.baseVal.value} ${el.cy.baseVal.value})`;
   }else if(v==='rider')transform=`rotate(${1.7*Math.sin(t*6)} 171 73)`;
   else if(v==='scarf'){
    const s=Math.sin(t*8)*17;
    el.setAttribute('d',`M206 -42Q139 ${-21+s} 63 ${-49-s}L87 ${-20-s}Q121 ${3+s} 193 -10Z`);
   }else if(v==='prints')transform=`skewX(${3*Math.sin(t*2)}) translate(${-8.5*Math.sin(t*2)} 0)`;
   else if(v==='flywheel')transform=`rotate(${t*53})`;
   else if(v==='iris')transform=`rotate(${-35*Math.pow(Math.max(0,Math.sin(t*1.8)),7)} 126 112)`;
   else if(v==='steam'){
    const f=(t*.58+el.parentNode.transform.baseVal.getItem(0).matrix.e*.025)%1;
    transform=`translate(${Math.sin(f*6)*8} ${-42*f}) scale(${.65+f*.5})`;
    el.setAttribute('opacity',.68*Math.sin(f*Math.PI));
   }else if(v==='lamp')el.setAttribute('opacity',.71+.14*Math.sin(t*4)+.08*Math.sin(t*9));
   if(transform)el.setAttribute('transform',transform);
  }
  q('.road143 svg').style.transform='translateX('+((t*10+29)%130-23)+'%)';
 }
 function animateStreet(){
  clearTimeout(timer);
  if(!shell.open||D.hidden||reduced.matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')){last=0;return}
  const now=performance.now();
  if(last)elapsed+=Math.min(125,now-last);
  last=now;
  paintStreet(elapsed/1000);
  timer=setTimeout(animateStreet,80);
 }
 let shell,tiles,choices,which,where,move,receipt,committedAt=-Infinity;
 const q=selector=>shell.querySelector(selector);
 function prepare(){
  shell=D.createElement('dialog');
  shell.id='pho143';shell.setAttribute('aria-labelledby','phoName143');
  shell.innerHTML=`
   <header>
    <button type="button" id="phoBack143" aria-keyshortcuts="Escape">${icons.back} Về đảo</button>
    <h2 id="phoName143">Khu phố</h2>
    <div class="cash143">${icons.coin}<b></b></div>
   </header>
   <div class="dock143">
    <div class="left143">
     <section class="alley143" aria-label="Chọn ô đất">
      <div class="quay143" aria-hidden="true"></div>
      <div class="road143" aria-hidden="true">${courier}</div>
      <div class="lots143">${cellNames.map((_,i)=>'<button type="button" data-lot="'+i+'"></button>').join('')}</div>

     </section>
     <div class="stats143" aria-label="Thưởng cho đội khi săn quái"></div>
    </div>
    <section class="order143">
     <nav aria-label="Công trình">${shops.map((s,i)=>'<button type="button" data-shop="'+i+'">'+art(i)+'<b>'+s.name+'</b><small></small></button>').join('')}</nav>
     <div class="ticket143">
      <div class="name143"><h3></h3><span></span></div>
      <p class="help143" role="status"></p>
      <div class="actions143">
       <button type="button" id="phoMove143"></button>
       <button type="button" id="phoBuild143"></button>
      </div>
     </div>
    </section>
   </div>`;
  D.body.append(shell);
  tiles=[...shell.querySelectorAll('button[data-lot]')];
  choices=[...shell.querySelectorAll('button[data-shop]')];
  tiles.forEach((b,i)=>b.onclick=()=>chooseLot(i));
  choices.forEach((b,i)=>b.onclick=()=>chooseShop(i));
  q('#phoBack143').onclick=()=>shell.close();
  q('#phoMove143').onclick=()=>{
   const pos=slot(read(),which);
   if(pos<0)return;
   move=!move;where=pos;
   render();tiles[where].focus({preventScroll:true});
  };
  q('#phoBuild143').onclick=build;
  D.addEventListener('visibilitychange',animateStreet);
  reduced.addEventListener?.('change',animateStreet);
  shell.addEventListener('close',()=>{
   if(shell.open)return;
   clearTimeout(timer);last=0;
   if(mode==='menu'&&!D.querySelector('dialog[open]'))G.Q72Life.open(true);
   const label=D.querySelector('#life72 [data-life=build143] small');
   if(label)label.textContent=hint();
  });
 }
 function chooseShop(i){
  const lots=read(),own=slot(lots,i);
  which=i;move=false;
  if(own>=0)where=own;
  else if(!valid(where)||lots[where])where=[1,0,2,4,3,5].find(j=>!lots[j]);
  render();
 }
 function chooseLot(i){
  const lots=read();
  where=i;
  if(!move){
   if(lots[i])which=shops.findIndex(s=>s.id===lots[i].id);
   else if(slot(lots,which)>=0){
    const preferred=which^1;
    const next=slot(lots,preferred)<0?preferred:shops.findIndex((_,j)=>slot(lots,j)<0);
    if(next<0){where=slot(lots,which);render('Chọn Dời để đổi chỗ.');return}
    which=next;
   }
  }
  render();
 }
 // Showing the before/after result and committing it use the same proposal.
 // Moving onto an occupied plot swaps both buildings in one free transaction.
 function plan(){
  const lots=read(),next=lots.slice(),s=shops[which],from=slot(lots,which);
  const level=lots[from]?.lv||0,own=level>0;
  const discounted=!own&&s.discount&&eligible(s);
  const price=move?0:own?s.up:s.cost-(discounted?s.discount:0);
  const ready=move?own&&where!==from:own?from===where&&level<2:!lots[where];
  if(ready){
   if(move)[next[from],next[where]]=[next[where],next[from]];
   else next[where]={id:s.id,lv:level+1};
  }
  return {s,lots,next,from,level,own,discounted,price,ready,after:buffs(next),before:buffs(lots)};
 }
 function updateTile(b,i,p){
  const {lots,next}=p,shop=next[i],idx=shops.findIndex(s=>s.id===shop?.id);
  const ghost=shop&&shop.id!==lots[i]?.id,selected=i===where;
  b.className=[shop?'built143':'vacant143',ghost?'ghost143':'',shop&&pair(next,idx)?'pair143':''].join(' ');
  b.setAttribute('aria-pressed',String(selected));
  b.setAttribute('aria-label',cellNames[i]+' · '+(lots[i]?shops.find(s=>s.id===lots[i].id).name+' · Cấp '+lots[i].lv:'Ô trống')+(ghost?' · Xem trước '+shops[idx].name:''));
  const state=idx+'/'+lots[i]?.lv+'/'+!!ghost;
  if(b.dataset.render===state)return;
  b.dataset.render=state;
  b.innerHTML=shop?art(idx,true)+'<span class="badge143">'+(ghost?'Xem trước':icons[shops[idx].stat]+' '+lots[i].lv)+'</span>':'<i>'+icons.plus+'</i>';
 }
 function render(msg=''){
  const p=plan(),{s,lots,next,own,level,before,after,discounted,ready,price}=p;
  const cost=price?money(price):'Miễn phí';
  const missing=price-LD.coins;
  const title=!move?own?'Nâng cấp':'Xây':lots[where]&&where!==p.from?'Đổi chỗ':'Dời tới đây';
  const action=q('#phoBuild143'),shift=q('#phoMove143');
  q('.cash143 b').textContent=money(LD.coins);
  q('.stats143').innerHTML=['hp','atk'].map(k=>'<span>'+icons[k]+statName[k]+' <b>'+fmt(before[k])+'</b>'+(before[k]!==after[k]?'<strong class="'+(before[k]>after[k]?'loss143':'')+'">→ '+fmt(after[k])+'</strong>':'')+'</span>').join('');
  tiles.forEach((b,i)=>updateTile(b,i,p));
  actors=shell.querySelectorAll('.lots143 [data-actor],.road143 [data-actor]');
  choices.forEach((b,i)=>{
   const lv=lots[slot(lots,i)]?.lv||0;
   b.setAttribute('aria-pressed',String(i===which));
   b.querySelector('small').innerHTML=icons[shops[i].stat]+(lv?'Cấp '+lv:'+1% '+(shops[i].stat==='hp'?'máu':'công'));
  });
  q('.name143 h3').textContent=s.name;
  q('.name143 span').textContent=move?'Dời chỗ':own?'Cấp '+level:discounted?'Đã giảm '+money(s.discount):'Ô '+cellNames[where];
  const paired=pair(next,which),mate=shops[which^1].name;
  const deal=s.id==='food'?'Giao cơm để xây miễn phí':'Săn ảnh giảm '+money(s.discount||0);
  const prompt=move&&where===p.from?'Chọn ô muốn dời tới':!own&&s.job&&!discounted?deal:
    paired?'Cạnh '+mate+' · +1% '+statName[s.stat].toLowerCase():
    slot(lots,which^1)>=0||own?'Đặt cạnh '+mate+' · +1% '+statName[s.stat].toLowerCase():'Chọn ô trên phố để xây';
  q('.help143').textContent=msg||prompt;
  shift.hidden=!own;shift.innerHTML=move?'Hủy':icons.move+' Dời';
  action.hidden=!move&&level===2;
  action.disabled=!ready||missing>0;
  action.innerHTML='<span>'+title+'</span><b>'+(!ready?'':cost)+'</b>';
  if(missing>0&&ready&&!msg)q('.help143').textContent='Thiếu '+money(missing)+' · '+(!own&&s.job&&!discounted?deal:'Nhận kèo kiếm tiền');
  if(!own&&!msg&&missing<=0&&!discounted&&!pair(next,which)&&!lots.some(Boolean)){
   q('.help143').textContent='Chọn ô'+(s.id==='food'?' · Giao cơm để xây miễn phí':s.job?' · '+deal:'');
  }
  receipt=JSON.stringify([which,where,move,lots,price,LD.coins]);
 }
 function build(){
  const now=performance.now();
  if(!shell.open||now-committedAt<550||mode!=='menu'||G.Q59Tap?.active)return;
  const p=plan();
  if(!p.ready||p.price>LD.coins||!Number.isSafeInteger(LD.coins))return;
  if(receipt!==JSON.stringify([which,where,move,p.lots,p.price,LD.coins])){render('Giá đã đổi. Xem lại trước khi xây.');return}
  const old=LD.pho143,wallet=LD.coins;
  LD.pho143={v:1,lots:p.next};LD.coins-=p.price;
  let saved=false;
  try{saved=ldSave()===true}catch{}
  if(!saved){
   if(old===undefined)delete LD.pho143;else LD.pho143=old;
   LD.coins=wallet;render('Chưa lưu được. Tải lại trước khi xây.');return;
  }
  committedAt=now;
  const message=move?'Đã dời · không mất phí':(p.own?'Đã nâng':'Đã xây')+' · '+statName[p.s.stat]+' '+fmt(p.after[p.s.stat]);
  move=false;render(message);tiles[where].focus({preventScroll:true});
  tiles[where].classList.add('done143');
  try{G.Q59Sound?.play('bell')}catch{}
 }
 function open(prefer){
  if(mode!=='menu'||G.Q59Tap?.active||G.Q444StreetHub?.active||G.Q72Life.read().run)return false;
  if(!shell)prepare();
  if(shell.open)return true;
  const i=shops.findIndex(s=>s.id===prefer),lots=read();
  const unbuilt=[0,2,1,3].find(j=>slot(lots,j)<0);
  where=1;chooseShop(i>=0?i:unbuilt??0);
  shell.classList.toggle('still143',!!G.Q4J?.state?.reduce);
  shell.showModal();animateStreet();tiles[where].focus({preventScroll:true});
  return true;
 }
 function key(e){
  if(!shell?.open||!shell.contains(D.activeElement))return false;
  e.stopImmediatePropagation();
  if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return true;
  e.preventDefault();
  const k=e.key,t=D.activeElement;
  if(k==='Escape'&&!e.repeat){if(move)q('#phoMove143').click();else shell.close()}
  else if((k==='Enter'||k===' ')&&!e.repeat&&t.matches('button'))t.click();
  else if(/^Arrow(Left|Right|Up|Down)$/.test(k)){
   const h=k==='ArrowLeft'||k==='ArrowRight',dir=k==='ArrowUp'||k==='ArrowLeft'?-1:1;
   const groups=[[q('#phoBack143')],tiles.slice(0,3),tiles.slice(3),choices.slice(0,2),choices.slice(2),
    [q('#phoMove143'),q('#phoBuild143')].filter(b=>!b.hidden&&!b.disabled)].filter(a=>a.length);
   const r=groups.findIndex(a=>a.includes(t)),line=groups[r];
   if(!line){tiles[where].focus();return true}
   const col=line.indexOf(t),next=h?line:groups[(r+dir+groups.length)%groups.length];
   next[h?(col+dir+line.length)%line.length:Math.min(col,next.length-1)].focus();
  }
  return true;
 }
 G.QPho143=Object.freeze({open,key,bonus,hint,jobTip});
})();
