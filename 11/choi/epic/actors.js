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
   return puppet(c,formOf(o.i,o.evo),0,0,o.face,h,o.still?0:o.time||0,!o.still&&['walk','run','dash'].includes(o.move),o.alpha);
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
