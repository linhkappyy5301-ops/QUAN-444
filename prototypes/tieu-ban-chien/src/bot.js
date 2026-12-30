/* Bot công bằng: không xem bài trên tay, bẫy hay lá sắp rút của ai. Nó thử nước đi trên một bản nháp
   mà bẫy đối thủ bị tắt và lá rút lên là lá trắng, rồi chấm điểm bàn đấu. */
(G=>{'use strict';const {THE,DANG,NGUOI,di,hopLe,sucCua,chep}=G.TBC;
function cham(s,b){if(s.xong!=null)return s.xong===b?1e5:s.xong==='hoa'?0:-1e5;
 const M=s.ben[b],K=s.ben[1-b];let d=0;
 const mau=x=>x<=0?-200:x*1.15+Math.min(x,10)*.9;d+=mau(M.mau+M.giap*.8)-mau(K.mau+K.giap*.8);
 const quan=(u,o,ta,X,Y)=>{const t=THE[u.id],p=sucCua(s,u);let v=p*1.55+u.ben*1.15+1.2;if(u.kw.includes('canh'))v+=1.3;if(u.kw.includes('bay'))v+=p*.5;if(u.kw.includes('li'))v+=1.5;if(u.kw.includes('hut'))v+=p*.6;if(t.nghe)v+=2;if(t.doi)v+=1.5;if(t.bidanh)v+=1;if(t.chet&&!u.phu)v+=1.3;if(u.bang)v-=ta?p*.5:p*1.1;return v};
 M.o.forEach((u,o)=>u&&(d+=quan(u,o,true,M,K)));K.o.forEach((u,o)=>u&&(d-=quan(u,o,false,K,M)));
 // sát thương địch có thể dội vào lượt sau: ô đối diện trống
 let doi=0;K.o.forEach((u,o)=>{if(u&&!u.bang&&(!M.o[o]||u.kw.includes('bay')))doi+=sucCua(s,u)});if(K.hoa&&DANG[K.dang].danh)doi+=DANG[K.dang].danh;
 if(doi>=M.mau+M.giap)d-=60;else d-=doi*.35;
 d+=M.tay.length*2-K.tay.length*1.6+M.bay.length*3-K.bay.length*2.4;
 d+=(M.hoa?11:Math.min(M.moc,DANG[M.dang].moc)*1.1)-(K.hoa?11:Math.min(K.moc,DANG[K.dang].moc)*1.1);
 if(M.phim.length>1){const p=M.phim.slice(-2);if(p[0].he===p[1].he)d+=1.1;if(p[0].loai!==p[1].loai)d+=.5}
 if(s.hien)d+=(s.hien.b===b?1.4:-.6)+(s.hien.id==='dem-ri-mau'?(M.o.filter(Boolean).length-K.o.filter(Boolean).length)*.8:0);
 return d}
function nhap(s){const n=chep(s);n.mo=true;const K=n.ben[1-s.den];K.tay=K.tay.map(q=>({u:q.u,id:null}));K.bay=K.bay.map(q=>({u:q.u,id:null}));return n}
const chia=(a)=>a.k==='het';
/* muc: 0 dễ, 1 thường, 2 khó. rong/sau: bề rộng và độ sâu tìm chuỗi nước đi trong lượt */
function nghi(s,muc=1,rnd=Math.random){const b=s.den,rong=[3,6,9][muc],sau=[2,4,6][muc],on=[5,1.2,0][muc];
 let tia=[{s:nhap(s),dau:null,d:0}],tot={d:cham(tia[0].s,b)+(muc?0:0),dau:{k:'het'}};
 for(let v=0;v<sau;v++){const moi=[],thay=new Set();
  for(const n of tia)for(const a of hopLe(n.s)){if(chia(a))continue;let r;try{r=di(n.s,a,{kiem:false}).s}catch{continue}
   const kh=JSON.stringify([r.ben[0].mau,r.ben[1].mau,r.ben[b].dien,r.ben[0].o,r.ben[1].o,r.ben[b].tay.length,r.ben[b].moc,r.ben[b].bay.length].map(x=>x));if(thay.has(kh))continue;thay.add(kh);
   let d=cham(r,b)+(rnd()-.5)*on;
   if(a.k==='danh'&&s.ben[1-b].bay.length)d-=.4; // có bẫy úp: hơi dè chừng
   moi.push({s:r,dau:n.dau||a,d})}
  if(!moi.length)break;moi.sort((x,y)=>y.d-x.d);tia=moi.slice(0,rong);if(tia[0].d>tot.d+.05)tot={d:tia[0].d,dau:tia[0].dau};if(tot.d>9e4)break}
 return tot.dau}
Object.assign(G.TBC,{nghi,cham});
})(globalThis);
