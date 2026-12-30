// QUẬN 444 · dấu hiệu chiến đấu. All positions refer to the live world.
// The only owner of damage, movement, cooldowns and cards remains the combat system.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 const style=D.createElement('style');
 style.textContent='.pending1393{outline:2px solid #ffd37a!important;outline-offset:-3px}';
 D.head.append(style);
 const tones={h0:'#ffae88',h1:'#91e7fa',h2:'#badfff',h3:'#ffe568',h4:'#dc99ff',h5:'#8ce9d5',h6:'#ffc07c',h7:'#9de5fe',uni:'#ffcc70',an:'#8fe5fc',slime:'#84ffe3',spirit:'#e4b2ff'};
 const has=k=>D.body.classList.contains('ui57-'+k), state=()=>G.QEpicFight?.state;
 let t=0,residue,owner;
 const bursts=[],marks=[];
 const identity=()=>state()||(typeof active==='number'?active:-1);
 const compact=()=>mode==='play'&&!!player&&!G.Q444StreetHub?.active&&!has('individualHits');
 G.Q4?.onEnter?.push(reset);
 function reset(){t=0;bursts.length=marks.length=0;residue=null;owner=identity()}
 function land(e,dealt){
   if(!compact())return;
   if(owner!==identity())reset();
   const form=G.Q1393Origin||state()?.form||'h'+active;
   let b=bursts.find(v=>t-v.start<.09&&v.form===form);
   const atk=typeof party==='undefined'?26:party[active]?.atk||26;
   const strong=!!e.dead||dealt>=Math.max(40,atk*1.5);
   if(!b){
    if(bursts.length===2)bursts.shift();
    b={start:t,last:t,x:e.x,y:e.y,z:e.z||0,ax:player.x,ay:player.y,count:0,damage:0,form,target:e,peak:dealt,strong,finish:!!e.dead};
    bursts.push(b)
   }
   // The total stays compact, but its anchor is a real confirmed contact.
   // Never interpolate a tag into the empty space between two enemies.
   if(e===b.target||(!b.finish&&e.dead)||(!b.finish&&dealt>b.peak)){
    b.target=e;b.x=e.x;b.y=e.y;b.z=e.z||0;b.peak=Math.max(b.peak,dealt);
   }
   b.last=t;b.strong||=strong;b.finish||=!!e.dead;
   ++b.count;b.damage+=dealt;
 }
 function trail(e,source,form){
   const b=bursts.find(v=>t-v.start<.09&&v.form===form);
   if(b){b.k='j';b.ax=source.x;b.ay=source.y}
 }
 function mark(p){if(owner!==identity())reset();marks.push({x:p.x,y:p.y,at:t})}
 function melt(p,age){residue={x:p.x,y:p.y,at:t,life:Math.min(.68,.98-age)}}
 G.Q1393=Object.freeze({reset,land,trail,mark,melt,get compact(){return compact()},
   get groups(){return bursts.length},get targets(){return marks.length},get melting(){return !!residue}});
 const baseUpdate=update,baseDraw=draw;
 update=function(dt){
  if(mode==='play'){
    t+=dt;
    while(marks.length&&t-marks[0].at>=.42)marks.shift();
    while(bursts.length&&t-bursts[0].start>=.42)bursts.shift();
    if(residue&&t-residue.at>=residue.life)residue=null;
  }
  const res=baseUpdate.apply(this,arguments);
  if(owner!==identity())reset();
  if((state()||bursts.length)&&compact()&&G.Q4J){
    const j=G.Q4J.state;j.kick=Math.min(j.kick,.16);shake=Math.min(shake,1.1);
  }
  return res;
 };
 // The combat camera restores its world transform at the end of draw.
 function project(x,y,z=0){
   const b=u4CanvasBox();
   if(!b)return pr(x,y,z);
   const [u,v]=u4W2S(x,y,z);
   return [(u-b.ox)/b.s,(v-b.oy)/b.s]
 }
 const ink='#160f13';
 function path(g,pts,col,width,close=false){
  g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);
  if(close)g.closePath();g.strokeStyle=ink;g.lineWidth=width+2.6;g.stroke();g.lineWidth=width;g.strokeStyle=col;g.stroke()
 }
 function tag(g,x,y,txt,col,size=15){
  g.textAlign='center';g.font='bold '+size+'px "Q444 Ben Tau Punk","Q444 Ben Tau",sans-serif';g.strokeStyle=ink;g.lineWidth=4;g.strokeText(txt,x,y);g.fillStyle=col;g.fillText(txt,x,y)
 }
 function drawC(g,still){
  for(const b of bursts){
   const age=t-b.start,col=tones[b.form]||'#ffe9bd',contact=t-b.last;
   const [x,y]=project(b.x,b.y,b.z+52);
   if(x< -44||x>VW+44||y< -55||y>VH+35)continue;
   g.globalAlpha=Math.max(0,Math.min(1,(.42-age)*8));
   const snap=still?0:Math.max(0,1-contact/.125);
   if(!still&&b.strong&&contact<.125){
    // Compact ink ticks reinforce heavy confirmed hits only; hit78 already
    // paints the ordinary contact. No extra beam or screen shake.
    const w=10+(1-snap)*10;
    for(const k of [-1,1])path(g,[[x+k*(w+6),y-6],[x+k*w,y],[x+k*(w+6),y+6]],col,1.8)
   }
   const number=String(Math.round(b.damage)),size=(b.strong?22:19)+snap*(b.strong?3:1.5);
   const py=y-32-(bursts.length>1&&b===bursts[0]?23:0)-(still?0:7*Math.min(1,age*5));
   tag(g,x,py,(b.count>1?'Σ ':'')+number,b.finish?'#fff0ba':col,size);
   if(b.count>1){const offset=g.measureText('Σ '+number).width*.5+13;tag(g,x+(x+offset>VW-15?-offset:offset),py-1,'×'+b.count,col,11)}
  }
 }
 function drawD(g,a,still){
   if(!a)return;
   const [x,y]=project(player.x,player.y,0),col=tones[a.form],activeForm=a.form==='an'||a.form==='spirit';
   if(a.form==='uni'){
    const j=a.draws%3;
    for(let i=0;i<3;i++){
     const at=x-19+19*i;g.save();g.translate(at,y+17);g.rotate(still?0:(i-1)*.12);
     g.fillStyle=ink;g.fillRect(-9,-8,18,19);g.lineWidth=1.4;g.strokeStyle=i===j?'#ffce75':'#7c6963';g.strokeRect(-8,-7,16,17);
     tag(g,0,6,['+','◆','Ⅱ'][i],i===j?'#ffe49e':'#ab9390',13);g.restore()
    }
   }
   if(a.form==='an'&&a.history.length&&Q444Next.state.cool[1]<=0){
    const b=a.history.find(p=>clearAt(p.x,p.y,16));
    if(b){
     const [u,v]=project(b.x,b.y);
     if(Math.hypot(u-x,v-y)>36){
      g.save();g.globalAlpha=.75;g.setLineDash([3,7]);path(g,[[x,y],[u,v]],col,1.3);g.restore();
      path(g,[[u-15,v-4],[u-15,v-13],[u-6,v-13]],col,2);
      path(g,[[u+15,v+4],[u+15,v+13],[u+6,v+13]],col,2);tag(g,u,v+4,'I',col);
     }
    }
   }
   if(activeForm){
    const left=Math.min(1,Math.max(0,over/9));
    path(g,[[x-28,y+13],[x+28,y+13]],'#695553',3);
    path(g,[[x-28,y+13],[x-28+56*left,y+13]],left>.23?col:'#ffc66a',3)
   }
   for(const p of marks){
    const [u,v]=project(p.x,p.y),k=still?1:(t-p.at)/.42;
    g.globalAlpha=.88;
    for(const d of [-1,1]){const w=9+27*(1-k);path(g,[[u+d*(w+6),v-5],[u+d*w,v],[u+d*(w+6),v+5]],'#fadb83',2)}
   }
   if(residue){
    const [u,v]=project(residue.x,residue.y),k=(t-residue.at)/residue.life;
    g.globalAlpha=Math.min(1,(1-k)*2)*.85;
    for(let i=-2;i<=2;i++){
     const z=(still?0:Math.sin(k*3+i)*4);
     g.beginPath();g.ellipse(u+12*i,v+z,13+2*Math.cos(i),4,0,0,Math.PI*2);
     g.fillStyle=i%2?'#a079cb':'#57dbc8';g.fill();g.strokeStyle=ink;g.lineWidth=1.4;g.stroke()
    }
   }
 }

 // A short, still double stroke on the nearest edge. No extra hazard area.
 function danger(g,s){
   if(!s?.inside)return;
   const x=player.x,y=player.y,points=[];
   if(s.shape==='disc'){
    const dx=x-s.x,dy=y-s.y,r=s.inner>0&&Math.hypot(dx,dy)<(s.r+s.inner)/2?s.inner:s.r;
    const at=Math.atan2(dy,dx),span=Math.min(.75,36/Math.max(r,1));
    for(let i=-6;i<=6;i++){
     const a=at+span*i/6;points.push(project(s.x+r*Math.cos(a),s.y+r*Math.sin(a)))
    }
   }else{
    let pts=s.pts,dist=Infinity,a,b;
    if(s.shape==='ray'){
     const dx=s.x2-s.x,dy=s.y2-s.y;
     const sign=(y-s.y)*dx-(x-s.x)*dy<0?-1:1;
     const d=sign*s.halfWidth/(Math.hypot(dx,dy)||1);
     pts=[[s.x-dy*d,s.y+dx*d],[s.x2-dy*d,s.y2+dx*d]]
    }
    if(!pts?.length)return;
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){
     const [u,v]=pts[j],dx=pts[i][0]-u,dy=pts[i][1]-v,len=dx*dx+dy*dy;
     if(!len)continue;
     const k=Math.min(1,Math.max(0,((x-u)*dx+(y-v)*dy)/len)),d=(x-u-dx*k)**2+(y-v-dy*k)**2;
     if(d<dist){dist=d;const h=36/Math.sqrt(len),p=Math.max(0,k-h),q=Math.min(1,k+h);
       a=project(u+dx*p,v+dy*p);b=project(u+dx*q,v+dy*q)}
    }
    if(!a)return;
    points.push(a,b)
   }
   g.globalAlpha=.96;path(g,points,'#ffdc87',3);
   // Mark the nearest traversable exit, not a new hit area. Follow the real
   // world radius, including an annulus where moving inward is the exit.
   if(s.shape!=='disc'||s.k<.45||s.k>=1||player.inv>0||player.dash>0)return;
   const dx=x-s.x,dy=y-s.y,d=Math.hypot(dx,dy);
   if(d<1)return;
   const inward=s.inner>0&&d<(s.r+s.inner)/2,sign=inward?-1:1;
   const r=(inward?s.inner:s.r)+12*sign;
   if(r<=0)return;
   const a={x:s.x+dx*r/d,y:s.y+dy*r/d};
   if(!clearAt(a.x,a.y,16)||!G.Q76Danger?.open(player,a))return;
   const [ax,ay]=project(a.x,a.y),[px,py]=project(x,y);
   g.save();g.translate(ax,ay);g.rotate(Math.atan2(ay-py,ax-px));
   path(g,[[-6,-5],[0,0],[-6,5]],'#fff0ba',2.7);
   g.restore();
 }
 // One cue at the feet, outside the silhouette. Its length follows the
 // simulated combat clock including hit stop and pause. No CSS timers.
 function answer(g,left,hasCards){
  const [x,y]=project(player.x,player.y,0),a=G.QHard991,legend=a.enabled;
  const text=legend?'PHẢN ĐÒN':'ĐÁNH TRẢ',col=legend?'#ffda86':'#98f4d7';
  const scale=Math.max(.85,Math.min(1.15,VW/700)),w=94*scale,h=24*scale;
  const px=Math.max(w/2+4,Math.min(VW-w/2-4,x)),py=y+(hasCards?55:32);
  if(py+h>VH||x<0||x>VW||y<0)return;
  g.save();g.translate(px,py);g.scale(scale,scale);g.globalAlpha=1;
  g.beginPath();g.moveTo(-46,-12);g.lineTo(46,-12);g.lineTo(41,12);g.lineTo(-41,12);g.closePath();
  g.fillStyle='#100f0ceb';g.fill();
  g.fillStyle='#635038';g.fillRect(-39,7,78,3);
  g.fillStyle=col;g.fillRect(-39,7,78*left/a.counterDuration,3);
  g.textAlign='center';g.textBaseline='middle';g.font='bold 14px QUI, sans-serif';
  g.fillText(text,0,-2,80);g.restore()
 }
 draw=function(){
  const ret=baseDraw.apply(this,arguments);
  if(mode!=='play'||!player||G.Q444StreetHub?.active)return ret;
  const a=state(),forecast=!has('noForecast'),edge=forecast&&G.Q1393Danger?.nearest();
  const left=forecast&&!U4.expanded&&G.QHard991?.counterLeft;
  if(!a&&!edge&&!bursts.length&&!left)return ret;
  ctx.save();
  try{
   ctx.lineJoin='round';ctx.lineCap='round';ctx.globalAlpha=1;
   const still=has('still')||!!G.Q4J?.state?.reduce||!!G.QEpicFight?.quiet?.();
   if(a&&forecast)drawD(ctx,a,still);
   if(compact())drawC(ctx,still);
   if(edge)danger(ctx,edge);
   if(left)answer(ctx,left,a?.form==='uni')
  }finally{ctx.restore()}
  return ret;
 };
})();
