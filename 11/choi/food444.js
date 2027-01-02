// Optional native food use from existing bag; no automatic food consumption.
(()=>{'use strict';const G=globalThis,used=new WeakMap(),names={'nam-mang':'Nấm mang','la-gi':'Lá gỉ','tuy-den':'Tủy đèn'};
 let pending=null;const terrain=G.Q81Weather,basePace=terrain?.pace;
 function ordinary(m='play'){
  return mode===m&&ldAccepted&&!ldRewarded&&ldContract&&player&&Q4.spec&&
   !ldContract.practice&&!Q4.spec.practice&&!ldContract.special&&!ldContract.longMach444&&!ldContract.arena999&&!ldContract.gate22&&
   !G.QArena999?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q18Practice?.active&&!G.Q444StreetHub?.active&&!G.Q14Story?.active&&!G.Q14Train?.active&&!document.body.classList.contains('lw-cinematic');
 }
 // Apply only to actual slow from native weather/ground pace. A .56 terrain
 // factor has penalty .44; with food it becomes .648 (= .44*80% penalty).
 let leafReady=false;
 if(typeof basePace==='function')try{
  terrain.pace=function(){const factor=basePace.apply(this,arguments);return ordinary()&&used.get(ldContract)==='la-gi'&&Number.isFinite(factor)&&factor>=0&&factor<1?1-(1-factor)*.8:factor};
  leafReady=terrain.pace!==basePace;
 }catch{}
 const count=(s,id)=>s?.inventory?.find(x=>x.type==='consumable'&&x.id===id)?.quantity||0;
 // Packed stock stays in the garden / mine. A preference only hides a stack
 // from the hunt bag. Existing profiles keep carrying every prepared stack.
 const carried=id=>!LD.stowed1506?.includes(id)&&(id!=='la-gi'||leafReady);
 const art={'nam-mang':'farm-crop-0-2444','la-gi':'farm-crop-1-2444','tuy-den':'mining1460/crystal-amethyst'};
 function inventory(old){
  const stock=G.QBen444.snapshot();
  const row=id=>{
   const n=count(stock,id),raw=stock.inventory.find(x=>x.type==='produce'&&x.id===id)?.quantity||0;
   const effect=id==='la-gi'?'Giảm 20% mức chậm do địa hình':'Hồi 12% máu tối đa';
   const source=id==='tuy-den'?'Pha ở Xưởng Bơm 08':(raw?raw+' chưa gói · ':'')+'Gói ở Vườn ươm';
   const ready=n>0&&(id!=='la-gi'||leafReady);
   return '<article data-stack="'+id+'"><div class="mau1506"><img alt="" src="assets/'+art[id]+'.webp">'+
    (ready?'<div class="nhan1506"></div>':'')+'</div>'+
    '<div><div class="ten1506">'+names[id]+' <span>×'+n+'</span></div>'+effect+
    (ready?'':'<div class="nguon1506">'+(n?'Chưa dùng được':source)+'</div>')+'</div>'+
    (ready?'<button type="button"></button>':'')+'</article>';
  };
  const intro='<div class="tui1506"><div class="cap1506"><div id="thuoc1506"><img alt="" src="assets/tui-cuu-thuong1507.svg"></div><div>'+
   '<div class="ten1506">Túi cứu thương ×1</div>Miễn phí mỗi kèo. Tự hồi 35 máu khi còn dưới 40%.</div></div>'+
   '<div class="cach1506">Mở Túi'+(U4.touch?'':' (H)')+' để dùng sớm. Mỗi kèo săn thường được dùng thêm 1 món.</div>'+
   (old.length?'<div class="cu1506">Đồ cũ · '+old.join(' · ')+'</div>':'')+'</div>';
  ldModal('KHO ĐỒ','TRỤ SỞ','<section id="kho1506">'+intro+'<div class="ke1506">'+Object.keys(names).map(row).join('')+
   '</div></section>',[['VỀ TRỤ SỞ',ldHQ]],'inventory');
  for(const b of document.querySelectorAll('#kho1506 button')){
   const item=b.parentElement,id=item.dataset.stack;
   function paint(){
    const on=carried(id);
    item.dataset.packed=String(on);
    item.querySelector('.nhan1506').textContent=on?'Đã mang':'Đã cất';
    b.setAttribute('aria-label',on?'Cất '+names[id]+' vào kho':'Mang '+names[id]+' đi săn');
    b.textContent=on?'Cất':'Mang';
   }
   paint();
   b.onclick=()=>{
    if(mode!=='inventory'||!b.isConnected||!count(G.QBen444.snapshot(),id))return;
    const old=LD.stowed1506;
    LD.stowed1506=carried(id)?[...(old||[]),id]:old.filter(k=>k!==id);
    if(!ldSave()){
     if(old===undefined)delete LD.stowed1506;else LD.stowed1506=old;
     toast(ldSaveNotice11());return;
    }
    paint();
   };
  }
 }
 // Fast HUD predicate reads only packed counts; avoid cloning photo data each frame.
 function available(){
  if(!ordinary()||used.has(ldContract))return false;
  const g=LD.ben444?.garden;
  return G.QVuon444?.doses?.(g)>0&&carried('tuy-den')||g?.packed?.[0]>0&&carried('nam-mang')||g?.packed?.[1]>0&&carried('la-gi');
 }
 function leave(){pending=null;if(mode==='pause')play()}
 function use(id){
  if(!ordinary('pause')||pending!==ldContract||used.has(ldContract)||!Object.hasOwn(names,id)||!carried(id))return false;
  const s=G.QBen444?.snapshot(),c=party[active];if(!(c?.hp>0)||!count(s,id)||id!=='la-gi'&&c.hp>=c.maxhp)return false;
  const seq=s.match.sequence+1,contract=ldContract,before=c.hp;
  // The only persistent spend. QBen444.commit -> QReview444.commitPatch saves
  // the garden and inventory; a stale save or failed write changes no HP.
  if(!G.QBen444.match(s.nextTransaction,'use',id,seq)){
   leave();toast('CHƯA LƯU ĐƯỢC · CHƯA DÙNG VẬT PHẨM');return false;
  }
  used.set(contract,id);
  if(id!=='la-gi'){c.hp=Math.min(c.maxhp,c.hp+Math.max(1,Math.round(c.maxhp*.12)));G.Q1393HP?.record(c,before,'food')}
  leave();
  try{if(id!=='la-gi')burst(player.x,player.y,'#88e5bb',12);toast(id!=='la-gi'?names[id].toUpperCase()+' · +'+Math.round(c.hp-before)+' HP':'LÁ GỈ · GIẢM MỨC CHẬM ĐỊA HÌNH')}catch{}
  return true;
 }
 function openBag(){
  if(!available()||typeof G.QBen444?.snapshot!=='function')return false;
  const s=G.QBen444.snapshot(),c=party[active],inBag=id=>carried(id)?count(s,id):0;
  const a=inBag('nam-mang'),b=inBag('la-gi'),v=inBag('tuy-den');if(!a&&!b&&!v)return false;
  // keys59 routes Escape to db0 in pause mode. Never spend HP items on back.
  pending=ldContract;const buttons=[['CHƠI TIẾP',leave]];
  if(ldGear==='medkit'&&!ldKitUsed&&c.hp<c.maxhp)buttons.push(['<img id="kit1506" alt="" src="assets/tui-cuu-thuong1507.svg"><span>CỨU THƯƠNG</span><span>+35 HP</span>',()=>{leave();u4UseKit(true)}]);
  for(const id of ['nam-mang','la-gi','tuy-den']){
   const n=inBag(id);
   if(!n||id!=='la-gi'&&c.hp>=c.maxhp)continue;
   const effect=id==='la-gi'?'Giảm 20% mức chậm do địa hình':'Hồi 12% HP tối đa';
   buttons.push(['<img alt="" src="assets/'+art[id]+'.webp"><span>'+names[id].toUpperCase()+' ×'+n+'</span><span>'+effect+'</span>',()=>use(id)]);
  }
  ldStopVoice();ldModal('TÚI ĐỒ','VẬT PHẨM ĐI SĂN','<div id="keo1506">1 món mỗi kèo, ngoài túi cứu thương.'+
   ((a||v)&&c.hp>=c.maxhp?' Máu đầy, giữ lại đồ hồi sức.':'')+'</div>',buttons,'pause');
  document.getElementById('dialog').append(document.getElementById('db0'));
  return true;
 }
 G.QFood444=Object.freeze({available,openBag,inventory});
})();
