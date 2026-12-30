/* ĐẤU Ủ DỊ THỂ · luật thuần. Trạng thái là JSON, không đụng màn hình, không Math.random.
   di(s,a) → {s,e}: trạng thái MỚI và danh sách sự kiện để diễn. Hạt giống giống nhau thì trận giống nhau.
   Bước: 'u' (ủ) → 'can' (can thiệp) → tự mở bể, tự đánh → vòng sau. */
(G=>{'use strict';const {THE,HE,KHAC,VAI,NGUOI,DANG}=G.TBC;
const LUAT={on:12,o:3,vong:3,dich:[5,7,9],giu:2,tay:5,rut:3,tayMax:8,lan:{u:3,can:2},nhip:8,giuOng:1};
const chep=x=>JSON.parse(JSON.stringify(x));
function rnd(s){let t=s.hat=(s.hat+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
const tron=(s,a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(s)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function taoTran(A,B,hat){const s={v:2,hat:hat|0,u:0,vong:1,buoc:'u',den:0,dau:0,hien:null,xong:null,lich:[],ben:[]};
 for(const bo of [A,B])s.ben.push({nguoi:bo.nguoi,dang:bo.dang,on:LUAT.on,dich:LUAT.dich[0],he:NGUOI[bo.nguoi].he,bai:tron(s,[...bo.la]),tay:[],o:[null,null,null],bao:null,vao:null,moc:0,hoSo:[],hoa:false,chieu:false,doi:false,lan:0,chot:false,giu:[]});
 s.dau=s.den=rnd(s)<.5?0:1;for(const b of [0,1])rut(s,b,LUAT.tay,[]);
 // tay đầu luôn có ít nhất hai dị thể rẻ để ủ được ngay
 const re=id=>THE[id].loai==='di'&&THE[id].phi<=3;for(const B of s.ben)for(let k=0;k<2&&B.tay.filter(q=>re(q.id)).length<2;k++){const i=B.bai.findIndex(re),j=B.tay.findIndex(q=>!re(q.id));if(i<0||j<0)break;[B.bai[i],B.tay[j].id]=[B.tay[j].id,B.bai[i]]}
 return s}
function rut(s,b,n,e){const B=s.ben[b];for(let i=0;i<n;i++){if(!B.bai.length||B.tay.length>=LUAT.tayMax){e.push({k:'day',b});break}const q={u:++s.u,id:B.bai.pop()};B.tay.push(q);e.push({k:'rut',b,...q})}}
const moc=(s,b,n,e)=>{const B=s.ben[b];if(B.hoa)return;B.moc=Math.min(NGUOI[B.nguoi].can,B.moc+n);e.push({k:'moc',b})};
function mat(s,b,n,e,ly=''){const B=s.ben[b];B.on=Math.max(0,B.on-n);e.push({k:'mat',b,n,ly});if(B.nguoi==='duy')moc(s,b,n,e)}
const con=(s,b)=>s.ben[b].o.map((u,o)=>u&&{u,o}).filter(Boolean);
const heDich=(s,b)=>s.hien==='mua-pha-le'?'tinh':s.ben[b].he;
/* độ chín sẽ có lúc mở bể nếu không ai làm gì thêm */
function duKien(s,b,o){const u=s.ben[b].o[o];return u?Math.max(0,u.chin+1+(heDich(s,b)===THE[u.id].he?1:0)+(s.hien==='phong-toi'?1:0)-(u.lanh?1:0)):0}
const bac=(id,chin)=>chin<THE[id].u?0:chin>=THE[id].u+2?2:1; // 0 non · 1 chín · 2 biến dị
function so(s,b,u,chin=u.chin){const t=THE[u.id],k=bac(u.id,chin),bien=HE[heDich(s,b)].bien;return {bac:k,suc:Math.max(0,(k?t.suc:Math.ceil(t.suc/2))+(k===2?2:0)+u.suc),ben:Math.max(1,(k?t.ben:Math.ceil(t.ben/2))+(k===2?2:0)+u.ben),nang:k?[...t.nang,...(k===2&&!t.nang.includes(bien)?[bien]:[])]:[]}}
function lamLanh(s,b,o,e){const u=s.ben[b].o[o];if(!u||u.lanh)return;if(u.che){e.push({k:'chan',d:{b,o}});return}u.lanh=1;e.push({k:'lanh',d:{b,o}});const k=1-b;if(s.ben[k].nguoi==='linh')moc(s,k,1,e)}
const manh=(s,b)=>con(s,b).sort((x,y)=>THE[y.u.id].suc+y.u.suc-THE[x.u.id].suc-x.u.suc||x.o-y.o)[0],chinNhat=(s,b)=>con(s,b).sort((x,y)=>y.u.chin-x.u.chin||x.o-y.o)[0];
const cham=(s,b,o,n,e)=>{const u=s.ben[b].o[o];if(u.che){e.push({k:'chan',d:{b,o}});return}u.chin-=n;e.push({k:'chin',d:{b,o},n:-n})};
const moi=(s,id)=>({u:++s.u,id,chin:0,suc:0,ben:0,lanh:0,che:0,nuoi:0});
function phep(s,b,L,d,e){const B=s.ben[b],k=1-b,u=d&&s.ben[d.b].o[d.o],tang=(b,o,a,c)=>{const u=s.ben[b].o[o];u.suc+=a;u.ben+=c;e.push({k:'tang',d:{b,o},a,c})};
 for(const [p,n,m,x] of L)switch(p){
  case'ben':tang(d.b,d.o,0,n);break;case'suc':tang(d.b,d.o,n,0);break;
  case'chin':u.chin+=n;e.push({k:'chin',d,n});break;case'chin-het':con(s,b).forEach(({u,o})=>{u.chin+=n;e.push({k:'chin',d:{b,o},n})});break;
  case'suc-het':con(s,b).forEach(({o})=>tang(b,o,n,0));break;case'ben-het':con(s,b).forEach(({o})=>tang(b,o,0,n));break;
  case'mat':mat(s,b,n,e,'tự trả');break;case'rut':rut(s,b,n,e);break;
  case'go':if(s.ben[k].bao){const id=s.ben[k].bao;s.ben[k].bao=null;e.push({k:'go',b:k,id})}break;case'dichdich':s.ben[k].he=n;e.push({k:'dich',b:k,he:n});break;
  case'cham-het':con(s,k).forEach(({o})=>cham(s,k,o,n,e));break;case'lanh':lamLanh(s,d.b,d.o,e);break;case'lanh-het':con(s,k).forEach(({o})=>lamLanh(s,k,o,e));break;
  case'vo':if(u.che)e.push({k:'chan',d});else tang(d.b,d.o,0,-(u.lanh?n+2:n));break;case'dot':con(s,k).forEach(({u,o})=>u.lanh&&tang(k,o,0,-n));break;
  case'che':u.che=1;e.push({k:'che',d});break;case'che-het':con(s,b).forEach(({u,o})=>{u.che=1;e.push({k:'che',d:{b,o}})});break;
  case'dao':{if(u.che){e.push({k:'chan',d});break}const O=s.ben[d.b].o,j=(d.o+1)%3;[O[d.o],O[j]]=[O[j],O[d.o]];e.push({k:'dao',b:d.b,o:d.o,j});break}
  case'sao':{const j=B.o.indexOf(null);B.o[j]=moi(s,u.id);e.push({k:'uom',d:{b,o:j},u:B.o[j].u,id:u.id,sao:1});break}
  case'vao':B.vao={id:'*'+B.dang,suc:n,ben:m,nang:x?[x]:[]};e.push({k:'vao',b});break;
  case'>mat':mat(s,k,n,e,'dính bảo hộ');break;case'>cham':{const c=chinNhat(s,k);if(c)cham(s,k,c.o,n,e);break}case'>lanh':{const c=manh(s,k);if(c)lamLanh(s,k,c.o,e);break}
 }}
/* mọi hành động hợp lệ của bên đang tới lượt */
function hopLe(s){if(s.xong!=null)return [];const b=s.den,B=s.ben[b],A=[{k:'thoi'}];if(B.chot)return [];if(B.lan>=LUAT.lan[s.buoc])return A;const M=con(s,b),D=con(s,1-b);
 if(s.buoc==='u'){for(const q of B.tay)if(THE[q.id].loai==='di'&&THE[q.id].phi<=B.dich)for(let o=0;o<3;o++)if(!B.o[o])A.push({k:'u',u:q.u,o});
  if(B.dich>=1){for(const {u,o} of M)if(!u.nuoi)A.push({k:'nuoi',o});if(!B.doi)for(const he in HE)if(he!==B.he)A.push({k:'dich',he})}}
 else{for(const q of B.tay){const t=THE[q.id];if(t.loai==='di'||t.phi>B.dich||t.loai==='bay'&&B.bao||t.loai==='hien'&&s.hien||t.id==='chup-chong'&&!B.o.includes(null)||(t.id==='pha-gi'||t.pha&&!t.dich)&&!D.length||(t.id==='xe-thit'||t.id==='doi-mau')&&B.on<=1)continue;
   if(t.dich)for(const {o} of t.dich==='minh'?M:D)A.push({k:'la',u:q.u,dich:{b:t.dich==='minh'?b:1-b,o}});else A.push({k:'la',u:q.u})}
  const c=NGUOI[B.nguoi].chieu;if(!B.chieu&&c.phi<=B.dich&&!(B.nguoi==='duy'&&B.on<=1)){if(c.dich)for(const {o} of c.dich==='minh'?M:D)A.push({k:'chieu',dich:{b:c.dich==='minh'?b:1-b,o}});else A.push({k:'chieu'})}
  if(!B.hoa&&B.moc>=NGUOI[B.nguoi].can&&B.dich>=DANG[B.dang].phi&&!(B.dang==='qua-tai'&&B.on<=1))A.push({k:'hoa'})}
 return A}
const giong=(a,b)=>a.k===b.k&&a.u===b.u&&a.o===b.o&&a.he===b.he&&(a.dich?!!b.dich&&a.dich.b===b.dich.b&&a.dich.o===b.dich.o:!b.dich);
function hoSoMoi(s,id,e){for(const b of [0,1]){const B=s.ben[b];if(!B.hoSo.includes(id)){B.hoSo.push(id);if(B.nguoi==='dung')moc(s,b,1,e)}}}
/* phá rối đụng bảo hộ thì hỏng, bảo hộ nổ rồi hết */
function biChan(s,b,e){const k=1-b,K=s.ben[k];if(!K.bao)return false;const id=K.bao;K.bao=null;e.push({k:'sap',b:k,id});phep(s,k,THE[id].lam.slice(1),null,e);return true}
function di(s0,a,{chup=false}={}){const s=chep(s0),e=[];if(!hopLe(s).some(x=>giong(x,a)))throw Error('Không hợp lệ: '+JSON.stringify(a));if(chup)e.push=x=>{x.s=chep(s);return Array.prototype.push.call(e,x)};
 const b=s.den,B=s.ben[b],lay=u=>B.tay.splice(B.tay.findIndex(q=>q.u===u),1)[0].id;
 if(a.k!=='thoi')B.lan++;
 switch(a.k){
  case'u':{const id=lay(a.u);B.dich-=THE[id].phi;e.push({k:'choi',b,id});const u=B.o[a.o]=moi(s,id);e.push({k:'uom',d:{b,o:a.o},u:u.u,id});hoSoMoi(s,id,e);break}
  case'nuoi':B.dich--;B.o[a.o].nuoi=1;B.o[a.o].chin++;e.push({k:'nuoi',d:{b,o:a.o}});break;
  case'dich':B.dich--;B.doi=true;B.he=a.he;e.push({k:'dich',b,he:a.he});break;
  case'la':{const id=lay(a.u),t=THE[id];B.dich-=t.phi;e.push({k:'choi',b,id,dich:a.dich});if(t.pha&&biChan(s,b,e))break;if(t.loai==='bay'){B.bao=id;e.push({k:'bao',b});break}if(t.loai==='hien'){s.hien=id;e.push({k:'hien',id});break}phep(s,b,t.lam,a.dich,e);break}
  case'chieu':{const c=NGUOI[B.nguoi].chieu;B.dich-=c.phi;B.chieu=true;e.push({k:'chieu',b,dich:a.dich});if(c.pha&&biChan(s,b,e))break;phep(s,b,c.lam,a.dich,e);break}
  case'hoa':B.dich-=DANG[B.dang].phi;B.hoa=true;B.moc=0;e.push({k:'hoa',b,dang:B.dang});phep(s,b,DANG[B.dang].lam,null,e);break;
  case'thoi':B.chot=true;B.giu=s.buoc==='can'?[...new Set(a.giu||[])].filter(o=>B.o[o]).slice(0,con(s,b).length>1||B.vao?LUAT.giuOng:0):[];e.push({k:'thoi',b});break}
 if(s.buoc==='u'&&a.k!=='thoi'&&B.lan>=LUAT.lan.u)B.chot=true;
 if(s.ben.some(x=>x.on<=0)){ket(s,e);return {s,e}}
 if(s.ben.every(x=>x.chot)){if(s.buoc==='u'){s.buoc='can';s.den=1-s.dau;for(const x of s.ben){x.lan=0;x.chot=false}e.push({k:'buoc',buoc:'can'});e.push({k:'luot',b:s.den})}else moBe(s,e)}
 else if(!s.ben[1-b].chot){s.den=1-b;e.push({k:'luot',b:s.den})}
 return {s,e}}

/* ── Xổng: dựng sân từ hai bể rồi tự đánh. Tách riêng để bot thử được mà không cần diễn. */
function dungSan(s,giu){const san=[];
 for(const b of [0,1]){const B=s.ben[b],R=con(s,b).filter(({o})=>!giu[b].includes(o)).map(({u,o})=>{const c=duKien(s,b,o);return {u:u.u,id:u.id,b,o,he:THE[u.id].he,vai:THE[u.id].vai,...so(s,b,u,c),chin:c,lanh:u.lanh,che:u.che,ly:[]}}),loa=R.filter(y=>y.nang.includes('loa'));
  for(const x of R){for(const y of R)if(Math.abs(y.o-x.o)===1){if(y.he===x.he){x.ben++;x.ly.push('dong:'+y.u)}if(y.vai==='do_'){x.suc++;x.ly.push('do:'+y.u)}if(y.nang.includes('ren')){x.ben+=2;x.ly.push('ren:'+y.u)}if(y.vai==='chan'&&(x.vai==='xa'||x.vai==='do_')){(x.nup??=[]).push(y.u);x.ly.push('nup:'+y.u)}if(y.vai==='vo'&&x.vai==='vo'){x.cap=1;x.ly.push('cap:'+y.u)}}
   x.suc+=loa.filter(y=>y!==x).length}
  if(B.vao)R.push({u:-1-b,id:B.vao.id,b,o:3,he:NGUOI[B.nguoi].he,vai:'vo',suc:B.vao.suc,ben:B.vao.ben,nang:[...B.vao.nang],bac:1,chin:0,ly:[]});san.push(...R)}
 for(const x of san){if(s.hien==='dem-ri-mau'){x.suc+=2;x.ben=Math.max(1,x.ben-1)}if(s.hien==='mua-pha-le'&&x.lanh)x.ben=Math.max(1,x.ben-2);x.max=x.ben;x.kho=(x.che?1:0)+(x.nang.includes('li')?1:0);x.nghi=x.lanh?1:0}
 return san}
function giaoChien(san,dau,e=[]){const song=b=>san.filter(x=>x.b===b&&x.ben>0),kq={gay:{},do:{},giet:{}};let uSinh=-10;
 const gan=(x,L)=>L.slice().sort((p,q)=>Math.abs(p.o-x.o)-Math.abs(q.o-x.o)||p.o-q.o)[0];
 function chet(x){e.push({k:'chet',u:x.u,b:x.b,o:x.o,id:x.id});for(const y of san)if(y.ben>0&&y.nang.includes('an')){y.suc++;y.ben++;y.max++;e.push({k:'lon',u:y.u,a:1,c:1})}
  if(x.nang.includes('no')){const y=gan(x,song(1-x.b));if(y){e.push({k:'no',u:x.u,den:y.u});trung(y,2,x,'no')}}
  if(x.nang.includes('sinh')){const y={u:uSinh--,id:x.id,b:x.b,o:x.o,he:x.he,vai:'lu',suc:2,ben:2,max:2,nang:[],bac:0,chin:0,kho:0,nghi:1,ly:[],con:1};san.push(y);e.push({k:'sinh',u:y.u,b:y.b,o:y.o,id:y.id})}}
 function trung(y,n,x,ly){if(y.ben<=0)return 0;if(y.kho>0){y.kho--;e.push({k:'do',u:y.u});return 0}y.ben-=n;kq.gay[x.u]=(kq.gay[x.u]||0)+n;kq.do[y.u]=(kq.do[y.u]||0)+n;e.push({k:'trung',u:y.u,n,tu:x.u,ly});if(y.ben<=0){kq.giet[x.u]=(kq.giet[x.u]||0)+1;chet(y)}return n}
 function chonDich(x){let L=song(1-x.b);if(!L.length)return null;if(!x.nang.includes('bay')){const C=L.filter(y=>y.vai==='chan');if(C.length)return gan(x,C);const T=L.filter(y=>!y.nup?.some(u=>san.some(z=>z.u===u&&z.ben>0)));if(T.length)L=T}
  return x.vai==='vo'?L.slice().sort((p,q)=>p.ben-q.ben||p.o-q.o)[0]:x.vai==='xa'?L.slice().sort((p,q)=>q.suc-p.suc||p.o-q.o)[0]:gan(x,L)}
 // mở bể: Bóng soi trước, Nuốt sau
 for(const x of san)if(x.nang.includes('bong')){const m=Math.max(0,...san.filter(y=>y!==x).map(y=>y.suc));if(m>x.suc){e.push({k:'lon',u:x.u,a:m-x.suc,c:0});x.suc=m}}
 for(const x of san.slice())if(x.ben>0&&x.nang.includes('nuot')){const y=song(1-x.b).filter(y=>!y.bac&&!y.kho).sort((p,q)=>p.ben-q.ben||p.o-q.o)[0];if(y){e.push({k:'nuot',u:x.u,den:y.u});y.ben=0;kq.giet[x.u]=1;e.push({k:'chet',u:y.u,b:y.b,o:y.o,id:y.id,nuot:1})}}
 let nhip=0;while(nhip<LUAT.nhip&&song(0).length&&song(1).length){nhip++;e.push({k:'nhip',n:nhip});
  const L=san.filter(x=>x.ben>0).sort((p,q)=>VAI[q.vai][2]-VAI[p.vai][2]||(p.b===dau?0:1)-(q.b===dau?0:1)||p.o-q.o);
  for(const x of L){if(x.ben<=0||!song(1-x.b).length)continue;if(x.nghi){x.nghi--;e.push({k:'lo',u:x.u,ly:x.con?'mới sinh':'lạnh'});continue}
   if(x.vai==='do_'){const y=song(x.b).filter(y=>y!==x&&y.ben<y.max).sort((p,q)=>(p.ben-p.max)-(q.ben-q.max)||p.o-q.o)[0];if(y){const n=Math.min(Math.max(1,Math.ceil(x.suc/2)),y.max-y.ben);y.ben+=n;e.push({k:'va',u:x.u,den:y.u,n});continue}}
   for(let p=0;p<(x.vai==='lu'?2:1);p++){const y=x.ben>0&&chonDich(x);if(!y)break;let n=x.vai==='lu'?Math.ceil(x.suc/2):x.suc,ly='';if(KHAC[x.he]===y.he){n++;ly='khac'}if(x.cap&&nhip===1)n++;if(x.nang.includes('dap')&&(y.lanh||y.nghi)){n*=2;ly='dap'}
    e.push({k:'danh',u:x.u,den:y.u,n});const g=trung(y,n,x,ly);if(g&&x.nang.includes('hut')&&x.ben>0){const h=Math.min(g,x.max-x.ben);if(h>0){x.ben+=h;e.push({k:'va',u:x.u,den:x.u,n:h})}}if(x.nang.includes('lanh')&&y.ben>0&&!y.rung){y.nghi=1;y.rung=1;y.lanh=1;e.push({k:'rung',u:y.u})}if(y.nang.includes('gai')&&x.ben>0&&x.vai!=='xa')trung(x,1,y,'gai')}}}
 const t=[0,1].map(b=>song(b).reduce((a,x)=>a+x.ben,0));
 return {thang:t[0]===t[1]?null:t[0]>t[1]?0:1,con:[song(0).length,song(1).length],ben:t,nhip,...kq,san}}
/* vài câu nói vì sao: con đánh nhiều nhất, con đỡ nhiều nhất, con bị mở non, biến dị, thả ít hơn */
function viSao(r,san0){const L=[],ten=x=>x.id[0]==='*'?DANG[x.id.slice(1)].ten:THE[x.id].ten,tim=u=>r.san.find(x=>x.u===+u),nhat=o=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0],them=(b,chu)=>L.push({b,chu});
 const thua=r.thang==null?null:1-r.thang,n=[0,1].map(b=>san0.filter(x=>x.b===b).length);if(thua!=null&&n[thua]<n[1-thua])them(thua,`Bên thua thả ít hơn: ${n[thua]} con chọi ${n[1-thua]}.`);
 const non=san0.filter(x=>x.b===thua&&x.bac===0);if(non.length)them(thua,`${non.map(ten).join(', ')} bị mở lúc còn non, chỉ có nửa sức.`);const bd=san0.filter(x=>x.bac===2);if(bd.length)them(bd[0].b,`${bd.map(ten).join(', ')} đã biến dị.`);
 const g=nhat(r.gay);if(g)them(tim(g[0]).b,`${ten(tim(g[0]))} gây nhiều nhất: ${g[1]} sát thương.`);const d=nhat(r.do);if(d&&d[1]>=4)them(tim(d[0]).b,`${ten(tim(d[0]))} hứng ${d[1]} sát thương cho đàn.`);return L.slice(0,4)}
function moBe(s,e){const giu=[s.ben[0].giu,s.ben[1].giu];e.push({k:'khoa',giu});const san=dungSan(s,giu),san0=chep(san);
 for(const b of [0,1])for(const {u,o} of con(s,b)){const n=duKien(s,b,o)-u.chin;u.chin+=n;if(n)e.push({k:'chin',d:{b,o},n,tu:1})}
 e.push({k:'xong',san:san0});const L=[],r=giaoChien(san,1-s.dau,L);for(const x of L)Array.prototype.push.call(e,x);
 const ly=viSao(r,san0);for(const x of r.san)if(x.ben<=0&&x.u>0&&s.ben[x.b].nguoi==='duy')moc(s,x.b,1,e);
 for(const b of [0,1])s.ben[b].o=s.ben[b].o.map((u,o)=>u&&giu[b].includes(o)?u:null);
 const n=r.thang==null?1:s.vong+r.con[r.thang];s.lich.push({vong:s.vong,thang:r.thang,n,con:r.con,ly});e.push({k:'ketvong',thang:r.thang,n,ly,con:r.con});
 if(r.thang==null){mat(s,0,1,e,'hòa vòng');mat(s,1,1,e,'hòa vòng')}else{const t=1-r.thang;mat(s,t,n,e,'thua vòng');for(const {u,o} of con(s,t))if(u.chin>0){u.chin--;e.push({k:'chin',d:{b:t,o},n:-1,ly:'bể rung'})}}
 if(s.vong>=LUAT.vong||s.ben.some(x=>x.on<=0))return ket(s,e);
 s.vong++;s.buoc='u';s.hien=null;s.dau=r.thang==null?1-s.dau:r.thang;s.den=s.dau;
 for(const b of [0,1]){const B=s.ben[b];B.dich=Math.min(B.dich,LUAT.giu)+LUAT.dich[s.vong-1];Object.assign(B,{lan:0,chot:false,giu:[],chieu:false,doi:false,vao:null});for(const u of B.o)if(u)Object.assign(u,{nuoi:0,lanh:0})}
 e.push({k:'vong',n:s.vong});for(const b of [0,1])rut(s,b,LUAT.rut+(r.thang===1-b?1:0),e);e.push({k:'luot',b:s.den})}
function ket(s,e){const [a,b]=s.ben.map(x=>x.on);s.xong=a===b?'hoa':a>b?0:1;e.push({k:'het',thang:s.xong})}
Object.assign(G.TBC,{LUAT,taoTran,di,hopLe,duKien,bac,so,dungSan,giaoChien,chep,giong,con,heDich});
})(globalThis);
