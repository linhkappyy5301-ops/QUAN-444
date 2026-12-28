// 5.9 • Xuân Về. Event-time envelopes and world-space combat choreography.
// All effects use game seconds, no recursive render loop, timers, RNG or persistent data.
(() => {
 'use strict';
 const G=globalThis, Q=G.Q444Next?.state, J=G.Q4J?.state;
 if(!Q||!J)return;
 const tau=Math.PI*2, cap=n=>clamp(n,0,1), ease=n=>1-(1-cap(n))**3;
 const cold=['#b9f3ff','#cb8aff','#54e5ff'], heat=['#ff6337','#811f3d','#fff1c2'];
 const amber=['#ffc45d','#cd572a','#fff2a4'], ice=['#80dfff','#3661cd','#eeffff'];
 // Reuse the same three inks at the feet, along a projectile and at contact.
 // Trăng Non keeps a distinct colour for each of Linh's three crystals.
 const abyss=['#eb4126','#83ff28','#e2ffaf'];
 const dawn=['#ffcc55','#07f5a8','#fffbee'];
 const furnace=['#ff3d21','#00cfdb','#fff2ce'];
 const blossom=['#ff669f','#982969','#fff4da'];
 const tide=['#48caff','#155be0','#edffff'], moon=['#bdbaff','#735ddd','#fff0ac'];
 const facets=[moon,['#ffda88','#9d6fe3','#fffae4'],['#86f8d6','#527cca','#effffb']];
 const plasma=['#26eaff','#215bff','#eaffff'];
 function cosmetic(i,crystal){
  // A registered palette also suppresses the stock swallow's gold wing overlay.
  if(i===3&&G.Q995Jet?.worn())return plasma;
  if(i===0&&G.Q444Skins?.current==='khong-ngay-tro-ve')return abyss;
  if(i===0&&G.Q444Skins?.current==='thien-menh-anh-hung')return dawn;
  if(i===0&&G.Q444Skins?.current==='bao-luc-va-nghe-thuat')return furnace;
  if(i===0&&G.Q444Skins?.current==='xuan-ve')return blossom;
  if(i===0&&G.Q444Skins?.current==='ben-cang')return tide;
  if(i===2&&G.Q444Skins?.currentLinh==='trang-non')return facets[crystal]||moon;
  return null;
 }
 const poses=[null,null,null], fx=[], links=[], trails=[];
 let id=0, tick=0, owner=null, casting=null, lastTrail=null;
 function palette(i){
  if(G.Q16FX)return G.Q16FX.palette(i);
  const worn=cosmetic(i);if(worn)return worn;
  if(i===0){
   const name=G.Q444Skins?.current;
   if(name==='hac-hoa')return ['#ff4262','#65113f','#fff0dd'];
   if(name==='hip-hop')return ['#ffac3a','#f12779','#fff3a3'];
   if(name==='qua-tai')return ['#ff4525','#bf1109','#fffda0'];
   if(name==='anh-hung'||over>0)return ['#afff58','#1f935f','#f3ffd4'];
   return heat;
  }
  if(i===1)return amber;
  if(i===3)return ['#ffe06e','#3786c2','#f6ffff'];
  if(i===5)return ['#8ce9d5','#1d3846','#e6fff7'];
  if(i===4)return ['#d398ff','#682e90','#ffdf8b'];
  const n=G.Q444Skins?.currentLinh;
  if(n==='linh-hoa')return ['#ff7539','#cb292a','#fff0bb'];
  if(n==='linh-hoang')return ['#ffc03d','#a55816','#ffffdb'];
  if(n==='linh-loi')return ['#62ebff','#665bf3','#efffff'];
  return ice;
 }
 const at=o=>({x:o.x,y:o.y,z:o.z||0}), pos=(o,h=0)=>pr(o.x,o.y,(o.z||0)+h);
 function reset(){fx.length=links.length=trails.length=0;poses.fill(null);tick=0;owner=player;lastTrail=null;G.Q83?.reset?.(player);G.Q16FX?.reset();G.Q21Street?.reset()}
 function ensure(){if(player!==owner)reset()}
 Q4.onEnter.push(reset);
 function emit(kind,i,o,duration,opts={}){
  const e={kind,i,...at(o),duration,age:0,dir:o.face||player.face||1,seq:++id,pal:palette(i),...opts};
  e.print16=G.Q16FX?.cast(e);
  if(fx.length>=32){const k=fx.findIndex(a=>a.kind==='hit'||a.kind==='attack');fx.splice(Math.max(0,k),1)}
  fx.push(e);return e;
 }
 function run(kind,i,fn){
  const old=casting;casting={kind,i};
  try{return fn()}finally{casting=old}
 }
 function action(kind,i,duration,opts={}){
  const e=emit(kind,i,player,duration,opts);
  if(kind==='dash')G.Q21Street?.dash(e);
  if(i===active&&cosmetic(i)){
   if(kind==='evolve')G.Q83?.trigger?.(player,i,'evolve');
   else if(kind==='attack'&&(!poses[i]||poses[i].kind==='attack'))G.Q83?.trigger?.(player,i,'hit');
  }
  // q4Use records real skill casts, including samples and secondary slots.
  if(kind==='evolve')G.Q75?.action(kind,i);
  if(!poses[i]||poses[i].kind==='attack'||kind!=='attack')poses[i]={kind,i,age:0,duration:Math.min(duration,.49),dir:e.dir};
  const sounded=G.Q59Sound?.play(kind,i,{...at(player),strong:e.strong||over>0,crystal:e.index||0,step:e.step||0});
  if(kind==='evolve'){
   if(sounded)G.Q444StreetAudio?.evolve(i);
   if(i===0&&!J.reduce){
    const game=$('game');
    game.classList.remove('quai-color65');void game.offsetWidth;game.classList.add('quai-color65');
   }
  }
  return e;
 }
 function face(t){return t?(IX*(t.x-player.x)+IY*(t.y-player.y)<0?-1:1):player.face||1}
 function specimen(spec,at){
  emit('specimen',active,at,.58,{spec});
 }
 function skill(index,perform,spec){
  if(mode!=='play'||!player)return perform();
  ensure();
  const i=active, alt=index===1&&!spec?.cycle, hp=party[i]?.hp;
  const ok=run(alt?'ult':'skill',i,perform);
  if(!ok)return ok;
  G.Q4J?.progressStyle?.('skill',index);
  G.Q444LivingWorld?.cancelAttack();
  // The same committed cast path serves touch, keyboard and practice. Fire
  // before the early returns for specimen skills and changing crystals.
  if(cosmetic(i))G.Q83?.trigger?.(player,i,spec?.sample?'sample':i===2?'crystal':alt?'claw':'rush');
  if(spec?.sample){
   poses[i]={kind:'skill',i,age:0,duration:.4,dir:player.face||1};
   G.Q59Sound?.play('skill',i,{...at(player),strong:true});
   return ok;
  }
  if(!(alt&&i!==0&&i<3))player.attack=.32;
  if(alt&&i!==0&&i<3&&!spec?.style18){
   emit('select',i,player,.46,{index:Q.crystal});
   poses[i]={kind:'ult',i,age:0,duration:.38,dir:player.face||1};
   G.Q59Sound?.play('ult',i,{...at(player),crystal:Q.crystal});return ok;
  }
  const aim=spec?.style18?(i===0?G.Q18Duy?.aim(spec.style18):G.Q18Crew?.aim?.()):i===0?(Q.rush?.target||targets(player,132)[0]):null;
  const e=action(alt?'ult':'skill',i,i===0?(alt?.51:.42):.88,{index:Q.crystal,dir:face(aim),strong:alt||over>0});
  if(i===1&&Q.ally){e.from=at(player);Object.assign(e,at(Q.ally))}
  if(i===2&&Q.crystal===2&&party[i].hp>hp)G.Q4J.num(player.x,player.y,82,'+'+Math.round(party[i].hp-hp)+' HP',cosmetic(i,2)?.[0]||cold[2]);
  return ok;
 }
 const attack0=attack,dash0=dash,evo0=overload,support0=support;
 attack=function(){
  if(mode!=='play'||!player||atkCD>0||!(party[active]?.energy>=5))return attack0();
  ensure();const i=active, result=run('attack',i,attack0);
  if(atkCD>0)action('attack',i,(i===0&&player.q4step===2?.42:.31)/BASIC_RATE95,{step:player.q4step||0,strong:i===0&&player.q4step===2});
  return result;
 };
 dash=function(){
  if(mode!=='play'||!player||dashCD>0)return dash0();
  ensure();const result=run('dash',active,dash0);
  if(dashCD>0){G.Q444LivingWorld?.cancelAttack();action('dash',active,.27)}
  return result;
 };
 overload=function(){
  if(mode!=='play'||!player||over>0)return evo0();
  ensure();const result=run('evolve',active,evo0);
  if(over>0){G.Q444LivingWorld?.cancelAttack();action('evolve',active,1.03,{strong:true})}
  return result;
 };
 for(const k of ['tult','transform'])if($(k)?.onclick===evo0)$(k).onclick=overload;
 support=function(i){
  if(!Number.isInteger(i)||!assists75[i]||G.Q75&&!supports().includes(i))return;
  if(mode!=='play'||!player||i===active||supportCD[i]>0)return support0(i);
  ensure();const list=targets(player,assists75[i].r), count=summons.length;
  const result=run('support',i,()=>support0(i));
  if(summons.length>count){
   const s=summons[summons.length-1];
   action('support',i,.66,{from:at(s),dir:face(list[0])});
   const marked=list.filter(v=>!v.dead);
   if(marked.length)links.push({i,marked,end:tick+2});
   if(links.length>2)links.shift();
  }
  return result;
 };
 function impact(t,hp,own){
  if(!t||!(hp>0&&t.hp<hp)||!player||mode!=='play')return;
  ensure();
  const i=casting?.i??(own?active:globalThis.Q72Duo?.allyAttacking?4:1),strong=t.dead||J.fin||casting?.kind==='ult'||!!Q.rush;
  const h=G.Q59Size?.height(t)||46,fly=t.type==='fly';
  const lift=t===boss?57:(fly?32:0)+Math.min(55,h*.52);
  const hit=emit('hit',i,t,strong?.34:.22,{strong,dir:face(t),lift,crit98:!!t.crit98});
  // A reflected stroke belongs to this confirmed contact, including its
  // pause, expiry and room reset. Flying targets have no contact with the road.
  if(own&&!J.reduce&&hit.z<=12&&(!fly||t.c80?.wing)&&
    (strong||casting?.kind==='skill'||hp-t.hp>=Math.max(40,(party[i]?.atk||26)*1.5))){
   const dx=t.x-player.x,dy=t.y-player.y;
   hit.floorAngle=dx||dy?Math.atan2(-IY*dx+IX*dy,IX*dx+IY*dy):hit.dir<0?Math.PI:0;
   if(i===2&&casting?.kind==='skill')hit.crystal=Q.crystal;
  }
  if(!J.reduce&&t!==boss&&!t.qAI&&t.dem==null){
   // Sample mass once. Only the painted silhouette receives this impulse.
   hit.lightness=cap((115-h)/80);
   if(!t.dead){if(!(t.frozen>0))hit.target=t}
   else{
    const art=G.Q67Art?.art(t)||assets.crawler;
    if(art&&(art.naturalWidth||art.width)&&(art.naturalHeight||art.height)){
     hit.fall={art,h,face:t.dir||1,fly,live:G.Q14Beasts?.last?.(t)};
    }
   }
  }
  G.Q59Sound?.play('hit',i,{...at(t),strong,finish:!!(own&&t.dead),form:own?G.Q1393Origin:undefined});
  if(!own||casting?.kind==='support')return;
  G.Q13Feel?.contact(hit,t,casting?.kind);
  G.Q21Street?.contact(hit);
  const k=links.findIndex(b=>b.end>tick&&b.marked.includes(t));
  if(k<0)return;
  const link=links.splice(k,1)[0],c=party[active],before=c.energy;
  c.energy=Math.min(100,before+10);
  const gain=Math.round(c.energy-before);
  G.Q4J.num(t.x,t.y,t===boss?133:96,'ĐỒNG NHỊP'+(gain>0?'  +'+gain+' EN':''),'#8dffdb',true);
  emit('link',i,t,.45,{from:at(player),other:palette(link.i)});
 }
 const hit0=hitEnemy,boss0=hitBoss;
 hitEnemy=function(e,n,own=true){const hp=e?.hp;const result=hit0.apply(this,arguments);impact(e,hp,own);return result};
 hitBoss=function(n,own=true){const t=boss,hp=t?.hp;const result=boss0.apply(this,arguments);impact(t,hp,own);return result};
 function rushHit(t){
  emit('claw',0,t,.45,{dir:face(t),strong:true,print13:G.Q13Feel?.rushPrint});
  poses[0]={kind:'ult',i:0,age:0,duration:.33,dir:face(t)};
 }
 function allyHit(a,t){emit('trace',1,t,.24,{from:at(a)})}
 const origUpdate=update;
 update=function(dt){
  if(mode!=='play'||!player)return origUpdate(dt);
  ensure();
  // Preserve hit-stop on all actors and pause the trails with the actual game clock.
  const delta=J.simDelta76?J.simDelta76(dt):dt;
  tick+=delta;
  G.Q16FX?.advance(delta);
  for(let j=fx.length-1;j>=0;j--)if((fx[j].age+=delta)>=fx[j].duration)fx.splice(j,1);
  for(let j=0;j<poses.length;j++)if(poses[j]&&(poses[j].age+=delta)>=poses[j].duration)poses[j]=null;
  for(let j=links.length-1;j>=0;j--)if(links[j].end<=tick)links.splice(j,1);
  while(trails.length&&tick-trails[0].time>.23)trails.shift();
  const moving=Q.rush||player.dash>0,before=player,was=moving?at(player):null;
  const result=origUpdate(dt);
  if(before===player&&mode==='play'&&!J.reduce&&moving&&dist(was,player)>.2){
   if(!lastTrail||dist(was,lastTrail)>5){
    lastTrail={...was,time:tick,pal:palette(active),fast:!!moving.target};
    trails.push(lastTrail);if(trails.length>14)trails.shift();
   }
  }else lastTrail=null;
  return result;
 };

 // Screen-space facets projected from each world event. Opaque cores sit over colored rims.
 const path=(color,...pts)=>{
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(pts[0],pts[1]);
  for(let j=2;j<pts.length;j+=2)ctx.lineTo(pts[j],pts[j+1]);ctx.closePath();ctx.fill();
 };
 function line(x,y,X,Y,color,w){
  ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();
 }
 function spin(x,y,a){ctx.save();ctx.translate(x,y);ctx.rotate(a)}
 function gleam(x,y,r,c){
  path(c,x-r,y,x-2,y-1,x,y-r*.68,x+2,y-1,x+r,y,x+2,y+1,x,y+r*.68,x-2,y+1);
 }
 function facet(x,y,w,h,a,p){
  if(h<=.3||w<=.05)return;
  spin(x,y,a);
  path(p[1],-w*.6,0,-w,-h*.53,0,-h,w,-h*.48,w*.38,0);
  path(p[0],-w*.6,0,-w,-h*.53,0,-h,-w*.11,-h*.35,w*.32,0);
  path(p[2],-w,-h*.53,0,-h,w,-h*.48,0,-h*.78);
  path('#ffffff',-w*.82,-h*.54,0,-h,-w*.34,-h*.51);
  line(0,-h*.78,-w*.11,-h*.35,p[2],1);
  ctx.restore();
 }
 function wave(r,y,p,a=1){
  ctx.save();ctx.globalAlpha*=a;ctx.scale(1,.48);
  for(let i=0;i<4;i++){
   ctx.beginPath();ctx.strokeStyle=p[i&1?0:2];ctx.lineWidth=i&1?2.5:1.5;
   ctx.arc(0,y*2,r,i*tau/4+.14,i*tau/4+1.4);ctx.stroke();
  }
  ctx.restore();
 }
 function trails59(){
  if(trails.length<1||J.reduce)return;
  for(let j=0;j<trails.length;j++){
   const o=trails[j],a=1-(tick-o.time)/.23,b=trails[j+1]||player;
   if(dist(o,b)>60)continue;
   const [x,y]=pos(o,31),[u,v]=pos(b,31),p=o.pal;
   ctx.save();ctx.globalAlpha=cap(a)*.78;
   for(let k=-1;k<=1;k++){
    const h=k*(16-6*a);
    line(x,y+h,u,v+h,p[1],(k?4:13)*a+.6);
    line(x,y+h,u,v+h,p[k?0:2],(k?1.8:4)*a);
   }
   if(o.fast&&j%3===0)path(p[2],x-4,y+21,x+1,y+17,x+4,y+20,x,y+27);
   ctx.restore();
  }
 }
 function claw(e,k,scale){
  const p=e.pal,r=cap(k*2.2),a=e.step===2||e.kind==='claw'?-1.05:e.step===1?.49:-.45;
  ctx.save();ctx.scale(e.dir*scale,scale);ctx.translate(0,-32);
  ctx.rotate(a);const n=e.kind==='attack'?(e.strong?3:1):3;
  for(let j=0;j<n;j++){
   const y=(j-(n-1)*.5)*10;
   ctx.save();ctx.translate(6+j*3,y);ctx.rotate((j-1)*.055);
   const length=22+ease(k*3)*64,tip=length*(1+.06*j);
   ctx.scale(1,1.1-.4*r);
   for(let m=0;m<3;m++){
    ctx.beginPath();ctx.moveTo(-27+65*k,24-38*k);
    ctx.quadraticCurveTo(18,-20-m*3,tip,-24+j*2);
    ctx.quadraticCurveTo(26,-10-m*7,-27+65*k,24-38*k);
    ctx.fillStyle=[p[1],p[0],p[2]][m];ctx.fill();
   }
   const end=-24+j*2;
   path(p[0],tip-32,end+6,tip+11,end-3,tip-5,end+4);
   if(k<.38)gleam(tip-6,end,9*(1-k),p[2]);
   ctx.restore();
  }
  ctx.restore();
 }
 function sparks(e,k){
  const p=e.pal, strong=e.strong,n=J.reduce?3:strong?11:6;
  const y=-e.lift*.92;ctx.translate(0,y);
  if(!J.reduce)light(0,0,Math.max(1,(strong?40:26)*(1-k)),p[0]+'85');
  for(let j=0;j<n;j++){
   const a=(j*.618*6.283+e.seq*.67),r=(8+ease(k)*(strong?44:24))*(.55+.12*(j%5)),l=(1-k)*(j%3?14:23);
   spin(0,k*k*12,a);
   path(j%2?p[0]:p[2],r-l,0,r,-1.9,r+l*.48,0,r,1.3);
   ctx.restore();
  }
  if(k<.36)gleam(0,0,24*(1-k*2),p[2]);
 }
 function shutter(r,p,progress,whole=true){
  // Moving aperture and opposing rangefinder corners.
  const size=r*.31;ctx.lineWidth=2;
  for(let j=0;j<4;j++){
   spin(0,0,j*Math.PI/2);
   ctx.strokeStyle=p[0];ctx.beginPath();ctx.moveTo(r-size,r);ctx.lineTo(r,r);ctx.lineTo(r,r-size);ctx.stroke();
   ctx.fillStyle=p[2];ctx.fillRect(r-2,r-2,4,4);ctx.fillRect(r-6,-1,7,2);
   ctx.restore();
  }
  if(!whole)return;
  for(let j=0;j<7;j++){
   spin(0,0,(J.reduce?0:progress*1.6)+j*tau/7);
   const h=r*(.09+cap(progress)*.48);
   path(p[1],h,0,r*.56,-r*.41,r*.83,0,r*.62,r*.36);
   path(p[0],h,0,r*.56,-r*.41,r*.83,0,r*.54,-r*.3);
   line(h,0,r*.56,-r*.41,p[2],1.2);ctx.restore();
  }
 }
 function photo(e,k){
  const p=e.pal,entry=e.kind==='skill',r=22+ease(k*2.5)*(entry?28:14);
  if(entry){
   wave(56*ease(k*2),0,p);
   ctx.save();ctx.globalAlpha*=.23*(1-k);path(p[0],-25,0,25,0,49,-109,-49,-109);ctx.restore();
   for(let i=0;i<9;i++){ctx.fillStyle=p[i%3];ctx.fillRect((i*17)%65-32,-((k*123+i*25)%89),i%3===0?9:3,2)}
  }
  ctx.translate(0,entry?-36:-42);
  if(e.kind==='attack'){ctx.translate(e.dir*24,0);ctx.scale(.58,.58)}
  if(k<.42)gleam(0,0,r*(1-k*2),p[2]);
  shutter(r,p,k,entry?k<.51:e.kind!=='support');
 }
 function prism(e,k){
  const i=e.index||0,p=cosmetic(2,i)||[cold[i],['#5889bb','#7533ad','#147498'][i],'#f5ffff'];
  if(e.kind==='attack'){
   ctx.translate(e.dir*21,-39);ctx.scale(e.dir,1);
   for(let j=-1;j<=1;j++)facet(6+j*4,5+j*7,3,27*(1-k),1.57+j*.38,e.pal);
   return;
  }
  if(i===2){
   ctx.translate(0,-33);
   const r=33*ease(k*3);
   ctx.fillStyle=cosmetic(2,i)?.[0]||'#46d8ff';ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.arc(9,-8,r*.91,0,tau,true);ctx.fill('evenodd');
   for(let n=0;n<7;n++){
    const x=42*Math.sin(n*7),y=30-((k*80+n*27)%90);
    gleam(x,y,5+(n%2)*3,p[2]);
   }
   return;
  }
  const count=J.reduce?5:i===1?13:9;
  const r=(i===1?136:86)*ease(k*2.3);
  wave(r,0,p,.81);
  for(let n=0;n<count;n++){
   const a=n*tau/count-.17,s=Math.sin(a),c=Math.cos(a),x=r*c,y=r*s*.56;
   const f=cap((k-(n%3)*.046)*5)*(1-cap((k-.51)*2.2));
   const h=f*(i===1?31+(n%3)*17:33+(n%3)*11);
   facet(x,y,h*.21,h,c*(i===1?.83:.36),p);
   if(k>.29&&k<.66)gleam(x+c*18,y-h-8,6,p[2]);
  }
 }
 function round59(e,k){
  if(e.print16)return;
  if(e.kind==='specimen')return G.Q82Combat?.paint(e,k);
  if(!J.reduce&&G.Q60Ink?.paint(ctx,e,k))return;
  if(e.kind==='hit')return sparks(e,k);
  if(e.kind==='link'||e.kind==='trace'){
   const [x,y]=pos(e),[u,v]=pos(e.from);ctx.translate(0,-25);
   const z=e.other||e.pal;line(u-x,v-y,0,0,z[0],3);line(u-x,v-y,0,0,e.pal[2],1);
   return gleam((u-x)*(1-k),(v-y)*(1-k),12,e.pal[2]);
  }
  if(e.kind==='select'){
   ctx.translate(e.dir*29,-63);
   if(e.i===2)facet(0,0,7,22,.27,cosmetic(2,e.index)||[cold[e.index],'#5454a2','#f9ffff']);
   else shutter(12,e.pal,k,false);return;
  }
  if(e.kind==='dash')return wave(9+ease(k)*34,0,e.pal);
  if(e.kind==='evolve'){
   const p=e.pal;wave(25+ease(k*1.5)*87,0,p);
   for(let j=0;j<(J.reduce?5:12);j++){
    const a=j*2.4,x=Math.sin(a)*56,y=Math.cos(a)*18-(J.reduce?0:102*k);
    path(p[j%3],x,y,x-3,y-6,x+4,y-24-j%4*6,x+2,y-7);
   }
   return;
  }
  if(e.i>=3)return wave(8+ease(k)*15,-32,e.pal);
  if(e.kind==='support'&&e.i===1)wave(22+ease(k*1.7)*111,0,e.pal);
  if(e.i===1)return photo(e,k);
  if(e.i===2)return prism(e,k);
  if(e.kind==='skill')return wave(20+ease(k)*44,-8,e.pal);
  if(e.kind==='ult'||e.kind==='support'){
   wave(21+ease(k*1.7)*(e.kind==='ult'?83:115),0,e.pal);
   // The marine outfit has its own three blades behind the player.
   if((e.pal===abyss&&G.Q994Abyss)||(e.pal===furnace&&G.Q982Fury)||(e.pal===tide&&G.Q83Sea)||(e.pal===blossom&&G.Q97Blossom))return;
   claw(e,k,1.24);claw({...e,dir:-e.dir,step:1},k,1.1);return;
  }
  claw(e,k,e.kind==='claw'?1.35:e.strong?1.17:.88);
 }

 function status(t){
  if(!t||t.dead||!inView(t.x,t.y,120))return;
  const tag=links.find(b=>b.marked.includes(t)),el=G.Q30He?.of(t),iceTime=t.frozen||el&&t.he30.left||0;
  if(!tag&&!iceTime)return;
  const [x,y]=pos(t,t.type==='fly'?27:0);
  spin(x,y,0);
  if(iceTime>0&&el)G.Q30He.hold(ctx,el,t===boss?132:G.Q59Size?.height(t)||46,tick,cap(iceTime*3)*.95,J.reduce);
  else if(iceTime>0){
   ctx.globalAlpha=cap(iceTime*3)*.85;
   for(let j=-1;j<=1;j++)facet(j*14,4,j?7:5,j?27:16,j*.47,ice);
  }
  if(tag){
   ctx.globalAlpha=cap((tag.end-tick)*4);
   const s=(J.reduce?0:1.6*Math.cos(11*tick)),c=palette(tag.i)[0];
   ctx.translate(0,-(t===boss?155:(G.Q59Size?.height(t)||46)+26));
   for(let j=0;j<2;j++){
    const d=j*9-4.5+s;
    path('#111422',d-3,-7,d+6,-7,d+2,7,d-7,7);
    path(j?'#9fffe4':c,d-1,-5,d+4,-5,d,5,d-5,5);
   }
  }
  ctx.restore();
 }
 function missiles(){
  for(const b of projectiles){
   if(b.duo||b.enemy||!inView(b.x,b.y,90))continue;
   const [x,y]=pos(b),a=Math.atan2((-IY*b.vx+IX*b.vy)*ID,IX*b.vx+IY*b.vy);
   spin(x,y,a);const p=palette(b.type==='arrow'?2:1);
   if(!J.reduce){
    // Stagger the highlights along the projectile in its actual direction.
    const t=Math.floor(tick*24)%4;
    for(let j of [-1,1]){
     const z=-12-6*((t+(j>0?2:0))%4);
     path(p[0],z-22,j*6,z-4,j*4.8,z,j*3.3);
     if(b.type!=='arrow')ctx.fillRect(z-18,j*5,3,2);
    }
   }
   if(b.type==='arrow'){
    path(p[1],-44,0,1,-3,12,0,1,3);
    path(p[0],-38,0,2,-1,11,0,2,1);
    path(p[2],-5,-5,12,0,-5,5,0,0);
    path(p[0],-17,0,-25,-4,-20,0,-25,4);
   }else{
    path(p[1],-36,0,4,-4,4,4);
    line(-21,0,2,0,p[2],2);
    shutter(7,p,0,false);
    gleam(2,0,7,p[2]);
   }
   ctx.restore();
  }
 }
 // A torn strip of contact print, anchored away from the actor and the action buttons.
 function cutin(e){
  const k=e.age/e.duration, enter=ease(k/.19), out=cap((k-.73)/.27);
  const w=Math.min(VW*.61,305),p=e.pal,i=e.i;
  const [px,py]=pos(player);
  const side=px<VW*.51?1:-1;
  if(!e.side)e.side=side;
  const right=e.side===1;
  const ly=VH>VW?VH*.25:VH*.22;
  if(!e.bannerY)e.bannerY=py>ly-25&&py<ly+126?Math.min(VH*.57,py+68):ly;
  const y=e.bannerY;
  const left=right?VW-w:0,flip=right?1:-1;
  ctx.save();ctx.globalAlpha=cap(enter*(1-out));
  ctx.translate(left+(J.reduce?0:flip*((1-enter)*w+out*28)),y);
  const H=64;
  path(p[0],0,0,w,-6,w,60,10,67,27,54,3,57,14,33);
  path('#15141a',0,4,w,-3,w,55,9,63,33,49,0,52,23,35);
  ctx.save();ctx.beginPath();ctx.moveTo(15,5);ctx.lineTo(w,-3);ctx.lineTo(w,53);ctx.lineTo(18,60);ctx.lineTo(29,32);ctx.closePath();ctx.clip();
  ctx.fillStyle=p[1];ctx.fillRect(15,0,78,H);
  for(let j=0;j<26;j++){
   const x=(j*73)%w,r=(j*17)%H;
   line(x,r,x+27,r-2,j%3?p[0]+'50':'#211e22',j%2?1:2);
  }
  const face=globalThis.Q16Skins?.current(i)==='original'?null:globalThis.Q444Skins?.evolvedFace?.(i),pic=face||globalThis.QPortrait1421?.image(i,true)||assets[portraitOf(i,true)],s=93;
  if(face||pic?.complete&&pic.naturalWidth)ctx.drawImage(pic,9,-14,s,s);
  path('#15141a',90,0,106,0,86,H,70,H);
  ctx.restore();
  ctx.textAlign='left';ctx.fillStyle=p[0];ctx.font='bold 11px QUI, sans-serif';
  globalThis.V10Ink.title(ctx,i===5?'QUẬN 222':i===3||i===6?'CHỢ MÙ':i===4?'CỐNG NGẦM':i===7?'PHỈ THÚY':'XUÂN VỀ    /    0'+(i+1),102,16,w-112);
  ctx.font=globalThis.V10Ink.titleFont(24);
  globalThis.V10Ink.title(ctx,chars[i].evolution.toUpperCase(),96,44,w-107,true);
  ctx.restore();
 }
 // Render offsets only. The hitbox, ground shadow and target brackets stay put.
 function recoil(t){
  if(!(t.hit>0)||t.frozen>0||t.dead||J.reduce)return null;
  let e;for(let i=fx.length-1;i>=0;i--)if(fx[i].target===t){e=fx[i];break}
  if(!e||e.age>=.18)return null;
  const k=e.age/.18,settle=cap((k-.19)/.81);
  const punch=(.42+.58*ease(k/.19))*(1-settle*settle*(3-2*settle));
  const r=(.26+.74*e.lightness)*(e.strong?1:.74)*punch;
  return {dx:e.dir*r*9,dy:-r*3.8,angle:e.dir*r*.154};
 }
 function fallen(e){
  // Seven original animation cells, sampled continuously on the game clock.
  // Pivot at the sole and account for the new footprint as the body rolls.
  const {art,h,face,fly}=e.fall,live=e.fall.live,k=cap(e.age/((live?9:7)/24));
  if(k>=1)return;
  const mass=e.lightness,travel=cap(k/.71),land=cap((k-.71)/.29);
  const bounce=4*land*(1-land),arc=4*travel*(1-travel);
  const [x,y]=pos(e,fly?32*(1-travel*travel):0);
  const w=live?h*1.2:h*(art.naturalWidth||art.width)/(art.naturalHeight||art.height)*(fly?.78:1);
  const roll=(.92+.34*mass)*travel*(2-travel)-.09*bounce;
  const rise=(5+11*mass)*arc+(1+2*mass)*bounce+Math.min(h,w)*.27*Math.sin(roll);
  ctx.save();ctx.translate(x+e.dir*(9+22*mass)*ease(k),y-rise);
  ctx.rotate(e.dir*roll);ctx.scale(live?live.face:face,1);
  const fade=cap((k-.38)/.62);
  ctx.globalAlpha*=.9*(1-fade*fade*(3-2*fade));
  ctx.imageSmoothingEnabled=true;if(live){
   // 13.5: ngã từ đúng dáng cuối cùng, chân khuỵu trước rồi thân mới đổ.
   const buckle=.2*Math.sin(Math.PI*Math.min(1,k*1.6));ctx.scale(1+buckle*.5,1-buckle);
   ctx.drawImage(live.cv,-h*.91,-h*1.32,h*1.82,h*1.55);
  }else ctx.drawImage(art,-w*.5,-h,w,h);
  ctx.restore();
 }
 // Draw on the street, before warning paths and depth-sorted bodies. One
 // reflection per cluster keeps simultaneous hits from bleaching the floor.
 const reflected=new Float32Array(6);
 function floorImpact(){
  G.Q21Street?.floor(ctx);
  if(J.reduce||!player||owner!==player||mode!=='play'||!G.Q60Ink?.floor)return;
  let used=0;
  const limit=typeof U4!=='undefined'&&U4.touch?4:6;
  next:for(let i=fx.length-1;i>=0&&used<limit;i--){
   const e=fx[i];
   if(e.floorAngle===undefined)continue;
   const [x,y]=pr(e.x,e.y);
   if(x < -100||x>VW+100||y < -64||y>VH+64)continue;
   for(let j=0;j<used;j+=2){
    const dx=reflected[j]-x,dy=(reflected[j+1]-y)/ID;
    if(dx*dx+dy*dy<58*58)continue next;
   }
   reflected[used++]=x;reflected[used++]=y;
   ctx.save();ctx.translate(x,y);ctx.scale(IZOOM,ID*IZOOM);ctx.rotate(e.floorAngle);
   G.Q60Ink.floor(ctx,e,cap(e.age/e.duration));ctx.restore();
  }
 }
 function paint(){
  if(!player||owner!==player||mode!=='play')return;
  ctx.save();
  trails59();
  const pending=!J.reduce&&G.Q444LivingWorld?.state?.pending;
  if(pending&&pending.p===player&&pending.i===active&&active<3&&G.Q60Ink?.windup){
   const [x,y]=pos(player);ctx.save();ctx.translate(x,y);
   G.Q60Ink.windup(ctx,pending,palette(active));ctx.restore();
  }
  if(!J.reduce)for(const e of fx)if(e.fall&&inView(e.x,e.y,180))fallen(e);
  let scene=null;
  for(const e of fx){
   if(e.kind==='evolve')scene=e;
   if(!inView(e.x,e.y,180))continue;
   const k=cap(e.age/e.duration), [x,y]=pos(e);
   ctx.save();ctx.translate(x,y);
   ctx.globalAlpha=(J.reduce?.54:1)*cap((1-k)*1.76);
   round59(e,J.reduce?.38:k);
   ctx.restore();
  }
  for(const t of enemies)status(t);status(boss);
  if(shield>0){
   const [x,y]=pos(player,34),shade=(active===2&&(cosmetic(2)||G.Q30He?.worn()?.pal))||ice;
   spin(x,y,0);
   ctx.globalAlpha=.72*cap(shield*3);
   for(let j=0;j<8;j++){
    const a=j*tau/8+(J.reduce?0:.6*tick);
    facet(38*Math.cos(a),43*Math.sin(a),3,10,a+Math.PI*.5,shade);
   }
   ctx.restore();
  }
  missiles();
  if(scene&&!J.reduce)cutin(scene);
  ctx.restore();
 }
 // Read the live event even if a knife, a dash or a skill replaced the
 // short pose. Practice reset and room changes clear the same list.
 function evolution(i){
  for(let j=fx.length-1;j>=0;j--){
   const e=fx[j];
   if(e.kind==='evolve'&&e.i===i)return e;
  }
  return null;
 }
 G.Q59FX={skill,specimen,evolution,cosmetic,pose:i=>poses[i],casting:()=>!!casting,rushHit,allyHit,paint,floorImpact,reset,recoil,
  counts:()=>({effects:fx.length,links:links.length,trails:trails.length})};
})();
