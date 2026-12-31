/* Type fit: source card art and names remain unchanged. Abbreviate only after measuring the full name at readable minimum. */
(()=>{'use strict';const app=document.getElementById('app'),canvas=document.createElement('canvas'),g=canvas.getContext('2d');if(!app||!g)return;
function initials(full){const words=full.match(/[\p{L}\p{N}]+/gu)||[];return words.length>1?words.map(x=>Array.from(x)[0].toLocaleUpperCase('vi')+'.').join(''):(Array.from(words[0]||full).slice(0,3).join('')+'.')}
function fit(e){const full=e.dataset.full,card=e.closest('.the,.o');if(!full||!card||!e.clientWidth)return;const c=getComputedStyle(e),w=e.clientWidth-(parseFloat(c.paddingLeft)||0)-(parseFloat(c.paddingRight)||0)-1,parent=card.clientWidth;if(w<3||parent<3)return;
const isTube=e.classList.contains('tag'),hi=isTube?Math.min(14,Math.max(9.5,parent*.115)):Math.min(18,Math.max(9.5,parent*.104)),lo=Math.min(10,Math.max(8.5,parent*.077));let size=hi,text=full;
const fits=(v,n)=>{g.font=(c.fontWeight||'800')+' '+n+'px '+c.fontFamily;return g.measureText(v).width<=w};
while(size>lo&&!fits(text,size))size=Math.max(lo,size-.5);
if(!fits(text,size)){text=initials(full);while(size>8&&!fits(text,size))size=Math.max(8,size-.5)}
if(e.textContent!==text)e.textContent=text;const v=size.toFixed(1)+'px';if(e.style.getPropertyValue('--cardFit444')!==v)e.style.setProperty('--cardFit444',v);e.dataset.short=text===full?'0':'1';}
let raf=0;function schedule(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;for(const e of app.querySelectorAll('.the .ten[data-full],.o .tag[data-full]'))fit(e)})}
new MutationObserver(schedule).observe(app,{childList:true,subtree:true});addEventListener('resize',schedule,{passive:true});document.fonts?.ready.then(schedule);schedule();})();
