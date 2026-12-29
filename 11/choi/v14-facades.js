// Quận 444 • woodcut elevations. Redistribute the original lot in projection,
// never touch collision, room layout, gameplay RNG, depth or clocks.
(()=>{
 'use strict';
 const G=globalThis,P=G.Q90Block;
 if(!P||G.Q14Front)return;
 const {PI,sin,cos,ceil,round,floor,max,min}=Math,T=PI*2;
 const K='#0d0b0a',coal='#211a16',bronze='#865134',rim='#c38846',gold='#e8af56',bone='#ffe7ae',rust='#af391f',wine='#59221d',sage='#70744a';
 const kinds={
  rap88A:['RẠP MA MỊ','stage'],rap88B:['VÉ ĐÊM','ticket'],
  lan88A:['LÒ LÂN','lion'],lan88B:['KHO TRỐNG','drum'],
  bong88A:['SÂN RỔ','hoop'],bong88B:['ĐỘI NHÀ','score'],
  da88A:['ĐÁ CÂY 444','ice'],da88B:['MÁY NÉN','freeze'],
  house:['','house'],'nha-pho':['','house'],chungcu:['NHÀ 444','home'],
  photo:['RỬA ẢNH','photo'],pawn:['CẦM ĐỒ','pawn'],radio:['RADIO 444','radio'],
  repair:['VÁ VỎ','repair'],'sua-xe':['SỬA XE','repair'],
  'bai-xe':['GIỮ XE','garage'],'chot-bao-ve':['VÉ','guard'],
  'com-tam':['CƠM TẤM','meal'],com:['CƠM SƯỜN','meal'],oc:['ỐC ĐÊM','snail'],'bep-than':['BẾP THAN','grill'],
  hall:['NHÀ LỒNG','hall'],stall:['SẠP ĐÊM','stall'],tower:['444','tower'],
  warehouse:['KHO 07','shed'],container:['444','box'],power:['TRẠM ĐIỆN','power'],pump:['TRẠM BƠM','pump'],cabinet:['CAO THẾ','fuse']
 };
 const tenants=[['TIỆM LỬA','grill'],['CÀ PHÊ','brew'],['TIỆM ẢNH','photo'],['CÁ KHÔ','stall'],['THUỐC','pills'],['MÌ GÕ','meal'],['HỚT TÓC','barber'],['','home']];
 const paintFor={stage:'#83261f',ticket:'#8f3224',ice:'#336373',freeze:'#375556',radio:'#59643a',power:'#73502c',pump:'#4d5840',stall:'#85311f',hall:'#a53f27',grill:'#913427',meal:'#8f3520',lion:'#ae301d',snail:'#546439',photo:'#305043',guard:'#8b591e',drum:'#73161a',barber:'#8d3424'};
 const has=k=>Object.prototype.hasOwnProperty.call(kinds,k);
 const stats={bakes:0,painted:0,failures:0};
 let models=new WeakMap();
 // Each lot is drawn once onto its own sheet. Ragged surfaces and shadows
 // follow the grain of the individual timber, not a global screen filter.
 function tools(c,seed){
  let n=(seed||414)>>>0;
  const r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,j=(v=1)=>(r()-.5)*2*v;
  c.lineJoin='round';c.lineCap='round';
  function art(p,f,w=0,s=K){
   if(f){c.fillStyle=f;c.fill(p)}
   if(w>0){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
  }
  function poly(a,f,w=1.2,s=K){
   const p=new Path2D();p.moveTo(a[0],a[1]);
   for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);
   if(f)p.closePath();art(p,f,w,s);return p;
  }
  const line=(x,y,u,v,s=K,w=1.4)=>poly([x,y,u,v],null,w,s);
  const path=(d,f,w=1.5,s=K)=>art(new Path2D(d),f,w,s);
  function disc(x,y,w,h,col,k=1.65,s=K){
   const p=new Path2D();p.ellipse(x,y,w,h,0,0,T);art(p,col,k,s)
  }
  function local(x,y,a,fn,sx=1,sy=sx){c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(sx,sy);fn();c.restore()}
  function glow(x,y,w,h,col,alpha){P.glow(c,x,y,w,h,col,alpha)}
  function nib(x,y,u,v,s=K,w=1.5){
   const dx=u-x,dy=v-y,len=Math.hypot(dx,dy)||1,vx=dy*w/len,vy=-dx*w/len;
   poly([x,y,x+dx*.38-vx*.56,y+dy*.38-vy*.56,u,v,x+dx*.17+vx*.5,y+dy*.17+vy*.5],s,0);
  }
  function hatch(x,y,w,h,d=1,step=3,s=K){
   if(w<=0||h<=0)return;
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
   const gap=Math.max(step*1.45,4);
   for(let i=0,k=0;i<w;i+=gap,k++){
    if(k%6>3)continue;
    const a=x+i,t=h*(.91-.14*(k%6));
    nib(a,y,a+d*t*.56,y+t,s,1.12)
   }
   c.restore()
  }
  function board(x,y,w,h,col,slant=0){
   const p=poly([x,y,x+w,y+slant,x+w,y+h+slant,x,y+h],col,2.3);
   c.save();c.clip(p);
   const vein=(a,b,f,k,t)=>nib(x+a*w,y+h*f+a*slant,x+b*w,y+h*f+b*slant,k,t);
   vein(.02,.86,.14,'#ffdc918a',1.65);
   if(h>6){
    vein(.12,.48,.69,'#27140980',1.3);vein(.58,.94,.48,'#30180c60',.95);
    if(w>25)for(const u of [.06,.94])disc(x+u*w,y+h*.54+u*slant,1.25,1.25,'#ba8452',.85);
   }
   c.restore()
  }
  function cog(x,y,R,reel=false){
   local(x,y,0,()=>{
    if(!reel)for(let i=0;i<12;i++)local(0,0,T*i/12,()=>poly([-3,-19,-3,-24,3,-24,3,-19],bronze,1));
    disc(0,0,20,20,reel?rim:bronze,2.6);disc(0,0,17,17,reel?'#c69659':coal,1.3);
    for(let i=0;i<6;i++)local(0,0,T*i/6,()=>{
     if(reel)disc(0,-11,3.9,4.6,K,.8);
     else poly([-2,-2,-3,-16,1,-16,3,-3],rim,1);
     nib(0,-18,9,-16,bone,1.4)
    });
    disc(0,0,5,5,rim,1.1);disc(0,0,2,2,K,0)
   },R/20)
  }
  function lamp(x,y,h,col=gold){
   line(x,y-3,x+j(1),y+h,K,1.55);
   local(x,y+h,j(.13),()=>{
    glow(0,0,31,36,col,.36);
    poly([-6,-6,0,-10,6,-7,4,6,0,9,-4,6],col,2.4);
    poly([-2,-5,2,-6,1,6,-1,5],bone,0);
    line(-7,-6,7,-7,K,2.8);line(-5,6,5,5,K,2);
    nib(0,7,1,14,K,2.2);
    glow(0,-1,11,14,col,.29)
   });
  }
  function patina(w,h,density=1){
   c.save();c.globalCompositeOperation='source-atop';
   const pat=c.createLinearGradient(0,0,w*.24,h);
   pat.addColorStop(0,'#ffcf7a19');pat.addColorStop(.46,'#1b180a00');pat.addColorStop(1,'#100c0c38');
   c.fillStyle=pat;c.fillRect(0,0,w,h)
   c.restore()
  }
  return {r,j,art,poly,line,path,disc,local,glow,nib,hatch,board,cog,lamp,patina}
 }
 function build(b,h,k,scale=1.5){
  const {w,d}=b,A=IX*IZOOM,B=IY*IZOOM,C=IZ*IZOOM;
  const code=(round(b.x||0)*1009+round(b.y||0)*43+(b.seed|0)*17+533)>>>0;
  let [label,trade]=kinds[k];
  if(trade==='house')[label,trade]=tenants[code%tenants.length];
  if((trade==='lion'||trade==='hoop')&&typeof Q4_KINDS!=='undefined')label=Q4_KINDS[k]?.name||label;
  // The curbside oyster pan and the alley snail stall share a footprint.
  const quay=trade==='snail'&&b.y>440;
  if(quay)label='ỐC BẾN';
  const TINT=quay?'#8c3224':paintFor[trade]||['#68462e','#4c5737','#71452b','#484638'][code%4];
  const isMain=trade==='stage',cold=trade==='ice'||trade==='freeze',hot=trade==='grill',isMarket=trade==='stall'||trade==='hall';
  const machine=['pump','fuse','power','tower','freeze','ice','box','shed','garage'].includes(trade);
  const lampCol=cold?'#93dbca':hot?'#fb7028':gold;
  const pad=36,extra=trade==='radio'?126:trade==='home'||trade==='shed'||trade==='garage'?94:72;
  const top=ceil(w*B*ID+(h+extra)*C)+10,sw=ceil(w*A+d*B)+pad*2,sh=top+ceil(d*A*ID)+18;
  const sheet=P.canvas(sw*scale,sh*scale),c=sheet.getContext('2d');
  c.scale(scale,scale);
  const {r,j,art,poly,line,path,disc,local,glow,nib,hatch,board,cog,lamp,patina}=tools(c,code);
  const lean=j(4)+([1,2].includes(code%4)?4:-4),rise=j(4);
  const u=pad+d*B,v=top+d*A*ID;
  const fx=localX=>u+A*localX,fy=localX=>v-localX*B*ID;
  const glints=[],motion=[];
  // Shadowed return wall leans into the gable. Feet remain on the original curb.
  poly([pad,top,pad+lean-1,top-h*C,u+lean,v-h*C,u,v],coal,3.6);
  for(let i=0;i<6;i++){
   const y=top-h*C+i*h*C/6,x=pad+lean*(1-i/6);
   nib(x,y,x+d*B,y+d*A*ID,'#040302',2.8)
  }
  for(let i=0;i<4;i++){
   const x=pad+d*B*i/4,y=top+d*A*ID*i/4;
   nib(x,y,x+lean,y-h*C,i%2?K:bronze,2.1)
  }
  const peak=(machine?.11:.22)*d,edge=h*C;
  const backX=pad+lean,backY=top-edge,frontX=u+lean,frontY=v-edge;
  const ridgeX=backX+d*B*.39,ridgeY=backY+d*A*ID*.39-peak;
  poly([backX-6,backY+1,ridgeX,ridgeY-6,frontX+6,frontY+3,frontX,frontY+8],coal,3);
  const spread=w*A,sag=w*B*ID,len=frontY-ridgeY;
  // An uneven roof of folded iron. The dark lips flare at each end.
  const roofPt=t=>[ridgeX+t*spread+j(1.5),ridgeY-t*sag+sin(PI*t)*6+j(1)];
  const lip=t=>[frontX+t*spread+j(1),frontY-t*sag+sin(PI*t)*4+j(1.75)-4];
  const corr=[...Array(ceil(w/9)+1)].map((_,i,a)=>[roofPt(i/(a.length-1)),lip(i/(a.length-1))]);
  poly([ridgeX-8,ridgeY,ridgeX+spread+7,ridgeY-sag,frontX+spread+9,frontY-sag,frontX-9,frontY],K,4);
  for(let i=0;i+1<corr.length;i++){
   const [[x,y],[a,b]]=corr[i],[[m,n],[o,p]]=corr[i+1];
   const hue=cold?['#567477','#30434a','#3f5452']:isMain?['#6e3227','#391912','#844331']:isMarket?['#9d4325','#62321b','#aa653d','#73321a']:machine?['#475736','#39452f','#5c6945','#464c34']:['#5f523a','#39412e','#4d603f','#6a744d','#35422c'];
   poly([x,y,m,n,o,p,a,b],hue[floor(r()*hue.length)],1.2);
   nib(x+1,y,a+2,b,r()>.6?rim:'#bda66a',1.37);
   for(let h=0;h<5;h++){const t=r(),sx=x+(a-x)*t+j(3)+3,sy=y+t*len;nib(sx,sy,sx+1.9,sy+5+r()*9,K,1.1)}
  }
  board(ridgeX-7,ridgeY-4,spread+12,6,bronze,-sag);
  function chimney(x,y,a,R){
   local(x,y,a,()=>{
    poly([-6,2,-9,-28,-3,-37,6,-39,5,-31,1,-26,6,4],bronze,2.4);
    nib(-4,0,-7,-27,rim,2.3);
    board(-7,-41,16,5,coal,-1);board(-10,-21,15,4,'#614128',1);
    hatch(-5,-14,9,10,-1,2.2)
   },R)
  }
  // The footprint stays on the original oblique basis. Give each trade a
  // silhouette before drawing its sign. The tiny moving pieces have a real
  // pivot on this sheet and are rendered later, under the same occlusion.
  const machinery=machine&&trade!=='box'&&trade!=='shed'&&trade!=='garage';
  const kitchen=hot||quay||trade==='meal'||trade==='brew'||trade==='snail';
  const pos=(t,depth=.38)=>[ridgeX+t*spread+(frontX-ridgeX)*depth,ridgeY-t*sag+len*depth];
  function flue(x,y,a,R){
   chimney(x,y,a,R);
   motion.push({kind:'smoke',x:x+R*(40*sin(a)-2*cos(a)),y:y-R*(40*cos(a)+2*sin(a)),r:R})
  }
  function vane(x,y,s){
   local(x,y,0,()=>{
    line(0,2,-1,-46,K,4.1);line(1,1,0,-44,rim,1.2);
    board(-5,-5,12,6,bronze);disc(-1,-46,3,3,gold,1.5);
    line(-7,-33,7,-33,K,3.2);disc(-1,-33,2,2,rim,1);
    line(-10,-2,-1,-14,K,3.4);line(-1,-14,11,-2,K,3.4)
   },s);
   motion.push({kind:'pennant',x:x-s,y:y-43*s,r:s})
  }
  function blower(x,y,R){
   local(x,y,0,()=>{
    for(let s of [-1,1]){
     line(s*17,2,s*23,-22,K,6);line(s*17,1,s*23,-22,bronze,3)
    }
    board(-24,-5,48,8,'#344331',1);
    disc(0,-27,28,27,'#39351d',3);
    disc(0,-27,25,24,'#78412b',1.8);
    disc(0,-27,21,20,'#121813',1.7,rim);
    for(let i=0;i<8;i++)local(0,-27,T*i/8,()=>{
     disc(0,-23,1.75,1.75,rim,1);nib(2,-26,10,-24,bone,1.25)
    })
   },R/27);
   motion.push({kind:'vent',x,y:y-R,r:R*.748})
  }
  function cistern(x,y,s){
   local(x,y,0,()=>{
    for(let i of [-1,1]){
     line(i*22,2,i*17,-31,K,7);line(i*22,2,i*17,-31,rim,2);
     line(i*22,1,-i*16,-21,bronze,3)
    }
    disc(0,-22,32,10,coal,2.7);
    poly([-32,-24,-31,-53,-18,-70,6,-73,20,-69,31,-55,32,-24,18,-17,0,-14,-22,-17],'#293f2d',3);
    poly([-31,-54,-18,-69,-5,-71,-17,-58,-17,-20,-29,-24],'#667249',1);
    poly([3,-71,16,-62,18,-18,31,-25,30,-54,17,-69],K,0);
    for(let j of [-53,-29]){
     const d='M-33 '+j+'q31 18 66 0';
     path(d,null,8,K);path(d,null,4,bronze);
     for(let u=-2;u<=2;u++)disc(u*13,j+9-u*u*1.6,1.5,1.6,gold,.8)
    }
    board(-7,-79,15,7,bronze);
    path('M-26 -25v-28q0-9 11-14',null,1.1,bone);
    path('M7 -39h21q11 0 11 12v32',null,8,K);path('M7 -39h21q11 0 11 12v32',null,4,rust);
    for(let u of [-12,-2])line(u,-51,u,-15,K,3.3);
    for(let j=0;j<6;j++)line(-12,-48+j*6,-2,-48+j*6,rim,1.5)
   },s)
  }
  if(trade==='radio'){
   local(ridgeX+spread*.52,ridgeY-sag*.52+12,.13,()=>{
    poly([-19,4,1,-111,17,4],coal,2);
    for(let i=0;i<6;i++){
     const y=-i*16,z=15-i*2;nib(-z,y,z-2,y-15,rim,4);nib(z,y,-z+2,y-15,bronze,4)
    }
    line(-28,-77,23,-81,K,5);line(-18,-84,16,-88,K,4);
    disc(1,-111,4,5,rust,1);glow(1,-111,19,19,rust,.33)
   });
   vane(...pos(.21),.89)
  }else if(machinery||trade==='repair'){
   const R=min(29,w*.206);
   const [x,y]=pos(.26);
   if(w>119){
    const [m,n]=pos(.73);
    const d='M'+x+' '+(y-19)+'L'+(m-12)+' '+(n-24)+'q16 0 16 12v16';
    path(d,null,16,K);path(d,null,11,'#8c391e');c.save();c.translate(0,-2);path(d,null,2,rim);c.restore();
    flue(...pos(.84),.09,.9)
   }
   blower(x,y,R)
  }else if(trade==='home'||trade==='shed'||trade==='garage'){
   cistern(...pos(.23),min(.9,w/189));
   blower(...pos(.73),min(24,w/8));
  }else if(kitchen){
   flue(...pos(.74),.05,1.04);
   flue(...pos(.60),-.12,.77);
   vane(...pos(.15),.65)
  }else if(isMarket||trade==='box'){
   vane(...pos(.19),1);
   if(isMarket)flue(...pos(.86),.08,.68)
  }else if(!isMain){
   blower(...pos(.72),min(21,w/5))
  }
  c.save();c.transform(A,-B*ID,-lean/h,C,u+lean,v-edge);
  poly([-1,0,w,0,w-1,h,w*.3,h+1,0,h],coal,3.2);
  const doorway=h>135&&h<184?h-4:min(h-4,135),sill=h-doorway,head=sill+min(39,doorway*.32);
  // Doors are always on the same world plane. Balcony geometry narrows
  // toward the floors, while upper casements lean the opposite way.
  // Offset lean-to rooms leave a solid return wall for the old hot-water
  // stack. A broad olive ledge catches the light instead of a repeated grid.
  function upper(y,ht,floorNo){
   const left=11,right=w-11,bottom=y+ht-5,span=right-left;
   const dark='#252f24',green='#485437',crown='#707951';
   poly([left,y,right,y+2,right-1,bottom,left,bottom+2],floorNo%2?dark:'#35402d',2);
   const wide=w>138;
   const count=wide&&floorNo%2===0?3:2;
   const step=(span-(wide?35:4))/count;
   for(let i=0;i<count;i++){
    const a=left+(wide?29:0)+i*step+5,W=step-9;
    const ht1=min(ht-18,47),u=a+W*.5,t=y+7,b=t+ht1;
    if(W<8||ht1<9)continue;
    if(wide&&i===0&&floorNo%2===1){
     poly([a,t+3,a+W-2,t,a+W,b+5,a+2,b+2],green,2.6);
     const X=u-2,Y=t+ht1*.54,R=min(16,ht1*.4);
     disc(X,Y,R+2,R+1,bronze);disc(X,Y,R,R*.92,dark);
     for(let j=-2;j<3;j++)line(X-R*.79,Y+j*4,X+R*.79,Y+j*4,j<0?rim:K,2.75);
     path('M'+(X+R+2)+' '+Y+'h7q6 0 6 7v16',null,5,K);
     path('M'+(X+R+2)+' '+Y+'h7q6 0 6 7v16',null,2,bronze);
     continue
    }
    const lit=(floorNo+i+(code%3))%3!==1;
    const tall=i===0&&wide,lo=tall?bottom:b;
    poly([a,t,a+W,t+1,a+W-1,lo,a,lo],K,2);
    poly([a+4,t+5,a+W-4,t+4,a+W-5,lo-5,a+4,lo-3],lit?'#bc8138':'#1b291f',1);
    if(lit){
     poly([a+4,t+5,u+3,t+5,u-6,lo-4,a+5,lo-4],'#e4a855',0);
     if((code+i+floorNo)%4===2){
      const z=lo-t;disc(u+4,t+z*.47,4.5,5,K,0);
      poly([u-4,lo-4,u-2,t+z*.63,u+4,t+z*.54,u+10,t+z*.61,u+15,lo-4],K,0)
     }
    }
    line(a+3,t+ht1*.42,a+W-3,t+ht1*.42,K,2.3);
    line(u+2,t+1,u,lo-1,K,2.5);
    if(W>34){
     const L=7+(i%2)*5;
     poly([a+3,t+1,a+L,t+3,a+L+3,lo-3,a+2,lo-1],green,2);
     for(let k=t+6;k<lo-1;k+=6)nib(a+4,k,a+L+1,k-2,rim,1.7);
     line(a+L+2,t+7,a+L+4,lo-4,K,2.3)
    }
    hatch(a+4,t+3,W-8,9,1,3);nib(a,t,a+W,t+2,crown,2);
    if(!tall){
     poly([a-1,lo,a+W,lo,a+W+3,lo+5,a+1,lo+5],green,2);
     nib(a,lo,a+W,lo,rim,2.2)
    }
   }
   // Balcony depth is foreshortened in the same direction as the roof.
   const u=wide?left+26:left-2,L=right-u,down=wide?14:8;
   poly([u,bottom-4,right,bottom-4,right+4,bottom+down,u+5,bottom+down],green,2.2);
   for(let x=u+3;x<right;x+=10)nib(x,bottom-4,x+9,bottom+down,crown,2.4);
   poly([u+5,bottom+down,right+4,bottom+down,right+4,bottom+down+7,u+6,bottom+down+7],dark,2.4);
   nib(u+6,bottom+down,right+4,bottom+down,rim,2.8);
   for(let k=0;k<3;k++){
    const a=u+11+k*(L-18)/2;line(a,bottom+down+7,a-4,bottom+down+14,K,3)
   }
   if(wide&&floorNo%2===0){
    const x=u+L*.6,yy=bottom-9;
    line(x-23,yy-8,x-22,yy+12,K,2.4);
    line(x+37,yy-9,x+38,yy+12,K,2.4);
    path('M'+(x-22)+' '+(yy-5)+'q28 8 59 -1',null,1.7,K);
    for(let i=0;i<3;i++){
     const a=x-18+i*19,t=yy-(i-1)**2*2;
     poly([a,t,a+14,t-1,a+16,t+14+i*2,a+1,t+13+i*3],[sage,'#9e3d2a','#bfac73'][i],1.2);
     nib(a+4,t+1,a+6,t+10,K,1.4)
    }
   }
   for(let x=u+6;x<right+4;x+=22)line(x,bottom+down-18,x+1,bottom+down+1,K,2);
   line(u+4,bottom+down-16,right+4,bottom+down-16,K,3);
   nib(u+4,bottom+down-18,right+3,bottom+down-18,bronze,1.3);
   if(wide){
    poly([left,y,left+25,y+4,left+25,bottom+9,left,bottom+14],dark,1);
    line(left+7,y,left+7,bottom+12,K,10);line(left+7,y,left+7,bottom+11,'#76321e',6);
    line(left+5,y,left+5,bottom+9,rim,1.3);
    for(let z of [y+8,bottom-6])board(left,z,15,5,bronze)
   }
  }
  if(sill>20){const n=max(1,round(sill/86));for(let i=0;i<n;i++)upper(i*sill/n,(sill-8)/n,i)}
  board(-6,-4,w+12,8,TINT,1);
  for(let e of [0,w-10]){
   const side=e===0?1:-1;
   poly([e-2,1,e+13,1,e+7+side*3,h*.5,e+12,h,e,h,e+2,h*.64],TINT,2.1);
   nib(e+4,h,e+2,1,rim,2.5);
   for(let i=5;i<h;i+=27)board(e-1,i,13,4,bronze,1.1)
  }
  function marquee(x,y,W,H,txt,main){
   if(!txt)return;
   local(x,y,j(.025),()=>{
    const b=W*.5,a=H*.5;
    poly([-b-4,-a-2,-b*.2,-a+1,b+5,-a-6,b,3,b+2,a+2,2,a+1,-b-4,a+4,-b+2,1],main?rim:bronze,3.7);
    poly([-b,-a,-1,-a+2,b+1,-a-3,b-3,0,b-1,a,-1,a-2,-b,a+1,-b+4,1],main?'#451911':'#1b1512',2.2);
    for(let s of [-1,1]){
     nib(-b+1,s*a-1,b-4,s*a-2,rim,1.6);
     disc(s*(b-7),0,2.5,2.3,gold,.9);
    }
    c.textAlign='center';c.textBaseline='middle';
    c.font=G.V10Ink.titleFont(main?22:min(H*.73,18));
    c.fillStyle=main?'#fac566':'#deb574';c.shadowColor='transparent';c.fillText(txt,0,1,W-22)
   })
  }
  function stage(){
   const mid=w/2;
   c.save(); c.translate(mid,0);
   // A fan of film with perforations punched in the ribs.
   for(let i=-5;i<=5;i++)local(0,40,i*.197,()=>{
    const tip=62-3*Math.abs(i)+j(5);
    poly([-4,-2,-7,-tip,1,-tip-7,7,-tip,-1,0],i%2?bronze:rim,2.8);
    nib(1,-tip,1,-17,bone,3);
    for(let dy=15;dy<tip-5;dy+=6)nib(-6,-dy,-2,-dy+1,K,3.9)
   });
   for(let s of [-1,1]){
    const X=s*mid*.72;
    cog(X,-2,24,true);
    path('M'+(X-16)+' -17 Q'+(X+s*22)+' -37 '+(X+s*26)+' 6 T'+(X+s*39)+' 31',null,3);
    local(0,0,0,()=>{
     // velvet drape with brass rope and a narrow tassel
     path('M8 38 Q34 80 79 109 L52 151 L109 151 L113 31 Z',wine,3);
     path('M32 48 Q49 85 93 106 L63 149 L91 148 L109 100 L104 47Z',rust,1.8);
     for(let j=0;j<6;j++){
      const a=12+j*16;
      path('M'+a+' 51 Q'+(a+4)+' '+(77-j*2)+' '+(83+j*4)+' 103',null,2.9);
      nib(a+4,64,88+j*3,104,'#e57f44',1.8)
     }
     hatch(43,58,60,15,-1,2.2);
     for(let k=0;k<6;k++)nib(87+k*4,107,61+k*8,154,K,3.8);
     path('M72 100 Q89 108 110 99',null,7);
     path('M72 100 Q89 107 110 99',null,3,rim);
     line(78,102,76,122,gold,2);poly([76,116,71,125,80,126],gold,1.3);
     // Proscenium's two carved masks.
     local(93,80,-.14,()=>{
      poly([-11,-12,0,-7,12,-13,10,7,3,17,-6,11,-11,4],bone,2);
      poly([-10,-4,-1,0,-6,4],K,1);poly([9,-4,3,0,6,4],K,1);
      path(s<0?'M-4 9Q1 2 5 8':'M-6 4Q1 9 6 3Q4 14 -6 4',K,1)
     });
    },s,1)
   }
   path('M-41 151 L-45 102 Q-47 72 0 62 Q42 70 43 99 L41 151 Z',K,4);
   for(let s of [-1,1])local(0,0,0,()=>{
    path('M3 151 L2 76 Q32 76 35 103 L36 148Z','#772019',2.7);
    path('M7 145 L6 82 Q31 85 30 106 L31 143 Z','#321514',1.7,bronze);
    hatch(7,95,19,20,1,2,'#a3462f');
    line(1,79,1,152,gold,1);disc(11,119,6,6,bronze,2);disc(10,118,2,2,bone,0);
    for(let i=0;i<6;i++){const x=1+i*6,y=67+i*i*.32;poly([x,y,x+7,y+2,x+2,y+r()*9+7],bone,1.2)}
   },s,1);
   // Bulbs run around a deliberately crooked, serrated canopy.
   path('M-119 20 L-57 27 L4 29 L116 13 L122 39 L67 55 L0 62 L-77 54 L-122 49 Z','#7c2916',4);
   path('M-118 43 L-53 52 L0 57 L70 49 L120 34',null,2,rim);
   for(let i=-10;i<=10;i++){
    const x=i*10.9,y=52-Math.abs(i)*1.24-i*.34;
    disc(x,y,3,3,i%3?gold:'#fff1bf',1.3);
    glow(x,y,14,13,'#ffaf36',i%3?.34:.48);
    if(!(i%2))glints.push([mid+x,y])
   }
   marquee(0,28,181,29,label,true);
   c.restore();
  }
  function trophy(x,y,size,key){
   local(x,y,j(.15),()=>{
    if(key==='photo'){
     poly([-24,-13,-8,-12,-6,-19,3,-19,8,-13,24,-13,23,15,-23,14],bronze,2.9);
     disc(2,1,14,14,coal,2);disc(2,1,9,9,'#568165',1);
     disc(-2,-3,3,3,bone,0);line(-20,-6,-13,-6,gold,3);
    }else if(key==='pawn'||key==='guard'){
     path('M-23 -14L24 -17L18 -8Q10 -7 17 -3L15 12L-22 15L-18 3Q-10 0 -21 -2Z',gold,3);
     path('M-8 4Q-6 -11 6 -8Q14 -4 2 2V7H-3V0L1 -2Q6 -6 1 -5L-2 -2Z',K,1);
     disc(-1,10,2,2,K,0);
    }else if(key==='meal'||key==='brew'){
     path('M-25 -3 Q-12 27 14 13 L24 -5 Z',rust,2.7);
     path('M-23 -4 Q-16 -15 -9 -12 Q2 -25 18 -7L25 -4Q13 2 -23 -4Z',bone,2);
     for(let s=0;s<2;s++)line(-1+s*7,-7,19+s*7,-25,K,2.8);
     path('M-15 4 Q-3 10 10 6',null,2,rim)
    }else if(key==='grill'){
     path('M-2 18Q-29 12 -11 -9L-6 -3Q-7 -14 5 -22L6 -7L17 -16Q24 13 -2 18Z',rust,2.8);
     path('M-3 14Q-17 6 0 -6L5 1L10 -3Q12 11 -3 14Z',gold,1);
    }else if(key==='stall'||key==='hall'){
     path('M-28 0Q-10 -20 15 -4L25 -12L25 11L14 4Q-11 20 -28 0Z','#b7a465',2.4);
     disc(-15,-2,3,3,K,0);path('M-8 -9Q-3 0 -9 8M-3 1L17 -1M1 -5L5 0L1 6M7 -5L11 0L7 6',null,2);
    }else if(key==='pills'){
     path('M-7 -20L8 -20L7 -8L14 -5L15 16L-14 17L-15 -5L-7 -9Z',sage,2.6);
     board(-7,-22,16,5,bronze);line(-9,4,9,3,bone,4);line(0,-4,1,11,bone,4)
    }else if(key==='barber'){
     for(let s of [-1,1]){disc(s*10,10,6,6,bronze,2);line(s*7,7,-s*15,-19,coal,5);nib(s*7,7,-s*15,-19,bone,3.5)}
    }else if(key==='snail'){
     path('M-24 15L-15 10Q-21 -12 2 -16Q16 -16 17 8L25 12L23 17Z',rim,2.6);
     path('M15 3Q8 15 -5 9Q-17 5 -7 -6Q0 -13 6 -6Q11 3 2 3Q-4 3 -2 -3',null,3)
    }else if(key==='lion'){
     path('M-21 -4L-29 -17 -14 -12 -7 -20 0 -13 8 -19 17 -12 28 -18 18 -3 23 6 11 16 -12 20 -20 7Z',rust,3);
     for(let s of [-1,1]){disc(11*s,-2,8,9,bone,2);disc(9*s,-3,4,5,K,1)}
     path('M-13 6Q0 12 14 5Q4 20 -13 6Z',bone,1.6)
    }else if(key==='hoop'||key==='score'||key==='drum'){
     disc(0,0,19,19,'#ce5d26',3);
     path('M0 -19L1 18M-18 0L19 -1M-12 -15Q-2 0 -14 13 M15 -12Q2 0 14 12',null,1.7)
    }else if(key==='ice'||key==='freeze'){
     for(let i=0;i<3;i++)local(0,0,PI*i/3,()=>{line(0,-23,0,23,K,6);line(0,-22,0,22,'#99d2cb',3)})
    }else if(key==='radio'){
     poly([-22,-10,-7,-7,21,-22,18,16,-9,5,-21,7],sage,3);
     disc(20,-3,6,19,rim,3);disc(21,-3,4,15,K,1.5)
    }else if(key==='power'||key==='fuse'){
     path('M17 -24L0 -4L12 -5L-11 21L-4 3L-16 5L-4 -19Z',gold,3)
    }else cog(0,0,19,key==='ticket');
   },size/20)
  }
  function counterScene(y,bottom){
   const H=bottom-y,X=w*.5,W=w-25;
   const hang=(x,f)=>{const z=y+H*f;line(x,y-5,x+1,z,K,1.5);return z};
   const brazier=trade==='grill',fish=isMarket,porcelain=trade==='meal'||trade==='brew';
   const col=brazier?rust:quay?'#355654':trade==='snail'?'#6c8148':fish?'#69683d':trade==='photo'?wine:'#976233';
   poly([13,y-4,w-12,y-3,w-14,bottom,13,bottom],col,1);
   for(let a=14;a<w-18;a+=9+r()*10){
    nib(a,y,a+3,bottom,'#17120888',5+r()*8);
    nib(a+2,y+2,a+1,bottom-j(2),'#daa15765',.9+r()*2)
   }
   hatch(14,y,W-2,H*.66,-1,3.1,'#100d0a8b');
   for(let a=0;a<3;a++)nib(13,bottom-a*6,w-13,bottom-a*6-3,'#0d0a09ca',3.2);
   glow(X,bottom-8,W*.71,H*.95,brazier?'#ff632b':'#edaf53',.37);
   const rack=(x,y,w)=>{board(x,y,w,5,bronze,j(2));for(let t=x+2;t<x+w-3;t+=11)disc(t,y+3,1,1,K,0)};
   if(fish){
    const count=max(3,floor(W/22)),w1=W/count;
    for(let i=0;i<count;i++){
     const x=12+(i+.5)*w1,z=hang(x,.42+j(.12)),h=min(19,H*.34);
     local(x,z,j(.28),()=>{
      path('M-7 -19L0 -13L7 -18L3 -9Q14 9 0 19Q-15 7 -4 -8Z',i%3?'#aaa171':'#7c8860',2);
      disc(-1,9,2.4,2.5,K,.8);line(-5,6,6,4);
      for(let k=0;k<3;k++){line(-5,-k*4+2,1,-k*4+4);line(1,-k*4+4,5,-k*4+1)}
     },h/20)
    }
    for(let x=18;x<w-17;x+=7)disc(x,bottom-r()*6,4+r()*3,4,r()>.52?rust:sage,1.4);
   }else if(porcelain){
    const l=W*.29;
    local(18,y+8,-.08,()=>{
     board(0,0,l,H*.64,coal);
     for(let i=5;i<H*.59;i+=6){nib(3,i,l-10,i-1,gold,1.8);nib(l-8,i,l-2,i-1,bone,1.8)}
    });
    for(let i=0;i<2;i++){
     const x=X+W*(i*.31),z=bottom-4;
     local(x,z,.02,()=>{
      path('M-12 -8L12 -9Q9 1 -2 4Q-10 4 -12 -8Z',bone,1.7);
      disc(0,-8,12,3,rust,1.4);line(-3,-8,10,-23,K,2.1);line(2,-9,15,-20,K,1.8);
      path('M-6 -11Q-12 -17 -5 -21Q-2 -23 -5 -28',null,1.4,'#f5e0b684');
     },trade==='brew'?.72:1)
    }
    const x=X+W*.2;disc(x,hang(x,.32),9,8,coal,2);
    disc(x-1,y+H*.31,5,4,bronze,1.2);
    rack(15,bottom-4,17)
   }else if(quay){
    local(X,bottom-5,-.04,()=>{
     path('M-39 -16L38 -16Q32 9 -8 5L-32 2Z',wine,2.7);
     path('M-36 -13Q-20 -1 34 -11',null,1.7,rim);
     disc(-1,-15,38,8,coal,2.4);
     for(let i=0;i<3;i++)local(i*20-22,-18-i%2*7,j(.31),()=>{
      path('M0 6L-12 -3Q-12 -9 -9 -8Q-7 -15 -4 -12Q0 -18 5 -11Q11 -14 13 -3L6 6Z',i===1?gold:bone,2.4);
      for(let a=-1;a<=1;a++)nib(2,3,7*a,-9,bronze,1.5);
     });
     line(27,-16,40,-41,K,4);line(27,-17,39,-40,rim,2);
     for(let i=0;i<3;i++)disc(-17+i*14,2,1.6,1.6,gold,1);
    },min(1,W/93,H/49));
   }else if(trade==='snail'||brazier){
    local(X,bottom-4,0,()=>{
     path('M-37 -17Q-21 11 22 2L36 -15Z',coal,3);
     path('M-31 -13Q-7 6 25 -9',null,2,bronze);
     disc(-1,-15,35,7,brazier?rust:sage,2.4);
     if(brazier){
      for(let i=0;i<5;i++){
       const x=-21+i*10;
       local(x,-16,.25,()=>{
        path('M-6 2Q-11 -5 -7 -16L-1 -11L6 -27Q3 -15 8 -11Q10 -2 4 1Z',i%2?'#e59226':rust,1.5);
        nib(0,-1,4,-18,bone,4)
       },.6+r()*.5)
      }
      glow(0,-15,42,26,'#ff6322',.5);
     }else for(let i=0;i<3;i++)trophy(16*i-18,-23-i%2*7,10,'snail');
     line(-30,-14,-43,-23,K,5);line(33,-14,43,-18,K,5)
    },min(1,W/99,H/44));
    for(let a=0;a<3;a++){
     const x=X-20+a*18,z=y+7+j(4);
     path('M'+x+' '+(z+13)+'q-7 -10 0 -13t-2 -11',null,1.2,'#fff5b286')
    }
   }else if(trade==='repair'||trade==='radio'){
    const R=min(27,H*.37);
    for(let x of [X-W*.24,X+W*.26]){
     if(trade==='radio')trophy(x,bottom-H*.48,R*.73,'radio');
     else{
      const z=hang(x,.47);
      disc(x,z,R,R,K,2);cog(x,z,R*.61);
      for(let j=0;j<11;j++)local(x,z,j*T/11,()=>nib(-2,-R+2,3,-R+5,rim,1.8))
     }
    }
    const hh=min(H*.65,37);board(X-11,bottom-hh,22,hh,coal);
    for(let s of [-1,1])disc(X,bottom-hh*.51+s*hh*.22,5,5,s<0?sage:rust,2);
   }else if(trade==='lion'||trade==='drum'||trade==='hoop'||trade==='score'){
    const l=trade==='lion'||trade==='drum';
    for(let s of [-1,1]){
     const x=X+s*W*.3;
     local(x,bottom-5,j(.16),()=>{
      poly([-17,-18,17,-19,14,4,-14,4],wine,2.5);
      disc(0,-18,17,6,rim,2);hatch(-12,-12,22,11,1,4);
      for(let j=0;j<5;j++)disc(-11+j*5.5,-9,1.3,1.3,rim,0)
     },min(1,H/27))
    }
    trophy(X,bottom-H*.55,min(34,H*.52),l?'lion':'hoop')
   }else if(trade==='photo'||trade==='ticket'||trade==='guard'){
    const count=trade==='photo'?3:2;
    for(let i=0;i<count;i++){
     const x=15+(i+.45)*W/count,z=hang(x,.39+j(.04));
     local(x,z,j(.28),()=>{
      poly([-8,-8,8,-8,9,12,-8,12],bone,1.5);
      if(count===3){
       poly([-6,-6,6,-6,6,7,-6,7],sage,.7);disc(-2,-2,2,2,K,1);poly([-5,6,-1,0,5,6],K,0)
      }else{
       for(let j=0;j<4;j++)nib(-6,3*j-4,5,3*j-4,K,1.6)
      }
      line(-1,-11,0,-5,K,3)
     },min(1,W/56,H/25))
    }
    if(count===2)for(let a=17;a<w-14;a+=8)line(a,y,a+1,bottom,K,1.65)
   }else{
    for(let a=17;a<w-16;a+=10+r()*7){
     const z=bottom-10-r()*H*.47;
     poly([a-4,bottom,a-4,z+5,a,z,a+4,z,a+6,bottom],r()>.5?wine:'#2c2c16',1.7);
     line(a,z,a+3,z+1,K,3.5);nib(a,z+5,a+1,bottom,rim,1.7);
    }
   }
  }
  function bay(){
   const y=head+3,H=h-y,right=w-12;
   const across=machine?max(2,floor(w/60)):1;
   poly([9,y-4,right,y-8,right+2,h-2,11,h],K,2.6);
   if(machine){
    for(let i=0;i<across;i++){
     const step=(w-24)/across,x=12+i*step,z=x+step-1;
     const cabinet=['power','fuse','pump','tower'].includes(trade),port=trade==='garage'||trade==='shed';
     if(port&&i===0)continue;
     poly([x,y-4,z,y-5,z-2,h-3,x+1,h],cold?'#2f4644':TINT,2.4);
     for(let k=x+6;k<z-4;k+=8){line(k,y,k+j(3),h-3,K,1.2);nib(k-2,y+3,k-2,h-4,'#e1b9759e',1.8)}
     for(let p of [y+5,h-11])board(x-1,p,step,4,bronze);
     if(cabinet||cold)cog(x+step*.5,y+H*.48,min(15,H*.36,step*.38));
     else{line(x+step*.5,y+6,x+step*.5+1,h-10,K,4.2);nib(x+step*.5,y+8,x+step*.5+1,h-12,gold,2)}
    }
    if(cold)for(let x=7;x<w-12;x+=7+r()*9){
     const l=7+r()*19;poly([x,y-2,x+9,y-1,x+3,y+l],'#80b1ad',1.4);nib(x+3,y,x+2,y+l-2,bone,1.8)
    }
    if(trade==='pump'){
     for(let s of [0,1]){const z=h-11-s*17;board(-4,z,w+10,9,wine,-2);for(let x=12;x<w-10;x+=27)board(x,z-4,7,13,bronze)}
    }
   }else if(trade==='home'){
    const H=h-y,X=w*.5,rad=min(42,w*.27,H*.45);
    poly([11,y,w-10,y-3,w-11,h,10,h],'#34412d',3);
    for(let side of [-1,1])local(X,h,0,()=>{
     const slope=H-rad;
     path('M-1 0V-'+H+' Q'+rad+' -'+H+' '+rad+' -'+slope+'V0Z','#1c1813',2.6);
     path('M0 -'+(H-4)+' Q'+(rad-4)+' -'+(H-4)+' '+(rad-4)+' -'+slope+'V0',null,4.3,'#77502c');
     const L=rad-12;
     if(L>1){
      poly([0,-slope-13,L,-slope-12,L+2,-3,1,-3],'#4b291c',1.7);
      for(let k=1;k<L;k+=7)nib(k,-slope-12,k+2,-4,'#89603a',2.7);
      line(2,-5,L,-slope-9,K,4);nib(2,-6,L,-slope-10,bronze,2.7);
      disc(6,-slope*.55,2.6,2.6,rim,1.3);
     }
     if(w>132){
      const x=rad+10,W=w/2-rad-24;
      board(x,-H+19,W,37,'#2a3022',1);
      for(let j=0;j<5;j++)line(x+2,-H+23+j*7,x+W-1,-H+21+j*7,j===1?rim:K,2.6);
      board(x-3,-H+59,W+4,6,bronze,-2);
      hatch(x,-H+65,W,25,-1,4);
     }
    },side,1);
    // The canopy's underside and cut metal ribs aim into the same arch.
    poly([0,y-14,w-5,y-15,w+10,y+7,4,y+10],'#374834',3);
    for(let x=8;x<w;x+=13)nib(x,y-13,x+7,y+9,'#879251',3);
    board(4,y+7,w+5,6,bronze,-2);
    disc(X,y+9,4,4,gold,1.5)
   }else{
    const cash=trade==='ticket'||trade==='guard',top=y+3;
    const counter=h-min(31,H*.3);
    counterScene(top,counter);
    board(8,counter,w-16,7,bronze,-2);
    for(let x=12;x<right-4;x+=12)board(x,counter+8,10,h-counter-9,TINT,2);
    if(!cash&&['meal','brew','stall','grill','snail','hall','pills'].includes(trade)){
     const count=max(5,round(w/16)),step=(w+6)/count;
     for(let i=0;i<count;i++){
      const x=-5+i*step,y1=y-7+4*sin(PI*i/count),l=10+j(3);
      poly([x,y-12,x+step,y-10,x+step+2,y1+l-4,x+step*.46,y1+l+3,x-1,y1+l-3],i%2?TINT:'#ccaf73',2);
      hatch(x+4,y-7,step-6,l*.56,-1,3,'#291609cc')
     }
    }
    hatch(12,top,w-20,9,-1,3,'#0b0907af')
   }
   const icon=min(19,w*.176),ox=w*.45;
   if(trade!=='home'&&sill>20)trophy(ox,sill-15,icon,trade);
   else if(trade!=='home'){
    line(ox,-6,ox+4,13,K,6);trophy(ox,-1,icon,trade)
   }
   const signH=min(26,doorway*.32),signW=min(w-6,max(77,label.length*11+33));
   marquee(w*.5,head-signH*.49-6,signW,signH,label,false);
   const hang=machine?13:15+r()*8;
   for(let x of (w<90?[w-10]:[12,w-11])){
    lamp(x,head-2,hang,lampCol);glints.push([x,head-2+hang])
   }
   hatch(8,h-7,w-20,7,-1,2.5,'#030201ac');
  }
  if(isMain)stage();else bay();
  board(-4,h-4,w+8,6,bronze,-1);hatch(2,h-2,w-4,4,-1,2.5);
  c.restore();
  // Roving scuffs and shadows remain within the ink silhouette.
  patina(sw,sh,3.7);
  return {sheet,sw,sh,top,pad,motion,phase:(code%123)*.1,light:glints.map(([x,y])=>[fx(x)+lean-lean*y/h,fy(x)-edge+y*C]),lampCol,angle:ID}
 }
 // One compact brass rotor for the whole district. The spindle and bearings
 // remain still while the skewed blades turn behind the guard wire.
 let rotor;
 function blades(){
  if(rotor)return rotor;
  const n=P.canvas(96,96),g=n.getContext('2d');
  g.translate(48,48);g.lineJoin='round';
  const {path,nib,disc}=tools(g,444);
  for(let i=0;i<5;i++){
   g.rotate(T/5);
   path('M-5 -5 Q-22 -21 -10 -42 L6 -45 L15 -42 Q23 -26 6 -6Z','#8e9959',3);
   path('M-5 -12 Q-10 -20 1 -39 L12 -40 Q16 -27 3 -13Z','#434d33',1.4);
   nib(-9,-41,8,-43,bone,5);nib(-11,-40,-11,-21,rim,4.7);
   path('M-7 -38L-10 -30M-3 -38L-7 -29',null,1.5)
  }
  disc(0,0,12,12,bronze,3);disc(0,0,5,5,gold,2);
  rotor=n;return n
 }
 function move(c,model,tx,ty,seconds){
  const beat=seconds+model.phase;
  for(const m of model.motion){
   const x=tx+m.x,y=ty+m.y,r=m.r;
   if(x< -83||x>VW+48||y< -55||y>VH+93)continue;
   c.save();c.translate(x,y);
   if(m.kind==='vent'){
    c.scale(1,.948);c.rotate(beat*2.14+sin(beat*2.8)*.11);
    c.drawImage(blades(),-r,-r,r*2,r*2)
   }else if(m.kind==='pennant'){
    c.scale(r,r);
    const a=sin(beat*3.7),b=sin(beat*3.7-1.5),d=sin(beat*3.7-3.6);
    const nodes=[[0,0],[12,2+1.7*a],[24,4+3*b],[35,5+5*d],[47,6+8*d]];
    c.strokeStyle=K;c.lineWidth=1;
    for(let j=0;j<4;j++){
     const [x,y]=nodes[j],[u,v]=nodes[j+1];
     c.fillStyle=j===1?'#963017':j===3?'#a34026':'#c55727';
     c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineTo(u,v+13-j*2);c.lineTo(x,y+15-j*2);c.closePath();c.fill();c.stroke()
    }
    c.fillStyle=bone;c.fillRect(4,4+a,3,7);c.fillRect(9,5+a,2,5)
   }else{
    const alpha=c.globalAlpha;
    for(let j=0;j<5;j++){
     const a=(beat*.59+j*.2)%1,rise=a*r*47;
     const u=rise*.39+sin(beat*2.31+j)*rise*.14,rad=(3+9*a)*r;
     c.fillStyle=j%2?'#bea579':'#817960';
     c.globalAlpha=alpha*(1-a)*min(a*7,1)*.37;
     c.beginPath();c.ellipse(u,-rise,rad,rad*.86,-.38,0,T);c.fill()
    }
   }
   c.restore()
  }
 }
 // The bitmaps are held weakly by each physical lot and released on room exit.
 const quiet=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 function lot(b,t){
  if(b.lw||b.sgActor)return false;
  const k=b.sgId||b.kind;
  if(!has(k)||!b.d||!b.w)return false;
  let model=models.get(b);
  if(!model||model.angle!==ID){
   try{
    G.Q37Nha?.(model?.sheet);
    model=build(b,G.Q4KHOI?.visualHeight(b)||b.h,k);
    models.set(b,model);stats.bakes++
   }catch(e){
    if(!stats.failures++)console.warn('Quận 444 • Bỏ qua mặt dựng lỗi',e);return false
   }
  }
  const {sheet,sw,sh,top,pad,lampCol,light}=model;
  const [x,y]=pr(b.x,b.y),u=x-pad,v=y-top;
  const fade=G.Q802Quay?.occludes(b)?.13:q4Fade(b)?.38:1;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=fade;
  ctx.drawImage(sheet,u,v,sw,sh);
  const active=fade===1&&!G.Q4J?.state?.reduce&&!quiet?.matches&&!document.hidden&&!document.body?.classList.contains('ui57-still');
  const seconds=active?floor((typeof areaTime==='number'?areaTime:t||0)*24)/24:0;
  move(ctx,model,u,v,seconds);
  if(active){
   t=seconds;
   for(let i=0;i<light.length;i++){
    const [a,d]=light[i],n=light.length>4?max(0,sin(t*3.2-i*.78)):.51+.14*sin(t*2+i);
    if(n>.1)P.glow(ctx,u+a,v+d,21,17,lampCol,.38*n)
   }
  }
  ctx.restore();stats.painted++;return true
 }
 G.Q14Front=Object.freeze({lot,build,get stats(){return {...stats}}});
 if(document.fonts)document.fonts.ready.then(()=>{models=new WeakMap()})
})();
