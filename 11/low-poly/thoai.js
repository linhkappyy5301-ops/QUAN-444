/* 11.4 · Chương Low Poly kể ngay trong thế giới 3D: ba người đứng trên chợ nói chuyện
   với nhau, máy quay lại gần, xong là chơi tiếp tại đúng chỗ đó. */
(()=>{
'use strict';
const host=window.frameElement,stage=host?.q11stage;
if(stage!=='low'&&stage!=='poly')return;
const post=m=>host.q11post?.({stage,...m});
if(stage==='poly'){ // Dạo tự do, không có cốt truyện: giữ nguyên bảng kết quả của bản này.
 addEventListener('load',()=>post({ready:true}));return;
}
const before=[
 ['d','Nó đâu rồi? Mới thấy nó chui qua đây mà!'],
 ['l','Khoan, nhìn tay em nè. Sao ai cũng vuông vuông hết vậy?'],
 ['x','Đây là bản thể cấp tiến. Dữ liệu cư dân chuẩn bị hấp thụ.'],
 ['l','Người ta vẽ có mấy nét mà cũng biết sợ kìa. Cứu họ trước đi, anh Duy!'],
 ['a','Cứu đủ ba người rồi tới gần từng người, bấm Bưng / F để huy động họ cắt sóng Mắt Xanh. Khi ngắt đủ ba tín hiệu, Bảy Móc mới xuất hiện.']];
const after=[
 ['d','Bảy Móc! Đứng lại!'],
 ['a','Nó rạch thêm một khe nữa rồi! Nó kéo Duy qua luôn kìa!']];
// Người ở đây chỉ có mấy mặt phẳng, vậy mà Ghế Cắn chạy ngang là họ ôm trái dưa núp sau lưng nhau.
let dan=null;
function bayDan(cx,cz){
 const nguoi=world.people.filter(o=>o.role==='npc').slice(0,2),dua=world.items.find(o=>o.kind==='melon'),ghe=world.enemies[0];
 if(nguoi.length<2||!dua||!ghe)return;
 const luu=[...nguoi,dua,ghe].map(o=>({o,x:o.x,y:o.y,z:o.z,turn:o.turn,motion:o.motion,sx:o.skin.scale.x,sy:o.skin.scale.y,sz:o.skin.scale.z}));
 const [a,b]=nguoi;Object.assign(a,{x:cx+1.05,z:cz-3.4,turn:0});Object.assign(b,{x:cx-.75,z:cz-3.7,turn:.4});Object.assign(ghe,{x:cx-7,z:cz-5,turn:Math.PI/2,motion:0});Object.assign(dua,{y:.72});
 dan={a,b,dua,ghe,luu,cx,cz,t:0};
}
function dienDan(dt,line){
 const d=dan;if(!d)return;if(line>=2)d.t+=dt;const t=d.t,u=Math.min(1,Math.max(0,(t-.5)/.7)),so=t>.35;
 if(t>0){d.ghe.x=Math.min(d.cx+7.5,d.cx-7+t*3.1);d.ghe.motion=1;d.ghe.y=Math.abs(Math.sin(t*9))*.18}
 d.b.x=d.cx-.75+2.35*u;d.b.z=d.cz-3.7-.55*u;d.b.motion=u>0&&u<1?1:0;d.b.turn=u<1&&u>0?Math.PI/2:-.7;d.a.turn=so?-1.1:0;
 for(const [o,n] of [[d.a,.93],[d.b,.8]]){const s=d.luu.find(l=>l.o===o),k=so?n+Math.sin(t*46)*.012:1;o.skin.scale.set(s.sx,s.sy*k,s.sz)}
 const o=d.b;Object.assign(d.dua,{x:o.x+Math.sin(o.turn)*.34,z:o.z+Math.cos(o.turn)*.34,y:.62*(so?.82:1)});
}
function traDan(){if(!dan)return;for(const l of dan.luu){Object.assign(l.o,{x:l.x,y:l.y,z:l.z,turn:l.turn,motion:l.motion});l.o.skin.scale.set(l.sx,l.sy,l.sz)}dan=null}
const by=id=>document.getElementById(id);
let game,world,hold,T=null,sent=false;
const turnTo=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const ease=(o,v,k)=>{const d=Math.atan2(Math.sin(v-o.turn),Math.cos(v-o.turn));o.turn+=d*k};
function begin(lines,done,chase){
 const p=game.p,[l,a]=world.friends,boss=world.boss,keep=[p,l,a].map(o=>[o,o.x,o.z,o.turn]);
 const cx=chase?p.x:0,cz=chase?p.z:13.4,tall=innerWidth/innerHeight<.85,s=tall?1.02:1.75;
 post({talk:true});hold(true);by('hud').hidden=true;by('sheet').hidden=true;
 Object.assign(p,{x:cx,z:cz,y:0,motion:0,attack:0,held:null});
 // Hai người kia bước vào từ hai bên, đứng chếch lên một chút để thấy đủ mặt cả ba.
 T={who:{d:p,l,a},spot:{l:[cx-s,cz-.55],a:[cx+s,cz-.55]},i:0,t:0,boss:chase?boss:null,yaw:world.yaw,yaw0:world.yaw,pitch0:world.pitch,zoom0:world.zoom,tall};
 Object.assign(l,{x:cx-s-2.6,z:cz-1.6});Object.assign(a,{x:cx+s+2.6,z:cz-1.6});
 if(!chase)bayDan(cx,cz);
 if(chase)Object.assign(boss,{hidden:false,x:cx+.4,z:cz-6.5,y:0,wind:0,bank:0,turn:Math.PI});
 world.yaw=0;world.pitch=.07;world.zoom=tall?1.5:.98;
 Q31Bong.play({lines,at:([who])=>T?.who[who]?over(T.who[who]):null,
  onLine(i,who){if(!T)return;T.i=i;const o=T.who[who];if(o)o.hop=0;if(chase&&i===1)world.kick(.3)},
  done(){
   T=null;traDan();post({talk:false});
   if(!chase){for(const [o,x,z,turn] of keep)if(o!==p)Object.assign(o,{x,z,turn,motion:0});world.yaw=0;world.pitch=.147;world.zoom=1}
   by('hud').hidden=false;p.y=0;if(!chase)hold(false);done();
  }});
}
const m4=(m,v)=>[0,1,2,3].map(r=>m[r]*v[0]+m[r+4]*v[1]+m[r+8]*v[2]+m[r+12]*v[3]);
function over(o){
 const c=world.camera;c.updateMatrixWorld();
 const v=m4(c.projectionMatrix.elements,m4(c.matrixWorldInverse.elements,[o.x,(o.y||0)+(o===game.p?1.72:1.88),o.z,1]));
 return v[3]>0?{x:(v[0]/v[3]*.5+.5)*innerWidth,y:(.5-v[1]/v[3]*.5)*innerHeight}:null;
}
// Lỗi ở phần thoại không được làm đứng vòng vẽ của trò chơi.
function frame(dt){try{act(dt)}catch(e){console.warn(e);if(!broke){broke=true;Q31Bong.active&&document.querySelector('#bong31 .qua')?.click()}}}
let broke=false;
function act(dt){
 if(!T)return;
 if(!T.boss)dienDan(dt,T.i);
 T.t+=dt;const p=game.p,line=T.i,list=T.boss?after:before,sp=T.who[list[line]?.[0]]||null,k=1-Math.exp(-dt*9);
 for(const [id,[x,z]] of Object.entries(T.spot)){
  const o=T.who[id],dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz),go=Math.min(d,dt*3.4);
  if(d>.04){o.x+=dx/d*go;o.z+=dz/d*go;o.motion=.8;ease(o,Math.atan2(dx,dz),k)}
  else{o.motion=0;ease(o,sp&&sp!==o?turnTo(o,sp)*.72:(id==='l'?.62:-.62),k)}
 }
 p.motion=0;
 // Duy quay nửa mặt về người đang nói; nói chuyện với Bảy Móc thì quay theo hắn.
 ease(p,T.boss&&line===0?turnTo(p,T.boss):sp&&sp!==p?turnTo(p,sp)*.55:0,k);
 for(const o of Object.values(T.who)){o.hop=(o.hop??9)+dt;o.y=o.hop<.3?Math.sin(o.hop/.3*Math.PI)*.16:0}
 if(T.boss){T.boss.z-=dt*4.4;T.boss.motion=1;T.boss.turn=Math.PI;if(T.boss.z<-34)T.boss.hidden=true}
 Q31Bong.place();
}
window.Q31Low={
 get on(){return !!T},frame,
 wire(g,w,h){game=g;world=w;hold=h;if(!host.q11retry)hold(true)},
 seen(){
  if(sent)return;sent=true;
  if(host.q11retry)return post({ready:true});
  try{begin(before,()=>{by('game').focus({preventScroll:true})},false)}
  catch(e){console.warn(e);T=null;by('hud').hidden=false;hold(false);post({talk:false})}
  setTimeout(()=>post({ready:true}),120);
 },
 end(won){if(!won){hold(true);return post({won:false})}setTimeout(()=>begin(after,()=>post({won:true}),true),650)}
};
})();
