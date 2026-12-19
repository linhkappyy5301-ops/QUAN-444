// Keep repeat, island, team, and the risk penalty intact. The extra
// destination goes in the recap and never launches another contract.
(()=>{
 'use strict';
 const G=globalThis;
 const complete=ldComplete;
 ldComplete=function(){
  const eligible=ldAccepted&&!ldRewarded&&ldContract&&!G.Q59Tap?.active&&
   !G.Q80Training?.active&&!G.Q76Beat?.training&&!Q4.spec?.practice;
  const before=LD.completed;
  const result=complete.apply(this,arguments);
  if(eligible&&mode==='end'&&ldRewarded&&LD.completed===before)offer();
  return result;
 };
 function offer(){
  const report=document.querySelector('#dialog .report80');
  if(!report||report.querySelector('#alt992')||!G.QPlan991)return;
  const s=G.Q72Life.read();
  if(s.run||s.slot>=14||s.dig85)return;
  const task=G.QPlan991.list(true).find(o=>['studio992','stage992','tree992','forge992','rice992','mine992'].includes(o.action));
  if(!task)return;
  const purpose={mine992:'lấy tinh thể',rice992:'kiếm xu',studio992:'tăng tiếng tăm',stage992:'+10% sát thương',forge992:'tăng HP và ATK',tree992:'chọn nhánh'};
  const b=document.createElement('button');
  b.type='button';b.id='alt992';
  b.style.cssText='display:block!important;width:100%!important;margin:5px 0 0!important;min-height:36px!important;padding:6px 12px!important;white-space:normal!important;font:700 15px/1.15 var(--face)!important;text-transform:none!important;letter-spacing:0!important;color:#b0ffe2!important;border:1px solid #69bd9c!important;background:#113831!important;cursor:pointer';
  b.textContent=task.cta+' · '+purpose[task.action];
  b.title=task.advice;
  b.onclick=()=>{
   if(!b.isConnected||mode!=='end')return;
   menu();
   G.Q72Life.open(true);
   G.QPlan991.follow(task);
  };
  report.append(b);
 }
})();
