// node tests/can-bang.cjs [số trận mỗi cặp] [mức bot]
const T=require('./nap.cjs'),N=+process.argv[2]||60,M=+(process.argv[3]??1);
if(process.env.SUA)new Function("T",process.env.SUA)(T);
const R={},ten=['duy','linh','dung'],D={};let luot=[],di1=0,tong=0,hoa=0;
const rng=s=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
for(const a of ten)for(const b of ten){if(a>=b)continue;let w=0,h=0;for(let i=0;i<N;i++){let s=T.taoTran(T.BO[a],T.BO[b],i*7+13,i%2),n=0;const r=rng(i+5),hoaN=[0,0],com=[0,0];while(s.xong==null&&n++<900){const k=T.di(s,T.nghi(s,M,r),{kiem:false});for(const e of k.e){if(e.k==='hoa')hoaN[e.b]=k.s.luot;if(e.k==='combo')com[e.b]++}s=k.s}
 tong++;luot.push(s.luot/2);if(s.xong==='hoa')hoa++;else{if(s.xong===0)w++;if(s.xong===s.dau)di1++}[a,b].forEach((x,j)=>{const q=D[x]=D[x]||{n:0,hoa:0,com:0};q.n++;q.hoa+=!!hoaN[j];q.com+=com[j]})}
 console.log(a.padEnd(5),'vs',b.padEnd(5),(w/N*100).toFixed(0)+'%')}
luot.sort((a,b)=>a-b);console.log('vòng: giữa',luot[luot.length>>1],'| 10%',luot[luot.length*.1|0],'| 90%',luot[luot.length*.9|0],'| hòa',hoa,'| đi trước thắng',(di1/tong*100).toFixed(0)+'%');
for(const k in D)console.log(k,'hóa thân',(D[k].hoa/D[k].n*100).toFixed(0)+'%','combo/trận',(D[k].com/D[k].n).toFixed(1));
