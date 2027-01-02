/* 16.0 · Quái biết đi vòng. Ý lấy từ Recast Navigation (trường dẫn đường), viết lại gọn cho lưới của Quận 444.
   Trước đây quái bò thẳng về phía người chơi và kẹt ở góc nhà. Giờ từ ô người chơi loang ra cả khu một bản đồ
   khoảng cách; con nào bị nhà che thì bước theo ô gần hơn. Nhìn thấy người chơi thì vẫn lao thẳng như cũ.
   Chỉ đổi hướng bước chân. Không đổi tốc độ, máu, sát thương hay lúc ra đòn. */
(()=>{'use strict';
const G=globalThis;if(typeof moveO!=='function'||typeof clearAt!=='function'||G.QDuong1600)return;
const O=20,stats={tinh:0,re:0},di=new WeakMap();let luoi=null,truong=null;
function dung(){ // ô nào đi được, một lần cho mỗi khu
 const R=Q4.R,w=Math.ceil((R.x1-R.x0)/O)+1,h=Math.ceil((R.y1-R.y0)/O)+1;if(w*h>9000)return null;
 const ok=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)ok[j*w+i]=clearAt(R.x0+i*O,R.y0+j*O,15)?1:0;
 return {R,nha:buildings,dem:buildings.length,w,h,ok,xa:new Uint16Array(w*h),hang:new Int32Array(w*h),o:-1,luc:-1e9}}
const gan=(L,x,y)=>{ // ô đi được gần chỗ đứng nhất
 const i=Math.round((x-L.R.x0)/O),j=Math.round((y-L.R.y0)/O);let best=-1,bd=1e9;
 for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const u=i+a,v=j+b;if(u<0||v<0||u>=L.w||v>=L.h||!L.ok[v*L.w+u])continue;const dx=L.R.x0+u*O-x,dy=L.R.y0+v*O-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=v*L.w+u}}
 return best};
function loang(L){
 const o=gan(L,player.x,player.y),now=performance.now();if(o<0)return false;if(o===L.o||now-L.luc<180&&L.o>=0)return true;
 L.o=o;L.luc=now;stats.tinh++;const {w,h,ok,xa,hang}=L;xa.fill(65535);xa[o]=0;let a=0,b=0;hang[b++]=o;
 while(a<b){const c=hang[a++],d=xa[c]+1,x=c%w,y=(c/w)|0;
  if(x>0&&ok[c-1]&&xa[c-1]>d){xa[c-1]=d;hang[b++]=c-1}if(x<w-1&&ok[c+1]&&xa[c+1]>d){xa[c+1]=d;hang[b++]=c+1}
  if(y>0&&ok[c-w]&&xa[c-w]>d){xa[c-w]=d;hang[b++]=c-w}if(y<h-1&&ok[c+w]&&xa[c+w]>d){xa[c+w]=d;hang[b++]=c+w}}
 return true}
function huong(e){
 if(!luoi||luoi.R!==Q4.R||luoi.nha!==buildings||luoi.dem!==buildings.length)luoi=dung();const L=luoi;if(!L||!loang(L))return null;
 const c=gan(L,e.x,e.y);if(c<0||L.xa[c]===65535)return null;
 // Nhìn trước vài ô rồi mới bẻ hướng, để đường đi cong chứ không giật theo ô vuông.
 let p=c;for(let n=0;n<4;n++){let q=p,x=p%L.w,y=(p/L.w)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const u=x+a,v=y+b;if(u<0||v<0||u>=L.w||v>=L.h)continue;const k=v*L.w+u;if(!L.ok[k]||a&&b&&(!L.ok[y*L.w+u]||!L.ok[v*L.w+x]))continue;if(L.xa[k]<L.xa[q])q=k}if(q===p)break;p=q;if(n&&!thang(L,e,p)){break}}
 const dx=L.R.x0+(p%L.w)*O-e.x,dy=L.R.y0+((p/L.w)|0)*O-e.y,d=Math.hypot(dx,dy);return d<2?null:[dx/d,dy/d]}
function thang(L,e,p){const tx=L.R.x0+(p%L.w)*O,ty=L.R.y0+((p/L.w)|0)*O,n=Math.ceil(Math.hypot(tx-e.x,ty-e.y)/O);for(let i=1;i<n;i++){const u=Math.round((e.x+(tx-e.x)*i/n-L.R.x0)/O),v=Math.round((e.y+(ty-e.y)*i/n-L.R.y0)/O);if(!L.ok[v*L.w+u])return false}return true}
// Thân quái rộng hơn tia nhìn: phải đủ chỗ cho cả thân mới tính là đường thẳng.
function thoang(e){const dx=player.x-e.x,dy=player.y-e.y,n=Math.ceil(Math.hypot(dx,dy)/18);for(let i=1;i<n;i++)if(!clearAt(e.x+dx*i/n,e.y+dy*i/n,14))return i>n-2;return true}
const goc=moveO;
moveO=function(e,dx,dy,r){
 // Chỉ xen vào bước ĐUỔI của quái đang sống: không đụng cú vồ, lao, lùi, đồng đội hay người chơi.
 if(mode==='play'&&e!==player&&e.type&&!e.dead&&e.hp>0&&player&&Q4?.R&&(!e.st||e.st==='move')&&!e.stun&&enemies.includes(e)){
  const px=player.x-e.x,py=player.y-e.y,d=Math.hypot(px,py),n=Math.hypot(dx,dy);
  if(n>0&&d>56&&(dx*px+dy*py)>n*d*.35){
   let s=di.get(e);if(!s)di.set(e,s={t:0,che:false});const now=performance.now();
   if(now-s.t>160){s.t=now+Math.random()*60;s.che=!thoang(e)}
   if(s.che){const h=huong(e);if(h){stats.re++;const x=e.x,y=e.y,k=goc.call(this,e,h[0]*n,h[1]*n,r);if(Math.abs(e.x-x)+Math.abs(e.y-y)>.01)return k}}
  }
 }
 return goc.apply(this,arguments)};
G.QDuong1600=Object.freeze({stats,huong,goc,get luoi(){return luoi}});
})();
