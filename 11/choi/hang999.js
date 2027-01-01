// 10.23 • The printed price is the price. Rank gives a one-time grant.
// Keep the receipt in the same write as the balance, including multi-rank wins.
(()=>{
'use strict';
const G=globalThis,D=document;
if(G.QHang999)return;
const GRANTS=[[0,0],[150,2],[320,3],[720,5],[1700,7],[4000,10],[10000,14]];
const rank=()=>Math.max(0,Math.min(6,ldRank()));
const paid=()=>Number.isInteger(LD.rankPaid23)?LD.rankPaid23:0;
const legacy=()=>{try{return Math.max(0,Math.min(rank(),parseInt(Q98Save.local.getItem('q444-hang-v1'),10)||rank()))}catch{return rank()}};
if(!Number.isInteger(LD.rankPaid23))LD.rankPaid23=legacy();
const reward=(a,b)=>GRANTS.slice(a+1,b+1).reduce(([x,y],[v,t])=>[x+v,y+t],[0,0]);
let queue=null,timer=0;
const save=ldSave;
ldSave=function(){
 const from=paid(),to=rank();
 if(to<=from||ldContract?.gate22)return save.apply(this,arguments);
 const [cash,samples]=reward(from,to);
 LD.coins+=cash;LD.crystals+=samples;LD.rankPaid23=to;
 const result=save.apply(this,arguments);
 if(result===false){LD.coins-=cash;LD.crystals-=samples;LD.rankPaid23=from;return false}
 queue={from:queue?.from??from,to};
 schedule();return result
};
const dlg=D.createElement('dialog');dlg.id='hang999';dlg.setAttribute('aria-labelledby','hang999Title');D.body.append(dlg);
function schedule(){
 clearTimeout(timer);
 timer=setTimeout(()=>{
  if(!queue)return;
  if(D.hidden||['play','pause','entry69','dying'].includes(mode)||G.Q14Story?.active||dlg.open)return schedule();
  const {from,to}=queue;queue=null;show(from,to)
 },440)
}
function fanfare(){
 if(typeof sound!=='function'||typeof mute!=='undefined'&&mute)return;
 for(const [ms,f,len,kind] of [[0,120,.12,'triangle'],[140,355,.16,'sine'],[245,473,.12,'sine'],[360,77,.22,'triangle'],[376,710,.49,'sine']])
  setTimeout(()=>{if(dlg.open)sound(f,len,kind,.047)},ms)
}
function perks(r){
 const cap=G.Q4H?.cap?.(r)??r;
 return [['Hợp đồng','Kèo tới hạng '+LD_RANKS[cap]],['Đấu trường','Gặp đội hạng '+LD_RANKS[r]]]
}
function seal(letter){
 const ticks=Array.from({length:36},(_,i)=>'<path d="M100 17V'+(i%3===0?27:21)+'" transform="rotate('+i*10+' 100 100)"/>').join('');
 return '<svg class="die23" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="91" stroke-width="6"/><circle cx="100" cy="100" r="86"/><g stroke-width="2.4">'+ticks+'</g><path d="M100 32L158 59 151 132 100 167 47 132 41 59Z" stroke-width="4"/><path d="M100 37L153 62 147 129 100 160 52 128 46 62Z"/></g><text x="100" y="134" text-anchor="middle" fill="currentColor" font-family="ButDe444,BangDo444,sans-serif" font-size="112">'+letter+'</text></svg>'
}
function show(from,to){
 if(!GRANTS[from]||!GRANTS[to]||from>=to||dlg.open)return;
 const [cash,samples]=reward(from,to),r=LD_RANKS[to],info=perks(to);
 const members=['dung','duy','linh'].map((k,n)=>'<img alt="" src="'+(G.Q444Skins?.standing([1,0,2][n])||'v10-private/team15/'+k+'.png')+'">').join('');
 dlg.innerHTML='<div class="award23"><div class="harbor23" aria-hidden="true"><span>HIỆP HỘI THÁM HIỂM</span><div>'+members+'</div><b>QUẬN 444</b></div>'+
  '<section><header><span>GIẤY BÁO TIN VUI</span><i>444 / 0'+to+'</i></header>'+
  '<h2 id="hang999Title" style="--heading106:#902f1d!important;color:#902f1d!important;-webkit-text-fill-color:#902f1d!important">Thăng hạng!</h2><div class="promotion23">'+seal(r)+'<div><b>'+LD_RANKS[from]+' → '+r+'</b><strong>'+info[0][1]+'</strong><span>'+(to===2?'Mở săn ĐĨA 444':info[1][1])+'</span></div></div>'+
  '<div class="receipt23"><small>Đã vào túi đội</small><b>+'+G.QTien999.balance(cash)+'</b><b>+'+samples+' tiêu bản</b></div>'+
  '<button class="h9ok" type="button">Đi tiếp <span aria-hidden="true">→</span></button></section></div>';
 dlg.className=G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still')?'still23':'';
 const btn=dlg.querySelector('.h9ok');
 btn.onclick=()=>dlg.close();
 dlg.showModal();btn.focus({preventScroll:true});fanfare()
}
dlg.addEventListener('keydown',e=>e.stopPropagation());
G.QHang999=Object.freeze({mul:()=>1,perks,show,reward,get rank(){return rank()}});
})();
