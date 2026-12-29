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
const stats={built:0,drawn:0,peak:0,ids:{}},cache=new Map();
// Codes 0–7 retain the catalogue plates. Additional codes are live bones,
// keyed by stance and exposure only. All billboards still use (60,100).
// 13.5: một dáng là bộ số {v,u,rot,load,punch,spent,gait,breathe,blink}. Mã cũ vẫn dùng được cho hình trong sổ.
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
 const size=great.has(id)?(live?170:208):live?102:124;let cv=null,c;
 if(pen)c=pen.c;else{
 cv=document.createElement('canvas');
 cv.width=Math.ceil(size*(live?1.82:1.5));cv.height=Math.ceil(size*(live?1.55:1.15));cv.v10Inked=true;
 c=cv.getContext('2d');
 c.scale(size/100,size/100);c.translate(live?31:15,live?32:10);c.lineJoin='round';c.lineCap='round';
 if(!live){
  // Phiếu trong sổ hẹp hơn sân đấu. Chừa chỗ cho mũi kim, đuôi xe và xích đèn.
  const scale=(form==='kite'||id==='xe-may-quy')?.78:
   (form==='dog'||form==='tower'||id==='may-doi-no'||id==='doom'||id==='than-bep-than')?.81:
   ['ret','sos','foe-kim','helix'].includes(id)?.90:1;
  c.translate(60,48);c.scale(scale,scale);c.translate(-60,-48)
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
  // Crâne basculant, cou en soufflet, gueule indépendante.
  at(77+lunge,43+dip+nod+2*u,turn*1.4+.035*u,1,()=>{
   cut('M-15-2L-15-24-3-18 4-14 22-16 32-3 18 14-6 16Z',split,3);
   if(cat){spike(-7,-15,-.38,1.17,hi);spike(17,-13,.45,1.12,body)}
   else {cut('M-14-7L-26-31-4-21 5-8Z',body);line('M-20-24L-8-13',P,2)}
   if(lion||tiger)for(let j=0;j<4;j++)spike(-10,j*7-14,-1.75+.32*j,1.14,hi);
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
  const armor=m==='armor',hook=m==='hook'||m==='bin',mouth=m==='mouth',low=id==='crawler'||id==='bo';
  const x=58+lunge*.7,y=54+dip+nod+(low?5:0),fork=id==='cua-kim-sat';
  for(let s of [-1,1]){
   shank(x+s*18,y,57+s*41,81,s>0?0:Math.PI,s,true,true);
   shank(x+s*11,y+4,60+s*17,86,s>0?Math.PI:0,s,true,true)
  }
  at(x,y,turn*.84,1,()=>{
   cut('M-36-5L-24-22 1-29 34-14 39 2 27 22-9 23-31 9Z',shade,3.8);
   cut('M-36-6L-25-28-5-36 24-28 39-10 6-5-16 3Z',body,3.5);
   cut('M-34-8L-23-26-2-34 24-27-8-22-14-10Z',hi,0);
   cut('M-28-4L-10-24 15-21 31-14 1-15-8-4Z',split,1.55);
   if(mouth||id==='crawler'){
    for(let j=0;j<3;j++)spike(j*12-15,-24-Math.sin(j+1)*3,j*.45-.92,.56+j*.11,j===1?D:body);
   }
   if(armor||m==='bin'){
    valve(-21,-20,-.45,.79);valve(12,-22,.24,.69)
   }
   if(armor){
    cut('M-40-2L-31-27-8-40 19-34 39-18 46-9 20-10-2-6-19 3Z',body,3.2);
    line('M-35-7L-19-13 12-14 33-19M-19-13L-7-35 18-29',hi,3.5);etch(0,-26,.1,8);
    if(id==='gac'){cut('M-42-9L-36-26-9-46 9-44 47-17 21-23 2-15-17-18Z',patina);bolt(-6,-27,5)}
   }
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
    }else if(id==='crawler'){
     cut('M-23-11L-2-21 32-17 43-8 27 5-11 9Z',body,3.2);
     cut('M-17-10L-3-20 31-16 20-12-5-13Z',hi,0);
     line('M-15-3L23-7',K,8);eye(13,-6,10,-.05);fangJaw(4,9,.08,.95);
     ribs(-23,1,0,.7,3)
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
  if(id==='meteor'){
   // Một mống mắt duy nhất giữa các mảnh vỏ sao gãy và đuôi khoáng chất.
   at(59,49+nod*2+dip,.11*v+turn,.96,()=>{
    for(let i=0;i<8;i++)at(0,0,Math.PI*.25*i+.06*u+(i%2?.33:-.25)*load,1-.14*load+.13*punch,()=>{
     cut('M-13-19L-5-32 1-48 9-28 17-17Z',i%2?red:body,2.8);
     cut('M-5-23L1-42 2-23Z',hi,0);line('M5-32L8-24',O,1.8)
    });
    at(-3,-2,rot*.45,1,()=>{disk(0,0,28,split,3);for(let j=0;j<10;j++)at(0,0,j*.628,1,()=>cut('M-10-19L0-29 9-23 7-18Z',j%2?hi:O,1.8))});
    eye(0,0,22+.8*v+2*load,-.14);
    for(let s of [-1,1])at(8*s,23,s*.16+.22*u,1,()=>{cut('M-5 0L8-3 1 24Z',S);spike(0,16,3,.45,hi)})
   });return
  }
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
  const tape=id==='may-doi-no';
  at(60+lunge*.7,52+nod+dip,turn*.7,1,()=>{
   if(!tape){
    for(const s of [-1,1])at(20*s,5,s*(.48+.27*v+.46*load-.33*punch),1,()=>{
     hose('M0 3L17 13 21 29 12 35',5,body);spike(19,24,2.92,.68,D)
    },s);
    cut('M-20-26L-14-36 11-39 26-22Z',S);valve(0,-18,.09,.86);
    cut('M-28-17L-20-32 18-33 27-16 25 26 13 34-20 32-27 12Z',patina,3.5);
    cut('M-28-17L19-19 19 22-19 28Z',split,1);eye(-2,0,19);
    for(let j=-1;j<2;j++)line('M'+(j*14-3)+' -19l3 44',S,2.9);
    line('M-26 22L22 21M-27-17L22-21',D,2.6)
   }else{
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
   }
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
 function drain(){
  // The sewer's hinged manhole: a hatch opens in two stages before its
  // lamp is revealed. The cast-iron legs keep the separate upper jaw heavy.
  for(const s of [-1,1]){
   at(60,50+5*load-5*punch,(.04*v-.26*load+.19*punch)*s,1,()=>{
    leg(21,23,.05+.06*u*s,.96);leg(5,29,-.08,.96);
    valve(22,-16,.47,1.03);valve(34,-4,.89,.89);
    hose('M28 25Q68 17 44-12Q29-30 14-15',5);
    spike(22,-17,.26,.96,body);
    spike(30,-8,.65,1.1,D);
   },s)
  }
  at(60+4*punch,53+2*v+4*punch+5*spent,.044*u-.11*load+.14*punch,1,()=>{
   cut('M-42-16Q-27-45 16-35L41-18 37 15 19 33-9 36-34 23Z',S,4);
   disk(1,1,35,R,2.5,32);
   disk(2,1,29,K,1,27);
   for(let i=0;i<14;i++)at(2,2,i*.449-u*.11+1.85*load-.32*punch,.87,()=>{
    cut('M-5-27L5-28-2-14Z',i%3?O:P,1);
    line('M-4-27L-2-18',D,.84)
   });
   eye(3,2,10+v+7*load,.22);
   at(0,-7+3*v-16*load+9*punch,.04*v-.22*load+.13*punch,1,()=>{
    cut('M-39-9Q-37-29-8-31L24-26 43-9 27-5 2-11-23-5Z',body,3.6);
    cut('M-38-15Q-44-31-60-40L-40-37-18-26Z',D,2.6);
    cut('M34-13L38-35 58-43 48-26Z',D,2.6);
    etch(-45,-35,-.7,6,9);etch(43,-33,.44,5,8);
    for(let i=-3;i<=3;i++)at(i*9,-8+Math.abs(i),Math.PI+.06*i,i%2?.72:.48,()=>{
     cut('M-7 0L5 1 4-12-2-23Z',P,2);line('M-3-2L-1-15',O,1.3)
    });
    eye(-18,-17,10,.29);eye(18,-17,10,-.29);eye(0,-25,11,.1);
    bolt(-31,-11);bolt(32,-12)
   });
   at(0,20-3*v+9*load-8*punch,-.023*u+.12*load-.12*punch,1,()=>{
    for(let i=-3;i<=3;i++)spike(i*9,4-Math.abs(i)*2,-i*.09,i%2?.62:.83,i%2?D:P);
    cut('M-34-5Q-4 7 33-6L19 14-8 17-27 8Z',body);
    line('M-27 1Q-5 10 24 1',hi,1.9);
    etch(-13,5,.03,10,8);bolt(15,7);bolt(-20,4)
   });
   for(const s of [-1,1])at(0,0,0,1,()=>{
    ribs(29,-2,.17,.68,3);
    hose('M23 25Q66 8 27-20',3,R);
    bolt(33,10,4)
   },s)
  })
 }
 function bloom(){
  if(id==='boss')return drain();
  if(m!=='iris'&&id!=='hoa')return furnace();
  const iris=m==='iris';
  for(let i=-2;i<=2;i++)hose('M60 62q'+(i*(25+5*load))+' 9 '+(i*(23-7*load)+7*u)+' 32',5);
  at(60,49+3*u-9*load+8*punch,.046*v-.24*load+.18*punch,1,()=>{
   for(let i=0;i<9;i++)at(0,0,i*.698+u*.11+load*1.9-.58*punch,1-.22*load+.2*punch,()=>{
    {cut('M-5-18Q-24-35 1-47L14-33 7-16Z',body);line('M-4-24L2-42',hi,3);etch(-4,-36,0,4)}
   });
   disk(0,0,35,S,3);disk(0,0,31,K,1.5);
   for(let i=0;i<13;i++)at(0,0,i*.483-.06*v-.9*load+.65*punch,.88,()=>{
    if(!iris)cut('M-7-34L6-32 1-'+(13+3*v+i%3*4)+'Z',i%2?D:P,1);
    bolt(0,-37,2)
   });
   eye(1,0,iris?26-9*load+6*punch:10+2*v+6*load,.07);
   if(iris)for(let i=-1;i<2;i++)eye(i*18,28-3*Math.abs(i),8);

  })
 }
 // Cấu kiện khu công nghiệp. Nhìn từ xa phải nhận ra bằng dáng, trước khi thấy màu.
 function machine(){
  const pole=m==='pole', fuse=m==='fuse',cell=m==='charge',hammer=m==='hammer',winch=m==='anchor',hot=m==='kiln';
  const x=60+lunge*.62, y=(pole?54:hot?64:58)+dip+nod;
  const far=cell?12:hot?28:18;
  for(const s of [-1,1]){
   shank(x+s*12,y+4,60+s*far,91,s<0?0:Math.PI,s,s<0,hot||fuse)
  }
  at(x,y,turn*.92+(pole?.07:0),1,()=>{
   // Một mặt hẹp chìm vào bóng, đường màu rỉ dọc cạnh đón sáng.
   if(pole){
    const street=id==='tru-dien';
    hose('M-13-19Q-41 16-50-30',3,split);
    if(street)hose('M-17-24C-8-2 27 3 34-38',3.5,red);
    cut('M-17-41L4-55 18-47 18 11 9 27-10 21Z',S,3.2);
    cut('M-15-38L4-50 2 21-8 20Z',body,1.3);
    line('M-11-36L-6 14M7-46L14-43',hi,2.4);
    for(let j=0;j<(street?2:1);j++)at(0,-41+15*j,.12*j+.07*u-.18*load,j?.7:1,()=>{
     cut('M-39-1L25-7 36-4 35 3-38 7Z',split,2.8);
     line('M-35 0L32-4',D,2.2);
     for(const s of [-1,1])at(s*29,-1-2*s,0,1,()=>{
      line('M0 1L0-12',K,5);line('M-5-5L4-5M-5-10L4-10',O,3);bolt(0,2,2.8)
     })
    });
    if(street){
     for(const s of [-1,1])at(12*s,-15,s*(.14*v-.6*load+.4*punch),1,()=>{
      hose('M0 2L24-4 28 13',5,body);hinge(24,-4,5);
      at(28,12,-.24*u+.39*load,.82,()=>cut('M-6-4L5-3 14 21 7 16 4 30-3 18Z',O,2.6))
     },s);
     cut('M-17-8L7-15 19-9 18 11-10 18-18 4Z',shade,2.6);
     line('M0-10L-8 3 3 0-3 12 11-4 1-1 7-11',fire,2.6)
    }else{
     cut('M-28-16L0-29 25-17 22 11 8 22-19 15Z',patina,3.3);
     cut('M-27-15L3-27 23-17-3-14Z',hi,1.5);eye(-3,-1,14,-.15);
     line('M-18 8L-9 14M-13 8L-4 14M0 9L6 13',D,1.6);
     at(14,4,.25*u,1,()=>hose('M2-9Q36-3 26 20Q22 32 14 28',3.5,O))
    }
    return
   }
   if(hammer||winch){
    if(winch){
     at(-13,-18,-.52*load+.36*punch+.09*u,1,()=>{
      cut('M-3 7L-15-5 28-41 39-35 18-4Z',body,3.4);
      line('M-9-5L28-36 11-7 2-12 15-13',D,2);
      at(32,-34,.19*v+.43*load-.65*punch,.95,()=>{
       hose('M0 2L0 31',3.5,O);hinge(0,0,5);
       cut('M-4 27L6 27 5 44 16 46 21 34 23 50 6 60-8 51Z',D,3.4)
      })
     })
    }else{valve(-12,-17,-.39,1.13);valve(7,-12,.22,1.05)}
    for(const s of [-1,1])at(20*s,-10,s*(.14*v-.86*load+.67*punch+.15*gait*u),1,()=>{
     hose('M0 5L17-6 24 10',9,split);hinge(16,-5,6);
     if(hammer)at(23,9,.17*u-.62*load+.43*punch,.92,()=>{
      cut('M-9-5L6-10 17-4 18 17 6 24-7 21Z',S,3.1);
      cut('M-9-4L6-9 18-4 6 0Z',D,1.3);cut('M6 1L17-3 18 17 6 23Z',shade,1.1);
      line('M-7 9L6 12M-7 14L6 17',hi,2.7)
     });
     else{hinge(24,12,7);spike(22,15,2.9,.82,D)}
    },s);
    cut('M-29-17L-4-27 28-20 19 9 1 22-21 14Z',body,3.4);
    cut('M-27-17L-4-25 27-20 8-14Z',hi,1);cut('M9-13L25-18 17 9 3 19Z',split,1);
    if(winch){wheel(-6,-2,1);line('M-18 3L3 3M-19 8L4 8',D,1.8)}
    else{cut('M-23-11L4-12 15-7 3 1-21-2Z',shade,2.4);line('M-18-6L6-7',fire,3.3);hinge(-5,6,5)}
    return
   }
   if(cell||fuse){
    // Hai điện cực và dây dẫn chùng xuống theo nhịp tải.
    if(fuse)at(0,-28,.1*v+.19*punch,1,()=>{
     hose('M-32 14Q-52-12-18-19C6-25 24-32 31-1L40 12',5,red);
     valve(-30,8,.15,.96);valve(27,6,-.25,.83);
     line('M-37-10L-22-17 4-22',D,1.3)
    });
    else for(const s of [-1,1]){valve(12*s,-28,.09*s,.83);hose('M'+s*20+' -22q'+(s*30)+' 16 0 31',4,red)}
    cut(fuse?'M-36-14L-27-24 30-19 36-8 27 13-23 17-35 10Z':'M-22-34L-9-41 17-39 26-29 22 13 13 20-15 19-25 8Z',body,3.5);
    if(fuse){
     cut('M-29-13L22-11 20 7-25 9Z',K,2);line('M-22-1L-10-4 2 3 11-5 19-3',fire,2.7);
     for(const j of [-1,1])at(29*j,-4,.13*j,1,()=>{line('M0-14L0 15',S,7);line('M-2-12L-2 9',D,2.25);hinge(0,4,4)});
    }else{
     cut('M-20-31L-9-39 15-36 22-29 0-23Z',D,1.6);
     cut('M-18-24L11-21 9 11-17 7Z',shade,1.5);
     for(let j=0;j<4;j++)line('M-14 '+(-17+j*6)+'l20 2',j%2?hi:O,2.8);
     at(-4,-7,.24*u-.6*load+.42*punch,1,()=>cut('M0-12L-11 2-2 2-5 13 10-5 2-4 6-11Z',fire,1.65))
    }
    return
   }
   if(hot){
    const forge=id==='xi81';
    for(const s of [-1,1])at(29*s,-6,s*(.19*u-.86*load+.55*punch),1,()=>{
     cut('M-12-14L6-25 23-6 16 13-2 23-13 2Z',body);
     line('M-7-12L6-20 18-5M5-6L10 10',hi,2.4)
    },s);
    if(forge)for(let j=-1;j<=1;j++)valve(j*16,-28,.3*j,j?.87:1.25);
    cut('M-38-6L-24-39 5-44 24-36 33-9 25 16 4 22-29 12Z',split,3);
    cut('M-37-5L-24-39 5-44 22-35 1-27-21-26Z',body,2);line('M-22-35L3-41 18-36',hi,2.2);
    if(!forge){cut('M-29-35L-26-44 23-46 31-38 7-33Z',O);disk(0,-40,19,shade,1.6,3.7)}
    at(-4,-8,.05*v,1,()=>{
     disk(0,0,20,O,2.5,17);disk(0,0,16,K,1,14);
     for(let i=-1;i<2;i++)at(i*7,4,.07*i,.75+.14*v+.2*load,()=>cut('M-4 5L-3-5 0-14 4-3 4 5Z',i?hi:fire,1))
    })
   }
  })
 }
 function furnace(){
  const sewer=m==='drain';
  at(60+lunge*.63,57+dip+nod,turn*.52,1,()=>{
   if(sewer){
    for(let s of [-1,1])at(0,0,0,1,()=>{
     for(let j=0;j<3;j++)at(24+j*9,-3+j*3,.14*u+j*.1-.52*load,.97,()=>{
      cut('M-7 23L-2-14 13-32 9-13 2 22Z',j%2?S:D,2.6);line('M2 6L5-15',P,1.3)
     });
     hose('M-9 15C2 49 47 44 55 9L53-11',5,patina);hinge(53,5,5)
    },s);
    cut('M-39 14L-47-9-26-24 13-30 42-16 47 8 12 27Z',body,3.3);
    disk(0,-1,40,S,2,27);disk(0,0,34,K,2.9,21);
    for(let j=0;j<3;j++)at(0,-10+j*11+u*1.2,.04*v,.97,()=>{line('M-25-3L26-6',O,5);line('M-23-4L22-7',D,1.5)});
    at(2,-10,.16*v-.59*load,1,()=>{cut('M-32-8L-26-19 0-23 29-17 33-6Z',patina);eye(0,-5,10)});
   }else{
    const alarm=id==='doom';
    for(let j=-1;j<=1;j++)valve(j*19,-26,j*(alarm?.44:.18),j?.99:1.38);
    for(let s of [-1,1])at(25*s,3,s*(.11*v-.44*load+.56*punch),1,()=>{
     hose('M0 18Q36 23 23-14L3-25',8,body);
     for(let j=0;j<3;j++)line('M14 '+(3-j*5)+'l13 -2',D,2);
     cut('M1 14L13 10 22 31 14 28 3 38Z',O);
     if(alarm){cut('M1-17L4-25 22-38 30-15 17-16Z',red);disk(24,-26,6,K,2,12)}
    },s);
    cut('M-29-18L-16-36 22-31 34-12 23 23-9 33-29 18Z',body,3.5);
    cut('M-27-19L-15-34 22-30 30-16-7-13Z',hi,1.6);
    if(alarm){disk(0,4,21,K,2.6);for(let j=0;j<4;j++)at(0,4,rot*3+j*Math.PI/2,.83,()=>cut('M0 0L-8-14 3-23 11-17 6-4Z',O,2));hinge(0,4,6)}
    else{eye(-3,-6,15);fangJaw(-18,16,-.14,.92)}
   }
  })
 }
 function tower(){
  if(m!=='pot'&&m!=='shrine')return machine();
  const big=m==='shrine';
  for(let s of [-1,1]){
   shank(60+s*12+lunge*.5,61+nod+dip,60+s*20,91,s<0?0:Math.PI,s,s<0);
   // Hai bả vai của miếu và gánh hàng chịu tải độc lập.
   at(60+s*(30+5*load),46+s*3*v-14*load+14*punch+6*spent,
       .11*u+s*(-1.32*load+.72*punch+.21*gait*v+.09*breathe),s===1?1:.92,()=>{
    hose('M-9-8L13-4 18 17',7);hinge(13,-4,6);
    {cut('M4 12L23 8 27 31 10 38 0 30Z',S);ribs(8,18,-.1,.54)}
   },s)
  }
  at(60-6*load+6*punch,46+v*2-6*load+11*punch+3*spent,.05*u-.15*load+.23*punch,1,()=>{
   {valve(-13,-11,-.46,1);valve(14,-14,.24,1)}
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
   if(m==='pot'){
    cut('M-40-23L46-30 31-10-28-11Z',hi);
    line('M-33-19L39-23',P,2.5);
    if(id==='com-suon-quy'){cut('M-24-22L-16-34 0-41 21-37 28-25Z',D);line('M-11-32L10-35M3-30L21-30',red,3)}
    else{hose('M-26-16L-42-28-35-44',3.7,D);disk(-34,-42,7,S)}
    for(let i=0;i<3;i++)hose('M'+(i*13-12)+' -24q-9 -5 1 -10t-2 -12',2.5,D)
   }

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
 if(id==='tay-troi')hand();
 else if(id==='sos'||id==='may-doi-no')deck();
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
 const logs=samples().map(P=>record(id,P)),K=(great.has(id)?170:102)/100*1.5;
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
 const t0=performance.now(),s=slot(e,great.has(id),t0);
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
const mapKey=k=>models.has(k)?k:models.has('foe-'+k)?'foe-'+k:k==='zombie64'?'z0':null;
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
