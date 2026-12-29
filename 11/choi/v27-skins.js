// Chợ Tắt Đèn · Bản in từ bốn tờ thử dùng chung khớp 24 hình/giây.
(()=>{
'use strict';
const G=globalThis,D=document,{max,min,sin,cos,abs,PI,hypot}=Math,T=2*PI;
const A='lan-go-cua',B='rap-deo-vai',C='dieu-ca-nguoc-gio',E='tong-dai-nua-dem',ids=[A,B,C,E];
const looks=['Lân Gõ Cửa','Rạp Đeo Vai','Diều Cá Ngược Gió','Tổng Đài Nửa Đêm'];
const entries=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Mắt Xanh'];
const kits={};
function add(id,i,label,color,cd,cost,passive,attack,skill,ult,dash,evolve,support){
 kits[id]=Object.freeze({id,i,label,max:3,color,cd,cost,passive,attack,skill,ult,dash,evolve,support});
}
add(A,0,'Trống tay','#ffb236',[4.2,7.4],[14,28],
 'Nghe ba tiếng trống. Vừa đủ nhịp, lân phun lửa ngược về phía địch.',
 'Đòn thứ ba trúng đích gõ thêm một tiếng.',
 'Đỡ đòn trong 1,4 giây. Mỗi đòn bị chặn nạp một tiếng. Mở trống gõ một lần.',
 'Gọi lân xé ngang hàng quái, tiêu hết tiếng trống để tăng sát thương.',
 'Lướt sát địch gõ thêm một tiếng.', 'Gõ hai tiếng, dựng trống đỡ đòn.',
 'Một hồi trống đẩy văng địch quanh người dẫn.');
add(B,1,'Cuộn phim','#ffcf8c',[3.6,7.6],[16,29],
 'Ống kính nhớ đường chạy. Chiếu ngược ngay sau khi quái lao vào.',
 'Ảnh thứ ba đánh dấu kẻ gần nhất.',
 'Ghim khung hình lên địch trong 4 giây. Giữ đường chạy lâu hơn để chiếu ngược.',
 'Kéo quái lùi theo đường cũ, húc văng kẻ cản đường. Trùm chịu chấn động tại chỗ.',
 'Lùi một thước phim, trả 5 năng lượng.', 'Đánh dấu ba địch vào khung hình.',
 'Dừng hình hai địch gần nhất.');
add(C,2,'Dây diều','#8adfff',[4.1,7.8],[17,29],
 'Giăng diều giữa hai địch rồi giật dây. Một con đứng lẻ vẫn bị diều bắt.',
 'Mũi thứ ba làm chậm một con trong chốc lát.',
 'Bắn hai mũi neo. Dây thắt khi kẻ khác đi qua hoặc sau 2 giây.',
 'Giật cả hai con về giữa dây rồi nhốt trong bụng diều băng. Có neo gây thêm đau.',
 'Gió đẩy lùi kẻ bám sát.', 'Đóng băng kẻ quanh chỗ đứng.',
 'Siết dây, khóa chân hai dị thể.');
const kit=(id,i)=>kits[id]&&(i<0&&kits[id].i>0||kits[id].i===i)?kits[id]:null;
const has=id=>ids.includes(id),duration=(id,k)=>has(id)&&({skill:.8,ult:1.25,support:.61,evolve:.88})[k];
const cap=x=>min(1,max(0,x)),ease=x=>(x=cap(x),x*x*(3-2*x));
const quiet=()=>G.Q4J?.state?.reduce||D.body?.classList.contains('ui57-still')||G.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
const cv=(w,h)=>{let v=D.createElement('canvas');v.width=w;v.height=h;v.v10Inked=true;return v};
const load=src=>new Promise(done=>{let i=new Image();i.v10Inked=true;G.Q30Img(i,src).then(ok=>done(ok?i:null))});
let atlas;
const ready=Promise.all([load('v27/skins/cho.png'),G.Q15Team?.ready]).then(([a])=>{atlas=a;return !!a});
const cache=new Map(),portraits=new Map();
const forms=[
 [[42,4,546,605],367,601,460,[350,147,346],
  [[202,403,221,458,234,567,216,608,370,608,359,473,355,419],[352,448,355,512,370,604,540,604,531,514,500,492,474,450]],
  [[286,243,[224,233,286,221,344,247,361,313,352,385,304,450,231,462,212,402,187,347,201,273]],
   [451,271,[454,250,587,255,587,455,520,463,472,440,446,359,444,297]],
   [222,209,[49,109,127,63,209,44,260,148,236,214,197,282,189,358,236,434,221,470,233,561,217,604,43,604]]]],
 [[56,625,531,620],371,1237,1081,[388,775,313],
  [[229,1053,354,1047,376,1087,365,1241,187,1241,218,1154,248,1128],[359,1067,471,1069,493,1159,558,1240,362,1240]],
  [[361,943,[396,904,461,895,528,878,579,896,583,1048,400,1052,399,1023,347,1023,304,989,318,957,389,971]],
   [237,877,[57,633,271,630,310,667,273,760,270,818,323,824,252,919,244,990,208,1038,59,1042]],
   [230,1051,[60,1036,231,1040,262,1080,226,1110,168,1093,174,1156,57,1155]]]],
 [[652,6,554,603],944,600,463,[956,146,314],
  [[846,448,951,423,948,477,944,489,941,505,940,604,805,604,816,535,831,484,844,470],[940,435,1024,445,1038,485,1037,505,1027,525,1028,552,1054,560,1072,571,1074,602,940,602]],
  [[1039,300,[1024,301,1064,284,1044,130,1055,62,1200,61,1201,546,1053,555,1029,554,1030,528,1038,502,1039,483,1044,442,1039,361,1022,336]],
   [857,271,[654,66,755,60,889,187,898,244,847,291,868,332,787,412,758,527,653,558]],
   [903,258,[861,277,876,248,909,241,947,272,969,290,1024,301,1022,336,995,344,951,334,904,352,866,333]]]],
 [[646,610,564,642],926,1237,1060,[939,826,390],
  [[851,1042,942,1035,922,1140,935,1242,797,1242,820,1140],[938,1040,998,1042,1045,1145,1104,1242,938,1242]],
  [[799,844,[648,716,813,737,863,810,818,936,798,1030,827,1074,795,1166,754,1162,648,1104]],
   [1032,867,[1018,781,1124,750,1208,937,1200,1200,1114,1199,1048,1132,1057,1057,987,960]]]]
];
function polygon(pts){const p=new Path2D();for(let i=0;i<pts.length;i+=2)p.lineTo(pts[i],pts[i+1]);p.closePath();return p}
function outfit(i){
 const key=i;
 if(cache.has(key))return cache.get(key);
 if(!atlas)return;
 const [rect,root,base,hip,face,legs,parts]=forms[i], [x,y,w,h]=rect;
 const body=cv(w,h),c=body.getContext('2d');c.translate(-x,-y);c.drawImage(atlas,...rect,...rect);
 const full=cv(w,h);full.getContext('2d').drawImage(body,0,0);
 function take(points,legIndex){
   let a=[],b=[];for(let i=0;i<points.length;i+=2){a.push(points[i]);b.push(points[i+1])}
   const l=min(...a),t=min(...b),k=cv(max(...a)-l+1,max(...b)-t+1),g=k.getContext('2d'),path=polygon(points);
   g.translate(-l,-t);g.clip(path);g.drawImage(full,x,y);
   c.save();c.clip(path);c.clearRect(x,y,w,h);c.restore();
   if(i===2&&Number.isInteger(legIndex)){
    // Sole profiles are ankle-relative points on the real painted boots.
    // The lower bow tip belongs to the hand even where it meets the boot.
    const boot=cv(k.width,base+2-423);
    boot.getContext('2d').drawImage(k,0,t-423);
    kite.feet.push({im:boot,l,j:legIndex,ankleX:legIndex?992:878,ankleY:549,kneeY:505,
     soleProfile:legIndex?[-38,47,-37,48,-35,49,13,50,54,50,73,49,75,47]:
     [-46,48,-45,49,-41,50,-23,51,17,51,45,50,47,49,48,47]});
   }
   return (pen,px,py,ang=0,dx=0,dy=0)=>{pen.save();pen.translate(px+dx,py+dy);pen.rotate(ang);pen.drawImage(k,l-px,t-py);pen.restore()}
 }
 const kite=i===2?{top:423,feet:[],rig:{b:base+1,h:base+1-y,root,hip:(hip-y)/(base-y),lining:'#463832'}}:null;
 const cut=legs.map(take),limb=parts.map(([a,b,p])=>[a,b,take(p)]);
 const entry={x,y,w,h,root,base,hip,face,full,body,cut,limb,kite};
 cache.set(key,entry);return entry
}
// Keep the existing evolution cue on the unsplit still frame too.
function signal(c,i,evo,urge,idle,root,hip){
 if(i!==0&&(evo||urge>.1)){
   const [a,b]=[[0,0],[542,963],[1159,150],[961,917]][i];
   c.save();c.globalAlpha*=evo?.82:.58*urge;
   const co=['','#ffd582','#9eeaff','#aefa3b'][i],g=c.createRadialGradient(a,b,0,a,b,57);
   g.addColorStop(0,co);g.addColorStop(1,co+'00');c.fillStyle=g;c.fillRect(a-58,b-58,116,116);
   if(evo){c.strokeStyle=co;c.lineWidth=4;
     for(let j=0;j<3;j++){
       const a=(j+1)*.9+idle*.17;
       c.beginPath();c.arc(root,hip-130,245+j*12,a,a+.66);c.stroke()
     }
   }
   c.restore()
 }
}
function draw(c,o){
 const i=ids.indexOf(o.skin);if(i<0)return false;
 if(i===0&&!o.evo)return !!G.Q16Skins?.drummer(c,o);
 const a=outfit(i);if(!a)return false;
 o=G.Q20Clock.sample(o);
 const still=o.still||quiet(),move=still&&!o.poseOnly?'idle':o.move;
 const t=still?0:o.time||0,k=still?.39:o.progress||0,u=sin(PI*cap(k/.79));
 const gait=i===2&&!still?(G.Q20Clock.bowGait(o)||move):move;
 const run=(gait==='run'||gait==='walk')?(o.run??1):0;
 const phase=(o.cycle??t*1.62)*T,step=sin(phase),flight=run*abs(step);
 const dancing=move==='dance',sway=dancing?sin(2*T*k):0;
 const urge=['attack','skill','ult','support','heavy','wind','evolve','dance'].includes(move)?u:0;
 const dash=move==='dash'?1:0,hurt=move==='hit'?u:0,idle=still?0:sin(t*3.23);
 const {x,y,w,h,root,base,hip,face,full,body,cut,limb}=a;
 const z=(o.height||(i===2?G.Q20Clock.height(i,!!o.evo):[75,70,72,85][i]))/(base-y);
 c.save();
 try{
   c.scale((o.face||o.dx||1)<0?-z:z,z);c.translate(-root,-base);
   c.globalAlpha*=o.alpha??1;c.imageSmoothingQuality='medium';c.imageSmoothingEnabled=true;
   const walking=gait==='walk';
   const rise=i===2&&run?run*(walking?4+6*cos(2*phase-.91):5+13*cos(2*phase-1.58))+idle*3*(1-run):
     -15*flight+idle*3-8*dash+5*hurt+abs(sway)*-19;
   const reach=urge*(i===0?30:i===1?6:15);
   const lean=run*.083+dash*.21+urge*(i===1?-.045:.06)-hurt*.12+sway*.18;
   if((still||i!==2&&!run&&abs(idle)<.0001)&&move==='idle'){
     c.drawImage(full,x,y);signal(c,i,o.evo,urge,idle,root,hip);return true
   }
   const sign=(o.step||0)%2===0?1:-1;
   if(a.kite&&!still&&(run||move==='idle'||move==='attack')){
     G.Q20Feet.draw(c,a.kite.rig,a.kite,{i:2,action:gait,striding:run>0,run,phase:phase/T,stride:o.stride,
       k:0,air:0,dash:0,land:0,hit:0,wind:0,after:0},reach,rise);
   }else for(let j=1;j>=0;j--){
     const swing=(j?1:-1)*step*run;
     const ax=root+(j?62:-62),lift=run*max(0,(j?-1:1)*cos(phase))*41;
     const angle=-swing*(move==='walk'?.14:.32);
     c.save();c.translate(ax,base-lift);
     c.scale(1,max(.62,1+(-rise-lift)/(base-hip)));c.translate(-ax,-base);
     cut[j](c,ax,hip,angle,0,-abs(swing)*18);c.restore()
   }
   c.translate(root+reach,hip+rise);c.rotate(lean);c.translate(-root,-hip);
   const swing=run*step;
   const arm=(n,r,dx=0,dy=0)=>{const [a,b,paint]=limb[n];paint(c,a,b,r,dx,dy)};
   if(i===0)arm(2,.042*idle+.066*flight+.1*dash,0,-5*urge);
   if(i===2)arm(1,-.026*idle+.06*flight+.12*dash+.031*urge);
   if(i===1){arm(1,-.02*idle-.031*swing);arm(2,.042*idle+.09*swing)}
   // Far sleeve stays behind the coat and follows the extended drum.
   const extension=sign<0?urge*48:0;
   if(i===0&&(extension>0||abs(swing)>.01)){
     c.save();c.translate(451,311);c.rotate(-.08*swing-.15*urge);c.lineCap='round';
     const len=24+extension;
     for(const [w,col] of [[78,'#190e0c'],[66,'#652218'],[44,'#af4923'],[35,'#451e17']]){
       c.beginPath();c.moveTo(-13,4);c.lineTo(len,4);c.lineWidth=w;c.strokeStyle=col;c.stroke()
     }
     for(let k=6;k<len;k+=16){
       c.beginPath();c.moveTo(k,-26);c.lineTo(k+6,30);c.lineWidth=5;c.strokeStyle='#bc8542';c.stroke()
     }
     c.restore()
   }
   // The centre patch overlaps the cropped thighs and sleeves under movement.
   const seams=[[184,174,305,333],[221,796,235,327],[850,231,180,229],[791,795,253,310]][i];
   c.save();c.beginPath();c.rect(...seams);c.clip();c.drawImage(full,x,y);c.restore();
   c.drawImage(body,x,y);
   if(i===0){
     arm(1,-.083*swing-.14*urge,extension,-17*urge);
     arm(0,.133*swing-.16*urge,sign>0?urge*48:8*urge,-17*urge)
   }else if(i===1){
     arm(0,-.019*swing-.084*urge-idle*.017,-12*urge,-20*urge)
   }else if(i===2){
     arm(0,.025*swing-.051*urge+idle*.012,15*urge,-6*urge);arm(2,.13*urge-.065*swing,-27*urge,4*urge)
   }else{
     arm(0,-.23*swing+.026*idle-.19*urge+.32*sway,0,-36*urge);
     arm(1,.23*swing-.032*idle-.32*urge-.32*sway,14*urge,-24*urge)
   }
   signal(c,i,o.evo,urge,idle,root,hip);
   return true
 }finally{c.restore()}
}
function portrait(id,evo=false){
 const i=ids.indexOf(id),key=id+Number(evo);if(i<0)return;
 if(portraits.has(key))return portraits.get(key);
 if(i===0&&!evo){
   const v=cv(146,146),c=v.getContext('2d');c.translate(73,350);
   if(!G.Q16Skins?.drummer(c,{i,skin:id,move:'idle',height:345,still:true,poseOnly:true}))return;
   portraits.set(key,v);return v
 }
 const a=outfit(i);if(!a)return;
 const v=cv(146,146),c=v.getContext('2d'),[x,y,w]=a.face;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const h=i===3?w*1.13:w;
 c.drawImage(a.full,x-a.x-h/2,max(0,y-a.y-h/2),h,h,0,0,v.width,v.height);
 portraits.set(key,v);return v
}


// Mechanics share the native cooldown, ownership and target checks.
let state=null;
const reset=()=>{state=null};
const live=()=>typeof mode!=='undefined'&&mode==='play'&&player&&party[active]?.hp>0;
const pos=e=>({x:e.x,y:e.y}),valid=e=>!!(e&&!e.dead&&e.hp>0&&!e.hide&&!e.lwSpawn&&!e.c80?.buried&&(e===boss||enemies.includes(e)||e===G.Q64Meteor?.state?.entity));
const heavy=e=>e===boss||!!e.ar||e.dem!=null||e.meteor64;
const targetsAt=(o,d)=>targets(o,d).filter(valid);
const toward=(s,t)=>IX*(t.x-s.x)+IY*(t.y-s.y)<0?-1:1;
const energy=m=>{const a=party[active];a.energy=min(100,a.energy+m)};
const hit=(e,n,stun=0,ice=false,own=true)=>{
 if(!valid(e)||!live())return;
 const hp=e.hp;
 if(e===boss)hitBoss(n,own);else hitEnemy(e,n,own);
 if(hp<=e.hp)return;
 const left=heavy(e)?min(.36,stun):stun;
 if(left){e.stun=max(e.stun||0,left);if(ice)e.frozen=max(e.frozen||0,left)}
};
function shift(e,point,mag){
 if(!valid(e)||heavy(e))return;
 const d=dist(e,point);if(d<.01)return;
 const r=min(d,mag),n=Math.ceil(abs(r)/6);
 const dx=(point.x-e.x)*r/d/n,dy=(point.y-e.y)*r/d/n;
 for(let k=0;k<n;k++)moveO(e,dx,dy,14)
}
function session(){
 if(!live())return null;
 if(!state||state.a!==player||state.lead!==active||state.room!==enemies){
   state={a:player,room:enemies,lead:active,time:0,beats:0,guard:0,count:0,tapes:new Map(),jobs:[],fx:[],target:null}
 }
 return state
}
const later=(s,delay,go)=>s.jobs.push({t:s.time+delay,go});
const effect=(s,k,life,o)=>s.fx.push({k,life,start:s.time,...o});
function lion(s,e,r){
 e=valid(e)?e:targetsAt(player,530)[0];
 const p=pos(player),d=e?dist(p,e):1;
 const dx=e?(e.x-p.x)/(d||1):IX*player.face,dy=e?(e.y-p.y)/(d||1):IY*player.face;
 const length=e?max(240,min(550,d+80)):420;
 const to={x:p.x+dx*length,y:p.y+dy*length};
 effect(s,'lion',.52,{p,to});
 sound(84,.19,'sawtooth',.036);
 const victims=targetsAt(player,length+47).filter(f=>{let a=f.x-p.x,b=f.y-p.y;return a*dx+b*dy>=-18&&abs(a*dy-b*dx)<74});
 for(const f of victims)later(s,.04+.36*cap(dist(p,f)/length),()=>{
  hit(f,party[0].atk*r,.52);shift(f,p,-68);ring(f.x,f.y,'#ffd481',51,.28)
 });
}
function drum(s,e){
 s.beats++;sound(110+s.beats*31,.1,'triangle',.09);
 if(s.beats>=3){s.beats=0;lion(s,e,2.46)}
}
function guard(n){
 if(!(n>0)||!live()||!state||state.lead!==0||G.Q25Hero?.active||G.Q80Training?.active)return false;
 const s=session();if(s.guard<=s.time)return false;
 // Resolve after the projectile sweep. Never kill a shooter from inside its own iteration.
 later(s,0,()=>drum(s));ring(player.x,player.y,'#ffb659',47,.21);return true
}
function support(){
 if(!live())return false;
 for(const f of targetsAt(player,213)){hit(f,party[0].atk*1.17,.38,false,false);shift(f,player,-84)}
 return true
}
function action(e,id){
 if(!live()||G.Q80Training?.active||G.Q25Hero?.active||!kits[id])return;
 const s=session(),foes=targetsAt(player,295),a=foes[0];
 if(e.kind==='support'){
   if(id!==A)for(const f of foes.slice(0,2))hit(f,party[e.i].atk*.55,1.13,id===C,false);
   return
 }
 if(active!==e.i)return;
 if(e.kind==='attack'){
   if(id===A){if(a&&dist(a,player)<135&&(player.q60Step??e.step)===2)drum(s,a)}
   else if(++s.count%3===0&&a){
      if(id===B)a.marked=max(3,a.marked||0);
      if(id===C)hit(a,party[2].atk*.4,.65,true)
   }
 }else if(e.kind==='dash'){
   if(id===A&&a&&dist(player,a)<145)drum(s,a);
   if(id===B)energy(5);
   if(id===C)for(const f of foes)if(dist(player,f)<153)shift(f,player,-54);
 }else if(e.kind==='evolve'){
   if(id===A){s.guard=s.time+1.4;drum(s,a);drum(s,a)}
   if(id===B)for(const f of foes.slice(0,3))f.marked=4;
   if(id===C)for(const f of foes)if(dist(f,player)<185)hit(f,party[2].atk*.65,1.1,true)
 }
}
function tape(s){
 const can=s.time-(s.recorded??-1)>.048;
 if(!can)return;s.recorded=s.time;
 for(const [e] of s.tapes)if(!valid(e)||dist(e,player)>700)s.tapes.delete(e);
 for(const f of targetsAt(player,550)){
   if(!s.tapes.has(f))s.tapes.set(f,[]);
   const a=s.tapes.get(f);a.push(pos(f));if(a.length>(s.locked===f&&s.until>s.time?80:27))a.shift()
 }
}
function rewind(s,e,power){
 const reel=[...(s.tapes.get(e)||[pos(e)])].reverse(),from=pos(e);
 let end=reel.at(-1),long=0;
 for(let k=1;k<reel.length;k++){
   long+=dist(reel[k],reel[k-1]);if(long>295){reel.length=k;break}
 }
 // A stationary target produces a recoil rather than an invisible reverse.
 end=reel.at(-1);const fallback=long<24;
 if(fallback){
   const d=dist(player,e)||1;end={x:e.x+138*(e.x-player.x)/d,y:e.y+138*(e.y-player.y)/d}
 }
 if(heavy(e))end=from;
 const used=new Set();effect(s,'film',.91,{p:from,to:end,e});
 hit(e,power*(heavy(e)?2.64:1.61),.82);
 if(heavy(e))for(const f of targetsAt(e,117))if(f!==e)hit(f,power*1.33,.44);
 for(let j=1;j<=14;j++)later(s,.12+.044*j,()=>{
   if(!valid(e)||heavy(e))return;
   let t=ease(j/14),next=fallback?{x:from.x+(end.x-from.x)*t,y:from.y+(end.y-from.y)*t}:reel[Math.round(t*(reel.length-1))];
   shift(e,next,55);
   for(const f of targetsAt(e,60))if(f!==e&&!used.has(f)){
     used.add(f);hit(f,power*2.18,.62);shift(f,e,-91);hit(e,power*.55);ring(f.x,f.y,'#fbc982',62,.3)
   }
   if(j===14){sound(90,.11,'triangle',.12);hit(e,power*.7,.3)}
 })
}
function fish(s,left,right,power,ult){
 const a=pos(left),b=pos(right),mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 const group=new Set([left,right,...targetsAt(mid,ult?120:80)]);
 effect(s,'fish',.99,{p:a,to:b,mid});
 for(let j=1;j<=8;j++)later(s,.03*j,()=>{for(const e of group)shift(e,mid,33)});
 later(s,.25,()=>{
   for(const e of group)hit(e,power,ult?2.08:1.15,true);
   ring(mid.x,mid.y,'#a5eeff',96,.41);sound(814,.3,'sine',.038)
 })
}
function anchor(s,a,b,atk){
 s.rope={a,b,until:s.time+2.02,atk};hit(a,atk*.69,.08);if(a!==b)hit(b,atk*.69,.08);
 sound(637,.17,'sine',.05);
}
function cast(i,j,spec,spend){
 const s=session(),id=spec.style18;if(!s||active!==i||!kit(id,i)||spec.locked)return false;
 let group=targetsAt(player,415);
 if(id===B&&s.locked&&s.until>s.time&&group.includes(s.locked))group=[s.locked,...group.filter(e=>e!==s.locked)];
 const [a,b=a]=group;
 if(!a&&!(id===A&&!j)){toast('Lại gần dị thể');return false}
 if(a)player.face=toward(player,a);
 s.target=a;s.style=id;spend();
 const atk=party[active].atk*(over>0?1.22:1);
 if(id===A){
   if(!j){
     s.guard=s.time+1.4;drum(s,a);
     later(s,.18,()=>{for(const f of targetsAt(player,121))hit(f,atk*.79,.18)})
   }else{
     const r=2.03+.54*s.beats;s.beats=0;later(s,.21,()=>lion(s,a,r))
   }
 }else if(id===B){
   if(!j){
     s.locked=a;s.until=s.time+4;a.marked=max(a.marked,4);sound(514,.08,'triangle',.054);
     later(s,.17,()=>hit(a,atk*1.09))
   }else{rewind(s,a,atk);s.locked=null}
 }else if(id===C){
   const trap=s.rope;
   if(!j)anchor(s,a,b,atk);
   else{
     const selected=trap?[trap.a,trap.b].filter(f=>group.includes(f)):[];
     s.rope=null;fish(s,selected[0]||a,selected[1]||b,atk*(selected.length?2.91:2.12),true)
   }
 }
 return true
}
function advance(dt){
 if(!live()||G.Q25Hero?.active||!(dt>0))return;
 if(!state&&active!==1)return;
 const s=session();s.time+=dt;
 if(s.fx.length)s.fx=s.fx.filter(f=>s.time-f.start<f.life);
 if(active===1&&G.Q18Book?.id(1,1)===B)tape(s);
 if(s.rope){
   const {a,b,until,atk}=s.rope;
   const close=a!==b&&targetsAt(a,360).some(f=>a!==f&&b!==f&&dist(a,f)+dist(f,b)<dist(a,b)+8);
   if(close||until<=s.time||!valid(a)||!valid(b)){
     s.rope=null;
     if(valid(a)||valid(b))fish(s,valid(a)?a:b,valid(b)?b:a,atk*1.15,false)
   }
 }
 const due=s.jobs.filter(a=>a.t<=s.time);if(!due.length)return;
 s.jobs=s.jobs.filter(a=>a.t>s.time);
 for(const a of due)if(state===s&&live()&&player===s.a&&active===s.lead)a.go()
}


// Carry over the lion, kite and sprockets from the approved Chợ Tắt Đèn reel.
function motif(c,id,x,y,r,dir,t){
 const K='#160e0b',F='#ffc354',A='#8de6ff',E='#fff4c6';
 c.save();c.translate(x,y);c.scale(r*dir,r);
 function shape(p,col,out,l=2){
  c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
  if(col){c.closePath();c.fillStyle=col;c.fill()}
  if(out){c.strokeStyle=out;c.lineWidth=l;c.stroke()}
 }
 const line=(p,col,w=2)=>shape(p,null,col,w);
 function o(x,y,w,h,col,out,l=2){
   c.beginPath();c.ellipse(x,y,w,h,0,0,T);
   if(col){c.fillStyle=col;c.fill()}
   if(out){c.strokeStyle=out;c.lineWidth=l;c.stroke()}
 }
 if(id==='lion'){

    for(let j=0;j<14;j++){
     let yy=j*8-50,w=45+38*sin(j*22+t*20)
     shape([12,yy-9,-56-w,yy+6*cos(j)*3,-42,yy+11,-28,yy+9],j%3?'#e54519':'#ffaf34')
     line([-54-w,yy+18*cos(j),-108-w,yy+20*cos(j)],F,1.7)
     line([-67-w,yy+18*cos(j)-4,-78-w,yy+19*cos(j)-4],E,1.2)
    }
    shape([-48,11,-80,-27,-54,-24,-68,-65,-26,-42,12,-74,10,-49,46,-44,28,-25,47,-12,63,-12,62,6,20,8,4,24,53,41,38,55,-21,40,-49,57,-47,28,-87,19],'#a92b17',F,5)
    shape([-30,-13,-59,-38,-30,-33,-48,-56,-4,-33,38,-37,15,-16],E)
    o(-7,-16,19,19,'#461912',F,4);o(-3,-17,11,11,E);o(0,-16,7,7,K);o(-1,-20,3,3,E)
    for(let j=0;j<4;j++){let x=14+12*j;shape([x,7,x+10,7,x+6,j===3?28:18],E)}
    for(let j=0;j<6;j++){
     let xx=-21+j*9,yy=-39-4*sin(j*.75)
     line([xx,yy,xx+6,yy-6],'#b34121',2)
     line([xx-37,10,xx-29,18],F,2.2)
    }
    shape([7,12,29,10,28,15,9,17,5,21,2,14],E)
    line([12,-20,18,-12,36,-11,35,-4,46,-4],F,3)
    o(45,-8,5,4,K,F,2)
    o(-43,15,11,11,'#68190b',F,2)
    line([-43,15,-43,11,-39,13,-39,19,-48,19,-48,9,-45,6],E,1.8)
    line([-59,5,-37,-3,-30,15,-10,20,2,37,33,44],F,4)
 }else if(id==='fish'){
    shape([-103,1,-50,-27,-15,-98,22,-48,60,-20,115,-61,92,-1,118,56,59,23,6,52,-20,84,-52,29],'#2e93c990',A,3)
    for(let [x,y] of [[-103,1],[-15,-98],[22,-48],[115,-61],[118,56],[-20,84],[6,52]])line([x,y,16,0],A,1.5)
    shape([-103,1,-15,-98,-50,-27],'#c1ffff79',E,1)
    o(-58,-4,8,8,K,A,3);o(-60,-7,2,2,E)
    line([-103,1,-71,11,-56,5],A,2)
    for(let j=0;j<5;j++)line([47+j*9,-12-7*j,28+j*7,-1,49+j*9,9+6*j],A,1.4)
 }else{
   const a=45-95*t;
   c.beginPath();c.rect(-144,-67,293,132);c.clip();
   c.fillStyle='#351e0d45';c.fillRect(-147,-67,296,132);
   for(let n=-2;n<=2;n++){
     const z=a+n*109;line([z,-59,z,55],K,6);
     for(const yy of [-56,55]){
       line([z,yy,z+110,yy],K,16);line([z,yy-8,z+110,yy-8],'#ad7d43',2);
       for(let j=0;j<7;j++)shape([z+3+j*16,yy-4,z+13+j*16,yy-4,z+13+j*16,yy+4,z+3+j*16,yy+4],E)
     }
   }
   for(let p of [-17,14])shape([p+19,-24,p-13,0,p+19,22],E,K,2);
 }
 c.restore()
}
const screen=(e,h=0)=>pr(e.x,e.y,(e.z||0)+h);
function strand(c,a,b,k,col){
 c.save();c.lineWidth=2;c.strokeStyle=col;c.beginPath();
 for(let j=0;j<=45;j++){
   const u=j/45;
   c.lineTo(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+sin(PI*u)*k+sin(24*PI*u)*(col==='#efac5a'?2.5:0))
 }
 c.stroke();c.restore()
}
function paintFX(c,o){
 if(o.layer==='back')return true;
 const u=o.still?.51:o.progress||0,front=o.face<0?-1:1,r=(o.height||73)/100;
 if(u>=1)return true;
 c.save();c.translate(o.x,o.y);c.scale(r*front,r);
 const bloom=sin(PI*u),col=kits[o.id]?.color||'#bada5a';
 c.globalAlpha*=min(1,bloom*2.5);c.lineWidth=2;c.strokeStyle=col;
 if(o.kind==='ult'&&(o.poseOnly||o.rival)){
   motif(c,o.id===A?'lion':o.id===B?'film':'fish',84+47*ease(u),-48,.49,1,u)
 }else if(o.id===A){
   for(let i=0;i<3;i++){
    c.beginPath();c.ellipse(29+u*(16+13*i),-45,7+4*i,22+15*bloom,0,0,T);c.stroke()
   }
 }else if(o.id===B){
   c.beginPath();c.moveTo(33,-47);c.lineTo(108,-53-bloom*23);c.lineTo(108,-45+bloom*25);c.fillStyle='#ffe29c66';c.fill();
   c.lineWidth=3;c.strokeRect(88,-68,31,37);c.fillStyle=col;c.fillRect(30,-52,9,9)
 }else{
   for(let j=0;j<2;j++){
    const v=cap((u-.14*j)*1.3),x=34+v*(91+j*23),y=-48-24*sin(PI*v)+17*j;
    c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x-13,y-5);c.lineTo(x-11,y+6);c.fill();
    c.beginPath();c.moveTo(x-8,y);c.lineTo(x-43,y);c.stroke()
   }
 }
 c.restore();return true
}
function hud(c){
 const s=state;if(!s||s.a!==player||s.room!==enemies||!live()||G.Q25Hero?.active)return;
 const still=quiet();
 c.save();
 if(s.beats||s.guard>s.time){
   const [x,y]=screen(player,87);
   for(let j=0;j<3;j++){
    c.beginPath();c.arc(x-10+10*j,y,4,0,T);
    c.fillStyle=j<s.beats?'#ffb444':'#491c0c';c.fill();c.lineWidth=1.3;c.strokeStyle='#ffe9ba';c.stroke()
   }
   if(s.guard>s.time){
    c.beginPath();c.ellipse(x,y+49,41,45,0,-1.57,-1.57+T*(s.guard-s.time)/1.4);
    c.strokeStyle='#febc4f';c.lineWidth=2.45;c.stroke()
   }
 }
 if(s.locked&&s.until>s.time&&valid(s.locked)){
   const [x,y]=screen(s.locked,48);c.strokeStyle='#fff0b4';c.lineWidth=1.6;c.setLineDash([9,3]);c.strokeRect(x-25,y-26,50,49);c.setLineDash([])
 }
 if(s.rope){
   const a=screen(s.rope.a,34),b=screen(s.rope.b,34);
   strand(c,a,b,-17,'#b9f4ff');
   for(const [x,y] of [a,b]){
     c.beginPath();c.arc(x,y,5,0,T);c.fillStyle='#d2faff';c.fill()
   }
 }
 for(const f of s.fx){
   const p=(s.time-f.start)/f.life;if(p>=1)continue;
   let t=still?.54:p;
   const [x,y]=screen(f.p,39),[a,b]=screen(f.to,39);
   c.save();c.globalAlpha*=cap((1-p)*5);
   if(f.k==='lion')motif(c,'lion',x+(a-x)*t,y+(b-y)*t,.54,a>x?1:-1,t);
   if(f.k==='film'){
     const [u,v]=screen(f.e,42);strand(c,[x,y],[a,b],12,'#ffd894');
     motif(c,'film',u,v,.62,a>x?-1:1,t)
   }
   if(f.k==='fish')motif(c,'fish',(a+x)/2,(b+y)/2-9*ease(t),.74*ease(t*3),1,t);
   c.restore()
 }
 c.restore()
}
const eyeTrial=()=>!!(G.frameElement?.matches('#practice18 > iframe')&&G.frameElement.practice18?.eye27);
let pref={look:true,wire:true},pic;
try{let old=JSON.parse(G.Q98Save.local.getItem('q444-switchboard'));for(const k of ['look','wire'])if(typeof old?.[k]==='boolean')pref[k]=old[k]}catch{}
const phone=()=>eyeTrial()||pref.wire;
function phoneKey(b){
 if(!b.dataset.old27)b.dataset.old27=b.title;
 const title=phone()?'Nối nhầm số · O · 18 EN':b.dataset.old27;
 if(b.title!==title){b.title=title;b.setAttribute('aria-label',title)}
}
function eyeFace(){
 if(!eyeTrial()&&!pref.look)return null;
 if(!pic)try{pic=portrait(E,true)?.toDataURL()}catch{}
 return pic
}
function ringPhone(s){
 let [a,b]=targetsAt(player,491);
 if(!a){toast('Đưa dị thể vào gần tổng đài');return false}
 if(b&&heavy(a)&&!heavy(b))[a,b]=[b,a];
 // The line locks on the first caller. The second changes places at the bell.
 s.wire={a,b,p:pos(a),p2:b?pos(b):pos(a),elapsed:0};
 sound(578,.17,'sine',.065);return true
}
function updatePhone(s,dt){
 const f=s.wire;if(!f)return;
 f.elapsed+=dt;
 if(!f.rang&&f.elapsed>=.35){f.rang=true;sound(711,.13,'sine',.052)}
 if(!f.hit&&f.elapsed>=.67){
   f.hit=true;const {a,b,p}=f;let switched=false;
   if(valid(a)&&valid(b)&&!heavy(a)&&!heavy(b)&&visible(a,b)&&clearAt(p.x,p.y,16)&&clearAt(b.x,b.y,16)){
      a.x=b.x;a.y=b.y;b.x=p.x;b.y=p.y;switched=true
   }
   const power=party[0].atk;
   if(switched)hit(a,power*1.21,.55);
   for(const e of new Set([...targetsAt(p,90),...(switched?[b]:[a,b])]))if(valid(e))hit(e,power*(heavy(e)?2.32:switched&&e===b?2.35:1.8),.66);
   ring(p.x,p.y,'#e9bb62',94,.39);sound(111,.25,'sawtooth',.064);
 }
 if(f.elapsed>=1.12)s.wire=null
}
function drawEye(c,q,s,move,k,moving,face,H){
 let ok=false;
 if(eyeTrial()||pref.look){
   c.save();c.translate(q[0],q[1]);
   ok=draw(c,{i:0,skin:E,move,face,progress:k,time:s.t,height:H,run:+moving,evo:!!s.echo,actor20:player});
   c.restore()
 }
 const f=s.wire;
 if(f){
   const a=screen(f.a,41),b=f.b?screen(f.b,41):[q[0],q[1]-45],p=screen(f.p);
   c.save();c.globalAlpha*=cap((1.12-f.elapsed)/.31);
   strand(c,[q[0],q[1]-45],a,16,'#efac5a');strand(c,a,b,21,'#efac5a');
   c.lineWidth=2;c.strokeStyle='#ffa955';c.fillStyle='#d1382b50';c.beginPath();c.ellipse(p[0],p[1],57,16,0,0,T);c.fill();c.stroke();
   const d=quiet()?.75:ease((f.elapsed-.35)/.32);
   c.translate(p[0],p[1]-119+88*d);c.rotate(-.8+.95*d);
   c.fillStyle='#713f1e';c.fillRect(-3,-56,6,58);c.fillStyle='#543424';c.fillRect(-26,-11,52,21);c.strokeRect(-26,-11,52,21);
   c.fillStyle='#ffe5ae';c.fillRect(-19,-10,6,19);c.fillRect(13,-10,6,19);c.restore()
 }
 return ok
}


function open(back,selection=0){
 const dlg=D.getElementById('story25');if(!dlg||dlg.open)return false;
 const b=(id,title,yes=false)=>'<button type="button" data-look27="'+id+'" class="'+(yes?'yes25':'')+'">'+title+'</button>';
 const i=selection,mx=i===3,k=kits[ids[i]];
 const owned=mx?G.Q25Campaign?.owned():G.Q75?.unlocked(i);
 const menu=entries.map((name,j)=>b('pick'+j,name,j===i)).join('');
 const body=mx?'O · Nối nhầm số. Nối hai dị thể rồi đổi chỗ khi búa giáng. Trùm đứng nguyên, chịu chấn động.':
   'U · '+G.Q16FX.name(ids[i],i,'skill')+'<br>I · '+G.Q16FX.name(ids[i],i,'ult')+'<br>'+k.passive;
 const state=mx?owned?'Đặt riêng ngoại hình và chiêu O cho Mắt Xanh.':'Mở Mắt Xanh sau tái đấu. Thử áo ở đây trước.':
   owned?'Áo đã có trong tủ. Đổi U và I độc lập tại Kho chiêu.':'Mở '+entries[i]+' để nhận áo. Đấu thử không tốn lượt.';
 const actions=mx?owned?b('look',pref.look?'Đang mặc áo':'Mặc áo',pref.look)+b('wire',pref.wire?'O · Nối số':'O · Giật xích',pref.wire):'':owned?b('wear',G.Q16Skins.current(i)===ids[i]?'Mặc áo gốc':'Mặc áo'):'';
 dlg.className='story25panel';dlg.innerHTML='<section><small>CHỢ TẮT ĐÈN　 •　 '+(i+1)+' / 4</small><div class="act25" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(8em,44%),1fr));font-size:.84em">'+menu+'</div>'+
   '<div style="display:flex;align-items:center;gap:4%"><canvas width="390" height="404" aria-label="'+looks[i]+'" style="width:30%;flex-shrink:0"></canvas><div style="min-width:0"><h2 style="font-size:1.32em">'+looks[i]+'</h2><p>'+body+'</p></div></div>'+
   '<small role="status">'+state+'</small><footer>'+b('back','Trở về')+actions+b('trial','Đấu thử',true)+'</footer></section>';
 const canv=dlg.querySelector('canvas');
 if(i===0){
  const flip=D.createElement('button');flip.type='button';flip.dataset.look27='form';
  flip.textContent='Xem dạng Lân';flip.setAttribute('aria-pressed','false');
  canv.nextElementSibling.append(flip);
 }
 let form=false;
 const paint=()=>{if(!canv.isConnected)return;const c=canv.getContext('2d');
  c.clearRect(0,0,390,404);c.save();c.translate(i===0?(form?219:199):188,380);
  try{draw(c,{i,skin:ids[i],height:355,evo:form,move:'idle',still:true})}finally{c.restore()}};
 ready.then(paint);
 const leave=()=>{dlg.close();dlg.replaceChildren();G.clearKeys?.()};
 dlg.oncancel=e=>{e.preventDefault();leave();back?.()};
 dlg.onclick=e=>{
   const id=e.target.closest('button')?.dataset.look27;if(!id)return;
   if(id==='form'){form=!form;const b=e.target.closest('button');
    b.textContent=form?'Xem dạng người':'Xem dạng Lân';b.setAttribute('aria-pressed',String(form));paint();return}
   leave();
   if(id==='back'){back?.();return}
   if(id==='trial'){G.Q18Practice.open(mx?'original':ids[i],()=>open(back,i),mx?0:i,mx);return}
   if(id==='wear'&&owned&&!mx){
     const sk=G.Q16Skins.current(i)===ids[i]?'original':ids[i];
     const ok=[G.Q444Skins.set,G.Q444Skins.setDung,G.Q444Skins.setLinh][i]?.(sk);
     if(ok){G.Q18Book?.dress(i);G.Q444Skins.refresh?.()}
   }
   if(mx&&owned&&(id==='look'||id==='wire')){
     pref[id]=!pref[id];try{G.Q98Save.local.setItem('q444-switchboard',JSON.stringify(pref))}catch{}
   }
   open(back,id.startsWith('pick')?Number(id.at(-1)):i)
 };
 (D.fullscreenElement||D.body).append(dlg);dlg.showModal();
 dlg.querySelector('[data-look27="pick'+i+'"]').focus({preventScroll:true});return true
}
G.Q27Skins=Object.freeze({open,ready,has,kit,draw,portrait,paintFX,duration,advance,action,guard,support,cast,aim:()=>state?.target,reset,hud,
  eyeTrial,eyeWorn:()=>eyeTrial()||pref.look,eyeFace,phone,phoneKey,ringPhone,updatePhone,drawEye});
})();
