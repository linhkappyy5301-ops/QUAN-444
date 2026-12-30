// In-place projection. No game clock, actors, input, rewards or save operations.
(()=>{
 'use strict';
 const G=globalThis,D=document,tree=D.querySelector('#tree992'),panel=tree?.querySelector('.desc992');
 if(!panel)return;
 const scene=D.createElement('div');
 scene.className='scene1438';scene.hidden=true;scene.dataset.state='idle';
 scene.innerHTML='<canvas role="img"></canvas><span class="caption1438" aria-hidden="true"></span><button type="button" aria-label="Xem lại" aria-keyshortcuts="Enter Space" title="Xem lại" class="replay1438"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M6 13A11 11 0 1 1 6 21M6 4v9h9"/></svg></button><div class="track1438"></div>';
 panel.prepend(scene);
 const canvas=scene.querySelector('canvas'),btn=scene.querySelector('button'),caption=scene.querySelector('span'),track=scene.lastElementChild;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let leap=false,cue=null,draw=null,raf=0,start=null,last=-1,value=0,duration=3100;
 function visible(){return !!cue&&tree.open&&!tree.classList.contains('k9on')&&!D.hidden}
 function render(){
  if(!visible()||!draw||scene.hidden)return;
  const w=scene.clientWidth,h=scene.clientHeight,scale=Math.min(devicePixelRatio||1,2);
  if(!w||!h)return;
  const a=Math.round(w*scale),b=Math.round(h*scale);
  if(canvas.width!==a||canvas.height!==b){canvas.width=a;canvas.height=b}
  const payoff=draw(value,scene.dataset.state==='still',leap);
  const label=payoff?cue.result:cue.action==='combo'&&value>.35?'Đánh thường vào dấu':cue.trigger;
  if(caption.textContent!==label)caption.textContent=label;
  caption.classList.toggle('result1438',payoff);
  track.style.transform='scaleX('+value+')';
 }
 function frame1438(now){
  if(!visible()){stop();return}
  if(start===null)start=now;
  const elapsed=now-start,tick=Math.floor(elapsed*24/1000);
  if(last!==tick||elapsed>=duration){last=tick;value=Math.min(1,elapsed/duration);render()}
  if(value>=1){scene.dataset.state='done';raf=0;return}
  raf=requestAnimationFrame(frame1438);
 }
 function stop(){
  cancelAnimationFrame(raf);raf=0;
  scene.hidden=true;scene.dataset.state='idle';
  panel.classList.remove('film1438');
 }
 function play(){
  if(!visible()){stop();return}
  cancelAnimationFrame(raf);start=null;last=-1;
  const still=reduced.matches||D.body.classList.contains('ui57-still')||!!G.Q4J?.state?.reduce;
  scene.hidden=false;panel.classList.add('film1438');
  scene.dataset.state=still?'still':'playing';
  btn.title=still?'Đổi khung hình':'Xem lại';btn.setAttribute('aria-label',btn.title);
  value=still?1:0;
  render();
  if(!still)raf=requestAnimationFrame(frame1438);
 }
 function sync(){
  if(!visible()){stop();return}
  if(scene.hidden)play();
 }
 function select(hero,tier,side){
  leap=false;cue=G.QMoTa1438.get(hero,tier,side);
  if(!cue){draw=null;stop();return}
  Object.assign(scene.dataset,{hero,tier,side});
  canvas.setAttribute('aria-label',cue.name+'. '+cue.trigger+'. '+cue.result+'.');
  duration=cue.action==='combo'?3650:cue.count>=3?3360:2980;
  draw=G.QPhim1438(canvas,cue,render);
  play();
 }
 btn.addEventListener('click',e=>{
  e.preventDefault();e.stopPropagation();
  if(scene.dataset.state==='still'){value=value===1?.23:1;render()}
  else{
   if(cue.hero===0&&(cue.action==='combo'||cue.action==='u'))leap=!leap;
   play();
  }
 });
 new MutationObserver(sync).observe(tree,{attributes:true,attributeFilter:['open','class']});
 if(G.ResizeObserver)new ResizeObserver(render).observe(scene);
 D.addEventListener('visibilitychange',sync);
 reduced.addEventListener?.('change',play);
 D.fonts?.ready.then(render);
 G.QCat1438=Object.freeze({select});
})();
