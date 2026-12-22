// QUẬN 444 · Cây đa và bông giấy. Orthographic bake from tools/tan90.py.
(()=>{
 'use strict';
 const load=()=>globalThis.Q4SG?.img('assets/tan90.webp');
 // Use the same cache as other environments. The root is the projected
 // origin of the Blender mesh, above the tips of the foreground roots.
 function paint(ctx,x,y,height,variant=0){
  const atlas=load();
  if(!atlas || !(height>0))return false;
  const flower=variant===1, scale=height/(flower?207:220);
  const smooth=ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled=scale<.8;
  ctx.drawImage(atlas,flower?336:0,0,336,256,
    Math.round(x-168*scale),Math.round(y-228.5*scale),336*scale,256*scale);
  ctx.imageSmoothingEnabled=smooth;
  return true;
 }
 globalThis.Q90Tree=Object.freeze({paint});
 load();
})();
