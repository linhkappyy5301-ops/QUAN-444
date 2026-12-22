// S+ · Không Ngày Trở Về. A purely cosmetic layer on Duy's animation clock.
// Coordinates in draw() are in units of 1/100 of standing height, facing right.
(()=>{
 'use strict';
 const G=globalThis,D=document,id='khong-ngay-tro-ve';
 const {PI,sin,cos,min,max}=Math;
 const limit=f=>min(1,max(0,f)),s=f=>{const a=limit(f);return a*a*(3-2*a)};
 const coal='#100d17',blood='#a42120',red='#fb4826',acid='#87ff34',bone='#f4ffd8';
 const eye=[[.821,.230],[.878,.279],[.702,.389],[.767,.208]];
 const core=[[.735,.396],[.735,.452],[.531,.575],[.652,.362]];
 const lights=new Map();
 function glow(c,x,y,w,h,col,a){
  if(a<.01||w<=0||h<=0)return;
  let im=lights.get(col);
  if(!im){
   im=D.createElement('canvas');im.width=im.height=80;
   const g=im.getContext('2d'),r=g.createRadialGradient(40,40,0,40,40,40);
   for(const [k,v] of [[0,'ff'],[.11,'c5'],[.38,'53'],[.74,'13'],[1,'00']])r.addColorStop(k,col+v);
   g.fillStyle=r;g.fillRect(0,0,80,80);lights.set(col,im);
  }
  const alpha=c.globalAlpha;c.globalAlpha*=limit(a);c.drawImage(im,x-w,y-h,w*2,h*2);c.globalAlpha=alpha;
 }
 function facet(c,col,...pts){
  c.beginPath();c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  c.closePath();c.fillStyle=col;c.fill();
 }
 // These lights are inside the sprite transform, not painted onto the HUD.
 function lamp(c,k,w,h,anchor,t,low){
  const [x,y]=eye[k]||eye[0],[u,v]=core[k]||core[0];
  const ex=(x-anchor)*w,ey=(y-1)*h,cx=(u-anchor)*w,cy=(v-1)*h;
  const r=h*(low?.097:.095+.013*cos(t*4.2)+.006*cos(t*8.4));
  glow(c,cx,cy,r*.94,r*1.35,acid,.63);
  glow(c,cx,cy,r*.22,r*.7,bone,.84);
  glow(c,ex,ey,r*.68,r*.51,acid,.84);
  glow(c,ex,ey,r*1.55,r*.064,acid,.94);
  facet(c,bone,ex-r*.3,ey-r*.1,ex+r*.18,ey,ex+r*.32,ey-r*.04,ex,ey+r*.075);
 }
 // Obsidian spines have a dark silhouette, a rust bevel and a cut of green light.
 function spine(c,x,y,h,angle,dir){
  if(h<1)return;
  c.save();c.translate(x,y);c.rotate(angle);c.scale(dir*h/70,h/70);
  facet(c,coal,-12,0,-15,-16,-11,-27,-16,-26,-10,-40,-11,-53,2,-70,-1,-49,6,-40,8,-28,13,-31,9,-15,12,0);
  facet(c,blood,-13,-15,-8,-38,-10,-52,1,-68,-5,-45,2,-33,-4,-34,-10,-9);
  facet(c,red,-10,-50,1,-68,-7,-50,-5,-43);
  facet(c,'#412533',11,-27,6,-21,3,-32,2,-18,-3,-9,2,-13,7,-4);
  facet(c,acid,-4,-2,-3,-12,3,-21,1,-14,-1,-11);
  c.restore();
 }
 // The outer edge and the after-cut are swept along concentric arcs.
 function blade(c,x,y,r,ang,sweep,width,tint,hot){
  c.save();c.translate(x,y);c.rotate(ang);
  for(let j=0;j<3;j++){
   const widthJ=width*[1.14,.8,.22][j],bias=width*[0,.23,.72][j];
   c.beginPath();
   for(const side of [1,-1])for(let a=0;a<=22;a++){
    const k=side===1?a/22:1-a/22,theta=(k-1)*sweep;
    const f=sin(k*PI)**.73,rad=r+2.7*k+f*(bias+widthJ*side);
    c.lineTo(cos(theta)*rad,sin(theta)*rad);
   }
   c.closePath();c.fillStyle=j===2?hot:j===1?tint:coal;c.fill();
  }
  c.restore();
 }
 // No calls to the game RNG. Dust and chipped armor follow short ballistic arcs.
 function shards(c,p,n,launch){
  if(!(p>0&&p<1))return;
  c.save();c.globalAlpha*=s((1-p)*3);
  for(let j=0;j<n;j++){
   const a=(j%2?1:-1),v=24+(j*37)%61;
   const x=a*(11+p*v)+(launch?0:23),y=-2-(12+v*.72)*p*(2.3-2*p);
   const w=(1-p)*(1+j%4)*.69;
   c.save();c.translate(x,y);c.rotate(a*(j*1.38+p*6.2));
   facet(c,j%4?coal:acid,-w,0,-w*.6,-3*w,w,-.2*w,w*.3,w*2.1);
   if(j%4)facet(c,red,-w,0,-w*.6,-3*w,w,-.2*w,0,-w);
   c.restore();
  }
  c.restore();
 }
 function draw(c,part,o){
  const {action,compact,evo,still}=o;
  const t=still?.26:o.time,p=still?.43:limit(o.p),back=part==='back';
  const q=action==='evolve',u=action==='rush'||action==='sample',heavy=action==='claw',hit=action==='hit';
  const power=s(p*6)*s((1-p)*4);
  if(back){
   if(evo)glow(c,-5,-46,50,63,red,.31+.045*sin(t*3));
   if(q){
    glow(c,-4,-47,82,78,acid,.43*power);
    glow(c,0,-1,93,6,red,.95*power);
    for(const dir of [-1,1])for(let n=0;n<4;n++){
     const k=p-.032*n-.024*dir;
     const rise=s(k*5.1)*s((.94-k)*3.6);
     spine(c,dir*(15+n*9),0,rise*[105,82,69,44][n],dir*(.25+.11*n),dir);
    }
   }else if(u){
    c.save();c.globalAlpha*=power;
    for(let i=0;i<5;i++){
     const x=-16-(i*31%57)-37*p,y=-68+11*i+4*sin(i*2);
     facet(c,i%2?blood:coal,4,y-6,x-41,y+9,4,y+6);
     facet(c,i===2?acid:red,-4,y-2,x-23,y+7,-3,y+1);
    }
    c.restore();
   }else if(heavy){
    glow(c,25,-2,78,9,acid,s((p-.29)*11)*power);
    for(const dir of [-1,1])for(let i=0;i<3;i++){
     const k=p-.33-.065*i;
     spine(c,18+dir*(17+15*i),0,(31+13*i)*s(k*10)*s((.52-k)*4),dir*(.07+i*.13),dir);
    }
   }
   return;
  }
  if(hit&&!still){
   c.save();c.globalAlpha*=power;
   blade(c,0,-47,46+12*p,-.85+1.51*s(p*1.55),1.65,3.2,red,'#ffe19a');c.restore();
  }else if(q){
   if(!still)shards(c,(p-.15)*1.42,compact?9:19,true);
   glow(c,0,-42,18,91,acid,.62*(1-s(p*3.85)));
   glow(c,0,-3,63,6,acid,power*.72);
  }else if(u){
   for(let j=0;j<3;j++){
    const k=limit((p-.068*j)*1.45),a=s(k*6)*s((1-k)*3.5);
    if(a<.01)continue;
    c.save();c.globalAlpha*=a;
    blade(c,1,-38+j*6,65+10*k-j*6,-1.07+1.98*s(k*1.63),2.17,5.3-j*.9,j===1?acid:red,j===1?bone:'#ffdc9c');
    c.restore();
   }
  }else if(heavy){
   const cut=limit(p*1.59);
   c.save();c.globalAlpha*=s(cut*5)*s((1-cut)*3.5);
   blade(c,-4,-42,70,-1.68+2.26*s(cut*1.34),2.41,7.3,red,'#fff2a8');c.restore();
   const impact=limit((p-.32)*1.5);
   if(!still)shards(c,impact,compact?8:16,false);
   glow(c,28,-3,78,9,red,s(impact*12)*s(2-2.5*impact));
  }
 }
 // Brief crouch, coronation, pounce, ground strike. No combat event is emitted.
 function reel(canvas,t,still,paint){
  const c=canvas.getContext('2d'),len=7.8,u=still?2.18:t%len;
  let action='idle',move='idle',p=0,x=258,y=234,h=153;
  const evo=u>=1.55;
  if(u>=1.23&&u<3.25){
   action='evolve';p=(u-1.23)/2.02;
   if(!evo)move='attack';
  }else if(u>=3.53&&u<5.04){
   action='rush';p=(u-3.53)/1.51;
   const dash=s((p-.1)*3.6)-s((p-.55)*2.7);
   x+=60*dash-17*sin(PI*s(p*5));move=p<.13?'run':p<.7?'attack':'idle';
  }else if(u>=5.31&&u<7.04){
   action='claw';p=(u-5.31)/1.73;
   y-=29*sin(PI*s(p*2.94));
   move=p<.31?'jump':p<.72?'attack':'idle';
  }else if(!evo&&u>.87)move='attack';
  if(evo)h=179+16*s((u-1.55)*3.4);
  c.save();c.clearRect(0,0,canvas.width,canvas.height);c.scale(canvas.width/520,canvas.height/268);
  c.globalAlpha=min(1,.1+u*4,(len-u)*3.7);
  glow(c,x,233,137,13,evo?red:acid,.58);
  c.save();c.translate(x,234);c.scale(1,.12);c.beginPath();c.arc(0,0,73,0,PI*2);
  c.fillStyle='#080611d7';c.fill();c.restore();
  const pose={evo,move,time:t,cycle:t*1.88%1,action,p,still,reel:true,preview:false,compact:false};
  paint(c,0,id,pose,x,y,h,action==='claw'?2:0);
  c.restore();
 }
 // The challenge ledger belongs to progress82. Viewing a card never writes it.
 let sheet;
 function trial(){
  const item=G.Q82.outfit(id);
  if(!item||sheet?.open)return;
  if(!sheet){
   sheet=D.createElement('dialog');sheet.id='lamps994';
   sheet.setAttribute('aria-labelledby','title994');
   sheet.innerHTML='<figure><img alt="QUÁI! lêDUY trong giáp gai đỏ đen bên bờ sông Dầu Đen" src="assets/skins/khong-ngay-tro-ve-card.webp">'+
    '<figcaption>“Tui nghe họ kêu cứu bên kia cầu. Tui vẫn châm lửa.”</figcaption></figure>'+
    '<section><small>S+ &nbsp; / &nbsp; QUÁI! lêDUY</small><h2 id="title994">Không Ngày Trở Về</h2>'+
    '<p>Cho QUÁI! lêDUY dẫn đội thắng bốn kèo S · Thử thách Huyền Thoại. Mỗi kèo làm một mục theo thứ tự. Chỉ tính đòn và chiêu khi QUÁI! lêDUY ở dạng quái.</p>'+
    '<h3>Bốn lời nguyền <span></span></h3><ol></ol>'+
    '<p class="note993">Cộng dồn qua các lần hóa quái trong một kèo. Né chuẩn rồi đánh trúng trong 2 giây để phản đòn. Tính máu lúc ra cổng. Thua vẫn giữ mốc.</p>'+
    '<button type="button" id="closeLamps994">Về tủ đồ</button></section>';
   D.body.append(sheet);sheet.querySelector('button').onclick=()=>sheet.close();
   sheet.addEventListener('keydown',e=>e.stopPropagation());
  }
  sheet.querySelector('h3 span').textContent=item.have+' / '+item.need;
  sheet.querySelector('ol').innerHTML=G.Q82.curses994.map((goal,k)=>
   '<li class="'+(k<item.have?'lit':k===item.have?'now':'')+'" style="--hue:'+(k<item.have?acid:'#ff714e')+'">'+
   '<b>'+(k<item.have?'✓':k+1)+'</b><span>'+goal+'</span></li>').join('');
  sheet.showModal();sheet.querySelector('button').focus({preventScroll:true});
 }
 function status(){
  const a=G.Q82?.curseRun994;
  if(!a)return '';
  const {index,hits,casts,counters,hpPct,inForm,met}=a;
  // 9.9.9d: khớp đúng mốc trong progress82 (10 đòn · 2 chiêu · 12 đòn + 1 phản · 20 đòn + 3 chiêu + 1 phản).
  const n=[10,0,12,20][index],hit=min(n,hits)+'/'+n,need=[0,2,0,3][index],skills=min(casts,need)+'/'+need;
  const task=['Trúng '+hit,'Chiêu U/I '+skills,hit+' · Phản '+min(1,counters)+'/1',hit+' · U/I '+skills+' · Phản '+min(1,counters)+'/1'][index];
  const hp=false;
  return 'Nguyền '+(index+1)+'/4 · '+(met?'Thắng để nhận mốc':hp?'Còn '+hpPct+'% · Cần ≤50%':!inForm?'Cần hóa quái (Q)':task);
 }
 function result(old){
  const item=G.Q82.outfit(id);
  if(!item||item.storyAward||!(item.have>old))return;
  const report=D.querySelector('#dialog .report80');
  if(!report||report.querySelector('#lit994'))return;
  const note=D.createElement(item.owned?'button':'div');note.id='lit994';
  if(item.owned){
   note.type='button';note.textContent='S+ · Đã mở Không Ngày Trở Về ›';
   note.onclick=()=>G.Q444Skins.open(id);
  }else note.textContent='S+ · Hoàn thành '+item.have+'/4 lời nguyền · '+G.Q82.curses994[old];
  report.append(note);
 }
 G.Q994Abyss=Object.freeze({id,draw,lamp,reel,trial,status,result});
})();
