// Đảo 08 · The district, tides and brass eye share one clock.
(()=>{
 'use strict';
 const D=document,G=globalThis;
 if(!G.V10Private||!G.V10Island||G.Q21Isle)return;
 const {abs,floor,max,min,PI,sin}=Math,clamp=x=>min(1,max(x,0));
 const ease=x=>(x=clamp(x),x*x*(3-2*x)),span=(x,a,b)=>ease((x-a)/(b-a));
 const quiet=()=>!!G.V10Camera?.still();
 const box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function line(g,x,y,X,Y,c,width=1){
   g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
 }
 function shade(g,x,y,X,Y,pairs){
   const grad=g.createLinearGradient(x,y,X,Y);
   for(const [n,col] of pairs)grad.addColorStop(n,col);
   return grad;
 }
 function cel(w,h,draw){
   const cv=D.createElement('canvas');cv.width=w;cv.height=h;
   draw(cv.getContext('2d'));return cv;
 }
 const bone='#ffdc83',lime='#dbf295';
 let print,clouds;
 G.V10Island.reel()?.then(a=>{print=a}).catch(()=>{});
 // Tiny highlights on the open water only. Ships and currents belong to
 // the district renderer. The same highlights run in the close-up view.
 function water(g,t,weight){
   const tide=G.Q21Tide?.[floor(t*24)%96];
   const lift=6*sin(t*1.47)+10*weight;
   const stride=g.getTransform().a<.43?20:12;
   g.save();g.globalAlpha*=.42;
   for(let j=12;j<207;j+=stride){
     const p=t*1.86+j*.29;
     const drift=sin(.7*t+j*.12)*3+sin(p)*(3+j*.035)+.9*(tide?.[floor(j*96/207)]||0);
     const x=341+drift+j%13*67,y=667+j-lift;
     if(y<676&&x>455&&x<1042)continue;
     box(g,x,y,17+16*sin(p),1.7,'#f9b762')
   }
   g.restore()
 }
 // Hand surveyed seams. Do not cross the hubs, rivet clamps or printed signs.
 const seams=[
   ['M738 129C757 132 753 153 781 171C814 192 801 218 793 250',169,11,0],
   ['M724 189Q737 164 751 165M790 169Q805 167 812 180Q821 184 828 178',79,3,.32],
   ['M759 289C730 266 714 255 703 257C689 259 685 266 677 291',110,5,.82],
   ['M865 278Q894 252 912 270M933 305L949 320',88,5,.86],
   ['M684 381Q673 387 669 374M654 361Q638 336 633 336M612 354L582 358',100,4,1.21],
   ['M1000 356Q1030 373 1067 367M1104 363Q1125 360 1147 335',117,6,1.29],
   ['M951 365C951 378 966 405 943 416L920 427M910 432C887 442 862 452 861 471',157,4,1.56],
   ['M971 535C956 566 824 586 982 611Q993 612 1003 633',186,4,1.98]
 ].map(([d,len,w,delay])=>({path:new Path2D(d),len,w,delay}));
 const district={goals:[347,290],book:[1232,262],crew:[373,520],date82:[373,520],forge:[1224,489],mission:[820,467]};
 // Individual bolt heads on the green housing. Spacing follows the hand-drawn
 // vanishing angle, especially at the two ends, where the rods come forward.
 const rivets=[
   [746.7,354.9],[749.9,347.5],[753.6,339.7],[759.4,331.5],[765.9,323.7],
   [774.1,316.8],[785.1,311.9],[796.6,308.2],[808.5,306.5],[820.4,304.9],
   [832.2,304.5],[843.7,304.1],[856,306.1],[869.1,311.1],[881.3,316],
   [890.8,323.3],[898.1,331.9],[903,342.6],[904.3,349.9],[903.9,357.7],
   [902.2,367.1],[900.2,376.6],[895.3,386.4],[889.5,394.6],[877.3,398.7],
   [866.6,400.7],[855.1,402.8],[842,405.2],[829.8,406.8],[817.9,407.3],
   [806,407.7],[794.2,406.8],[783.5,403.2],[773.3,398.2],[763.9,390.5],
   [756.9,383.9],[750.8,376.1],[747.1,363.5]
 ];
 let focus='',started=0,lastPoint=null;
 function aim(e){
   const target=e.target.closest?.('[data-life],#go104,#slots104 button,#nav57 button');
   const found=target?.dataset.life||target?.id||target?.dataset.kit||'';
   if(e.type!=='focusin')lastPoint={x:e.clientX,y:e.clientY,at:performance.now()};
   else if(!e.target.matches(':focus-visible'))return;
   else lastPoint=null;
   if(focus!==found){
     focus=found;started=performance.now();
   }
 }
 for(const evt of ['pointerover','pointerdown','focusin'])D.addEventListener(evt,aim,{capture:true,passive:true});
 D.addEventListener('pointermove',e=>{
   lastPoint={x:e.clientX,y:e.clientY,at:performance.now()};
 },{passive:true});
 let blink=null;
 function state(g,t){
   const cv=g.canvas,parent=cv.parentElement,cover=parent?.id==='cover104',detail=parent?.id==='detail104';
   const map=cv===G.V10Island.surface,zoom=parent?.parentElement?.id==='zoom16';
   const arrival=parent?.classList.contains('week104');
   if(!(cover||map||detail||zoom||arrival))return;
   const hold=quiet(),now=performance.now(),key=zoom?parent.parentElement.dataset.dest:focus;
   const mission=detail||key==='mission',age=hold?1.31:(now-started)*.001;
   let dx=0,dy=0,pull=0;
   const target=district[key];
   if(!hold&&!arrival){
     if(zoom||(map&&target)){
       dx=(target[0]-826)/466;dy=(target[1]-356)/135;pull=1;
     }else if(lastPoint){
       const rx=lastPoint.x,ry=lastPoint.y,frame=G.V10Camera.frame;
       if(map){
         const r=cv.getBoundingClientRect();
         dx=(rx-r.x-r.width*.516)/max(1,r.width*.32);
         dy=(ry-r.y-r.height*.395)/max(1,r.height*.22);
       }else if(frame){
         dx=(rx-frame.x)/max(frame.w*.28,88);
         dy=(ry-frame.y)/max(frame.h*.23,62);
       }
       pull=1-span(now-lastPoint.at,1150,1710);
     }else if(cover&&key){
       dx=-1;dy=-.58;pull=1;
     }
     if(detail&&(key==='go104'||key==='mission')){
       dx=0;dy=0;pull=1;
     }
   }
   const lock=hold?0:pull;
   if(!blink||blink.parent!==parent||hold)blink={parent,x:0,y:0,mix:0,old:now-12,begin:now};
   const amount=1-Math.exp(-min(180,now-blink.old)*.012);
   blink.old=now;blink.x+=(max(-1,min(1,dx))*29-blink.x)*amount;
   blink.y+=(max(-1,min(1,dy))*7.5-blink.y)*amount;
   blink.mix+=(lock-blink.mix)*amount;
   const look=detail?1-span(now-blink.begin,2130,2670):0;
   return {map,zoom,cover,detail,arrival,age,target,mission,hold,key,look,dx:blink.x,dy:blink.y,mix:blink.mix};
 }
 function pulse(g,t,state,windows){
   const {target,mission,hold,key,age,cover,detail,map}=state;
   const beat=hold?1.67:(t+.245)%4.44;
   const reply=target?span(age,0,.24)*(1-span(age,1.82,2.52)):0;
   const view=g.getTransform();
   if((map||state.arrival||state.zoom||detail)&&view.f+view.d*630<g.canvas.height)water(g,t,reply);
   g.save();
   for(const {path,len,w,delay} of seams){
     const u=(beat-delay)/.92;
     if(u<=0||u>=1)continue;
     g.lineCap='round';
     const d=(1.5*u-.3)*len,peak=Math.pow(sin(PI*u),.7);
     for(const [n,col,l,offset] of [[.84,'#dc39197a',.41,0],[.47,'#fb8232',.22,.02],[.14,'#ffeab3',.12,.04]]){
       g.lineWidth=w*n;g.strokeStyle=col;
       g.globalAlpha=peak*.81;g.setLineDash([len*l,600]);g.lineDashOffset=-(d+len*offset);
       g.stroke(path);
     }
     g.strokeStyle='#491405';g.lineWidth=.55*w;g.globalAlpha=.47*peak;
     g.setLineDash([.96,3.6,1.1,5.3]);g.lineDashOffset=2;g.stroke(path);
   }
   g.setLineDash([]);
   // A relay of the bronze teeth chases the pressure front. On approach all
   // plates close the circuit, then the light settles back into the bevels.
   const active=detail&&key==='go104';
   for(let i=0;i<rivets.length;i++){
     const u=abs((i+28)%38-19)/19;
     const light=max(0,1-abs(beat-.91-.79*(1-u))*4,mission&&age<2?1-abs(age-.45-(1-u)*.5)*3:0,active?.5:0);
     if(light<=0)continue;
     const [x,y]=rivets[i];
     g.globalAlpha=light*.97;g.beginPath();
     g.ellipse(x,y,1.1,1.42,-.22,0,PI*2);g.fillStyle=active?lime:'#ffad4d';g.fill();
     line(g,x-.74,y-.8,x+.52,y-.91,bone,.56);
   }
   g.restore();
   if(detail||state.arrival)return;
   g.save();
   const origin=target||[820,344],radius=mission?633:273;
   for(let i=0;i<windows.length;i++){
     const [x,y,w,s,h]=windows[i];
     const dist=Math.hypot(x-origin[0],(y-origin[1])*1.4);
     const across=(x<826?540-x:x-1022)/393;
     const spark=max(0,1-abs(beat-1.61-across*1.18)*2.9);
     const lit=dist<radius?reply*span(age,.02,.26+dist/350)*(1-span(dist,radius*.6,radius)):0;
     const v=max(lit,spark*(cover?.98:.74));
     if(v<.035||i%11===0)continue;
     g.save();g.transform(1,s/w,0,1,x,y);
     g.globalAlpha=v*.21;
     box(g,-1.4,-2,w+3,h+4,'#fe8e18');g.globalAlpha=v;
     box(g,0,0,w,h,i%4?'#ffce60':'#fff4ab');
     box(g,w*.44,0,.84,h,'#4c2514');g.restore();
   }
   g.restore();
 }
 function passage(g,t,w,h,center){
   if(t<.16)return true;
   const focus=span(t,.16,.62),fall=span(t,1.07,1.46),depart=span(t,.15,1.24);
   const x=center?.cx??w/2,y=center?.cy??h/2;
   const scale=max(w/1200,h/840);
   const aperture=max(w,h)*(.0035+.042*focus+.84*focus**3.6);
   g.save();g.translate(x,y);g.rotate(-.09*(1-focus));
   if(focus<1){
     g.beginPath();g.ellipse(0,0,aperture,aperture*2,0,0,2*PI);g.clip();
   }
   g.scale(scale,scale);
   const tint=shade(g,0,-393,0,429,[[0,'#080f0b'],[.33,'#362919'],[.458,'#63803b'],[.475,'#a1d851'],[.51,'#a4753e'],[.71,'#392315'],[1,'#050704']]);
   box(g,-1270,-1260,2540,2520,tint);
   if(print){
     clouds ||= cel(900,530,c=>{
       const paper=print.paper,k=paper.naturalWidth/1600;
       for(const sign of [-1,1]){
         c.save();c.translate(444,265);c.scale(sign,-sign);
         c.drawImage(paper,15*k,0,395*k,233*k,-455,0,915,269);
         c.restore();
       }
     });
     g.save();g.globalAlpha*=.61;g.drawImage(clouds,-852,-535,1704,1070);g.restore();
   }
   g.rotate(-.093*sin(PI*depart));
   for(let j=0;j<36;j++){
     const q=.5+.5*sin(j*17.3);
     box(g,-561+(j*941)%957,-30+60*q,8+86*q,.44+q*1.4,j%2?'#4f522578':'#feffb98f');
   }
   // The moving gear faces frame the original opening into the eye.
   if(print)for(const side of [-1,1]){
     g.save();
     const k=1+.48*depart,edge=min(504,w/scale*.5);
     const z=(side<0?.23:.39)+.53*depart;
     g.translate(side*(edge+103*k),-side*199*k);g.rotate(side*z);
     g.drawImage(print.sheet,512,256,256,256,-252*k,-252*k,504*k,504*k);
     g.restore();
   }
   g.restore();
   g.save();
   g.globalAlpha=fall;box(g,0,0,w,h,'#080b06');g.restore();
   return true;
 }
 function approach(start,f,age){
   const u=clamp(age/1140),curve=1-(1-u)**4*(1+4*u);
   const {map}=start;
   const x=map.left+map.width*826/1600,y=map.top+map.height*356/900,scale=map.width/1600;
   return {...f,x:x+(f.x-x)*curve,y:y+(f.y-y)*curve,scale:scale*(f.scale/scale)**curve};
 }
 function blend(g){
   const {a,d,e,f}=g.getTransform();
   if(f+98*d<=0&&f+723*d>=g.canvas.height&&e+137*a<=0&&e+1463*a>=g.canvas.width)return;
   g.save();g.globalCompositeOperation='destination-in';
   box(g,0,0,1600,900,shade(g,0,0,0,900,[[0,'#0000'],[.11,'#000'],[.80,'#000'],[1,'#0000']]));
   box(g,0,0,1600,900,shade(g,0,0,1600,0,[[0,'#0000'],[.09,'#000'],[.91,'#000'],[1,'#0000']]));
   g.restore();
 }
 // Keep the corner confirmations alive on touch as well as after keyboard focus.
 // Reuse the same clock as the map while its own renderer sleeps behind the modal.
 function inspect(dlg,print){
   if(quiet())return;
   const ctx=print.getContext('2d'),start=performance.now(),origin=G.V10Island.seconds;
   let frame=0,last=-1,done=false;
   G.V10Island.reel()?.then(a=>{
     function tick(now){
       if(done||!dlg.open||quiet())return;
       frame=requestAnimationFrame(tick);
       const n=max(0,floor((now-start)*.024));
       if(D.hidden||n===last)return;
       last=n;ctx.clearRect(0,0,1600,900);
       a.paint(ctx,origin+n/24,a);
       ctx.globalCompositeOperation='destination-over';ctx.drawImage(a.paper,0,0,1600,900);
       ctx.globalCompositeOperation='source-over';
     }
     if(!done)frame=requestAnimationFrame(tick);
   }).catch(()=>{});
   return ()=>{done=true;cancelAnimationFrame(frame)};
 }
 G.Q21Isle=Object.freeze({state,pulse,approach,blend,passage,inspect});
})();
