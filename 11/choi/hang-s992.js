// Rank belongs to the offer. Eligibility belongs to the actual captain.
// The board is informational. The last check is in tuyen75, before the film,
// calendar reservation, injuries, rewards or the first combat frame.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 const min=3;
 const required=c=>!!c&&(c.rank==='S'||c.ri===6);
 function progress(i){
  const p=G.Q78Phong;
  const joined=Number.isInteger(i)&&i>=0&&i<chars.length&&G.Q75?.unlocked(i);
  const stats=joined?Math.min(5,LD.upgrades[i]||0):0;
  const lv=joined&&p?p.level(i):0;
  let count=0;
  for(let t=0;t<5&&t<lv;t++){
   const side=p.choice(i,t);
   if(side===0||side===1)count++;
  }
  return {stats,lv,count,ok:!!joined&&count>=min,max:!!joined&&stats===5&&count===5};
 }
 const ready=i=>progress(i).ok;
 const eligible=()=>chars.map((_,i)=>i).filter(ready);
 const name=i=>['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][i]||'Đội trưởng';
 function summary(i){
  const p=progress(i);
  if(!p.ok)return name(i)+' · Cần '+(min-p.count)+' nhánh nữa';
  if(!p.max)return name(i)+' · Nên đủ cấp 5 và 5 nhánh';
  return name(i)+' · Cấp 5 · Đủ 5 nhánh';
 }
 function pressure(i){
  const rate=G.QPressure992?.readiness?.(i);
  return rate?'Gây '+Math.round(100*rate.dealt)+'% · Nhận '+Math.round(100*rate.received)+'% sát thương':'';
 }
 // The side story follows the leader's available rank and pays that rank's
 // actual rewards. It must not strand an older save at the far bank.
 const ferryRank=i=>ldRank()===6&&!ready(i)?5:ldRank();
 function show(c,i){
  if(!required(c)||ready(i))return true;
  if(!D.body||!D.defaultView||D.querySelector('#rank992[open]'))return false;
  const sheet=D.createElement('dialog');
  sheet.id='rank992';sheet.setAttribute('aria-labelledby','rankTitle992');
  const others=eligible(),p=progress(i);
  const tier=Math.max(0,Math.min(ldRank(),4)),rank=LD_RANKS[tier];
  const reason=p.lv>p.count?'Vào Luyện chiêu chọn '+(p.lv-p.count)+' nhánh đã trả phí.':
   'Dùng tiêu bản học nhánh ở Xưởng Sắt.';
  const names=others.map(name).join(', ');
  sheet.innerHTML='<style>'+
   '#rank992{box-sizing:border-box;margin:auto;padding:clamp(14px,3vw,24px);width:min(94vw,462px);max-height:92dvh;color:#f7edd2;border:1px solid #c8a064;background:linear-gradient(115deg,#1e3030,#0b151b);box-shadow:0 12px 60px #010409cc;text-align:left;font:500 17px/1.3 var(--face,sans-serif);overflow:auto}'+
   '#rank992::backdrop{background:#030a0bc4}#rank992 h2{font:700 26px/1.15 var(--ben95,sans-serif);color:#ffcf86;margin:0}'+
   '#rank992 p{font:inherit;color:inherit;margin:10px 0}#rank992 strong{color:#a4f5df;display:block}'+
   '#rank992 footer{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}'+
   '#rank992 button{margin:0;padding:7px;min-width:0;width:100%;height:auto;min-height:42px;color:#f4e8c8;background:#102224;border:1px solid #867253;font:700 16px/1.1 var(--face,sans-serif);cursor:pointer}'+
   '#rank992 button:focus-visible{outline:2px solid #fff2b5;outline-offset:2px}'+
   '#rank992 button:first-child{background:#a7e9ce;color:#112320}#rank992 button:last-child{grid-column:1/-1}'+
   '</style><h2 id="rankTitle992">Kèo S cần 3 nhánh</h2>'+
   '<strong>'+name(i)+' · Đã chọn '+p.count+'/3 nhánh</strong><p>'+reason+'</p>'+
   '<p>Nên nâng đủ 5 cấp và 5 nhánh.</p>'+
   (others.length>3?'<details><summary>'+others.length+' người có thể dẫn đội</summary><p>'+names+'</p></details>':
    names?'<p>Có thể dẫn đội · '+names+'</p>':'')+
   '<footer><button type="button" data-rank992="room">Trụ sở</button>'+
   '<button type="button" data-rank992="easier">Xem kèo '+rank+'</button>'+
   (others.length?'<button type="button" data-rank992="party">Xếp đội</button>':'')+
   '<button type="button" data-rank992="back">Trở lại</button></footer>';
  const drop=()=>sheet.remove();
  sheet.onclose=drop;
  sheet.onclick=e=>{
   const op=e.target.closest?.('[data-rank992]')?.dataset.rank992;
   if(!op)return;
   sheet.close();drop();
   if(c!==ldContract||ldAccepted)return;
   if(op==='room'){
    ldHQ();queueMicrotask(()=>{if(mode==='hq')G.Q78Phong.select(i)});
   }else if(op==='easier'){
    // Return via the brief so the calendar retains the pending turn.
    if(mode==='prepare')ldBrief(c);
    ldBoard(true,rank);
   }else if(op==='party'&&others.length){
    ldDeploy();
   }
  };
  D.body.appendChild(sheet);sheet.showModal();
  sheet.querySelector('[data-rank992="back"]').focus({preventScroll:true});
  return false;
 }
 G.QRank992=Object.freeze({min,required,ready,eligible,progress,summary,pressure,show,ferryRank});

 // Keep side jobs (even jobs labelled S) accessible. Mark only ranked hunts.
 const board=ldBoard;
 ldBoard=function(){
  const out=board.apply(this,arguments);
  if(mode==='board'&&D.defaultView&&!progress(chosen).max){
   for(const b of D.querySelectorAll('#dialog .mission60.rankS[data-kind87="hunt"]')){
    b.title=summary(chosen);
    const tag=b.querySelector('.type87');if(tag)tag.textContent=ready(chosen)?'S · Rất khó':'S · Cần 3 nhánh';
   }
  }
  return out;
 };
 const brief=ldBrief;
 ldBrief=function(c){
  const out=brief.apply(this,arguments);
  if(mode!=='brief'||!D.defaultView||!required(c)||progress(chosen).max)return out;
  const ok=ready(chosen);
  const details=D.querySelector('#dialog .file60');
  if(details){
   const note=D.createElement('p');
   note.textContent=summary(chosen)+(ok&&pressure(chosen)?' · '+pressure(chosen):'');
   details.querySelector('summary')?.after(note);
  }
  const team=D.getElementById('db0');
  if(team&&!eligible().length){
   team.textContent='ĐIỀU KIỆN HẠNG S';team.onclick=()=>show(c,chosen);
  }else if(team)team.textContent='XẾP ĐỘI HẠNG S';
  return out;
 };
})();
