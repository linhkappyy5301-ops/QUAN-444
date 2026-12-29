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
      // Keep the two crane tips (u≈240 and 1433), both banks and the
      // lower dock visible. The eye remains registered to its original centre.
      const edge=box?.right||0;
      const scale=vertical?Math.min(w/1376,h/874):Math.min(Math.max(w/1600,(w-edge*.66)/1376),h/737);
      const x=vertical?w*.508:Math.max((w-1600*scale)*.5,0)+826*scale;
      const y=vertical?Math.min(h*.66,Math.max(h*.562,(box?.bottom||0)+scale*266)):Math.min(h*.525,h-357*scale);
      return {x,y,scale,edge,vertical};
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
  // Keep the original island unwarped. Outside the 16:9 print, extend the
  // red cloud bank and water, then frame the portrait cover from a near pier.
  function surround(g,f,t,sx,sy){
    const {x,y,w,h,scale:s}=f,paper=assets.paper,k=paper.naturalWidth/1600;
    const l=x-826*s,r=l+1600*s,top=y-356*s,bottom=top+900*s;
    g.save();g.setTransform(sx,0,0,sy,0,0);
    function feather(x,y,w,h,from,to){
      const fade=g.createLinearGradient(0,y,0,y+h);
      fade.addColorStop(0,from);fade.addColorStop(1,to);
      g.globalCompositeOperation='destination-out';g.fillStyle=fade;g.fillRect(x,y,w,h);
      g.globalCompositeOperation='destination-over';
    }
    if(l>.05)g.drawImage(paper,0,0,k*80,k*900,0,top,l+1,900*s);
    if(r<w-.05)g.drawImage(paper,k*1520,0,k*80,k*900,r-1,top,w-r+1,900*s);
    if(top>0){
      const lip=92*s;
      feather(0,top-1,w,lip+1,'#000','#0000');
      // The same red cloud bank as the underlying plate, with its wire at the far right.
      if(top>w*.37)g.drawImage(paper,1236*k,0,161*k,132*k,0,-2,w,top+lip+4);
      else g.drawImage(paper,223*k,0,747*k,87*k,0,-2,w,top+lip+4);
      g.globalCompositeOperation='source-over';
      const sky=g.createLinearGradient(0,0,0,top+lip);
      sky.addColorStop(0,'#130b08cc');sky.addColorStop(.53*top/(top+lip),'#35150912');
      sky.addColorStop(top/(top+lip),'#200b0752');sky.addColorStop(1,'#1b0d0600');
      g.fillStyle=sky;g.fillRect(0,0,w,top+lip);
    }
    if(bottom<h){
      feather(0,bottom-148*s,w,149*s,'#0000','#000');
      g.drawImage(paper,k*411,k*729,k*766,k*143,0,bottom-150*s,w,h-bottom+151*s);
    }
    g.globalCompositeOperation='source-over';
    if(h-bottom>86&&f.vertical){
      const depth=h-bottom,unit=Math.min(w/390,depth/157);
      g.translate(w*.496,bottom+depth*.15);g.scale(unit,unit);
      // Ripples beneath the travelling lights. Near/far timbers fall on
      // distinct planes so the mooring lines and lamps have solid anchors.
      for(let i=0;i<28;i++){
        const u=t*1.54+i*72.6;
        g.fillStyle=i%4?'#be762e4d':'#e9b55644';
        g.fillRect(Math.sin(i*5.7)*180+7*Math.sin(u),i*1.5-depth*.11/unit,5+9*Math.sin(u),.84);
      }
      const ink='#0f0c08',light='#b87840';
      function shape(col,...a){
        g.beginPath();g.moveTo(a[0],a[1]);
        for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);
        g.fillStyle=col;g.fill();
      }
      g.fillStyle=ink;g.fillRect(-500,54,1000,depth/unit+80);
      shape(ink,-500,95,-56,4,52,4,500,112);
      for(let i=0,a=5;i<14;i++){
        const b=a+2+i*1.44;
        shape(['#352315','#493022','#3a281a'][i%3],-45-a*2,a,44+a*2,a,43+b*2,b-1,-44-b*2,b-1);
        shape('#95663c99',-43-a*2,a,34+a*2,a,-38-a*2,a+.95);
        g.fillStyle='#180e0abc';
        for(let j=0;j<4;j++)g.fillRect((a+15)*Math.sin(i*21+j*32),a+1+(b-a)*.62,Math.cos(i+2*j)*.65*a,1.1);
        a=b;
      }
      g.save();
      g.beginPath();g.moveTo(-45,5);g.lineTo(44,5);g.lineTo(470,207);g.lineTo(-470,207);g.clip();
      g.globalAlpha=.32;g.drawImage(paper,305*k,17*k,193*k,70*k,-264,3,528,depth/unit);
      g.restore();
      for(const sign of [-1,1]){
        g.save();g.scale(sign,1);
        let lx=0,ly=0;
        for(let i=0;i<4;i++){
          const u=[1,1.37,1.9,3.25][i],dx=49*u,dy=4+(dx-49)*.565;
          const height=28*u,head=dy-height;
          if(i){
            g.beginPath();g.moveTo(lx,ly);g.quadraticCurveTo((dx+lx)*.5,ly+9*u,dx,head+7*u);
            g.lineWidth=2.6*u;g.strokeStyle=ink;g.stroke();
            g.lineWidth=.54*u;g.strokeStyle='#76522b';g.stroke();
          }
          lx=dx;ly=head+7*u;
          g.save();g.translate(dx,dy);g.scale(u,u);
          shape('#090707ad',-4,2,4,3,10,8,-2,6);
          shape(ink,-5,1,-5,-28,4,-28,6,4,-2,4);
          shape('#53321c',-4,-1,-4,-25,-1,-23,-1,2);
          shape('#291b10',-.6,2,0,-25,3,-25,5,2);
          for(let j=0;j<6;j++){
            const x=-3+j,y=-19+(j*18)%7;
            shape(j%2?'#896240':'#150e09',x,y,x+.55,y,x+.4,y+8+(j*15)%11);
          }
          for(const h of [-11,-23]){
            shape(ink,-5,h+1,-2,h+3,5,h+2,6,h+6,-2,h+7,-5,h+5);
            shape('#463222',-2,h+3,5,h+2,5,h+5,-2,h+6);
            shape('#89603a',-5,h+1,-2,h+3,-2,h+6,-5,h+4);
            shape(light,-2,h+3,5,h+2,1,h+3,-2,h+3.6);
            shape(ink,0,h+4,1,h+3.5,2,h+4,1,h+5.5,0,h+5);
            g.fillStyle=light;g.fillRect(.4,h+3.9,.7,.55);
          }
          shape(ink,-6,-29,1,-30,6,-28,6,-23,-2,-22,-6,-24);
          shape('#7d4e29',-5,-28,1,-29,5,-27,-2,-26);
          shape('#412d1d',-2,-25.5,5,-26.5,5,-24,-2,-23);
          shape('#985f30',-5,-27.6,-2,-25.5,-2,-23,-5,-25);
          shape('#e4a761',-5,-28,1,-29,3,-28,-3,-27.4);
          shape(ink,-3,-27.7,1,-28,2,-27.5,0,-27.7);
          if(i===1){
            const sw=Math.sin(1.54*t+sign);
            const lamp=g.createRadialGradient(0,-35,2,0,-35,16);
            lamp.addColorStop(0,'#ff982c93');lamp.addColorStop(1,'#d43e1600');
            g.fillStyle=lamp;g.fillRect(-17,-51,34,34);
            shape(ink,-5,-28,-6,-39,-8,-39,0,-44,8,-39,6,-39,4,-28);
            shape('#9b5d28',-7,-39,0,-43,5,-40,-2,-40);
            shape('#ffbd55',-5,-38,-1,-37,-1,-30,-4,-31);
            shape('#d1692b',0,-37,5,-38,3,-31,0,-30);
            shape('#ffe5a8',-4,-36+sw,-2,-37,-2,-31,-4,-32);
            shape(ink,-5,-35,0,-34,5,-35,4,-34,0,-33,-5,-34);
            shape('#87502d',-4,-30,1,-29,4,-30,3,-29,-1,-28);
          }
          g.restore();
        }
        g.restore();
      }
    }
    g.restore();
  }
  function paint(){
    if(!assets||!p||!active||!frame)return;
    const {x,y,scale:s,w,h}=lens(frame), sx=screen.width/w, sy=screen.height/h;
    p.setTransform(1,0,0,1,0,0);p.clearRect(0,0,screen.width,screen.height);
    p.setTransform(s*sx,0,0,s*sy,(x-826*s)*sx,(y-356*s)*sy);
    assets.paint(p,time,assets);
    p.globalCompositeOperation='destination-over';
    p.drawImage(assets.paper,0,0,1600,900);
    if(!detail) surround(p,frame,time,sx,sy);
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
