/* Cosmetic pairs only. Game logic still uses original form, collision, energy and combo. */
(() => {
'use strict';
const DATA=globalThis.Q444_SKIN_DATA,KEY='q444-skin-v1', names={
 original:['Nguyên bản','Bộ thám hiểm Xuân Về','#bd9962'],
 'hac-hoa':['Hắc Hóa','Denim & khăn đỏ → giáp hắc thiết','#b9544d'],
 'hip-hop':['Hip Hop','Áo vest đường phố → loa, puffer & cassette','#e8a34c'],
 'qua-tai':['Quá Tải','Đồ thợ máy → lò phản ứng rực đỏ','#ff7238'],
 'anh-hung':['Anh Hùng','Bomber & khăn đỏ → giáp vàng, mặt nạ xanh','#91c969']
};
const ids=Object.keys(names), allowed=id=>Object.hasOwn(names,id), atlases=new Map();
let selected='original';
try{const id=localStorage.getItem(KEY);if(allowed(id))selected=id}catch{}
function form(id,quai){
 const f=quai?'quai':'human',key=id+'-'+f;
 if(!DATA[id])return null;
 if(!atlases.has(key)){const im=new Image();im.decoding='async';im.src='assets/skins/'+key+'.webp';atlases.set(key,im)}
 return atlases.get(key);
}
function warm(id){form(id,false);form(id,true)}
function set(id){if(!allowed(id))return false;selected=id;warm(id);try{localStorage.setItem(KEY,id)}catch{}return true}
warm(selected);
function ready(im){return !!(im&&im.complete&&im.naturalWidth)}
function frame(quai,move,cycle,attackStep=0,progress=1){
 if(quai)return {idle:0,run:1,attack:2,jump:3}[move]??0;
 if(move==='run')return [3,4,5,6][Math.floor(((cycle%1+1)%1)*4)];
 if(move==='attack')return progress<.25?2:attackStep===2?8:7;
 return move==='jump'?1:0;
}
function ink(context,id,quai,k,x,y,h,face=1,alpha=1){
 const im=form(id,quai);
 if(!ready(im))return false;
 const cells=DATA[id][quai?'quai':'human'],r=cells[k]||cells[0],scale=h/cells[0][3];
 const w=r[2]*scale,v=r[3]*scale;
 const anchor=quai?([.61,.55,.55,.57][k]??.55):([.53,.58,.52,.54,.55,.53,.52,.49,.51][k]??.52);
 context.save();context.translate(x,y);context.scale(face,1);context.globalAlpha=alpha;
 context.drawImage(im,...r,-w*anchor,-v,w,v);context.restore();return true;
}
function moveOf(pose){return pose.includes('attack')||pose.startsWith('duyatk:')?'attack':pose.endsWith('jump')?'jump':pose.endsWith('run')?'run':'idle'}
function actor(o,pose,q,g,moving,alpha,lead){
 if(selected==='original'||!(/^(human-|duy-|duyatk:)/.test(pose)))return false;
 const quai=pose.startsWith('duy-'),move=moveOf(pose),p=lead?1-Math.min(1,(o.attack||0)/.24):1;
 const k=frame(quai,move,g.cycle,o.q4step||0,p),still=globalThis.Q4J?.state?.reduce;
 const bob=still||move!=='run'?0:Math.pow(Math.cos(g.cycle*Math.PI*2),2)*2;
 return ink(ctx,selected,quai,k,q[0],q[1]-bob,quai?84:75,o.face||1,alpha);
}
const LIN=globalThis.Q444_LINH_SKIN_DATA,linKey='q444-skin-linh-v1',linNames={
 original:['Nguyên bản','Trang phục Xuân Về','#bd9962'],
 'linh-bang':['Băng','Tóc bob, kính xanh → vương miện băng','#9fe8ff'],
 'linh-hoa':['Hỏa','Tóc đỏ buộc cao, kính mắt mèo → phượng hoàng','#ff7145'],
 'linh-hoang':['Hoàng','Tóc tết, kính lục giác → giáp vàng hoàng gia','#e6b24d'],
 'linh-loi':['Lôi','Tóc cạo một bên, kính neon → giáp sấm sét','#63ceff']
};
const DUNG=globalThis.Q444_DUNG_SKIN_DATA||{},dungKey='q444-skin-dung-v1',dungNames={
 original:['Nguyên bản','Máy ảnh Xuân Về → Thợ Săn Khung Hình','#bd9962'],
 'dung-may':['Máy','Kính bảo hộ, ba lô máy → robot giáp kín, tay máy ảnh','#73e6ff'],
 'dung-hao':['Há Cảo','Băng đô đầu bếp, xửng hấp → linh thần ngọc bích','#7ff6b1'],
 'dung-long':['Trung Hoa','Khăn đỏ, máy ảnh → long giáp','#ff7947']
};
let selectedD='original';
try{const id=localStorage.getItem(dungKey);if(Object.hasOwn(dungNames,id))selectedD=id}catch{}
function setDung(id){if(!Object.hasOwn(dungNames,id))return false;selectedD=id;linForm(id);try{localStorage.setItem(dungKey,id)}catch{}return true}
linForm(selectedD);
let selectedL='original';try{const id=localStorage.getItem(linKey);if(Object.hasOwn(linNames,id))selectedL=id}catch{}
function linForm(id){
 if(!LIN[id]&&!DUNG[id])return null;
 if(!atlases.has(id)){const im=new Image();im.decoding='async';im.src='assets/skins/'+id+'.webp';atlases.set(id,im)}
 return atlases.get(id)
}
function setLinh(id){if(!Object.hasOwn(linNames,id))return false;selectedL=id;linForm(id);try{localStorage.setItem(linKey,id)}catch{}return true}
linForm(selectedL);
function linFrame(move,cycle){return move==='attack'?3:move==='jump'?1:move==='run'?1+Math.floor(((cycle%1+1)%1)*2):0}
function linInk(context,id,elf,k,x,y,h,face=1,alpha=1,maxW=Infinity,time=0){
 const im=linForm(id);if(!ready(im))return false;
 const cells=(LIN[id]||DUNG[id])[elf?'elf':'human'],r=cells[k]||cells[0],scale=Math.min(h/r[3],maxW/r[2]);
 const w=r[2]*scale,v=r[3]*scale,anchor=k===3?.43:.5;
 context.save();context.translate(x,y);context.scale(face,1);context.globalAlpha=alpha;
 context.drawImage(im,...r,-w*anchor,-v,w,v);
 if(elf&&DUNG[id])globalThis.dungCharm24?.(context,id,v,time);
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
try{const id=localStorage.getItem(dacolKey);if(Object.hasOwn(dacolNames,id))selectedG=id}catch{}
function dacolFile(key,id=selectedG){return 'ghost/'+(id==='bach-kim'?'bk-':'')+key+'.webp'}
function setDacol(id){
 if(!Object.hasOwn(dacolNames,id))return false;
 selectedG=id;
 try{localStorage.setItem(dacolKey,id)}catch{}
 globalThis.QGhost?.equipSkin?.(id);
 const face='assets/'+dacolFile('face');
 document.querySelectorAll('#tap59hero5 img,#pick5 img').forEach(el=>el.src=face);
 if(typeof active!=='undefined'&&active===5){
  for(const k of ['u4faceImg','heroFace']){const pic=document.getElementById(k);if(pic)pic.src=face}
 }
 const button=document.getElementById('dacolSkin72');
 if(button?.refreshPreview)button.refreshPreview();
 return true;
}
const api={dacolNames,dacolFile,setDacol,get currentDacol(){return selectedG},dungNames,get currentDung(){return selectedD},setDung,dungFrame:linFrame,dungInk:linInk,linNames,get currentLinh(){return selectedL},setLinh,linFrame,linInk,actorLinh,names,get current(){return selected},set,frame,ink,actor,ready,warm};
globalThis.Q444Skins=api;

// UI is optional in headless game tests. No changes to the native save slot.
if(typeof MutationObserver==='undefined'||!document.body)return;
const sheet=document.createElement('dialog');sheet.id='skin444';sheet.setAttribute('aria-labelledby','skinHeading444');
sheet.innerHTML='<header><div><small>TRỤ SỞ XUÂN VỀ</small><h2 id="skinHeading444">SKIN · QUÁI! LÊ DUY</h2></div><button type="button" id="skinExit444" aria-label="Đóng">×</button></header>'+
 '<nav class="skinWho444" aria-label="Nhân vật"><button type="button" data-who="duy">LÊ DUY</button><button type="button" data-who="dung">KHỨA DŨNG</button><button type="button" data-who="linh">PHƯƠNG LINH</button><button type="button" data-who="dacol">DACOL</button></nav><div class="skinChoices444"></div>'+
 '<div class="skinScene444"><div><b>DẠNG NGƯỜI</b><canvas id="skinHuman444" width="260" height="250" aria-label="Xem trước dạng người"></canvas></div><span aria-hidden="true">⟶</span><div><b id="skinEvo444">DẠNG QUÁI</b><canvas id="skinQuai444" width="260" height="250" aria-label="Xem trước dạng Quái"></canvas></div></div>'+
 '<nav class="skinMoves444" aria-label="Xem chuyển động">'+[['idle','ĐỨNG'],['run','CHẠY'],['attack','ĐÁNH'],['jump','NHẢY']].map(([m,l])=>'<button type="button" data-move="'+m+'" aria-pressed="false">'+l+'</button>').join('')+'</nav>'+
 '<footer><div><b id="skinName444"></b><small id="skinDetail444"></small><small>Trang phục · Không đổi sức mạnh</small></div><button id="skinApply444" type="button">TRANG BỊ</button></footer>';
document.body.append(sheet);
const $s=id=>sheet.querySelector('#'+id);
const cvs=[$s('skinHuman444'),$s('skinQuai444')];
let who='duy',preview=selected,move='idle',raf=0,started=0;
const choices=()=>who==='dacol'?dacolNames:who==='linh'?linNames:who==='dung'?dungNames:names, equipped=()=>who==='dacol'?selectedG:who==='linh'?selectedL:who==='dung'?selectedD:selected;
function renderChoices(){sheet.querySelector('.skinChoices444').innerHTML=Object.entries(choices()).map(([id,n])=>'<button type="button" data-skin="'+id+'" aria-pressed="false" style="--tone:'+n[2]+'"><i></i>'+n[0]+'</button>').join('');sheet.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{preview=b.dataset.skin;update()});}
const base={
 human:{idle:'human-idle',run:'human-run',attack:'human-attack',jump:'human-jump'},
 quai:{idle:'duy-idle',run:'duy-run',attack:'duy-attack',jump:'duy-jump'}
};
function update(){
 sheet.querySelectorAll('[data-who]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.who===who)));
 $s('skinHeading444').textContent=who==='dacol'?'SKIN · DACOL':who==='linh'?'SKIN · PHƯƠNG LINH':who==='dung'?'SKIN · KHỨA DŨNG':'SKIN · QUÁI! LÊ DUY';
 $s('skinEvo444').textContent=who==='dacol'?'TIẾN HÓA':who==='linh'?'DẠNG ELF':who==='dung'?'TIẾN HÓA':'DẠNG QUÁI';
 cvs[1].setAttribute('aria-label',who==='dacol'?'Xem trước Rắn Đen Freestyle':who==='linh'?'Xem trước dạng Elf':who==='dung'?'Xem trước dạng tiến hóa':'Xem trước dạng Quái');
 sheet.querySelector('[data-move=attack]').textContent=who==='linh'?'BẮN':who==='dung'?'CHỤP':'ĐÁNH';
 sheet.querySelectorAll('[data-skin]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skin===preview)));
 sheet.querySelectorAll('[data-move]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.move===move)));
 $s('skinName444').textContent=choices()[preview][0];
 $s('skinDetail444').textContent=choices()[preview][1];
 $s('skinApply444').textContent=preview===equipped()?'ĐANG MẶC':'TRANG BỊ';
 $s('skinApply444').disabled=preview===equipped();
 sheet.querySelector('.skinChoices444').style.setProperty('--count',Object.keys(choices()).length);
 if(who==='dacol')globalThis.QGhost?.skinSet?.(preview);else if(who!=='duy')linForm(preview);else warm(preview);
}
// Exercise the equipped atlas and the same boot anchors as the district.
// The slower cadence here makes the poses easy to compare at wardrobe scale.
function animate(ms){
 if(!sheet.open)return;
 const elapsed=Math.max(0,ms-started)*.001;
 const t=move==='run'?elapsed:Math.floor(elapsed*24)/24,cycle=t*1.88%1,phase=(cycle*2+.5)%1;
 const ranged=who!=='duy',hero=who==='dung'?1:ranged?2:0,step=Math.floor(t)%3;
 const still=!!globalThis.Q4J?.state?.reduce,p=clamp((t%1)/.62,0,1);
 const run=move==='run',attack=move==='attack',jump=move==='jump';
 const flight=run&&!still?Math.sin(Math.PI*clamp((phase-.43)/.57,0,1))**2:0;
 const recoil=attack&&!still?pulse59(p,.39,.75):0;
 for(let i=0;i<2;i++){
  const c=cvs[i],g=c.getContext('2d'),evo=i===1;
  const bound=run&&!ranged&&evo&&!still&&phase>.55&&phase<.91;
  let action=attack&&p>=1?'idle':bound?'jump':move;
  const y=230-(still?0:jump?Math.sin(Math.PI*(t%1))*22:flight*8+(bound?10:0));
  g.clearRect(0,0,c.width,c.height);g.save();
  if(who==='dacol'){
   g.translate(130,run?230:y);
   const drawn=globalThis.QGhost?.rig?.(g,{i:5,evo,skin:preview,time:t,cycle,move:action,face:1,progress:jump?t%1:p,height:evo?193:172});
   if(!drawn){
    g.fillStyle='#e8cc9d';g.textAlign='center';g.font='14px sans-serif';
    g.fillText('Đang tải…',0,-100);
   }
   g.restore();continue;
  }
  // Show the same gait in the wardrobe and the street. Scale the travel
  // with the preview so the feet keep their full stride on both canvases.
  if(run&&!still&&preview==='original'&&globalThis.Q73Rig){
   const height=hero===2?(evo?157:162):hero===1?(evo?175:162):(evo?196:180);
   const actual=evo?(hero===2?82:84):[75,70,72][hero];
   g.translate(hero===1?116:126,230);
   const drawn=Q73Rig.draw(g,{i:hero,evo,move:'run',cycle,time:t,height,span:stride59[hero].span*height/actual});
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
   const drawn=Q73Rig.draw(g,{i:hero,evo,move:action,cycle,step,time:t,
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
   if(!painted){g.fillStyle='#e8cc9d';g.textAlign='center';g.font='14px sans-serif';g.fillText('Đang tải…',-64,-100)}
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
// Supply portraits via CSS so the native HUD can keep swapping its face IDs.
function refresh(){
 for(const [id,hero,data,original] of [[selected,'duy',DATA,'assets/human-idle.png'],[selectedD,'dung',DUNG,'assets/motion/dung-idle.webp'],[selectedL,'linh',LIN,'assets/motion/linh-idle.webp']]){
  // Check the preview's live id when a Xuân Về atlas finishes
  // loading so an earlier costume can't replace Thiện or Khang after a tab change.
  const i=['duy','dung','linh'].indexOf(hero),selector='#talk57-'+i+' img,#pick'+i+' .heroArt img,#figure72[data-lead="'+i+'"]';
  const style=document.documentElement.style;
  if(i)for(const suffix of ['','-evo'])style.removeProperty('--face-'+hero+suffix);
  if(id==='original'){document.querySelectorAll(selector).forEach(im=>{if(!im.src.endsWith(original))im.src=original});continue}
  const im=i?linForm(id):form(id,false);
  if(!im)continue;
  const apply=()=>{if(id!==[selected,selectedD,selectedL][i]||!ready(im))return;
   const r=data[id].human[0],cut=document.createElement('canvas');cut.width=r[2];cut.height=r[3];
   const pen=cut.getContext('2d');pen.drawImage(im,...r,0,0,r[2],r[3]);
   const url=cut.toDataURL('image/png');
   document.querySelectorAll(selector).forEach(el=>{if(el.src!==url)el.src=url});
   if(i)for(const row of ['human','elf']){
    const [x,y,w,h]=data[id][row][0],size=Math.min(w,h*.64);
    cut.width=cut.height=108;
    pen.drawImage(im,x+(w-size)*.5,y,size,size,0,0,108,108);
    style.setProperty('--face-'+hero+(row==='elf'?'-evo':''),'url("'+cut.toDataURL('image/png')+'")');
   }
  };
  if(ready(im))apply();else im.addEventListener('load',apply,{once:true});
 }
}
if(selectedD!=='original'||selectedL!=='original')refresh();
api.refresh=refresh;
api.open=(target)=>{if(sheet.open)return;if(target==='dacol')who='dacol';preview=equipped();move='idle';clearKeys();renderChoices();update();sheet.showModal();started=performance.now();raf=requestAnimationFrame(animate)};
sheet.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{who=b.dataset.who;preview=equipped();renderChoices();update()});
sheet.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{move=b.dataset.move;started=performance.now();update()});
$s('skinExit444').onclick=()=>sheet.close();
$s('skinApply444').onclick=()=>{if(who==='dacol')setDacol(preview);else if(who==='linh')setLinh(preview);else if(who==='dung')setDung(preview);else set(preview);update();refresh()};
sheet.addEventListener('close',()=>{cancelAnimationFrame(raf);clearKeys()});
document.addEventListener('keydown',e=>{if(sheet.open)e.stopImmediatePropagation()},true);
})();
