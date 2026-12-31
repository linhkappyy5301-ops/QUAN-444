/* 11.4 · Bong bóng thoại dùng chung cho ba thế giới (đảo, dị bản cũ, Low Poly).
   Lớp này chỉ giữ chữ, nút và phím. Thế giới bên dưới tự vẽ nhân vật rồi báo
   vị trí đầu người nói qua at(line). Nạp trước mọi script khác để phím không lọt xuống game. */
(()=>{
'use strict';
const G=window,D=document,base=new URL('.',D.currentScript.src).href;
if(G.Q31Bong)return;
const names={a:'Anh Dũng',d:'QUÁI! lêDUY',l:'Phương Linh',x:'Mắt Xanh',o:G.frameElement?.q11stage==='copy'?'QUÁI! lêDUY · Bản sao':'QUÁI! lêDUY Dị Bản',h:'Bé Hồng',c:'Cư dân'};
const css=`
@font-face{font-family:But31;src:url(${base}ChuDe1477.woff2) format("woff2");font-display:swap}
@font-face{font-family:Bang31;src:url(${base}ChuHem1477.woff2) format("woff2");font-display:swap}
#bong31{position:fixed;inset:0;z-index:2147483000;overflow:hidden;touch-action:manipulation;cursor:pointer;user-select:none;-webkit-user-select:none;font:400 clamp(16px,min(2vw,4dvh),25px)/1.34 Bang31,sans-serif;color:#24170f;letter-spacing:0;text-transform:none}
#bong31 *{box-sizing:border-box;letter-spacing:0;text-transform:none}
#bong31:before,#bong31:after{content:"";position:absolute;left:0;right:0;height:6.5dvh;background:#0b0908;pointer-events:none}
#bong31:before{top:0}#bong31:after{bottom:0;height:calc(6.5dvh + env(safe-area-inset-bottom,0px))}
#bong31 .noi{position:absolute;left:0;top:0;width:max-content;max-width:min(27em,calc(100vw - 20px));background:#f6e6bf;border:3px solid #1a110c;border-radius:14px;padding:.42em .85em .55em;box-shadow:0 5px 0 #0c0705aa;will-change:transform}
#bong31 .noi b{display:block;font:400 1.06em/1.25 But31,sans-serif;color:#a63a1d}
#bong31 .noi p{margin:.08em 0 0;text-wrap:pretty}
#bong31 .duoi{position:absolute;bottom:-17px;left:var(--duoi,50%);width:26px;height:19px;margin-left:-13px;background:#1a110c;clip-path:polygon(0 0,100% 0,50% 100%)}
#bong31 .duoi:after{content:"";position:absolute;left:4px;right:4px;top:-1px;height:14px;background:#f6e6bf;clip-path:polygon(0 0,100% 0,50% 100%)}
#bong31[data-who=x] .noi{background:#10241a;border-color:#7be38f;color:#d8ffdf}
#bong31[data-who=x] .noi b{color:#8ff0a0}
#bong31[data-who=o] .noi{background:#2a1210;border-color:#d9573a;color:#ffe3cd}
#bong31[data-who=o] .noi b{color:#ff9a6d}
#bong31[data-who=o] .duoi{background:#d9573a}#bong31[data-who=o] .duoi:after{background:#2a1210}
#bong31[data-xa] .duoi{display:none}
#bong31 nav{position:absolute;right:max(12px,env(safe-area-inset-right));left:max(12px,env(safe-area-inset-left));bottom:calc(env(safe-area-inset-bottom,0px) + 1.2dvh);z-index:2;display:flex;gap:8px;align-items:center}
#bong31 button{font:400 max(15px,.86em)/1 Bang31,sans-serif;min-height:44px;min-width:44px;padding:.3em 1em;color:#ffedc9;background:#241812;border:1px solid #aa8257;border-radius:4px;cursor:pointer}
#bong31 button.di{margin-left:auto;background:#8e2f1c;padding-inline:1.5em}
#bong31 button:focus-visible{outline:2px solid #ffcd84;outline-offset:2px}
@media (prefers-reduced-motion:no-preference){#bong31 .noi.moi>div{animation:bong31 .2s ease-out}@keyframes bong31{from{opacity:.2;transform:translateY(5px)}}}`;
let now=null;
/* lines: [[who,text],...]; at(line,i) → {x,y} px màn hình trên đầu người nói, hoặc null nếu giọng từ xa. */
function play({lines,at,onLine,done}){
 if(now||!lines?.length)return false;
 if(!D.getElementById('bong31css')){const s=D.createElement('style');s.id='bong31css';s.textContent=css;D.head.append(s)}
 const box=D.createElement('div');box.id='bong31';box.setAttribute('role','dialog');box.setAttribute('aria-label','Hội thoại');
 box.innerHTML='<div class="noi" aria-live="polite"><div><b></b><p></p></div><i class="duoi"></i></div><nav><button type="button" class="qua">Bỏ qua</button><button type="button" class="di">Tiếp ›</button></nav>';
 (D.fullscreenElement||D.body).append(box);
 const noi=box.querySelector('.noi'),name=box.querySelector('b'),text=box.querySelector('p');
 let i=-1,shown=0;
 const me=now={box,next,end};
 function end(){if(now!==me)return;now=null;box.remove();G.clearKeys?.();done?.()}
 function next(){
  if(now!==me)return;
  if(++i>=lines.length)return end();
  const [who,line]=lines[i];shown=performance.now();
  box.dataset.who=who;box.dataset.line=i;name.textContent=names[who]||who;text.textContent=line;
  noi.classList.remove('moi');void noi.offsetWidth;noi.classList.add('moi');
  onLine?.(i,who);place();
 }
 function place(){
  if(now!==me)return;
  const p=at?.(lines[i],i),W=box.clientWidth,H=box.clientHeight,w=noi.offsetWidth,h=noi.offsetHeight;
  box.toggleAttribute('data-xa',!p);
  const top=H*.065+8,x=p?p.x:W/2,y=p?p.y-20:H*.1+h;
  const left=Math.max(10,Math.min(W-w-10,x-w/2)),up=Math.max(top,Math.min(H-h-H*.065-56,y-h));
  noi.style.transform='translate('+left.toFixed(1)+'px,'+up.toFixed(1)+'px)';
  noi.style.setProperty('--duoi',Math.max(24,Math.min(w-24,x-left)).toFixed(1)+'px');
 }
 me.place=place;
 box.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.qua'))end();else if(performance.now()-shown>110)next()});
 for(const k of ['pointerdown','pointerup','pointermove','touchstart','touchend','mousedown','mouseup','wheel','contextmenu'])box.addEventListener(k,e=>e.stopPropagation(),{passive:true});
 next();box.querySelector('.di').focus({preventScroll:true});
 return true;
}
const held=new Set();
function key(e){
 if(e.type==='keyup'){if(held.delete(e.code)||now)e.stopImmediatePropagation();return}
 if(!now||e.key==='Tab'||e.metaKey||e.ctrlKey||e.altKey)return;
 e.preventDefault();e.stopImmediatePropagation();held.add(e.code);
 if(e.repeat)return;
 if(e.key==='Escape')now.end();
 else if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){if(D.activeElement?.classList.contains('qua')&&e.key!=='ArrowRight')now.end();else now.next()}
}
G.addEventListener('keydown',key,true);G.addEventListener('keyup',key,true);
G.Q31Bong=Object.freeze({play,place:()=>now?.place(),get active(){return !!now}});
})();
