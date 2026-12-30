// Private framing of the existing Đảo 08 renderer. Keep its world coordinates,
// animation, occlusion and clock. One camera surface for cover and mission entry.
(()=>{
  'use strict';
  const G=globalThis, D=G.document, source=G.V10Island;
  if(!G.V10Private||!source?.reel||!D?.body)return;
  const title=D.getElementById('titleScreen'), scene=title?.querySelector('.scene58');
  if(!scene)return;
  const cover=D.createElement('div'), screen=D.createElement('canvas');
  cover.id='cover104';cover.setAttribute('aria-hidden','true');scene.append(cover);
  const p=screen.getContext('2d'), slow=matchMedia('(pointer:coarse),(max-width:850px)'),
    reduce=matchMedia('(prefers-reduced-motion:reduce)');
  let assets, detail=null, active=null, id=0, time=3.25, last=0, frame, throttle=0;
  const still=()=>reduce.matches||D.body.classList.contains('ui57-still')||G.Q4J?.state?.reduce;
  function size(w,h,eye){
    const tall=w/h<1.15;
    if(!eye){
      const vertical=w<h*1.18;
      const box=title.querySelector('.ldMenuHero')?.getBoundingClientRect();
      const bottom=(box?.bottom||0)+Math.max(16,h*.021);
      let x=w*(vertical?.62:.76), y=h*(vertical?.745:.72);
      // Allow more open sky on the left. In portrait, continue the painted
      // sky up into the safe area without enlarging the central machinery.
      let scale=vertical?Math.max(w/647,h/641):Math.max(w/981,h/538);
      if(h<=430 && w/h>=1 && w/h<1.58 && box && box.bottom>h*.47){
        // On short, nearly square windows keep the pupil fully on screen
        // and the rail to the right of the last two buttons.
        x=.865*w;
        scale=x/825;
        y=Math.min(h*.818,Math.max(h*.762,bottom+90*scale));
      }else if(vertical){
        scale=Math.max(w/998,Math.min(scale,(h*.799-bottom)/273));
        y=Math.max(y,bottom+273*scale);
      }else if(box&&box.right>w*.218){
        // Keep the dome clear of the last button on short landscapes.
        const compact=h<365 && w<705;
        x=Math.min((compact?.85:.818)*w,Math.max(x,box.right+20+(compact?518:491)*scale));
        scale=Math.max(x/826,Math.min(scale,(x-box.right-12)/476));
        y=Math.min(.782*h,Math.max(y,bottom+98*scale));
      }
      return {x,y,scale,edge:box?.right||0};
    }
    let x=w*(tall?.5:.335),y=h*(tall?.225:.49);

    const scale=Math.max(tall?Math.min(w/316,h/405):Math.min(w/524,h/258),
      x/826,(w-x)/774,y/356,(h-y)/544);
    return {x,y,scale};
  }
  let approach=null, dive=null;
  function lens(f){
    if(!approach)return f;
    const age=performance.now()-approach.start;
    const frame21=G.Q21Isle?.approach(approach,f,age);
    if(frame21){if(age>=1140)approach=null;return frame21}
    const u=Math.min(1,age/540);
    if(u>=1){approach=null;return f}
    const t=1-(1-u)**3,mix=(a,b)=>a+(b-a)*t;
    return {...f,x:mix(approach.x,f.x),y:mix(approach.y,f.y),scale:mix(approach.scale,f.scale)};
  }
  // Start at the mission map's eye. Clamp the paper to the viewport on
  // portrait and ultra-wide displays, then push to the briefing framing.
  function travel(map){
    const {w,h}=frame,scale=Math.max(w/1600,h/900,map.width/1600);
    const x=Math.min(826*scale,Math.max(w-774*scale,map.left+map.width*826/1600));
    const y=Math.min(356*scale,Math.max(h-544*scale,map.top+map.height*356/900));
    approach={x,y,scale,map,start:performance.now()};paint();
  }
  function paint(){
    if(!assets||!p||!active||!frame)return;
    const {x,y,scale:s,w,h}=lens(frame), sx=screen.width/w, sy=screen.height/h;
    p.setTransform(1,0,0,1,0,0);p.clearRect(0,0,screen.width,screen.height);
    p.setTransform(s*sx,0,0,s*sy,(x-826*s)*sx,(y-356*s)*sy);
    assets.paint(p,time,assets);
    p.globalCompositeOperation='destination-over';
    p.drawImage(assets.paper,0,0,1600,900);
    if(!detail && y>356*s){
      const edge=356-y/s;
      p.drawImage(assets.paper,250,0,365,81,0,edge-2,1600,4-edge);
      p.globalCompositeOperation='source-over';
      const shade=p.createLinearGradient(0,edge,0,84);
      shade.addColorStop(0,'#130a08c9');shade.addColorStop(-edge/(84-edge),'#1f0d08eb');
      shade.addColorStop(1,'#1b0d0600');
      p.fillStyle=shade;p.fillRect(0,edge-1,1600,86-edge);
    }
    p.globalCompositeOperation='source-over';
    if(detail&&approach)G.Q21Isle?.blend(p);
    if(!detail)G.Q13Tide?.cover(p,frame,time,still());
    if(!detail)G.Q38Sang?.phim(screen,0,time);
  }
  // Freeze the distant scenery only. Render the animated pupil again at
  // camera resolution on every frame, even when it fills the whole screen.
  function plunge(u){
    if(!detail||!assets||!frame||!p)return;
    if(id)cancelAnimationFrame(id);id=0;
    const {x,y,scale,w,h}=frame, sx=screen.width/w,sy=screen.height/h;
    if(!dive||dive.frame!==frame){
      const plate=D.createElement('canvas'), bg=plate.getContext('2d');
      plate.width=screen.width;plate.height=screen.height;
      bg.setTransform(scale*sx,0,0,scale*sy,(x-826*scale)*sx,(y-356*scale)*sy);
      assets.paint(bg,time,assets,undefined,null);
      bg.globalCompositeOperation='destination-over';bg.drawImage(assets.paper,0,0,1600,900);
      dive={frame,plate};
    }
    const ease=a=>{a=Math.min(1,a);return a*a*(3-2*a)};
    const pan=ease(u/.70),cx=x+(w*.5-x)*pan,cy=y+(h*.5-y)*pan;
    const z=Math.pow(Math.max(4,w/12/scale,h/20/scale),ease(u**1.22));
    p.setTransform(sx*z,0,0,sy*z,(cx-z*x)*sx,(cy-z*y)*sy);
    p.drawImage(dive.plate,0,0,w,h);
    p.setTransform(sx*scale*z,0,0,sy*scale*z,(cx-z*826*scale)*sx,(cy-z*356*scale)*sy);
    const gaze=G.Q21Isle?.state(p,time);
    assets.paint.watcher(p,time+u*1.2,assets.sheet,ease(u/.29),gaze);
    p.setTransform(1,0,0,1,0,0);
    return {cx,cy};
  }
  function fit(){
    if(!active)return;
    approach=null;
    const w=active.clientWidth,h=active.clientHeight;if(!w||!h)return;
    frame={...size(w,h,!!detail),w,h};
    const k=Math.min(devicePixelRatio||1,Math.sqrt((slow.matches?885000:1850000)/(w*h)));
    screen.width=Math.round(w*k);screen.height=Math.round(h*k);
    if(detail){
      const f=frame, panel=detail.parentElement;
      panel.style.setProperty('--eyeX',f.x+'px');panel.style.setProperty('--eyeY',f.y+'px');
      panel.style.setProperty('--iris',Math.max(100,f.scale*136)+'px');
    }
    paint();
  }
  function tick(ms){
    id=0;if(!active||D.hidden||still()||dive)return;
    if(ms-last>=throttle){
      const start=performance.now();time+=Math.min(.16,(ms-last)/1000);last=ms;
      paint();if(performance.now()-start>32)throttle=82;
    }
    id=requestAnimationFrame(tick);
  }
  function update(){
    const want= D.hidden?null:detail||(title.offsetWidth&&!D.querySelector('dialog[open]')?cover:null);
    if(want!==active){
      if(id)cancelAnimationFrame(id);id=0;active=want;
      if(!want){screen.remove();return}
      active.append(screen);fit();throttle=slow.matches?48:32;
    }
    if(assets&&want&&!id&&!dive){paint();last=performance.now();if(!still())id=requestAnimationFrame(tick)}
  }
  const obs=new MutationObserver(update);
  obs.observe(title,{attributes:true,attributeFilter:['class','style','hidden']});
  obs.observe(D.getElementById('overlay'),{attributes:true,attributeFilter:['class','style','hidden']});
  obs.observe(D.body,{subtree:true,attributes:true,attributeFilter:['open']});
  D.addEventListener('visibilitychange',update);G.addEventListener('resize',fit);
  reduce.addEventListener?.('change',update);
  G.V10Camera=Object.freeze({
    enter(el){detail=el;time=source.seconds||4.2;update();return frame},
    travel,plunge,
    exit(){dive=null;approach=null;detail=null;update()},still,
    get frame(){return frame},get ready(){return !!assets}
  });
  update();
  source.reel().then(a=>{assets=a;update()}).catch(()=>cover.classList.add('missing104'));
})();
