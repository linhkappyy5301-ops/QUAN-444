// QUẬN 444 • Con vật xưởng máy. All poses share one ground pivot at (60,100).
// The artist's marks are attached to parts, not to screen space. Nothing here rolls gameplay RNG.
(()=>{
'use strict';
const G=globalThis,reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
const palettes=[
 ['#ae4126','#f6903f','#ffda5b'],['#6c833f','#afba58','#caff70'],['#337073','#63aaa1','#8affdf'],
 ['#844568','#c683a0','#ffc4e4'],['#a46a2d','#dfae50','#fffa9e'],['#535588','#9f8ec4','#d9afff'],
 ['#713333','#e25435','#ff854b'],['#596055','#939d85','#eeffbd']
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
const great=new Set(['ret','nhan','tre','mieu','guong','boss','helix','snake','lion','reaper','angel','doom','sos','ho-kim-giay','may-doi-no','tay-troi']);
const K='#100d0c',B='#282322',R='#783823',S='#664834',O='#b97839',D='#ceb47e',P='#ffdf9f',W='#fff8c5';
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
 c.scale(size/100,size/100);c.translate(live?31:15,live?32:10);c.lineJoin='round';c.lineCap='round'}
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
  if(w)line(path,K,w);
  if(w>=2.8){
   c.save();c.setLineDash([9,6,3,3,1,3]);c.translate(-.8,-1.5);line(path,P,1.07);
   c.translate(1.9,3.1);line(path,K,1.12);c.restore()
  }
 }
 function disk(x,y,r,col,k=1.7,ry=r){
  if(pen&&!pen.inside)return leaf('d',x+','+y+','+r+col+k+','+ry,()=>disk(x,y,r,col,k,ry));
  c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();
  if(k){c.strokeStyle=K;c.lineWidth=k;c.stroke()}
 }
 function bolt(x,y,r=3){disk(x,y,r,O);disk(x-.5*r,y-.45*r,.33*r,P,0)}
 function hose(d,w=4,col=body){
  if(pen&&!pen.inside)return leaf('h',d+col+w,()=>hose(d,w,col));
  line(d,K,w+3);line(d,col,w);
  c.save();c.setLineDash([2,3,7,3]);c.translate(-.6,-.65);line(d,D,w*.32);c.restore()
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
   disk(-3,-3,1.8,W,0);line('M-11-5L-4-10 2-10',P,1.4)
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
 function hound(){
  const cat=m==='cat',lion=m==='lion';
  hose(cat?'M49 65Q-13 28 19 15Q37 9 28 30':'M41 62Q4 52 12 22L4 14',5);
  leg(45,71+v*4,-.14,.93,-1);leg(76,70-v*4,.03,.82);
  at(53-9*load+9*punch,53+v*3+12*load-6*punch+3*spent,.06*v-.19*load+.12*punch,1,()=>{
   for(let i=0;i<5;i++)spike(-22+i*9,-12-Math.sin(i*.77)*7,-.91,1-i*.066,body);
   cut('M-33-7L-16-22 15-18 39-27 27 20 8 24-27 13Z',body,4);
   cut('M-30-6L9-11 25 11 3 19-27 10Z',B,1);
   ribs(-19,-3,-.04,.88,5);
   if(m==='pipe'){
    valve(-16,-13,-.76,.93);valve(-2,-16,-.38,1.11);
    cut('M-31-13L-35 6-12-7 15-10-13-24Z',S);
    line('M-30-6L-15-15 4-11',hi,2.6);bolt(-14,-17)
   }
   if(m==='clock')wheel(-13,-2,.88);
   etch(-21,-18,-.14,9)
  });
  leg(49,72-4*v,-.13+u*.16,1,-1);
  leg(65,70+4*v,.16+u*.14,1);
  at(85-14*load+14*punch,46+4*u+9*load-6*punch+6*spent,.08*v-.31*load+.25*punch,.96,()=>{
   if(lion)for(let j=0;j<10;j++)spike(Math.cos(j*.63)*23,Math.sin(j*.63)*22,j*.63+1.3,.75,hi);
   cut('M-24-8L-30-33-6-19 12-33 16-7 31-5 23 20-12 24-26 8Z',body,3.9);
   cut('M-22-6L-25-23-10-11 15-4 0 8-21 10Z',B,1);
   eye(0,-4,11,.25);grin(4,15+2*v,-.06,.92,cat?8:6);
   bolt(-18,7);line('M-20-17L-9-9 8-7',P,1.9);
   if(cat)line('M12 5L34 1M17 8L34 13M-9 6L-34 4M-7 7L-29 14',D,1.5);
   if(lion){
    eye(-13,-10,11,.43);eye(12,-13,13,-.5);
    spike(1,-21,-.32,.87);disk(2,1,6,R);ribs(-14,34,.08,.96,5)
   }
  })
 }
 function crab(){
  const armor=m==='armor',hook=m==='hook'||m==='bin',mouth=m==='mouth';
  for(let i=-1;i<=1;i+=2)leg(59+i*21,64+v*i*4,-i*.16,1.02,i);
  at(59-5*load+8*punch,53+2*v+9*load-9*punch+4*spent,.04*v-.16*load+.16*punch,1,()=>{
   if(armor||m==='bin'){valve(-22,-15,-.36,.92);valve(16,-20,.43,.76)}
   else for(let i=-2;i<=2;i++)spike(13*i,-15+Math.abs(i)*5,i*.41,.88,hi);
   cut('M-37 7Q-42-25-6-30L21-24 39-9 38 14 9 26-27 21Z',B,3.7);
   cut('M-39-2Q-22-45 12-33L36-19 43-4 16-11-4-1-26-6Z',body,3.5);
   line('M-34-6Q-19-29-6-29L5-26',hi,3.1);etch(7,-28,.24,8,10);
   if(mouth){
    cut('M0 9L27-7 43 11 29 26 3 23Z',body);disk(30,11,19,O,3);disk(30,11,15,K);
    for(let j=0;j<10;j++)at(30,11,j*.628+load*.85-punch*1.5,.4,()=>spike(0,31,0,1.1));
    disk(30,11,6,fire,1);eye(0,-5,12)
   }else{
    eye(-9,-7,10,.29);eye(14,-9,12,-.28);grin(4,13,.03,.99,7);
    if(m==='bin')cut('M-37-16L-32-34-24-28-5-36 29-25-4-17Z',D);
   }
   if(armor){cut('M-42-4L-19-29-3-38 26-34 40-10 14-15-11-11Z',hi);etch(-9,-29,0,11,10);bolt(19,-23)}
   if(id==='gac'){
    cut('M-36-28L-21-44 24-39 46-18 23-25 0-21Z',S);
    line('M-21-9L-13 19M24-11L17 16M-3-9L1 17',O,4)
   }
   if(id==='hut81')hose('M38 13Q54 26 18 37L-3 31',5);
   if(id==='banh-mi-rang'){
    cut('M-43 4Q-52-22-5-34Q20-41 40-17L-4-9Z',hi);
    line('M-20-26L-9-14M-3-30L9-17M16-28L27-20',S,4)
   }
  });
  for(let sign of [-1,1]){
   leg(58+sign*15,77-v*sign*4,sign*(.07+.1*u),1.11,sign);
   if(hook)at(58+sign*(48-7*load+11*punch),61+sign*v*6-22*load+10*punch,sign*(u*.13-.56*load+.6*punch),.9,()=>{
    cut('M-4 13Q-22-10 5-34L2-8 15-25Q24 2 4 15Z',body);bolt(0,6,5)
   },sign)
  }
 }
 function wing(){
  for(let sign of [-1,1])at(60+sign*6,48-4*load+5*punch,sign*(.34*v-.63*load+.78*punch+.18*gait*v),.90,()=>{
   if(m==='fly'){
    for(let i=0;i<2;i++)at(0,0,i*.56,1,()=>{
     cut('M0 0Q14-50 46-50Q71-21 0 0','#adb376');line('M4-3L44-45M19-21L23-37M28-28L42-24',S)
    })
   }else{
    cut('M-3 3L24-33 62-40 50-17 57 9 42 3 34 21 18 12 6 34Z',body,3.6);
    cut('M4 14L23-23 22 6 15 3ZM26 4L30-23 54-35 38-9 42 0Z',B,1.7);
    line('M4 1L26-29 57-37M26-24L33 12',hi,2.5);etch(39,-19,.1,5,9)
   }
  },sign);
  at(60+5*punch,52+v*3-9*load+12*punch+5*spent,.1*u-.15*load+.28*punch,1,()=>{
   if(m==='shard'||m==='kite'){
    cut('M0-43L31-6 1 42-33-8Z',hi,4);cut('M0-35L-23-5 1 31 18-9Z',B);
    line('M-12-9L0-3-7 21M21-4L8 4 13 19',D,1.5);
    for(let i=-1;i<=1;i+=2)hose('M0 36q'+(i*17)+' 7 '+(i*29)+' 3',2)
   }else{
    cut('M-21-19L-25-34-6-22 15-35 24-5 18 17 1 35-19 12Z',B,3.8);
    spike(-13,-11,-.46,1.24,hi);spike(11,-15,.26,1.12,hi)
   }
   if(m==='halo'){
    disk(0,-36,22,P,2,4);
    ribs(-13,25,0,.93,5);
    for(let i=-1;i<=1;i+=2)spike(i*18,18,Math.PI+i*.31,.89)
   }
   if(m==='shard')for(let i=-1;i<=1;i+=2)at(i*(39+14*load-14*punch),8+12*punch,i*(.33-.9*load+1.34*punch),.89,()=>{
    cut('M-10-19L9-31 12 2-2 30Z',hi);line('M4-20L1 9',P,3)
   });
   eye(1,-4,17,.09);grin(2,16,0,.61,5)
  })
 }
 function jelly(){
  const cap=m==='cap',hood=m==='hood'||m==='net',radio=m==='radio';
  for(let i=-2;i<=2;i++){
   const x=60+i*8,h=i%2?41:35;
   hose('M'+x+' 50q'+(i*(13+5*load-6*punch)+8*v)+' 13 '+(i*(9-8*load+5*punch)+7*u)+' 24t'+(12*v-i*3)+' '+(h-22),i===0?6:3.5,i%2?hi:body)
  }
  at(60-5*load+6*punch,40+v*3-8*load+7*punch+6*spent,.07*u-.2*load+.28*punch,1,()=>{
   if(cap||hood){
    cut('M-43 11Q-39-31 6-31Q40-28 44 11L29 7 16 16-5 11-25 19Z',body,3.8);
    line('M-36 3Q-26-26 9-27',hi,4);
    if(cap){disk(-21,-9,6,D);disk(19,-11,8,hi);disk(3,-18,3,P)}
    if(id==='foe-nhieu'){
     for(let i=-1;i<=1;i+=2)hose('M'+i*29+' -3q'+i*12+' 32 '+i*19+' 49',3);
     cut('M-29-14L-18-28-10-21 3-39 19-22 29-19 22-10Z',hi)
    }
    if(hood){cut('M-29 13L-24-9 0-17 26-10 31 11 4 24Z',B);etch(-20,-21,.16,8)}
   }else{
    if(m==='cup')hose('M12-10L19-32 35-39',5,D);
    if(radio||m==='lantern'){valve(7,-13,.46,.8);valve(-6,-13,-.7,.84)}
    cut('M-31-20L29-25 25 18-18 27Z',body,4);
    cut('M-31-20L-14-13-10 21-20 23Z',B,1);etch(-6,-19,0,8,6);bolt(21,-16);bolt(-22,-14);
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
  else cut('M8 90L17 73 43 65 75 68 99 93 57 97Z',body);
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
    disk(0,1,37,body,4);disk(-3,0,29,S,3);
    hose('M13 26C-32 42-41-16-7-23C29-32 24 17 1 14Q-19 9 0-5',6,hi);
    bolt(-1,-3,6);etch(-30,-20,.45,7,11)
   }
  });
  at(82-12*load+13*punch,59+v*4-10*load+4*punch+6*spent,.08*v-.39*load+.28*punch,1,()=>{
   if(fish){
    hose('M12-8Q50-30 20-51',3);disk(20,-51,5,fire);
    hose('M23 3Q48 16 19 31',3);
    cut('M-15-22Q24-35 34 3L10 24-24 15Z',body);eye(5,-7,12);grin(9,12,-.16,.89)
   }else{
    hose('M-7 25Q-19-12-3-35',15);
    eye(-5,-34,12);eye(10,-26,9);
    valve(0,6,1.8,m==='needle'?1.37:1.18);
    disk(29,11,14,O,2.5);disk(29,11,10,B);disk(32,9,5+2*v,fire);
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
  const iris=m==='iris',furnace=m==='furnace'||m==='drain'||m==='stove';
  for(let i=-2;i<=2;i++)hose('M60 62q'+(i*28)+' 9 '+(i*23+4*u)+' 32',5);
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
  const big=m==='shrine',pole=m==='pole',clock=m==='clock';
  for(let s of [-1,1]){
   leg(60+s*7,76+s*3*v,.06*s,.93,s);
   // Shrine, forge and pole enemies ratchet their shoulders independently.
   at(60+s*(30+5*load),46+s*3*v-14*load+14*punch+6*spent,
       .11*u+s*(-1.32*load+.72*punch+.21*gait*v+.09*breathe),s===1?1:.92,()=>{
    hose('M-9-8L13-4 18 17',7);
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
   }else if(clock)wheel(0,-8,1.18);
   else eye(3,-4,15);
   grin(1,18,.05,.91);bolt(-23,-7);bolt(24,2);
   if(m==='charge')cut('M-19-9L-8-12-15-3-8-5-22 16-17 3-25 5Z',P,1.7);
   if(m==='fuse')hose('M19-9Q44-19 37-38',4);
   if(m==='pot'){
    cut('M-40-23L46-30 31-10-28-11Z',hi);
    line('M-33-19L39-23',P,2.5);
    for(let i=0;i<3;i++)hose('M'+(i*13-12)+' -24q-9 -5 1 -10t-2 -12',2.5,D)
   }
   if(m==='kiln')for(let i=-1;i<=1;i++)spike(i*10,-18,i*.4,1.1,hi)
  })
 }
 function cart(){
  const pot=m==='pot';
  for(let sign of [-1,1]){
   if(m==='claw')leg(62+sign*12,72,sign*.12,1.16,sign);
   else wheel(60+sign*28,80,1)
  }
  at(58-8*load+11*punch,50+v*2-9*load+6*punch,.03*v-.28*load+.15*punch,1,()=>{
   if(m==='stalk'||m==='root')for(let i=-1;i<=1;i++)hose('M-24-8L'+(-24+i*10)+' -42',5);
   if(m==='horn')valve(17,-11,.66,1.37);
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
   ribs(-11,23,.12,.86);hose('M13 20L34 9 53 18',5);
   if(m==='hat'||m==='helm')cut('M-34-9L1-35 36-13Z',m==='hat'?D:hi);
   etch(-28,28,.13,6,15)
  })
 }
 ({dog:hound,bone:crab,kite:wing,float:jelly,slug:snail,petal:bloom,tower,cart,coil,veil})[form]();
 if(pen)return;
 // Sparse, stable crosshatch on the painted silhouette only.
 c.globalCompositeOperation='source-atop';
 c.strokeStyle='#170c0975';c.lineWidth=.72;c.beginPath();
 let seed=177+palette*44;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<185;i++){
  const x=rand()*120,y=rand()*106;c.moveTo(x,y);c.lineTo(x+2,y-rand()*5)
 }
 c.stroke();return cv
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
 // Gạch chéo bám theo từng mảnh, cùng mật độ với bản khắc cũ.
 c.setTransform(K,0,0,K,x0,y0);c.globalCompositeOperation='source-atop';c.strokeStyle='#170c0975';c.lineWidth=.72;c.beginPath();
 let seed=177+a*44;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=Math.ceil(w*h/K/K*.0146);i>0;i--){const x=rand()*w/K,y=rand()*h/K;c.moveTo(x,y);c.lineTo(x+2,y-rand()*5)}
 c.stroke();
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
function slot(e,big,now){
 let s=own.get(e);if(s&&s.e===e&&s.big===big)return s;
 s=slots.find(q=>q.big===big&&(q.e.dead||now-q.used>900));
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
 const s=own.get(e);if(!s||s.e!==e||s.at<0||performance.now()-s.used>250)return null;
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
  const odd=G.Q15Beasts?.battle(entity,t,x,y,w,h);
  if(odd)return odd;
 }
 const key=desc.key,id=mapKey(key);if(!id)return;
 const phase=entity?.phase||0;
 const n=t==null||reduce?.matches||G.Q4J?.state?.reduce?0:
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
  const sx=1+P.squash*.8,sy=1-P.squash;
  return {im,x:cx-width*.5*sx,y:foot-height*1.32*sy-height*P.bob,w:width*sx,h:height*1.55*sy,left};
 }
 return {im,x:cx-width*.5,y:foot-height*(n>=8?1.32:1.1),w:width,h:height*(n>=8?1.55:1.15),left}
}
G.Q14Beasts=Object.freeze({frame,pose,warm,last,rig:id=>rigs.get(mapKey(id)),draw:(id,P,c)=>play(id,rigs.get(id),P,c),get perf(){return {...perf,slots:slots.length,scraps:scrap.size}},has:id=>!!mapKey(id),ids:[...models.keys()],get stats(){return {...stats}}});
})();
