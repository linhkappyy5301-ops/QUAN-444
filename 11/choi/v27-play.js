// The existing rehearsal room is also a safe path to both new fighters.
// Directly re-use training in a disposable frame. Never grant a recruit here.
(()=>{
'use strict';
const D=document,G=globalThis,lab=D.getElementById('q14rush');
if(!lab||G.frameElement||!G.Q27Art)return;
const top=D.createElement('div');top.id='guests27';
const back=button=>{if(mode==='menu'&&!lab.open){lab.showModal();button.focus({preventScroll:true})}};
const bar=D.createElement('div');bar.id='bar27';
const heading=lab.querySelector('h2'),exit=lab.querySelector('[data-close]');
bar.append(heading,exit);lab.prepend(bar);bar.after(top);
lab.querySelector('p').textContent='Thử riêng, không tốn buổi. Bốn cảnh truyện có tiết lộ tình tiết.';
const cards=[];
for(let i=6;i<=7;i++){
 let b=D.createElement('button');b.type='button';b.id='try27'+i;
 b.innerHTML='<canvas width="250" height="248" aria-hidden="true"></canvas><span><b>'+chars[i].name+'</b><small>'+(i===6?'Cắn bóng':'Flow State')+'</small><em>Đấu thử ›</em></span>';
 b.onclick=e=>{
  e.stopPropagation();lab.close();
  G.Q18Practice.open('original',()=>back(b),i);
 };
 top.append(b);cards.push([i,b.querySelector('canvas').getContext('2d')]);
}
const skins=D.createElement('button');skins.type='button';skins.id='try27Night';
skins.textContent='Chợ Tắt Đèn';
skins.onclick=e=>{e.stopPropagation();lab.close();G.Q27Skins.open(()=>back(skins))};
const first=lab.querySelector('nav');first.append(skins);
const css=D.createElement('style');css.textContent=`
#q14rush{width:min(94vw,700px);padding:clamp(10px,2vh,26px);font:normal clamp(16px,2.9vh,24px)/1.1 BangDo444,sans-serif}
#bar27{display:flex;align-items:center;justify-content:space-between;margin-bottom:.51em}
#bar27 h2,#q14rush p{margin:0}
#bar27 [data-close]{font:inherit;padding:.4em 1.05em}
#q14rush p{margin-top:.68em;font-size:.84em;color:#d3be9f}
#guests27{display:grid;grid-template-columns:1fr 1fr;gap:.5em;margin-bottom:.49em}
#q14rush #guests27 button{position:relative;display:flex;align-items:center;justify-content:flex-end;text-align:left;min-height:clamp(100px,22vh,173px);overflow:hidden;background:linear-gradient(99deg,#441e1e5b,#180d09ea 61%),url(v10-private/market.webp?v=1402) center/cover;border-bottom:2px solid #ca8362;padding:.34em .16em;isolation:isolate}
#q14rush #guests27 #try277{background:linear-gradient(99deg,#25492f44,#0a120ef5 66%),url(mx/stage/quay.webp) center/cover;border-color:#7fba9c}
#q14rush #guests27 button:hover{filter:brightness(1.19)}
#guests27 canvas{position:absolute;left:-3%;top:0;width:57%;height:100%;object-fit:contain;z-index:-1;pointer-events:none}
#guests27 span{width:46%;display:grid;gap:.21em}
#guests27 b{color:#fff1d5;font:normal 1.5em/1.03 ButDe444,BangDo444,sans-serif}
#guests27 small{font:inherit;color:#ffabc7}
#guests27 #try277 small{color:#a7efcf}
#guests27 em{font:inherit;font-size:.91em;margin-top:.67em;color:#ffd58d}
#q14rush nav button,#q14rush nav #test16,#q14rush nav #try27Night{font:inherit;grid-column:auto;padding:.69em .16em}
#q14rush nav #try27Night{background:var(--q12-paint);color:#fbe7be}
@media(max-width:520px){
 #q14rush{font-size:clamp(15px,4.3vw,19px)}
 #q14rush #guests27 button{min-height:clamp(130px,24vh,189px);align-items:end;text-align:center}
 #guests27 canvas{width:100%;height:64%;top:1%;left:0}
 #guests27 span{width:100%;gap:.06em}
 #guests27 b{font-size:1.36em}#guests27 em{margin-top:.12em}#guests27 small{display:none}
 #q14rush nav button,#q14rush nav #test16,#q14rush nav #try27Night{padding:.72em .26em}
}
@media (max-width:360px){#q14rush nav button,#q14rush nav #test16,#q14rush nav #try27Night{padding:.5em .08em;min-width:0;white-space:normal}#q14rush p{font-size:13px}#q14rush #guests27 button{min-height:106px}#q14rush nav{gap:.3em;grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (orientation:landscape) and (max-height:520px){
 #q14rush{width:min(96vw,920px);padding:.45em .8em;font-size:clamp(15px,4.7vh,20px)}
 #q14rush nav{grid-template-columns:repeat(4,minmax(0,1fr));gap:.25em}#q14rush nav button{white-space:normal;min-width:0}
 #q14rush #guests27 button{min-height:clamp(75px,26.2vh,132px)}
 #q14rush nav button,#q14rush nav #test16,#q14rush nav #try27Night{padding:.36em .15em}
 #guests27 span{width:51%}#guests27 em{margin-top:.1em}#bar27 h2{font-size:1.45em}
}
`;D.head.append(css);
let id=0,stamp=-1;
function loop(ms){
 id=0;if(!lab.open)return;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches||G.Q4J?.state?.reduce;
 const clock=still?1:Math.floor(ms*.024)/24;
 if(stamp!==clock){
  stamp=clock;
  for(const [i,c] of cards){
   c.clearRect(0,0,250,248);
   if(i===6)G.Q27Art.puppet(c,i,78,232,2.85,1,false,false,1,{t:clock,power:1,bite:.6+.34*Math.sin(3*clock)});
   else G.Q27Art.puppet(c,i,124,237,2.85,1,false,false,1,{t:clock,wings:0,beat:clock*1.6});
  }
 }
 if(!still)id=requestAnimationFrame(loop);
}
function sync(){
 cancelAnimationFrame(id);stamp=-1;
 if(lab.open)id=requestAnimationFrame(loop)
}
new MutationObserver(sync).observe(lab,{attributes:true,attributeFilter:['open']});G.Q27Art.ready.then(sync);
})();
