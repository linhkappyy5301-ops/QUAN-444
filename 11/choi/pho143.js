// Khu phố • eight lots on the quay. LD owns both purchases and the wallet,
// so a stale tab, failed save or imported account cannot split a payment.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.QPho143||!G.Q72Life)return;
 const shops=[
  {id:'food',name:'Cơm sườn',art:'com-tam',stat:'hp',cost:120,up:1600,job:'Giao cơm',discount:120},
  {id:'bread',name:'Xe bánh mì',art:'banh-mi',stat:'hp',cost:700,up:4200},
  {id:'photo',name:'Tiệm ảnh',stat:'atk',cost:180,up:2200,job:'Thu mẫu dị thể',discount:60},
  {id:'shop',name:'Sửa xe',art:'sua-xe',stat:'atk',cost:900,up:6400},
  {id:'shelter',name:'Khu bảo hộ',art:'nha-pho',stat:'shelter',cost:360,up:2400},
  {id:'watch',name:'Chốt gác',art:'chot-bao-ve',stat:'watch',cost:450,up:3000},
  {id:'hq',name:'Trụ sở Xuân Về',short:'Trụ sở',art:'nha-pho',stat:'hq',cost:1250,up:5400},
  {id:'cafe',name:'Cà phê',art:'oc',stat:'cafe',cost:660,up:3600}
 ].map(Object.freeze);
 Object.freeze(shops);
 const elevations=Object.freeze({food:3.4,bread:2.25,photo:3.7,shop:3.5,shelter:6.8,watch:2.8,hq:8.2,cafe:3.2});
 const elevation=(id,lv=1)=>(elevations[id]||3.2)*(1+.025*Math.max(0,lv-1));
 const cap=5,power=[0,1,3,6,10,15],upgrade=[0,1,3,7,15];
 const crew=[
  {id:'oc',index:2,name:'Ông Ốc',skill:'Ném vỏ ốc làm choáng một con.',cost:450},
  {id:'hoa',index:3,name:'Hỏa',skill:'Ném lửa trúng cả cụm.',cost:700},
  {id:'bac',index:4,name:'Bạc',skill:'Bắn xa, nhắm con mạnh nhất.',cost:850}
 ];
 const milestones=[
  [1,'Mở hàng',50,0],[4,'Hẻm lên đèn',160,1],[8,'Phố đông vui',600,2],
  [12,'Chợ đêm',1250,3],[18,'Bến sầm uất',2800,5],[24,'Phố phồn hoa',5800,8],
  [30,'Phố không ngủ',9900,10],[36,'Cảng rực sáng',14400,12],[40,'Trái tim Quận 444',21000,18]
 ];
 // Reward IDs 101..145 belong to service levels. A change of tenant
 // preserves the level, so it cannot award the same milestone again.
 const prizes=[...milestones,[103,'Phố mở cửa',110,1],[109,'Dịch vụ đầu hẻm',510,2],
  [118,'Hàng quán đông vui',1750,3],[130,'Năm khu kết nối',3200,5],[145,'Đèn sáng khắp quận',6900,9]];
 const reached=(id,city)=>id>100?city.serviceLevel>=id-100:city.level>=id;
 const statName={hp:'Máu',atk:'Công',shelter:'Bảo hộ',watch:'Gác phố'};
 const cellNames=['A1','A2','A3','A4','B1','B2','B3','B4'];
 const places=['Phố Ốc Vỏ Rỗng','Bến Hàm Cá','Bến Cửa Mang','Phường Rỉ Sét','Hẻm cơ khí'];
 const offers=z=>G.QGoi144?.services?.[z]||[];
 const plans=()=>G.QGoi144?.plans||[];
 const shopAt=(z,id)=>offers(z).find(c=>c.id===id);
 const validPlan=n=>Number.isInteger(n)&&n>=0&&n<plans().length;
 const validSeat=n=>Number.isInteger(n)&&n>=0&&n<3;
 const currentZone=()=>{
  const {area=0,stage=0}=G.QDo99?.state||{};
  return Number.isInteger(area)&&area>=0&&area<places.length&&(area!==2||stage>=5)?area:0;
 };
 // The store belongs to a street, not to a single business. Reopening the
 // same lot with another service keeps the level and replaces only its perk.
 function serviceState(data){
  const perks={};
  let serviceLevel=0;
  const services=places.map((_,z)=>Array.from({length:3},(_,i)=>{
   const lot=Array.isArray(data.services?.[z])&&data.services[z][i];
   if(!lot||!shopAt(z,lot.id)||!Number.isInteger(lot.lv)||lot.lv<1||lot.lv>3)return null;
   serviceLevel+=lot.lv;
   perks[lot.id]=(perks[lot.id]||0)+lot.lv;
   return {id:lot.id,lv:lot.lv};
  }));
  return {services,serviceLevel,perks,plan:validPlan(data.plan)?data.plan:-1};
 }
 const money=n=>G.QTien999?.balance(n)??(n+' xu');
 const fmt=n=>'+'+Math.round(n*100)+'%';
 const valid=n=>Number.isInteger(n)&&n>=0&&n<cellNames.length;
 function read(){
  const lots=Array(cellNames.length).fill(null),used=new Set();
  if(LD.pho143?.v===1&&Array.isArray(LD.pho143.lots)){
   const old=LD.pho143.lots.length<=6;
   for(let i=0;i<lots.length;i++){
    const b=LD.pho143.lots[i];
    if(b&&shops.some(s=>s.id===b.id)&&Number.isInteger(b.lv)&&b.lv>=1&&b.lv<=cap&&!used.has(b.id)){
     lots[old&&i>=3?i+1:i]={id:b.id,lv:b.lv};used.add(b.id);
    }
   }
  }
  return lots;
 }
 const slot=(lots,i)=>lots.findIndex(b=>b?.id===shops[i].id);
 const row=i=>Math.floor(i/4);
 function pair(lots,i){
  const a=slot(lots,i),b=slot(lots,i^1);
  return a>=0&&b>=0&&(Math.abs(a-b)===4||row(a)===row(b)&&Math.abs(a-b)===1);
 }
 function buffs(lots,perks=serviceState(LD.pho143?.v===1?LD.pho143:{}).perks){
  const stat=i=>power[lots[slot(lots,i)]?.lv||0];
  const total=i=>(stat(i)+stat(i+1)+(pair(lots,i)?2:0))/100;
  const extra=G.QGoi144?.effects(perks)||{hp:0,atk:0};
  return {hp:Math.round((total(0)+extra.hp)*100)/100,atk:Math.round((total(2)+extra.atk)*100)/100};
 }
 // Keep v1 lots and the existing LD transaction. Derived strength, membership,
 // unlocks and rewards are validated on every read, including imported saves.
 function status(lots=read()){
  const level=lots.reduce((n,b)=>n+(b?.lv||0),0);
  const shelter=lots[slot(lots,4)]?.lv||0,watch=lots[slot(lots,5)]?.lv||0;
  const seats=Math.ceil(watch/2),support=watch+Number(pair(lots,4));
  const data=LD.pho143?.v===1?LD.pho143:{};
  const guards=crew.filter(c=>Array.isArray(data.guards)&&data.guards.includes(c.id)).slice(0,seats).map(c=>({...c}));
  const claimed=prizes.filter(([n])=>Array.isArray(data.claimed)&&data.claimed.includes(n)).map(([n])=>n);
  const next=milestones.find(([n])=>n>level)?.[0]||0;
  const hq=lots[slot(lots,6)]?.lv||0,cafe=lots[slot(lots,7)]?.lv||0;
  const local=serviceState(data);
  const totals={level,serviceLevel:local.serviceLevel};
  const ready=prizes.filter(([n])=>reached(n,totals)&&!claimed.includes(n)).length;
  return {level,guards,shelter,watch,seats,support,hq,cafe,cafePair:pair(lots,6),bonuses:buffs(lots,local.perks),claimed,next,ready,...local};
 }
 const bonus=()=>buffs(read());
 function hint(){
  const b=bonus();
  return [b.hp&&'Máu '+fmt(b.hp),b.atk&&'Công '+fmt(b.atk)].filter(Boolean).join(' · ')||'Xây quán · +1% máu';
 }
 const eligible=s=>s.id==='food'?G.Q72Life.deliveries()>0:(G.Q72Life.read().work86[0]>0||Object.keys(G.QReview444?.snapshot().photo?.receipts||{}).length>0||(G.Q78Album?.status()?.count||0)>0);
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
  shelter:svg('M0 11 12 1 24 11 21 14 20 13V23H4V13L3 14ZM10 10V13H7V17H10V20H14V17H17V13H14V10Z'),
  watch:svg('M12 1 22 5V12Q21 19 12 23Q3 19 2 12V5ZM12 5V19Q18 16 18 11V8Z'),
  hq:svg('M0 11 12 1 24 11 21 14 20 13V23H14V16H10V23H4V13L3 14Z'),
  cafe:svg('M2 7H20Q27 8 21 15L17 16 14 19H6L2 15ZM18 10V13Q23 10 18 10ZM2 20H20L18 23H4ZM7 5Q5 2 9 0L10 5ZM12 5Q10 2 14 0L15 5Z'),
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
  steam(210,402)+steam(306,397)+lights(80,348)+lights(372,324),
  overlay('400 444',steam(102,201)+lights(346,165)),
  '',
  overlay('425 469',`<g transform="translate(146 344)"><circle r="31" fill="#241710" stroke="#b17d44" stroke-width="5"/><path data-actor="flywheel" stroke="#cb8c47" stroke-width="8" d="M0 -30V30M-26 -15 26 15M-26 15 26 -15"/><circle r="9" fill="#26190e" stroke="#e8ad62" stroke-width="4"/></g>`+lights(68,325)+lights(373,299))
 ];
 // Register signage with each source prop, in both the builder and the street.
 function sign(i,live,custom){
  if(i===0)return overlay('421 508',`<g transform="translate(78 239) rotate(-5 132 27)">
   <path fill="#271a14" stroke="#150c08" stroke-width="7" d="M0 0H271L263 32 271 62H0L8 33Z"/>
   <path fill="none" stroke="#a67b4a" stroke-width="3" d="M12 6H260L255 31 260 56H12L16 29Z"/>
   <text x="135" y="45" font-family="serif" font-size="37" font-weight="bold" text-anchor="middle" fill="#fff3d9">CƠM SƯỜN</text>
  </g>`+(live?effects[0]:''));
  const cafe=i===7,hq=i===6,watch=i===5;
  const title=custom||['BẢO HỘ','GÁC','XUÂN VỀ','CÀ PHÊ'][i-4],plate=hq?'#852e1b':watch?'#754125':'#263a31';
  const door='<path fill="#25190f" d="M84 575H298V681H84Z"/><path fill="#d8943d" d="M95 588H155V648H95ZM225 588H285V648H225Z"/><path d="M125 589V648M255 589V648M96 617H285"/>';
  return overlay(cafe?'327 461':watch?'205 346':'356 756',`<g stroke="#180f09" stroke-width="7" stroke-linejoin="round">
   ${i===4||hq?door:''}
   <g transform="${cafe?'translate(39 191)':watch?'translate(32 114) scale(.55)':'translate(65 487)'} rotate(-5 126 36)">
    <path fill="${plate}" d="M0 0H245L240 29 247 71H0L9 33Z"/>
    <path fill="none" stroke="#c9995b" stroke-width="3" d="M16 8H236L233 26 237 62H14L19 31Z"/>
    <text stroke="none" text-anchor="middle" font-family="serif" font-size="${title.length>7?30:39}" font-weight="bold" fill="#ffeac2" x="124" y="51">${title}</text>
   </g>
   ${cafe?'<path fill="#46281c" d="M85 180Q139 85 220 170L219 185 90 194Z"/><path fill="#21140e" d="M64 310 253 296 263 369 62 386Z"/><path fill="#ecc688" d="M129 316L131 354 169 362 184 327 151 333 153 356 183 363 220 341 221 302Z"/><path fill="#b45132" d="M104 313 173 306 170 357 123 364Z"/>':
   watch?'':'<path fill="'+plate+'" d="M100 434 121 387 188 378 259 407 250 469 105 482Z"/><path fill="#edc88a" d="'+(hq?'M122 434Q174 362 229 421Q178 488 122 434Z':'M161 398H194V415H219V444H193V461H162V444H138V415H161Z')+'"/>'+(hq?'<ellipse cx="175" cy="428" rx="11" ry="20" fill="#1d180a"/>':'')}
  </g>`);
 }
 function art(i,live=false,lv=1){
  const s=shops[i],face=i===2?darkroom:`<img alt="" draggable="false" src="${asset}${s.art}.webp">${i===0||i>=4?sign(i,live):live?effects[i]:''}`;
  return '<span class="house143 '+s.id+'143" style="--scale143:'+elevation(s.id,lv)/elevation('hq',5)+'" aria-hidden="true">'+face+'</span>';
 }
 function serviceArt(s){
  const titles={night:'CÀ PHÊ',patrol:'DÂN PHÒNG',rescue:'CỨU ĐÒ',bunker:'HẦM TRÚ',clinic:'Y TẾ',radio:'VÔ TUYẾN',ink:'XĂM'};
  const regular={oc:7,'chot-bao-ve':5,'nha-pho':s.id==='clinic'?4:6}[s.art];
  const extra={kitchen:['312 431',159,193],blade:['425 469',224,235],steel:['583 732',309,482],cannon:['420 304',213,200],supply:['420 304',213,200]}[s.id];
  const plate=extra?overlay(extra[0],`<g transform="translate(${extra[1]} ${extra[2]}) rotate(-5)">
   <path d="M-130 -28H130L122 2 129 29H-127L-120 0Z" stroke="#170e09" stroke-width="7" fill="#44281c"/>
   <text y="13" text-anchor="middle" font-size="32" font-family="serif" font-weight="bold" fill="#ffeac2">${s.name.toUpperCase()}</text></g>`):sign(regular,false,titles[s.id]);
  return '<span class="print144" aria-hidden="true"><img alt="" draggable="false" src="'+asset+s.art+'.webp">'+plate+'</span>';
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
 let actors=[],rides=[],walkers=[],timer,elapsed=0,last=0;
 function traffic(level){
  const road=q('.road143'),bikes=1+Math.min(2,Math.floor(level/12));
  const people=level?1+Math.floor(level/8):0;
  if(rides.length===bikes&&walkers.length===people)return;
  road.innerHTML=courier.repeat(bikes);
  rides=[...road.children];
  walkers=Array.from({length:people},(_,i)=>{
   const el=D.createElement('canvas');
   el.width=90;el.height=112;road.append(el);
   return {el,id:[1,5,10,7,8,9][i],ctx:el.getContext('2d')};
  });
  positionActors(elapsed/1000);
 }
 function positionActors(t){
  rides.forEach((el,i)=>{el.style.transform='translateX('+((t*10+46+i*130/rides.length)%130-15)+'%)'});
  walkers.forEach(({el,id,ctx},i)=>{
   const dir=i%2?1:-1,pos=((t*3+23+i*41)%112)-6;
   el.style.left=(dir>0?pos:100-pos)+'%';
   ctx.clearRect(0,0,90,112);
   G.V10Residents?.draw(ctx,45,108,102,id,t,true,dir);
  });
 }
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
  positionActors(t);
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
 let shell,tiles,choices,which,where,move,receipt,committedAt=-Infinity,page='build',fromMap=false;
 let zone=0,seat=0,pick='',guide=false;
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
   <div class="tabs144" role="group" aria-label="Quản lý khu phố">
    <button type="button" data-pho="build">Xây phố</button>
    <button type="button" data-pho="services">Dịch vụ</button>
    <button type="button" data-pho="guards">Canh phố</button>
    <button type="button" data-pho="milestones">Mốc phố</button>
   </div>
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
     <nav aria-label="Công trình">${shops.map((s,i)=>'<button type="button" data-shop="'+i+'">'+art(i)+'<b>'+(s.short||s.name)+'</b><small></small></button>').join('')}</nav>
     <div class="ticket143">
      <div class="name143"><h3></h3><span></span></div>
      <p class="help143" role="status"></p>
      <div class="actions143">
       <button type="button" id="phoMove143"></button>
       <button type="button" id="phoBuild143"></button>
      </div>
     </div>
    </section>
    <section class="ledger144" hidden>
     <h3></h3>
     <div class="rows144"></div>
     <div class="note144" role="status"></div>
    </section>
   </div>
   <section class="services144" hidden>
    <div class="local144">
     <h3></h3>
     <div class="plots144"></div>
     <div class="suggest144"></div>
    </div>
    <div class="offers144">
     <div class="menu144"></div>
     <div class="slip144">
      <b></b>
      <p role="status"></p>
      <button type="button" id="serviceBuy144"></button>
     </div>
    </div>
   </section>`;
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
  for(const b of shell.querySelectorAll('[data-pho]'))b.onclick=()=>switchPage(b.dataset.pho);
  q('.services144').onclick=e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled)return;
   if(b.dataset.seat!=null){seat=Number(b.dataset.seat);pick='';guide=false}
   else if(b.dataset.offer){pick=b.dataset.offer}
   else if(b.dataset.guide!=null)guide=!guide;
   else if(b.dataset.plan!=null){trade('plan',Number(b.dataset.plan));return}
   else if(b.id==='serviceBuy144'){trade('service');return}
   else return;
   const selector=b.dataset.seat!=null?'[data-seat="'+seat+'"]':b.dataset.offer?'[data-offer="'+pick+'"]':'[data-guide]';
   render();q(selector)?.focus({preventScroll:true});
  };
  q('.ledger144').onclick=e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled)return;
   if(b.dataset.build){page='build';chooseShop(shops.findIndex(s=>s.id===b.dataset.build));q('#phoBuild143').focus();return}
   if(b.dataset.hire)trade('hire',b.dataset.hire);
   if(b.dataset.claim)trade('claim',Number(b.dataset.claim));
  };
  D.addEventListener('visibilitychange',animateStreet);
  reduced.addEventListener?.('change',animateStreet);
  shell.addEventListener('close',()=>{
   if(shell.open)return;
   clearTimeout(timer);last=0;
   if(!fromMap&&mode==='menu'&&!D.querySelector('dialog[open]'))G.Q72Life.open(true);
   const label=D.querySelector('#life72 [data-life=build143] small');
   if(label)label.textContent=hint();
  });
 }
 function switchPage(name){
  page=name;move=false;guide=false;chooseShop(which);
  q('.rows144').scrollTop=0;
 }
 function chooseShop(i){
  const lots=read(),own=slot(lots,i);
  which=i;move=false;
  if(own>=0)where=own;
  else if(!valid(where)||lots[where])where=[1,0,2,3,5,4,6,7].find(j=>!lots[j]);
  render();
 }
 function chooseLot(i){
  const lots=read();
  page='build';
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
  const basePrice=move?0:own?s.up*(upgrade[level]||0):s.cost-(discounted?s.discount:0);
  const reinforcements=LD.review444?.mine?.district;
  const iron=!move&&['shelter','watch'].includes(s.id)&&Number.isSafeInteger(reinforcements)?Math.min(2,Math.max(0,reinforcements))*5:0;
  const price=Math.ceil(basePrice*(100-iron)/100);
  const ready=move?own&&where!==from:own?from===where&&level<cap:!lots[where];
  if(ready){
   if(move)[next[from],next[where]]=[next[where],next[from]];
   else next[where]={id:s.id,lv:level+1};
  }
  return {s,lots,next,from,level,own,discounted,price,iron,ready,after:buffs(next),before:buffs(lots)};
 }
 function updateTile(b,i,p){
  const {lots,next}=p,shop=next[i],idx=shops.findIndex(s=>s.id===shop?.id);
  const ghost=shop&&shop.id!==lots[i]?.id,selected=i===where;
  b.className=[shop?'built143':'vacant143',ghost?'ghost143':'',shop&&pair(next,idx)?'pair143':''].join(' ');
  b.setAttribute('aria-pressed',String(selected));
  b.setAttribute('aria-label',cellNames[i]+' · '+(lots[i]?shops.find(s=>s.id===lots[i].id).name+' · Cấp '+lots[i].lv:'Ô trống')+(ghost?' · Xem trước '+shops[idx].name:''));
  const state=idx+'/'+shop?.lv+'/'+!!ghost;
  if(b.dataset.render===state)return;
  b.dataset.render=state;
  b.innerHTML=shop?art(idx,true,shop.lv)+'<span class="badge143">'+(ghost?'Xem trước':icons[shops[idx].stat]+' '+lots[i].lv)+'</span>':'<i>'+icons.plus+'</i>';
 }
 function render(msg=''){
  const p=plan(),{s,lots,next,own,level,before,after,discounted,ready,price}=p;
  const city=status(lots),building=page==='build';
  const local=page==='services';
  q('.dock143').hidden=local;
  q('.services144').hidden=!local;
  q('#phoName143').textContent='Khu phố · '+city.level;
  q('.order143').hidden=!building;
  q('.ledger144').hidden=building;
  for(const b of shell.querySelectorAll('[data-pho]')){
   b.setAttribute('aria-pressed',String(b.dataset.pho===page));
   if(b.dataset.pho==='milestones')b.textContent=city.ready?'Nhận '+city.ready+' quà':'Mốc phố';
  }
  q('.cash143 b').textContent=money(LD.coins);
  if(local){renderServices(city,msg);receipt=quote(lots,price);return}
  traffic(city.level);
  tiles.forEach((b,i)=>updateTile(b,i,building?p:{lots,next:lots}));
  actors=shell.querySelectorAll('.lots143 [data-actor],.road143 [data-actor]');
  receipt=quote(lots,price);
  if(!building){renderLedger(city,msg);return}
  const cost=price?money(price):'Miễn phí';
  const missing=price-LD.coins;
  const title=!move?own?'Nâng cấp':'Xây':lots[where]&&where!==p.from?'Đổi chỗ':'Dời tới đây';
  const action=q('#phoBuild143'),shift=q('#phoMove143');
  q('.stats143').innerHTML=['hp','atk'].map(k=>'<span>'+icons[k]+statName[k]+' <b>'+fmt(before[k])+'</b>'+(before[k]!==after[k]?'<strong class="'+(before[k]>after[k]?'loss143':'')+'">→ '+fmt(after[k])+'</strong>':'')+'</span>').join('');
  choices.forEach((b,i)=>{
   const lv=lots[slot(lots,i)]?.lv||0;
   b.setAttribute('aria-pressed',String(i===which));
   b.querySelector('small').innerHTML=icons[shops[i].stat]+(lv?'Cấp '+lv:i>=4?['Dân giúp','Thuê người','Đỡ đòn','Hồi EN'][i-4]:'+1% '+statName[shops[i].stat].toLowerCase());
  });
  q('.name143 h3').textContent=s.name;
  q('.name143 span').textContent=move?'Dời chỗ':p.iron?'Rỉ âm −'+p.iron+'%':own?'Cấp '+level+'/'+cap:discounted?'Đã giảm '+money(s.discount):'Ô '+cellNames[where];
  const paired=pair(next,which),mate=shops[which^1].name;
  const deal=s.id==='food'?'Giao cơm để xây miễn phí':'Thu mẫu dị thể giảm '+money(s.discount||0);
  const to=level+Number(ready&&!move);
  const post=which===6?'Chặn đòn đầu khi săn. Dân và đội gác +'+to*10+'% công.':
    which===7?'Hồi '+(to+Number(paired))+' EN/giây cho cả đội khi săn.':
    which===4?'Dân gần quái đánh giúp. Mỗi cấp tăng lực và tốc độ.':
    'Thuê '+Math.ceil(to/2)+' người ở Canh phố. Lực gác cấp '+(to+Number(paired))+'.';
  const link=which>=6?'1 EN/giây':'1 cấp gác';
  const prompt=move&&where===p.from?'Chọn ô muốn dời tới':!own&&s.job&&!discounted?deal:
    which>=4?post+' '+(paired?'Đã cộng '+link+' nhờ '+mate+'.':'Cạnh '+mate+' thêm '+link+'.'):
    (paired?'Cạnh ':'Đặt cạnh ')+mate+' · +2% '+statName[s.stat].toLowerCase();
  q('.help143').textContent=msg||prompt;
  shift.hidden=!own;shift.innerHTML=move?'Hủy':icons.move+' Dời';
  action.hidden=!move&&level===cap;
  action.disabled=!ready||missing>0;
  action.innerHTML='<span>'+title+'</span><b>'+(!ready?'':cost)+'</b>';
  if(missing>0&&ready&&!msg)q('.help143').textContent='Thiếu '+money(missing)+' · '+(which>=4?post:!own&&s.job&&!discounted?deal:'Nhận kèo kiếm tiền');
  if(which<4&&!own&&!msg&&missing<=0&&!discounted&&!pair(next,which)&&!lots.some(Boolean)){
   q('.help143').textContent='Chọn ô'+(s.id==='food'?' · Giao cơm để xây miễn phí':s.job?' · '+deal:'');
  }
 }

 function proposal(city){
  const offer=shopAt(zone,pick),old=city.services[zone][seat];
  if(!offer)return null;
  const swap=!!old&&old.id!==pick,max=!!old&&!swap&&old.lv===3;
  const lv=old?old.lv+Number(!swap&&!max):1;
  return {offer,old,swap,max,lv,price:swap||max?0:offer.cost*[0,1,3,9][lv]};
 }
 function previewEffect(city,old,lv){
  const key={kitchen:'hp',clinic:'hp',ink:'atk',blade:'atk',night:'regen',patrol:'armor',bunker:'armor',steel:'armor',
   rescue:'rescue',radio:'reach',supply:'aid',cannon:'fire'}[pick];
  const name={hp:'Máu đội',atk:'Công đội',regen:'Hồi EN',armor:'Giảm sát thương',rescue:'Hồi máu qua ải',
   reach:'Tầm đánh của dân',aid:'Hồi từ hộp máu',fire:'Công của dân'}[key];
  const next={...city.perks};
  if(old)next[old.id]-=old.lv;
  next[pick]=(next[pick]||0)+lv;
  function display(perks){
   const v=G.QGoi144.effects(perks)[key];
   const amount=key==='regen'?v:(v-Number(['reach','aid','fire'].includes(key)))*100;
   return String(Math.round(amount*10)/10).replace('.',',')+(key==='regen'?' EN/s':'%');
  }
  const from=display(city.perks),to=display(next);
  return name+' '+(from===to?to:from+' → '+to);
 }
 function renderServices(city,msg){
  const slots=city.services[zone],plan=plans()[city.plan];
  const target=i=>shopAt(zone,plan?.targets[zone][i]);
  if(!shopAt(zone,pick))pick=target(seat)?.id||slots[seat]?.id||offers(zone)[0].id;
  const {offer,old,swap,max,price,lv}=proposal(city);
  const preview=serviceArt;
  q('.local144 h3').innerHTML=places[zone]+'<small>Máu '+fmt(city.bonuses.hp)+' · Công '+fmt(city.bonuses.atk)+'</small>';
  q('.plots144').innerHTML=slots.map((b,i)=>{
   const store=shopAt(zone,b?.id),goal=target(i);
   return '<button type="button" data-seat="'+i+'" aria-pressed="'+(seat===i)+'">'+
    '<span>'+(store?preview(store):icons.plus)+'</span><b>'+(store?store.name:'Ô '+(i+1))+'</b>'+
    '<small>'+(goal&&goal.id!==b?.id?'→ '+goal.name:store?(goal?'✓ ':'')+'Cấp '+b.lv+'/3':'Còn trống')+'</small></button>';
  }).join('');
  q('.suggest144').innerHTML='<button type="button" data-guide aria-expanded="'+guide+'">'+(guide?'Trở về':'Gợi ý')+'</button><span>'+
   (guide?'Chọn hướng xây cho 5 khu':plan?plan.name+' · '+plan.targets.reduce((n,row,z)=>n+row.filter((id,i)=>city.services[z][i]?.id===id).length,0)+'/15':'Có thể mở nhiều quán cùng loại.')+'</span>';
  const menu=q('.menu144'),slip=q('.slip144');
  slip.hidden=guide;menu.classList.toggle('plans144',guide);
  if(guide){
   menu.innerHTML=plans().map((p,i)=>'<button data-plan="'+i+'" aria-pressed="'+(i===city.plan)+'"><b>'+p.name+'</b><small>'+p.desc+'</small></button>').join('')+
    '<button data-plan="-1" aria-pressed="'+(city.plan===-1)+'"><b>Tự chọn</b><small>Chỉ đổi gợi ý. Giữ nguyên công trình và tiền.</small></button>';
   return;
  }
  menu.innerHTML=offers(zone).map(c=>'<button data-offer="'+c.id+'" aria-pressed="'+(pick===c.id)+'">'+preview(c)+'<b>'+c.name+'</b><small>'+c.desc+' mỗi cấp</small></button>').join('');
  const action=q('#serviceBuy144');
  q('.slip144 b').textContent=offer.name+' · Cấp '+lv+'/3';
  const effect=previewEffect(city,old,lv);
  q('.slip144 p').textContent=msg||(swap?'Mất hiệu ứng '+shopAt(zone,old.id).name+'. ':'')+effect;
  action.disabled=max||price>LD.coins;
  action.textContent=max?'Đã tối đa':swap?'Đổi miễn phí · Giữ cấp':(old?'Nâng cấp':'Xây')+' · '+money(price)+(price>LD.coins?' · Thiếu '+money(price-LD.coins):'');
 }
 function renderLedger(city,msg){
  const {guards,seats,level,watch,support,claimed}=city;
  const list=q('.rows144'),note=q('.note144'),header=q('.ledger144 h3');
  q('.stats143').innerHTML='<span>'+icons.hp+'Máu '+fmt(city.bonuses.hp)+'</span><span>'+icons.atk+'Công '+fmt(city.bonuses.atk)+'</span>';
  note.textContent='';
  if(page==='guards'){
   header.textContent='Đội canh phố · '+guards.length+'/'+seats;
   list.innerHTML=crew.map(c=>{
    const hired=guards.some(g=>g.id===c.id),full=guards.length>=seats;
    return '<div class="row144"><canvas aria-hidden="true" width="128" height="164"></canvas><div><b>'+c.name+'</b><small>'+c.skill+'</small></div>'+
     '<button data-hire="'+c.id+'" '+(hired||full||c.cost>LD.coins?'disabled':'')+'>'+(hired?'Đang gác':'Thuê<br>'+money(c.cost))+'</button></div>';
   }).join('');
   [...list.querySelectorAll('canvas')].forEach((c,i)=>G.V10Residents?.draw(c.getContext('2d'),64,159,149,crew[i].index,0,false,1));
   const more=guards.length>=seats&&seats<crew.length;
   note.innerHTML='<span></span>'+(more?'<button data-build="watch">'+(watch?'Nâng chốt':'Xây chốt')+'</button>':'');
   note.firstElementChild.textContent=msg||(more?watch?'Lên chốt cấp '+(seats*2+1)+' để thuê thêm người.':'Xây Chốt gác để thuê người canh phố.':
    'Lực gác cấp '+support+' · Thuê một lần, đánh giúp khi săn ở phố.');
  }else{
   header.textContent='Phố '+level+'/40 · Dịch vụ '+city.serviceLevel+'/45';
   const order=([id])=>claimed.includes(id)?2:reached(id,city)?0:1;
   list.innerHTML=prizes.slice().sort((a,b)=>order(a)-order(b)).map(([id,name,cash,gems])=>{
    const paid=claimed.includes(id),ready=reached(id,city)&&!paid;
    const service=id>100,n=service?id-100:id,progress=service?city.serviceLevel:level;
    return '<div class="row144"><strong><small>'+(service?'Dịch vụ':'Phố')+'</small>'+n+'</strong><div><b>'+name+'</b><small>+'+money(cash)+(gems?' · +'+gems+' tiêu bản':'')+'</small></div>'+
     '<button data-claim="'+id+'" '+(ready?'':'disabled')+'>'+(paid?'Đã nhận':ready?'Nhận':progress+'/'+n)+'</button></div>';
   }).join('');
   note.textContent=msg||'Xây hoặc nâng cấp để nhận quà. Đổi dịch vụ giữ nguyên cấp.';
  }
 }
 const fromStreet=()=>G.QDo99?.active===true;
 const allowed=()=>(mode==='menu'||fromStreet()&&(mode==='board'||mode==='hq'))&&!G.Q59Tap?.active&&(!G.Q444StreetHub?.active||fromStreet())&&!G.Q72Life.read().run;
 const quote=(lots,price)=>JSON.stringify([page,which,where,move,lots,price,zone,seat,pick,guide,LD.coins,LD.crystals,LD.pho143]);
 function build(){trade('build')}
 function trade(kind,id){
  const now=performance.now();
  if(!shell.open||now-committedAt<550||!allowed()||fromStreet()!==fromMap)return;
  const p=plan(),city=status(p.lots);
  if(receipt!==quote(p.lots,p.price)){render('Dữ liệu đã đổi. Xem lại trước khi xác nhận.');return}
  const old=LD.pho143,wallet=LD.coins,stock=LD.crystals;
  const district={v:1,lots:p.lots,guards:city.guards.map(g=>g.id),claimed:city.claimed,services:city.services,plan:city.plan};
  let cash=0,gems=0,message='';
  if(kind==='build'&&page==='build'){
   if(!p.ready)return;
   district.lots=p.next;cash=-p.price;
   const extra=which===4?'Dân gần quái đánh giúp':which===5?'Mở Canh phố để thuê người':
    which===6?'Chặn đòn đầu mỗi kèo':which===7?'Hồi EN khi săn':statName[p.s.stat]+' '+fmt(p.after[p.s.stat]);
   message=move?'Đã dời · không mất phí':(p.own?'Đã nâng':'Đã xây')+' · '+extra;
  }else if(kind==='hire'&&page==='guards'){
   const candidate=crew.find(c=>c.id===id);
   if(!candidate||district.guards.includes(id)||district.guards.length>=city.seats)return;
   district.guards.push(id);cash=-candidate.cost;
   message=candidate.name+' đã nhận gác · Sẵn sàng đánh giúp.';
  }else if(kind==='plan'&&page==='services'&&guide){
   if(!validPlan(id)&&id!==-1)return;
   district.plan=id;
   message=validPlan(id)?'Đã chọn hướng xây. Mỗi ô đều có thể đổi.':'Đã tắt gợi ý.';
  }else if(kind==='service'&&page==='services'&&!guide){
   if(!validSeat(seat)||zone!==currentZone())return;
   const s=proposal(city);
   if(!s||s.max||!Number.isSafeInteger(s.price)||s.price<0)return;
   district.services[zone][seat]={id:pick,lv:s.lv};cash=-s.price;
   message=(s.swap?'Đã đổi miễn phí':s.old?'Đã nâng':'Đã xây')+' · '+s.offer.name+' cấp '+s.lv;
  }else if(kind==='claim'&&page==='milestones'){
   const prize=prizes.find(([n])=>n===id);
   if(!prize||!reached(id,city)||district.claimed.includes(id))return;
   district.claimed.push(id);cash=prize[2];gems=prize[3];
   message='Đã nhận '+money(cash)+(gems?' và '+gems+' tiêu bản.':'.');
  }else return;
  if(![wallet,stock,wallet+cash,stock+gems].every(n=>Number.isSafeInteger(n)&&n>=0))return;
  let saved=false;
  try{if(G.QReview444?.commitPatch)saved=G.QReview444.commitPatch({pho143:district,coins:wallet+cash,crystals:stock+gems});else{LD.pho143=district;LD.coins=wallet+cash;LD.crystals=stock+gems;saved=ldSave()===true}}catch{}
  if(!saved){
   if(old===undefined)delete LD.pho143;else LD.pho143=old;
   LD.coins=wallet;LD.crystals=stock;render('Chưa lưu được. Tải lại để thử lại.');return;
  }
  committedAt=now;
  if(kind==='plan'){guide=false;pick=''}
  move=false;render(message);
  if(kind==='build'){
   tiles[where].focus({preventScroll:true});tiles[where].classList.add('done143');
  }else if(page==='services'){
   q('[data-seat="'+seat+'"]').focus({preventScroll:true});
  }else{
   (q('.rows144 button:enabled')||q('.note144 button')||q('[data-pho="'+page+'"]')).focus();
  }
  try{if(G.Q444SFX)G.Q444SFX.emit('city.'+kind);else G.Q59Sound?.play('bell')}catch{}
 }
 function open(prefer,lotIndex,area=currentZone()){
  if(!allowed())return false;
  if(!shell)prepare();
  if(shell.open)return true;
  fromMap=fromStreet();
  q('#phoBack143').innerHTML=icons.back+(fromMap?' Về phố':' Về đảo');
  page=['milestones','guards','services'].includes(prefer)?prefer:'build';
  zone=area===currentZone()?area:currentZone();
  seat=page==='services'&&validSeat(lotIndex)?lotIndex:0;pick='';guide=false;
  const lots=read();
  where=valid(lotIndex)?lotIndex:1;
  const i=shops.findIndex(s=>s.id===(prefer||lots[lotIndex]?.id));
  const unbuilt=[0,2,4,5,1,3,6,7].find(j=>slot(lots,j)<0);
  chooseShop(i>=0?i:unbuilt??0);
  shell.classList.toggle('still143',!!G.Q4J?.state?.reduce);
  shell.showModal();animateStreet();
  (page==='build'?tiles[where]:q('[data-pho="'+page+'"]')).focus({preventScroll:true});
  q('.rows144').scrollTop=0;
  return true;
 }
 function key(e){
  if(!shell?.open||!shell.contains(D.activeElement))return false;
  e.stopImmediatePropagation();
  if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return true;
  e.preventDefault();
  const k=e.key,t=D.activeElement;
  if(k==='Escape'&&!e.repeat){if(move)q('#phoMove143').click();else if(page==='services'&&guide)q('[data-guide]').click();else shell.close()}
  else if((k==='Enter'||k===' ')&&!e.repeat&&t.matches('button'))t.click();
  else if(/^Arrow(Left|Right|Up|Down)$/.test(k)){
   const h=k==='ArrowLeft'||k==='ArrowRight',dir=k==='ArrowUp'||k==='ArrowLeft'?-1:1;
   const groups=[[q('#phoBack143')],[...shell.querySelectorAll('[data-pho]')]];
   if(page==='services'){
    for(const cls of ['.plots144','.suggest144','.menu144','.slip144']){
     const buttons=[...shell.querySelectorAll(cls+' button:enabled')].filter(b=>b.offsetWidth>0);
     if(buttons.length)groups.push(buttons);
    }
   }else groups.push(tiles.slice(0,4),tiles.slice(4));
   if(page==='build'){
    const cols=getComputedStyle(q('nav')).gridTemplateColumns.split(' ').length;
    for(let j=0;j<choices.length;j+=cols)groups.push(choices.slice(j,j+cols));
    const buttons=[q('#phoMove143'),q('#phoBuild143')].filter(b=>!b.hidden&&!b.disabled);
    if(buttons.length)groups.push(buttons);
   }else if(page!=='services')for(const button of shell.querySelectorAll('.ledger144 button:enabled'))groups.push([button]);
   const r=groups.findIndex(a=>a.includes(t)),line=groups[r];
   if(!line){tiles[where].focus();return true}
   const col=line.indexOf(t),next=h?line:groups[(r+dir+groups.length)%groups.length];
   next[h?(col+dir+line.length)%line.length:Math.min(col,next.length-1)].focus();
  }
  return true;
 }
 function validDistrict(d){return d?.v===1&&Array.isArray(d.lots)&&d.lots.length===8&&d.lots.every(b=>!b||shops.some(x=>x.id===b.id)&&Number.isInteger(b.lv)&&b.lv>=1&&b.lv<=5)&&new Set(d.lots.filter(Boolean).map(b=>b.id)).size===d.lots.filter(Boolean).length&&Array.isArray(d.services)&&d.services.length===5&&d.services.every((row,z)=>Array.isArray(row)&&row.length===3&&row.every(b=>!b||shopAt(z,b.id)&&Number.isInteger(b.lv)&&b.lv>=1&&b.lv<=3))&&Array.isArray(d.guards)&&d.guards.every(id=>crew.some(c=>c.id===id))&&new Set(d.guards).size===d.guards.length&&Array.isArray(d.claimed)&&d.claimed.every(id=>prizes.some(p=>p[0]===id))&&new Set(d.claimed).size===d.claimed.length&&(d.plan===-1||validPlan(d.plan));}
 G.QPho143=Object.freeze({open,key,bonus,hint,jobTip,read,validDistrict,status:()=>status(),shops,art,elevation,courier:()=>courier,get services(){return G.QGoi144?.services}});
 G.QStreetCity444=Object.freeze({read(zone){const c=G.Q25Clock?.read(),life=G.Q72Life.read(),town=status(),lots=read(),local=town.services[zone]||[],density=Math.min(1,(town.level/40+town.serviceLevel/45+local.reduce((n,b)=>n+(b?.lv||0),0)/9)/2);return {day:c?.day??((life.week-1)*7+1+Math.floor(life.slot/2)),hour:life.slot%2?18:8,evening:life.slot%2===1,density,lots}}});
})();
