// Each atlas cel shares a foot anchor. The torso stretches above it on takeoff.
(()=>{
 'use strict';
 const G=window,ours=i=>i===8||i===9;
 const forms=['uni','an','slime','spirit'],sheets={};
 const formOf=(i,evo)=>forms[(i-8)*2+Number(!!evo)];
 // The atlas and the stand-in plates have different transparent margins.
 // Normalize all poses to frame zero, keeping a fixed anchor through attacks.
 const cellHeight=[276,288,260],stillHeight=[268,280,266,292],sole=[296,298,285,331];
 function sheet(form){
  if(form==='spirit')return assets[chars[9].evo];
  if(!sheets[form]){
   const im=new Image();im.v10Inked=true;im.decoding='async';
   im.src='epic/'+form+'.webp';sheets[form]=im;
  }
  return sheets[form];
 }
 // The partner can appear in the first attack. Decode both pose sheets on entry.
 function warm(i){
  if(!ours(i))return;
  for(const im of [sheet(formOf(i,false)),sheet(formOf(i,true)),assets[chars[i].normal],assets[chars[i].evo]]){
   if(!im)continue;
   im.fetchPriority='high';
   if(!im.naturalWidth)im.decode?.().catch(()=>{});
  }
 }
 Q4.onEnter.push(()=>warm(active));
 function draw(c,form,frame,x,y,face,height){
  const im=sheet(form),n=forms.indexOf(form);
  const fallback=assets[chars[n<2?8:9][n%2?'evo':'normal']];
  c.save();
  try{
   c.translate(x,y);c.scale(face<0?-1:1,1);
   if(im?.naturalWidth&&n<3){
    const size=height*320/cellHeight[n];
    c.drawImage(im,frame%3*320,Math.floor(frame/3)*320,320,320,-size/2,-size*300/320,size,size);
   }else if(fallback?.naturalWidth){
    const k=height/stillHeight[n],w=fallback.naturalWidth*k;
    c.drawImage(fallback,-w/2,-sole[n]*k,w,fallback.naturalHeight*k);
   }else return false;
   return true;
  }finally{c.restore()}
 }
 G.QEpicDraw=draw;
 // Physically deform the approved slime cel, not a separate magic effect.
 // Native frame 0: shoulder A, wrist B. Cut only the original far arm;
 // the shoulder cap, chest sigil, face, horn and every other pixel stay intact.
 const A=[247,169],B=[263,191],baseAngle=Math.atan2(B[1]-A[1],B[0]-A[0]),baseLength=Math.hypot(B[0]-A[0],B[1]-A[1]);
 const armOutline=new Path2D('M239 159 L250 154 L264 162 L267 177 L264 183 L279 189 L294 205 L296 226 L288 249 L283 253 L284 266 L276 268 L269 252 L251 250 L242 239 L237 225 L237 206 L241 188 L239 175 Z');
 const cutout=new Path2D('M0 0 H320 V320 H0 Z M240 183 L255 177 L264 183 L279 189 L294 205 L296 226 L288 249 L283 253 L284 266 L276 268 L269 252 L251 250 L242 239 L237 225 L237 206 Z');
 const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 const armEnvelope=p=>smooth(p/.37)*(1-smooth((p-.48)/.48));
 function slimePunch(c,h,face,p,delta){
  const im=sheet('slime');if(!im?.naturalWidth)return false;
  const k=armEnvelope(p);if(k<.018)return draw(c,'slime',0,0,0,face,h);
  const scale=h/cellHeight[2],side=face<0?-1:1;
  // Target is the original hit point, transformed into the cel's space.
  const tx=Math.max(A[0]+34,160+side*delta[0]/scale),ty=300+(delta[1]-h*.43)/scale;
  const dx=tx-A[0],dy=ty-A[1],dist=Math.hypot(dx,dy),aim=Math.atan2(dy,dx);
  // Bound the drawn shoulder-to-wrist stretch in atlas space. This is a
  // visual silhouette limit only, independent of accepted target/range.
  // The original connected arm thickens rather than becoming a long rod.
  const reach=Math.min(148,Math.max(29,(dist-38)*.90));
  const angle=baseAngle+(aim-baseAngle)*k,len=baseLength+(reach-baseLength)*k;
  const stretch=len/baseLength;
  c.save();c.scale(side*scale,scale);c.translate(-160,-300);
  // Internal shoulder joint remains on the original inked body. The two
  // overlapping pieces share one joint, so the wrist cannot disconnect.
  const cel=()=>c.drawImage(im,0,0,320,320,0,0,320,320);
  c.save();c.clip(cutout,'evenodd');cel();c.restore();
  function piece(wrist,lo,hi,width=1){
   c.save();
   const src=wrist?B:A,distToJoint=wrist?len:0;
   c.translate(A[0]+Math.cos(angle)*distToJoint,A[1]+Math.sin(angle)*distToJoint);
   c.rotate(angle);if(!wrist)c.scale(stretch,width);c.rotate(-baseAngle);c.translate(-src[0],-src[1]);
   c.clip(armOutline);
   // Overlapping source strips retain the same pixels and longitudinal
   // alignment. Only transverse girth changes; original fist stays rigid.
   c.translate(A[0],A[1]);c.rotate(baseAngle);c.beginPath();
   c.rect(lo,-95,hi-lo,190);c.clip();c.rotate(-baseAngle);c.translate(-A[0],-A[1]);
   cel();c.restore();
  }
  // A soft mass at the upper arm and a taper into the wrist; the joint
  // returns to its atlas width. No procedural glow, outline or detached ball.
  piece(false,-45,2,1+.25*k);
  const strips=8;
  for(let i=0;i<strips;i++){
   const t=(i+.5)/strips,girth=1+k*(.35*(1-t)+1.55*Math.sin(Math.PI*t)**.8);
   piece(false,i*baseLength/strips-1.05,(i+1)*baseLength/strips+1.05,girth);
  }
  piece(false,baseLength-2,baseLength+5,1+.10*k);
  piece(true,baseLength-5,baseLength+120);
  c.restore();return true;
 }

 function pose(form,key,p){
  const seq=form==='slime'?(key==='l'||key==='u'?[1,2,3,4,4,3,2,5]:[1,2,2,5]):
   form==='an'?(key==='i'?[0,1,1,2,5]:key==='l'?[0,0,1,2,2,5]:[2,3,4,4,5]):
   key==='l'?[1,2,3,4,4,4,5]:[1,2,3,4,5];
  return seq[Math.min(seq.length-1,Math.floor(seq.length*p))];
 }
 function puppet(c,form,x,y,face,h,t,moving,alpha,s){
  const key=s?.action,p=s?.progress||0,goo=form==='slime',float=form==='spirit';
  // The cutaway is an echo. Retain a visible, controllable body at the real position.
  if(key==='l'&&form==='an'&&p>.24&&p<.80)alpha=(alpha??1)*.74;
  const motion=G.QEpicFight?.quiet?.()?0:1,phase=t*(moving?13:3.6);
  const wave=Math.sin(phase)*motion,step=moving?Math.abs(wave):0;
  const stretch=(goo?.041:.015)*wave+step*(goo?.08:.027);
  const frame=key?pose(form,key,p):goo&&moving&&wave<-.55?1:0;
  c.save();
  try{
   c.globalAlpha*=alpha??1;
   c.translate(x,y);
   if(s?.id===9&&G.QMolt(c,s,face,!motion,sheet('spirit')))return true;
   c.translate(0,-(float?10+wave*4:step*h*.065));
   if(float&&sheet('spirit')?.naturalWidth){
    G.QAlienRig(c,sheet('spirit'),s?.t??t,key||'',p,face,h,!motion);
    return true;
   }
   if(goo&&key==='j'&&s?.arm){
    const from=pr(player.x,player.y,player.z||0),to=pr(s.arm.x,s.arm.y,s.arm.z||0);
    const fixedFace=s.arm.face;
    if(slimePunch(c,h,fixedFace,p,[to[0]-from[0],to[1]-from[1]]))return true;
   }
   c.transform(1-stretch*.85,0,(face<0?1:-1)*motion*(moving?.082:.008*wave),1+stretch,0,0);
   if(float){
    c.strokeStyle='#72f7e9';c.lineWidth=1.3;
    c.beginPath();c.ellipse(0,0,h*.33,5,0,0,Math.PI*2);c.stroke();
    if(key){c.shadowBlur=9;c.shadowColor='#c684ff'}
   }
   return draw(c,form,frame,0,0,face,h);
  }finally{c.restore()}
 }
 const rig=G.Q73Rig;
 if(rig){
  const old=rig.draw;
  rig.draw=function(c,o){
   if(!ours(o?.i))return old.apply(this,arguments);
   const h=(o.height||75)*G.QEpicHeight(o.i,o.evo)/75;
   if(o.i===9&&!o.evo&&o.move==='attack'&&Number.isFinite(o.progress)){
    c.save();c.globalAlpha*=o.alpha??1;
    const face=o.face<0?-1:1,ok=slimePunch(c,h,face,o.progress,[face*h*1.25,0]);c.restore();if(ok)return true;
   }
   // Pose-only callers (wardrobe, practice preview, field camera) share the
   // approved action cels. Do not borrow live combat state or invent effects.
   const action={attack:'j',skill:'u',ult:'l',support:'u',evolve:'q'}[o.move];
   const t=o.still?0:o.time||0;
   const progress=Math.max(0,Math.min(1,Number.isFinite(o.progress)?o.progress:0));
   const preview=action?{action,progress,t}:undefined;
   return puppet(c,formOf(o.i,o.evo),0,0,o.face,h,t,!o.still&&['walk','run','dash'].includes(o.move),o.alpha,preview);
  }
 }
 const original=actor57;
 actor57=function(i,o,t,q,pose,h,moving,alpha,isPlayer){
  if(!ours(i))return original.apply(this,arguments);
  if(i===8&&!sheets.an||i===9&&!sheets.slime)warm(i);
  const leader=isPlayer&&o===player&&i===active;
  const s=leader?G.QEpicFight?.state:null;
  const form=s?.form||formOf(i,leader?over>0:pose===chars[i].evo);
  return puppet(ctx,form,q[0],q[1],o.face,G.QEpicHeight(i,form==='an'||form==='spirit'),s?.t??t,moving,alpha,s);
 };
})();
