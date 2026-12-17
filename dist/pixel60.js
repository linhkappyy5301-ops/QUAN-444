// Short in-engine vignettes. Coordinates are relative to the centre of the stage.
// Expressions and camera cuts run on the same 24 Hz grid as combat.
(()=>{
 'use strict';
 const G=globalThis, cache=new Map(),cl=x=>Math.min(1,Math.max(0,x));
 const length=id=>[3.5,4.8,4.8,5,5.4,4.9,4.8,6][id];
 const ease=x=>cl(x)**2*(3-2*cl(x));
 function image(src){
  if(!cache.has(src)){let im=new Image();im.src='assets/'+src+'.webp';cache.set(src,im)}
  return cache.get(src)
 }
 const ok=im=>!!im?.naturalWidth&&im.complete!==false;
 function draw(canvas,id,time,good=false){
  const c=canvas.getContext('2d'),aspect=(canvas.clientWidth||640)/(canvas.clientHeight||360);
  const w=Math.round(Math.max(324,Math.min(860,aspect*288))),h=Math.round(w/aspect);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const still=!!G.Q4J?.state?.reduce,t=still?Math.floor(time*2)/2:time,u=cl(t/length(id));
  const x=w/2|0,y=Math.round(h*.54+46),turn=ease((u-.27)/.27),after=u>.53;
  const tone=['#ee8d55','#ff5c36','#5af9d8','#fa9b41','#86cbff','#e67757','#f65f44',good?'#9bf2eb':'#fefbee'][id];
  function rect(x,y,w,h,ink){c.fillStyle=ink;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
  function sprite(im,x,y,H,face=1){
   if(!ok(im))return;
   const W=Math.round(im.naturalWidth/im.naturalHeight*H);
   c.save();c.translate(Math.round(x),Math.round(y));c.scale(face,1);c.drawImage(im,-(W>>1),-H,W,H);c.restore();
  }
  function glow(x,y,r){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,tone+'af');g.addColorStop(.42,tone+'33');g.addColorStop(1,tone+'00');
   rect(x-r,y-r,r*2,r*2,g)
  }
  function floor(x,y,r){c.fillStyle='#06070bcc';c.beginPath();c.ellipse(x,y,r,5,0,0,7);c.fill()}
  function letters(s,x,y,ink,size=12){
   c.font='bold '+size+'px "Hem444Panel",sans-serif';c.textAlign='center';
   c.fillStyle=ink;c.fillText(s,x,y);
  }
  function civilian(ix,x,y,alpha){
   const actor=G.Q444_SAIGON_PACK.actors[ix],m=actor.motion,im=image(m.asset.slice(7,-5));if(!ok(im))return;
   const state=m.states.walk,f=Math.floor(t*6+ix)%state.frames,scale=61/m.contentHeight;
   c.save();c.globalAlpha=cl(alpha);c.translate(Math.round(x),y);c.scale(scale,scale);
   c.drawImage(im,f*m.frameWidth,m.frameHeight*state.row,m.frameWidth,m.frameHeight,-m.anchorPx[0],-m.anchorPx[1],m.frameWidth,m.frameHeight);c.restore();
  }
  function team(i,x,y,face){
   const walk=u<.25&&!still,settle=ease(u*4),a=cl((u-.15)*3);
   x-=face*30*(1-settle);
   const height=[78,72,75][i];floor(x,y,19);
   c.save();c.translate(Math.round(x),Math.round(y));let painted=false;
   if(i===0)painted=G.Duy24.paint(c,{move:walk?'run':'idle',time:t,cycle:t*1.2,face,height});
   else if(!walk&&i===1&&a<1)painted=G.Q60Pose.draw(c,{i,evo:false,skin:'original',height,face,alpha:1,progress:a,step:0,t,duration:14/24});
   else if(walk){
    const sheet=image('motion/'+(i===1?'dung':'linh')+'-run57');
    if(ok(sheet)){
     const f=Math.floor(t*6)%4,size=height*1.055,[ax,ay]=soles57[i][f];
     c.scale(face,1);c.drawImage(sheet,f%2*256,(f>>1)*256,256,256,-size*ax,-size*ay,size,size);painted=true;
    }
   }
   if(!painted){const idle=i?image('motion/'+(i===1?'dung':'linh')+'-idle'):null;sprite(ok(idle)?idle:assets[['human-idle','dung-new','linh-new'][i]],0,0,height,face)}
   c.restore()
  }
  function chair(x,y){
   rect(x-12,y-27,4,27,'#a05a33');rect(x+7,y-27,4,27,'#ad6741');rect(x-13,y-27,25,7,'#de9459');rect(x-14,y-13,28,5,'#ffbe79');rect(x-14,y-8,28,2,'#713726')
  }
  function cassette(x,y){
   rect(x-31,y-18,62,36,'#110f19');rect(x-29,y-16,58,32,'#6c5544');rect(x-27,y-14,54,22,'#f1d899');rect(x-27,y-2,54,5,'#d14c36');rect(x-19,y-8,38,13,'#160e16');
   for(const d of [-12,12]){rect(x+d-4,y-6,8,8,'#eee0c2');rect(x+d-2,y-4,4,4,'#191923')}
  }
  const backdrop=image(['city','hem/district-1','hem/district-0','city','sewer','hem/district-1','hem/district-2','city'][id]);
  const sign=after&&id===6?'BAN GIẢI TỎA':'BAN ĐIỀU PHỐI';
  const zoom=still?1:1+.07*u+(id===1&&after?.09:0);
  c.save();c.imageSmoothingEnabled=false;rect(0,0,w,h,'#0a101a');
  if(ok(backdrop)){
   const k=Math.max(w/backdrop.naturalWidth,h/backdrop.naturalHeight)*(1.07+.02*u);
   const bw=backdrop.naturalWidth*k,bh=backdrop.naturalHeight*k;
   c.drawImage(backdrop,(w-bw)*(.5+.05*u),(h-bh)*.5,bw,bh)
  }
  rect(0,0,w,h,'#090f1e70');const fog=c.createLinearGradient(0,y-75,0,h);
  fog.addColorStop(0,'#090d1000');fog.addColorStop(.52,'#070d15b8');fog.addColorStop(1,'#04070aff');rect(0,y-75,w,h,fog);
  for(let j=0;j<58;j++)rect((j*153.7)%w,y-24+j*j%69,j%14+2,1,j%3?tone+'33':'#a2bdbf33');
  c.translate(x,y);c.scale(zoom,zoom);glow(12,-55,96);
  if(id===4||id===7&&!after){sprite(assets.boss,20,-40,142,1);glow(18,-99,45)}
  if(id===2||id===4||id===7){
   for(let j=0;j<4;j++){
    const alpha=id===7?(good?turn:1-turn):id===2?1-ease((u-.29-j*.09)*6):ease((u-.27-j*.08)*5);
    civilian([0,1,3,4][j],-110+j*65+Math.sin(t*.8+j)*12,-39,alpha)
   }
  }
  if(id===3)sprite(image('saigon444/props/banh-mi'),154,-18,69);
  if(id===6){
   rect(-74,-140,148,27,'#25141a');rect(-73,-139,146,1,tone);letters(sign,0,-121,after?tone:'#ffedce',15);
   if(after)for(let j=0;j<7;j++)rect(j*18-60,-116+(u-.53)*(130+j*35),5,3,'#d69963ad');
  }
  // First shot establishes who is present. The evidence changes in the same space.
  team(0,-105,2,1);team(2,108,4,-1);team(1,-60,16,1);
  c.save();c.translate(16,-46+Math.round(2*Math.sin(t*3)));
  if(id===0||id===2){
   rect(-27,-17,54,34,'#111522');rect(-25,-15,50,30,'#714637');rect(-21,-10,23,21,'#20181c');
   for(let j=-8;j<11;j+=3)rect(-19,j,19,1,'#a76951');
   rect(6,-9,13,5,tone);rect(7,2,8,8,'#e3ab73');
   for(let j=0;j<3;j++){const r=18+((j*15+t*25)%45);c.strokeStyle=tone;c.lineWidth=1;c.beginPath();c.arc(7,0,r,-.8,.75);c.stroke()}
   if(id===2){rect(-27,-57,54,19,'#10181e');letters(String(after?G.Q4S.pop():4444),0,-43,tone,14)}
  }else if(id===1){
   c.rotate(-.07);rect(-31,-42,62,76,'#f4e3bc');rect(-28,-39,56,58,'#211820');
   if(after)chair(0,4);else sprite(image('saigon444/monsters/ghe-mat-den'),0,11,43)
  }else if(id===3){
   for(let j=0;j<5;j++){c.save();c.translate((j-2)*(7+turn*8),-j*3+turn*Math.cos(j+4*t)*8);c.rotate((j-2)*turn*.2);
    if(after){rect(-9,-18,18,36,'#efd297');rect(-6,-12,12,24,'#b33d2c');rect(-4,-10,8,20,'#faba57')}
    else{c.fillStyle='#ffc662';c.beginPath();c.arc(0,0,11,0,7);c.fill();rect(-3,-3,6,6,'#6d3824')}c.restore()}
   if(after)glow(0,0,30);
  }else if(id===4){
   for(let j=0;j<5;j++){let a=j*1.26+u*3;c.save();c.translate(39*Math.cos(a),Math.sin(a)*20-turn*43);c.rotate(.78);rect(-5,-5,10,10,'#bcf4ff');rect(-5,-5,4,10,'#5184b3');c.restore()}
  }else if(id===5){
   rect(-42,-28,84,54,'#602e24');rect(-38,-26,76,47,'#ebce93');rect(-1,-26,2,47,'#754d32');
   for(let j=0;j<3;j++){const k=-19+13*j;rect(-33,k,24,2,'#57403c');rect(5,k,27,2,'#534044');if(u>.15+j*.10)rect(-35,k-1,30,4,'#bd3432')}
   if(after){rect(-25,-34,62,39,'#faf1d3');for(let j=0;j<3;j++)sprite(assets[['human-face','dung-face','linh-face'][j]],-13+j*19,-7,19)}
  }else if(id===6)cassette(0,0);
  else if(id===7){rect(-34,-14,68,27,'#131c21');letters(good&&u>.69?'04:45':'04:44',0,5,tone,17)}
  c.restore();
  if(!still&&id!==3&&u>.23&&u<.31)glow(-29,-28,Math.sin((u-.23)/.08*Math.PI)*46+.1);
  if(id===7&&!good&&after)rect(-w,-h,2*w,2*h,'rgba(255,255,248,'+(.85*ease((u-.52)*2))+')');
  c.restore();
  if(!still)for(let j=0;j<62;j++)rect((j*113-t*27+w)%w,(j*173+t*137)%h,1,4+j%5,'#baddff36');
  const bar=Math.round(h*(aspect<1?.12:.063));rect(0,0,w,bar,'#08090c');rect(0,h-bar,w,bar,'#08090c');
  rect(0,h-3,w*u,2,tone);
 }
 G.Q60Scene={draw,length};
})();
