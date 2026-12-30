// Skill theatre. Composite the in-game cast, backdrops and monster frames
// with an isolated pose clock. All coordinates are relative to the stage.
(()=>{
 'use strict';
 const G=globalThis,TAU=2*Math.PI,clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>1-(1-clamp(t))**3;
 const ink='#170e0b',paper='#fff5cb',gold='#ffce67',red='#ff5e36',blue='#8fefff',mint='#a5fc94';
 const tones=[red,gold,blue,'#e2cdff','#ffa053',mint,'#ff93a1','#95fcca','#f2baff',blue],backs=new Map();
 function stage(hero){
  const name=['z0a','z1b','z2a','z2b','z1a','z3a','z0b','z1b','z3b','z2b'][hero];
  if(!backs.has(name)){const im=new Image();im.src='assets/ban71/'+name+'.webp';backs.set(name,im)}
  return backs.get(name);
 }
 G.QPhim1438=(canvas,q,refresh)=>{
  const c=canvas.getContext('2d'),{hero:i,action,tag,consequence:effect,marked,targets}=q;
  const bg=stage(i),hue=tones[i],actor20={};
  if(!bg.complete)bg.onload=refresh;
  const combo=action==='combo',hurt=action==='hurt'||action==='fatal',kill=action==='kill',duy=!i&&(action==='u'||combo);
  const near=q.range==='near'||hurt,charge=action==='dash'||duy,flurry=action==='burst'||action==='ult';
  const n=flurry?q.count:1,hit=combo?.64:hurt?.51:flurry?.61:.44,first=combo?.29:hurt?.28:flurry?.21:hit;
  const summon=action==='summon'||marked==='pet',self=['heal','revive','guard','shield','haste','cooldown','energy','dodge'].includes(effect)||action==='q';
  function oval(x,y,w,h,fill,stroke='',weight=2){
   c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
   if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=weight;c.strokeStyle=stroke;c.stroke()}
  }
  function path(a,color,width=0){
   c.beginPath();c.moveTo(a[0],a[1]);for(let j=2;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);
   if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}else{c.closePath();c.fillStyle=color;c.fill()}
  }
  function label(x,y,s,col=paper,sz=29){
   c.save();c.font=sz+'px VietMoc16,BangDo444,sans-serif';c.textAlign='center';c.textBaseline='middle';
   c.lineWidth=6;c.strokeStyle=ink;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y);c.restore()
  }
  function star(x,y,r,col,a=0){
   c.save();c.translate(x,y);c.rotate(a);
   path([0,-r,r*.18,-r*.18,r*.85,0,r*.16,r*.18,0,r,-r*.18,r*.18,-r*.85,0,-r*.18,-r*.18],col);c.restore()
  }
  function scatter(x,y,phase,col,size=1){
   if(phase<0||phase>=1)return;
   c.save();c.translate(x,y);c.scale(size,size);c.globalAlpha*=1-clamp((phase-.47)/.53);
   for(let j=0;j<19;j++){
    c.rotate(2.4);
    const d=7+ease(phase)*(22+j*3),l=(1-phase)*(13+(j%5)*8);
    path([d,0,d+l,-2,d+l+6,0,d+l,2],j%3?col:paper);
   }
   star(0,0,42*(1-phase)**3,paper,.2);c.restore();
  }
  function beast(k,x,y,h,t,alpha=1,face=1){
   const im=G.Q14Beasts?.frame(k,8+Math.floor(t*19)%24);
   c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(face,1);
   oval(0,0,h*.53,h*.08,'#0a0709b8');
   if(im)c.drawImage(im,-h*.91,-h*1.32,h*1.82,h*1.55);
   c.restore()
  }
  function hero(x,y,h,t,pose,k,evo,still){
   c.save();
   if(i>=8){
    G.QEpicDraw(c,i===8?(evo?'an':'uni'):(evo?'spirit':'slime'),Math.floor(k*5.99),x,y,1,h*(i===9&&!evo?.74:1));
   }else if((i===6||i===7)&&G.Q27Art?.canAnimate(i,false)){
    const use=pose!=='idle'&&pose!=='hit';
    G.Q27Art.puppet(c,i,x,y,h*(i===6?.72:.91)/(i===6?G.Q27Scale.hong:G.Q27Scale.body),1,false,tag==='air',1,
     {t,action:use?(action==='i'?'i':action==='u'?'u':'j'):'',flash:use?Math.sin(k*Math.PI):0,beat:k,power:+evo,bite:+evo,hurt:pose==='hit'?1:0});
   }else{
    c.translate(x,y);
    const ok=i<6&&G.Q73Rig.draw(c,{i,skin:'original',poseOnly:true,actor20,face:1,evo,move:pose,time:t,cycle:(t*1.9)%1,step:0,progress:k,height:h,span:h,still});
    if(!ok){
     const im=assets[chars[i][evo?'evo':'normal']];
     if(im?.naturalWidth){const w=im.naturalWidth*h/im.naturalHeight;c.drawImage(im,-w/2,-h,w,h)}
    }
   }
   c.restore()
  }
  function frost(x,y,r){
   c.save();c.translate(x,y);c.scale(r,r);
   for(let j=-2;j<=2;j++){
    const dx=j*13,dy=-86+Math.abs(j)*17;
    path([dx-13,-3,dx-17,dy*.59,dx*1.63,dy,dx+9,dy*.67,dx+16,-5,dx,2],'#61dfff88');
    path([dx-12,-8,dx-17,dy*.59,dx*1.63,dy,dx+9,dy*.67],paper,2);
    path([dx,-12,dx*1.63,dy,dx+6,dy*.57],'#c4fbffbb');
   }
   c.restore()
  }
  function badge(x,y,kind,t){
   c.save();c.translate(x,y);
   if(kind==='curse'){
    for(const f of [-1,1]){
     c.save();c.scale(f*(.83+.16*Math.cos(t*16)),1);
     path([0,3,8,-10,23,-15,18,0,9,4,15,9,8,14,1,6],ink);
     path([2,2,8,-7,20,-12,15,0,7,2,12,9,6,10],hue);c.restore()
    }
    star(0,0,10,paper)
   }else if(kind==='low'){
    path([-28,-4,28,-4,28,4,-28,4],ink);path([-26,-2,-17,-2,-17,2,-26,2],red)
   }else if(kind==='bite'){
    oval(0,0,18,18,'#521108',ink,5);oval(0,0,17,17,'',red,2);
    for(let j=0;j<10;j++){c.rotate(TAU/10);path([-5,-15,5,-15,0,j%2?-5:-9],paper)}
   }else{
    oval(0,0,14,14,'#150d09ac',hue,2);star(0,0,7,paper);
    for(let j=0;j<4;j++){c.rotate(TAU/4);path([0,9,0,20],gold,3)}
   }
   c.restore()
  }
  function ward(x,y,r,col){
   c.save();c.translate(x,y);c.scale(r,r);
   path([-38,-30,0,-49,38,-30,34,13,0,48,-34,13],col+'39');
   path([-38,-30,0,-49,38,-30,34,13,0,48,-34,13,-38,-30],col,3);
   path([0,-42,32,-26,26,12,0,40,12,7,13,-19],col+'88');star(0,0,15,paper);c.restore()
  }
  function bolt(x,y,tx,ty,k,col){
   if(k<0||k>1)return;
   c.save();c.translate(x+(tx-x)*k,y+(ty-y)*k);c.rotate(Math.atan2(ty-y,tx-x));
   path([-57,0,-3,-4,8,0,-3,4],col);path([-39,0,0,-2,7,0,0,2],paper);
   if(i===4)badge(0,0,'curse',k);
   else if(i===3||i===2||i===5)path([-28,0,-13,-6,6,0,-13,6],paper);
   else if(i===1)star(0,0,19,paper);
   else star(0,0,9,col,.6);
   c.restore()
  }
  function arc(x,y,k,col,f=1){
   if(k<0||k>=1)return;
   c.save();c.translate(x,y);c.scale(f,1);c.rotate(-.82+k*.55);c.globalAlpha*=1-k*k;
   c.beginPath();c.moveTo(-93,8);c.quadraticCurveTo(19,-33,92,4);c.quadraticCurveTo(15,-9,-93,8);c.fillStyle=col;c.fill();
   c.beginPath();c.moveTo(-79,5);c.quadraticCurveTo(22,-21,88,3);c.strokeStyle=paper;c.lineWidth=3;c.stroke();c.restore()
  }
  return (p,still,leap)=>{
   const w=canvas.width,h=canvas.height,s=Math.min(h/239,w/412),W=w/s,H=h/s;
   c.setTransform(s,0,0,s,0,0);c.globalAlpha=1;c.lineJoin='round';
   const t=p*3.25,post=p>=hit,dt=p-hit,beat=flurry?Math.round(clamp((p-first)/(hit-first))*(n-1)):0;
   const strike=flurry?first+beat*(hit-first)/(n-1):p<(first+hit)/2?first:hit;
   const d=p-strike,punch=still?0:Math.max(0,1-Math.abs(d-.012)*15),payoff=clamp(dt/.25);
   const follow=charge||!i&&!hurt&&action!=='q'?ease((p-first+.077)/.28):0;
   const zoom=1+.021*ease(p)+.039*punch+.055*follow;
   c.save();c.translate(W/2,H/2);c.scale(zoom,zoom);c.translate(-W/2,-H/2);
   if(bg.naturalWidth){
    const z=Math.max(W/bg.naturalWidth,H/bg.naturalHeight)*1.05;
    c.drawImage(bg,(W-bg.naturalWidth*z)*(.46+.04*p+.16*follow),(H-bg.naturalHeight*z)*.58,bg.naturalWidth*z,bg.naturalHeight*z)
   }else{c.fillStyle='#40261b';c.fillRect(0,0,W,H)}
   const sh=c.createLinearGradient(0,0,0,H);sh.addColorStop(0,'#090a0ce0');sh.addColorStop(.49,'#130e1345');sh.addColorStop(1,'#060505d8');
   c.fillStyle=sh;c.fillRect(0,0,W,H);
   for(let j=0;j<18;j++){const x=(j*137+t*9)%W,y=H-(j*61+t*21)%H;star(x,y,1+j%3,'#ffb75e99')}
   const y=H*.87,ht=Math.min(168,H*.565),cx=W*.5;
   const gap=Math.min(W*(near?.32:q.range==='far'||charge?.53:.423),near?171:348);
   const pan=(gap*.48-55)*follow;
   const start=cx-gap*.52-(targets>1?10:0)-pan,end=cx+gap*.48-(targets>1?56:0)-pan;
   const plunge=charge?(leap?clamp((p-first+.163)/.163):ease((p-first+.132)/.132)):!i&&!hurt&&action!=='q'?ease((p-hit+.11)/.11):0;
   const x=start+plunge*Math.max(0,end-121-start)+(hurt?-9:7)*punch+(effect==='dodge'?ease((p-.24)/.32)*65:0);
   const y0=y-(tag==='air'?33:0)-(charge?Math.sin(plunge*Math.PI)*(leap?51:11):0);
   const foeX=end+(hurt?-Math.max(0,end-start-87)*ease((p-.12)/.16)*(1-ease(dt/.19)):0)+13*punch+(post&&!hurt?15*payoff:0);
   const foeY=y-2-(kill?payoff*24:6*punch),midx=foeX-9,midy=foeY-50;
   const evo=!!q.form||action==='q'&&post;
   const clock=clamp(.4+d*(flurry?5.7:3.4)),moving=clock>0&&clock<1;
   const pose=!moving?'idle':hurt&&strike===first?'hit':action==='q'?'evolve':action==='ult'?'ult':(charge&&strike===first)||action==='u'||action==='i'||summon?'skill':'attack';
   const hot=effect==='heal'||effect==='revive'?mint:effect==='energy'||effect==='cooldown'?blue:hue;
   const a=post?Math.min(.7,dt*4):0;
   if(punch>.01){
    c.save();c.globalAlpha=.34*punch;c.translate(hurt&&strike===first?x:midx,midy);
    for(let j=0;j<26;j++){c.rotate(2.4);path([61+j%5*11,0,W,-6,W,6],j%2?ink:hue)}c.restore()
   }
   if(tag==='film'){for(let j=0;j<2;j++){
    const top=j?H-17:0;path([0,top,W,top,W,top+17,0,top+17],ink);
    for(let f=-1;f<W/23+1;f++) {c.fillStyle='#e5cb8d';c.fillRect(23*f+t*32%23,top+4,11,8)}
   }}
   if(tag==='moon'&&p>.19){oval(cx,72,35,35,'#ffe0f4',ink,3);oval(cx+11,63,30,30,'#342037')}
   if(tag==='chair'&&p>.24){
    const X=x+59;
    path([X-15,y,X-15,y-66,X+21,y-66,X+21,y],ink,7);path([X-15,y-66,X-15,y-31,X+21,y-31,X+21,y],gold,4);
    path([X-15,y-62,X+20,y-62,X+20,y-50,X-15,y-50],'#a74032')
   }
   for(let j=1;j<targets;j++){
    const tx=end+90-(j-1)*13,ty=y-61+(j-1)*81;
    beast(j===1?'bat':'hoa',tx,ty,72,t);
    const u=(dt-.02*j)/.1;
    if(u>0){
     bolt(midx,midy,tx,ty-30,u,hue);scatter(tx,ty-27,u*.48-.46,hue,.64);
     if(u>=1){
      if(tag==='ice')frost(tx,ty,.76);
      else if(effect==='spread'||tag==='photo')badge(tx,ty-58,tag,t);
      else if(effect==='stun')star(tx,ty-64,11,gold,t*4);
      else if(effect==='chain'||tag==='reflect')arc(tx,ty-25,.5,hue)
     }
    }
   }
   beast('pounce',foeX,foeY,110,t,kill?1-.94*payoff:1);
   if(kill&&post)scatter(midx,midy,a,red);
   if(marked==='ice'&&(!post||payoff<.5))frost(foeX,foeY,1.16);
   if(['mark','low','curse'].includes(marked)&&(!kill||!post))badge(foeX,foeY-94,marked,t);
   if(summon&&(p>.22||marked==='pet')){
    const px=x+41+Math.max(0,foeX-x-110)*ease((p-.26)/.24);
    beast(i===4?'hoa':'bat',px,y-6,67,t,1,-1);oval(px,y-7,42,8,'',hue,2)
   }
   function skillLayer(layer){
    if(!duy||p<first-.163||p>=first+.19)return;
    G.QNo1438.draw(c,+leap,.44+(p-first)*2.68,{x:end,y,fromX:start,fromY:y,actorX:x,actorY:y0,scale:ht/86,still:still&&post,layer});
   }
   skillLayer('back');
   oval(x,y,ht*.38,ht*.065,'#0a070ac9');
   if(post&&(self||evo||tag==='fire'))for(let j=0;j<3;j++)oval(x,y-j*9,48+j*7,12,'',hot+'ad',2);
   c.save();
   if((marked==='veil'&&!post)||(tag==='veil'&&post)||effect==='dodge'&&post)c.globalAlpha=.57;
   hero(x,y0,ht*(i===6&&evo?.79:1),t,pose,clock,evo,still);c.restore();
   skillLayer('front');
   if(marked==='fang'){
    for(let j=0;j<(post&&action==='i'?0:post&&hurt?2:3);j++)star(x-48+j*14,y-118,9,mint)
   }
   if(combo&&p>=first)badge(foeX,foeY-92,'bite',t);
   if(hurt&&p>first-.04&&p<first+.17){
    arc(x+15,y-69,(p-first+.04)/.21,red,-1);scatter(x+16,y-64,(p-first)/.13,red);
    if(action==='fatal')label(x-41,y-98,'0 HP',red,23)
   }
   if(marked==='shield'&&!post||post&&(effect==='guard'||effect==='shield'||effect==='revive'))ward(x+22,y-59,1,hot);
   if(!hurt&&!duy&&!summon&&action!=='q'||combo&&strike===hit||hurt&&effect==='counter'&&strike===hit){
    if(!i&&tag!=='spike')arc(midx,midy,(d+.04)/.24,hue);
    else if(tag==='meteor'){
     for(let j=0;j<(action==='ult'?1:q.count);j++){
      const k=clamp((d+.141-j*.022)/.143);
      if(k>0&&k<1){const dx=midx+32-j*35+(1-k)*111,dy=-48+(midy+48)*k;path([dx-8,dy,dx+91,dy-105,dx+8,dy+8],gold);star(dx,dy,32,blue,t)}
     }
    }else if(tag!=='spike'){
     bolt(x+25,y0-73,midx,midy,(d+.114)/.114,hue);
     if(tag==='reflect'||tag==='knife'&&hurt)bolt(x+19,y0-55,midx,midy+14,(d+.13)/.13,hue);
     if(i===1&&d>-.06&&d<.05){star(x+37,y-80,36,paper,t);path([x+34,y-80,foeX+49,y-141,foeX+49,y-14],'#fff6d54a')}
    }
   }
   if(tag==='music'&&p>.2){for(let j=0;j<3;j++)oval(x,y-54,58+j*17,51+j*13,'',hue+'8c',2)}
   if(d>=0&&(!hurt||strike===hit)&&action!=='q')scatter(midx,midy,d/.17,hue);
   if(post){
    if(action==='q'||self)scatter(x,y-71,a,hot,.91);
    if(tag==='spike'){
     for(let j=0;j<6;j++){
      const dx=x+28+j*21,dy=y-6;
      path([dx-16,dy,dx+39,dy-56-j*8,dx+8,dy],ink);path([dx-10,dy-3,dx+34,dy-50-j*8,dx+4,dy-3],red);
      path([dx-10,dy-3,dx+34,dy-50-j*8,dx-3,dy-10],paper)
     }
    }
    if(tag==='bind'){for(let j=0;j<3;j++)oval(foeX,y-16-j*18,59,14,'',mint,3)}
    if(effect==='freeze')frost(foeX,foeY,1.16);
    if(effect==='stun')for(let j=0;j<3;j++)star(foeX+Math.sin(t*6+j*2)*33,foeY-96+Math.cos(t*6+j*2)*7,9,gold,t+j);
    if(effect==='dot'||tag==='curse'&&hurt){
     for(let j=0;j<7;j++){
      const dy=(dt*219+j*29)%83,dx=foeX+Math.sin(j*7+dy*.02)*40;
      if(tag==='poison')oval(dx,foeY-dy,6,6,'#5ae44c99',mint,1.8);
      else path([dx,foeY-dy-22,dx+5,foeY-dy,dx,foeY-dy+5,dx-5,foeY-dy],tag==='bleed'?red:gold)
     }
    }
    if(combo||effect==='heal'||effect==='revive'||effect==='spread'&&tag!=='ice'){
     for(let j=0;j<4;j++){
      const dx=x+(j%2?1:-1)*(35+j*7),dy=y-13-(dt*96+j*31)%83;
      path([dx,dy-6,dx,dy+6],mint,4);path([dx-6,dy,dx+6,dy],mint,4)
     }
     if(combo)label(x-53,y-99,'+2%',mint,27)
    }
    if(effect==='cooldown'||effect==='haste'){
     const X=x-50,Y=y-57;oval(X,Y,17,17,'#14211fcc',hot,2);
     path([X,Y-11,X,Y,X+10*Math.cos(t*7),Y+10*Math.sin(t*7)],paper,2)
    }
    if(effect==='execute'||tag==='film'){arc(midx,midy,.35,red);arc(midx,midy,.35,paper,-1)}
    const tx=self?x:summon?x+74:foeX;
    const labelY=self?y-(tag==='jaw'?133:ht+14):foeY-(combo||effect==='stun'||marked==='mark'?128:103)-8*payoff;
    label(Math.min(W-107,Math.max(70,tx)),Math.max(64,labelY),q.amount,self?hot:gold,30)
   }
   c.restore();
   return post;
  }
 };
})();
