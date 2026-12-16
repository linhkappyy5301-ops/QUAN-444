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
const api={names,get current(){return selected},set,frame,ink,actor,ready,warm};
globalThis.Q444Skins=api;

// UI is optional in headless game tests. No changes to the native save slot.
if(typeof MutationObserver==='undefined'||!document.body)return;
const sheet=document.createElement('dialog');sheet.id='skin444';sheet.setAttribute('aria-labelledby','skinHeading444');
sheet.innerHTML='<header><div><small>TRỤ SỞ XUÂN VỀ</small><h2 id="skinHeading444">SKIN · QUÁI! LÊ DUY</h2></div><button type="button" id="skinExit444" aria-label="Đóng">×</button></header>'+
 '<div class="skinChoices444">'+ids.map(id=>'<button type="button" data-skin="'+id+'" aria-pressed="false" style="--tone:'+names[id][2]+'"><i></i>'+names[id][0]+'</button>').join('')+'</div>'+
 '<div class="skinScene444"><div><b>DẠNG NGƯỜI</b><canvas id="skinHuman444" width="260" height="250" aria-label="Xem trước dạng người"></canvas></div><span aria-hidden="true">⟶</span><div><b>DẠNG QUÁI</b><canvas id="skinQuai444" width="260" height="250" aria-label="Xem trước dạng Quái"></canvas></div></div>'+
 '<nav class="skinMoves444" aria-label="Xem chuyển động">'+[['idle','ĐỨNG'],['run','CHẠY'],['attack','ĐÁNH'],['jump','NHẢY']].map(([m,l])=>'<button type="button" data-move="'+m+'" aria-pressed="false">'+l+'</button>').join('')+'</nav>'+
 '<footer><div><b id="skinName444"></b><small id="skinDetail444"></small><small>Trang phục · Không đổi sức mạnh</small></div><button id="skinApply444" type="button">TRANG BỊ</button></footer>';
document.body.append(sheet);
const $s=id=>sheet.querySelector('#'+id);
const cvs=[$s('skinHuman444'),$s('skinQuai444')];
let preview=selected,move='idle',raf=0,started=0;
const base={
 human:{idle:'human-idle',run:'human-run',attack:'human-attack',jump:'human-jump'},
 quai:{idle:'duy-idle',run:'duy-run',attack:'duy-attack',jump:'duy-jump'}
};
function update(){
 sheet.querySelectorAll('[data-skin]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.skin===preview)));
 sheet.querySelectorAll('[data-move]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.move===move)));
 $s('skinName444').textContent=names[preview][0];
 $s('skinDetail444').textContent=names[preview][1];
 $s('skinApply444').textContent=preview===selected?'ĐANG MẶC':'TRANG BỊ';
 $s('skinApply444').disabled=preview===selected;
 warm(preview);
}
function animate(ms){
 if(!sheet.open)return;
 const t=(ms-started)/1000,cycle=t*1.5%1;
 for(let i=0;i<2;i++){
  const c=cvs[i],g=c.getContext('2d'),quai=i===1;
  g.clearRect(0,0,c.width,c.height);
  const y=230-(move==='jump'&&!globalThis.Q4J?.state?.reduce?Math.sin(Math.PI*(t%1))*22:0);
  const k=frame(quai,move,cycle,Math.floor(t)%3,t%1);
  if(preview!=='original'){
   if(!ink(g,preview,quai,k,130,y,quai?204:182)) {g.fillStyle='#e8cc9d';g.textAlign='center';g.font='14px sans-serif';g.fillText('Đang tải…',130,130)}
  } else {
   const im=assets[base[quai?'quai':'human'][move]];
   if(ready(im)){let h=(quai?204:182)*(im.naturalHeight/(quai?668:514)),w=h*im.naturalWidth/im.naturalHeight;g.drawImage(im,130-w/2,y-h,w,h)}
  }
 }
 raf=requestAnimationFrame(animate);
}
function refresh(){
 const id=selected;
 // Use the same selected idle frame for dialogue & squad, while the canon portrait is retained.
 if(id==='original'){
   document.querySelectorAll('#talk57-0 img,#pick0 .heroArt img').forEach(im=>im.src='assets/human-idle.png');return;
 }
 const im=form(id,false);
 const apply=()=>{if(id!==selected||!ready(im))return;
   const r=DATA[id].human[0],cut=document.createElement('canvas');cut.width=r[2];cut.height=r[3];
   cut.getContext('2d').drawImage(im,...r,0,0,r[2],r[3]);
   const url=cut.toDataURL('image/png');
   document.querySelectorAll('#talk57-0 img,#pick0 .heroArt img').forEach(el=>{if(el.src!==url)el.src=url});
 };
 if(ready(im))apply();else im.addEventListener('load',apply,{once:true});
}
api.refresh=refresh;
api.open=()=>{if(sheet.open)return;preview=selected;move='idle';clearKeys();update();sheet.showModal();started=performance.now();raf=requestAnimationFrame(animate)};
sheet.querySelectorAll('[data-skin]').forEach(b=>b.onclick=()=>{preview=b.dataset.skin;update()});
sheet.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{move=b.dataset.move;started=performance.now();update()});
$s('skinExit444').onclick=()=>sheet.close();
$s('skinApply444').onclick=()=>{set(preview);update();refresh()};
sheet.addEventListener('close',()=>{cancelAnimationFrame(raf);clearKeys()});
document.addEventListener('keydown',e=>{if(sheet.open)e.stopImmediatePropagation()},true);
})();
