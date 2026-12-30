/* TIÊU BẢN CHIẾN · bộ máy luật. Không đụng DOM, không đụng lưu trữ, không dùng Math.random.
   Trạng thái là JSON thuần: chép được, lưu được, phát lại được từ hạt giống + danh sách hành động.
   Hành động: {k:'la',u,o?,dich?} {k:'danh',o,dich} {k:'chieu',dich?} {k:'hoa'} {k:'than',dich} {k:'het'}
   Đích: {b:0|1,o:0..2} hoặc {b:0|1,mat:true} */
(G=>{'use strict';const {THE,NGUOI,DANG,HE,BAN}=G.TBC;
const L={mau:25,tay:7,o:3,bay:2,dien:8,mo:4,phim:3,hien:4,luotMax:60,sang:10};
const chep=s=>JSON.parse(JSON.stringify(s));
function rnd(s){let t=s.rng=(s.rng+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296}
function xao(s,a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd(s)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const co=(d,k)=>d.kw.includes(k);
const kia=b=>1-b;

function taoTran(boA,boB,seed=1,di=null){
 const s={v:1,rng:seed|0,luot:0,den:0,xong:null,hien:null,uid:1,ben:[]};
 for(const bo of [boA,boB]){const b={nguoi:bo.nguoi,dang:bo.dang,hoa:false,mau:L.mau,giap:0,dien:0,dienMax:0,bai:xao(s,bo.la.slice()),tay:[],o:[null,null,null],bay:[],bo:[],phim:[],moc:0,hoSo:[],chieu:false,than:false,daRa:0,rutBang:false,can:0};s.ben.push(b)}
 s.den=di==null?(rnd(s)<.5?0:1):di;s.dau=s.den;
 for(let i=0;i<L.mo;i++)for(const b of [0,1])rut(s,b,[]);rut(s,kia(s.den),[]);
 const e=[];batDau(s,e);return s}

function rut(s,b,e){const B=s.ben[b];
 if(s.mo){if(B.bai.length){B.bai.pop();B.tay.push({u:s.uid++,id:null})}return}
 // Hết bài: rửa lại chồng đã dùng thành bộ mới, trả 2, 4, 6… Máu (Dũng rửa miễn phí). Không còn gì để rửa thì chỉ mất Máu.
 if(!B.bai.length){B.can++;const n=NGUOI[B.nguoi].ruaLai?0:B.can*2;B.bai=xao(s,B.bo);B.bo=[];e.push({k:'can',b,n,la:B.bai.length});mat(s,b,n,e);if(!B.bai.length||B.mau<=0)return}
 const id=B.bai.pop(),la={u:s.uid++,id};
 if(B.tay.length>=L.tay){B.bo.push(id);e.push({k:'tran',b,id});return}
 B.tay.push(la);e.push({k:'rut',b,u:la.u,id})}
function moc(s,b,n,e){const B=s.ben[b];if(B.hoa)return;const c=B.moc;B.moc=Math.min(9,c+n);if(B.moc!==c)e.push({k:'moc',b,n:B.moc-c})}
function mat(s,b,n,e,tu=false){const B=s.ben[b];if(n<=0||s.xong!=null)return;
 if(B.giap&&!tu){const g=Math.min(B.giap,n);B.giap-=g;n-=g;if(g)e.push({k:'giap',b,n:-g})}
 if(n>0){B.mau-=n;e.push({k:'mat',b,n})}
 if(tu&&NGUOI[B.nguoi].he==='mau'&&n>0)moc(s,b,1,e)}
function hoi(s,b,n,e){const B=s.ben[b],c=B.mau;B.mau=Math.min(L.mau,c+n);if(B.mau>c)e.push({k:'hoi',b,n:B.mau-c})}
const lay=(s,d)=>d&&d.o!=null?s.ben[d.b].o[d.o]:null;
const sucCua=(s,u)=>Math.max(0,u.suc+(s.hien?.id==='dem-ri-mau'?1:0));
function thuong(s,d,n,e){const u=lay(s,d);if(!u||n<=0)return 0;
 if(co(u,'li')){u.kw=u.kw.filter(k=>k!=='li');e.push({k:'chan',d,u:u.u});return 0}
 u.ben-=n;e.push({k:'st',d,u:u.u,n});return n}
function bang(s,d,e){const u=lay(s,d);if(!u||u.ben<=0)return;const moi=!u.bang;u.bang=2;if(!moi)return;e.push({k:'bang',d,u:u.u});
 const b=kia(d.b),B=s.ben[b];if(B.nguoi==='linh')moc(s,b,1,e);
 if(!B.rutBang&&B.o.some(x=>x&&x.ben>0&&THE[x.id].nghe==='bang')){B.rutBang=true;rut(s,b,e)}}
function tang(s,d,a,c,e){const u=lay(s,d);if(!u)return;u.suc+=a;u.ben+=c;u.max+=c;e.push({k:'tang',d,u:u.u,a,c})}

function don(s,e){for(let v=0;v<40;v++){const ch=[];
  for(const b of [s.den,kia(s.den)])s.ben[b].o.forEach((u,o)=>{if(u&&u.ben<=0)ch.push([b,o,u])});
  if(!ch.length)break;
  for(const [b,o,u] of ch){s.ben[b].o[o]=null;if(!u.phu)s.ben[b].bo.push(u.id);e.push({k:'chet',d:{b,o},u:u.u,id:u.id})}
  for(const [b,o,u] of ch){for(const x of [0,1]){if(s.ben[x].nguoi==='duy')moc(s,x,1,e);s.ben[x].o.forEach((h,i)=>{if(h&&h.ben>0&&THE[h.id].nghe==='chet')tang(s,{b:x,o:i},1,1,e)})}
   if(THE[u.id].chet&&!u.phu)lam(s,b,THE[u.id].chet,{b,o},null,e)}}
 ket(s,e)}
function ket(s,e){if(s.xong!=null)return;const a=s.ben[0].mau<=0,b=s.ben[1].mau<=0;if(a||b){s.xong=a&&b?'hoa':a?1:0;e.push({k:'xong',thang:s.xong})}}
function hoSo(s,id,e){for(const b of [0,1]){const B=s.ben[b];if(B.nguoi==='dung'&&!B.hoSo.includes(id)){B.hoSo.push(id);moc(s,b,1,e)}}}
function dat(s,b,o,id,e,phu,goc){const t=THE[id],u={u:s.uid++,id,suc:t.suc,ben:t.ben,max:t.ben,kw:(t.kw||[]).slice(),bang:0,nghi:!(t.kw||[]).includes('vo'),danh:false,phu:!!phu};
 Object.assign(u,goc||{});s.ben[b].o[o]=u;e.push({k:'ra',d:{b,o},u:u.u,id,phu:!!phu});hoSo(s,id,e);
 s.ben[b].o.forEach((h,i)=>{if(h&&h!==u&&THE[h.id].nghe==='ra')tang(s,{b,o},1,0,e)});return u}

/* chạy danh sách hiệu ứng. b: bên ra lệnh, tu: ô phát ra (nếu có), d: đích đã chọn */
function lam(s,b,ds,tu,d,e,ctx={}){const B=s.ben[b],kb=kia(b),K=s.ben[kb];
 const het=f=>{K.o.forEach((u,o)=>{if(u&&u.ben>0)f({b:kb,o},u)})};
 for(const [m,x,y,z] of ds){if(s.xong!=null)return;switch(m){
  case 'st':{let n=x;if(y==='lieu'&&B.mau<=12)n=z;thuong(s,d,n,e);break}
  case 'st-het':{const n=y==='hoa'&&B.hoa?z:x;het(p=>thuong(s,p,n,e));break}
  case 'st-bang':het((p,u)=>u.bang&&thuong(s,p,x,e));break;
  case 'mat':mat(s,b,x,e,true);break;
  case 'mat-dich':mat(s,kb,x,e);break;
  case 'hoi':hoi(s,b,x,e);break;
  case 'giap':B.giap+=x;e.push({k:'giap',b,n:x});break;
  case 'rut':for(let i=0;i<x&&s.xong==null;i++)rut(s,b,e);break;
  case 'moc':moc(s,b,x,e);break;
  case 'tang':tang(s,d,x,y,e);break;
  case 'tang-het':B.o.forEach((u,o)=>{if(u&&u.ben>0&&!(tu&&tu.b===b&&tu.o===o))tang(s,{b,o},x,y,e)});break;
  case 'ke':for(const o of [tu.o-1,tu.o+1])if(B.o[o])tang(s,{b,o},x,y,e);break;
  case 'ra-bang':B.o.forEach((u,o)=>{if(u&&u.bang){u.bang=0;e.push({k:'tan',d:{b,o},u:u.u})}});break;
  case 'giua':if(B.o[1])tang(s,{b,o:1},x,0,e);break;
  case 'kw':{const u=lay(s,d);if(u&&!co(u,x)){u.kw.push(x);e.push({k:'kw',d,u:u.u,kw:x})}break}
  case 'bang':if(d)bang(s,d,e);break;
  case 'bang-doi':bang(s,{b:kb,o:tu.o},e);break;
  case 'bang-tam':for(const o of [tu.o-1,tu.o,tu.o+1])if(K.o[o])bang(s,{b:kb,o},e);break;
  case 'bang-het':het(p=>bang(s,p,e));break;
  case 'bang-manh':{let p=null,c=-1;het((q,u)=>{const n=sucCua(s,u)*10+u.ben-(u.bang?100:0);if(p==null||n>c){c=n;p=q}});if(p){thuong(s,p,x,e);bang(s,p,e)}break}
  case 'nuot':case 'pha':{const u=lay(s,d);if(u){u.ben=0;e.push({k:'pha',d,u:u.u})}break}
  case 'tra':{const u=lay(s,d);if(u){s.ben[d.b].o[d.o]=null;e.push({k:'tra',d,u:u.u,id:u.id});if(!u.phu){const X=s.ben[d.b];if(X.tay.length<L.tay)X.tay.push({u:s.uid++,id:u.id});else X.bo.push(u.id)}}break}
  case 'chep-ke':{const o=[tu.o-1,tu.o+1].find(o=>o>=0&&o<L.o&&!B.o[o]);if(o!=null)dat(s,b,o,B.o[tu.o].id,e,true,{suc:2,ben:2,max:2});break}
  case 'chep':{const u=lay(s,d),o=B.o.findIndex(q=>!q);if(u&&o>=0)dat(s,b,o,u.id,e,true);break}
  case 'bat-chuoc':{const u=B.o[tu.o];let c=u.suc;for(const X of s.ben)for(const h of X.o)if(h)c=Math.max(c,h.suc);if(c>u.suc)tang(s,tu,c-u.suc,0,e);break}
  case 'vo-phim':if(ctx.phim){B.o[tu.o].nghi=false;e.push({k:'kw',d:tu,u:B.o[tu.o].u,kw:'vo'})}break;
  case 'go':K.bay.forEach(q=>K.bo.push(q.id));if(K.bay.length||s.hien)e.push({k:'go',b:kb,n:K.bay.length});K.bay=[];s.hien=null;break;
  case 'huy':ctx.huy=true;break;
  default:throw Error('hiệu ứng lạ: '+m)}}}

/* Bẫy: mỗi sự kiện chỉ nổ MỘT bẫy, bẫy không kích bẫy khác, nên không có chuỗi vô tận */
function sap(s,khi,d,e){const b=kia(d.b),B=s.ben[b],u=lay(s,d);if(s.mo||!u||s.den===b)return {};
 const i=B.bay.findIndex(q=>THE[q.id].khi===khi&&(!THE[q.id].can||THE[q.id].can({...u,suc:sucCua(s,u)})));if(i<0)return {};
 const q=B.bay.splice(i,1)[0],ctx={};B.bo.push(q.id);e.push({k:'sap',b,id:q.id,d});lam(s,b,THE[q.id].lam,null,d,e,ctx);return ctx}

function phim(s,b,id,e){const B=s.ben[b],t=THE[id];B.phim.push({he:t.he,loai:t.loai,id});if(B.phim.length>L.phim)B.phim.shift();
 e.push({k:'phim',b,id});if(B.phim.length<L.phim)return;
 const h=new Set(B.phim.map(p=>p.he)),l=new Set(B.phim.map(p=>p.loai));
 if(h.size===1){const he=B.phim[0].he;B.phim=[];e.push({k:'combo',b,loai:'he',he});lam(s,b,HE[he].lam,null,null,e);don(s,e)}
 else if(l.size===3){B.phim=[];e.push({k:'combo',b,loai:'bo'});rut(s,b,e);B.dien=Math.min(10,B.dien+1);e.push({k:'dien',b,n:1});ket(s,e)}}

function phiLa(s,b,id){const t=THE[id];if(!t)return 99;let p=t.phi;if(t.loai==='di'){const B=s.ben[b];if(s.hien?.id==='phong-toi')p--;const g=B.hoa&&DANG[B.dang].giam;if(g&&!B.daRa)p-=g;p=Math.max(Math.min(1,t.phi),p)}return p}
function batDau(s,e){const b=s.den,B=s.ben[b];s.luot++;B.dienMax=Math.min(L.dien,B.dienMax+1);B.dien=B.dienMax+(s.luot===2?1:0);B.chieu=B.than=B.rutBang=false;s.ben[kia(b)].rutBang=false;B.daRa=0;B.o.forEach(u=>{if(u){u.nghi=false;u.danh=false}});
 e.push({k:'luot',b,n:s.luot});
 const v=Math.ceil(s.luot/2)-L.sang+1;if(v>0){e.push({k:'sang',b,n:v});{const g=B.giap;B.giap=0;mat(s,b,v,e);B.giap=g};ket(s,e);if(s.xong!=null)return} // trời sáng dần: trận nào cũng có hồi kết
 if(s.luot>1)rut(s,b,e);ket(s,e)}
function hetLuot(s,e){const b=s.den,B=s.ben[b];
 if(B.hoa&&DANG[B.dang].cuoi)lam(s,b,DANG[B.dang].cuoi,null,null,e);
 if(s.hien?.id==='mua-pha-le')for(const x of [0,1])s.ben[x].o.forEach((u,o)=>u&&u.bang&&thuong(s,{b:x,o},1,e));
 don(s,e);if(s.xong!=null)return;
 B.o.forEach((u,o)=>{if(u&&u.bang){u.bang=0;e.push({k:'tan',d:{b,o},u:u.u})}});
 if(s.hien&&--s.hien.con<=0){e.push({k:'het-hien',id:s.hien.id});s.hien=null}
 if(s.luot>=L.luotMax){s.xong=s.ben[0].mau===s.ben[1].mau?'hoa':s.ben[0].mau>s.ben[1].mau?0:1;e.push({k:'xong',thang:s.xong});return}
 s.den=kia(b);batDau(s,e)}

// ── Đích hợp lệ
function dichCua(s,b,kieu,can){const r=[],kb=kia(b);const them=x=>s.ben[x].o.forEach((u,o)=>{if(u&&(!can||can({...u,suc:sucCua(s,u)})))r.push({b:x,o})});
 if(kieu==='di-dich')them(kb);else if(kieu==='di-minh')them(b);else if(kieu==='di'){them(kb);them(b)}return r}
function dichDanh(s,b,o){const u=s.ben[b].o[o],K=s.ben[kia(b)],kb=kia(b);if(!u||u.nghi||u.danh||u.bang||sucCua(s,u)<=0)return [];
 if(co(u,'bay'))return [...K.o.flatMap((q,i)=>q?[{b:kb,o:i}]:[]),{b:kb,mat:true}];
 const toi=[o-1,o,o+1].filter(i=>K.o[i]),canh=toi.filter(i=>co(K.o[i],'canh'));if(canh.length)return canh.map(i=>({b:kb,o:i}));
 return [...toi.map(i=>({b:kb,o:i})),...(K.o[o]?[]:[{b:kb,mat:true}])]}
function dichThan(s,b){const B=s.ben[b],K=s.ben[kia(b)],kb=kia(b);if(!B.hoa||B.than||!DANG[B.dang].danh)return [];
 const all=K.o.flatMap((q,i)=>q?[{b:kb,o:i}]:[]),canh=all.filter(p=>co(K.o[p.o],'canh'));return canh.length?canh:[...all,{b:kb,mat:true}]}
function hoaDuoc(s,b){const B=s.ben[b],d=DANG[B.dang];return !B.hoa&&B.moc>=d.moc&&B.dien>=d.phi}

function hopLe(s){const r=[];if(s.xong!=null)return r;const b=s.den,B=s.ben[b];
 for(const q of B.tay){const t=THE[q.id];if(!t||phiLa(s,b,q.id)>B.dien)continue;
  if(t.loai==='di'){const dd=t.dich?dichCua(s,b,t.dich,t.can):[];B.o.forEach((u,o)=>{if(u)return;if(dd.length)for(const d of dd)r.push({k:'la',u:q.u,o,dich:d});else r.push({k:'la',u:q.u,o})})}
  else if(t.loai==='bay'){if(B.bay.length<L.bay&&!B.bay.some(x=>x.id===q.id))r.push({k:'la',u:q.u})}
  else if(t.loai==='hien'){if(s.hien?.id!==q.id)r.push({k:'la',u:q.u})}
  else if(t.dich){if(t.canTrong&&B.o.every(Boolean))continue;for(const d of dichCua(s,b,t.dich,t.can))r.push({k:'la',u:q.u,dich:d})}
  else r.push({k:'la',u:q.u})}
 const c=NGUOI[B.nguoi].chieu;if(!B.chieu&&B.dien>=c.phi){if(c.dich)for(const d of dichCua(s,b,c.dich))r.push({k:'chieu',dich:d});else r.push({k:'chieu'})}
 if(hoaDuoc(s,b))r.push({k:'hoa'});
 B.o.forEach((u,o)=>{for(const d of dichDanh(s,b,o))r.push({k:'danh',o,dich:d})});
 for(const d of dichThan(s,b))r.push({k:'than',dich:d});
 r.push({k:'het'});return r}
const giong=(a,b)=>a.k===b.k&&a.u===b.u&&(a.o??-1)===(b.o??-1)&&(a.dich?.b??-1)===(b.dich?.b??-1)&&(a.dich?.o??-1)===(b.dich?.o??-1)&&!!a.dich?.mat===!!b.dich?.mat;

/* Trả {s,e}: trạng thái MỚI và danh sách sự kiện. Hành động sai thì ném lỗi, trạng thái cũ còn nguyên. */
function di(s0,a,{kiem=true,chup=false}={}){if(kiem&&!hopLe(s0).some(x=>giong(x,a)))throw Error('Nước đi không hợp lệ');
 const s=chep(s0),e=[];if(chup)e.push=x=>{x.s=chep(s);return Array.prototype.push.call(e,x)}; // giao diện cần ảnh chụp sau từng sự kiện
 const b=s.den,B=s.ben[b],kb=kia(b);
 if(a.k==='het'){hetLuot(s,e);return {s,e}}
 if(a.k==='la'){const i=B.tay.findIndex(q=>q.u===a.u),id=B.tay[i].id,t=THE[id];B.dien-=phiLa(s,b,id);B.tay.splice(i,1);e.push({k:'choi',b,id,u:a.u,dich:a.dich||null,o:a.o});
  const cung=B.phim.length>=2&&B.phim.slice(-2).every((p,_,x)=>p.he===x[0].he);
  if(t.loai==='di'){B.daRa++;const u=dat(s,b,a.o,id,e);const d={b,o:a.o};if(B.hoa&&DANG[B.dang].giam&&B.daRa===1)tang(s,d,1,1,e);sap(s,'ra',d,e);if(u.ben>0&&t.ra)lam(s,b,t.ra,d,a.dich,e,{phim:cung})}
  else if(t.loai==='ky'){lam(s,b,t.lam,null,a.dich,e);B.bo.push(id)}
  else if(t.loai==='hien'){s.hien={id,con:L.hien,b};B.bo.push(id);e.push({k:'hien',b,id})}
  else{B.bay.push({u:a.u,id});e.push({k:'gai',b})}
  don(s,e);if(s.xong==null)phim(s,b,id,e)}
 else if(a.k==='chieu'){const c=NGUOI[B.nguoi].chieu;B.dien-=c.phi;B.chieu=true;e.push({k:'chieu',b,dich:a.dich||null});lam(s,b,c.lam,null,a.dich,e);don(s,e)}
 else if(a.k==='hoa'){const d=DANG[B.dang];B.dien-=d.phi;B.hoa=true;B.moc=0;e.push({k:'hoa',b,dang:d.id});lam(s,b,d.lam,null,null,e);don(s,e)}
 else if(a.k==='than'){const d=DANG[B.dang];B.than=true;e.push({k:'danh',b,than:true,dich:a.dich});
  if(a.dich.mat)mat(s,kb,d.danh,e);else{const u=lay(s,a.dich),p=sucCua(s,u);thuong(s,a.dich,d.danh,e);if(!d.xa)mat(s,b,p,e)}don(s,e)}
 else if(a.k==='danh'){const u=B.o[a.o],p={b,o:a.o};u.danh=true;e.push({k:'danh',b,o:a.o,u:u.u,dich:a.dich});
  const ctx=sap(s,'danh',p,e);if(!ctx.huy&&u.ben>0){let n=sucCua(s,u);
   if(a.dich.mat){mat(s,kb,n,e);if(co(u,'hut'))hoi(s,b,n,e)}
   else{const q=lay(s,a.dich),m=sucCua(s,q);if(THE[u.id].doi&&q.bang)n*=2;const x=thuong(s,a.dich,n,e),y=thuong(s,p,m*(THE[q.id].doi&&u.bang?2:1),e);
    if(co(u,'hut')&&x)hoi(s,b,x,e);if(co(q,'hut')&&y)hoi(s,kb,y,e);if(THE[q.id].bidanh==='bang')bang(s,p,e)}}
  don(s,e)}
 ket(s,e);return {s,e}}

Object.assign(G.TBC,{LUAT:L,taoTran,di,hopLe,phiLa,dichDanh,dichThan,dichCua,hoaDuoc,sucCua,chep,giong});
})(globalThis);
