/* TIÊU BẢN CHIẾN · âm thanh. Nhạc: file chính thức của QUÁI! lêDUY đang có trong game.
   Tiếng động và tiếng dị thể: tự tổng hợp tại đây, không dùng mẫu thu của ai. */
(G=>{'use strict';const R=22050,TAU=Math.PI*2;let c=null,ra,nen_={},bat={nhac:1,tieng:1};const kho=new Map();
function may(d){const n=Math.ceil(R*d),a=new Float32Array(n);let s=98144;const nh=()=>(s=Math.imul(s,1664525)+1013904223|0)/2147483648;const o={a,
 // thanh kim loại, gỗ: cộng hưởng tắt dần
 keu(t,f,ta,v,xuong=0,len=.001){let p=0;for(let i=t*R|0,j=0;i<n;i++,j++){const e=Math.exp(-j/(ta*R));if(e<.0008)break;p+=TAU*f*(1-xuong*(1-e))/R;a[i]+=Math.sin(p)*v*e*(1-Math.exp(-j/(len*R)))}return o},
 // nhiễu lọc dải: giấy, hơi, vỡ
 xao(t,lo,hi,ta,v,len=.001,cuoi=0){let l=0,u=0,k1=1-Math.exp(-TAU*lo/R);for(let i=t*R|0,j=0;i<n;i++,j++){const e=Math.exp(-j/(ta*R));if(e<.0008)break;const h=hi*(cuoi?1+(cuoi-1)*(1-e):1),k2=1-Math.exp(-TAU*h/R),x=nh();l+=k1*(x-l);u+=k2*(x-u);a[i]+=(u-l)*v*e*(1-Math.exp(-j/(len*R)))}return o},
 // họng: xung thanh quản qua hai khoang cộng hưởng, có rung gằn
 hong(t,d,f0,f1,F,{v=.5,gan=0,rung=28,hoi=.15,uot=0,sat=0}={}){const m=d*R|0,b=t*R|0;let p=0,q=[0,0,0,0,0,0],w=0;for(let j=0;j<m&&b+j<n;j++){const u=j/m,env=Math.min(1,u*14)*Math.pow(1-u,.7);let f=f0+(f1-f0)*u;f*=1+Math.sin(TAU*j/R*6.3)*.03;w+=TAU*rung/R;const g=1-gan*(.5+.5*Math.sin(w));p+=f/R;const saw=2*(p%1)-1;let x=(saw*.8+(saw>.6?.5:0))*g+nh()*hoi;if(uot)x*=1+.7*Math.sin(TAU*j/R*(13+9*Math.sin(j/R*21)))*uot;
   let y=0;for(let k=0;k<3;k++){const fr=F[k]*(k===0?1+.35*Math.sin(Math.PI*u):1),r=Math.exp(-Math.PI*(70+fr*.09)/R),c1=2*r*Math.cos(TAU*fr/R);const z=x*(1-r)*1.9+c1*q[k*2]-r*r*q[k*2+1];q[k*2+1]=q[k*2];q[k*2]=z;y+=z*[1,.7,.35][k]}
   if(sat)y=y*(1-sat)+y*Math.sin(TAU*sat*310*j/R)*sat*1.6;a[b+j]+=Math.tanh(y*1.5)*v*env}return o}};return o}
const K={
 cam:()=>may(.16).xao(0,900,7000,.018,.5).xao(.03,500,3600,.03,.28,.012),
 tha:()=>may(.12).xao(0,700,5200,.02,.4),
 dat:()=>may(.7).keu(0,92,.075,.85,.45).xao(0,200,2600,.02,.9).keu(.003,317,.05,.28).keu(.006,1210,.09,.1).xao(.03,1800,8000,.09,.16),
 dich:()=>may(.7).xao(0,150,900,.16,.8,.05).keu(.02,130,.1,.5,-.9,.03).keu(.12,210,.07,.32,-.8,.02).keu(.21,290,.06,.24,-.7,.015),
 lua:()=>may(.8).xao(0,300,1500,.2,1,.06,3).xao(.1,2500,9000,.05,.2).xao(.21,2500,9000,.03,.16),
 muc:()=>may(.6).xao(0,250,2400,.05,.9,.008).keu(.01,170,.06,.4,.6).xao(.12,900,5000,.04,.2),
 vut:()=>may(.34).xao(0,350,1100,.09,.95,.05,4),
 trung:()=>may(.6).xao(0,120,5200,.022,1.25).keu(0,78,.085,1,.5).keu(.002,233,.045,.4,.3).xao(.018,700,3600,.06,.35),
 nang:()=>may(.9).xao(0,90,4600,.04,1.35).keu(0,54,.16,1.1,.4).keu(.003,181,.07,.45,.3).xao(.03,400,2400,.13,.42).keu(.02,847,.12,.09),
 vo:()=>may(.8).xao(0,900,7000,.03,.9).keu(.01,1460,.05,.16).keu(.05,1130,.06,.14).keu(.1,1710,.05,.1).xao(.06,1300,8000,.12,.28).keu(0,110,.08,.5,.5),
 bang:()=>may(1).xao(0,2600,9500,.07,.5,.01).keu(.01,2093,.2,.13).keu(.05,2637,.18,.11).keu(.09,3136,.22,.1).keu(.14,3951,.2,.07).xao(.12,3000,9000,.12,.18,.03),
 bay:()=>may(.7).keu(0,640,.03,.4).xao(0,500,5000,.012,1.2).keu(.05,410,.05,.55).xao(.05,300,4200,.018,1.3).keu(.053,1890,.14,.16),
 giap:()=>may(.7).keu(0,523,.15,.32).keu(.002,1244,.17,.2).keu(.004,2210,.11,.12).xao(0,1500,7000,.01,.6),
 hoi:()=>may(.7).keu(0,330,.13,.26,0,.02).keu(.09,440,.13,.24,0,.02).keu(.18,554,.18,.22,0,.02),
 giay:()=>may(.26).xao(0,1100,6500,.05,.5,.02,1.7),
 can:()=>may(.5).keu(0,196,.05,.7,.2).xao(0,300,2800,.014,1.1).keu(.075,132,.08,.7,.3).xao(.075,200,2000,.02,.9).keu(.08,985,.09,.12),
 phim:()=>{const m=may(1);for(let i=0;i<9;i++)m.xao(i*.045,900,5200,.006,.8).keu(i*.045,720+i*28,.008,.16);return m.keu(.42,392,.16,.3).keu(.42,587,.16,.24).keu(.42,784,.2,.2)},
 dien:()=>may(.4).keu(0,980,.05,.2,-.4).xao(0,2500,8500,.02,.3),
 xu:()=>may(.7).keu(0,1660,.06,.26).keu(.07,2217,.17,.26).xao(0,3000,9000,.008,.4),
 nap:()=>may(.9).keu(0,240,.04,.6,.2).xao(0,300,3000,.012,1.1).xao(.05,1400,8500,.17,.5,.02).keu(.06,870,.07,.12),
 mobe:()=>may(1.5).keu(0,64,.12,.9,.3).xao(0,200,3000,.03,1).xao(.04,900,7500,.3,.62,.05,.4).xao(.12,120,900,.35,.6,.08).keu(.3,190,.06,.2,-.8,.02).keu(.42,240,.06,.18,-.8,.02),
 rua:()=>may(1.1).xao(0,300,1400,.28,.5,.12).keu(.3,240,.05,.2,-.8).keu(.45,300,.05,.18,-.8).xao(.75,1200,6500,.03,.6),
 hoi1:()=>may(1.4).keu(0,49,.4,.9,.1).keu(.004,98,.28,.4).xao(0,90,1700,.08,.9).keu(.01,739,.4,.05),
 gam:()=>may(1.7).hong(0,1.45,62,118,[420,980,2300],{v:.95,gan:.72,rung:24,hoi:.5}).hong(.05,1.3,93,170,[620,1300,2600],{v:.4,gan:.5,rung:31,hoi:.3}).xao(.1,200,1500,.4,.35,.2),
 thang:()=>may(2.2).keu(0,196,.5,.4).keu(.16,294,.5,.36).keu(.32,392,.6,.34).keu(.5,587,.8,.3).keu(.5,98,.6,.6).xao(.5,1500,8000,.25,.22),
 thua:()=>may(2.2).keu(0,220,.4,.42).keu(.28,207,.4,.4).keu(.58,146,.8,.5,.12).keu(.58,73,.8,.6,.1)
};
// Mỗi dị thể một giọng: [kiểu, cao độ]. Con nhỏ kêu cao, con to kêu trầm.
const GIONG={cho:(m,f)=>m.hong(0,.17,f*1.5,f,[640,1350,2600],{gan:.5,rung:44,hoi:.35,v:.8}).hong(.2,.34,f*1.2,f*.7,[520,1100,2500],{gan:.65,rung:30,hoi:.3,v:.7}),
 cua:(m,f)=>{for(const t of [0,.09,.15,.29])m.keu(t,f*7,.022,.42,.1).xao(t,700,4200,.008,.9).keu(t+.002,f*13,.03,.16);return m.hong(.3,.3,f*1.4,f,[380,1700,3000],{gan:.8,rung:52,v:.5,sat:.3})},
 sua:(m,f)=>m.hong(0,.62,f,f*1.35,[330,820,2100],{uot:1,hoi:.2,v:.8}).keu(.1,f*2.1,.05,.24,-.8,.01).keu(.27,f*2.7,.05,.2,-.8,.01),
 doi:(m,f)=>{for(let i=0;i<6;i++)m.xao(i*.055,250,1500,.016,.75,.006);return m.hong(.06,.36,f*3.4,f*2.2,[1500,2900,4300],{gan:.3,rung:60,hoi:.4,v:.55})},
 hop:(m,f)=>m.keu(0,f*1.5,.07,.5,.2).xao(0,300,2600,.015,.8).hong(.07,.42,f*.95,f*.8,[460,900,2500],{gan:.45,rung:21,sat:.32,v:.85}),
 xe:(m,f)=>m.hong(0,.95,f*.5,f*1.7,[240,760,1900],{gan:.85,rung:37,hoi:.6,v:1}).xao(.62,900,5000,.07,.35,.03),
 ret:(m,f)=>{for(let i=0;i<13;i++)m.xao(i*.032,1600,7600,.006,.5+.03*i);return m.hong(.24,.5,f*1.3,f*.8,[700,1900,3300],{gan:.75,rung:55,hoi:.7,v:.7})},
 ca:(m,f)=>m.hong(0,.7,f*.75,f*.55,[260,620,1700],{uot:.8,gan:.5,rung:17,hoi:.35,v:1}).xao(.42,200,1300,.09,.5,.02),
 meo:(m,f)=>m.hong(0,.62,f*2.2,f*1.3,[900,1500,3100],{gan:.25,rung:35,hoi:.2,v:.7}),
 mat:(m,f)=>m.keu(0,f*.9,.4,.4,0,.09).keu(.01,f*1.36,.36,.26,0,.12).keu(.02,f*2.71,.3,.12,.02,.15).hong(.1,.6,f*.5,f*.48,[300,700,1600],{v:.45,gan:.2,rung:9}),
 loa:(m,f)=>m.xao(0,900,3600,.05,.6,.01).hong(.08,.2,f*1.7,f*1.7,[800,1700,2600],{sat:.55,v:.8,hoi:.3}).hong(.32,.34,f*2,f*1.4,[800,1700,2600],{sat:.55,v:.8,hoi:.3})};
const LOAI={pounce:['cho',150],'foe-vo':['cho',118],'ho-kim-giay':['cho',82],'cua-kim-sat':['cua',120],rac81:['cua',150],'foe-mai':['cua',90],'banh-mi-rang':['cua',185],hut81:['cua',138],'ma-lon':['sua',220],bao:['sua',185],'foe-nhieu':['sua',150],'ma-ao-mua':['sua',112],loc:['ca',150],tre:['ca',112],boss:['ca',66],bat:['doi',170],dieu81:['doi',145],guong:['doi',105],cot:['hop',118],ren81:['hop',92],'com-suon-quy':['hop',104],'xe-may-quy':['xe',78],ret:['ret',120],hoa:['ret',88],'foe-kim':['ret',170],meo:['meo',160],nhan:['mat',150],'tay-troi':['mat',98],loa81:['loa',150],song:['loa',185]};
const AM={};
function dem(id,f){if(!kho.has(id)){const a=f().a;let m=0;for(const x of a)m=Math.max(m,Math.abs(x));const b=c.createBuffer(1,a.length,R);let e=0;for(const x of a)e+=x*x;const k=id[0]==='g'&&GIONG[LOAI[id.slice(1)]?.[0]]?Math.min(.9/m,.19/Math.sqrt(e/a.length)):.85/Math.max(.85,m);for(let i=0;i<a.length;i++)a[i]*=k;b.copyToChannel(a,0);kho.set(id,b)}return kho.get(id)}
function phat(b,v,toc,lech){const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=toc;g.gain.value=v;let z=g;if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.7,Math.min(.7,lech));g.connect(p);z=p}s.connect(g);z.connect(ra);s.start()}
function mo(){if(!c){const A=G.AudioContext||G.webkitAudioContext;if(!A)return;c=new A();ra=c.createDynamicsCompressor();ra.threshold.value=-13;ra.ratio.value=5;const g=c.createGain();g.gain.value=.62;ra.connect(g);g.connect(c.destination)}if(c.state!=='running')c.resume().catch(()=>{});if(muon&&(!dang||dang.paused))nhac(muon)}
const keu=(k,{v=.7,lech=0,toc=1}={})=>{if(!c||!bat.tieng||c.state!=='running'||!K[k])return;AM[k]=(AM[k]||0)+1;try{phat(dem(k,K[k]),v,toc*(.96+Math.random()*.08),lech)}catch{}};
// dang: ra | danh | chet. Cùng một giọng, khác độ cao và độ dài
const giong=(id,dang_='ra',lech=0)=>{const g=LOAI[id];if(!c||!g||!bat.tieng||c.state!=='running')return;AM['giong:'+id]=(AM['giong:'+id]||0)+1;try{phat(dem('g'+id,()=>GIONG[g[0]](may(1.05),g[1])),dang_==='chet'?.5:.62,{ra:1,danh:1.17,chet:.72}[dang_]*(.97+Math.random()*.06),lech)}catch{}};
// ── nhạc: một dòng, đổi bài thì mờ dần sang nhau
let dang=null,muon='',hen=0;const MUC={'xac-intro':.5};
function nhac(id){muon=id;if(!bat.nhac){dang?.pause();return}if(dang&&dang.id_===id){if(dang.paused)dang.play().catch(()=>{});return}
 const cu=dang,a=nen_[id]??=Object.assign(new Audio((G.TBC_NHAC||{})[id]||'asset/nhac/'+id+'.mp3'),{loop:true,id_:id});a.volume=0;a.play().then(()=>{if(muon!==id){a.pause();return}dang=a;clearInterval(hen);let t=0;const dich=MUC[id]||.36,v0=cu?cu.volume:0;hen=setInterval(()=>{t=Math.min(1,t+.07);a.volume=dich*t;if(cu&&cu!==a)cu.volume=v0*(1-t);if(t===1){clearInterval(hen);if(cu&&cu!==a){cu.pause();cu.currentTime=0}}},50)}).catch(()=>{})}
const cai=x=>{bat={...bat,...x};if(!bat.nhac)dang?.pause();else if(muon)nhac(muon)};
if(G.document)G.document.addEventListener('visibilitychange',()=>{if(G.document.hidden)dang?.pause();else if(bat.nhac&&dang)dang.play().catch(()=>{})});
G.TBC=G.TBC||{};G.TBC.TIENG={mo,keu,giong,nhac,cai,dem:AM,trangThai:()=>({muon,phat:dang&&!dang.paused?dang.id_:'',ctx:c?.state}),_may:may,_K:K,_G:GIONG,_L:LOAI};
})(globalThis);
