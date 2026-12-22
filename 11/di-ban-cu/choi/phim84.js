// Đài 444. A silent, disposable projection for the island, notices and the film shelf.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 const sheets={
  morning:[42],route:[42],night:[42],wire:[42],stage:[42],memory:[42],departure:[42],pulse:[42],
  pursuit:[30],trace:[30],fever:[30],watch:[36],embers:[36],escape:[30],
  horde:[30,208,576],danger:[24,208,576],boss:[36,216,576],
  transform:[30,208,576],meteor:[48,270,576],victory:[36,226,576]
 };
 const mounted=new WeakMap(),preloads=new Map();
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const limited=()=>navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'');
 const quiet=()=>reduce.matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still');
 function load(key){
  if(!Object.hasOwn(sheets,key))return Promise.resolve(null);
  if(preloads.has(key))return preloads.get(key);
  const im=new Image(),[frames,h=200,w=480]=sheets[key];
  im.decoding='async';im.src='assets/'+(w===576?'phim811':'phim84')+'/'+key+'.webp';
  const ready=im.decode().then(()=>im.naturalWidth===6*w&&im.naturalHeight===h*frames/6?im:null,()=>null);
  // Don't pin decoded atlases in memory while browsing the archive.
  preloads.set(key,ready);
  const release=()=>{if(preloads.get(key)===ready)preloads.delete(key)};
  ready.then(image=>image?setTimeout(release,4800):release());
  if(preloads.size>2)preloads.delete(preloads.keys().next().value);
  return ready;
 }
 function warm(key){if(!D.hidden&&!quiet()&&!limited())load(key)}
 function plate(host,screen){
  const frame=D.createElement('div'),label=D.createElement('span'),caption=D.createElement('b');
  frame.className='bio84';
  label.className='slug84';caption.className='line84';
  frame.append(screen,label,caption);host.append(frame);
  function title(tag,line){
   label.textContent=tag;caption.textContent=line;
   caption.classList.toggle('long84',line.length>17);
   // Keep long skill and assignment names on one backed plate. QUI is condensed.
   caption.style.setProperty('--words84',Math.min(5.6,138/Math.max(1,line.length))+'cqw');
   label.style.setProperty('--slug84',Math.min(4.25,88/Math.max(1,tag.length))+'cqw');
  }
  return {frame,title};
 }
 function mount(host,{key,tag='ĐÀI 444',caption='',onEnd,hold=true,manual=false}={}){
  mounted.get(host)?.();
  const canvas=D.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  const {frame,title}=plate(host,canvas);
  const [length,h=200,w=480]=sheets[key]||[1];
  host.dataset.reel=key;
  frame.dataset.shot=key;title(tag,caption);
  canvas.width=w;canvas.height=h;
  let job=0,closed=false,ended=false,timer;
  function stop(){
   if(closed)return;
   closed=true;clearTimeout(timer);cancelAnimationFrame(job);frame.remove();
   mounted.delete(host);delete host.dataset.reel;
  }
  function finish(){
   if(closed||ended)return;
   ended=true;clearTimeout(timer);
   if(!hold)stop();
   if(host.isConnected)onEnd?.();
  }
  mounted.set(host,stop);
  const noFilm=()=>{
   if(ended||closed)return;
   if(manual)title('MẤT TÍN HIỆU','THỬ PHÁT LẠI');
   finish();
  };
  // No auto-download on a metered connection. The bulletin remains readable.
  if(!ctx||(!manual&&limited())){timer=setTimeout(noFilm,0);return stop}
  timer=setTimeout(noFilm,manual?12000:4000);
  load(key).then(im=>{
   if(ended||closed)return;
   if(!im)return noFilm();
   clearTimeout(timer);
   const first=performance.now();
   let last=-1;
   function paint(now){
    if(closed||!host.isConnected)return stop();
    const index=(!manual&&quiet())?length-1:Math.min(length-1,Math.max(0,Math.floor((now-first)/50)));
    if(index!==last){
     ctx.drawImage(im,index%6*w,Math.floor(index/6)*h,w,h,0,0,w,h);
     if(last===-1)frame.classList.add('rolling84');
     last=index;
    }
    if(index===length-1)return finish();
    job=requestAnimationFrame(paint);
   }
   paint(first);
  });
  return stop;
 }
 G.Q84Film=Object.freeze({mount,plate,warm,load});
})();
