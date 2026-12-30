// node tests/chieu-sau.cjs [số trận] → chơi có tính toán hơn chơi bừa bao nhiêu, và riêng chuyện XẾP CHỖ đáng bao nhiêu
const T=require('./nap.cjs'),N=+process.argv[2]||60,B=Object.keys(T.BO);
if(process.env.SUA)eval(process.env.SUA);
const r=h=>()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^h>>>15,h|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const gioi=(s,R)=>T.nghi(s,2,R),bua=(s,R)=>{const L=T.hopLe(s).filter((a,_,l)=>l.length<2||a.k!=='thoi'||R()<.3);return L[R()*L.length|0]};
// chọn đúng lá như bot giỏi nhưng đặt vào ống nào thì bốc đại
const mu=(s,R)=>{const a=gioi(s,R);if(a.k!=='u')return a;const o=[0,1,2].filter(i=>!s.ben[s.den].o[i]);return {...a,o:o[R()*o.length|0]}};
// bot không biết luật kề bên: tính nước như thể quà bằng 0
const khongBiet=(s,R)=>{const k=T.LUAT.ke;T.LUAT.ke=0;const a=gioi(s,R);T.LUAT.ke=k;return a};
// luôn đặt rời nhau khi còn chỗ
const roi=(s,R)=>{const a=gioi(s,R);if(a.k!=='u')return a;const O=s.ben[s.den].o,o=[0,2,1].find(i=>!O[i]);return {...a,o}};
// để dành: giỏi mọi thứ nhưng không bao giờ giữ nắp
const khongGiu=(s,R)=>{const a=gioi(s,R);return a.k==='thoi'?{...a,giu:[]}:a},khongTc=(s,R)=>s.buoc==='xong'?{k:'danh'}:gioi(s,R),khongCan=(s,R)=>s.buoc==='can'?{k:'thoi',giu:T.giuTot(s,s.den).giu}:gioi(s,R);
const kieu={'tính toán · chơi bừa':[gioi,bua],'tính toán · bot dễ':[gioi,(s,R)=>T.nghi(s,0,R)],'xếp chỗ có ý · đặt đại':[gioi,mu],'đứng kề · đứng rời':[gioi,roi],'biết luật kề bên · không biết':[gioi,khongBiet],'có giữ nắp · không giữ':[gioi,khongGiu],'có tung chiêu · chỉ đứng xem':[gioi,khongTc],'có can thiệp · bỏ can thiệp':[gioi,khongCan]};
for(const k in kieu){let w=0,h=0,n=0;for(let i=0;i<N;i++)for(const bo of B){const doi=(i&1),R=r(i*31+7);let s=T.taoTran(T.BO[bo],T.BO[bo],i*977+5);while(s.xong==null)s=T.di(s,kieu[k][s.den===doi?0:1](s,R)).s;n++;if(s.xong==='hoa')h++;else if(s.xong===doi)w++}
 console.log(`${k}: bên trước thắng ${(w/(n-h)*100).toFixed(0)}% trong ${n} trận (cùng một bộ bài)`)}
