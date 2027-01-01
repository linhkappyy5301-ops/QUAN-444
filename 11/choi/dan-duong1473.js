// 14.7.3 · Dẫn đường. A new player meets Quận 444 one place at a time.
// The island starts almost empty; after a hunt one friend points at one new
// place, says why it helps right now, and offers to go there. In the very
// first hunt the buttons arrive one by one as they become useful.
// Nothing here pays, spends or gates a save: "Lối về" can open every place.
(()=>{
 'use strict';
 const G=globalThis,D=document,by=id=>D.getElementById(id),isle=by('life72'),store=G.Q98Save?.local;
 if(!isle||!store||!G.Q72Life||!G.Q75||G.QDanDuong)return;
 const KEY='qt444-dan-duong-v1';
 let S=null;try{const x=JSON.parse(store.getItem(KEY)||'null');if(x?.v===1)S={v:1,all:!!x.all,open:Array.isArray(x.open)?x.open.filter(a=>typeof a==='string'):[]}}catch{}
 const save=()=>{try{store.setItem(KEY,JSON.stringify(S))}catch{}};
 // Anyone who has played before keeps the whole map.
 if(!S){const life=G.Q72Life.read();S={v:1,all:LD.completed>0||life.week>1||life.slot>0||LD.training80==='done',open:[]};save()}
 const wins=()=>LD.completed||0,exploring=()=>G.QDan144?.way==='kham';
 const FACE={sau:['Chú Sáu','v10-private/sau-pixel.png'],linh:['Phương Linh','portraits1421/linh.webp'],dung:['Khứa Dũng','portraits1421/dung.webp']};
 // [nút trên đảo, tên, ai chỉ, câu nói, khi nào, cách mở]
 const PLACES=[
  ['forge','Xưởng Sắt','sau','Có tiêu bản rồi hả? Đem qua đây chú rèn cho, kèo sau đỡ đau hơn liền.',()=>wins()>=1,'Thắng 1 kèo săn'],
  ['street99','Vào phố','dung','Dạo phố không tốn lượt săn. Bán đồ nghề giúp dân, có xu rèn đội và quà cho kèo sau.',()=>wins()>=1,'Thắng 1 kèo săn'],
  ['team997','Xếp đội','linh','Mình đi chung nha. Vô Xếp đội chọn ai dẫn đầu, ai đứng sau hỗ trợ.',()=>G.Q75.unlocked(2),'Mở Phương Linh'],
  ['fishmap444','Bến Hàm Cá','dung','Câu cá bán lấy xu, hoặc tặng cư dân ở bến. Họ chỉ cho em chuyện cái bóng dưới sông.',()=>wins()>=2,'Thắng 2 kèo săn'],
  ['hq','Trụ sở','linh','Đồ đạc để hết ở Trụ sở rồi. Áo mới, chiêu mới cũng thay ở đó.',()=>wins()>=2,'Thắng 2 kèo săn'],
  ['labmap444','Vườn 444','linh','Mẫu dị thể đã quét thì để dành ươm. Trồng nấm, gói đem đi săn hồi máu.',()=>wins()>=3,'Thắng 3 kèo săn'],
  ['tbc144','Đấu bài','dung','Mẫu săn, giấy ảnh và hóa chất đem rửa thẻ. Đấu bài dùng chung ví xu với săn quái.',()=>wins()>=3,'Thắng 3 kèo săn'],
  ['more143','Khám phá','sau','Còn lại thì tự mò đi con. Sổ tay, radio, công tuần, chú để hết trong này.',()=>wins()>=4,'Thắng 4 kèo săn']
 ];
 const place=id=>PLACES.find(p=>p[0]===id),known=id=>S.all||!place(id)||S.open.includes(id);
 function open(id){if(!known(id)){S.open.push(id);if(PLACES.every(p=>S.open.includes(p[0])))S.all=true;save();veil()}}
 function all(){if(!S.all){S.all=true;save()}drop();veil()}
 const home=()=>isle.open?isle.querySelector('.home86'):null;
 function veil(){
  const root=home();if(!root)return;
  root.classList.toggle('suong1473',!S.all);
  for(const b of root.querySelectorAll('.map87 [data-life],.dock92 [data-life],.quick997 [data-life]')){
   const shut=!known(b.dataset.life);
   if(b.classList.contains('mu1473')===shut)continue;
   b.classList.toggle('mu1473',shut);
   if(shut){b.dataset.name1473=b.getAttribute('aria-label')||'';b.setAttribute('aria-label','Chưa khám phá · '+place(b.dataset.life)[5])}
   else if(b.dataset.name1473)b.setAttribute('aria-label',b.dataset.name1473);else b.removeAttribute('aria-label');
  }
 }
 // ---- Lời chỉ chỗ mới ----
 let box=null,visit=null,shown=false,say=0;
 function drop(){box?.remove();box=null}
 function talk(who,name,line,buttons,target,kicker){
  drop();
  const [person,face]=FACE[who]||[],r=target?.getBoundingClientRect(),h=isle.getBoundingClientRect();
  box=D.createElement('div');box.className='chi1473';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',person+': '+line);
  const low=r&&r.top+r.height/2>h.top+h.height*.52;
  box.classList.add(low?'tren1473':'duoi1473');
  if(r)box.style.cssText='--x:'+(r.left-h.left+r.width/2)+'px;--y:'+(r.top-h.top+r.height/2)+'px;--w:'+Math.max(64,r.width+18)+'px;--h:'+Math.max(64,r.height+18)+'px';
  box.innerHTML=(r?'<i class="lo1473" aria-hidden="true"></i>':'<i class="nen1473" aria-hidden="true"></i>')+
   '<section><i class="mat1473 '+who+'1473" style="background-image:url('+face+')" aria-hidden="true"></i><div class="loi1473"><small>'+person+(kicker?' · '+kicker:'')+'</small><h3>'+name+'</h3><p>'+line+'</p></div>'+
   '<footer>'+buttons.map(([id,t,main])=>'<button type="button" data-d1473="'+id+'"'+(main?' class="chinh1473"':'')+'>'+t+'</button>').join('')+'</footer></section>';
  isle.append(box);box.querySelector('.chinh1473')?.focus({preventScroll:true});
 }
 function reveal(){
  const root=home();if(!root||S.all||box||shown||root.classList.contains('landing93')||isle.inert||D.querySelector('dialog[open]:not(#life72)')||by('tour788')||G.Q14Story?.active)return;
  const p=PLACES.find(p=>!S.open.includes(p[0])&&(exploring()||p[4]()));if(!p)return;
  const b=root.querySelector('.map87 [data-life="'+p[0]+'"],.dock92 [data-life="'+p[0]+'"],.quick997 [data-life="'+p[0]+'"]');
  // Wait until the pin is where it will stay.
  if(!b||!b.getClientRects().length)return;
  const r=b.getBoundingClientRect(),key=[r.x,r.y,r.width].map(Math.round).join();
  if(reveal.at!==key){reveal.at=key;return}
  shown=true;open(p[0]);
  G.Q444SFX?.emit?.('lab.forge');
  talk(p[2],p[1],p[3],[['later','Để sau'],['go:'+p[0],'Tới liền',true]],b,'Chỗ mới');
  b.classList.add('moi1473');
 }
 isle.addEventListener('click',e=>{
  const act=e.target.closest?.('[data-d1473]')?.dataset.d1473;
  if(act){
   e.preventDefault();e.stopImmediatePropagation();drop();
   if(act==='all')all();
   if(act.startsWith('go:'))home()?.querySelector('[data-life="'+act.slice(3)+'"]')?.click();
   return;
  }
  if(box&&box.contains(e.target)){e.stopImmediatePropagation();return}
  const b=e.target.closest?.('.mu1473');if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();
  const p=place(b.dataset.life);clearTimeout(say);
  talk('sau','Chưa tới lúc',p[5]+' là chú chỉ chỗ này cho. Nóng ruột thì mở hết cũng được.',[['all','Mở cả bản đồ'],['later','Để từ từ',true]],b);
 },true);
 // Escape closes the pointer first, never the island underneath.
 isle.addEventListener('cancel',e=>{if(box){e.preventDefault();e.stopImmediatePropagation();drop()}},true);
 G.addEventListener('keydown',e=>{if(!box)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();drop()}else if(!['Tab','Enter',' '].includes(e.key))e.stopImmediatePropagation()},true);
 new MutationObserver(()=>{
  const root=home();
  if(box&&!box.isConnected)box=null;
  if(root!==visit){visit=root;shown=false;reveal.at='';if(!root)drop()}
  if(root&&!S.all)veil();
 }).observe(isle,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});

 // ---- Kèo đầu tiên: nút hiện dần khi cần ----
 const rules=[['u4jump',()=>kills>=3],['q4skill0',()=>kills>=2],['u4bag',()=>party[active]?.hp<party[active]?.maxhp*.6],['u4over',()=>charge>=100],['q4dossierBtn',()=>false]];
 let first=null;
 function controls(){
  const on=!S.all&&mode==='play'&&!!U4.touch&&ldAccepted&&!wins()&&!ldContract?.practice&&!ldContract?.arena999&&!ldContract?.do99&&!ldContract?.gate22&&!G.Q80Training?.active;
  if(!on){if(first){first=null;for(const [id] of rules)by(id)?.classList.remove('cho1473')}return}
  if(first!==ldContract){first=ldContract;for(const [id] of rules)by(id)?.classList.add('cho1473')}
  for(const [id,when] of rules){const b=by(id);if(b?.classList.contains('cho1473')&&when()){b.classList.remove('cho1473');b.classList.add('ra1473');setTimeout(()=>b.classList.remove('ra1473'),900)}}
 }
 const timer=setInterval(()=>{if(S.all){controls();clearInterval(timer);return}try{controls();reveal()}catch(e){console.warn('QDanDuong',e)}},220);
 G.QDanDuong=Object.freeze({open,all,known,get done(){return S.all},get talking(){return !!box},places:PLACES.map(p=>p[0])});
 veil();
})();
