/* Cosmetic pairs only. Game logic still uses original form, collision, energy and combo. */
(() => {
'use strict';
const fury='bao-luc-va-nghe-thuat',sun='thien-menh-anh-hung',abyss='khong-ngay-tro-ve';
const DATA=globalThis.Q444_SKIN_DATA,KEY='q444-skin-v1', names={
 original:['Nguyên bản','Bộ thám hiểm Xuân Về','#bd9962'],
 'lan-go-cua':['Lân Gõ Cửa','Chợ Tắt Đèn · Trống tay nuốt đạn','#ffad4e'],
 'hac-hoa':['Hắc Hóa','Denim & khăn đỏ → giáp hắc thiết','#b9544d'],
 'hip-hop':['Hip Hop','Áo vest đường phố → loa, puffer & cassette','#e8a34c'],
 'qua-tai':['Quá Tải','Đồ thợ máy → lò phản ứng rực đỏ','#ff7238'],
 'anh-hung':['Anh Hùng','Bomber & khăn đỏ → giáp vàng, mặt nạ xanh','#91c969'],
 'ben-cang':['Đêm Bến Cảng','Áo thuyền trưởng · Vuốt sóng và thủy quái','#64caff'],
 [sun]:['Thiên Mệnh Anh Hùng','Ánh đèn hy vọng · Hóa thân sáu tay','#ffdb80'],
 [abyss]:['Không Ngày Trở Về','Bomber đỏ đen · Giáp gai và đuôi lưỡi hái','#a1ff56'],
 [fury]:['Bạo Lực Và Nghệ Thuật','Vuốt dung nham · Hàm plasma','#ff6543'],
 'xuan-ve':['Xuân Về','Giáp bạch lang · Trảo hoa anh đào','#ff95c4']
};
// The Ultimate outfits use the original pose anchors, plus articulated
// clothing, armor and ornaments. Rewards and equipped save ids stay unchanged.
const rewardSkins={
 [abyss]:{hero:0,base:abyss,evo:abyss},
 [sun]:{hero:0,base:sun,evo:sun},
 [fury]:{hero:0,base:fury,evo:fury},
 'xuan-ve':{hero:0,base:'xuan-ve',evo:'xuan-ve'},
 'ben-cang':{hero:0,base:'anh-hung',evo:'qua-tai'},
 'trang-non':{hero:2,base:'linh-bang',evo:'linh-hoang'}
};
const reward=id=>Object.hasOwn(rewardSkins,id)?rewardSkins[id]:null;
const reduced83=()=>globalThis.Q83?.low()||document.body?.classList.contains('ui57-still');
const clock83=()=>reduced83()?0:(typeof mode!=='undefined'&&mode==='play'?globalThis.Q4J?.state?.clock||0:performance.now()*.001);
// Hắc Hóa and Anh Hùng retain the full pre-9.4 cels and stock HUD portraits.
// Check the equipped outfit, since Bến Cảng borrows sheets from other outfits.
const classicHead=id=>id==='hac-hoa'||id==='anh-hung';
function costume(c,id,im,r,k,evo,w,h,anchor,time){
 if(id===sun||id===abyss){
  c.drawImage(im,...r,-w*anchor,-h,w,h);
  if(evo)(id===sun?globalThis.Q993Sun:globalThis.Q994Abyss)?.lamp(c,k,w,h,anchor,time??clock83(),reduced83());
  return true;
 }
 const art=id==='ben-cang'?globalThis.Q83Port:id==='trang-non'?globalThis.Q83Moon:null;
 if(evo&&id!==fury&&id!=='xuan-ve'&&!classicHead(id)&&globalThis.Q444Heads?.paint(c,id,{im,r,k,w,h,anchor,time:time??clock83(),still:!!reduced83()},art))return true;
 if(art)return art.paint(c,{im,r,k,evo,w,h,anchor,time:time??clock83(),still:!!reduced83()});
 c.drawImage(im,...r,-w*anchor,-h,w,h);
}
const allowed=id=>Object.hasOwn(names,id), atlases=new Map();
let selected='original';
const source=(id,evo)=>reward(id)?.[evo?'evo':'base']??id;
const rule=id=>globalThis.Q82?.outfit(id);
const owed=id=>id!=='original'&&!globalThis.Q82?.skin(id);
const canWear=(id,i)=>id==='original'||!!globalThis.Q75?.unlocked(i)&&!owed(id)&&rule(id)?.hero===i;
function form(id,quai){
 id=source(id,quai);
 const f=quai?'quai':'human',key=id+'-'+f;
 if(!DATA[id])return null;
 if(!atlases.has(key)){const im=new Image();im.decoding='async';im.src='assets/skins/'+key+'.webp';atlases.set(key,im)}
 return atlases.get(key);
}
function warm(id){form(id,false);form(id,true)}
function set(id){if(!allowed(id)||!canWear(id,0))return false;selected=id;warm(id);try{Q98Save.local.setItem(KEY,id)}catch{}return true}
warm(selected);
function ready(im){return !!(im&&im.complete&&im.naturalWidth)}
function frame(quai,move,cycle,attackStep=0,progress=1){
 if(quai)return {idle:0,run:1,attack:2,jump:3}[move]??0;
 if(move==='run')return [3,4,5,6][Math.floor(((cycle%1+1)%1)*4)];
 if(move==='attack')return progress<.25?2:attackStep===2?8:7;
 return move==='jump'?1:0;
}
// Place the hips above the contact point independently of the long scarf.
const abyssAnchor=[[.51,.43,.47,.48,.48,.42,.51,.39,.42],[.648,.534,.395,.562]];
const sunAnchor=[[.53,.45,.49,.48,.50,.44,.55,.44,.49],[.5982,.5408,.4749,.5682]];
const furyAnchor=[[.49,.45,.54,.5,.52,.47,.55,.4,.49],[.49,.47,.43,.46]];
const blossomAnchor=[[.63,.58,.56,.54,.54,.55,.56,.45,.52],[.604,.567,.521,.552]];
function ink(context,id,quai,k,x,y,h,face=1,alpha=1,time){
 if(globalThis.Q16Skins&&id!=='original'){
  const move=quai?['idle','run','attack','jump'][k]:k===1?'jump':k===2||k>6?'attack':k?'run':'idle';
  context.save();context.translate(x,y);
  try{if(Q16Skins.draw(context,{skin:id,i:0,evo:quai,move,cycle:quai?.21:(k-3)*.25,progress:k===2&&!quai?.15:.38,time:time??clock83(),height:h,face,alpha}))return true}
  finally{context.restore()}
 }
 const im=form(id,quai);
 if(!ready(im))return false;
 const cells=DATA[source(id,quai)][quai?'quai':'human'],r=cells[k]||cells[0],scale=h/cells[0][3];
 const w=r[2]*scale,v=r[3]*scale;
 const anchor=id===abyss?(abyssAnchor[+quai][k]??.5):id===sun?(sunAnchor[+quai][k]??.5):id===fury?(furyAnchor[+quai][k]??.5):id==='xuan-ve'?(blossomAnchor[+quai][k]??.5):quai?([.61,.55,.55,.57][k]??.55):([.53,.58,.52,.54,.55,.53,.52,.49,.51][k]??.52);
 context.save();context.translate(x,y);context.scale(face,1);context.globalAlpha=alpha;
 costume(context,id,im,r,k,quai,w,v,anchor,time);context.restore();return true;
}
function moveOf(pose){return pose.includes('attack')||pose.startsWith('duyatk:')?'attack':pose.endsWith('jump')?'jump':pose.endsWith('run')?'run':'idle'}
// The spiked crown and tail extend beyond the original body. Enlarge
// the visual silhouette only, anchored at the same ground contact.
const duyHeight=(evo,id=selected)=>evo?id===abyss?99:84:75;
function actor(o,pose,q,g,moving,alpha,lead){
 if(selected==='original'||!(/^(human-|duy-|duyatk:)/.test(pose)))return false;
 const quai=pose.startsWith('duy-'),move=moveOf(pose),p=lead?1-Math.min(1,(o.attack||0)/.24):1;
 const k=frame(quai,move,g.cycle,o.q4step||0,p),still=globalThis.Q4J?.state?.reduce;
 const bob=still||move!=='run'?0:Math.pow(Math.cos(g.cycle*Math.PI*2),2)*2;
 return ink(ctx,selected,quai,k,q[0],q[1]-bob,duyHeight(quai),o.face||1,alpha);
}
const LIN=globalThis.Q444_LINH_SKIN_DATA,linKey='q444-skin-linh-v1',linNames={
 original:['Nguyên bản','Trang phục Xuân Về','#bd9962'],
 'dieu-ca-nguoc-gio':['Diều Cá Ngược Gió','Chợ Tắt Đèn · Dây diều bẫy băng','#8aeafc'],
 'linh-bang':['Băng','Trâm pha lê → vương miện băng','#9fe8ff'],
 'linh-hoa':['Hỏa','Trâm hoa son → cánh phượng hoàng','#ff7145'],
 'linh-hoang':['Hoàng','Trâm rủ đồng → giáp vàng hoàng gia','#e6b24d'],
 'linh-loi':['Lôi','Trâm sét → giáp sấm sét','#63ceff'],
 'trang-non':['Trăng Non','Cung trăng khuyết · Tiên nữ hộ mệnh','#e1c3ff']
};
// linhCast24 uses these cells to place the arrow tip during a cast.
LIN['trang-non']={human:LIN['linh-bang'].human,elf:LIN['linh-hoang'].elf};
const DUNG=globalThis.Q444_DUNG_SKIN_DATA||{},dungKey='q444-skin-dung-v1',dungNames={
 original:['Nguyên bản','Máy ảnh Xuân Về → Thợ Săn Khung Hình','#bd9962'],
 'rap-deo-vai':['Rạp Đeo Vai','Chợ Tắt Đèn · Lùi phim húc văng quái','#f8c073'],
 'dung-may':['Máy','Kính bảo hộ, ba lô máy → giáp ống kính','#73e6ff'],
 'dung-hao':['Há Cảo','Nón quấn khăn, xửng hấp → linh thần ngọc bích','#7ff6b1'],
 'dung-long':['Trung Hoa','Khăn đỏ, máy ảnh → long giáp','#ff7947']
};
let selectedD='original';
function setDung(id){
 if(!Object.hasOwn(dungNames,id)||!canWear(id,1))return false;
 selectedD=id;linForm(id);try{Q98Save.local.setItem(dungKey,id)}catch{}return true
}
let selectedL='original';
function linForm(id,elf=false){
 id=source(id,elf);
 if(!LIN[id]&&!DUNG[id])return null;
 if(!atlases.has(id)){const im=new Image();im.decoding='async';im.src='assets/skins/'+id+'.webp';atlases.set(id,im)}
 return atlases.get(id)
}
function setLinh(id){
 if(!Object.hasOwn(linNames,id)||!canWear(id,2))return false;
 selectedL=id;linForm(id);linForm(id,true);try{Q98Save.local.setItem(linKey,id)}catch{}return true
}
linForm(selectedL);
linForm(selectedL,true);
function linFrame(move,cycle){return move==='attack'?3:move==='jump'?1:move==='run'?1+Math.floor(((cycle%1+1)%1)*2):0}
function linInk(context,id,elf,k,x,y,h,face=1,alpha=1,maxW=Infinity,time){
 if(globalThis.Q16Skins&&id!=='original'){
  const move=k===3?'attack':k?'run':'idle';
  context.save();context.translate(x,y);
  try{if(Q16Skins.draw(context,{skin:id,i:DUNG[id]||id==='rap-deo-vai'?1:2,evo:elf,move,cycle:k===1?.75:.25,progress:.37,time:time??clock83(),height:Math.min(h,maxW),face,alpha}))return true}
  finally{context.restore()}
 }
 const im=linForm(id,elf);if(!ready(im))return false;
 const cells=(LIN[id]||DUNG[id])[elf?'elf':'human'],r=cells[k]||cells[0],scale=Math.min(h/r[3],maxW/r[2]);
 const w=r[2]*scale,v=r[3]*scale,anchor=k===3?.43:.5;
 context.save();context.translate(x,y);context.scale(face,1);context.globalAlpha=alpha;
 costume(context,id,im,r,k,elf,w,v,anchor,time);
 if(elf&&DUNG[id])globalThis.dungCharm24?.(context,id,v,time||0);
 context.restore();return true
}
function actorLinh(o,pose,q,g,moving,alpha,lead,h){
 if(selectedL==='original'||!['linh-new','linh-evo'].includes(pose))return false;
 const elf=pose==='linh-evo',move=(lead&&o.attack>0)||(!lead&&elf)?'attack':g.air?'jump':moving?'run':'idle';
 const bob=globalThis.Q4J?.state?.reduce||move!=='run'?0:Math.pow(Math.cos(g.cycle*Math.PI*2),2)*2;
 return linInk(ctx,selectedL,elf,linFrame(move,g.cycle),q[0],q[1]-bob,h,o.face||1,alpha)
}
// Dacol uses individual transparent cels, including the two evolution art variants.
const dacolKey='q444-skin-dacol-v1';
const dacolNames={
 original:['Lowkey','Áo đen, khăn bạc và Rắn Đen','#8ce9d5'],
 'bach-kim':['Bạch Kim','Áo trắng, quần xám và rắn xanh bạc','#acd6ff']
};
let selectedG='original';
function dacolFile(key,id=selectedG){return 'ghost/'+(id==='bach-kim'?'bk-':'')+key+'.webp'}
function setDacol(id){
 if(!Object.hasOwn(dacolNames,id)||!canWear(id,5))return false;
 selectedG=id;
 try{Q98Save.local.setItem(dacolKey,id)}catch{}
 globalThis.QGhost?.equipSkin?.(id);
 const face=globalThis.Q16Skins?portraitURL72(5):'assets/'+dacolFile('face');
 document.querySelectorAll('#tap59hero5 img,#pick5 img').forEach(el=>el.src=face);
 if(typeof active!=='undefined'&&active===5){
  for(const k of ['u4faceImg','heroFace']){const pic=document.getElementById(k);if(pic)pic.src=face}
 }
 const button=document.getElementById('dacolSkin72');
 if(button?.refreshPreview)button.refreshPreview();
 return true;
}
// Two spring tributes. Selection is a cosmetic preference, never a recruitment receipt.
const jet='en-sieu-thanh';
const guestNames=[
 {original:['Áo thầy giáo','Vest xanh đậm, sơ mi tím nhạt → Én Chớp','#ffe570'],
  'thien-dieu-xuan-ve':['Thiên Điểu Xuân Về','XUÂNVỀ tặng Trí Thiện','#65ffda'],
  [jet]:['Én Siêu Thanh','Kính quét laser · Cánh tam giác','#55eaff']},
 {original:['Áo choàng đen','Đèn đồng và thiêu thân → Đêm Ký Sinh','#d49aff'],
  'tiet-thanh-minh':['Tiết Thanh Minh','Khang thắp đèn. Người cũ tìm đường về.','#ff70ac']}
];
const guestKeys=['q444-skin-thien-v1','q444-skin-khang-v1'];
const guestChoice=['original','original'];
const spring=id=>id==='thien-dieu-xuan-ve'||id==='tiet-thanh-minh';
const hasReel=id=>id===jet||spring(id)||!!reward(id);
let borrowing=-1;
const currentGuest=i=>(i===3||i===4)&&(borrowing===i||globalThis.Q75?.unlocked(i))?guestChoice[i-3]:'original';
function setGuest(i,id){
 if((i!==3&&i!==4)||!Object.hasOwn(guestNames[i-3],id)||!canWear(id,i))return false;
 guestChoice[i-3]=id;
 try{Q98Save.local.setItem(guestKeys[i-3],id)}catch{}
 document.getElementById?.('dacolSkin72')?.refreshPreview?.();
 return true;
}
const api={duyHeight,thienNames:guestNames[0],khangNames:guestNames[1],currentGuest,setGuest,dacolNames,dacolFile,setDacol,get currentDacol(){return selectedG},dungNames,get currentDung(){return selectedD},setDung,dungFrame:linFrame,dungInk:linInk,linNames,get currentLinh(){return selectedL},setLinh,linFrame,linInk,actorLinh,names,get current(){return selected},set,frame,ink,actor,ready,warm};
// Đấu trường: mặc tạm một skin cho một lần vẽ (đội đối thủ). Không lưu, không đổi skin của người chơi,
// không cần sở hữu. Gọi lồng nhau hoặc khi đang vẽ người khác đều trả lại đúng lựa chọn cũ.
const wardrobes=[names,dungNames,linNames,...guestNames,dacolNames,
 {original:['Áo mưa','Hàm răng hồng ẩn sau áo mưa.','#ff98b2']},
 {original:['Phỉ Thúy','Đeo mặt nạ và tung cánh theo nhịp.','#9fe9ce']},
 {original:['Bài định mệnh','U Nhi đọc bài. An bước qua khung phim.','#ed917d']},
 {original:['Vệt sao','Slime phình to, lớp vỏ tách ra khi tiến hóa.','#7defda']}
];
const borrowNames=i=>wardrobes[i];
api.skinIds=i=>Object.keys(borrowNames(i)||{});
api.preload=(i,id)=>{try{if(i===0)warm(id);else if(i===1||i===2){linForm(id);linForm(id,true)}else if(i===5)globalThis.QGhost?.skinSet?.(id);else if(i===3&&id===jet)void globalThis.Q995Jet?.loaded}catch{}};
api.borrow=(i,id,draw)=>{
 const list=borrowNames(i);
 if(i>=6||!list||!Object.hasOwn(list,id)||borrowing>=0)return draw();
 const old=[selected,selectedD,selectedL,guestChoice[0],guestChoice[1],selectedG][i];
 const put=v=>{if(i===0)selected=v;else if(i===1)selectedD=v;else if(i===2)selectedL=v;else if(i===3||i===4)guestChoice[i-3]=v;else{selectedG=v;globalThis.QGhost?.equipSkin?.(v)}};
 borrowing=i;put(id);
 try{return draw()}finally{put(old);borrowing=-1}
};
globalThis.Q444Skins=api;
// Keep the full-body cut shared between training sheets and team cards.
const standing17=new Map();
api.standing=(i,id=globalThis.Q16Skins?.current(i))=>{
 if(!globalThis.Q16Skins||!id||id==='original')return;
 if(standing17.has(id))return standing17.get(id);
 const cv=document.createElement('canvas');cv.width=360;cv.height=440;
 if(!Q16Skins.preview(cv,id,false))return;
 const url=cv.toDataURL();standing17.set(id,url);
 return url;
};
const previewRequests=new WeakMap();
api.rewardPreview=(canvas,id,evo=false)=>{
 const data=rule(id);
 if(!canvas||!data)return false;
 const token={};previewRequests.set(canvas,token);
 if(globalThis.Q16Skins&&id!=='original'){
  const show=()=>evo==='duo'?Q16Skins.duo(canvas,id):Q16Skins.preview(canvas,id,evo);
  if(!show())Q16Skins.ready.then(()=>{
   if(previewRequests.get(canvas)===token)show();
  });
  return true;
 }
 if(id===jet){
  const art=globalThis.Q995Jet;
  if(!art)return false;
  const display=()=>{
   if(previewRequests.get(canvas)===token)art.preview(canvas,evo);
  };
  if(art.ready())display();else art.loaded.then(ok=>{if(ok)display()});
  return true;
 }
 if(spring(id)){
  const i=data.hero,w=canvas.width,h=canvas.height,fly=evo&&i===3;
  const pen=canvas.getContext('2d'),height=Math.min(h*.82,w*(fly?.4:i===4?.62:.81));
  const start=performance.now();
  function drawGuest(){
   if(previewRequests.get(canvas)!==token)return;
   const live=globalThis.Q444Spring?.ready(i);
   pen.clearRect(0,0,w,h);
   pen.save();pen.translate(w*.5,fly?h*.51+height*.67:Math.min(h*.93,(h+height)*.5));
   try{
    globalThis.Q72Art?.rig(pen,{i,evo,height,skin:live?id:'original',time:.36,move:'idle',face:1});
   }finally{pen.restore()}
   if(!live&&canvas.isConnected&&performance.now()-start<8000)setTimeout(drawGuest,150);
  }
  drawGuest();return true;
 }
 const human=data.hero===0,ghost=data.hero===5;
 const im=ghost?globalThis.QGhost?.skinSet(id)?.[evo?'evolve':'idle']:human?form(id,evo):linForm(id,evo);
 if(!im)return false;
 const table=human?DATA:data.hero===1?DUNG:LIN;
 const cel=ghost?null:table[source(id,evo)][evo?human?'quai':'elf':'human'][0];
 const draw=()=>{
  if(previewRequests.get(canvas)!==token||!ready(im))return;
  const pen=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  const r=cel||[0,0,im.naturalWidth,im.naturalHeight];
  const ch=Math.min(w/(human&&!evo?.82:1.11),h*.85,w*.96*r[3]/r[2]),cw=ch*r[2]/r[3];
  pen.clearRect(0,0,w,h);
  pen.save();pen.translate(w*((id===fury||id===sun||id===abyss)?.5:human?.58:.52),h*.98);
  costume(pen,id,im,r,0,evo,cw,ch,.5,.34);pen.restore();
 };
 if(ready(im))draw();else im.addEventListener('load',draw,{once:true});
 return true;
};

// UI is optional in headless game tests. No changes to the native save slot.
if(typeof MutationObserver==='undefined'||!document.body)return;
const sheet=document.createElement('dialog');sheet.id='skin444';sheet.className='regions75';sheet.setAttribute('aria-labelledby','skinHeading444');
const svg=path=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+path+'"/></svg>';
const padlock=svg('M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2');
// Same outfits as the three HQ posters. A preview never changes equipment.
const spotlight981=['thien-dieu-xuan-ve','xuan-ve','tiet-thanh-minh'];
sheet.innerHTML='<header><div><small id="skinStation75"></small><h2 id="skinHeading444" aria-live="polite"></h2></div>'+
 '<nav class="rack981" aria-label="Trang phục nổi bật">'+spotlight981.map(id=>{
  const name=id==='xuan-ve'?names[id][0]:(guestNames[0][id]||guestNames[1][id])[0];
  return '<button type="button" data-cover981="'+id+'" aria-label="Xem trước '+name+'" title="'+name+'"><span>'+name+'</span></button>';
 }).join('')+'</nav>'+
 '<button id="teamFrom75" type="button" hidden>'+svg('M9 12a4 4 0 1 1 0-8 4 4 0 1 1 0 8ZM2 20a7 6 0 0 1 14 0M16 5a3.5 3.5 0 0 1 0 7M18 15q4 1 4 5')+'Chọn đội</button>'+
 '<button type="button" id="skinExit444" aria-label="Đóng">×</button></header>'+
 '<nav class="stations75" aria-label="Địa bàn"></nav>'+
 '<nav class="skinWho444" aria-label="Nhân vật"></nav>'+
 '<div class="skinScene444"><canvas id="reel83" width="1040" height="536" aria-label="Xem hiệu ứng trang phục"></canvas><div><b>DẠNG NGƯỜI</b><canvas id="skinHuman444" width="260" height="250" aria-label="Xem trước dạng người"></canvas></div><span aria-hidden="true">'+svg('M3 12h18m-6-6 6 6-6 6')+'</span><div><b id="skinEvo444"></b><canvas id="skinQuai444" width="260" height="250"></canvas></div></div>'+
 '<nav class="skinMoves444" aria-label="Xem chuyển động">'+[['idle','Đứng'],['run','Chạy'],['attack','Đánh'],['jump','Nhảy'],['skill','Ra chiêu']].map(([m,l])=>'<button type="button" data-move="'+m+'" aria-pressed="false">'+l+'</button>').join('')+'</nav>'+
 '<nav class="skinChoices444" aria-label="Trang phục"></nav>'+
 '<footer><div role="status"><div class="meta85"><b id="skinName444"></b><span id="grade85"></span></div><small id="skinDetail444"></small><div id="meter85" hidden><span></span><b></b></div></div><button id="trial995" type="button" hidden>Phá tường âm</button><button id="trial994" type="button" hidden>Bốn lời nguyền</button><button id="trial993" type="button" hidden>Sáu ngọn đèn</button><button id="skinApply444" type="button">TRANG BỊ</button></footer>';
document.body.append(sheet);
const $s=id=>sheet.querySelector('#'+id);
const card993=document.createElement('button');
card993.type='button';card993.id='card993';card993.hidden=true;card993.textContent='Xem thẻ';
card993.onclick=()=>(preview===jet?globalThis.Q995Jet:preview===abyss?globalThis.Q994Abyss:globalThis.Q993Sun)?.trial();
$s('grade85').after(card993);
const cvs=[$s('skinHuman444'),$s('skinQuai444')];
const keys=['duy','dung','linh','thien','khang','dacol','hong','khoi','anuni','slime'];
// Station order follows the active roster, not the permanent hero index.
const scenery=zone=>({3:'ban71/z2a.webp',4:'film69/b3.webp',5:'ghost/thuthiem.webp',
 6:'ban71/z2a.webp',7:'ban71/z0a.webp'})[zone.heroes[0]]||'ban71/z0a.webp';
const fallback=[
 {name:'Xuân Về',district:'Quận 444',heroes:[0,1,2]},
 {name:'Chợ Mù',district:'Quận 444',heroes:[6,3]},
 {name:'Phỉ Thúy',district:'Quận 444',heroes:[7]},
 {name:'Cống Ngầm',district:'Quận 444',heroes:[4]},
 {name:'Quận 222',district:'Quận 222',heroes:[5]}
];
const locations=()=>globalThis.Q75?.regions||fallback;
const unlocked=i=>globalThis.Q75?.unlocked?.(i)??true;
const station=i=>locations().findIndex(zone=>zone.heroes.includes(i));
const remembered=new Map();
let who='duy',preview=selected,move='idle',raf=0,started=0,last=-100;
const index=()=>keys.indexOf(who);
const choices=()=>wardrobes[index()];
const equipped=()=>[selected,selectedD,selectedL,currentGuest(3),currentGuest(4),selectedG][index()]??'original';
function stations(){
 const nav=sheet.querySelector('.stations75');
 nav.style.setProperty('--stops',locations().length);
 nav.innerHTML=locations().map((zone,j)=>{
  const label=zone.name.split(' · ')[0];
  const count=zone.heroes.filter(unlocked).length;
  return '<button type="button" data-station="'+j+'" style="--photo:url(assets/'+scenery(zone)+'?v=1402)" aria-label="'+zone.name+', đã mở '+count+' trên '+zone.heroes.length+'">'+
   '<small aria-hidden="true">'+(count?count+'/'+zone.heroes.length:padlock)+'</small><span>'+label+'</span></button>';
 }).join('');
 nav.querySelectorAll('button').forEach(b=>b.onclick=()=>{
  const j=Number(b.dataset.station);
  if(j!==station(index()))show(remembered.get(j)??locations()[j].heroes[0]);
 });
}
function show(i){
 who=keys[i];preview=equipped();if(move==='skill')move='idle';started=performance.now();
 const j=station(i),zone=locations()[j];
 remembered.set(j,i);
 sheet.style.setProperty('--scenery','url(assets/'+scenery(zone)+'?v=1402)');
 sheet.style.setProperty('--hero',chars[i].color);
 sheet.querySelectorAll('[data-station]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.station)===j)));
 const nav=sheet.querySelector('.skinWho444');
 // Preserve keyboard focus within a region when the selected member changes.
 if(nav.dataset.station!==String(j)){
  nav.dataset.station=String(j);
  nav.style.setProperty('--members',zone.heroes.length);
  if(zone.heroes.length===1){
   // Single-member stops have no row of redundant hero buttons.
   nav.innerHTML='<div class="role75" data-who="'+keys[i]+'"><img src="'+portraitURL72(i)+'" alt="">'+
    '<span>'+chars[i].role+'</span><strong>Hỗ trợ · '+chars[i].support+'</strong></div>';
  }else nav.innerHTML=zone.heroes.map(h=>'<button type="button" data-who="'+keys[h]+'" aria-label="'+chars[h].name+(unlocked(h)?'':', chưa mở')+'">'+
   '<img src="'+portraitURL72(h)+'" alt=""><span>'+['QUÁI! lêDUY','Dũng','Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][h]+'</span>'+
   (unlocked(h)?'':padlock)+'</button>').join('');
  nav.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>show(zone.heroes[k]));
 }
 sheet.classList.toggle('solo75',zone.heroes.length===1);
 $s('skinStation75').textContent=zone.name===zone.district?zone.name:zone.district+' · '+(zone.heroes[0]===0?'Trụ sở ':'')+zone.name;
 $s('skinHeading444').textContent=chars[i].name;
 $s('skinEvo444').textContent=chars[i].evolution.toUpperCase();
 cvs[1].setAttribute('aria-label','Xem trước '+chars[i].evolution);
 sheet.querySelector('[data-move=attack]').textContent=['Đánh','Chụp','Bắn','Phi dao','Thả bướm','Đánh','Cắn','Đánh','Phóng bài','Đấm'][i];
 sheet.querySelector('.skinScene444 div b').textContent=i>=6?'DẠNG THƯỜNG':'DẠNG NGƯỜI';
 const list=sheet.querySelector('.skinChoices444');
 list.dataset.member=who;
 // Pair the two painted keys in the last row in the same order as Tab.
 const order=id=>id===fury?4.1:id==='xuan-ve'?4.2:rule(id)?.tier??-1;
 const ordered=Object.entries(choices()).sort(([a],[b])=>order(a)-order(b));
 list.innerHTML=ordered.map(([id,n])=>{
  const item=rule(id),pending=owed(id);
  const hint=item?' · '+item.rarity+(pending?' · Chưa mở':' · Đã mở'):'';
  return '<button type="button" data-skin="'+id+'" aria-label="'+n[0]+hint+'" style="--tone:'+n[2]+';--grade85:'+(item?.tone||n[2])+'">'+
   '<i></i><canvas class="anh1478" width="168" height="188" aria-hidden="true"></canvas><span>'+(id===sun||id===abyss?'<em>S+</em> ':'')+n[0]+'</span>'+(pending?padlock:'')+'</button>';
 }).join('');
 dressCards(list,i);
 list.style.setProperty('--count',Object.keys(choices()).length);
 if(list.children.length===1){
  const info=document.createElement('small');info.textContent=choices().original[1];list.firstElementChild.append(info);
 }
 list.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{preview=b.dataset.skin;if(move==='skill')move='idle';started=performance.now();update()});
 update();
}
const base={
 human:{idle:'human-idle',run:'human-run',attack:'human-attack',jump:'human-jump'},
 quai:{idle:'duy-idle',run:'duy-run',attack:'duy-attack',jump:'duy-jump'}
};
// 15.0.0 · Each outfit is a small picture of the hero wearing it. One card is
// drawn per frame; the chosen card turns over to show the evolved form.
let cardTurn=0,flipped='';
function dressCard(card,i,evo=false){
 const cv=card?.querySelector('.anh1478'),id=card?.dataset.skin;if(!cv)return;
 if(id!=='original'&&api.rewardPreview(cv,id,evo))return;
 const src=globalThis.QPortrait1421?.stand(i,evo);if(!src)return;
 const im=new Image(),pen=cv.getContext('2d'),mine=cv.job1478={};
 im.onload=()=>{if(cv.job1478!==mine)return;const k=Math.min(cv.width*.92/im.naturalWidth,cv.height*.94/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;pen.clearRect(0,0,cv.width,cv.height);pen.drawImage(im,(cv.width-w)/2,cv.height*.98-h,w,h)};
 im.src=src;
}
function dressCards(list,i){
 const mine=++cardTurn,todo=[...list.querySelectorAll('[data-skin]')];flipped='';
 // Nearest to the current outfit first, so the visible cards fill at once.
 const at=Math.max(0,todo.findIndex(b=>b.dataset.skin===preview));
 todo.sort((a,b)=>Math.abs([...list.children].indexOf(a)-at)-Math.abs([...list.children].indexOf(b)-at));
 const next=()=>{if(mine!==cardTurn||!list.isConnected)return;const b=todo.shift();if(!b)return;dressCard(b,i,b.dataset.skin===flipped);requestAnimationFrame(next)};
 requestAnimationFrame(next);
}
function flipCard(){
 if(flipped===preview||!sheet.open)return;
 const i=index(),find=id=>sheet.querySelector('.skinChoices444 [data-skin="'+id+'"]'),old=find(flipped),card=find(preview);
 flipped=preview;if(old)dressCard(old,i);
 if(card){card.classList.remove('lat1478');void card.offsetWidth;card.classList.add('lat1478');setTimeout(()=>{if(flipped===card.dataset.skin)dressCard(card,i,true)},170)}
}
// Keep selection visible without moving the dialog or the page behind it.
function revealLook(){
 if(!sheet.open)return;
 for(const list of sheet.querySelectorAll('.stations75,.skinChoices444')){
  const item=list.querySelector('[aria-pressed=true]');
  if(!item||list.scrollWidth<=list.clientWidth)continue;
  const r=item.getBoundingClientRect(),left=list.getBoundingClientRect().left+list.clientLeft;
  if(r.left<left||r.right>left+list.clientWidth)list.scrollLeft+=r.left-left+(r.width-list.clientWidth)/2;
 }
}
function update(){
 const i=index(),locked=!unlocked(i),mode75=globalThis.Q75;
 sheet.querySelectorAll('button[data-who]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.who===who)));
 sheet.querySelectorAll('[data-skin]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skin===preview)));
 sheet.querySelectorAll('[data-move]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.move===move)));
 sheet.querySelectorAll('[data-cover981]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cover981===preview)));
 revealLook();flipCard();
 const prize=hasReel(preview),pending=owed(preview);
 const skillReady=i>=6?!!globalThis.Q27Team?.trial:!!globalThis.Q16Show?.openSkin||prize||!!globalThis.Q16FX&&preview!=='original';
 const reel=!!skillReady&&move==='skill';
 // In the wardrobe only, the portrait follows the highlighted look. A
 // delayed atlas must not replace the next portrait after a quick switch.
 if(globalThis.Q16Skins){
  const key=preview;
  const apply=()=>{
   if(key!==preview||index()!==i)return;
   for(const icon of sheet.querySelectorAll('[data-who]')){
    const owner=keys.indexOf(icon.dataset.who),img=icon.querySelector('img');
    const url=portraitURL72(owner,false,owner===i?key:undefined);
    if(img&&img.getAttribute('src')!==url)img.src=url;
   }
  };
  apply();
  Q16Skins.ready.then(apply);
 }else if(i===3){
  const img=sheet.querySelector('.skinWho444 [data-who="thien"] img'),art=globalThis.Q995Jet;
  const paint=()=>{
   if(!img||index()!==3)return;
   const uri=preview===jet?art?.portrait():spring(preview)?globalThis.Q444Spring?.portrait(3):null;
   img.src=uri||'assets/duo72/thien.face.webp';
  };
  paint();
  if(preview===jet&&art&&!art.ready())art.loaded.then(ok=>{if(ok&&preview===jet)paint()});
 }
 const formName=preview===jet?'Én siêu thanh':i===3?'Én Chớp':preview===abyss?'Đọa quỷ':preview===sun?'Hóa thân':i===0?'Quái thể':chars[i].evolution;
 $s('skinEvo444').textContent=formName.toUpperCase();
 cvs[1].setAttribute('aria-label','Xem trước '+formName);
 $s('trial993').hidden=preview!==sun||!pending;
 $s('trial994').hidden=preview!==abyss||!pending;
 $s('trial995').hidden=preview!==jet||!pending;
 const special=preview===abyss||preview===sun||preview===jet;
 $s('skinApply444').hidden=special&&pending;
 card993.hidden=!special||pending;
 sheet.dataset.ultimate=prize?preview:'';
 sheet.classList.toggle('playing83',reel);
 const skill=sheet.querySelector('[data-move=skill]');
 skill.hidden=!skillReady;
 const fullViewer=!!globalThis.Q16Show?.openSkin;
 skill.textContent=i>=6?'Đấu thử':fullViewer?'Bộ chiêu':'Ra chiêu';
 skill.title=i>=6?'Đấu thử '+chars[i].name:fullViewer?'Xem bộ chiêu · '+choices()[preview][0]:skillReady&&globalThis.Q16FX?Q16FX.name(preview,i):'';
 if(fullViewer){skill.setAttribute('aria-haspopup','dialog');skill.removeAttribute('aria-pressed')}
 $s('reel83').hidden=!reel;
 $s('reel83').setAttribute('aria-label','Xem hiệu ứng '+choices()[preview][0]);
 $s('skinStation75').textContent=preview===jet?'Huyền thoại  /  Chợ Mù':special?'S+  /  '+formName:preview===fury?'Huyền thoại  /  Hạng S':prize?(spring(preview)?'Huyền thoại':'Ultimate')+'  /  '+choices()[preview][0]:'Trụ sở '+locations()[station(i)].name;
 sheet.style.setProperty('--hero',prize?choices()[preview][2]:chars[i].color);
 sheet.classList.toggle('locked75',locked||pending);
 const info=rule(preview),name=$s('skinName444'),detail=$s('skinDetail444'),grade=$s('grade85'),meter=$s('meter85');
 grade.hidden=!info;
 meter.hidden=!info||!pending;
 if(info){
  sheet.style.setProperty('--grade85',info.tone);
  grade.textContent=info.rarity;
  name.textContent=info.name;
  detail.textContent=pending?info.goal:locked?mode75.condition(i):choices()[preview][1];
  meter.firstElementChild.style.setProperty('--pct',100*info.have/info.need+'%');
  meter.lastElementChild.textContent=info.steps||info.have+'/'+info.need+' '+info.unit;
 }else{
  name.textContent=locked?mode75.progress(i):choices()[preview][0];
  detail.textContent=locked?mode75.condition(i):choices()[preview][1];
 }
 if(reel&&globalThis.Q16FX)$s('skinStation75').textContent=Q16FX.name(preview,i);
 const equip=$s('skinApply444');
 equip.disabled=locked||pending||preview===equipped();
 equip.textContent=pending?'CHƯA MỞ':locked?'CHƯA VÀO ĐỘI':equip.disabled?'ĐANG MẶC':'TRANG BỊ';
 if(globalThis.Q16Skins)return;
 if(i===5)globalThis.QGhost?.skinSet?.(preview);else if(i===1||i===2){linForm(preview);linForm(preview,true)}else if(!i)warm(preview);
}
// Self-contained previews only. Never invoke combat, queue an ally or spend energy.
function guestReel(canvas,i,id,t,still){
 const c=canvas.getContext('2d'),u=still?3.62:t%5.4,stage=Math.floor(u/1.5);
 const p=Math.min(1,(u-stage*1.5)/1.24),evo=stage>=2,bird=i===3&&evo;
 const move=p===1?'idle':['skill','ult','evolve','attack'][stage];
 const x=i===3?226:210,y=214;
 c.save();
 try{
  c.clearRect(0,0,canvas.width,canvas.height);
  c.scale(canvas.width/520,canvas.height/268);
  const art=globalThis.Q444Spring;
  if(i===4&&u>1.78&&u<5.35&&art?.ready(4)){
   const a=Math.min(1,(u-1.78)*5,(5.35-u)*5);
   art.prop(c,'rider.turned',376,217,105,1,a,0,t);
  }
  c.translate(x,y);
  globalThis.Q72Art?.rig(c,{i,skin:id,evo,move,time:t,cycle:t*1.88%1,
   progress:p,face:1,height:bird?106:146});
 }finally{c.restore()}
}
const swing30=document.createElement('canvas');
function animate(ms){
 if(!sheet.open)return;
 if(document.getElementById('show16')?.open||document.getElementById('practice18')?.open){raf=requestAnimationFrame(animate);return}
 // Index the exposures from the clip origin. Testing the elapsed time
 // since the previous RAF drops frames on 60 and 120 Hz displays.
 const reelClock=globalThis.Q20Clock;
 if(last>=started&&reelClock.frame((ms-started)*.001)===reelClock.frame((last-started)*.001)){
  raf=requestAnimationFrame(animate);return
 }
 last=ms;
 const still=!!globalThis.Q4J?.state?.reduce||document.body.classList.contains('ui57-still')||!!reduced83()||globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
 const elapsed=still?(move==='attack'?.26:move==='jump'?.5:0):Math.max(0,ms-started)*.001;
 const t=reelClock.seconds(elapsed),cycle=t*1.88%1,phase=(cycle*2+.5)%1;
 const ranged=who!=='duy',hero=index(),step=Math.floor(t)%3;
 const p=clamp((t%1)/.62,0,1);
 const run=move==='run',attack=move==='attack',jump=move==='jump';
 const khung=globalThis.Q30Khung,lift=jump&&!still?.12*Math.sin(Math.PI*(t%1)):0;
 if(khung&&(hero===6||hero===7)&&globalThis.Q27Art){
  const rose=hero===6,flash=attack?Math.sin(Math.PI*p):0,unit=rose?33:78;
  const cap=cvs.map((cv,j)=>{
   const pose=(c,k,live)=>Q27Art.puppet(c,hero,0,0,k/unit,1,live&&run&&!still,live&&jump,1,
    {t:live?t:0,power:j,action:'j',flash:live?flash:0,bite:live?flash:0,beat:live?t*1.6:0,wings:.45});
   return {cv,key:hero+'-'+j,live:(c,k)=>pose(c,k,true),rest:(c,k)=>pose(c,k,false),body:rose&&!j?.52:.7,
    swing:attack?(c,k)=>Q27Art.puppet(c,hero,0,0,k/unit,1,false,false,1,{t:0,power:j,action:'j',flash:1,bite:1,beat:0,wings:.45}):null};
  }),muc=khung.mucChung(cap);
  for(const g of cap)khung.stage(g.cv,g.key,g.live,g.rest,{lift,muc,body:g.body,swing:g.swing});
  raf=requestAnimationFrame(animate);return;
 }
 if(khung&&globalThis.Q73Rig){
  const pose=attack&&p===1?'idle':move==='skill'?'idle':move;
  const cap=cvs.map((cv,j)=>{
   const o={i:hero,skin:preview,evo:!!j,step,poseOnly:true};
   return {cv,key:hero+'-'+preview+'-'+j,
    live:(c,k)=>Q73Rig.draw(c,{...o,actor20:cv,move:pose,cycle,progress:jump?t%1:p,time:t,height:k,still}),
    rest:(c,k)=>Q73Rig.draw(c,{...o,move:'idle',cycle:0,progress:0,time:0,height:k,still:true}),
    swing:attack?(c,k)=>{let ok=false;for(let s=0;s<3;s++)for(const q of [.2,.4,.55,.75])ok=Q73Rig.draw(c,{...o,actor20:swing30,step:s,move:'attack',cycle:0,progress:q,time:s+q*.62,height:k,still:false})!==false||ok;return ok}:null};
  }),muc=khung.mucChung(cap);
  for(const g of cap)khung.stage(g.cv,g.key,g.live,g.rest,{lift,muc,swing:g.swing});
  raf=requestAnimationFrame(animate);return;
 }
 if(preview===jet&&globalThis.Q995Jet){
  if(move==='skill')globalThis.Q995Jet.reel($s('reel83'),t,still);
  else cvs.forEach((cv,j)=>globalThis.Q995Jet.scene(cv,!!j,move,t,still));
  raf=requestAnimationFrame(animate);return;
 }
 if(spring(preview)&&move==='skill'){
  guestReel($s('reel83'),hero,preview,t,still);
  raf=requestAnimationFrame(animate);return;
 }
 if(reward(preview)&&globalThis.Q83){
  if(move==='skill')globalThis.Q83.reel($s('reel83'),hero,preview,t,still);
  else for(let j=0;j<2;j++)globalThis.Q83.scene(cvs[j],hero,preview,!!j,move,t,still);
  raf=requestAnimationFrame(animate);return;
 }
 const flight=run&&!still?Math.sin(Math.PI*clamp((phase-.43)/.57,0,1))**2:0;
 const recoil=attack&&!still?pulse59(p,.39,.75):0;
 for(let i=0;i<2;i++){
  const c=cvs[i],g=c.getContext('2d'),evo=i===1;
  const bound=run&&!ranged&&evo&&!still&&phase>.55&&phase<.91;
  let action=attack&&p>=1?'idle':bound?'jump':move;
  const y=230-(still?0:jump?Math.sin(Math.PI*(t%1))*22:flight*8+(bound?10:0));
  g.clearRect(0,0,c.width,c.height);g.save();
  if(preview==='original'&&globalThis.Q15Team?.available({i:hero,evo,skin:preview})){
   g.save();g.translate(hero===1?116:126,run?230:y);
   const height=hero===0?180*(evo?175/172:1):hero===1?168:172;
   const ok=Q15Team.draw(g,{i:hero,skin:preview,still,poseOnly:true,evo,height,time:t,move:run?'run':action,cycle,step,progress:jump?t%1:p,span:height*.94});
   g.restore();if(ok){g.restore();continue}
  }
  // V10 · Use the same contact pose in the wardrobe as in combat.
  if((run||attack)&&!still&&globalThis.V10Motion&&(hero===5||hero<3&&preview!=='original')){
   g.save();g.translate(130,230);
   const posed=globalThis.V10Motion.draw(g,{i:hero,skin:preview,evo,move,cycle,step,progress:p,time:t,
    height:hero===5?(evo?193:172):hero?(evo?184:168):(evo?200:182)});
   g.restore();if(posed){g.restore();continue}
  }
  if(hero===3||hero===4){
   const bird=hero===3&&evo;
   // Flight uses a raised pivot above the soles, as in the street.
   g.translate(spring(preview)?130:bird?143:hero===4?125:121,bird?205:y);
   const drawn=globalThis.Q72Art?.rig(g,{i:hero,evo,time:t,cycle,move:action,face:1,
    skin:preview,still,poseOnly:true,step,progress:jump?t%1:p,height:bird?98:evo?182:180*(globalThis.QTiLe999?.RATIO[hero]??1)});
   if(!drawn){
    g.fillStyle='#e8cc9d';g.textAlign='center';g.font='14px BuiSat,sans-serif';
    g.fillText('Đang tải…',0,-100);
   }
   g.restore();continue;
  }
  if(who==='dacol'){
   g.translate(130,run?230:y);
   const drawn=globalThis.QGhost?.rig?.(g,{i:5,evo,skin:preview,time:t,cycle,move:action,face:1,still,poseOnly:true,step,progress:jump?t%1:p,height:evo?186:180});
   if(!drawn){
    g.fillStyle='#e8cc9d';g.textAlign='center';g.font='14px BuiSat,sans-serif';
    g.fillText('Đang tải…',0,-100);
   }
   g.restore();continue;
  }
  // Show the same gait in the wardrobe and the street. Scale the travel
  // with the preview so the feet keep their full stride on both canvases.
  if((run||attack&&globalThis.V10Motion&&p<1)&&!still&&preview==='original'&&globalThis.Q73Rig){
   const height=hero===2?(evo?157:162):hero===1?(evo?175:162):(evo?196:180);
   const actual=evo?(hero===2?82:84):[75,70,72][hero];
   g.translate(hero===1?116:126,230);
   const drawn=Q73Rig.draw(g,{i:hero,skin:preview,poseOnly:true,evo,move:run?'run':'attack',cycle,step,progress:p,time:t,height,span:stride59[hero].span*height/actual});
   g.restore();if(drawn)continue;g.save();
  }
  if(!ranged&&!still&&globalThis.Duy24){
   const clock=Duy24.tick(t)/24,k=clamp(clock%1/.62,0,1);
   g.translate(130,230-(jump?22*Math.sin(Math.PI*(clock%1)):0));
   const drawn=Duy24.paint(g,{time:clock,move:attack&&k===1?'idle':move,evo,
    cycle:(clock*1.88)%1,progress:jump?clock%1:k,step,skin:preview,height:evo?200:182});
   g.restore();if(drawn)continue;g.save();
  }
  if(hero===1&&evo&&preview==='original'&&!still&&globalThis.Q73Rig){
   g.translate(122,230-(jump?22*Math.sin(Math.PI*(t%1)):0));
   const drawn=Q73Rig.draw(g,{i:hero,skin:preview,poseOnly:true,evo,move:action,cycle,step,time:t,
    progress:jump?t%1:p,height:attack?157:175,face:1});
   g.restore();if(drawn)continue;g.save();
  }
  if(ranged&&attack&&p<1&&!still&&globalThis.Q60Pose){
   g.translate(122,y);
   const drawn=Q60Pose.draw(g,{i:hero,evo,skin:preview,height:evo?157:150,progress:p,t,duration:.62});
   g.restore();if(drawn)continue;g.save();
  }
  g.translate(130+(ranged?-4:5)*recoil,y);
  if(!still)g.rotate(run?.023*Math.sin(phase*Math.PI*2):recoil*(ranged?-.05:.05));
  if(preview!=='original'){
   const k=frame(evo,action,cycle,step,p);
   const painted=ranged?linInk(g,preview,evo,linFrame(action,phase),0,0,evo?184:168,1,1,200,t):
     ink(g,preview,evo,k,0,0,evo?200:182);
   if(!painted){g.fillStyle='#e8cc9d';g.textAlign='center';g.font='14px BuiSat,sans-serif';g.fillText('Đang tải…',-64,-100)}
  }else if(!evo&&(run||ranged&&jump)&&ready(atlases57[hero].run)){
   const k=run?Math.floor(cycle*4):t%1<.3?1:t%1<.68?2:3;
   const [ax,ay]=soles57[hero][k],size=ranged?178:188;
   g.drawImage(atlases57[hero].run,k%2*256,(k>>1)*256,256,256,-ax*size,-ay*size,size,size);
  }else if(!ranged&&!evo&&attack&&globalThis.Q4J?.state?.sheetOK){
   const k=p>.8?7:step*2+(p<.29?1:2);
   g.drawImage(globalThis.Q4J.state.sheet,k*192,0,192,227,-82,-194,164,194);
  }else{
   const im=ranged?(evo?assets[who+'-evo']:action==='attack'?assets[who+'-new']:atlases57[hero].rest):assets[base[evo?'quai':'human'][action]];
   if(ready(im)){
    const h=ranged?Math.min(evo?184:168,215*im.naturalHeight/im.naturalWidth):(evo?200:182)*im.naturalHeight/(evo?668:514);
    const w=h*im.naturalWidth/im.naturalHeight;
    g.drawImage(im,-w/2,-h,w,h);
   }
  }
  g.restore();
 }
 raf=requestAnimationFrame(animate);
}
const faces94=new Map();
const sunFaces=[],fallenFaces=[];
api.fallenPortrait=evo=>selected===abyss?fallenFaces[+!!evo]:null;
api.sunPortrait=evo=>selected===sun?sunFaces[+!!evo]:null;
api.evolvedFace=i=>{
 if(globalThis.Q16Skins){
  const cv=Q16Skins.portrait(i,Q16Skins.current(i),true);
  if(cv)return cv;
 }
 if(i===3&&currentGuest(i)===jet)return globalThis.Q995Jet?.portrait(true,true);
 if(i===3||i===4)return currentGuest(i)==='original'?null:globalThis.Q444Spring?.portrait(i,true,true);
 return faces94.get([selected,selectedD,selectedL][i]);
};
// Both hall wings use the same inked costume as combat. Locked rooms have
// only a door. A late decode must never restore a previous selection.
api.refreshRoomGuest=i=>{
 const suits=globalThis.Q16Skins,im=document.querySelector('#room57 #talk57-'+i+' img');
 if(!suits||!im||i<3||i>5)return;
 const id=suits.current(i);
 if(im.dataset.look16===id)return;
 if(id==='original'){
  im.dataset.look16=id;
  im.src=i===4?(globalThis.QKhangRig?.stand('original',false)||'assets/khang-v3/original-stand.webp'):'assets/'+['duo72/thien.idle','duo72/khang.idle','ghost/idle'][i-3]+'.webp';
  return;
 }
 const paint=()=>{
  if(!im.isConnected||suits.current(i)!==id)return true;
  const src=api.standing(i,id);if(!src)return false;
  im.dataset.look16=id;
  im.src=src;
  return true;
 };
 if(!paint())suits.ready.then(paint);
};
// Supply portraits via CSS so the native HUD can keep swapping its face IDs.
function refresh(){
 for(const i of [3,4,5])api.refreshRoomGuest(i);
 if(globalThis.Q16Skins){
  for(let i=0;i<6;i++){
   const icons=document.querySelectorAll('#pick'+i+' img,#tap59hero'+i+' img,#doi75 [data-hero="'+i+'"] img');
   if(icons.length){
    const face=portraitURL72(i);for(const pic of icons)if(pic.getAttribute('src')!==face)pic.src=face;
   }
  }
 }
 for(const [id,hero,data,original] of [[selected,'duy',DATA,'v10-private/team15/duy.png'],[selectedD,'dung',DUNG,'v10-private/team15/dung.png'],[selectedL,'linh',LIN,'v10-private/team15/linh.png']]){
  // Check the preview's live id when a Xuân Về atlas finishes
  // loading so an earlier costume can't replace Thiện or Khang after a tab change.
  const i=['duy','dung','linh'].indexOf(hero),selector='#talk57-'+i+' img,#pick'+i+' .heroArt img,img#figure72[data-lead="'+i+'"],img#doi75Figure[data-lead="'+i+'"]';
  const style=document.documentElement.style;
  if(i||hero==='duy')for(const suffix of ['','-evo'])style.removeProperty('--face-'+hero+suffix);
  if(id==='original'){document.querySelectorAll(selector).forEach(im=>{if(!im.src.endsWith(original)&&!globalThis.QTiLe999?.sameSource(im,original))im.src=original});continue}
  if(globalThis.Q16Skins){
   const showNew=()=>{
    if(Q16Skins.current(i)!==id)return true;
    const url=api.standing(i,id);if(!url)return false;
    document.querySelectorAll(selector).forEach(el=>{if(el.src!==url&&!globalThis.QTiLe999?.sameSource(el,url))el.src=url});
    for(const evo of [false,true]){
     const head=Q16Skins.portrait(i,id,evo);
     if(!head)return false;
     if(evo)faces94.set(id,head);
     const png=portraitURL72(i,evo,id);
     if(id===abyss)fallenFaces[+evo]=png;
     if(id===sun)sunFaces[+evo]=png;
     style.setProperty('--face-'+hero+(evo?'-evo':''),'url("'+png+'")');
    }
    return true;
   };
   if(!showNew())Q16Skins.ready.then(showNew);
   continue;
  }
  const im=i?linForm(id):form(id,false);
  if(!im)continue;
  const apply=()=>{if(id!==[selected,selectedD,selectedL][i]||!ready(im))return;
   const r=data[source(id,false)].human[0],cut=document.createElement('canvas');cut.width=r[2];cut.height=r[3];
   const pen=cut.getContext('2d');
   if(reward(id)){
    cut.width=i?272:250;cut.height=320;
    api.rewardPreview(cut,id);
   }else pen.drawImage(im,...r,0,0,r[2],r[3]);
   const url=cut.toDataURL('image/png');
   document.querySelectorAll(selector).forEach(el=>{if(el.src!==url&&!globalThis.QTiLe999?.sameSource(el,url))el.src=url});
   if(!i&&classicHead(id))return;
   for(const row of i||reward(id)?['human','elf']:['elf']){
    const evo=row==='elf',cell=i?data[id][row][0]:DATA[source(id,evo)][evo?'quai':'human'][0];
    const [x,y,w,h]=cell,size=reward(id)?h*(i?.67:evo?.81:.6):Math.min(w,h*.64);
    cut.width=cut.height=108;
    const atlas=i?linForm(id,evo):form(id,evo);
    if(!ready(atlas)){atlas.addEventListener('load',apply,{once:true});continue}
    if(id===abyss){
     const box=evo?[187,3,337,337]:[115,4,173,173];
     pen.drawImage(atlas,...box,0,0,108,108);
    }else if(id===sun){
     const box=evo?[192,26,340,340]:[123,12,195,195];
     pen.drawImage(atlas,...box,0,0,108,108);
    }else if(id===fury){
     const box=evo?[201,25,327,327]:[138,13,160,160];
     pen.drawImage(atlas,...box,0,0,108,108);
    }else if(id==='xuan-ve'){
     const box=evo?[147,0,368,368]:[126,0,173,173];
     pen.drawImage(atlas,...box,0,0,108,108);
    }else if(!i&&evo&&globalThis.Q444Heads){
     globalThis.Q444Heads.portrait(pen,id,atlas,[x,y,w,h],id==='ben-cang'?globalThis.Q83Port:null);
    }else if(reward(id)){
     const k=108/size;
     pen.save();pen.scale(k,k);pen.translate(size/2+(i||!evo?0:-h*.07),h+h*(i?.07:evo?.024:.12));
     costume(pen,id,atlas,[x,y,w,h],0,evo,w,h,.5,.32);pen.restore();
    }else pen.drawImage(atlas,x+(w-size)*.5,y,size,size,0,0,108,108);
    if(evo)faces94.set(id,cut);
    const png=cut.toDataURL('image/png');
    if(id===abyss)fallenFaces[+evo]=png;
    if(id===sun)sunFaces[+evo]=png;
    style.setProperty('--face-'+hero+(row==='elf'?'-evo':''),'url("'+png+'")');
   }
  };
  if(ready(im))apply();else im.addEventListener('load',apply,{once:true});
 }
}
// Preferences are restored only after the profile, island and rewards have loaded.
// Ignore stale preferences for deleted, unearned or unavailable outfits.
document.addEventListener('DOMContentLoaded',()=>{
 for(const [key,wear] of [[KEY,set],[dungKey,setDung],[linKey,setLinh],[dacolKey,setDacol],
  [guestKeys[0],id=>setGuest(3,id)],[guestKeys[1],id=>setGuest(4,id)]]){
  try{
   const id=Q98Save.local.getItem(key);
   if(id&&id!=='original'&&!wear(id))Q98Save.local.setItem(key,'original');
  }catch{}
 }
 refresh();
 if(globalThis.Q16Skins)Q16Skins.ready.then(()=>{
  for(const tile of sheet.querySelectorAll('[data-cover981]')){
   const key=tile.dataset.cover981,owner=rule(key)?.hero;
   if(owner==null)continue;
   const pic=portraitURL72(owner,key==='xuan-ve',key);
   tile.style.setProperty('--plate17','url("'+pic+'")');
   tile.dataset.ink17='';
  }
  refresh();
 });
},{once:true});
// A loan lives only in the memory-backed child running the sparring room.
// No equip, save, unlock, or profile write. Discarding the child ends it.
api.spar18=(id,i=rule(id)?.hero)=>{
 if(i!==globalThis.Q18Practice?.hero)return false;
 if(!globalThis.V10Preview||!globalThis.frameElement?.matches('#practice18 > iframe')||
    !api.skinIds(i).includes(id)||!globalThis.Q75?.unlocked(i))return false;
 if(i===0)selected=id;
 else if(i===1)selectedD=id;
 else if(i===2)selectedL=id;
 else if(i===3||i===4)guestChoice[i-3]=id;
 else if(i===5){selectedG=id;globalThis.QGhost?.equipSkin?.(id)}
 refresh();return true;
};
api.refresh=refresh;
api.open=(target)=>{
 if(sheet.open)return;
 cancelAnimationFrame(raf);
 const direct=target==='ghost'?5:Number.isInteger(target)?target:keys.indexOf(target);
 const current=typeof chosen==='number'?chosen:0;
 const hero=keys[direct]?direct:keys[current]&&unlocked(current)?current:0;
 move='idle';clearKeys();
 delete sheet.querySelector('.skinWho444').dataset.station;
 const outfit=rule(target);
 stations();show(outfit?.hero??hero);
 if(outfit){preview=target;update()}
 $s('teamFrom75').hidden=!(typeof mode!=='undefined'&&mode==='hq'&&globalThis.Q75?.openTeam);
 sheet.showModal();sheet.querySelector('.stations75 [aria-pressed=true]').focus({preventScroll:true});
 revealLook();
 started=performance.now();raf=requestAnimationFrame(animate);
};
sheet.querySelectorAll('[data-cover981]').forEach(b=>b.onclick=()=>{
 const id=b.dataset.cover981,look=rule(id);
 if(!look)return;
 if(index()!==look.hero)show(look.hero);
 preview=id;move='idle';started=performance.now();update();
});
sheet.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{
 if(b.dataset.move==='skill'&&index()>=6){
  globalThis.Q27Team?.trial(index(),b);
  return;
 }
 if(b.dataset.move==='skill'&&globalThis.Q16Show?.openSkin){
  Q16Show.openSkin(index(),preview);
  return;
 }
 move=b.dataset.move;started=performance.now();update();
});
$s('teamFrom75').onclick=()=>{sheet.close();globalThis.Q75?.openTeam?.()};
$s('skinExit444').onclick=()=>sheet.close();
$s('trial995').onclick=()=>globalThis.Q995Jet?.trial();
$s('trial994').onclick=()=>globalThis.Q994Abyss?.trial();
$s('trial993').onclick=()=>globalThis.Q993Sun?.trial();
$s('skinApply444').onclick=()=>{
 if(!unlocked(index())||owed(preview)||preview===equipped())return;
 if(index()===3||index()===4)setGuest(index(),preview);
 else if(who==='dacol')setDacol(preview);
 else if(who==='linh')setLinh(preview);
 else if(who==='dung')setDung(preview);
 else if(who==='duy')set(preview);
 if(preview===equipped())globalThis.Q18Book?.dress(index());
 update();refresh();
 if(index()<3)document.getElementById('dacolSkin72')?.refreshPreview?.();
 if(who==='dacol'||who==='thien'||who==='khang'){
  // Chợ Mù has several heroes and no single .role75 element.
  const face=sheet.querySelector('.skinWho444 [data-who="'+who+'"] img');
  if(face)face.src=portraitURL72(index());
  const pic=document.querySelector('#pick'+index()+' img');
  if(pic)pic.src=portraitURL72(index());
  if(index()===3){
   const room=document.querySelector('#talk57-3 img');
   if(room&&!globalThis.Q16Skins)room.src=globalThis.Q995Jet?.standee()||'assets/duo72/thien.idle.webp';
   const spar=document.querySelector('#tap59hero3 img');
   if(spar)spar.src=portraitURL72(3);
  }
 }
};
sheet.addEventListener('close',()=>{if(!sheet.open){cancelAnimationFrame(raf);clearKeys()}});
document.addEventListener('keydown',e=>{
 if(!sheet.open||document.getElementById('show16')?.open||document.getElementById('practice18')?.open)return;
 if(document.getElementById('lamps995')?.open||document.getElementById('lamps993')?.open||document.getElementById('lamps994')?.open)return;
 if(e.key==='Escape'){e.preventDefault();sheet.close()}
 e.stopImmediatePropagation();
},true);
})();
