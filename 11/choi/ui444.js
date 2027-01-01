'use strict';
// QUẬN 444 · UI "Hẻm Máy" (mobile touch layer). Loads LAST, after district25.js.
// Wraps update/draw/updateHUD/ui/pause without editing earlier files. Reversible: remove this script + ui444.css.
const U4={T:44,G:22,grid:false,stick:{id:null,x:0,y:0,ox:0,oy:0,mag:0},step:null,stepT:0,path:null,pathGoal:null,pathCB:null,
 combat:false,combatT:0,pin:null,expanded:false,expandAt:0,navPath:[],navAt:0,cells:null,cellsFor:null,info:null,ctxKind:'idle',touch:false};
try{U4.grid=JSON.parse(localStorage.getItem('qt444-ui')||'{}').grid===true}catch(e){}
function u4Save(){try{localStorage.setItem('qt444-ui',JSON.stringify({grid:U4.grid}))}catch(e){}}
const u4$=id=>document.getElementById(id);
const u4Portrait=()=>!!(document.body&&document.body.classList&&document.body.classList.contains('u4portrait'));
const u4h=(tag,attrs={},html='')=>{let e=document.createElement(tag);for(let k in attrs)e.setAttribute(k,attrs[k]);e.innerHTML=html;return e};
// v3 · khung hình theo màn máy (cảm ứng): ay = vị trí dọc của camera trên màn (0..1), port = đang cầm dọc
const U4V={ay:.55,port:false,k:1,displayScale:1};

// ---------- world <-> screen ----------
// Cache geometry until the viewport or HUD changes. Projecting the edge
// marker and all tap candidates no longer forces layout on each draw.
function u4CanvasBox(){
 if(U4V.box)return U4V.box;
 const c=u4$('game'),r=c?.getBoundingClientRect?.();
 if(!r?.width||!r.height)return null;
 const cover=typeof getComputedStyle==='function'&&getComputedStyle(c).objectFit==='cover';
 const s=(cover?Math.max:Math.min)(r.width/VW,r.height/VH);
 return U4V.box={s,ox:r.left+(r.width-VW*s)/2,oy:r.top+(r.height-VH*s)/2};
}
function u4W2S(x,y,z=0){let b=u4CanvasBox();if(!b)return [0,0];let p=pr(x,y,z);return [b.ox+p[0]*b.s,b.oy+p[1]*b.s]}
function u4S2W(sx,sy){let b=u4CanvasBox();if(!b)return null;let cx=(sx-b.ox)/b.s,cy=(sy-b.oy)/b.s,a=(cx-VW*.5)/IZOOM,bb=(cy-VH*U4V.ay)/(ID*IZOOM),det=IX*IX+IY*IY;return {x:ixCam+(IX*a-IY*bb)/det,y:iyCam+(IY*a+IX*bb)/det}}
// screen-input vector that update() turns into world direction (dx,dy)
function u4Steer(dx,dy,mag=1){let det=IX*IX+IY*IY,sx=(IX*dx+IY*dy)/det,sy=(-IY*dx+IX*dy)/det,m=Math.hypot(sx,sy)||1;return {x:sx/m*mag,y:sy/m*mag}}

// ---------- path finding on a 22-unit grid ----------
function u4Cells(){if(U4.cellsFor===buildings)return U4.cells;let G=U4.G,cols=Math.ceil(IW/G),rows=Math.ceil(IH/G),a=new Uint8Array(cols*rows);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)a[r*cols+c]=clearAt(c*G+G/2,r*G+G/2,17)?1:0;U4.cells={a,cols,rows};U4.cellsFor=buildings;return U4.cells}
function u4LineClear(a,b){let d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/10);for(let j=1;j<=n;j++)if(!clearAt(a.x+(b.x-a.x)*j/n,a.y+(b.y-a.y)*j/n,17))return false;return true}
// A* on the existing collision grid. Diagonals cost 14 and orthogonal
// steps cost 10. The octile heuristic never overestimates either cost.
// Indices reside in one binary heap per grid. Only final turns escape it.
function u4Search(grid,start,goal,from){
 const {a,cols,rows}=grid,n=cols*rows,G=U4.G;
 const work=grid.search76??={
  cost:new Int32Array(n),score:new Int32Array(n),prev:new Int32Array(n),
  at:new Int32Array(n),heap:new Int32Array(n),path:new Int32Array(n)
 };
 const {cost,score,prev,at,heap,path}=work;
 const gx=goal%cols,gy=goal/cols|0;
 let count=0;
 const before=(i,j)=>score[i]===score[j]?cost[i]>cost[j]:score[i]<score[j];
 function put(i){
  let p=at[i]===-1?count++:at[i];
  while(p>0){
   const parent=(p-1)>>1,h=heap[parent];if(!before(i,h))break;
   heap[p]=h;at[h]=p;p=parent;
  }
  heap[p]=i;at[i]=p;
 }
 function pop(){
  const v=heap[0],end=heap[--count];let k=0;
  while(2*k+1<count){
   let child=2*k+1;
   if(child+1<count&&before(heap[child+1],heap[child]))child++;
   if(!before(heap[child],end))break;
   heap[k]=heap[child];at[heap[k]]=k;k=child;
  }
  if(count){heap[k]=end;at[end]=k}
  at[v]=-2;return v;
 }
 at.fill(-1);cost[start]=score[start]=0;put(start);
 while(count){
  const k=pop();if(k===goal)break;
  const x=k%cols,y=k/cols|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   const u=x+dx,v=y+dy;if(u<0||v<0||u>=cols||v>=rows)continue;
   const j=v*cols+u;if(at[j]===-2||!a[j])continue;
   if(dx&&dy&&(!a[y*cols+u]||!a[v*cols+x]))continue;
   const g=cost[k]+(dx&&dy?14:10);
   if(at[j]>=0&&g>=cost[j])continue;
   const X=Math.abs(u-gx),Y=Math.abs(v-gy);
   cost[j]=g;score[j]=g+10*Math.max(X,Y)+4*Math.min(X,Y);prev[j]=k;put(j);
  }
 }
 if(at[goal]!==-2)return null;
 let len=0;
 for(let k=goal;k!==start;k=prev[k])path[len++]=k;
 const out=[],probe={x:0,y:0};let cur=from;
 for(let i=len-1;i>=0;i--){
  const k=path[i];
  if(i){
   const next=path[i-1];
   probe.x=(next%cols+.5)*G;probe.y=((next/cols|0)+.5)*G;
   if(u4LineClear(cur,probe))continue;
  }
  cur={x:(k%cols+.5)*G,y:((k/cols|0)+.5)*G};out.push(cur);
 }
 return out;
}
function u4FindPath(from,to){let {a,cols,rows}=u4Cells(),G=U4.G,cell=p=>[Math.max(0,Math.min(cols-1,Math.floor(p.x/G))),Math.max(0,Math.min(rows-1,Math.floor(p.y/G)))];
 let [sc,sr]=cell(from),[tc,tr]=cell(to);if(!a[tr*cols+tc]){let best=null,bd=1e9;for(let r=-4;r<=4;r++)for(let c=-4;c<=4;c++){let cc=tc+c,rr=tr+r;if(cc>=0&&rr>=0&&cc<cols&&rr<rows&&a[rr*cols+cc]&&c*c+r*r<bd){bd=c*c+r*r;best=[cc,rr]}}if(!best)return null;[tc,tr]=best}
 return u4Search(U4.cells,sr*cols+sc,tr*cols+tc,from);
}
function u4Go(target,cb=null){let p=u4FindPath(player,target);if(p&&!p.length)p.push({x:player.x,y:player.y});if(!p){toast('KHÔNG CÓ ĐƯỜNG TỚI ĐÓ');return false}U4.path=p;U4.pathGoal=target;U4.pathCB=cb;U4.step=null;return true}
function u4Cancel(){U4.path=null;U4.pathCB=null;U4.pathGoal=null}

// ---------- navigation / quest ----------
function u4Nearest(list){let best=null,bd=1e9;for(let o of list){let d=dist(o,player);if(d<bd){bd=d;best=o}}return best}
function u4ObjTarget(label){if(!player)return null;
 if(label==='Thu tiêu bản')return u4Nearest(crystals.filter(c=>!c.got));if(label==='Thu dấu vết')return u4Nearest(specimens.filter(s=>!s.got));
 if(label==='Hạ dị thể')return u4Nearest(enemies.filter(e=>!e.dead));if(label.startsWith('Hạ '))return boss&&!boss.dead?boss:null;return null}
function u4Objectives(){return typeof ldObjective==='function'&&ldContract?ldObjective(ldContract,true):[]}
function u4NavTarget(){
 const room=typeof Q4!=='undefined'&&ldAccepted?Q4.spec:null;
 // A contract can meet its overall kill quota while a later wave still locks the gate.
 if(room?.dem&&U4.pin===-1&&globalThis.Q61?.canTalk()){
  const b=buildings.find(v=>v.record===room.chapter);
  if(b&&!(globalThis.Q4DEM.state.bits&(1<<room.chapter)))return {t:b,label:'Băng cư dân',goal:'Gặp '+b.sgActor.name};
  U4.pin=null;
 }
 if(room&&q4StageClear()&&!q4Final()){U4.pin=null;return {t:EXIT,label:'Cửa ải',goal:'Tới cửa ải '+(Q4.idx+2)}}
 const objs=u4Objectives(),pick=o=>{if(!o||o.have>=o.need)return null;const t=u4ObjTarget(o.label);return t?{t,label:o.label,goal:o.label+' '+Math.min(o.have,o.need)+'/'+o.need}:null};
 if(U4.pin!==null){const n=pick(objs[U4.pin]);if(n)return n;U4.pin=null}
 for(const o of objs){const n=pick(o);if(n)return n}
 if(room&&!q4StageClear()){
  const mob=u4Nearest(enemies.filter(e=>!e.dead));
  const remain=enemies.filter(e=>!e.dead).length+Q4.spawns.length+Q4.waves.reduce((a,w)=>a+w.length,0);
  if(mob)return {t:mob,label:'Hạ dị thể',goal:'Hạ '+remain+' con để mở cổng'};
  if(room.boss&&boss&&!boss.dead)return {t:boss,label:'Hạ '+(boss.name||'Mồm Cống'),goal:'Hạ '+(boss.name||'Mồm Cống')};
  if(remain)return {t:null,label:'Đợt dị thể',goal:'Đợt tới · '+remain+' dị thể'};
  if(found<room.needC)return {t:u4ObjTarget('Thu tiêu bản'),label:'Thu tiêu bản',goal:'Thu tiêu bản '+found+'/'+room.needC};
  if(archive.length<room.needS)return {t:u4ObjTarget('Thu dấu vết'),label:'Thu dấu vết',goal:'Thu dấu vết '+archive.length+'/'+room.needS};
  return {t:null,label:'Cửa ải',goal:'Cửa ải chưa mở'};
 }
 return {t:EXIT,label:'Cổng thoát',goal:'Tới cổng thoát'};
}

// ---------- skill info (live numbers) ----------
function u4SkillInfo(id){let c=party[active],ch=chars[active],buff=1+buffs.length*.19,evo=over>0,fx=n=>Math.round(n*10)/10;
 let he=(ch.role.split('·')[1]||'').trim();
 if(id==='attack'){let dmg=Math.round(c.atk*buff*(evo?1.8:1)),cd=basicPeriod95(c);
  if(ch.key==='ghost')return {name:'Nanh Bạc',he,rows:['Sát thương '+dmg+' · Tầm 500 · 5 EN','Lowkey · Ngưng 1,5 giây, đòn kế ×2.','Mỗi phát trúng thêm 1 dấu Siết Bóng, tối đa 3.']};
  if(ch.key==='thien'||ch.key==='khang'){
   const dao=ch.key==='thien',split=!dao&&evo;
   const name=dao?(evo?'Én chớp':'Phi dao'):'Thả bướm';
   const eff=dao?'Dấu 3 giây · Xuyên ảnh từ xa.':'Bắn theo hướng đi. Bùa giữ 4 giây, dùng Lên đèn để nổ.';
   return {name,he,rows:[split?'Sát thương '+Math.round(c.atk*buff*1.8*.68)+' × 3 luồng':'Sát thương '+dmg,
    'Hồi '+fx(cd)+' s · Tốn 5 EN · Tầm 500',eff+(dao&&evo?' Điện lan thêm 1 mục tiêu.':'')]};
  }
  let name=active===0?'Đòn cận chiến':active===1?'Đạn ảnh':'Tên tinh thể',eff=active===0?'Đánh mọi quái phía trước.':active===1?'Đánh dấu 5 giây. Quái nhận thêm 25% sát thương.':(evo?'Bắn 3 tên, kết tinh địch 2,1 giây.':'Tiến hóa bắn 3 tên, kết tinh địch.');
  return {name,he,rows:['Sát thương '+dmg+(buffs.length?' (Flash ×'+buffs.length+')':'')+(evo?' · TIẾN HÓA ×1.8':''),'Hồi '+fx(cd)+' s · Tốn 5 EN · Tầm '+(active===0?(evo?110:86):500),eff]}}
 if(id==='dash')return {name:'Lướt',he:'Cơ động',rows:['18 EN · Hồi '+fx(.8*(ldHas('haste')?.72:1))+' s','Miễn sát thương 0,26 giây · Né chuẩn +8 EN',ch.key==='khang'?'Thả bướm gieo bùa lên quái gần.':globalThis.QHard991?.enabled?'Né chuẩn, đánh trả trong 2 giây để phá giáp.':'Kèo săn · Né chuẩn, đánh trúng trong 2 giây để hồi 10 EN.']};
 if(id==='jump')return {name:'Nhảy',he:'Cơ động',rows:['Bấm lần hai trên không để nhảy đôi.','Lên cao tránh đạn và đòn cận chiến.','0 EN']};
 if(id==='over'){
  const form=duyForm994(active);
  const bonus=ch.key==='ghost'?'QUÁI! lêDUY đánh cùng. Nanh Bạc lan thêm 1 mục tiêu.':ch.key==='thien'?'Hóa én. Điện lan thêm 1 mục tiêu.':
   ch.key==='khang'?'3 luồng bướm, mỗi luồng gây 68% sát thương.':'';
  return {name:form?.title||'Quá tải · '+ch.evolution,he,rows:[
   evo?'Đang '+(form?.name.toLowerCase()||'tiến hóa')+' · còn '+Math.ceil(over)+' s':'Tích '+Math.floor(charge)+'% · Đòn trúng '+Math.min(combatHits,4)+'/4',
   EVOTIME+' giây · Sát thương ×1,8 · Tốc độ ×1,16',
   bonus||(form?'Cần đầy thanh lực và 4 đòn trúng.'+(form.sixArms?' Ra chiêu để hiện sáu tay.':''):'Đầy lực và đánh trúng 4 lần.')]};
 }
 if(id==='bag'){let g=LD_GEARS[ldGear]||{name:'Trang bị',desc:''};return {name:g.name,he:'Túi đồ',rows:[...(ldGear==='medkit'?[ldKitUsed?'Đã dùng':'Hồi 35 HP một lần. Bấm dùng hoặc tự dùng dưới 40% HP.']:['Đang có hiệu lực',g.desc]),...(globalThis.QFood444?.available()?[ 'Bấm mở túi · tự chọn nông sản hoặc cứu thương.']:[])]}}
 if(id.startsWith('sup')){
  const i=Number(id.slice(3)),spec=assists75[i];
  if(!spec||!supports().includes(i))return null;
  const cd=fx(supportDelay(i)*(ldHas('summon')?.7:1));
  return {name:chars[i].name+' · '+chars[i].support,he:(chars[i].role.split('·')[1]||'').trim(),
   rows:['Tầm '+spec.r+' · Hồi '+cd+' s'+(supportCD[i]>0?' · còn '+fx(supportCD[i])+' s':' · SẴN SÀNG'),spec.info]};
 }
 if(id==='act'){let k=U4.ctxKind;return {name:'Hành động',he:'Bối cảnh',rows:[k==='talk'?'Nói chuyện hoặc mở cửa hàng.':k==='gate'?'Tự đi tới cổng thoát.':'Đến gần để nhặt vật chứng.','Dọn xong ải, gặp dân để trò chuyện.']}}
 if(id==='run')return {name:'Rút lui',he:'Hợp đồng',rows:['Giữ 1 giây để rút về menu.','Bỏ kèo sẽ mất thưởng.']};
 return null}
function u4ShowInfo(id,anchor){let d=u4SkillInfo(id),el=u4$('u4info');if(!d||!el)return;el.innerHTML='<div class="u4infoHead"><b>'+d.name+'</b><span>'+(d.he||'')+'</span></div>'+d.rows.map(r=>'<p>'+r+'</p>').join('');el.classList.add('show');U4.info=id}
function u4HideInfo(){let el=u4$('u4info');if(el)el.classList.remove('show');U4.info=null}

// ---------- buttons ----------
// opts: down(fn) fires on press, up(fn) fires on short release, hold(ms)=info delay, holdAct(fn) replaces info, release(fn) always on release
// Each gesture owns a pointer. Interruptions release every held action without firing taps.
const u4ReleaseInputs=[];
// A contact outlives its hit target on some WebViews, particularly when a
// second finger hides a button. Keep a fallback for failed pointer capture.
const u4Contacts=new Map();
function u4Capture(el,e,end,move){
 const id=e.pointerId;
 u4Contacts.set(id,{el,end,move});
 try{el.setPointerCapture(id)}catch(_){}
}
for(const type of ['pointermove','pointerup','pointercancel']){
 document.addEventListener(type,e=>{
  const c=u4Contacts.get(e.pointerId);
  if(!c)return;
  if(e.target===c.el||c.el.contains?.(e.target))return;
  if(type==='pointermove')c.move?.(e);
  else c.end(e);
 },true);
}
function u4Inside(el,e,slop=12){
 slop*=U4V.displayScale;
 if(!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return true;
 const r=el.getBoundingClientRect();
 return e.clientX>=r.left-slop&&e.clientX<=r.left+r.width+slop&&
  e.clientY>=r.top-slop&&e.clientY<=r.top+r.height+slop;
}
function u4Btn(el,opts){
 let timer=null,held=false,pid=null;
 const end=e=>{
  if(pid===null||(e&&e.pointerId!==pid))return;
  u4Contacts.delete(pid);
  // A normal tap survives pointerup. OS cancellation or a lost capture
  // discards only the command owned by this finger.
  if(e&&e.type!=='pointerup')globalThis.Q76Control?.cancelPointer(pid);
  pid=null;clearTimeout(timer);el.classList.remove('pressed');
  const wasHeld=held;held=false;
  if(opts.release)opts.release();
  if(wasHeld)u4HideInfo();
  if(!wasHeld&&opts.up&&e?.type==='pointerup'&&mode==='play'&&u4Inside(el,e))opts.up();
 };
 const move=e=>{if(opts.up&&pid===e.pointerId&&!u4Inside(el,e))end()};
 u4ReleaseInputs.push(()=>end());
 el.addEventListener('pointerdown',e=>{
  if(mode!=='play'||pid!==null||e.button>0)return;
  e.preventDefault();e.stopPropagation();pid=e.pointerId;
  u4Capture(el,e,end,move);
  held=false;el.classList.add('pressed');
  if(opts.down)opts.down(pid);
  if(pid===null||(!opts.info&&!opts.holdAct))return;
  timer=setTimeout(()=>{
   if(pid===null||mode!=='play')return;
   held=true;
   if(opts.holdAct)opts.holdAct();
   else if(opts.info)u4ShowInfo(typeof opts.info==='function'?opts.info():opts.info,el)
  },opts.hold||450)
 });
 el.addEventListener('pointermove',move);
 for(let n of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,end);
 el.addEventListener('contextmenu',e=>e.preventDefault())
}
function u4UseKit(skipFood=false){if(mode!=='play')return;if(!skipFood&&globalThis.QFood444?.openBag())return;let p=party[active];if(ldGear!=='medkit'){toast((LD_GEARS[ldGear]||{name:'TRANG BỊ'}).name.toUpperCase()+' · ĐANG CÓ HIỆU LỰC');return}if(ldKitUsed){toast('TÚI CỨU THƯƠNG ĐÃ DÙNG');return}if(p.hp>=p.maxhp){toast('HP ĐANG ĐẦY');return}const before=p.hp;p.hp=Math.min(p.maxhp,p.hp+35);ldKitUsed=true;
 globalThis.Q1393HP?.record(p,before,'kit');
 burst(player.x,player.y,'#88e5bb',16);toast('TÚI CỨU THƯƠNG · +'+Math.round(p.hp-before)+' HP')}
function u4Act(){if(mode!=='play')return;let k=U4.ctxKind;if(k==='gate')u4Go(EXIT);else scan()}

// ---------- build DOM ----------
function u4Build(){if(u4$('u4'))return;let vp=u4$('viewport');if(!vp)return;
 let L=u4h('div',{id:'u4',class:'hidden'});
 L.innerHTML=
 '<div id="u4pad" aria-label="Vùng di chuyển: kéo để đi, chạm để tới điểm"></div>'+
 '<div id="u4stick" aria-hidden="true"><div class="u4ring"></div><div class="u4knob"></div></div>'+
 '<div id="u4stat"><div class="u4face"><img id="u4faceImg" alt=""></div><div class="u4bars"><div class="u4name" id="u4name"></div><div class="u4lcd"><i id="u4hp"></i><span id="u4hpTxt"></span></div><div class="u4lcd en"><i id="u4en"></i></div></div></div>'+
 '<div id="u4quest"><div class="u4pill" tabindex="0" role="button" aria-expanded="false" aria-controls="u4more" aria-label="Mở nhiệm vụ, giữ để tự đi"><span class="u4gem">◆</span><span id="u4goal"></span><span id="u4arrow">➤</span><span id="u4dist"></span><span class="u4chev">▾</span></div><div class="u4more" id="u4more"></div></div>'+
 '<div id="u4top"><button id="u4menu" aria-label="Menu tạm dừng">☰</button><button id="u4run" aria-label="Rút lui: giữ 1 giây"><b>RÚT</b><i></i></button></div>'+
 '<div id="u4edge" aria-hidden="true">➤</div>'+
 '<div id="u4info" role="status"></div>'+
 '<div id="u4lcdbar"><span id="u4lcdText"></span><span id="u4lcdMode"></span></div>'+
 '<div id="u4cluster">'+
  '<button class="u4b u4main" id="u4attack" aria-label="Đánh"><span>✦</span><small>ĐÁNH</small></button>'+
  '<button class="u4b u4main" id="u4act" aria-label="Hành động"><span id="u4actIcon">▣</span><small id="u4actTxt"></small></button>'+
  '<button class="u4b" id="u4dash" aria-label="Lướt"><span>»</span><small>LƯỚT</small></button>'+
  '<button class="u4b" id="u4jump" aria-label="Nhảy"><span>↑</span><small>NHẢY</small></button>'+
  '<button class="u4b" id="u4over" aria-label="Quá tải"><span>◈</span><small>QUÁ TẢI</small></button>'+
  '<button class="u4b u4sm" id="u4bag" aria-label="Túi đồ"><span>✚</span><small>TÚI</small></button>'+
  '<button class="u4b u4sup" id="u4sup0" aria-label="Hỗ trợ 1"><img alt=""><small></small></button>'+
  '<button class="u4b u4sup" id="u4sup1" aria-label="Hỗ trợ 2"><img alt=""><small></small></button>'+
 '</div>';
 vp.appendChild(L);
 // minimap lives inside the expanded tracker
 let more=u4$('u4more');more.innerHTML='<div class="u4list" id="u4list"></div><div class="u4side"><div id="u4mapSlot"></div><div class="u4res" id="u4res"></div></div><div class="u4hint"><span class="hintTouch59">Vuốt lên thu gọn · Giữ mục tiêu để tự đi</span><span class="hintPC59">↑ ↓ chọn · Enter ghim · N tự đi · Esc đóng</span></div>';
 let mm=u4$('minimap');if(mm)u4$('u4mapSlot').appendChild(mm);
 u4Bind()}
function u4Bind(){
 u4Btn(u4$('u4attack'),{down:()=>{keys.attack=true;attack()},release:()=>{keys.attack=false}});
 u4Btn(u4$('u4dash'),{down:id=>{u4Cancel();dash(id)},info:'dash'});
 u4Btn(u4$('u4jump'),{down:id=>jump(id),info:'jump'});
 u4Btn(u4$('u4over'),{up:()=>overload(),info:'over',hold:350});
 u4Btn(u4$('u4bag'),{up:u4UseKit,info:'bag',hold:350});
 u4Btn(u4$('u4act'),{up:u4Act,holdAct:()=>{if(!ldTryInteract(true))u4ShowInfo('act')},hold:400});
 for(let k=0;k<2;k++)u4Btn(u4$('u4sup'+k),{up:()=>{let i=supports()[k];if(i!==undefined)support(i)},info:()=>'sup'+(supports()[k]??-1),hold:350});
 u4$('u4menu').addEventListener('click',()=>{if(mode==='play')pause()});
 // RÚT: hold 1 s
 let rb=u4$('u4run'),rt=null,rid=null;
 const stopRun=e=>{if(e&&rid!==e.pointerId)return;if(e?.type==='pointerup'&&mode==='play')toast('Giữ RÚT 1 giây để rời kèo');clearTimeout(rt);rid=null;rb.classList.remove('arming')};
 rb.addEventListener('pointerdown',e=>{
  if(mode!=='play'||rid!==null||e.button>0)return;
  e.preventDefault();rid=e.pointerId;rb.classList.add('arming');
  rt=setTimeout(()=>{stopRun();if(mode==='play')u4AskRetreat()},1000)
 });
 for(let n of ['pointerup','pointercancel','pointerleave','lostpointercapture'])rb.addEventListener(n,stopRun);
 u4ReleaseInputs.push(()=>stopRun());
 // Quest gestures are captured so a swipe out of the pill cannot arm a phantom route.
 const pill=u4$('u4quest').querySelector('.u4pill');let qs=null;
 function endQuest(e){
  if(!qs||(e&&e.pointerId!==qs.id))return;
  const old=qs;clearTimeout(qs.timer);qs=null;
  if(e?.type!=='pointerup'||old.long||mode!=='play')return;
  const dy=(e.clientY-old.y)/U4V.displayScale;
  u4Expand(Math.abs(dy)>18?dy>0:!U4.expanded)
 }
 pill.addEventListener('pointerdown',e=>{
  if(qs||mode!=='play'||e.button>0)return;
  e.preventDefault();qs={id:e.pointerId,y:e.clientY,long:false};
  try{pill.setPointerCapture(e.pointerId)}catch(_){}
  qs.timer=setTimeout(()=>{
   if(!qs||mode!=='play')return;
   qs.long=true;const n=u4NavTarget();
   if(n?.t&&u4Go(n.t)){u4Expand(false);toast('TỰ ĐI TỚI · '+n.label.toUpperCase())}
  },500)
 });
 pill.addEventListener('pointermove',e=>{if(qs&&qs.id===e.pointerId&&Math.abs(e.clientY-qs.y)>12*U4V.displayScale)clearTimeout(qs.timer)});
 for(const n of ['pointerup','pointercancel','lostpointercapture'])pill.addEventListener(n,endQuest);
 u4ReleaseInputs.push(()=>endQuest());
 pill.addEventListener('keydown',e=>{
  if(mode==='play'&&!e.repeat&&['Enter',' '].includes(e.key)){
    e.preventDefault();e.stopPropagation();u4Expand(!U4.expanded)
  }
 });
 let ms=null;u4$('u4more').addEventListener('pointerdown',e=>{ms=e.clientY;U4.expandAt=Date.now()});u4$('u4more').addEventListener('pointerup',e=>{if(ms!==null&&e.clientY-ms<-25*U4V.displayScale)u4Expand(false);ms=null});
 u4$('u4list').addEventListener('click',e=>{let b=e.target.closest('[data-pin]');if(!b)return;let i=+b.dataset.pin;U4.pin=U4.pin===i?null:i;U4.expandAt=Date.now();u4RenderQuest(true)});
 // Keep a possible world tap separate from movement. A stray second
 // finger must never steal the stick or queue auto-walk on release.
 const pad=u4$('u4pad'),s=U4.stick,st=u4$('u4stick'),knob=st.querySelector('.u4knob');
 let tap=null;
 function finishTap(e){
  if(!tap||(e&&e.pointerId!==tap.id))return;
  const t=tap;tap=null;u4Contacts.delete(t.id);
  if(e?.type==='pointerup'&&mode==='play'&&s.id===null&&Date.now()-t.at<260&&
   Math.hypot(e.clientX-t.x,e.clientY-t.y)<9*U4V.displayScale)u4Tap(e.clientX,e.clientY);
 }
 function stopStick(e){
  if(s.id===null||(e&&s.id!==e.pointerId))return;
  u4Contacts.delete(s.id);s.id=null;s.x=s.y=s.mag=joy.x=joy.y=0;
  st.classList.remove('on','sprint');
  knob.style.transform='translate(-50%,-50%)';
  u4StickHome();
 }
 function move(e){
  if(tap?.id===e.pointerId&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>=9*U4V.displayScale)finishTap();
  if(s.id!==e.pointerId)return;
  if(mode!=='play'||(e.pointerType==='mouse'&&e.buttons===0)){stopStick(e);return}
  const R=s.radius,px=e.clientX/U4V.displayScale,py=e.clientY/U4V.displayScale;
  let x=px-s.ox,y=py-s.oy,d=Math.hypot(x,y);
  // Carry the origin with an overextended thumb. Reversal then takes at
  // most one radius even after a long sweep across the screen.
  if(d>R){
   x*=R/d;y*=R/d;d=R;
   s.ox=px-x;s.oy=py-y;
   st.style.left=s.ox-s.left+'px';st.style.top=s.oy-s.top+'px';
  }
  const live=d>=Math.max(4,R*.10);
  // Undo vertical foreshortening for free thumb steering, then preserve
  // the original analog magnitude. Grid, keyboard and path vectors are separate.
  const sy=U4.grid?y:y/ID;
  s.mag=live?d/R:0;
  const scale=s.mag/(Math.hypot(x,sy)||1);
  s.x=joy.x=x*scale;s.y=joy.y=sy*scale;
  if(live&&U4.path)u4Cancel();
  knob.style.transform='translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px))';
  st.classList.toggle('sprint',s.mag>.93);
 }
 function end(e){finishTap(e);stopStick(e)}
 u4ReleaseInputs.push(()=>end());
 document.addEventListener('pointerdown',e=>{
  if(tap&&e.pointerId!==tap.id)finishTap();
 },true);
 pad.addEventListener('pointerdown',e=>{
  if(mode!=='play'||e.button>0)return;
  e.preventDefault();
  if(U4.expanded){u4Expand(false);return}
  if(s.id!==null)return;
  const r=u4StickBox(pad),x=e.clientX/U4V.displayScale,y=e.clientY/U4V.displayScale;
  const onRing=u4OnStickHome(x,y,r);
  if(!onRing&&!u4InStickZone(x,y,r)){
   if(tap||u4Contacts.size||e.isPrimary===false)return;
   tap={id:e.pointerId,x:e.clientX,y:e.clientY,at:Date.now()};
   u4Capture(pad,e,finishTap,move);
   return;
  }
  finishTap();u4Cancel();U4.step=null;
  const home=u4HomePoint(r);
  Object.assign(s,{id:e.pointerId,radius:u4StickR(),left:r.left,top:r.top,
   ox:onRing?r.left+home.x:x,oy:onRing?r.top+home.y:y});
  u4Capture(pad,e,stopStick,move);
  st.style.setProperty('--r',s.radius+'px');st.classList.remove('idle');
  st.style.left=s.ox-r.left+'px';st.style.top=s.oy-r.top+'px';st.classList.add('on');
  move(e);
 });
 pad.addEventListener('pointermove',move);
 for(const n of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(n,end);
 pad.addEventListener('contextmenu',e=>e.preventDefault());
 // Desktop target is the actual canvas. Letterbox bars and HUD controls never steer.
 u4$('game').addEventListener('click',e=>{
  if(U4.touch||mode!=='play'||e.button!==0)return;
  if(U4.expanded){u4Expand(false);return}
  const box=u4CanvasBox();
  if(!box||e.clientX<box.ox||e.clientY<box.oy||e.clientX>box.ox+VW*box.s||e.clientY>box.oy+VH*box.s)return;
  u4Tap(e.clientX,e.clientY)
 })
}
// in-game confirm (browser confirm() is blocked in sandboxed previews)
function u4AskRetreat(){if(!['play','pause'].includes(mode))return;ldModal('RÚT LUI?',ldContract?'KÈO '+ldContract.rank:'QUẬN 444','<p>Bỏ kèo sẽ mất thưởng. Tiến độ đã lưu vẫn còn.</p>',[['ĐÁNH TIẾP',play],['RÚT VỀ MENU',menu]],'pause')}
// Stick CSS uses unscaled local pixels. Taps and projection stay in client coordinates.
function u4StickBox(el){
 const r=el.getBoundingClientRect(),k=U4V.displayScale;
 return k===1?r:{left:r.left/k,top:r.top/k,width:r.width/k,height:r.height/k};
}
function u4StickR(){let m=typeof innerWidth==='number'?Math.min(innerWidth,innerHeight):400;return Math.round(Math.max(36,Math.min(54,m*.118)))}
function u4InStickZone(x,y,r){if(u4Portrait())return x<r.left+r.width*.56&&y>r.top+r.height*.5;return x<r.left+r.width*.45&&y>r.top+r.height*.28}
// joystick nghỉ: vòng mờ ở góc trái-dưới để biết chỗ đặt ngón cái; chạm vào vùng trái thì nó nhảy tới ngón tay
function u4HomePoint(r){
 const m=Math.round(u4StickR()*1.3+18*U4V.k);
 return {x:m+(U4V.left||0),y:r.height-m-(U4V.port?66:4)-(U4V.bottom||0)}
}
function u4OnStickHome(x,y,r){
 const p=u4HomePoint(r);return Math.hypot(x-r.left-p.x,y-r.top-p.y)<u4StickR()*1.25
}
function u4StickHome(){if(!U4.touch)return;try{let st=u4$('u4stick'),L=u4$('u4');if(!st||!L||!L.getBoundingClientRect)return;let R=u4StickR(),r=u4StickBox(L),home=u4HomePoint(r);
 st.style.setProperty('--r',R+'px');if(U4.stick.id!==null||!r.height)return;st.style.left=home.x+'px';st.style.top=home.y+'px';st.classList.add('idle')}catch(e){}}
function u4Expand(v){U4.expanded=v;U4.expandAt=Date.now();u4$('u4quest').classList.toggle('open',v);u4$('u4quest').querySelector?.('.u4pill')?.setAttribute?.('aria-expanded',String(v));if(v){u4RenderQuest(true);if(typeof drawMinimap==='function')drawMinimap()}}

// tap on the world: walk there; tap an object: walk + interact
function u4Tap(sx,sy){let best=null,bd=40*U4V.displayScale;const cand=(o,kind,z=18)=>{if(!o)return;let p=u4W2S(o.x,o.y,z),d=Math.hypot(p[0]-sx,p[1]-sy);if(d<bd){bd=d;best={o,kind}}};
 if(globalThis.Q61?.canTalk()){
  for(let l of ldLocations)cand(l,'talk',10);
  for(const b of buildings){
   if(b.kind==='sgnpc'&&!Q4DEM.state.seen.has(b))cand(b,'talk',28);
   if(b.kind==='lwNPC'&&!Q444LivingWorld.state.seen.has(b))cand(b,'talk',28);
  }
  for(const p of Q444Next.state.people)if(!p.done)cand(p,'talk',35);
  if(ldRival?.state==='pending')cand(ldRival,'talk',35);
 }
 for(let s of specimens)if(!s.got)cand(s,'walk',14);for(let c of crystals)if(!c.got)cand(c,'walk',14);cand(EXIT,'walk',10);
 let target=best?best.o:u4S2W(sx,sy);if(!target)return;
 let cb=null;if(best&&best.kind==='talk')cb=()=>{if(dist(player,target)<80)globalThis.Q444LivingWorld.interactAt(target)};
 if(u4Go(target,cb))u4Ping(sx,sy)}
function u4Ping(x,y){let r=u4$('u4').getBoundingClientRect(),p=u4h('div',{class:'u4ping'});p.style.left=(x-r.left)/U4V.displayScale+'px';p.style.top=(y-r.top)/U4V.displayScale+'px';u4$('u4').appendChild(p);setTimeout(()=>p.remove(),600)}

// ---------- per-frame movement wrapper ----------
const U4_MOVEKEYS=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'];
const u4_oldUpdate=update;
update=function(dt){
 if(mode!=='play'||!player){return u4_oldUpdate(dt)}
 let s=U4.stick,kx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),ky=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
 let rx=s.x+kx,ry=s.y+ky,rm=Math.min(1,Math.hypot(rx,ry));
 if((s.mag||rm>.2)&&U4.path)u4Cancel();
 let steer=null,c=party[active],sp=pace72(c);
 if(U4.path){let wp=U4.path[0];if(!wp){u4Cancel()}else{let d=dist(player,wp);if(d<(U4.path.length>1?14:6)){U4.path.shift();if(!U4.path.length){let cb=U4.pathCB;u4Cancel();if(cb)cb()}}else steer=u4Steer(wp.x-player.x,wp.y-player.y,U4.path.length>1?1:Math.min(1,d/(sp*dt+.01)))}}
 else if(U4.grid&&!player.dash){steer=u4GridStep(rx,ry,rm,dt,sp)}
 let saved=null;if(steer||U4.grid){saved={};for(let k of U4_MOVEKEYS){saved[k]=keys[k];keys[k]=false}}
 if(steer){joy.x=steer.x;joy.y=steer.y}else if(!U4.grid||player.dash){joy.x=s.x;joy.y=s.y}else{joy.x=joy.y=0}
 let sprint=(keys.shift||(U4.touch&&s.mag>.93))&&!player.dash;if(sprint)c.speed*=1.47;
 let bx=player.x,by=player.y;
 try{u4_oldUpdate(dt)}finally{if(sprint)c.speed/=1.47;if(saved)for(let k in saved)if(keys[k]===false)keys[k]=saved[k];joy.x=s.x;joy.y=s.y}
 if(U4.step){if(Math.hypot(player.x-bx,player.y-by)<.3)U4.stepT+=dt;else U4.stepT=0;if(U4.stepT>.35){U4.step=null;U4.stepT=0}}
 u4Frame(dt);u4Frame3(dt)};
// cầm dọc: cả chiều sâu của ải nằm gọn trên màn -> giữ camera ở giữa ải theo chiều sâu, map không trôi lên xuống
// và theo chiều ngang cho camera đi sát tường hơn một chút, để nhân vật mới vào ải không bị dí sát mép màn
function u4Frame3(dt){if(!U4V.port||typeof Q4==='undefined'||!Q4.R||!Q4.plan||!player)return;let R=Q4.R,depth=VH/(IX*ID*IZOOM),half=VW*.5/(IX*IZOOM);
 if(depth>R.y1-R.y0+260)iyCam=(R.y0+R.y1)/2;
 if(R.x1-R.x0>half*2){if(U4V.cx==null||Math.abs(player.x-U4V.cx)>420)U4V.cx=player.x;U4V.cx+=(player.x-U4V.cx)*Math.min(1,(dt||0)*7);ixCam=clamp(U4V.cx,R.x0+half-120,R.x1-half+120)}
 u4KeepActorVisible()
}
// Preserve the normal projection and camera easing. At room edges, constrain the
// projected avatar to the gap between the top instruments and two-thumb dock.
function u4KeepActorVisible(){
 if(!U4V.port||!player)return;
 const px=U4V.px||1,foot=pr(player.x,player.y,0),head=pr(player.x,player.y,player.z||0);
 const left=(46+U4V.left)/px,right=VW-(46+U4V.right)/px;
 const ceiling=(U4V.top+(globalThis.Signal61?.open?196:158))/px+86+(foot[1]-head[1]);
 const floor=VH-(U4V.bottom+240+Math.min(62,Math.max(20,VH*px-550)))/px;
 const lo=Math.min(floor,ceiling),hi=floor;
 const deltaX=(foot[0]-clamp(foot[0],left,right))/IZOOM;
 const deltaY=(foot[1]-clamp(foot[1],lo,hi))/(ID*IZOOM);
 ixCam+=IX*deltaX-IY*deltaY;iyCam+=IY*deltaX+IX*deltaY
}
// Routes, combat status and pins belong to a room, not to the next spawn.
if(typeof Q4!=='undefined'&&Array.isArray(Q4.onEnter))Q4.onEnter.push(()=>{
 u4Cancel();U4.step=null;U4.pin=null;U4.navAt=0;U4.navSubject98=null;U4.navPath=[];
 U4V.cx=null;U4.combat=false;U4.combatT=0;U4.ctxKind='idle'
});
function u4GridStep(rx,ry,rm,dt,sp){let T=U4.T,tc=v=>Math.floor(v/T)*T+T/2,p=player;
 if(U4.step){let d=dist(p,U4.step);if(d<=Math.max(1.5,sp*dt*1.05)){if(clearAt(U4.step.x,U4.step.y,16)){p.x=U4.step.x;p.y=U4.step.y}U4.step=null}else return u4Steer(U4.step.x-p.x,U4.step.y-p.y,1)}
 if(rm<.3)return null;
 let wx=IX*rx-IY*ry,wy=IY*rx+IX*ry,k=Math.round(Math.atan2(wy,wx)/(Math.PI/4)),dx=Math.round(Math.cos(k*Math.PI/4)),dy=Math.round(Math.sin(k*Math.PI/4));
 let cx=tc(p.x),cy=tc(p.y);if(Math.hypot(p.x-cx,p.y-cy)>3&&clearAt(cx,cy,16)){U4.step={x:cx,y:cy};return u4Steer(cx-p.x,cy-p.y,1)}
 let opts=[[dx,dy]];if(dx&&dy)opts.push([dx,0],[0,dy]);
 for(let [ax,ay] of opts){let tx=cx+ax*T,ty=cy+ay*T;if(clearAt(tx,ty,16)&&clearAt((cx+tx)/2,(cy+ty)/2,16)){U4.step={x:tx,y:ty};p.dx=ax/Math.hypot(ax,ay);p.dy=ay/Math.hypot(ax,ay);return u4Steer(tx-p.x,ty-p.y,1)}}
 // blocked: just turn to face
 let sx=IX*dx+IY*dy;if(Math.abs(sx)>.05)p.face=sx<0?-1:1;return null}

// combat state, context button, HUD
function u4Frame(dt){let p=player,fight=enemies.some(e=>!e.dead&&dist(e,p)<230&&visible(p,e))||!!(boss&&boss.awake&&!boss.dead&&dist(boss,p)<420);
 if(fight){U4.combat=true;U4.combatT=2}else if(U4.combatT>0&&(U4.combatT-=dt)<=0)U4.combat=false;
 const near=globalThis.Q61?.canTalk()&&(ldNearby()||globalThis.Q4DEM?.nearResident()||globalThis.Q444LivingWorld?.nearResident()||globalThis.Q444Next?.nearPerson());
 U4.ctxKind=near||globalThis.QGhostResidents?.nearTraining?.()?'talk':ldReady()&&dist(p,EXIT)<260?'gate':'idle';
 if(U4.expanded&&Date.now()-U4.expandAt>6000)u4Expand(false)}
function u4RenderHUD(){if(!player||!party.length||!u4$('u4'))return;let c=party[active],L=u4$('u4');
 L.classList.toggle('combat',U4.combat);L.classList.toggle('ctx',U4.ctxKind!=='idle');
 const form=duyForm994(active),ov=u4$('u4over');
 const label=form?.title||'Tiến hóa · '+chars[active].evolution;
 if(ov.getAttribute('aria-label')!==label)ov.setAttribute('aria-label',label);
 let img=u4$('u4faceImg'),src=portraitURL72(active,over>0);
 if(img.getAttribute('src')!==src){
  img.setAttribute('src',src);
  u4$('u4attack').setAttribute('aria-description',u4SkillInfo('attack').rows[2]);
 }
 u4$('u4name').textContent=c.name+(over>0?' · '+(form?.upper||'TIẾN HÓA'):'');u4$('u4hp').style.width=clamp(c.hp/c.maxhp*100,0,100)+'%';u4$('u4hpTxt').textContent=Math.ceil(c.hp);u4$('u4en').style.width=clamp(c.energy,0,100)+'%';
 let ready=globalThis.QHoa1437?.ready()??(charge>=100&&combatHits>=4&&over<=0);u4$('u4stat').style.setProperty('--chg',(over>0?over/EVOTIME*100:charge)+'%');u4$('u4stat').classList.toggle('ready',ready);
 ov.classList.toggle('ready',ready);ov.classList.toggle('active',over>0);ov.style.setProperty('--cd',(over>0?1-over/EVOTIME:1-charge/100));ov.querySelector('small').textContent=over>0?Math.ceil(over)+' s':ready?(form?.upper||'QUÁ TẢI'):globalThis.Q140Lenh?.meter()??(combatHits<4?'ĐÁNH '+combatHits+'/4':Math.floor(charge)+'%');
 u4$('u4dash').style.setProperty('--cd',clamp(dashCD/.8,0,1));u4$('u4dash').classList.toggle('dim',c.energy<18);u4$('u4attack').classList.toggle('dim',c.energy<5);
 let bag=u4$('u4bag'),food=globalThis.QFood444?.available();bag.classList.toggle('dim',ldGear==='medkit'?ldKitUsed&&!food:false);bag.querySelector('small').textContent=food?'TÚI':ldGear==='medkit'?(ldKitUsed?'HẾT':'TÚI ×1'):'TÚI';
 const crew=supports();
 for(let k=0;k<2;k++){
  const b=u4$('u4sup'+k),i=crew[k];if(!b)continue;
  if(i===undefined){
   if(!b.disabled){
    b.disabled=b.hidden=true;b.style.setProperty('display','none','important');
    if(U4.info==='sup'+b.dataset.sup)u4HideInfo();
    delete b.dataset.sup;
   }
   continue;
  }
  if(b.disabled){b.disabled=b.hidden=false;b.style.removeProperty('display')}
  const im=b.querySelector('img'),s=portraitURL72(i);
  if(im.getAttribute('src')!==s){
   im.setAttribute('src',s);
   b.setAttribute('aria-label',chars[i].name+' · '+chars[i].support);
  }
  b.style.setProperty('--hero',chars[i].color);b.style.setProperty('--cd',clamp(supportCD[i]/supportDelay(i),0,1));
  b.classList.toggle('cooling',supportCD[i]>0);b.querySelector('small').textContent=supportCD[i]>0?supportCD[i].toFixed(1)+'s':(i===0?chars[0].name:i===7?'HEAVEN':i===8?'An & U Nhi':i===9?'Giấc Mơ':chars[i].name.split(' ').pop());b.dataset.sup=i
 }
 const ak=U4.ctxKind;
 if(L.dataset.act67!==ak){
  L.dataset.act67=ak;
  const [glyph,caption]=ak==='talk'?['☏','NÓI']:ak==='gate'?['⇲','VÀO CỔNG']:['',''];
  u4$('u4actIcon').textContent=glyph;u4$('u4actTxt').textContent=caption;
  for(const id of ['u4act','scan','tscan']){
   const b=u4$(id);if(!b)continue;
   if(ak==='idle')b.style.setProperty('display','none','important');
   else{
    b.style.removeProperty('display');b.setAttribute('aria-label',caption);
    if(id==='scan')globalThis.Q67Pads?.icon(b,ak);
   }
  }
 }
 if(U4.info&&U4.info!=='act')u4ShowInfo(U4.info);
 u4$('u4lcdText').textContent=boss&&boss.awake&&!boss.dead?(boss.name||'MỒM CỐNG')+' '+Math.round(boss.hp/boss.max*100)+'%':(level?.name||'')+' · '+(ldContract?'KÈO '+ldContract.rank:'');u4$('u4lcdMode').textContent=U4.grid?'ĐI: THEO Ô':'ĐI: TỰ DO';
 u4RenderQuest(false)}
function u4RenderQuest(full){let n=u4NavTarget(),g=n?.goal||(typeof ldGoal==='function'&&ldContract?ldGoal():'Tới cổng thoát');const gem=u4$('u4quest').querySelector('.u4gem'),rank=ldContract?.rank||'◆';
 if(gem&&gem.textContent!==rank){gem.textContent=rank;gem.style.color=({F:'#a7adb0',E:'#cd8a56',D:'#57b6ee',C:'#62cf62',B:'#b485f7',A:'#ffc93c',S:'#e6f4ff'})[rank]||''}
 u4$('u4goal').textContent=(Q4.spec?.n>1?(Q4.idx+1)+'/'+Q4.spec.n+' · ':'')+g+(U4.pin!==null?' ⌖':'');
 if(n&&n.t){let a=pr(player.x,player.y),b=pr(n.t.x,n.t.y),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);u4$('u4arrow').style.transform='rotate('+ang+'rad)';u4$('u4dist').textContent=Math.round(dist(player,n.t)/10)+'m'}else{u4$('u4arrow').style.transform='';u4$('u4dist').textContent='—'}
 if(!U4.expanded&&!full)return;let objs=u4Objectives();
 // Keep the actual pin button mounted across pointerdown/up and while it has focus.
 let list='<div class="u4sec">CHÍNH'+(ldContract?' · KÈO '+ldContract.rank:'')+'</div>'+objs.map((o,i)=>'<div class="u4row'+(o.have>=o.need?' done':'')+(U4.pin===i?' pinned':'')+'"><span>'+(o.have>=o.need?'✓':U4.pin===i?'◉':'○')+' '+o.label+'</span><b>'+Math.min(o.have,o.need)+'/'+o.need+'</b>'+(o.have<o.need?'<button data-pin="'+i+'" aria-label="Ghim mục tiêu">⌖</button>':'')+'</div>').join('')+
  '<div class="u4row'+(ldContract&&ldReady()?'':' wait')+'"><span>'+(ldContract&&ldReady()?'◉':'○')+' Ra cổng thoát</span><b>'+(ldContract&&ldReady()?'MỞ':'KHÓA')+'</b></div>'+
  (ldContract&&(ldContract.dem||ldContract.optK||ldContract.optS)?'<div class="u4sec">PHỤ</div><div class="u4row opt"><span>'+ldOptional(ldContract,true)+'</span>'+
    (Q4.spec?.dem&&globalThis.Q61?.canTalk()&&!(globalThis.Q4DEM.state.bits&(1<<Q4.spec.chapter))?'<button class="u4pin" data-pin="-1" aria-label="Dẫn tới người giữ băng">⌖</button>':'')+'</div>':'');
 if(U4.listMarkup!==list){u4$('u4list').innerHTML=list;U4.listMarkup=list}
 const resources='<span class="r">◆ '+blood+'</span><span class="g">◆ '+iron+'</span><span>▤ '+archive.length+'</span>';
 if(U4.resMarkup!==resources){u4$('u4res').innerHTML=resources;U4.resMarkup=resources}}

// edge arrow + breadcrumb dots + beacon (drawn after the world)
const u4_oldDraw=draw;
draw=function(t){u4_oldDraw(t);if(mode!=='play'||!player||!ldAccepted)return;let n=u4NavTarget();if(!n||!n.t){U4.navSubject98=null;if(U4.navPath.length)U4.navPath=[];u4$('u4edge')?.classList.remove('on');return}
 if(U4.navSubject98!==n.t||Date.now()-U4.navAt>500){U4.navSubject98=n.t;U4.navAt=Date.now();U4.navPath=u4FindPath(player,n.t)||[]}
 let pts=U4.path&&U4.path.length?U4.path:U4.navPath,prev={x:player.x,y:player.y},left=6,acc=0;ctx.save();
 // The target follows the same navigation path when it is under a roof.
 // Keep the core of the light narrow so the pickup remains visible.
 const well=globalThis.Q90Block?.glow;
 for(const w of pts){
  const d=dist(prev,w);
  for(let s=(76-acc)%46;s<d&&left>0;s+=46){
   const x=prev.x+(w.x-prev.x)*s/d,y=prev.y+(w.y-prev.y)*s/d,[u,v]=pr(x,y,2);
   const a=.75-(6-left)*.1+Math.sin(t*6-left)*.15;
   ctx.globalAlpha=Math.max(.15,a);
   well?.(ctx,u,v,16,10,'#a6ff78',.65);
   ctx.fillStyle='#e5ff9e';ctx.beginPath();
   ctx.moveTo(u-4,v);ctx.lineTo(u,v-2.6);ctx.lineTo(u+4,v);ctx.lineTo(u,v+2.6);ctx.fill();
   left--
  }
  acc=(acc+d)%46;prev=w;if(left<=0)break
 }
 const [u,v]=pr(n.t.x,n.t.y),r=20+Math.sin(t*5)*3;
 if(u>-62&&u<VW+62&&v>-40&&v<VH+100){
  ctx.translate(u,v);ctx.globalAlpha=1;
  ctx.globalCompositeOperation='lighter';
  well?.(ctx,0,0,52,25,'#adff69',.27);
  well?.(ctx,0,-6,22,17,'#cfff77',.32);
  well?.(ctx,0,-29,8,65,'#bcff76',.33);
  ctx.globalCompositeOperation='source-over';
  ctx.lineWidth=2;ctx.strokeStyle='#c0ff89';
  for(let j=0;j<4;j++){
   const a=j*Math.PI/2;
   ctx.beginPath();ctx.ellipse(0,0,r,r*.51,0,a+.14,a+1.42);ctx.stroke();
   const x=r*Math.cos(a),y=r*.51*Math.sin(a);
   ctx.fillStyle='#ffffbc';ctx.fillRect(x-1.5,y-1.5,3,3)
  }
  for(let j=0;j<6;j++){
   ctx.globalAlpha=.072*(6-j);ctx.fillStyle='#c2fa88';
   ctx.fillRect(-1.1,-15*(j+1),2.2,15)
  }
 }
 ctx.restore();
 // edge arrow (DOM) when the target is off-screen
 let e=u4$('u4edge'),L=u4$('u4');if(!e||!L)return;let s=u4W2S(n.t.x,n.t.y),R=U4V.edge||(U4V.edge=L.getBoundingClientRect()),k=U4V.displayScale,m=34*k,inside=s[0]>R.left+m&&s[0]<R.right-m&&s[1]>R.top+m&&s[1]<R.bottom-m;
 e.classList.toggle('on',!inside);if(!inside){let c=u4W2S(player.x,player.y),ang=Math.atan2(s[1]-c[1],s[0]-c[0]),x=Math.max(R.left+m,Math.min(R.right-m,s[0])),y=Math.max(R.top+m+40*k,Math.min(R.bottom-m,s[1]));if(U4V.port){y=clamp(y,R.top+(U4V.top+166)*k,R.bottom-(U4V.bottom+251)*k)}
  e.style.left=(x-R.left)/k+'px';e.style.top=(y-R.top)/k+'px';e.style.transform='translate(-50%,-50%) rotate('+ang+'rad)'}};

const u4_oldHUD=updateHUD;updateHUD=function(){u4_oldHUD();try{u4RenderHUD()}catch(e){}};
const u4_oldUi=ui;ui=function(v){u4_oldUi(v);U4V.box=U4V.edge=null;let L=u4$('u4');if(L)L.classList.toggle('hidden',!v);if(!v){u4Cancel();U4.step=null;u4HideInfo();u4Expand(false)}else{try{u4StickHome()}catch(e){}}};
const u4_oldClear=clearKeys;clearKeys=function(){u4_oldClear();for(const release of u4ReleaseInputs)release();u4Cancel();U4.step=null;joy.x=joy.y=0;let s=U4.stick;s.id=null;s.x=s.y=s.mag=0;let st=u4$('u4stick');if(st){st.classList.remove('on','sprint');let k=st.querySelector&&st.querySelector('.u4knob');if(k)k.style.transform='translate(-50%,-50%)'}u4StickHome()};
const u4_oldPause=pause;pause=function(){u4_oldPause();let ab=[...document.querySelectorAll('#dialog button')].find(b=>/BỎ HỢP ĐỒNG/.test(b.textContent));if(ab)ab.onclick=u4AskRetreat;let ai=u4$('pauseAI');if(!ai||u4$('pauseGrid'))return;let b=u4h('button',{id:'pauseGrid',class:'secondary'},'ĐI · '+(U4.grid?'THEO Ô':'TỰ DO'));ai.after(b);b.onclick=()=>{U4.grid=!U4.grid;U4.step=null;u4Save();b.textContent='ĐI · '+(U4.grid?'THEO Ô':'TỰ DO')}};
document.addEventListener('keydown',e=>{if(mode!=='play')return;let k=(e.key||'').toLowerCase();if(k==='g'&&!e.repeat){U4.grid=!U4.grid;U4.step=null;u4Save();toast('ĐI · '+(U4.grid?'THEO Ô':'TỰ DO'))}if(k==='t'&&!e.repeat)u4Expand(!U4.expanded)});

// mode classes
function u4Mode(){let b=document.body;if(!b||!b.classList)return;let q=typeof location!=='undefined'&&/[?&]touch=1/.test(location.search||''),coarse=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches;U4.touch=q||coarse||(typeof innerWidth==="number"&&(innerWidth<=700||(innerWidth<=880&&innerHeight<=440)));b.classList.add('u4');b.classList.toggle('u4touch',U4.touch);b.classList.toggle('u4portrait',U4.touch&&innerHeight>innerWidth);b.classList.toggle('u4land',U4.touch&&innerHeight<=innerWidth);u4Fit()}
// v3 · TOÀN MÀN HÌNH: trên máy cảm ứng, khung vẽ đổi kích thước logic theo đúng tỉ lệ màn máy (dọc hay ngang đều phủ kín),
// không cắt hình, không viền đen. 7.3 · Ngắm rộng theo cùng tỉ lệ để thấy đòn từ xa. Điều khiển nằm đè lên map (ui444.css, phần v3).
function u4Fit(){U4V.box=U4V.edge=null;let c=u4$('game');if(!c)return;let w=1120,h=630,ay=.591,port=false,k=1,sw;
 if(U4.touch&&typeof innerWidth==='number'){
  // Camera dimensions are layout pixels, independent of any visual viewport correction.
  const vp=u4$('viewport'),sh=vp?.clientHeight||innerHeight||1;
  sw=vp?.clientWidth||innerWidth||1;
  k=Math.max(.86,Math.min(1.25,Math.min(sw,sh)/400));
  // Art pass: portrait is a tighter composition of the same world, not
  // a stretched sprite. Preserve the projection and input transforms.
  if(sh>sw){port=true;w=Math.round(Math.max(380,Math.min(620,sw/.90)));h=Math.round(w*sh/sw);ay=.49}
  else{h=Math.round(Math.max(400,Math.min(560,sh/.88)));w=Math.round(h*sw/sh);if(w<880){w=880;h=Math.round(w*sh/sw)}
   // Expand world space, not the hit targets. Limit the extra backing pixels on tablets.
   const factor=Math.max(1,Math.min(1.14,Math.sqrt(720000/(w*h))));
   h=Math.round(h*factor);w=Math.round(h*sw/sh);
  }}
 // Fullscreen and embedded-browser focus share the same world/cursor
 // transform. The UI remains in device CSS pixels. Mobile already fills
 // the viewport, so only its scene is enlarged when native fullscreen fails.
 const view=document.documentElement?.classList,near=view?.contains('q97-focus');
 if(!U4.touch&&view?.contains('q97-fill')){
  const vp=u4$('viewport'),sh=vp?.clientHeight||innerHeight||1;
  sw=vp?.clientWidth||innerWidth||1;
  port=sh>sw;ay=port ? .456 : .591;
  h=Math.round(Math.max(630,Math.min(990,900*sh/sw)));w=Math.round(h*sw/sh);
 }
 if(near){h=Math.round(h/1.1);w=Math.round(w/1.1)}
 if(U4V.port!==port){clearKeys();U4V.cx=null}
 U4V.ay=ay;U4V.port=port;U4V.k=k;
 // Read safe-area insets on resize, never on each animation frame.
 const style=typeof getComputedStyle==='function'&&document.body?getComputedStyle(document.body):null;
 for(const edge of ['top','bottom','left','right'])U4V[edge]=parseFloat(style?.getPropertyValue?.('--hh-safe-'+edge))||0;
 U4V.px=sw?sw/w:1;
 if(document.body&&document.body.style&&document.body.style.setProperty)document.body.style.setProperty('--u4k',k.toFixed(3));
 // Desktop uses a fixed camera. Paint the 16:9 content at display density
 // without scaling input coordinates or allocating the letterbox gutters.
 const bounds=!U4.touch&&c.getBoundingClientRect?.();
 const fit=bounds?.width&&bounds.height?Math.min(bounds.width/w,bounds.height/h):0;
 // Điện thoại: tối đa khoảng 1,5 triệu điểm ảnh, đủ nét trên màn 3x mà vẫn nhẹ. Sàn là nét gốc 1:1.
 const sharp=U4.touch&&sw?Math.min(sw/w*(globalThis.devicePixelRatio||1),2,Math.sqrt(1500000/(w*h))):fit*(globalThis.devicePixelRatio||1);
 const light=globalThis.Q30Light?.scale||1;
 const scale=Math.max(1,(U4.touch?sharp:Math.min(2560/1120,sharp))*light);
 const bw=Math.round(w*scale),bh=Math.round(h*scale);
 VW=w;VH=h;
 if(c.width!==bw)c.width=bw;
 if(c.height!==bh)c.height=bh;
 ctx.setTransform?.(bw/w,0,0,bh/h,0,0);
 ctx.imageSmoothingEnabled=false;
 try{u4StickHome()}catch(e){}}
// cùng phép chiếu với district25, chỉ đổi điểm neo dọc của camera theo hướng cầm máy
pr=function(x,y,z=0){let dx=x-ixCam,dy=y-iyCam;return [VW*.5+(IX*dx+IY*dy)*IZOOM,VH*U4V.ay+(-IY*dx+IX*dy)*ID*IZOOM-z*IZ*IZOOM]};
if(typeof window!=='undefined'&&window.addEventListener){window.addEventListener('resize',u4Mode);window.addEventListener('orientationchange',u4Mode)}
try{u4Mode();u4Build();u4Fit()}catch(e){if(typeof console!=='undefined')console.warn('ui444',e)}
u4$('game')?.addEventListener?.('contextrestored',u4Fit);
// A window can change monitors without a CSS resize.
function u4WatchDensity(){
 const dpr=globalThis.devicePixelRatio;
 if(dpr&&typeof matchMedia==='function')matchMedia('(resolution: '+dpr+'dppx)').addEventListener?.('change',()=>{
  if(!U4.touch)u4Fit();
  u4WatchDensity();
 },{once:true});
}
u4WatchDensity();
if(typeof window!=='undefined'&&window.addEventListener){window.addEventListener('load',()=>{try{u4Mode()}catch(e){}});if(window.visualViewport&&window.visualViewport.addEventListener)window.visualViewport.addEventListener('resize',()=>{try{if((window.visualViewport.scale||1)<=1.01)u4Mode()}catch(e){}})}

/* v2 · mưa cho cảnh "anh em Quận 444 đi khám phá" ở menu (chỉ chạy khi menu đang hiện) */
function u4SceneRain(){
 if(typeof document==='undefined'||!document.querySelector||typeof requestAnimationFrame!=='function')return;
 const cv=document.querySelector('.u4Rain');if(!cv||!cv.getContext)return;
 const c=cv.getContext('2d'),W=cv.width,H=cv.height,drops=[];
 const calm=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(let i=0;i<(calm?40:120);i++)drops.push({x:Math.random()*W,y:Math.random()*H,v:5+Math.random()*6,l:6+Math.random()*10,a:.15+Math.random()*.35});
 const splash=[];let last=0;
 function tick(t){
  requestAnimationFrame(tick);
  const ts=document.getElementById('titleScreen');if(!ts||ts.classList.contains('hidden'))return;
  if(t-last<33)return;last=t;
  c.clearRect(0,0,W,H);c.lineWidth=1;
  for(const d of drops){d.y+=d.v;d.x-=d.v*.18;if(d.y>H*.9){if(Math.random()<.35)splash.push({x:d.x,y:H*(.78+Math.random()*.18),r:0});d.y=-d.l;d.x=Math.random()*W*1.2}
   c.strokeStyle='rgba(200,220,235,'+d.a+')';c.beginPath();c.moveTo(d.x,d.y);c.lineTo(d.x+d.l*.18,d.y-d.l);c.stroke()}
  for(let i=splash.length-1;i>=0;i--){const s=splash[i];s.r+=.6;c.strokeStyle='rgba(190,215,230,'+(.4-s.r*.06)+')';c.beginPath();c.ellipse(s.x,s.y,s.r*2,s.r*.6,0,0,Math.PI*2);c.stroke();if(s.r>6)splash.splice(i,1)}
 }
 requestAnimationFrame(tick);
}
u4SceneRain();
