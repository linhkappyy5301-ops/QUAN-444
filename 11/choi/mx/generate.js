// QUẬN 444 · Mắt Xanh / Generative AI
// Mẫu, vùng cắt và điểm đặt chân giữ theo bản thử của Duy.
// Cả sân dùng một hệ số. Độ cao bay nằm ngoài chiều cao của mẫu.
;(()=>{
'use strict';
const names=['Cua Rác','Đỉa Hút','Mỏ Neo','Chài Rách','Diều Đứt','Loa Phường','Bình Ắc Quy','Cầu Chì','Xỉ Lò','Búa Rèn'];
const boxes=[[0,3,391,375],[398,30,757,357],[781,0,1194,377],[1198,8,1572,375],[1586,0,1983,380],[5,394,393,793],[394,419,784,783],[801,392,1145,793],[1146,434,1573,788],[1586,384,1976,793]];
const pool=names.map((name,i)=>({name,img:'atlas',box:boxes[i],rank:'F',dmg:19+i,delay:880+(i%4)*90,flip:false,color:'#9affc6'}));
for(const [img,name,rank,dmg,flip,color] of [
 ['tre','Cá Trê Điện','C',31,true,'#b4ff68'],['mieu','Ông Miếu','B',37,true,'#ffd186'],['ret','Rết Ngàn Đốt','A',44,true,'#ff8556'],
 ['guong','Kẻ Phản Chiếu','S',56,true,'#f695ff'],['nhan','Thiên Nhãn','S',62,true,'#f695ff'],
 ['quai','Quái Lê Duy','Xuân Về',54,false,'#ffac68'],['linh','Phương Linh','Xuân Về',40,false,'#94d6ff'],['dung','Khứa Dũng','Xuân Về',42,false,'#ffe899']
])pool.push({name,rank,img,dmg,flip,color,delay:img==='quai'?820:1000});
const sizes=[59,49,72,68,67,65,57,68,58,82,130,154,150,178,148,75*175/172,72,70];
const reg={quai:[151,507,240],linh:[115,492,254],dung:[131,497,244]};
const bossDim={tre:143,mieu:137,ret:124,guong:79,nhan:118};
pool.forEach((m,i)=>{
 const box=m.box,rig=reg[m.img],boss=!!bossDim[m.img];
 m.index=i;m.height=sizes[i];m.float=m.img==='nhan'?63.41:0;m.flip=boss;
 const aspect=box?(box[2]-box[0])/(box[3]-box[1]):rig?rig[2]/rig[1]:bossDim[m.img]/168;
 m.pivot=rig?rig[0]/rig[2]:.5;m.width=m.height*aspect;
});

const {min,max,sin,cos,floor,PI}=Math, tau=PI*2;
const clip=t=>max(0,min(1,t)), smooth=t=>clip(t)**2*(3-2*clip(t));
const periods=[0,10000,6000,4000,3000,2000];
function create({level=5,pick=Math.random,onSpawn=()=>{},onRetire=()=>{}}={}){
 const duration=10000,limit=5,cost=16;
 let now=0,next=0,id=0,active=[];
 // Tránh lệch một khung khi cộng nhiều bước 1/60 giây.
 const due=t=>now+1e-6>=t;
 function tick(ms){
  if(!Number.isFinite(ms)||ms<0)throw RangeError('Thời gian không hợp lệ');
  now+=ms;
  while(active.length&&due(active[0].end))onRetire(active.shift());
 }
 function cast(energy){
  if(!Number.isFinite(energy)||energy<cost||!due(next)||active.length>=limit)return null;
  let slot=0;
  while(active.some(a=>a.slot===slot))slot++;
  const template=pool[min(pool.length-1,floor(clip(pick())*pool.length))];
  const a={id:++id,slot,template,born:now,end:now+duration,canSummon:false};
  active.push(a);
  next=now+periods[level];
  onSpawn(a);
  return a;
 }
 function reset(l=level){
  if(!Number.isInteger(l)||l<1||l>5)throw RangeError('Cấp 1–5');
  const prev=active;
  active=[];now=next=0;level=l;
  prev.forEach(a=>onRetire(a));
 }
 reset();
 return {tick,cast,reset,cost,limit,duration,get level(){return level},
  get time(){return now},get allies(){return active.slice()},
  get cooldown(){return periods[level]},get wait(){return due(next)?0:next-now}};
}

const sprites=Object.create(null);
const base=globalThis.document?.currentScript?.src||globalThis.document?.baseURI;
const ready=typeof Image==='undefined'?Promise.resolve():Promise.all(
 [...new Set(pool.map(t=>t.img))].map(key=>new Promise((resolve,reject)=>{
  const file='gens/'+key+(reg[key]?'.png':'.webp');
  const img=sprites[key]=new Image();
  img.onload=()=>resolve();
  img.onerror=()=>reject(Error('Không nạp được '+file));
  img.src=globalThis.MX_FILES?.[file]||new URL(file,base).href;
 })));
const ink='#100d11',brass='#a36e3d',gold='#fec674',ivory='#ffefc4',lime='#c1fb55';
const modes=['claw','rush','hook','net','dive','horn','volt','volt','slam','hammer',
             'volt','slam','rush','mirror','iris','claw','arrow','flash'];
function ellipse(c,x,y,w,h,color){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill();
}
function line(c,col,width,...p){
 c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(p[0],p[1]);
 for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
 c.stroke();
}
function blade(c,col,x0,y0,x1,y1,x2,y2,w){
 c.fillStyle=col;c.beginPath();c.moveTo(x0,y0);
 c.quadraticCurveTo(x1,y1,x2,y2);
 c.quadraticCurveTo(x1+w,y1+w,x0,y0);c.fill();
}
// Lớp in từ chân lên. Khi hết hạn, từng hàng mực tách ra theo chiều ngược lại.
function printEdge(c,m,progress,out,t){
 const w=m.width,h=m.height,y=-h*progress,x0=-w*m.pivot;
 const fade=min(1,progress*6,(1-progress)*7);
 c.save();c.globalAlpha*=fade;
 const color=out?gold:lime;
 line(c,ink,3,x0-2,y,x0+w+2,y);
 line(c,color,1.4,x0-2,y,x0+w+2,y);
 line(c,ivory,1,x0+w*.33,y,x0+w*.7,y);
 for(let i=0;i<13;i++){
  const phase=(i*.618+t*2)%1;
  const x=x0+w*((i*.311+m.index*.07)%1);
  c.fillStyle=i%3?color:ivory;
  c.fillRect(x+sin(i+phase*6)*2,y-(1-phase)*(out?18:11),i%3+1,1.5);
 }
 c.restore();
}
function marks(c,m,age,visibility,dir,unit){
 const w=max(17,min(36,m.width*.34)),u=max(.88,min(1.65,1/unit));
 c.save();c.scale(dir,1);c.globalAlpha*=visibility*.89;
 c.translate(-w/2,4*u);
 c.fillStyle=ink;c.fillRect(-1,-1,w+2,2+1.6*u);
 c.fillStyle=brass;c.fillRect(-2,0,1,2*u);c.fillRect(w+1,0,1,2*u);
 const fill=(1-age/10)*5, step=w/5;
 c.fillStyle=age<8?'#b4d881':gold;
 for(let i=0;i<5;i++)c.fillRect(i*step,0,(step-1)*clip(fill-i),1.6*u);
 c.restore();
}
function sparks(c,x,y,fade,color,n=7){
 for(let i=0;i<n;i++){
  const a=(i*.83+1.63)*2.4,len=5+fade*(9+(i%4)*3);
  const vx=cos(a),vy=sin(a);
  line(c,i%2?color:ivory,1.5,vx*len+x,vy*len+y,vx*(len+5)+x,vy*(len+5)+y);
 }
}
// Đòn chạm mục tiêu ở mốc 45% của động tác.
function strike(c,m,mode,p,reduce){
 const w=m.width,h=m.height,r=w*(1-m.pivot);
 const wind=smooth((p-.14)/.19), drive=smooth((p-.29)/.16);
 const late=clip((p-.45)/.31),glint=1-smooth(late);
 const arc=clip((p-.26)/.21),d=min(43,18+w*.22),x=r+d;
 if(p<.14||p>.76)return;
 c.save();
 c.globalAlpha*=wind*glint*(reduce?.56:1);
 const glow=['volt','iris','arrow','mirror'].includes(mode)?m.color:gold;
 const y=mode==='iris'?-h*.54:mode==='arrow'?-h*.57:mode==='flash'?-h*.50:
         mode==='horn'?-h*.67:m.img==='ret'?-h*.68:-h*.42;
 c.lineJoin='bevel';
 switch(mode){
  case 'horn':
  case 'net':
  case 'iris': {
   const center=mode==='iris'?w*.12:r*.8;
   const distance=x-center;
   if(mode==='iris'){
    ellipse(c,center,y,8,4,glow);ellipse(c,center,y,4,2,ivory);
    const end=center+(distance+5)*drive;
    blade(c,glow,center,y,end,y-4,end,y,9);line(c,ivory,1.5,center,y,end,y);
   }
   for(let i=0;i<3;i++){
    const span=clip(drive+late*.55-i*.23);if(!span)continue;
    const x0=center+distance*span,size=6+span*15;
    const shade=i===0?ivory:mode==='net'?'#7edcc7':glow;
    c.beginPath();c.moveTo(x0-size*.4,y-size);
    c.quadraticCurveTo(x0+size*.45,y,x0-size*.4,y+size);
    c.lineWidth=1.8-i*.35;c.strokeStyle=shade;c.stroke();
    if(mode==='net')for(let z=-1;z<=1;z++)line(c,shade,1,center,y,x0-size*.4*z*z,y+size*z);
   }
   break;
  }
  case 'rush':
  case 'dive':
  case 'arrow': {
   const dart=mode==='arrow',head=r*.75+d*(drive+late*.7),slope=mode==='dive'?-9:0;
   for(let i=-1;i<=1;i++){
    const oy=y+i*(dart?2:6);
    line(c,i?glow:ivory,i?1:2,head-21+Math.abs(i)*6,oy+slope,head,oy);
   }
   if(dart){
    line(c,ivory,2,head-7,y-4,head+2,y,head-7,y+4);
    line(c,glow,1.6,head-23,y-3,head-19,y,head-23,y+3);
   }else{
    blade(c,ivory,head-13,y-12,head+4,y,head-13,y+12,6);
   }
   break;
  }
  case 'volt': {
   const end=r*.6+(x-r*.6)*drive,n=reduce?1:3;
   for(let i=0;i<n;i++){
    const b=(end-r*.6)/5, dy=i===0?0:i===1?-8:8;
    const v=sin(floor(p*18)+i*5)*6;
    line(c,i?glow:ivory,i?1.2:2,r*.6,y+dy,r*.6+b,y+v+dy,end-b*2.7,y-v*1.3,end-b*3,y+dy+v,end-b,y+dy-v,end,y);
   }
   break;
  }
  case 'hammer':
  case 'slam': {
   const ex=r*.78+d*.34;
   if(mode==='hammer'){
    blade(c,'#bb5023',-w*.18,-h*.96,ex,-h*.89,ex,-h*.95*(1-arc),16);
    blade(c,ivory,-w*.18,-h*.96,ex,-h*.89,ex,-h*.95*(1-arc),8);
   }
   if(arc>.74){
    const wave=clip((arc-.74)*3.8+late*.5);
    ellipse(c,ex,-4,28*wave,4,'#e9722759');
    for(let i=0;i<5;i++){
     const o=ex+(i-1.5)*8*wave;
     const top=6+((i*3)%5)*4;
     const dx=(i-1)*4;
     blade(c,'#db5d2b',o,-4,o+2,-top,o+dx,-top*(1-late)-6,-9);
     blade(c,i%2?gold:ivory,o,-4,o+2,-top,o+dx,-top*(1-late)-6,-5);
     if(!reduce)line(c,i%2?gold:ivory,2,o+dx,-top-7,o+dx+2,-top-11);
    }
    line(c,gold,2,ex-23*wave,-4,ex+29*wave,-4);
   }
   break;
  }
  case 'mirror': {
   for(let i=-1;i<=1;i++){
    const y1=y+i*23,b=r*.45+(x-r*.45)*(drive+late*.32);
    const z=b-Math.abs(i)*8,oy=y1+i*8;
    line(c,glow,1,z-20,oy,z-7,y1);
    line(c,ivory,2,z-6,y1-4,z+4,y1,z-10,y1+4,z-6,y1-4);
   }
   break;
  }
  case 'flash': {
   const lens=r*.68;
   const a=5+drive*13;
   if(!reduce){
    c.fillStyle='#fee89248';c.beginPath();c.moveTo(lens,y);c.lineTo(x,y-a);c.lineTo(x,y+a);c.fill();
   }
   line(c,ivory,2,lens-a*.5,y,lens+a,y);line(c,ivory,1.8,lens,y-a*.66,lens,y+a*.66);
   ellipse(c,lens,y,3.5,3.5,ivory);
   break;
  }
  default: {
   const hook=mode==='hook';
   const n=hook?1:3,hero=m.img==='quai';
   for(let i=0;i<n;i++){
    const top=-h*(hero?.63:.78)+i*(hero?5:6),end=top+arc*h*(hero?.53:.63);
    if(hero)blade(c,'#ad3921',r*.22,top,x+i*3,top+arc*9,r*.65+d*.55-i*7,end,10);
    blade(c,i===0?ivory:gold,r*.22,top,x+i*3,top+arc*9,r*.65+d*.55-i*7,end,hook?11:6);
   }
  }
 }
 if(!reduce&&arc>.78&&mode!=='slam'&&mode!=='hammer'&&mode!=='flash')sparks(c,x-5,y,late,glow,4);
 c.restore();
}

function draw(c,m,x,y,unit,dir,age,attack=0,reduce=false,alpha=1){
 const img=sprites[m.img];
 if(!img?.naturalWidth||unit<=0||alpha<=0||age<0||age>=10)return;
 dir=dir<0?-1:1;
 const t=floor(age*24)/24, p=clip(attack), mode=modes[m.index];
 const w=m.width,h=m.height,fly=!!m.float;
 const out=age>9.62,visibility=out?(10-age)/.38:min(1,age/.48);
 const phase=t*3.7+m.index*1.93;
 // Chùng lại lấy đà, lao tới rồi từ từ trở về thế nghỉ.
 const retreat=sin(PI*clip(p/.32)),peak=smooth((p-.25)/.2)*(1-smooth((p-.45)/.55));
 const airborne=mode==='dive'||mode==='net'||fly||m.img==='tre';
 const ranged=mode==='volt'||mode==='mirror'||mode==='horn'||mode==='iris'||mode==='arrow'||mode==='flash';
 const heavy=mode==='hammer'||mode==='slam';
 const tilt=reduce?0:(ranged?-.049*peak:.105*peak)-retreat*(heavy?.13:.076)+sin(phase)*.012;
 const dx=reduce?0:(peak*(ranged?-3:heavy?4:mode==='rush'?14:9)-retreat*4);
 const hover=reduce?0:airborne?(fly?3.4*sin(phase*.7):2+2*sin(phase)):(p?0:.38*(1+sin(phase)));
 const jump=reduce?0:heavy?sin(PI*clip(p/.45))*8:mode==='dive'?retreat*12:ranged?0:sin(PI*clip((p-.21)/.47))*3;
 const lift=m.float+hover+jump;
 c.save();c.translate(x,y);c.scale(unit*dir,unit);
 c.globalAlpha*=clip(alpha)*clip(visibility*5);
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
 const shadow=w*(fly?.35:.40);
 ellipse(c,0,1,shadow,max(2,shadow*.17),'#09070bb0');
 ellipse(c,0,.3,shadow*.7,max(1,shadow*.081),'#040506a0');
 c.save();c.translate(dx,-lift);c.rotate(tilt);
 const [l,top,r,b]=m.box||[0,0,img.naturalWidth,img.naturalHeight];
 c.save();
 if(visibility<1){
  if(reduce)c.globalAlpha*=visibility;
  else{
   const progress=smooth(visibility);
   c.beginPath();c.rect(-w,-h*progress,w*2,h*progress);c.clip();
  }
 }
 if(m.flip)c.scale(-1,1);
 // Góc dưới có một mảnh của ô kế bên trong tờ gốc. Giữ nguyên khung và tỉ lệ.
 if(m.img==='nhan'){
  c.beginPath();c.rect(-w/2,-h,w,h*.70);c.rect(-w/2,-h*.31,w*.925,h*.31);c.clip();
 }
 c.drawImage(img,l,top,r-l,b-top,-w*m.pivot,-h,w,h);
 c.restore();
 if(!reduce&&visibility<1)printEdge(c,m,smooth(visibility),out,t);
 if(visibility>=1&&p)strike(c,m,mode,p,reduce);
 c.restore();
 marks(c,m,age,visibility,dir,unit);
 c.restore();
}
globalThis.MXGen={pool,ready,create,draw};
})();
