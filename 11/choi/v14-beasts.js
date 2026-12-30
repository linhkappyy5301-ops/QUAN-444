// QUẬN 444 • Con vật xưởng máy. All poses share one ground pivot at (60,100).
// The artist's marks are attached to parts, not to screen space. Nothing here rolls gameplay RNG.
(()=>{
'use strict';
const G=globalThis,reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
const palettes=[
 ['#a84422','#db8435','#ffca4b'],['#657037','#aaad52','#d6fa53'],['#3e5e50','#719976','#79ffd5'],
 ['#7b4041','#cd7851','#ffa675'],['#97602a','#da9e47','#fff28a'],['#4d4852','#928194','#b7e69d'],
 ['#852f1e','#d55424','#ff9942'],['#525239','#92805c','#f5ed91']
];
const models=new Map();
function species(form,ids){
 for(const [name,palette,mark=''] of ids)models.set(name,{form,palette,mark});
}
species('dog',[['pounce',0,'ear'],['meo',5,'cat'],['foe-vo',6,'pipe'],['ho-kim-giay',4,'clock'],['lion',0,'lion']]);
species('bone',[['crawler',6],['bo',7,'mouth'],['hut81',2,'mouth'],['ghe-mat-den',3,'hook'],['cua-kim-sat',0,'hook'],['rac81',1,'bin'],['foe-mai',4,'armor'],['gac',7,'armor'],['banh-mi-rang',4,'mouth']]);
species('kite',[['bat',5,'bat'],['fly',1,'fly'],['dieu81',0,'kite'],['angel',4,'halo'],['guong',5,'shard']]);
species('float',[['bao',1,'cap'],['foe-nhieu',5,'cap'],['song',3,'radio'],['luoi81',2,'net'],['loa81',4,'radio'],['ma-lon',2,'can'],['ma-ao-mua',4,'hood'],['ca-phe',4,'cup'],['ca-phe-sua-da',4,'cup'],['sos',2,'lantern'],['tay-troi',6,'net']]);
species('slug',[['spit',1],['oc-mat-nguoi',3,'face'],['foe-kim',4,'needle'],['loc',2,'fins'],['tre',1,'fish']]);
species('petal',[['hoa',6],['nhan',5,'iris'],['trieu-cuong',2,'drain'],['boss',0,'furnace'],['doom',6,'furnace'],['than-bep-than',0,'stove']]);
species('tower',[['cot',7,'pole'],['tru-dien',2,'pole'],['neo81',0,'anchor'],['sac81',4,'charge'],['cau81',3,'fuse'],['xi81',6,'kiln'],['ren81',4,'hammer'],['mieu',0,'shrine'],['may-doi-no',6,'clock'],['lu-ga',0,'kiln'],['pha-lau-song',0,'pot'],['com-suon-quy',4,'pot']]);
species('cart',[['ba-gac',6,'pipe'],['nuoc-mia',1,'stalk'],['hu-tieu',4,'pot'],['nuoc-sam',2,'root'],['banh-trang',0,'claw'],['kem-dao',2,'horn']]);
species('coil',[['ret',6,'millipede'],['snake',4,'hood'],['helix',2,'twin']]);
species('veil',[['z0',7,'fray'],['z1',6,'hat'],['z2',2,'helm'],['z3',4,'helm'],['reaper',5,'scythe']]);
species('engine',[['xe-may-quy',6]]);
species('sky',[['hook',7],['meteor',0]]);
const great=new Set(['hook','meteor','ret','nhan','tre','mieu','guong','boss','helix','snake','lion','reaper','angel','doom','sos','ho-kim-giay','may-doi-no','tay-troi']);
const K='#100d0b',B='#24241c',R='#762d1d',S='#62422a',O='#ad6534',D='#d2ad72',P='#f4da93',W='#fff2ae';
// Hệ số cố định cho cả tám dáng trong sổ. Đo theo biên mực của từng mẫu,
// chừa hai đơn vị ở mép. Tọa độ trong trận và vùng trúng đòn giữ nguyên.
const plateFit={
 'hoa':[.925,5,3],
 'boss':[.98,7,0],
 'meteor':[.862,9,5],

 'pounce':[1,10.165,0],
 'meo':[0.982,13.458,0.868],
 'foe-vo':[1,10.165,0],
 'ho-kim-giay':[0.987,13.034,0.644],
 'lion':[0.977,9.838,1.12],
 'crawler':[1,0,-1.804],
 'bo':[1,0,-1.804],
 'hut81':[1,0,-1.804],
 'ghe-mat-den':[1,1.345,-1.804],
 'cua-kim-sat':[1,1.345,-1.804],
 'rac81':[1,1.345,-1.804],
 'foe-mai':[1,0,-1.804],
 'gac':[1,0,-1.804],
 'banh-mi-rang':[1,0,-1.804],
 'bat':[0.966,2.067,12.473],
 'fly':[0.918,4.944,9.144],
 'dieu81':[0.839,9.663,9.789],
 'angel':[0.947,3.168,11.74],
 'guong':[0.84,9.626,9.497],
 'tay-troi':[1,0,-2.362],
 'foe-kim':[1,-6.385,0],
 'cot':[1,0,0.603],
 'tru-dien':[1,0,0.603],
 'sac81':[1,0,0.603],
 'cau81':[1,0,0.603],
 'may-doi-no':[0.912,5.273,4.842],
 'ret':[1,0,-4.615],
 'helix':[0.985,0.895,2.909],
 'xe-may-quy':[1,7.645,0]
};
const stats={built:0,drawn:0,peak:0,ids:{}},cache=new Map();
// Codes 0–7 retain the catalogue plates. Additional codes are live bones,
// keyed by stance and exposure only. All billboards still use (60,100).
// 13.5: một dáng là bộ số {v,u,rot,load,punch,spent,gait,breathe,blink}. Mã cũ vẫn dùng được cho hình trong sổ.
// Hoa Huyết dùng bản vẽ khổ lớn, giữ nhịp cũ khi không có dữ liệu chuyển động.
const largePlate=id=>id==="hoa"||great.has(id);
function engrave(id,n=0){
 const live=n>=8;
 const phase=n<32?0:n<48?1:n<62?2:n<70?3:4;
 const idx=n-[8,32,48,62,70][phase];
 const f=idx/[24,16,13,7,7][phase],pi=Math.PI;
 const load=phase===2?f*(2-f):phase===3?Math.max(0,1-f*4):0;
 const punch=phase===3?Math.sin(pi*Math.pow(f,.58)):0;
 const spent=phase===4?Math.cos(pi*f*.5):phase===3?Math.max(0,f*2-1):0;
 const gait=phase===1?1:0;
 const a=live?(phase<=1?2*pi*f:phase===2?f*pi*.5:phase===3?(f+1)*pi*.5:(f+2)*pi*.5):n*pi/4;
 return carve(id,{v:Math.sin(a),u:Math.cos(a),rot:a*.333,load,punch,spent,gait,breathe:phase===0?Math.sin(a):0,blink:+(phase===0&&idx===18)},live,null)
}
function carve(id,dang,live,pen){
 const {form,palette,mark:m}=models.get(id),[body,hi,fire]=palettes[palette];
 const {v,u,rot,load,punch,spent,gait,breathe,blink}=dang;
 const size=largePlate(id)?(live?170:208):live?102:124;let cv=null,c;
 if(pen)c=pen.c;else{
 cv=document.createElement('canvas');
 cv.width=Math.ceil(size*(live?1.82:1.5));cv.height=Math.ceil(size*(live?1.55:1.15));cv.v10Inked=true;
 c=cv.getContext('2d');
 c.scale(size/100,size/100);c.translate(live?31:15,live?32:10);c.lineJoin='round';c.lineCap='round';
 if(!live){
  const [scale,dx,dy]=plateFit[id]||[1,0,0];
  c.translate(dx,dy);c.scale(scale,scale)
 }
 }
 const leaf=(k,a,raw)=>pen?pen.leaf(k,a,raw):raw();
 // Co giãn không đều (mí mắt, hàm) là một khớp riêng để phần bên trong cắt được một lần.
 const flex=(k,fn)=>{if(!live)return fn();if(pen&&!pen.inside)return pen.node('f'+k.toFixed(4),()=>c.scale(1,k),fn);c.scale(1,k);fn()};
 function at(x,y,r,s,fn,f=1){
  if(pen&&!pen.inside)return pen.node(x.toFixed(3)+','+y.toFixed(3)+','+r.toFixed(4)+','+s.toFixed(4)+','+f,()=>{c.translate(x,y);c.rotate(r);c.scale(f*s,s)},fn);
  c.save();c.translate(x,y);c.rotate(r);c.scale(f*s,s);fn();c.restore()
 }
 function line(d,col=K,w=1.8){
  if(pen&&!pen.inside)return leaf('l',d+col+w,()=>line(d,col,w));
  c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d==='string'?new Path2D(d):d)
 }
 function cut(d,col=body,w=3){
  if(pen&&!pen.inside)return leaf('c',d+col+w,()=>cut(d,col,w));
  const path=new Path2D(d);
  c.fillStyle=col;c.fill(path);
  // Ánh đồng nằm trong mép trên. Mỗi tấm chỉ có một đường bao.
  if(w>=2.8&&col!==K){
   c.save();c.clip(path);
   c.translate(.55,1.25);line(path,'#ffe3a270',w+.8);
   c.translate(-1.1,-2.8);line(path,'#25141172',w+1.6);
   c.restore()
  }
  if(w)line(path,K,w)
 }
 function disk(x,y,r,col,k=1.7,ry=r){
  if(pen&&!pen.inside)return leaf('d',x+','+y+','+r+col+k+','+ry,()=>disk(x,y,r,col,k,ry));
  c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();
  if(k){c.strokeStyle=K;c.lineWidth=k;c.stroke()}
 }
 function bolt(x,y,r=3){disk(x,y,r,O);disk(x-.28*r,y-.34*r,.28*r,P,0)}
 function hose(d,w=4,col=body){
  if(pen&&!pen.inside)return leaf('h',d+col+w,()=>hose(d,w,col));
  line(d,K,w+3);line(d,col,w);
  if(w>=3){c.save();c.translate(-.32,-.55);line(d,'#ffdda668',w*.24);c.restore()}
 }
 function etch(x,y,r=0,count=5,len=7){
  at(x,y,r,1,()=>{for(let i=0;i<count;i++)line('M'+(2.33*i)+' 0l-2 '+(len-i*.67),K,i%3===1?1.45:.98)})
 }
 function eye(x,y,r,tilt=0,f=fire){
  at(x,y,tilt,r/11,()=>{
   // The brass shutter looks down as the animal coils, opening at contact.
   flex(1-.22*load+.16*punch-.43*spent-.53*blink,()=>{
   disk(0,0,12,O,2.4,11);disk(0,0,10,K,0);
   cut('M-10 0Q-3-13 10-3Q3 12-10 0',f,0);
   cut('M2-8Q-3-1 2 7Q7-1 2-8',K,0);
   disk(-2.8,-2.5,1.45,W,0);line('M-10-4Q-6-10 1-10',P,1.35)
   })
  })
 }
 function grin(x,y,r,scale,count=6,gap=20){
  at(x,y,r,scale,()=>{
   flex(1+load*.52-.22*punch-.08*spent,()=>{
   cut('M-28-12Q1 0 29-14L25 5Q5 22-17 11L-26 8Z',K,2.6);
   for(let i=0;i<count;i++){
    const d=52/count,X=-26+d*i,Y=-5-5*Math.pow((i-count*.5)/(count*.5),2);
    cut('M'+X+' '+Y+'l'+d*.85+' 0 -'+d*.39+' '+(i%3?gap*.38:gap*.57)+'Z',i%3?P:W,0);
    cut('M'+(X+2)+' '+(Y+gap*.84)+'l'+d*.65+' -1 -'+d*.25+' -'+(i%2?7:5)+'Z',D,0)
   }
   line('M-28-14Q0-4 28-16',hi,2);
   });
  })
 }
 function ribs(x,y,r,s,k=4){
  at(x,y,r,s,()=>{
   for(let i=k-1;i>=0;i--)at(i*7,-Math.sin(i*.9)*4,-.14+i*.035,1-i*.04,()=>{
    cut('M-3-12Q-8 6 8 16L3 20Q-14 8-8-10Z',D,2.2);
    line('M-7-8Q-12 2 3 16',P,1.7);line('M-6 9L-10 10M-4 12L-7 14',S,1.2)
   })
  })
 }
 function spike(x,y,r,s,col=D){
  at(x,y,r,s,()=>{cut('M-6 1Q-2-16 7-24L4 0Z',col,2.25);line('M-4-2L3-17',P,1.5)})
 }
 function valve(x,y,r,s){
  at(x,y,r,s,()=>{
   cut('M-6 0L-8-25L5-26L7 0Z',S);
   line('M-8-17L7-18M-7-9L7-10',K,3);line('M-6-19L5-20M-4-24L-2-5',D,1.3);
   disk(-1,-25,10,K,1.5,5);disk(-1,-25,7,fire,0,2.4)
  })
 }
 function leg(x,y,r,s,dir=1){
  const beat=dir*(y>=70?1:-1);
  at(x+dir*(5*load-4*punch)-gait*9*beat*u,
     y-Math.max(0,beat*v)*10*gait+spent*2,
     r+gait*beat*.28*u+dir*(.22*load-.28*punch),s,()=>{
   cut('M-5 3L9-21 26-28 18-18 32 4 29 12 23 5 11-11 5 6Z',S,3.2);
   cut('M-3 0L10-19 24-26 8-11 5-1Z',hi,0);bolt(15,-16);
   cut('M26 1L32 5 36 21 30 14Z',D,2);etch(10,-9,.2,4,5)
  },dir)
 }
 function wheel(x,y,s){
  at(x,y,rot,s,()=>{
   disk(0,0,17,K,2.1);disk(0,0,14,S,2);disk(0,0,10,B,1.2);
   for(let i=0;i<3;i++)at(0,0,i*2.094,1,()=>{line('M0 0L3-11',D,2.5);line('M-5-13L2-14',P,1.3)});
   bolt(0,0,4)
  })
 }
 // Tán đinh và các bản lề cùng tựa vào khung xương, không trượt theo hình nền.
 const nod=1.6*breathe+1.9*gait*Math.abs(v), dip=8*load-5*punch+3*spent;
 const lunge=11*punch-7*load,turn=.04*v-.16*load+.13*punch;
 const split='#382b20',shade='#181918',red='#8c3721',patina='#465146';
 function hinge(x,y,r){
  disk(x,y,r,K,1.1);disk(x-.4,y-.6,r*.78,O,0);disk(x+.6,y+.35,r*.48,split,0);line('M'+(x-r*.64)+' '+y+'l'+r+' -'+r*.53,D,1.35)
 }
 // Gót chân đi qua cung nâng rồi lùi bằng đúng nhịp tiến của thân khi tì đất.
 // Hai đốt cứng: giải góc gối từ khoảng cách hông–gót, lật gối ở chân sau.
 function shank(x,y,heel,z,phase,bend,far,claw=false){
  const a=Math.atan2(v,u)+phase,co=Math.cos(a),lift=Math.max(0,Math.sin(a));
  const stride=(claw?16:20)*gait;
  const tx=heel-co*stride+bend*(4*load-3*punch),ty=z-(claw?13:17)*gait*lift+1.1*breathe;
  const dx=tx-x,dy=ty-y,L=claw?24:28,N=claw?25:28;
  const d=Math.min(L+N-.01,Math.max(1,Math.hypot(dx,dy)));
  const ang=Math.atan2(dy,dx)+bend*Math.acos(Math.max(-1,Math.min(1,(d*d+L*L-N*N)/(2*d*L))));
  const kx=x+L*Math.cos(ang),ky=y+L*Math.sin(ang);
  const low=Math.atan2(ty-ky,tx-kx),reach=Math.min(1.23,Math.hypot(tx-kx,ty-ky)/N);
  const dark=far?shade:body,lit=far?S:hi;
  at(x,y,ang,L/28,()=>{
   cut('M-4-4L6-10 21-6 30-2 29 5 9 8-4 3Z',dark,2.7);
   cut('M-3-4L6-9 24-4 7-3 0 2Z',lit,0);
   line('M10-2L21 0M8 3L14 4',K,1.6);
   if(!far)hinge(2,0,4.8);
  });
  at(kx,ky,low,reach*N/28,()=>{
   cut('M-5-4L8-6 24-3 32 1 21 4 4 5-6 2Z',far?S:split,2.4);
   line('M4-3L24-1',far?O:D,2);line('M10 3L18 2',K,1.6);
   if(!far){line('M6-4L7 4M11-3L12 3',O,2);hinge(0,0,5.6)}
  });
  at(tx,ty,gait*lift*.65*co+(claw?.28*bend:0),far?.85:1,()=>{
   if(claw){
    cut('M-4-5L3-4 9 9 0 5Z',far?O:D,2.2);line('M0-3L6 6',P,1);
   }else{
    cut('M-5-4L4-4 8 0 13 6-7 6Z',dark,2.5);
    cut('M4 1L10 1 15 7 7 5Z',far?O:P,1.6);line('M-3-1L4-2',lit,2);
   }
  });
 }
 function fangJaw(x,y,r,s,long=false){
  const gap=.08+.1*breathe+.05*gait*u+.46*load+.13*spent-.08*punch;
  at(x,y,r,s,()=>{
   cut('M-7-6L27-7 34-10 28 2 32 8 7 12-6 7Z',K,2);
   at(-3,3,gap,1,()=>{
    cut('M-4-3L14 3 35-2 27 7 4 10-5 4Z',red,2.8);
    cut('M0 2L13 5 29 1 23 6 5 8Z',O,0);
    cut('M4 0L8-5 10 2 13 3 16-4 19 2 29-7 26 3 8 5Z',D,1.45);
    hinge(-2,0,5)
   });
   cut('M-6-12L15-7 37-13 32-4 10 0-4-4Z',body,2.5);
   line('M3-9L16-6 32-10',hi,2);
   for(let j=0;j<4;j++)at(4+7*j,-4+(j===1?1:-j*.6),-.12,.95,()=>cut(j===3&&long?'M0 0L6-2 2 17-1 12Z':'M-1 0L5-1 3 7Z',j%2?P:D,1.1));
  })
 }
 function snake1434(){
  const scale='#242323',slate='#48413a',burnish='#d79946';
  const flow=.8*v+gait*1.6*u;
  // Vòng đuôi phía sau và mũi đuôi bọc sắt.
  at(17+u*1.9,76,.055*v-.16*load+.2*punch,1,()=>{
   cut('M9 7C-26 7-28-18-11-27C-15-21-12-17-12-14C-10-5 6-10 14-8Z',scale,3.2);
   cut('M-20-15L-16-25-6-34-8-21-14-11Z',body,2.5);
   line('M-18-16L-13-23-8-29',P,1.5);
   line('M-14-3L-9-12M-8 0L-4-9',O,2)
  });
  at(54+3*gait*u,79,0,1,()=>{
   cut('M-50 3C-54-17-27-27 5-23C30-22 55-13 51 1C46 17-9 9-25 9Z',scale,3.6);
   cut('M-44-3Q-32-19-3-17L19-15Q-1-12-13-7L-30-1Z',slate,0);
   line('M-44-4Q-29-22 2-20M16-20L26-18',D,1.8);
   line('M-38-10L-29-5-26 7M-24-17L-17-9-15 6M-8-20L-2-14',K,2.3);
   cut('M-28-16L-20-20-10-9-8 3-16 5-19-6Z',body,2.1);bolt(-20,-13,2.3)
  });
  // Cổ xoắn chữ S, trụ vào vòng đuôi.
  at(57+flow,61,-.03*v-.12*load+.17*punch,1,()=>{
   cut('M-25-46Q-33-23-8-9C10 2 18 7-3 19L18 26C45 5 32-13 14-25L1-44Z',scale,3.7);
   cut('M-14-39L2-40Q6-29 22-15Q35-4 28 9L19 18 7 14Q19 2 3-9Q-13-19-14-39Z',body,2.1);
   cut('M-10-28L0-33 15-19 8-13-3-19ZM12-11L20-15 27-6 18-4ZM20 0L28-3 27 5 20 10Z',P,0);
   line('M-7-13L8-13 16-22M7-4L18-4 27-10M12 5L22 3 31-3M9 13L21 12 28 8',K,2.1);
   line('M-15-14L-3-5 6 5',slate,2.5)
  });
  // Mang bành mở cùng đốt cổ.
  at(52+flow-7*load+16*punch,39+1.4*v+9*load-4*punch+5*spent,.034*u-.22*load+.27*punch+.09*spent,1,()=>{
   at(-3,-5,.08*v-.12*load+.17*punch,1+.065*load-.075*punch,()=>{
    cut('M10-19Q-13-37-35-31L-29-27Q-46-26-51-12L-45-13-51-3-48 13-43 10-41 21-31 27-30 22-19 28-6 22 9 24 5 15Z',scale,3.5);
    cut('M6-16Q-11-31-29-28L-22-23-38-21-45-12-39-12-45-3-41 8-35 5-33 15-24 19-23 14-9 22 5 19Z',R,2);
    for(let j=0;j<6;j++)at(1,-6,j*.327-.49,1-.045*j,()=>{
     cut('M0-3Q-29-3-47 5L-35 7-29 4-9 3 0 6Z',j%2?O:body,1.9);
     line('M-40 4Q-27 0-13 0',j%2?D:burnish,1.6)
    });
    cut('M13-19C-22-22-28 0-7 19L13 27-1 11C-9 1-4-11 13-11Z',body,2.4);
    line('M5-17Q-24-12-11 9L-6 16',P,2);
    hinge(-13,0,4.4)
   });
   cut('M-8-25L13-19 21-12Q1-3 20 12L23 16 14 22-6 9-15-4Z',scale,2.2);
   cut('M1-17L18-12 13-5 14 4 22 13 14 19-1 8-6-4Z',D,1.8);
   line('M-6-8L3-4 15-10M-4 0L4 4 15-2M1 9L12 12 17 6',K,2.2);
   // Mở hàm và thè lưỡi theo đà vồ.
   at(6,-18,.038*v-.095*load+.085*punch,1,()=>{
    cut('M4-4L40-5 46 1 16 3 29 21 13 16Z',K,2.5);
    at(11,1,.05*v+.32*load-.31*punch+.18*spent,1,()=>{
     cut('M-4-5Q8 7 30 16L24 23 14 22 5 16Z',scale,2.8);
     cut('M0 1L29 16 18 17 8 12Z',red,1.6);
     line('M8 15L17 20 23 20',D,2);
     cut('M23 15L29 7 28 16Z',W,1.35)
    });
    at(27,13,.087*u-.135*load+.062*punch,1-.25*load+.06*punch,()=>{
     cut('M-4-2Q10-4 20 7Q25 13 30 11L44 6 37 13 31 15 43 23Q30 22 20 14Q10 3-4 3Z','#c03822',1.3);
     line('M6 1Q15 3 19 9','#ff6435',1.4)
    });
    cut('M43-2L53 0Q52 11 46 18Q47 9 41 4Z',D,2);
    cut('M30-2L41 0Q42 11 34 22Q36 9 29 4Z',W,2.1);
    cut('M-18-25L-1-19-5-25 14-17 25-16 36-12 46-12 55-4 53 3 32 1 18 3 9 11 1 5-13 4-5-2-17-10-7-11Z',scale,3.2);
    cut('M-15-22L1-16 22-12 30-7 8-10 2-6Z',body,1.7);
    cut('M7-9L18-7 34-10 43-8 49-5 35-3 14 0Z',K,1.1);
    at(25,-6,.23,1.13,()=>{
     flex(1-.48*blink-.2*load+.13*punch,()=>{
      cut('M-12-4Q-5 9 9 2L12-3 4-2Z','#ffbe30',1.2);
      cut('M0-4L1.6 0 0 4-1.6 0Z',K,0);disk(-4,0,1,W,0)
     })
    });
    cut('M-4-19L4-14 17-15 36-10 28-7 13-9Z',burnish,2);
    line('M8-14L18-13 27-10',P,1.5);
    line('M14 2L30-1 40 0 52 1',D,1.8);
    line('M45-5L49-4',K,2.5);
    cut('M-7-8L8-6 14-2 7 5 1 2Z',body,1.8);hinge(6,-2,3.6)
   })
  });
  at(59+1.3*u*gait,86,.02*v,1,()=>{
   cut('M-52-6C-42-20-24-10-6-6Q11-2 25-10Q41-20 44-29C58-20 62 0 42 9Q18 20-7 12Q-31 7-43 13Q-57 6-52-6Z',scale,3.6);
   cut('M-49-3Q-42-11-25-7L-10-3Q8 4 27-4L37-10 29 1Q12 12-13 4Q-33-3-46 4Z',slate,0);
   line('M-49-2Q-42-14-17-6M-3-4Q25 4 40-17L44-23',D,2.1);
   line('M-42-9L-36-3-39 9M-28-8L-22-2-26 7M-14-4L-9 4-11 9M1-2L6 5 6 12M20-5L28 1 32 10M38-16L46-11 52-5',K,2);
   cut('M9-3L17-4 22 4 21 13 12 14 14 6Z',body,2.1);
   line('M13-1L17 5 16 11',burnish,1.5);bolt(17,6,2.4);
   cut('M37-17L43-25 52-20 56-12 53-5 48-12Z',body,2);
   line('M43-20L49-16 53-10',burnish,2)
  })
 }

 function reaper1434(){
  // Both hands ride the shaft. Brace on the back foot before the blade
  // comes through. The trailing hem follows the last shoulder turn.
  const night='#2a2431',violet='#655567',edge='#ae8891';
  const rise=1.9*v-2.4*gait*Math.abs(v)-5*load+5*punch+3*spent;
  const X=60+lunge-7*punch+gait*u*2,Y=49+rise;
  const angle=.24+.035*u-.43*load+.7*punch+.18*spent;
  const handX=X+35-3*load+2*punch,handY=Y+5-4*load-4*punch;
  const px=handX+Math.sin(angle)*14,py=handY-Math.cos(angle)*14;
  const qx=handX-Math.sin(angle)*5,qy=handY+Math.cos(angle)*5;
  at(X,Y,.027*u-.11*load+.14*punch,1,()=>{
   // Back skirt, torn pennants and the sweep of the long overcoat.
   at(-11,5,.073*u+.11*gait+.15*punch,1,()=>{
    cut('M9-13Q-20-21-48-10L-34-8L-55 5L-46 5L-53 16Q-38 7-9 13Z',body,3.3);
    cut('M-49 1L-29-8L-34-10Q-16-16-4-11L-20-8Z',hi,0)
   });
   at(-14,8,.082*v+.15*gait-.08*load+.1*punch,1,()=>{
    cut('M19-14Q-13-6-44 9L-31 8L-51 28L-41 24L-46 34L-22 23L-31 34L1 26Z',night,3.3);
    cut('M-45 22L-13 2L-20 12L4 2L-27 20L-24 14Z',violet,0)
   });
   cut('M-18-9L9-16L23-8L18 9L26 34L19 30L23 49L4 42L-9 50L-5 34L-37 44L-26 30L-45 36L-26 11Z',night,3.8);
   cut('M-4 4L15 3L18 41L10 33L9 39L3 37L7 17L-1 27Z',violet,0);
   cut('M-1-4L-9 32L-24 38L-14 21L-34 30L-17-4Z',body,2.5);
   cut('M-10 12L-27 25L-16 8Z',hi,0);
   cut('M4 0L9 1L1 34L-5 42L-1 26Z',D,2);
   line('M-15 25L-21 32M8 13L12 28',K,1.5);
   // Hood folds forward over an unbroken black mask, with one green slit.
   at(5,-11,.038*v-.13*load+.19*punch,1,()=>{
    cut('M-19 10L-10-10L-19-15L8-22L20-17L28-8L22-8L18 7L8 14Z',violet,3.2);
    cut('M-11-14L9-20L18-16L5-16L-7-7L-2-12Z',hi,0);
    cut('M-6 6L1-9L13-15L22-9L17 8L10 14Z',K,2.7);
    line('M-7 4L1-10L13-16L22-10',D,1.8);
    at(12,-3,.24,.9,()=>flex(1-.45*blink-.16*load+.12*punch,()=>{
     cut('M-10-3Q0-8 9-4Q3 8-10-3Z',fire,0);
     cut('M2-5L5-2L2 3L0-2Z',K,0);disk(-3,-3,1.4,W,0)
    }));
    cut('M-18 1L-9-2L7 12L17 10L6 18L-18 7Z',body,2.1)
   });
   // Bone pauldron and brass fulcrum.
   at(-16,-5,.041*u+.14*load-.1*punch,1,()=>{
    for(let j=0;j<3;j++)at(-12+8*j,1-1.8*j,.1*j-.2,.94-.12*j,()=>{
     cut('M-3-4L5-5Q0 5 1 18Q-6 10-3-4Z',D,2.2);
     line('M-1 1L-1 9',P,1.7)
    });
    cut('M-27 5Q-8-16 10-8L19 1L13 7Q-1-6-27 5Z',D,3.1);
    cut('M-20 1Q-6-10 7-7L10-4Q1-7-20 1Z',P,0);
    hinge(10,2,5.5)
   })
  });
  hose('M'+(X+11)+' '+(Y+2)+'L'+(X+21)+' '+(Y+7)+'L'+px+' '+py,5,D);
  at(handX,handY,angle,1,()=>{
   hose('M0-46V39',4.4,S);
   cut('M-4 28L4 28L0 44Z',D,2.1);
   // Counterhook and a broken cutting edge framing the head.
   cut('M-94 3Q-76-36-42-46L-25-46L-27-50L-6-52L8-49L19-36L5-39L-2-34L-14-38L-35-35L-39-38L-42-33Q-69-25-94 3Z',D,3.4);
   cut('M-85-7Q-56-38-9-42L-13-39L-35-36L-39-39L-43-34Q-66-28-85-7Z',W,0);
   line('M-62-33L-57-31L-55-28M-31-42L-25-42',S,1.6);
   etch(-22,-49,.14,3,6);
   cut('M-10-51L0-56L10-47L5-35L0-26L-5-37Z',S,2.7);
   hinge(0,-44,6);
   cut('M-3-28L4-29L3-24L-4-23Z',D,1.8);
   cut('M-6-17L0-20L5-16L4-10L-3-9L-7-13Z',D,2.2);
   line('M-4-16H3M-5-13H3',K,1.4)
  });
  // Forward sleeve pivots at the gilded clasp. Keep its cuff on the shaft.
  const dx=qx-(X-5),dy=qy-(Y-1);
  at(X-5,Y-1,Math.atan2(dy,dx),Math.hypot(dx,dy)/40,()=>{
   cut('M-1-5L13 0L24-5L30 7L18 26L17 17L6 23L8 13L-2 5Z',body,3);
   cut('M4 1L12 3L21 0L12 8Z',hi,0);
   cut('M14 4L31-8L40-4L40 2L22 6L15 10Z',D,2.7);
   line('M24 2L34-3',S,1.65);
   cut('M35-5L40-7L45-4L46 1L42 6L35 4Z',P,2.4);
   line('M39-3L44-2M38 0L44 1M38 3L43 4',K,1.45);
   hinge(0,0,5)
  })
 }

 // Sao Băng · sao tám mũi vỡ vỏ. Vành sao xoay quanh một mắt cố định.
 function meteor1434(){
  const r=.09*v-.67*load+.49*punch-.1*spent;
  const x=66+2*u+1.8*gait*v+lunge*.84,y=51+v*2+gait*3*u+5*load-5*punch;
  const coal='#322021',ash='#73251b',hot='#e34720',flash='#ffb32f';
  at(x,y,0,1,()=>{
   // Ba dải mảnh vỡ cùng hướng bay, trễ pha so với tâm.
   at(-20,-17,.07*v+.11*load-.1*punch,1,()=>{
    cut('M12 8L-29-1-20-7-52-18-28-20-37-34-3-23Z',ash,2.6);
    cut('M-6-6L-46-16-24-15-18-12-25-23 2-16Z',hot,0);
    cut('M8-2L-18-14-11-13-27-25-14-20-24-43 5-24Z',K,2.2);
    cut('M-12-21L-19-37-2-23 1-12Z',O,0);
    line('M-12-19L-4-12M-33-15L-18-10',flash,1.6)
   });
   at(-38,-9,.09*u-.1*load,1+gait*.09,()=>{
    cut('M-29-6L-17-7-3-1-10 1Z',red,2);cut('M-13-22L-24-28-12-28-5-20Z',O,1.9);
    cut('M-21 12L-12 6 1 8-11 12Z',hot,1.8)
   });
   at(0,0,r,1,()=>{
    // Vành giáp tán đinh. Không xoay nhãn cầu.
    for(let j=0;j<8;j++)at(0,0,j*Math.PI/4+.19,1,()=>{
     const long=j%2===0;
     at(0,-18-2.8*load+1.5*punch,.06*u,1,()=>{
      cut(long?'M-14-2L-8-16 0-37 5-21 6-15 14-4 3 3Z':'M-13-5L-7-13 1-31 12-6 7 0Z',j%3?coal:ash,3.1);
      cut(long?'M-10-7L-1-29 1-14-3-17-1-8Z':'M-10-6L1-21-2-9Z',j%2?O:hot,0);
      line(long?'M-8-12L0-31':'M-6-11L0-26',long?P:D,1.5);
      line('M3-14L9-6',red,1.7)
     })
    });
    disk(0,0,30,split,2.9);disk(0,0,26,K,1.6);
    for(let j=0;j<6;j++)at(0,0,j*Math.PI/3,.93,()=>{
     cut('M-17-22L-10-32 7-32 15-28 10-23-6-23Z',j%2?S:O,2.1);
     line('M-12-28L-8-31 5-31',D,1.7);bolt(-6,-27,2.1)
    });
   });
   at(.8,0,-.39+.055*u,1,()=>{
    flex(1-.42*blink-.2*load+.05*punch,()=>{
     cut('M-26 0Q-5-33 26-4Q14 14-4 15Q-21 13-26 0Z',hot,2.6);
     cut('M-22-1Q-8-20 19-8Q4-7-2 11Q-14 11-22-1Z',flash,0);
     cut('M-23-2Q-18-6-7-10L-13 0-18 3Z',P,0);
     at(3+u*2,0,.22,1,()=>{
      cut('M-1-16C-8-7-8 4 0 14Q10 0-1-16Z',K,1.5);
      disk(-4,-7,2.5,W,0)
     });
     line('M-18 5L-9 7M14-5L20-5M12 6L17 3',ash,1.3);
     line('M-24-3Q-6-25 24-8',K,3.6)
    })
   })
  })
 }

 // Mồm Cống. Hai nửa hàm sập quanh trục van phía sau. Các ống
 // hợp thành chân đế để cả khối giữ nguyên điểm chạm khi ngửa cổ.
 function sewer1434(){
  const sludge='#38432b',moss='#777844',wine='#571d19',flame='#e64923';
  const x=42+.5*lunge+1.7*gait*u,y=56+nod+.7*dip;
  for(const s of [-1,1]){
   at(52+25*s,76,s*.12+.04*v,.92,()=>{
    hose('M3-5C38-15 45-1 27 10Q18 17 38 17',6,sludge);
    at(11,5,s*.16*u+.27*load-.09*punch,1,()=>{
     cut('M-14 8L-4-4Q13-12 24 5L33 13 22 10 24 16 8 11-4 17-16 15Z',sludge,3.2);
     line('M-10 7Q3-6 15 3',moss,2);etch(8,6,.13,3,6)
    })
   },s)
  }
  at(x,y,.04*v-.15*load+.095*punch,1,()=>{
   // Song sắt cong và hai ống xả.
   at(-6,-17,-.16-.15*load,1.04,()=>{
    valve(-15,-7,-.37,.93);valve(12,-11,.08,1);
    disk(0,0,28,S,3.7);disk(0,0,23,K,2.8);
    for(let i=-2;i<=2;i++)line('M'+(i*8)+' '+(-21+1.62*i*i)+'v30',O,3.7);
    line('M-22-11Q-1-38 21-11',D,1.8);
    bolt(-24,-4,3);bolt(-7,-24,2.7)
   });
   hose('M-19 23C-55-18-17-17-33-39',6,sludge);
   hose('M-13 26C-44-7-23-19-7-18',7,moss);
   cut('M-26 15L-27-7-13-23Q21-40 60-20L38-11 23 3Q36 19 61 22L38 34 0 35Z',sludge,3.6);
   cut('M-5-5Q13-35 54-21L48-14 24-4 27 9 58 25 19 32 2 20Z',wine,3.1);
   cut('M8-2Q17-21 49-23L28-11 20 2 23 12 13 14Z',K,0);
   // Lưỡi chẻ neo ở vòm họng.
   at(12,7,.07*v-.08*load-.24*punch,1,()=>{
    cut('M0 3Q17 5 31-4T62-1L50-3 57 4Q45-2 36 6L24 18 6 22Z','#a63325',2.6);
    line('M9 9Q17 7 33-2',flame,2.6)
   });
   at(0,9,.046*u+.115*load-.22*punch,1,()=>{
    cut('M-9-2Q12 12 36 11L74 4 66 19 41 30 9 27-11 12Z',sludge,3.2);
    cut('M-1 2Q30 23 73 6L66 13 38 21 12 18Z',moss,0);
    for(let i=0;i<7;i++)at(12+i*8.6,10+3*Math.sin(i*.71),.22-i*.066,i===6||i===2?1.14:.8,()=>{
     cut('M-4 2L-1-9 5-14 3-4 5 3Z',D,1.9);
     line('M-1-2L2-9',W,1.35)
    });
    line('M1 14Q35 34 65 17',moss,2.2);bolt(22,21,3);bolt(49,21,3)
   });
   at(-2,-5,-.11-.04*u-.14*load+.39*punch,1,()=>{
    cut('M-20 13Q-10-25 25-34L44-34 39-30Q63-30 78-14L73-13 80-2 61-9Q33-16 8 10L-5 16Z',sludge,3.6);
    cut('M-13 3Q4-31 36-31L25-25 48-26 63-17 36-21 13-14Z',moss,0);
    cut('M4 1Q32-26 71-12L67-7 48-9 16 3Z',wine,2.4);
    for(let j=0;j<7;j++)at(12+9.4*j,-2-9*Math.sin(j*.43),.13-j*.047,j===2||j===6?1.23:.85,()=>{
     cut('M-5-3L4-2Q0 3 3 16Q-3 12-5-3Z',P,1.9);
     cut('M-4-1L0 1 1 12-3 6Z',O,0)
    });
    hose('M-6 4Q29-28 75-10',4,sludge);
    line('M20-11Q32-17 54-16',D,1.65);
    for(let i=0;i<4;i++)at(36-12*i,-23+3.8*i+1*i*i,-.18,1-i*.109,()=>{
     disk(0,0,7,red,2.4);disk(0,0,4.8,flame,1.45);
     disk(1,-.6,2.4+1.05*load,'#ffcd54',0);disk(2,-1.75,1.2,W,0)
    })
   });
   at(-13,10,.1*u+.28*load-.3*punch,1,()=>{
    cut('M-2-17L12-10 19 5 8 20-8 21-16 9-12-9Z',S,3.3);
    disk(0,2,12,K,2.8);disk(0,2,9,red,1.9);
    line('M-8 2H8M0-6V10',D,2.8);hinge(0,2,4.6)
   });
   hose('M-23 14Q-44 6-34-9Q-26-18-21-8',4,sludge);
   hose('M-17 21Q-8 34 14 29T34 36',4,sludge)
  })
 }

 // Hoa Huyết. Chân rễ giữ đất, đài hoa rướn một nhịp trước khi cắn.
 function flower1434(){
  const stem='#464527',vein='#938044',blood='#a12b1c',rose='#dc4926',umber='#541d17';
  const x=60+2*u+1.8*v*gait+lunge,y=45+1.6*v+dip+1.3*gait*u;
  for(const s of [-1,1]){
   at(59+s*12,64,.08*u*s+.16*load,.91,()=>{
    cut('M-7 1L13-4 36-2 47 8 36 5 22 13 11 27 12 16-5 22Z',stem,3.3);
    at(31,6,-.24+s*.21*v+.33*load-.36*punch+.24*gait*s*u,1,()=>{
     cut('M-9-6L11-5 23 5 31 30 20 16 10 14 8 6-8 4Z',stem,3.1);
     cut('M11 0Q29 10 29 28L18 14 14 12Z',D,2.3);
     line('M-4-4L9-3 16 1',vein,2.1);hinge(4,1,4)
    });
    at(9,14,-.14+.27*gait*s*u-.12*s*v,1,()=>{
     cut('M-3-6L14-2 20 11 15 25 11 13 4 12-7 7Z',B,3);
     cut('M12 3L18 9 15 23 13 12 9 9Z',P,1.8);
     line('M-3 0L7 1',O,2)
    })
   },s)
  }
  at(x,y,.045*v-.21*load+.14*punch,1,()=>{
   // Hai tầng cánh không đều, xoắn ngược vào lõi.
   for(let j=0;j<7;j++){
    const a=j*.8976+.21;
    at(0,0,a+.04*u,.94-.16*Math.cos(a+Math.PI/2),()=>{
     at(0,-12,.13*u+.32*load-.16*punch,.99,()=>{
      cut('M-13 1Q-27-16-10-29L-3-30 3-38 8-30Q22-25 16-6L9-7 2 4Z',umber,3.1);
      cut('M-12-6Q-16-19 2-34L3-25 12-24 5-16-3-15Z',blood,0);
      line('M-13-12Q-11-21-3-24',O,1.8)
     })
    })
   }
   for(let j=0;j<6;j++){
    const a=j*1.0472-.16;
    at(0,0,a+.027*v,1+.09*Math.sin(2*a)-.04*Math.cos(a*3),()=>{
     at(0,-16,.06*u+.37*load-.22*punch,1-.09*load,()=>{
      cut('M-14 1C-26-9-18-26-10-30L-11-23Q-3-37 14-35L22-28 13-28 18-17 10-6 0 4Z',blood,3.2);
      cut('M-14-4Q-13-21 9-32L1-22 13-22 4-17 8-14Z',rose,0);
      cut('M-14-1L-5-7 2-20 4-13 14-19 6-3Z',umber,0);
      cut('M3-31Q17-39 27-27Q16-31 10-24Z',D,1.8);
      line('M7-31Q16-35 21-30',P,1.5);line('M-12-9L-6-20-8-14',P,1.35);
      etch(-14,-15,.18,3,6)
     })
    })
   }
   disk(0,1,26,umber,2.8);disk(0,1,23,K,1.3);
   for(let j=0;j<12;j++)at(0,1,j*Math.PI/6+.06*u-.46*load+.51*punch,1,()=>{
    at(0,-21,.15*u+.15*load-.3*punch,.95,()=>{
     cut('M-5-3Q-1-6 3-4Q0 4 6 12Q-4 8-5-3Z',j%3?P:D,1.55);
     line('M-4-3L-1 3',O,1.2)
    })
   });
   eye(2,1,8+3*load-2*punch,-.37,'#ff7135')
  })
 }

 function hound(){
  const cat=m==='cat',lion=m==='lion',pipe=m==='pipe',tiger=m==='clock';
  const x=52+lunge,y=53+dip+nod;
  // Échine et queue : les deux sections de câble suivent le bassin en retard.
  at(x-27,y-2,-.25+.34*u-.45*load+.14*punch,1,()=>{
   hose('M5 3Q-16 3-16-19',cat?5:7,pipe?O:split);
   at(-16,-17,-.49+.43*v,.96,()=>{
    if(cat||tiger){hose('M0 0Q-10-33 18-31Q33-23 18-17',4.5,body);spike(20,-16,2.93,.62,hi)}
    else{cut('M-3 3L-9-7-6-25 4-16 6-3Z',body,2.6);line('M-5-17L1-5',hi,2.4)}
    hinge(0,0,4)
   })
  });
  shank(x-17,y+4,23,86,Math.PI,1,true);
  shank(x+23,y+1,84,87,0,-1,true);
  at(x,y,turn,1,()=>{
   cut('M-33 6L-28-14-6-16 14-28 41-20 35 12 20 16 9 8-17 15Z',shade,3.8);
   cut('M-32-4L-23-18-3-19 13-28 32-24 23-12-4-5-15-9Z',body,2.5);
   cut('M-27-12L-21-18-3-18 13-26 26-24 17-19-7-13Z',hi,0);
   for(let i=0;i<4;i++)at(-13+8*i,-6-i*1.6,-.38+i*.07,.82,()=>{
    cut('M-3-7L3-8 1 1 7 13 0 10-5 0Z',i%2?S:O,1.8);line('M-2-4L-1 4',D,1.5)
   });
   if(pipe){valve(-16,-13,-.82,.95);valve(-1,-17,-.48,1.11)}
   else if(tiger){wheel(-6,-10,1.15);line('M-8-21L-6-10 1-6',P,2)}
   else for(let i=0;i<(cat?2:4);i++)spike(-17+i*10,-16-i*2,-.93,.54+i*.09,i%2?D:body);
   if(lion)for(let i=-3;i<=3;i++)spike(24,0,1.08*i,1.45,hi);
   hinge(-22,1,7);hinge(22,-5,8)
  });
  shank(x-19,y+4,31,91,0,1,false);
  shank(x+22,y,78,91,Math.PI,-1,false);
  if(lion)return at(85-14*load+14*punch,46+4*u+9*load-6*punch+6*spent,.08*v-.31*load+.25*punch,.96,()=>{
   for(let j=0;j<10;j++)spike(Math.cos(j*.63)*23,Math.sin(j*.63)*22,j*.63+1.3,.75,hi);
   cut('M-24-8L-30-33-6-19 12-33 16-7 31-5 23 20-12 24-26 8Z',body,3.9);
   cut('M-22-6L-25-23-10-11 15-4 0 8-21 10Z',B,1);
   eye(0,-4,11,.25);grin(4,15+2*v,-.06,.92,6);
   bolt(-18,7);line('M-20-17L-9-9 8-7',P,1.9);
    eye(-13,-10,11,.43);eye(12,-13,13,-.5);
    spike(1,-21,-.32,.87);disk(2,1,6,R);ribs(-14,34,.08,.96,5)
  });
  // Crâne basculant, cou en soufflet, gueule indépendante.
  at(77+lunge,43+dip+nod+2*u,turn*1.4+.035*u,1,()=>{
   cut('M-15-2L-15-24-3-18 4-14 22-16 32-3 18 14-6 16Z',split,3);
   if(cat){spike(-7,-15,-.38,1.17,hi);spike(17,-13,.45,1.12,body)}
   else {cut('M-14-7L-26-31-4-21 5-8Z',body);line('M-20-24L-8-13',P,2)}
   if(tiger)for(let j=0;j<4;j++)spike(-10,j*7-14,-1.75+.32*j,1.14,hi);
   cut('M-16-9L-3-22 19-17 33-4 40-3 32 5 1 10Z',body,3.4);
   cut('M-13-10L-2-20 17-16 25-8 10-12Z',hi,0);
   cut('M-6-3L2-12 26-7 19 4 1 5Z',K,1);
   eye(11,-4,10,.19);hinge(-9,3,5);
   fangJaw(7,13,-.08,cat?.72:1,tiger);
   if(cat)line('M22 5L44-1M21 8L41 12M8 7L-17 8',D,1.5);
   if(pipe)valve(-16,-6,-.92,.8);
   if(tiger)line('M2-18L3-11M12-16L14-11',K,2.8)
  })
 }
 function crab(){
  const armor=m==='armor',hook=m==='hook'||m==='bin',mouth=m==='mouth',classic=armor||id==='crawler';
  const x=58+lunge*.7,y=53+dip+nod,fork=id==='cua-kim-sat';
  for(let s of [-1,1]){
   if(hook)shank(x+s*18,y,57+s*41,81,s>0?0:Math.PI,s,true,true);
   else leg(59+s*21,64+v*s*4,-s*.16,1.02,s);
   shank(x+s*11,y+4,60+s*17,86,s>0?Math.PI:0,s,true,true)
  }
  if(classic)at(59-5*load+8*punch,53+2*v+9*load-9*punch+4*spent,.04*v-.16*load+.16*punch,1,()=>{
   if(armor){valve(-22,-15,-.36,.92);valve(16,-20,.43,.76)}
   else for(let i=-2;i<=2;i++)spike(13*i,-15+Math.abs(i)*5,i*.41,.88,hi);
   cut('M-37 7Q-42-25-6-30L21-24 39-9 38 14 9 26-27 21Z',B,3.7);
   cut('M-39-2Q-22-45 12-33L36-19 43-4 16-11-4-1-26-6Z',body,3.5);
   line('M-34-6Q-19-29-6-29L5-26',hi,3.1);etch(7,-28,.24,8,10);
    eye(-9,-7,10,.29);eye(14,-9,12,-.28);grin(4,13,.03,.99,7);
   if(armor){cut('M-42-4L-19-29-3-38 26-34 40-10 14-15-11-11Z',hi);etch(-9,-29,0,11,10);bolt(19,-23)}
   if(id==='gac'){
    cut('M-36-28L-21-44 24-39 46-18 23-25 0-21Z',S);
    line('M-21-9L-13 19M24-11L17 16M-3-9L1 17',O,4)
   }
  });
  else at(x,y,turn*.84,1,()=>{
   cut('M-36-5L-24-22 1-29 34-14 39 2 27 22-9 23-31 9Z',shade,3.8);
   cut('M-36-6L-25-28-5-36 24-28 39-10 6-5-16 3Z',body,3.5);
   cut('M-34-8L-23-26-2-34 24-27-8-22-14-10Z',hi,0);
   cut('M-28-4L-10-24 15-21 31-14 1-15-8-4Z',split,1.55);
   if(mouth){
    for(let j=0;j<3;j++)spike(j*12-15,-24-Math.sin(j+1)*3,j*.45-.92,.56+j*.11,j===1?D:body);
   }
   if(m==='bin'){valve(-21,-20,-.45,.79);valve(12,-22,.24,.69)}
   if(id==='rac81')at(-26,-25,-.24-.61*load+.16*u,1,()=>{
    cut('M-12 0L-5-12 18-16 49-11 62-3 52 0Z',S,3);line('M-5-6L53-7',D,2);
    hose('M12-12L19-21 35-18 36-11',3)
   });
   if(id==='banh-mi-rang'){cut('M-43 4Q-44-22-14-34Q17-45 42-14L-1-6Z',hi);line('M-28-23L-17-15M-13-30L0-18M3-33L17-21',S,3)}
   at(-2,0,.13*v-.28*load,1,()=>{
    if(mouth){
     disk(24,10,20,O,3);disk(24,10,16,K);at(24,10,rot+load*.4-punch*.6,1,()=>{
      for(let j=0;j<10;j++)at(0,0,j*.628,.42,()=>spike(2,34,0,1.1))
     });disk(24,10,5,fire,1);eye(-5,-6,12);
    }else{
     eye(-7,-5,10,.35);eye(16,-7,11,-.31);
     at(3,13,.08+.09*breathe,.87,()=>grin(1,0,0,1,7))
    }
   });
   if(id==='ghe-mat-den')cut('M-32-4L-26-36 21-46 31-8 22-5 16-34-17-29-19-2Z',red);
  });
  for(const s of [-1,1]){
   shank(x+19*s,y+2,58+35*s,91,s>0?.35:Math.PI+.35,s,false,true);
   if(hook)at(x+s*25,y+1,s*(.22*v-.7*load+.55*punch),.88,()=>{
    hose('M0 0L17 12 29-5',6,S);hinge(16,11,4);
    at(28,-5,-.25+.19*v,1,()=>{
     cut('M-5 8L-10-12-1-36 5-10 12-2 3 9Z',fork?O:body);
     at(3,-1,.56*load-.27*punch+.1*v,1,()=>cut('M-1 1L12-28 18-10 9 2Z',hi));
     hinge(0,0,5)
    })
   },s)
  }
 }
 function wing(){
  const fly=m==='fly',bat=m==='bat',halo=m==='halo';
  const sweep=(fly?.53:.74)*v-.58*load+.59*punch+gait*.09*u;
  const lift=2*u+nod+dip;
  for(const s of [-1,1])at(60+s*8,46+lift,s*(sweep-.11),.92,()=>{
   if(fly){
    for(let i=0;i<2;i++)at(0,0,i*(.66+.24*u),1,()=>{
     cut('M0 0Q12-47 43-51L55-40 44-18 17-4Z','#a5985b',2.4);
     cut('M2-2L43-47 52-40 44-29 13-3Z','#d4c787',0);
     line('M2-2L43-46M22-22L27-41M26-25L47-33',S,1.7)
    })
   }else{
    cut('M-5 2L13-17 25-26 32-22 21 9 5 26Z',body,3);
    cut('M3 2L24-21 16 11 6 19Z',split,1);
    at(25,-21,.41*u-.46*load+.5*punch,.98,()=>{
     cut('M-3-4L15-13 40-9 33-1 37 25 26 15 13 37 9 25-8 31Z',body,3);
     cut('M3 0L29-6 21 15 14 29 11 13-3 21Z',shade,1.5);
     line('M-1-2L15-10 34-8M2 1L24 12M0 2L11 22',hi,2.2);
     if(halo)for(let j=0;j<3;j++)spike(14+j*8,9-j*4,2.77,1.3-j*.17,D);
     if(bat)spike(5,-3,-.68,.62,D);
     hinge(0,0,4.7)
    })
   }
  },s);
  at(60+5*punch,51+lift,.09*u-.14*load+.19*punch,.97,()=>{
   if(m==='shard'||m==='kite'){
    cut('M0-43L31-6 1 42-33-8Z',hi,4);cut('M0-35L-23-5 1 31 18-9Z',B);
    line('M-12-9L0-3-7 21M21-4L8 4 13 19',D,1.5);
    for(let i=-1;i<=1;i+=2)at(0,35,i*.5+.34*v,1,()=>hose('M0 0Q15 7 13 18',2),i)
   }else{
    cut('M-19-17L-6-28 15-25 24-5 18 20 1 38-19 12Z',B,3.4);
    cut('M-16-11L-6-26 11-22-3-18-13 2Z',body,0);
    if(bat){
     for(let s of [-1,1])at(12*s,-16,s*(.21+.15*u),1,()=>{
      cut('M-4 4L-7-19 9-31 8-5Z',O);line('M0-5L4-20',S,2.5)
     },s);
     for(let j=0;j<3;j++)line('M-10 '+(20+4*j)+'l'+(18-2*j)+' 1',O,2)
    }else if(fly){
     for(let s of [-1,1])at(8*s,-6,s*.33,1,()=>{eye(1,-4,12);hose('M0-9L1-21 11-29',2.5,O)},s);
     at(0,2,.36*u-.76*load+.43*punch,1,()=>{hose('M0 0L6 21 2 31',5,O);spike(2,24,3.05,.97,D)})
    }
   }
   if(halo){
    at(0,-33,.21*u,1,()=>{disk(0,0,26,O,2.3,6);disk(0,0,21,K,0,3);line('M-21-2L16-5',P,1.8)});
    ribs(-13,25,0,.93,5);for(let i=-1;i<=1;i+=2)spike(i*18,18,Math.PI+i*.31,.89)
   }
   if(m==='shard')for(let i=-1;i<=1;i+=2)at(i*(39+14*load-14*punch),8+12*punch,i*(.33-.9*load+1.34*punch),.89,()=>{
    cut('M-10-19L9-31 12 2-2 30Z',hi);line('M4-20L1 9',P,3)
   });
   if(!fly){eye(1,-4,16,.09);grin(2,14+4*load,0,.6,5)}
  })
 }
 // Hổn tạp thiết bị của khu bến và băng đêm. Mỗi khớp gắn vào mốc trên bản vẽ.
 function scooter(){
  const tilt=-.27*load+.15*punch,hop=2*nod+3*spent;
  for(const s of [-1,1])at(56+34*s,78+hop*(s>0?.4:.2),0,1,()=>{
   wheel(0,0,s<0?.97:1.12);
   cut('M-20-12Q-9-29 16-16L19-9Q-5-20-20-6Z',body,2.6);
   line('M0 1L-9-27',K,7);line('M0 1L-9-27',O,3)
  });
  at(54+lunge*.4,50+hop,tilt,1,()=>{
   cut('M-41-5L-7-23 36-13 51 5 25 20-7 20-40 11Z',body,3.8);
   cut('M-43-5L-32-28-12-17 8-28 30-20 17-6-18 2Z',split,3);
   line('M-36-3L-16-10 2-13M-3 13L18 15 35 7',hi,3.4);
   at(-36,-7,.13*v,.95,()=>{
    valve(-3,3,-.93,1.29);valve(4,-1,-.42,1.04)
   });
   ribs(-24,2,-.1,.75);hinge(4,3,8);
   at(27,0,.14*v-.2*load,1,()=>{
    cut('M-16 0L-17-23-5-30 15-27 30-9 22 2Z',body,3.3);
    line('M-15-21L6-28 16-22',hi,2.9);
    fangJaw(1,1,0,.89);eye(10,-14,11);
    hose('M-14-14Q-6-50 25-38',3,S);disk(24,-38,6,P,2);
    line('M-11-18L-18-34-26-34',D,2)
   })
  })
 }
 function sentinel(){
  // Móc câu gập đuôi thành một ống sống. Quán tính của đầu trễ hơn cuống.
  for(let i=0;i<10;i++){
   const r=i/9,a=r*3.94+1.01;
   at(61+30*Math.cos(a)+v*(6-4*r)+r*lunge,52+35*Math.sin(a)+r*dip,1.43+a+.11*u,.51+.59*r,()=>{
    cut('M-15-6L-4-13 11-9 15 2 8 9-9 8Z',i%2?split:body,2.4);
    line('M-10-7L-3-10 8-7',i%2?S:hi,2.2);
    spike(-3,-6,-.91,.68,body);hinge(4,2,4)
   })
  }
  at(81+2*v+lunge,34+dip+3*u,.08*u-.24*load+.25*punch,1,()=>{
   cut('M-24-11L-12-22 6-22 23-8 16 12 0 29-17 8Z',D,3.4);
   cut('M-21-11L-10-21 6-20 16-12-5-14-8 13Z',P,0);
   cut('M-16-6L-6-12 7-6 12 12 3 9-5 21Z',K,2.6);
   eye(-1,-1,9,.25);hinge(-17,2,4);
   at(8,12,.16*u-.62*load+.47*punch,1,()=>cut('M-5 1L6-5 4 19-8 25-2 15Z',O))
  })
 }
 function hand(){
  // Phần cổ tay xoáy theo làn khói. Năm ngón gập từ xa đến gần.
  at(55+lunge,44+dip+nod,.1*u+.15*load+.21*punch,1,()=>{
   for(let j=3;j>=0;j--)at(-9+j*5,-6-j*6,rot*.46+j*.41,1,()=>{
    disk(0,0,30-j*3,j%2?red:body,2,16-j*2);
    line('M-19-1Q-2-13 14-4L2 1',j%2?hi:O,2.5)
   });
   for(let j=-2;j<=2;j++)at(j*12,7-Math.abs(j)*3,-j*.31+.083*j*v,1-Math.abs(j)*.115,()=>{
    cut('M-9-5L9-8 6 21-5 26Z',patina,2.9);line('M-4-4L-3 18',D,2.1);
    at(0,20,j*(.13*u+.38*load-.19*punch),1,()=>{
     cut('M-6-2L6-6 7 12 0 31-3 13Z',body,2.9);
     line('M3 0L3 13 0 23',hi,2);hinge(0,0,4.9)
    })
   });
   cut('M-32-5L-22-23 8-29 31-14 30 8 6 19-19 14Z',shade,3.7);
   line('M-23-5L-14-18 6-22M-14 9L6 13 24 2',O,2.2);
   eye(0,-3,17,-.15,'#fa5e35')
  })
 }
 function deck(){
  at(60+lunge*.7,52+nod+dip,turn*.7,1,()=>{
    for(const s of [-1,1])at(38*s,10,s*(.18+.25*v-.44*load),1,()=>{
     cut('M-6-7L8-4-1 11 5 19-10 35-4 19-8 11Z',D);line('M-4 6L3 0M-5 20L0 15',red,2.5)
    },s);
    at(0,-19,.17*v-.3*load,1,()=>{
     hose('M-29 8C-52-42 23-21 11-39Q57-38 20-6Q11 5-4 3Q-31-6-3-18T17 2',4.1,O);
     line('M-3-31L-19-22 3-11',P,1.5)
    });
    cut('M-43-14L-27-27 39-20 48-9 42 21-21 25-44 13Z',patina,3.6);
    cut('M-43-14L-27-26 39-20 47-11-24-5Z',hi,1.6);
    cut('M-23-4L43-10 40 19-20 22Z',shade,2.4);
    for(const j of [-1,1])wheel(-4+8*j,7,.47);
    eye(26,4,13,-.12);hinge(-32,0,6);
    for(const s of [-1,1])shank(15*s,20,23*s,40,s>0?0:Math.PI,s,false,true)
  })
 }
 function jelly(){
  // Ống áp lực lệch pha với buồng hơi.

  const cap=m==='cap',hood=m==='hood'||m==='net',radio=m==='radio';
  for(let i=-2;i<=2;i++){
   const x=60+i*8,h=(i%2?39:35)+5*Math.sin(i)*u+3*punch;
   hose('M'+x+' 50q'+(i*(13+5*load-6*punch)+8*v)+' 13 '+(i*(9-8*load+5*punch)+7*u)+' 24t'+(12*v-i*3)+' '+(h-22),i===0?6:3.5,i%2?hi:body)
  }
  at(60-5*load+6*punch,40+v*4-8*load+7*punch+6*spent,.09*u-.2*load+.28*punch,1,()=>{
   if(m==='cup'){
    for(const side of [-1,1])at(side*17,-1,side*(-.8*load+1.15*punch+.18*u),1,()=>{
     hose('M-2 0Q28-14 30 13Q32 32 15 25',4.8,red);
     hinge(25,0,3.8)
    },side)
   }
   if(cap||hood){
    cut('M-43 11Q-39-31 6-31Q40-28 44 11L29 7 16 16-5 11-25 19Z',body,3.8);
    line('M-36 3Q-26-26 9-27',hi,4);
    if(cap){
     cut('M-37 3L-21-20 1-29 16-24 8-6 1 13-23 18Z',patina,1.5);
     for(let j=0;j<3;j++)at(-20+j*16,-19-j%2*5,(j-1)*.48+.16*v,1,()=>{hose('M0 1L0-9',3);disk(0,-10,4+j%2,D,1.65)})
    }
    if(id==='foe-nhieu'){
     for(let i=-1;i<=1;i+=2)hose('M'+i*29+' -3q'+i*12+' 32 '+i*19+' 49',3);
     cut('M-29-14L-18-28-10-21 3-39 19-22 29-19 22-10Z',hi)
    }
    if(hood){if(m==='hood'){cut('M-44 12L-24-15 4-38 36-17 50 12 14-6-27 7Z',hi,3);line('M-31 4L-10-22 6-29',D,2)}cut('M-29 13L-24-9 0-17 26-10 31 11 4 24Z',B);etch(-20,-21,.16,8)}
   }else{
    if(m==='cup')at(9,-17,.15*v+.14*load,.97,()=>hose('M0 0L9-13 26-16',5,D));
    if(radio||m==='lantern'){valve(7,-13,.46,.8);valve(-6,-13,-.7,.84)}
    cut('M-31-20L29-25 25 18-18 27Z',body,4);
    cut('M-31-20L-14-13-10 21-20 23Z',B,1);etch(-6,-19,0,8,6);bolt(21,-16);bolt(-22,-14);
    if(m==='can'){cut('M-32-20L-25-29 25-32 32-24 19-18-19-15Z',patina);disk(4,-25,10,S,2,4);line('M-27-8L-22 11',D,2.1)}
    if(m==='cup'){cut('M-36-21L-33-28 29-31 35-22 14-18-33-15Z',P,2.8);line('M-23-9L-14 17M-18-11L-14-2',D,1.5)}
    if(radio){line('M-20-19L-30-35M-17-20L-6-33',P,2);disk(-29,-35,4,fire)}
   }
   eye(2,1,cap?18:14,.04);grin(3,20,.02,.68,6);
   if(id==='loa81')for(let i=-1;i<=1;i+=2)at(i*19,-2,-.45*i,1,()=>{
    cut('M0-6L29-20 27 15 0 5Z',hi);disk(27,-2,7,K,2,17);disk(28,-2,4,fire,0,8)
   },i);
   if(m==='net')line('M-30 24L19 45 34 17M29 28L-14 42-29 25M-4 28L-31 46M9 33L22 54',D,1.4)
  })
 }
 function snail(){
  const fish=m==='fish'||m==='fins';
  if(fish)at(24+7*load,51+8*v*live,.2*v+.75*load-.74*punch+.12*gait*v,1,()=>cut('M8 2L-23-33-14 6-22 36 16 14Z',hi));
  else{
   cut('M2 91L18 70 40 63 76 59 105 90 88 95 34 96Z',split);
   for(let j=0;j<5;j++)at(18+j*17+3.2*gait*(j%2?u:-u),88+(j%2?1:-1)*3*gait*v,.06*(j-2),1,()=>{
    cut('M-11 5L-7-9 2-12 12-1 7 6-4 8Z',j%2?body:S,2.3);line('M-6-6L4-9',D,1.9)
   })
  }
  at(46-6*load+4*punch,49+3*u+9*load-4*punch,.04*v-.27*load+.18*punch,1,()=>{
   if(fish){
    for(let i=0;i<5;i++)spike(4+i*6,-16,-.6,.86,hi);
    cut('M-27-2Q7-41 47-17L42 22 18 31-27 10Z',body);
    ribs(-8,-3,0,1.2);valve(16,-15,-.4,1);
    if(m==='fish'){
     spike(-2,-23,-.88,1.27,hi);
     hose('M-19-8Q-19-44 19-41L6-34',3);
     spike(-17,13,-2.49,1.19,hi)
    }
   }else{
    cut('M-39-5L-20-32 5-39 29-27 39-2 26 28 0 38-33 25Z',body,3.6);
    cut('M-34-8L-17-31 4-36 19-29-9-25-30 5Z',hi,0);
    disk(-3,0,29,split,3);
    for(let j=0;j<8;j++)at(-3,0,.785*j,.95,()=>line('M-4-32L3-35',O,2.6));
    hose('M13 26C-32 42-41-16-7-23C29-32 24 17 1 14Q-19 9 0-5',6,hi);
    bolt(-1,-3,6);etch(-30,-20,.45,7,11);
    if(m==='needle'){valve(-15,-24,-.55,.84);spike(-30,-9,-1.03,.78,hi)}
    if(m==='face'){eye(3,-3,19,-.24);line('M-15-8L-5-21 12-21',D,2)}
   }
  });
  at(82-12*load+13*punch,59+v*4-10*load+4*punch+6*spent,.08*v-.39*load+.28*punch,1,()=>{
   if(fish){
    hose('M12-8Q50-30 20-51',3);disk(20,-51,5,fire);
    hose('M23 3Q48 16 19 31',3);
    cut('M-15-22Q24-35 34 3L10 24-24 15Z',body);eye(5,-7,12);grin(9,12,-.16,.89)
   }else{
    hose('M-7 25Q-19-12-3-35',15);
    for(let j=0;j<4;j++)line('M-17 '+(j*8-21)+'l12 2',O,2);
    at(-9,-16,.18*u+.35*load,.95,()=>{hose('M0 1L3-15',5);eye(3,-17,12)});
    if(m!=='face')at(-4,-8,-.11*u,.93,()=>{hose('M0 0L13-17',4);eye(14,-18,9)});
    valve(0,6,1.8,m==='needle'?1.37:1.18);
    at(26-6*load+4*punch,10,.05*v,1,()=>{
     if(m==='needle'){cut('M-7-9L29-1 0 7-7 6Z',D);line('M-2-3L20-1',W,2)}
     else{disk(0,0,15,O,2.5);disk(1,0,11,B);disk(4,-2,4+2*v+3*load,fire)}
    });
   }
  })
 }
 function bloom(){
  const iris=m==='iris',furnace=m==='furnace'||m==='drain'||m==='stove';
  for(let i=-2;i<=2;i++)hose('M60 62q'+(i*(25+5*load))+' 9 '+(i*(23-7*load)+7*u)+' 32',5);
  at(60,49+3*u-9*load+8*punch,.046*v-.24*load+.18*punch,1,()=>{
   for(let i=0;i<9;i++)at(0,0,i*.698+u*.11+load*1.9-.58*punch,1-.22*load+.2*punch,()=>{
    if(furnace)valve(0,-19,.12,.91);
    else {cut('M-5-18Q-24-35 1-47L14-33 7-16Z',body);line('M-4-24L2-42',hi,3);etch(-4,-36,0,4)}
   });
   disk(0,0,35,S,3);disk(0,0,31,K,1.5);
   for(let i=0;i<13;i++)at(0,0,i*.483-.06*v-.9*load+.65*punch,.88,()=>{
    if(!iris)cut('M-7-34L6-32 1-'+(13+3*v+i%3*4)+'Z',i%2?D:P,1);
    bolt(0,-37,2)
   });
   if(furnace){
    for(let i=-1;i<=1;i++)eye(i*16,-24+Math.abs(i)*3,i?8:11,i*.32);
    for(let i=-1;i<=1;i+=2)at(i*27,18,i*-.42,.8,()=>ribs(-5,-3,0,.92),i);
    hose('M-18 40Q-59 23-45-12T-16-27',3.3);
    hose('M17 37Q67 22 40-24',3.2);
   }
   eye(1,0,iris?26-9*load+6*punch:10+2*v+6*load,.07);
   if(iris)for(let i=-1;i<2;i++)eye(i*18,28-3*Math.abs(i),8);
   if(m==='stove')spike(0,-26,0,.99,hi)
  })
 }
 function tower(){
  const big=m==='shrine',pole=m==='pole';
  for(let s of [-1,1]){
   shank(60+s*12+lunge*.5,61+nod+dip,60+s*20,91,s<0?0:Math.PI,s,s<0);
   // Shrine, forge and pole enemies ratchet their shoulders independently.
   at(60+s*(30+5*load),46+s*3*v-14*load+14*punch+6*spent,
       .11*u+s*(-1.32*load+.72*punch+.21*gait*v+.09*breathe),s===1?1:.92,()=>{
    hose('M-9-8L13-4 18 17',7);hinge(13,-4,6);
    if(m==='anchor')cut('M9 20L25 5 24 30-6 38 9 26Z',D);
    else if(m==='hammer'&&s>0)cut('M-6 1L25-5 28 24 0 33Z',hi);
    else{cut('M4 12L23 8 27 31 10 38 0 30Z',S);ribs(8,18,-.1,.54)}
   },s)
  }
  at(60-6*load+6*punch,46+v*2-6*load+11*punch+3*spent,.05*u-.15*load+.23*punch,1,()=>{
   if(pole||m==='charge'||m==='fuse'){
    hose('M-36-13L-35-32 33-35 34-9',6);
    hose('M-35-29Q-26-7 4-38T29-14',3);
    for(const i of [-1,1])valve(i*26,-20,-.21*i,.84)
   }else{valve(-13,-11,-.46,1);valve(14,-14,.24,1)}
   cut('M-32-24L26-28 33 10 13 37-19 31-29 13Z',body,4);
   cut('M-29-21L-17-10-10 28-22 21Z',B,1.7);etch(-14,-19,-.21,11);
   if(big){
    cut('M-45-31L-32-29-4-42 31-32 48-39 28-16-32-13Z',B);
    line('M-37-27L-2-38 29-29 40-33',P,2.4);
    for(let j=-3;j<=3;j++)line('M'+j*8+' -29l4 11',O,2.1);
    eye(-10,-4,12,.29);eye(15,-6,12,-.29)
   }
   else eye(3,-4,15);
   grin(1,18,.05,.91);bolt(-23,-7);bolt(24,2);
   if(m==='charge')cut('M-19-9L-8-12-15-3-8-5-22 16-17 3-25 5Z',P,1.7);
   if(m==='fuse')hose('M19-9Q44-19 37-38',4);
   if(m==='pot'){
    cut('M-40-23L46-30 31-10-28-11Z',hi);
    line('M-33-19L39-23',P,2.5);
    if(id==='com-suon-quy'){cut('M-24-22L-16-34 0-41 21-37 28-25Z',D);line('M-11-32L10-35M3-30L21-30',red,3)}
    else{hose('M-26-16L-42-28-35-44',3.7,D);disk(-34,-42,7,S)}
    for(let i=0;i<3;i++)hose('M'+(i*13-12)+' -24q-9 -5 1 -10t-2 -12',2.5,D)
   }
   if(m==='kiln')for(let i=-1;i<=1;i++)spike(i*10,-18,i*.4,1.1,hi)
  })
 }
 function cart(){
  const pot=m==='pot';
  for(let sign of [-1,1]){
   if(m==='claw')shank(62+sign*19,63+nod,61+sign*33,89,sign<0?0:Math.PI,sign,false,true);
   else wheel(60+sign*28,80,1)
  }
  at(58-8*load+11*punch,50+v*2-9*load+6*punch,.03*v-.28*load+.15*punch,1,()=>{
   if(m==='stalk'||m==='root')for(let i=-1;i<=1;i++)hose('M-24-8L'+(-24+i*10)+' -42',5);
   if(m==='horn')at(20,-25,.41+.29*u-.52*load,1,()=>{cut('M-5 6L-7-13-14-22 14-22 7-12 4 6Z',O);disk(0,-22,14,K,2,5);disk(0,-22,10,D,0,2)});
   if(id==='hu-tieu'){hose('M-6-26L-3-44 27-45 31-24',5,patina);disk(10,-44,18,D,2.3,4)}
   if(id==='nuoc-sam')spike(33,-24,.63,1.03,hi);
   if(pot||m==='pipe')valve(-31,-12,-.36,1);
   cut('M-40-26L42-20 38 17 21 28-36 21Z',body,4);
   cut('M-46-17L-29-39 17-35 49-14 22-17-3-12Z',hi,3);
   for(let j=-3;j<=3;j++)line('M'+j*9+' -32l4 14',S,2.8);
   cut('M-37-13L-13-12-11 20-31 17Z',B,2);ribs(-30,1,.1,.69);
   eye(13,-4,12);grin(13,15,.07,.95,7);bolt(33,-2);
   if(m==='root')hose('M-21 0Q-62-3-46 32',4);
   if(m==='pipe')wheel(-23,20,1.33);
   if(m==='stalk')for(let i=0;i<3;i++)wheel(-24+i*14,17,.48);
   if(m==='claw')for(const side of [-1,1])at(side*(42-8*load+7*punch),-2,side*(v*.18+.61*load-.42*punch),.74,()=>{
    cut('M-5 29L-6 3-12-9 9-33 6-12 22-21 14-1 3 6 4 27Z',hi);bolt(0,2)
   },side)
  })
 }
 function coil(){
  const cent=m==='millipede';
  for(let i=0;i<14;i++){
   const ang=i/13*6.3,k=i/13;
   const x=60+Math.cos(ang*1.4+1.2+gait*v*.34)*(32+5*load-5*punch)+u*4
       +k*(live?5*(Math.sin(ang)*u-Math.cos(ang)*v)-9*load+13*punch:0),
       y=88-i*(4.7-.82*load+.52*punch)+3*k*spent;
   at(x,y,Math.sin(ang)*.15,1,()=>{
    if(cent)for(const s of [-1,1])at(11*s,0,s*.5*(i%2?v:u),.7,()=>cut('M0 0L16-7 30 14 15 1 0 6Z',O,2),s);
    cut('M-17-6L-7-14 12-11 19 0 9 12-12 11Z',i%2?B:body,2.5);
    line('M-15 4L-3 7 12 4',hi,2);bolt(9,-2);
    if(!i)eye(0,1,8)
   })
  }
  at(76+u*5-17*load+16*punch,30+v*3+9*load-8*punch+7*spent,.13*u-.27*load+.38*punch,1,()=>{
   if(m==='twin'){valve(-16,-10,-.95,1);valve(11,-9,.58,.96);ribs(-16,9,.12,.94,4)}
   if(m==='hood')cut('M-4 26Q-58-39 4-24Q50-30 16 22Z',body);
   if(cent)for(const s of [-1,1])hose('M0 0Q'+s*25+' -34 '+s*37+' -20',3.6);
   cut('M-26-13L-6-19 25-11 33 6 6 24-17 13Z',body,3.5);
   eye(-7,-4,10,.35);eye(15,-5,10,-.38);
   grin(5,12,.02,.85);
   for(const i of [-1,1])spike(4+17*i,14,3.14+i*.29,.88)
  })
 }
 function veil(){
  at(58-9*load+10*punch,38+2*u-8*load+7*punch,.07*v-.25*load+.29*punch,1,()=>{
   if(m==='scythe')at(29,16,.12*breathe-1.15*load+.86*punch,1-.16*(punch+load),()=>at(-29,-16,0,1,()=>{hose('M29 50L38-26',4);cut('M-4-30L42-33 65-4Q34-25-4-19Z',D)}));
   cut('M-14-20L6-33 25-13 21 6 35 45 4 37-7 57-23 40-42 52-25 12Z',body,3.5);
   cut('M-9-15L12-21 22-9 14 12-10 10-17 1Z',K);eye(7,-7,10);grin(4,6,.08,.57);
   ribs(-11,23,.12,.86);
   at(11,20,.27*v-.78*load+.7*punch,.91,()=>{
    hose('M-2 0L20-10',7,body);hinge(18,-8,5);
    at(19,-9,.31*u+.54*load-.69*punch,1,()=>{
     hose('M0 0L18 12',5,D);for(let i=0;i<3;i++)spike(18,10,1.71+i*.39,.66,i===1?P:O)
    })
   });
   for(let j=-1;j<=1;j++)at(-14+j*14,29,.27*v+j*.13,1,()=>cut('M-10 1L3-4 6 13-11 29-4 13Z',j?body:split,2));
   if(id==='z3'){valve(-18,-12,-.94,.94);cut('M-14-15L-8-32 14-39 26-19Z',S)}
   else if(m==='hat'||m==='helm')cut('M-34-9L1-35 36-13Z',m==='hat'?D:hi);
   etch(-28,28,.13,6,15)
  })
 }
 if(id==='snake')snake1434();
 else if(id==='reaper')reaper1434();
 else if(id==='meteor')meteor1434();
 else if(id==='boss')sewer1434();
 else if(id==='hoa')flower1434();
 else if(id==='tay-troi')hand();
 else if(id==='may-doi-no')deck();
 else ({engine:scooter,sky:sentinel,dog:hound,bone:crab,kite:wing,float:jelly,slug:snail,petal:bloom,tower,cart,coil,veil})[form]();
 if(pen)return;
 return cv
}
// 13.5 · Khớp thật: mỗi loài được cắt một lần thành các mảnh cứng (thân, chân, hàm, mắt, răng), rồi mỗi khung hình
// chỉ xoay và ghép lại. Mảnh nào đổi hình theo dáng (xúc tu, ống) thì vẽ thẳng. Nét và màu lấy đúng từ bản khắc cũ.
const rigs=new Map(),slots=[],own=new WeakMap(),scrap=new Map();
const perf={ms:0,frame:-1,sum:0,every:1,made:0,rigs:0};
let desk=null;
function samples(){
 const out=[];let k=.37;const q=()=>(k=(k*7.13+.291)%1);
 for(let i=0;i<5;i++)out.push({v:q()*2-1,u:q()*2-1,rot:q()*6,load:q(),punch:q(),spent:q(),gait:q(),breathe:q()*2-1,blink:q()});
 return out;
}
function record(id,P){
 const root={k:'',ch:[]};let cur=root;
 carve(id,P,true,{inside:false,c:null,leaf(k,a){cur.ch.push({k:k+a,ch:[]})},node(k,tf,fn){const n={k,ch:[]},up=cur;up.ch.push(n);cur=n;fn();cur=up}});
 return root;
}
function* build(id){
 const rig={ready:false,cnt:[],end:[],spr:[]};rigs.set(id,rig);
 const logs=samples().map(P=>record(id,P)),K=(largePlate(id)?170:102)/100*1.5;
 yield;
 let n=-1;const jobs=[];
 // Hai dáng khác nhau mà nút vẫn y nguyên thì là phần cứng.
 const walk=list=>{
  const a=list[0];
  if(list.some(x=>x.ch.length!==a.ch.length))throw Error('dáng '+id+' đổi cấu trúc');
  const me=++n;rig.cnt[me]=1;
  const kids=a.ch.map((_,i)=>walk(list.map(x=>x.ch[i])));
  rig.cnt[me]=n-me+1;
  const still=list.every(x=>x.k===a.k)&&kids.every(k=>k.still);
  return {me,still,kids,sig:a.k+'('+kids.map(k=>k.sig).join('|')+')'};
 };
 const top=walk(logs);rig.cnt.shift();
 const group=node=>{
  for(let i=0;i<node.kids.length;i++){
   if(!node.kids[i].still){group(node.kids[i]);continue}
   let j=i;while(j+1<node.kids.length&&node.kids[j+1].still)j++;
   const a=node.kids[i].me-1,b=j+1<node.kids.length?node.kids[j+1].me-2:node.me-1+(node.me?rig.cnt[node.me-1]-1:n);
   jobs.push({a,b,sig:palettes[models.get(id).palette][0]+K+node.kids.slice(i,j+1).map(k=>k.sig).join('/')});i=j;
  }
 };
 group(top);
 for(const {a,b,sig} of jobs){
  if(!scrap.has(sig)){scrap.set(sig,raster(id,a,b,K,rig));yield}
  rig.spr[a]=scrap.get(sig);rig.end[a]=b;
 }
 rig.ready=true;perf.rigs++;
}
function raster(id,a,b,K,rig){
 const S=600;
 if(!desk){desk=document.createElement('canvas');desk.width=desk.height=S}
 const c=desk.getContext('2d',{willReadFrequently:true});c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,S,S);
 c.lineJoin='round';c.lineCap='round';
 const pen={inside:false,c,i:-1,
  leaf(k,q,raw){const i=++pen.i;if(i<a||i>b)return;c.save();c.setTransform(K,0,0,K,S/2,S/2);pen.inside=true;raw();pen.inside=false;c.restore()},
  node(k,tf,fn){const i=++pen.i;if(i<a)return fn();if(i<=b){c.save();c.setTransform(K,0,0,K,S/2,S/2);tf();pen.inside=true;fn();pen.inside=false;c.restore()}pen.i=i+rig.cnt[i]-1}};
 carve(id,{v:0,u:1,rot:0,load:0,punch:0,spent:0,gait:0,breathe:0,blink:0},true,pen);
 const px=new Uint32Array(c.getImageData(0,0,S,S).data.buffer);
 let x0=S,y0=S,x1=-1,y1=-1;
 for(let y=0,i=0;y<S;y++)for(let x=0;x<S;x++,i++)if(px[i]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}
 if(x1<0)return null;
 x0--;y0--;x1+=2;y1+=2;const w=x1-x0,h=y1-y0;
 const im=document.createElement('canvas');im.width=w;im.height=h;im.getContext('2d').drawImage(desk,x0,y0,w,h,0,0,w,h);
 return {im,x:(x0-S/2)/K,y:(y0-S/2)/K,w:w/K,h:h/K};
}
// Cắt dần trong lúc rảnh, mỗi lượt tối đa 4 ms, để vào trận không khựng.
const queue=[];let ticking=0;
function warm(id){
 id=mapKey(id);if(!id||rigs.has(id))return;
 rigs.set(id,{ready:false});queue.push([id,build(id)]);
 if(!ticking)ticking=setTimeout(chop,0);
}
function chop(){
 ticking=0;const t0=performance.now();
 while(queue.length&&performance.now()-t0<4){
  try{if(queue[0][1].next().done)queue.shift()}
  catch(err){rigs.set(queue[0][0],{ready:false,bad:true});queue.shift();if(!perf.err){perf.err=String(err);console.warn('Q444 · Quái dùng dáng cũ',err)}}
 }
 if(queue.length)ticking=setTimeout(chop,12);
}
function play(id,rig,P,c){
 const pen={inside:false,c},{cnt,end,spr}=rig;let i=-1,skip=-1;
 const put=s=>s&&c.drawImage(s.im,s.x,s.y,s.w,s.h);
 pen.leaf=(k,a,raw)=>{i++;if(i<=skip)return;if(end[i]!==undefined){put(spr[i]);skip=end[i];return}pen.inside=true;raw();pen.inside=false};
 pen.node=(k,tf,fn)=>{
  i++;
  if(i<=skip){i+=cnt[i]-1;return}
  if(end[i]!==undefined){put(spr[i]);skip=end[i];i+=cnt[i]-1;return}
  c.save();tf();fn();c.restore();
 };
 carve(id,P,true,pen);
}
// Mỗi con quái giữ một tấm riêng, con chết thì trả lại cho con sau dùng.
// Máy chậm hoặc tạm dừng có thể mất hơn 250 ms cho một khung.
// Cùng đồng hồ với P.tick, không bỏ dáng còn dùng trong mô phỏng.
function stale(s,now,seconds){
 const t=G.Q4J?.state?.clock??(typeof elapsed==='number'?elapsed:null);
 return Number.isFinite(t)&&s.at>=0?t<s.at||t-s.at>seconds:now-s.used>seconds*1000;
}
function slot(e,big,now){
 let s=own.get(e);if(s&&s.e===e&&s.big===big)return s;
 s=slots.find(q=>q.big===big&&(q.e.dead||stale(q,now,.9)));
 if(!s){
  const size=big?170:102,cv=document.createElement('canvas');
  cv.width=Math.ceil(size*1.82);cv.height=Math.ceil(size*1.55);cv.v10Inked=true;
  s={cv,c:cv.getContext('2d'),big,size,no:slots.length};slots.push(s);
 }
 s.e=e;s.at=-1;own.set(e,s);return s;
}
function alive(id,P,e){
 const rig=rigs.get(id);if(!rig){warm(id);return null}
 if(!rig.ready)return null;
 const t0=performance.now(),s=slot(e,largePlate(id),t0);
 s.used=t0;
 if(P.tick!==perf.frame){
  // Máy đuối thì nửa số quái ghép ở khung này, nửa kia khung sau.
  perf.ms+=(perf.sum-perf.ms)*.05;perf.every=perf.ms>5?2:perf.ms<2.5?1:perf.every;perf.sum=0;perf.frame=P.tick;perf.no=(perf.no||0)+1;
 }
 if(s.at===P.tick||s.at>=0&&perf.every>1&&(perf.no+s.no)%2)return s.cv;
 const c=s.c,k=s.size/100;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,s.cv.width,s.cv.height);c.setTransform(k,0,0,k,31*k,32*k);c.lineJoin='round';c.lineCap='round';
 play(id,rig,P,c);s.at=P.tick;perf.made++;perf.sum+=performance.now()-t0;
 return s.cv;
}
// Bản sao dáng cuối cùng của một con vừa bị hạ, cho cú ngã.
function last(e){
 const s=own.get(e);if(!s||s.e!==e||s.at<0||stale(s,performance.now(),.25))return null;
 const cv=document.createElement('canvas');cv.width=s.cv.width;cv.height=s.cv.height;cv.v10Inked=true;cv.getContext('2d').drawImage(s.cv,0,0);
 return {cv,face:s.face};
}
const mapKey=k=>models.has(k)?k:models.has('foe-'+k)?'foe-'+k:k==='zombie64'?'z0':k==='mom'?'boss':null;
function frame(key,n=0){
 const id=mapKey(key);if(!id)return null;
 const tag=id+'#'+n;
 let im=cache.get(tag);
 if(!im){
  im=engrave(id,n);stats.built++;
  if(cache.size>=104)cache.delete(cache.keys().next().value);
  cache.set(tag,im);stats.peak=cache.size;
 }else if(n>=8){cache.delete(tag);cache.set(tag,im)}
 return im
}
function pose(desc,t,x,y,w,h,entity,sheet){
 if(!desc||!['foe','boss'].includes(desc.kind))return;
 if(desc.kind==='foe'&&entity){
  const odd=G.Q15Beasts?.battle(entity,entity.frozen>0?null:(t??G.Q4J?.state?.clock),x,y,w,h);
  if(odd)return odd;
 }
 const key=desc.key,id=mapKey(key);if(!id)return;
 if(id==='meteor'&&!entity)entity=G.Q64Meteor?.state?.entity;
 const phase=entity?.phase||0;
 // Một số lệnh vẽ chỉ truyền quái và bỏ qua tham số t. Dùng nhịp trận cho các lệnh đó.
 const moving=entity&&!entity.dead&&!(entity.frozen>0)&&typeof mode!=='undefined'&&mode==='play';
 const n=(!moving&&t==null)||entity?.frozen>0||reduce?.matches||G.Q4J?.state?.reduce?0:
   G.Q23Beasts?.exposure(entity,id)??(Math.floor(t*(great.has(id)?7:10)+phase*3)&7);
 const P=entity&&n>=8&&G.Q23Beasts?.motion?.(entity),fresh=P&&alive(id,P,entity);
 const im=fresh||frame(id,n),mo=sheet&&G.Q4SG?.MON[id]?.motion;
 const height=mo?h*mo.contentHeight/mo.frameHeight:h;
 const cx=x+w*.5,foot=y+h*(mo?mo.anchorPx[1]/mo.frameHeight:1);
 const left=!!G.Q62Hem?.byId[id]||!!G.Q4SG?.MON[id]||id.startsWith('foe-')||['mieu','tre','ret','guong','nhan'].includes(id);
 const width=height*(n>=8?1.82:1.5);
 stats.drawn++;stats.ids[id]=(stats.ids[id]||0)+1;
 if(fresh){
  const s=own.get(entity);s.left=left;s.face=typeof ctx==='undefined'?1:(ctx.getTransform().a<0?-1:1)*(left?-1:1);
  // Nén, giãn quanh bàn chân: lấy đà, bung đòn, chạm đất.
  // Giữ chân đã đặt trên đất, không co giãn cả hình một lần nữa.
  const fixed=['dog','bone','engine','tower','cart'].includes(models.get(id).form);
  const sx=fixed?1:1+P.squash*.58,sy=fixed?1:1-P.squash*.8;
  return {im,x:cx-width*.5*sx,y:foot-height*1.32*sy-height*(fixed?0:P.bob),w:width*sx,h:height*1.55*sy,left};
 }
 return {im,x:cx-width*.5,y:foot-height*(n>=8?1.32:1.1),w:width,h:height*(n>=8?1.55:1.15),left}
}
G.Q14Beasts=Object.freeze({frame,pose,warm,last,rig:id=>rigs.get(mapKey(id)),draw:(id,P,c)=>play(id,rigs.get(id),P,c),get perf(){return {...perf,slots:slots.length,scraps:scrap.size}},has:id=>!!mapKey(id),ids:[...models.keys()],get stats(){return {...stats}}});
})();
