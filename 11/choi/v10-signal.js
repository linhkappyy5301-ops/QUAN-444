// Kênh 444. The radio loses a few rows when the carrier dips.
// This lives only inside the projected portrait. No scene-wide flashes,
// camera movement, timers, global pseudo-random state or pixel readbacks.
(()=>{
 'use strict';
 const {sin,PI,abs,floor}=Math;
 const dips = [
   // time, half duration, attenuation, affected raster lines
   [.69,.118,.40,[[23,3,4],[61,2,-3],[78,5,2]]],
   [.901,.092,.18,[[34,2,-4],[93,1,3]]],
   [2.54,.158,.29,[[13,2,-3],[35,5,3],[84,3,-5]]],
   [4.205,.102,.39,[[25,4,3],[60,2,-3],[83,3,3],[96,1,-4]]],
   [4.455,.090,.13,[[30,2,-3],[62,2,5]]],
   [5.41,.095,.18,[[83,2,-3],[94,4,4]]]
 ];
 function draw(g,image,time,still=false){
   const t=still?0:time%6;
   if(!image)return;
   const u=114; // nominal portrait raster
   g.save();g.scale(1/u,1/u);
   const base=g.globalAlpha,block=dips.find(([at,d])=>abs(t-at)<d);
   const fuzz=block?(.5+.5*Math.cos((t-block[0])*PI/block[1])):0;
   const pulse=still?0:(.022*sin(4*PI*t)+.013*sin(9*PI*t)+.009*sin(15*PI*t));
   g.globalAlpha=base*(.957+pulse-(block?block[2]*fuzz:0));
   // Always keep the original still intact. Only the simulated CRT loses
   // intensity, with a second delayed signal visible in a few isolated lines.
   g.drawImage(image,0,0,u,u);
   if(!still){
     const tick=floor(t*24),phase=tick%2?1:-1;
     g.globalCompositeOperation='lighter';
     if(block){
       for(const [row,high,offset] of block[3]){
         const y=row+(tick%3),dx=offset+(phase<0?0:Math.sign(offset));
         g.save();
         g.beginPath();g.rect(0,y,u,high);g.clip();
         g.globalAlpha=base*.63*fuzz;
         g.drawImage(image,dx,0,u,u);
         g.restore();
         g.globalAlpha=base*.42*fuzz;
         g.fillStyle='#8ff352';g.fillRect(offset>0?7:20,y+high,u-27,.36);
       }
     }
     // Thin traces, never a white-out. Keep interference clear of both eyes.
     for(let j=0;j<10;j++){
       const x=(31*j+tick*19)%109, y=(tick*13+j*33)%109;
       if(y>34&&y<72&&x>23&&x<90)continue;
       g.globalAlpha=base*(.12+fuzz*.38);
       g.fillStyle=j%2?'#b1e966':'#67c630';
       g.fillRect(x,y,1+(j+tick)%5,j%3?.25:.5);
     }
     const y=(t/3%1)*142-14;
     const glow=g.createLinearGradient(0,y-5,0,y+9);
     glow.addColorStop(0,'#132c0b00');glow.addColorStop(.32,'#67be3c36');
     glow.addColorStop(.39,'#84f85f4d');glow.addColorStop(1,'#10210500');
     g.globalAlpha=base*.47;
     g.fillStyle=glow;g.fillRect(0,y-5,u,14);
   }
   g.restore();
 }
 globalThis.V10Signal=Object.freeze({draw});
})();
