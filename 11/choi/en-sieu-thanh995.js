// Thiện Tori · Én Siêu Thanh. 24 Hz animation only. Damage, targeting, flight
// time and collision stay with duo72. No particles use the simulation RNG.
(()=>{
 'use strict';
 const G=globalThis,D=document,id='en-sieu-thanh',blue='#197aff',cyan='#18ecff',white='#f2ffff';
 const {sin,cos,max,min,PI}=Math,tau=2*PI;
 const sat=v=>min(1,max(0,v)),ease=v=>{v=sat(v);return v*v*(3-2*v)};
 const pulse=(p,a,b,d)=>ease((p-a)/(b-a))*ease((d-p)/(d-b));
 const worn=()=>G.Q444Skins?.currentGuest?.(3)===id;
 const low=()=>G.Q83?.low?.()||!!G.Q4J?.state?.reduce;
 // v996. Atlas coordinates stay local to the pose, including the visor and
 // the two stacked nozzles. The fuselage centre stays put when the wings fold.
 const frames=[
  [[106,4,205,413],[477,3,236,347],[881,12,266,401],[38,429,296,389],[452,428,315,361],
   [891,431,234,390],[29,845,286,390],[391,850,391,389],[817,865,375,372]],
  [[0,0,585,590],[585,278,669,312],[32,839,570,235],[684,720,525,530]]
 ];
 const hip=[117,124,144,156,155,117,157,171,180];
 const visor=[[136,88],[186,89],[186,96],[224,91],[224,92],[191,94],[225,94],[220,94],[338,94]];
 const fuselage=[[350,459],[392,181],[325,112],[280,198]];
 const eye=[[495,421],[537,143],[486,97],[441,160]];
 const exhaust=[[173,433,501],[216,155,223],[98,88,155],[100,166,233]];
 const sheets=[],portraits=[],spots=new Map();
 let pending;
 function load(){
  if(!pending)pending=Promise.all(['human','bird'].map((form,i)=>new Promise(resolve=>{
   const im=sheets[i]=new Image();im.decoding='async';
   im.onload=()=>resolve(im.naturalWidth===1254&&im.naturalHeight===1254);
   im.onerror=()=>resolve(false);im.src='assets/skins/'+id+'-'+form+'.webp?v=996';
  }))).then(flags=>flags.every(Boolean));
  return pending;
 }
 function ready(){
  if(!pending)load();
  return sheets.length===2&&sheets.every(im=>im.complete&&im.naturalWidth===1254&&im.naturalHeight===1254);
 }
 function portrait(evo=false,canvas=false){
  if(!ready())return null;
  const i=+!!evo;
  if(!portraits[i]){
   const cv=D.createElement('canvas');cv.width=cv.height=128;
   const c=cv.getContext('2d'),box=i?[324,283,259,259]:[121,0,178,178];
   c.drawImage(sheets[i],...box,0,0,128,128);
   portraits[i]=[cv.toDataURL('image/png'),cv];
  }
  return portraits[i][+!!canvas];
 }
 let standing;
 function standee(){
  if(!worn()||!ready())return null;
  if(!standing){
   const r=frames[0][0],cv=D.createElement('canvas');
   cv.width=r[2];cv.height=r[3];
   cv.getContext('2d').drawImage(sheets[0],...r,0,0,r[2],r[3]);
   standing=cv.toDataURL('image/png');
  }
  return standing;
 }
 function glow(c,x,y,w,h,color,strength){
  if(w<=0||h<=0||!(strength>.01))return;
  let cv=spots.get(color);
  if(!cv){
   cv=D.createElement('canvas');cv.width=cv.height=72;
   const g=cv.getContext('2d'),r=g.createRadialGradient(36,36,0,36,36,36);
   for(const [p,alpha] of [[0,'ff'],[.16,'bf'],[.38,'60'],[.66,'1a'],[1,'00']])r.addColorStop(p,color+alpha);
   g.fillStyle=r;g.fillRect(0,0,72,72);spots.set(color,cv);
  }
  const a=c.globalAlpha;c.globalAlpha*=sat(strength);c.drawImage(cv,x-w,y-h,w*2,h*2);c.globalAlpha=a;
 }
 function polygon(c,col,...v){
  c.beginPath();c.moveTo(v[0],v[1]);for(let z=2;z<v.length;z+=2)c.lineTo(v[z],v[z+1]);
  c.closePath();c.fillStyle=col;c.fill();
 }
 function line(c,color,width,x,y,u,v){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
 }
 function ray(c,x,y,u,v){
  line(c,'#1654f165',9,x,y,u,v);line(c,'#27e8ff98',4,x,y,u,v);line(c,white,1.25,x,y,u,v);
  glow(c,u,v,22,3,cyan,.95);
 }
 function dart(c,x,y,s=1){
  c.save();c.translate(x,y);c.scale(s,s);
  glow(c,-8,0,26,5,cyan,.89);
  polygon(c,'#1348db',-41,0,-6,-2.7,13,0,-6,2.7);
  polygon(c,cyan,-19,0,-9,-4,14,0,-9,4);
  polygon(c,white,-27,0,0,-1.5,14,0,-8,1);
  c.restore();
 }
 // Twin vector nozzles. A tapered flame, shock diamonds and two luminous cores.
 function engine(c,x,y,side,t,boost,still,tilt){
  c.save();c.translate(x,y);c.rotate(side*.044-tilt);
  const l=still?15:22+4*sin(t*29+side)+33*boost,w=3+boost;
  glow(c,-l*.42,0,l*.92,w*3.8,blue,.67);
  polygon(c,'#0a53f4b5',1,-w*1.6,-l*.73,-w,-l*1.38,0,-l*.57,w,1,w*1.6);
  polygon(c,cyan,1,-w,-l*.49,-w*.45,-l,0,-l*.43,w*.48,1,w);
  for(let n=0;n<3;n++){
   const u=-l*(.14+n*.19),v=w*(.71-.16*n);
   polygon(c,white,u-l*.13,0,u,-v,u+l*.12,0,u,v);
  }
  glow(c,0,0,8,8,cyan,.92);
  glow(c,1,0,3,4,white,1);c.restore();
 }
 // Condensation ring travels backward relative to Thiện, and the cone opens
 // as he crosses it. Lines outside the body never perform their own hit test.
 function cone(c,x,y,r,k){
  if(k<=0||k>=1)return;
  c.save();c.globalAlpha*=sin(PI*k)*.83;c.translate(x-39*k,y);
  const d=r*(.25+.85*ease(k*1.46));
  polygon(c,'#99f7ff2b',51,0,0,d,-5,d*.83,-6,-d*.88,0,-d);
  for(let j=0;j<3;j++){
   c.strokeStyle=[blue,cyan,white][j];c.lineWidth=[4.1,2,1][j];
   c.beginPath();c.ellipse(-j*3,0,d*.24,d*(1-.08*j),-.09,0,tau);c.stroke();
  }
  c.restore();
 }
 function wake(c,t,scale){
  c.save();c.globalAlpha*=scale;
  for(let j=0;j<10;j++){
   const k=(t*2+j*.618)%1,y=-79+j*8.3,tip=-84*k;
   line(c,j%2?'#a2fcffb5':'#238bffbd',j%3===0?1.45:.62,tip,y,tip-15-(j%3)*12,y+2);
  }
  c.restore();
 }
 // Plasma column spirals up from the impact, then unwinds into shards.
 function vortex(c,k){
  if(k<=0||k>=1)return;
  const a=pulse(k,0,.27,1);
  c.save();c.globalAlpha*=a;glow(c,0,-60,37,98,blue,.95);
  glow(c,0,0,79,10,cyan,.95);
  for(let j=0;j<3;j++){
   const w=[7,4,1.7][j];
   c.beginPath();
   for(let n=0;n<=26;n++){
    const v=n/26,x=sin(v*9-k*12+j*2.095)*(6+24*v),y=-v*(37+102*ease(k*2.3));
    c.lineTo(x,y);
   }
   c.lineWidth=w;c.strokeStyle=[blue,cyan,white][j];c.stroke();
  }
  for(let j=0;j<17;j++){
   const sign=j%2?1:-1,v=(k+j*.117)%1;
   c.save();c.translate(sign*(13+v*(21+j%5*8)),-v*(33+17*(j%6))*(1.48-v));c.rotate(v*7+j*1.5);
   polygon(c,j%3===1?cyan:'#102243',-2,-4,3,-1,1,5,-4,2);
   line(c,'#88eaff',.9,-2,-4,3,-1);c.restore();
  }
  c.restore();
 }
 function effects(c,o,event){
  if(o.still||low())return;
  const p=sat(o.progress||0),m=o.move,flying=o.evo;
  const q=event?event.age/event.duration:m==='evolve'?p:1;
  c.save();c.scale((o.face||1)<0?-1:1,1);
  if(q<1)vortex(c,q);
  if(m==='skill'){
   const a=sin(PI*p);
   glow(c,0,-40,55,58,blue,.56*a);
   for(let n=0;n<5;n++){
    const x=cos(n*3+p*4)*40,y=-p*85+n*3;
    line(c,cyan,.9,x-17*a,y,x+18*a,y);
    glow(c,x,y,18,3,cyan,a);
   }
  }
  if(m==='ult'||m==='dash'||m==='support')cone(c,-18,flying?-45:-35,53,p);
  c.restore();
 }
 function aircraft(c,o,h,t,still,p){
  const m=o.move,burst=m==='dash'||m==='ult'||m==='support'||m==='attack';
  const moving=m==='run'||m==='walk'||o.moving;
  const v=burst?(still?.8:pulse(p,-.07,.3,1)):moving?.38:0;
  // Vector thrust for hover, extended delta for cruise, bank to turn,
  // sweep back for a dive. The jet never beats its wings in place.
  let k=0;
  if(burst)k=v>.57?2:p<.3?1:3;
  else if(m==='jump'||m==='cloak'||m==='skill'||m==='hit')k=3;
  else if(moving||m==='evolve'&&p<.75)k=1;
  k=o.frame??k;
  const r=frames[1][k],s=h/442,x=-fuselage[k][0]*s,y=-fuselage[k][1]*s;
  const bob=still?0:.035*sin(t*4.8)*(1-v);
  c.translate(0,h*(bob-(k===3?.78:.65)));
  c.rotate((still?0:.034*sin(t*3.2))-.08*v+(m==='jump'?.15*(2*p-1):0));
  if(!still&&v>.02)wake(c,t,v);
  c.drawImage(sheets[1],...r,x,y,r[2]*s,r[3]*s);
  const ex=x+s*eye[k][0],ey=y+s*eye[k][1];
  const [nx,top,bottom]=exhaust[k],tilt=k===0?.48+(still?0:.055*cos(t*4.8)):k===3?.22:.035;
  c.save();c.scale(h/60,h/60);
  for(let i=0;i<2;i++)engine(c,(x+s*nx)*60/h,(y+s*(i?bottom:top))*60/h,i?1:-1,t,v,still,tilt);
  c.restore();
  glow(c,ex,ey,h*(.25+.23*v),h*.03,cyan,.82);
  glow(c,ex,ey,h*.061,h*.046,white,.69);
 }
 function pilot(c,o,h,t,still,p){
  const m=o.move,go=m==='walk'||m==='run'||o.moving,casting=m==='attack'||m==='support';
  const blur=m==='dash'||m==='ult'||m==='cloak'||(m==='skill'&&p>.19);
  const cycle=still?0:((o.cycle??t*1.67)%1+1)%1;
  const k=o.frame??(blur?8:casting?p<.24||p>.82?2:7:m==='jump'?1:go?3+Math.floor(cycle*4):m==='skill'||m==='evolve'||m==='hit'?2:0);
  const r=frames[0][k],s=h/413,x=-hip[k]*s,y=-r[3]*s;
  c.translate(0,still?0:go?-h*.045*Math.abs(sin(cycle*tau)):m==='jump'?0:-h*.008*(1+sin(t*3)));
  c.rotate((o.lean||0)*.33+(casting?.055*pulse(p,.16,.4,.8):0));
  if(blur&&!still){
   for(let n=2;n>0;n--){
    c.save();c.globalAlpha*=.22/n;c.drawImage(sheets[0],...r,x-n*h*.17,y+n*h*.016,r[2]*s,r[3]*s);c.restore();
   }
   c.save();c.scale(h/100,h/100);wake(c,t,.78);c.restore();
  }
  c.drawImage(sheets[0],...r,x,y,r[2]*s,r[3]*s);
  if(!k)glow(c,x+27*s,y+339*s,h*.099,h*.119,cyan,.79);
  const [vx,vy]=visor[k],scan=still?.5:(t*.87)%1;
  const dx=(scan-.5)*49*s,glint=still?.32:pulse(scan,0,.43,1);
  c.save();c.translate(x+vx*s,y+vy*s);c.rotate(-.088);
  glow(c,0,0,h*.14,h*.018,cyan,.45);
  glow(c,dx,0,h*.034,h*.026,white,glint*.97);
  if(blur||casting)glow(c,0,0,h*.29,h*.012,cyan,.63);
  c.restore();
 }
 function rig(c,o={}){
  if(!ready())return false;
  const still=o.still??low(),t=still?0:Math.floor((o.time||0)*24)/24;
  const h=o.height||(o.evo?61:75),p=still?.39:sat(o.progress||0);
  c.save();
  try{
   c.scale((o.face||o.dx||1)<0?-1:1,1);c.globalAlpha*=o.alpha??1;
   c.imageSmoothingEnabled=true;
   if(o.evo)aircraft(c,o,h,t,still,p);else pilot(c,o,h,t,still,p);
  }finally{c.restore()}
  return true;
 }
 function prop(c,name,x,y,h,face,alpha,angle){
  if(!ready())return false;
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha*=alpha;
  if(name==='knife')dart(c,0,0,face*h/10);
  else if(name==='thien.face'||name==='thien.evo'){
   const im=portrait(name==='thien.evo',true);
   c.drawImage(im,-h/2,-h,h,h);
  }else{
   const evo=name==='thien.swallow';
   if(evo)c.translate(0,.78*h);
   rig(c,{move:name==='thien.throw'?'attack':name==='thien.vanish'?'dash':'idle',height:h,evo,face,still:true});
  }
  c.restore();return true;
 }
 function preview(cv,evo){
  const c=cv.getContext('2d'),w=cv.width,h=cv.height;
  c.clearRect(0,0,w,h);c.save();
  c.translate(w*(evo?.55:.5),h*(evo?.94:.975));
  rig(c,{evo,height:evo?min(w*.57,h*.54):min(w*1.55,h*.92),still:true});
  c.restore();
 }
 function scene(cv,evo,move,t,still){
  const c=cv.getContext('2d'),phase=t%1,k=still?.42:sat(phase/.64);
  const m=move==='attack'&&k>=1?'idle':move;
  c.clearRect(0,0,cv.width,cv.height);c.save();c.scale(cv.width/260,cv.height/250);
  c.translate(evo?144:m==='attack'?107:135,222-(m==='jump'&&!still?21*sin(PI*phase):0));
  const o={move:m,evo,time:t,cycle:t*1.74%1,progress:m==='jump'?phase:k,still,height:evo?113:175};
  rig(c,o);
  if(m==='attack'&&k>.34&&k<.78)dart(c,(evo?86:103)+(k-.4)*104,evo?-86:-110,1.16);
  c.restore();
 }
 // A closed 8-second loop. It follows the same transformation and pose code
 // as the game, with the attack path drawn locally instead of firing a shot.
 function reel(cv,t,still){
  const c=cv.getContext('2d'),u=still?4.48:t%8,evo=u>=3.68;
  let m='idle',p=0,x=232,y=233;
  if(u>=.98&&u<1.7){m='attack';p=(u-.98)/.72}
  if(u>=1.85&&u<2.99){m='skill';p=(u-1.85)/1.14;x-=38*ease(p*2)}
  if(u>=2.99&&u<3.31){x=194;m='cloak'}
  if(u>=3.31&&u<4.54){m='evolve';p=(u-3.31)/1.23;x=194+46*ease(p*1.72)}
  else if(evo)x=240;
  if(u>=4.94&&u<6.35){
   m='ult';p=(u-4.94)/1.41;
   x+=126*ease((p-.13)*2.53)-75*ease((p-.64)*2.8)-34*pulse(p,0,.14,.38);
   y-=18*sin(p*PI);
  }
  if(u>=6.35){x=291-51*ease((u-6.35)*.9);m=u<7.04?'attack':'idle';p=sat((u-6.35)/.69)}
  c.clearRect(0,0,cv.width,cv.height);c.save();c.scale(cv.width/520,cv.height/268);
  c.globalAlpha=min(1,.12+u*5,(8-u)*3);
  glow(c,x,232,140,10,cyan,.5);glow(c,x,135,146,132,blue,evo?.43:.22);
  c.save();c.translate(x,232);c.scale(1,.11);c.beginPath();c.arc(0,0,evo?82:68,0,tau);c.fillStyle='#051527c4';c.fill();c.restore();
  const o={i:3,skin:id,evo,move:m,height:evo?124:174,time:t,progress:p,still};
  c.save();c.translate(x,y);
  c.save();c.scale(1.82,1.82);effects(c,o);c.restore();
  rig(c,o);c.restore();
  if(m==='attack'&&p>.32&&p<.93){
   const k=(p-.32)/.61,q=x+80+229*k,z=evo?141:111;
   dart(c,q,z,1.55);
   if(evo){dart(c,q-34,z-23*k,1);dart(c,q-34,z+23*k,1)}
  }
  if(m==='ult'&&p>.12&&p<.72){
   c.save();c.globalAlpha*=sin(PI*(p-.12)/.6);
   ray(c,x+52,y-85,484,119);
   c.restore();
  }
  c.restore();
 }
 let card;
 function trial(){
  const item=G.Q82.outfit(id);
  if(!item||card?.open)return;
  if(!card){
   card=D.createElement('dialog');card.id='lamps995';card.setAttribute('aria-labelledby','title995');
   card.innerHTML='<figure><img alt="Thiện tóc xanh neon, kính liền và chim máy cánh tam giác trên sông Dầu Đen" src="assets/skins/en-sieu-thanh-card.webp?v=996">'+
    '<figcaption>“Nghe tiếng thầy rồi hả? Vậy là né trễ rồi.”</figcaption></figure>'+
    '<section><small>HUYỀN THOẠI &nbsp; / &nbsp; THIỆN TORI</small><h2 id="title995">Én Siêu Thanh</h2>'+
    '<p>Cho Thiện dẫn đội thắng bốn kèo S · Thử thách Huyền Thoại. Mỗi kèo hoàn thành một phi vụ theo thứ tự. Thua vẫn giữ mốc đã đạt.</p>'+
    '<h3>Phá tường âm <span></span></h3><ol></ol>'+
    '<p class="note993">Dùng Ẩn mình (U) rồi đánh thường để phi dao. Né chuẩn rồi đánh trúng trong 2 giây để phản đòn. Bấm Q để hóa chim.</p>'+
    '<button id="closeLamps995" type="button">Về tủ đồ</button></section>';
   D.body.append(card);card.querySelector('button').onclick=()=>card.close();
   card.addEventListener('keydown',e=>e.stopPropagation());
  }
  card.querySelector('h3 span').textContent=item.have+' / '+item.need;
  card.querySelector('ol').innerHTML=G.Q82.sorties995.map((s,i)=>
   '<li class="'+(i<item.have?'lit':i===item.have?'now':'')+'" style="--hue:#57eaff"><b>'+(i<item.have?'✓':i+1)+'</b><span>'+s+'</span></li>').join('');
  card.showModal();card.querySelector('button').focus({preventScroll:true});
 }
 function result(before){
  const item=G.Q82.outfit(id);
  if(!item||!(item.have>before))return;
  const report=D.querySelector('#dialog .report80');
  if(!report||report.querySelector('#lit995'))return;
  const note=D.createElement(item.owned?'button':'div');note.id='lit995';
  note.textContent=item.owned?'Đã mở Én Siêu Thanh ›':'Phá tường âm · '+item.have+'/'+item.need+' phi vụ';
  if(item.owned){
   note.type='button';note.onclick=()=>G.Q444Skins.open(id);
  }
  report.append(note);
 }
 G.Q995Jet=Object.freeze({id,worn,ready,get loaded(){return load()},portrait,standee,prop,preview,rig,scene,reel,effects,ray,trial,result});
 // With a saved loadout the portrait may be requested in the first frame.
 // Delay loading for other players until the outfit is actually previewed.
 if(D.defaultView)D.addEventListener('DOMContentLoaded',()=>{
  if(worn())load().then(ok=>{
   if(!ok||!worn())return;
   D.querySelectorAll('#pick3 img,#tap59hero3 img').forEach(img=>{img.src=G.Q16Skins?portraitURL72(3):portrait()});
   const room=D.querySelector('#talk57-3 img');
   if(room&&!G.Q16Skins)room.src=standee();
  });
 },{once:true});
})();
