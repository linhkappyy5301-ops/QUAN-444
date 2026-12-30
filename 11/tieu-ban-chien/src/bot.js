/* Bot ủ. Chỉ nhìn thứ người chơi cũng thấy: hai bể, dịch, ổn định, tay MÌNH. Không xem tay, tên bảo hộ úp hay nắp đậy của đối phương.
   muc 0 dễ · 1 vừa · 2 khó */
(G=>{'use strict';const {THE,LUAT,di,hopLe,dungSan,giaoChien,duKien,con,chep}=G.TBC;
function mu(s,b){const q=chep(s),K=q.ben[1-b];q.hat=1;K.tay=K.tay.map(x=>({u:x.u,id:'ma-lon'}));K.bai=[];K.bao=null;K.giu=[];q.ben[b].bai=q.ben[b].bai.map(()=>'ma-lon');return q}
// giá một lần mở: ổn định được/mất nếu xổng ngay với cách giữ này, cộng của để dành
function gia(s,b,giu){const r=giaoChien(dungSan(s,b?[[],giu]:[giu,[]]),1-s.dau),n=r.thang==null?0:(s.vong+r.con[r.thang])*(r.thang===b?1:-1),cuoi=s.vong>=LUAT.vong;let v=n*1.6+(r.ben[b]-r.ben[1-b])*.12;
 for(const o of giu){const u=s.ben[b].o[o],t=THE[u.id],c=duKien(s,b,o);v+=cuoi?-1:(t.phi*.62+Math.min(c,t.u+2)*.5)*(r.thang===1-b?.6:1)}
 v+=(s.ben[b].on-s.ben[1-b].on)*.9+Math.min(s.ben[b].dich,cuoi?1:LUAT.giu)*.3+(s.ben[b].dich>=1&&!s.ben[b].vao?.7:0)+(cuoi?0:s.ben[b].tay.length*.22)+(s.ben[b].bao?(cuoi?.5:1.1):0);
 return s.xong!=null?v+(s.xong===b?60:s.xong===1-b?-60:0):v}
function giuTot(s,b){const O=con(s,b).map(x=>x.o);let best=-1e9,g=[];for(let m=0;m<1<<O.length;m++){const x=O.filter((_,i)=>m>>i&1);if(x.length>LUAT.giuOng||x.length&&O.length<2&&!s.ben[b].vao)continue;const v=gia(s,b,x);if(v>best+1e-9){best=v;g=x}}return {v:best,giu:g}}
// thử một nước mà không để nước đó tự mở bể
const thu=(q,a,b)=>{const z=chep(q);z.ben[1-b].chot=false;z.ben[b].lan=Math.min(z.ben[b].lan,LUAT.lan[z.buoc]-2);try{const r=di(z,a).s;r.den=b;return r}catch{return null}};
const ketThoi=(s,b,muc,rnd)=>({k:'thoi',giu:s.buoc==='can'&&!(muc===0&&rnd()<.5)?giuTot(mu(s,b),b).giu:[]});
// trong trận xổng: thử từng nước rồi để hai đàn đánh hết, so kết quả
function nghiDanh(s,muc,rnd){const b=s.den,A=hopLe(s);let best=null;for(const a of A){let z=chep(s);let Q;if(a.k==='danh')Q=z.tran;else{z.ben[b].chot=false;const r=T_.di(z,a).s;if(r.buoc!=='xong'||!r.tran){return a}Q=r.tran}
  const r=T_.danhHet(chep(Q)),k=(r.thang==null?0:(s.vong+r.con[r.thang])*(r.thang===b?1:-1))*1.6+(r.ben[b]-r.ben[1-b])*.16-(a.k==='xuat'?.5:0)+(rnd()-.5)*[2.2,.4,.05][muc]+(a.k==='danh'&&A.some(x=>x.k==='tc')?-.25:0);if(!best||k>best.k)best={k,a}}return best.a}
const T_=G.TBC;
function nghi(s,muc=1,rnd=Math.random){if(s.buoc==='xong')return nghiDanh(s,muc,rnd);const b=s.den,q=mu(s,b),A=hopLe(s);if(A.length===1)return ketThoi(s,b,muc,rnd);let best=null;const nhieu=[2.6,.7,.12][muc],con_=LUAT.lan[s.buoc]-s.ben[b].lan;
 for(const a of A){let v;if(a.k==='thoi')v=giuTot(q,b).v;else{const r=thu(q,a,b);if(!r)continue;v=giuTot(r,b).v;
   if(muc>0&&con_>1&&r.xong==null){let m=v;for(const c of hopLe(r)){if(c.k==='thoi'||c.k==='u'&&!s.ben[b].tay.some(x=>x.u===c.u))continue;const z=thu(r,c,b);if(z)m=Math.max(m,giuTot(z,b).v)}v=v*.35+m*.65}}
  v+=(rnd()-.5)*nhieu;if(!best||v>best.v)best={v,a}}
 return best.a.k==='thoi'?ketThoi(s,b,muc,rnd):best.a}
Object.assign(G.TBC,{nghi,giuTot});
})(globalThis);
