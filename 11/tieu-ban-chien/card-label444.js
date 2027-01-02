// Luôn đo tên gốc. Nhãn rút gọn vẫn giữ tên đầy đủ cho hồ sơ và trình đọc màn hình.
(()=>{
 'use strict';
 const app=document.getElementById('app'),g=document.createElement('canvas').getContext('2d');
 if(!app||!g)return;
 const selector='.the .ten[data-full],.o .tag[data-full],.con .tag [data-full]';
 function measure(e){
  const full=e.dataset.full,card=e.closest('.the,.o,.con');
  if(!full||!card||!e.clientWidth)return;
  const c=getComputedStyle(e),w=e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)-2,parent=card.clientWidth;
  if(w<3||parent<3)return;
  const badge=!card.classList.contains('the');
  const hi=badge?Math.min(14,Math.max(10,parent*.125)):Math.min(18,Math.max(10,parent*.104));
  const lo=Math.min(10,Math.max(8.5,parent*.077));
  let tight=false;
  const fits=(text,size)=>{
   g.font=c.fontWeight+' '+size+'px '+c.fontFamily;
   const box=g.measureText(text);
   return Math.max(box.width,box.actualBoundingBoxLeft+box.actualBoundingBoxRight)<=w+(tight?(text.length-1)*size*.035:0);
  };
  let text=full,size=hi,wrap=false;
  while(size>lo&&!fits(text,size))size=Math.max(lo,size-.5);
  if(!fits(text,size))tight=true;
  if(!badge&&!fits(text,size)){
   tight=false;
   const words=full.split(' ');
   const twoLines=s=>words.some((_,i)=>i&&fits(words.slice(0,i).join(' '),s)&&fits(words.slice(i).join(' '),s));
   size=Math.max(lo, Math.min(hi,parent*.14));
   while(size>lo&&!twoLines(size))size=Math.max(lo,size-.5);
   wrap=twoLines(size);
  }
  if(!wrap&&!fits(text,size)){
   tight=false;
   const letters=(full.match(/[\p{L}\p{N}]+/gu)||[full]).map(word=>Array.from(word)[0].toLocaleUpperCase('vi'));
   text=letters.join('.')+'.';
   size=hi;
   if(!fits(text,lo))text=letters.join('');
   while(size>8&&!fits(text,size))size=Math.max(8,size-.5);
  }
  return {e,text,full,tight,wrap,px:(Math.floor(size*10)/10)+'px'};
 }
 let raf=0;
 function schedule(){
  if(raf)return;
  raf=requestAnimationFrame(()=>{
   raf=0;
   // Read widths first, then apply all labels without a reflow for each card.
   for(const result of Array.from(app.querySelectorAll(selector),measure)){
    if(!result)continue;
    const {e,text,full,tight,wrap,px}=result;
    e.toggleAttribute('data-tight',tight);
    e.toggleAttribute('data-wrap',wrap);
    if(e.textContent!==text)e.textContent=text;
    if(e.style.getPropertyValue('--cardFit444')!==px)e.style.setProperty('--cardFit444',px);
    e.dataset.short=text===full?'0':'1';
   }
  });
 }
 new MutationObserver(schedule).observe(app,{childList:true,subtree:true});
 addEventListener('resize',schedule,{passive:true});
 app.addEventListener('toggle',schedule,true);
 document.fonts?.ready.then(schedule);
 document.fonts?.addEventListener('loadingdone',schedule);
 schedule();
})();
