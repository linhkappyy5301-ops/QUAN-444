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
 // Fast HUD predicate reads only packed counts; avoid cloning photo data each frame.
 function available(){return !!(ordinary()&&!used.has(ldContract)&&(G.QVuon444?.doses?.(LD.ben444?.garden)>0||LD.ben444?.garden?.packed?.[0]>0||leafReady&&LD.ben444?.garden?.packed?.[1]>0))}
 function leave(){pending=null;if(mode==='pause')play()}
 function use(id){
  if(!ordinary('pause')||pending!==ldContract||used.has(ldContract)||!Object.hasOwn(names,id)||id==='la-gi'&&!leafReady)return false;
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
  const s=G.QBen444.snapshot(),c=party[active],a=count(s,'nam-mang'),b=leafReady?count(s,'la-gi'):0,v=count(s,'tuy-den');if(!a&&!b&&!v)return false;
  pending=ldContract;const buttons=[];
  if(ldGear==='medkit'&&!ldKitUsed&&c.hp<c.maxhp)buttons.push(['CỨU THƯƠNG · +35 HP',()=>{leave();u4UseKit(true)}]);
  if(a&&c.hp<c.maxhp)buttons.push(['NẤM MANG ×'+a+' · HỒI 12% HP TỐI ĐA',()=>use('nam-mang')]);
  if(v&&c.hp<c.maxhp)buttons.push(['TỦY ĐÈN ×'+v+' · HỒI 12% HP TỐI ĐA',()=>use('tuy-den')]);
  if(b)buttons.push(['LÁ GỈ ×'+b+' · GIẢM MỨC CHẬM 20%',()=>use('la-gi')]);
  buttons.push(['CHƠI TIẾP',leave]);
  ldStopVoice();ldModal('TÚI ĐỒ','VẬT PHẨM ĐI SĂN','<p>Tự chọn · tối đa 1 món mỗi kèo.</p>'+((a||v)&&c.hp>=c.maxhp?'<p>Máu đầy, giữ lại đồ hồi sức.</p>':'')+(b?'<p>Lá gỉ chỉ giúp khi địa hình thực sự làm chậm, không tăng tốc trên đất thường.</p>':''),buttons,'pause');return true;
 }
 G.QFood444=Object.freeze({available,openBag});
})();
