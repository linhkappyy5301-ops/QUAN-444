// Caller owns movement and world projection. Return to idle when the action ends.
export function drawPet(ctx,image,m,{x,y,heroHeightPx,face=1,mode='idle',elapsedMs=0,reduce=false}){
 let clip=m.clips[mode+(face<0?'_L':'_R')],t=Math.max(0,elapsedMs),j=0;
 if(!clip)throw Error('Unknown mode '+mode);
 const span=clip.durationsMs.reduce((a,b)=>a+b,0);
 if(clip.loop)t%=span;
 else if(t>=span){clip=m.clips[face<0?'idle_L':'idle_R'];t=0}
 if(reduce)t=clip.loop?0:300;
 while(j<clip.frames.length-1&&t>=clip.durationsMs[j])t-=clip.durationsMs[j++];
 const i=clip.frames[j],k=m.heightRatio*heroHeightPx/m.referenceHeight,[w,h]=m.cell,[u,v]=m.anchor;
 ctx.drawImage(image,i%m.columns*w,Math.floor(i/m.columns)*h,w,h,x-u*k,y-v*k,w*k,h*k);
 return i
}
