// node tests/can-bang.cjs [số trận mỗi cặp] [mức bot]   → tỉ lệ thắng, nhịp trận, chiến thuật nào lấn át
const T=require('./nap.cjs'),N=+process.argv[2]||60,M=+(process.argv[3]??1),B=Object.keys(T.BO);
if(process.env.SUA)eval(process.env.SUA);
const r=h=>()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^h>>>15,h|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const dem={},K={hoa:0,hoaTran:0,giu:0,xong:0,bac:[0,0,0],dau:0,quet:0,nhip:0,v:0,trong:0},dung={},T0=Date.now();
for(const a of B)for(const b of B){if(a>=b)continue;let w=0,h=0;for(let i=0;i<N;i++){const doi=i%2,s0=T.taoTran(T.BO[doi?b:a],T.BO[doi?a:b],i*7919+13);let s=s0,n=0;const R=r(i+1),dau=s.dau;const t=[new Set,new Set];
 while(s.xong==null&&n++<80){const x=T.nghi(s,M,R);if(x.u)t[s.den].add(s.ben[s.den].tay.find(q=>q.u===x.u).id);if(x.k==='hoa')K.hoa++;const o=T.di(s,x);for(const e of o.e){if(e.k==='khoa')K.giu+=e.giu.flat().length;if(e.k==='xong'){K.xong++;for(const u of e.san)if(u.u>0)K.bac[u.bac]++;for(const z of [0,1])if(!e.san.some(u=>u.b===z))K.trong++}if(e.k==='nhip')K.nhip++}s=o.s}
 if(s.xong==null)throw Error('không kết thúc');if(s.xong==='hoa'){h++;K.hoaTran++}else{if((s.xong===0)!==!!doi)w++;if(s.xong===dau)K.dau++;for(const z of [0,1])for(const id of t[z]){(dung[id]??=[0,0])[0]++;if(s.xong===z)dung[id][1]++}}K.v++;if(s.lich.every(l=>l.thang===s.xong)&&s.lich.length>1)K.quet++}
 dem[a+'–'+b]=`${a} thắng ${(w/(N-h)*100).toFixed(0)}% (hòa ${h})`}
console.log(dem);console.log(`đi trước thắng ${(K.dau/(K.v-K.hoaTran)*100).toFixed(0)}% · thắng cả ba vòng ${(K.quet/K.v*100).toFixed(0)}% · hóa ${(K.hoa/K.v/2*100).toFixed(0)}%/bên · giữ lại ${(K.giu/K.xong).toFixed(2)} con/vòng · non/chín/biến dị ${K.bac.map(x=>(x/K.bac.reduce((a,b)=>a+b)*100).toFixed(0)).join('/')}% · ${(K.nhip/K.xong).toFixed(1)} nhịp/vòng · bể trống ${K.trong} · ${Date.now()-T0}ms`);
console.log(Object.entries(dung).filter(x=>x[1][0]>=N/6).map(([k,[n,w]])=>[k,w/n*100|0,n]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]+' '+x[1]+'%('+x[2]+')').join('  '));
