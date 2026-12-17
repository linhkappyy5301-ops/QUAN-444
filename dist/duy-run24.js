// Quái! Lê Duy • duy-run.png, 552 × 613. Local coordinates, positive X forward.
// One cycle is two contacts. Pelvis translation and perspective belong to actor57.
(()=>{
 'use strict';
 // Masks overlap beneath armour, the belt and boot cuffs to cover joint rotations.
 const scarf=[0,192,174,192,232,232,206,253,183,298,147,311,95,365,0,380];
 const skull=[164,0,552,0,552,311,405,311,373,302,324,276,276,245,230,230,211,211,173,199];
 const farArm=[329,327,375,339,394,331,414,308,478,308,478,408,351,412,329,382];
 const chest=[229,237,290,239,425,287,390,332,377,344,372,355,335,394,316,441,263,461,225,447,191,380,209,355,178,333,184,295];
 const arm=[137,335,185,296,213,271,236,306,223,351,195,358,168,377,136,362];
 const gauntlet=[78,369,111,333,155,314,176,314,201,348,161,405,161,431,87,436];
 const plate=[168,268,194,244,223,233,253,238,273,254,288,288,280,316,261,332,220,340,185,329,165,299];
 const farLeg=[250,402,282,399,325,413,356,443,343,474,331,476,296,493,246,470];
 const nearLeg=[198,397,263,408,275,438,253,480,226,514,193,522,170,505,171,478,161,413];
 const shank=[309,467,322,457,365,466,381,517,350,536,316,541,281,516,287,487];
 const shoe=[304,530,339,496,379,505,397,513,418,502,463,521,466,613,324,613];
 const pad=[311,460,319,438,337,430,360,439,375,453,374,482,344,488,316,479];
 // Contact, passing, toe-off, heel recovery, drive and reach. Ankle X is
 // relative to each hip. Stance travels backwards at the speed of the road.
 const keys=[
  [0,94,534,-.33],[.07,57,545,0],[.2,-11,545,0],[.27,-49,532,.25],
  [.34,-87,503,.52],[.425,-121,461,.92],[.5,-131,433,1.32],
  [.58,-113,430,1.39],[.66,-70,452,1.29],[.73,-8,472,.91],
  [.81,56,473,.18],[.89,106,487,-.24],[.94,117,510,-.37],[1,94,534,-.33]
 ];
 globalThis.duyRun24=function(ctx,im,phase,sprint=0,dash=false,glow){
  // Near foot is the first plant in both forms.
  const u=(phase%1+1.5)%1,a=2*Math.PI*u,beat=Math.sin(2*a-.65);
  function part(mask,x=0,y=0,r=0,X=x,Y=y){
   ctx.save();ctx.translate(X,Y);ctx.rotate(r);ctx.translate(-x,-y);
   ctx.beginPath();ctx.moveTo(mask[0],mask[1]);
   for(let i=2;i<mask.length;i+=2)ctx.lineTo(mask[i],mask[i+1]);
   ctx.closePath();ctx.clip();ctx.drawImage(im,0,0);ctx.restore();
  }
  function leg(t,near){
   const hx=near?225:274,hy=413;
   let i=1;while(t>keys[i][0])i++;
   const l=keys[i-1],r=keys[i],k=(t-l[0])/(r[0]-l[0]);
   const x=(l[1]+(r[1]-l[1])*k)*(.57+.5*sprint);
   let y=545+(l[2]+(r[2]-l[2])*k-545)*(.48+.52*sprint)-hy;
   const toe=l[3]+(r[3]-l[3])*k;
   // Ground plane for the boot's rounded heel, sole and toe.
   const c=Math.cos(.566+toe),s=Math.sin(.566+toe);
   y=Math.min(y,613-hy-Math.max(-9*s+82*c,5*s+82*c,93*s+30*c,104*s+18*c));
   // Two-link inverse kinematics, with the knee always leading the ankle.
   const d=Math.hypot(x,y),axis=Math.atan2(y,x);
   const thigh=axis-Math.acos(Math.min(1,(d*d+95*95-81*81)/(190*d)));
   const kx=hx+95*Math.cos(thigh),ky=hy+95*Math.sin(thigh);
   const calf=Math.atan2(hy+y-ky,hx+x-kx)-1.4;
   part(shank,341,461,calf,kx,ky);
   part(shoe,353,528,.566+toe,hx+x,hy+y);
   if(near)part(nearLeg,225,413,thigh-1.85);
   else part(farLeg,274,413,thigh-.62);
   part(pad,341,461,calf*.45,kx,ky);
  }
  const swing=dash?0:.5+.5*Math.cos(a+.57);
  part(scarf,210,248,.08+.105*beat+.064*Math.cos(a)+.09*sprint+(dash ? .13 : 0));
  part(farArm,347,346,dash ? -.12 : (.75+1.45*sprint)*swing-.12,344,339-21*swing);
  leg(dash ? .887 : u,false);
  part(chest);
  leg(dash ? .405 : (u+.5)%1,true);
  const nod=.035*beat+(dash ? .06 : 0);
  part(skull,312,259,nod);
  if(glow){
   ctx.save();ctx.translate(312,259);ctx.rotate(nod);
   glow(ctx,60,-62,23+6*beat+8*sprint+(dash?22:0));ctx.restore();
  }
  const arc=.08-(.75+1.45*sprint)*swing;
  part(arm,217,298,arc);
  const co=Math.cos(arc),si=Math.sin(arc);
  part(gauntlet,167,338,arc-.48*swing,217-50*co-40*si,298-50*si+40*co);
  part(plate,220,294,.12-.29*swing);
 };
})();
