/* TIÊU BẢN CHIẾN · giao diện Đấu Ủ Dị Thể. Chỉ đọc trạng thái và gửi hành động cho luat.js, không tự tính luật. */
(()=>{'use strict';const T=globalThis.TBC,{THE,NGUOI,DANG,HE,LOAI,VAI,NANG,KHAC,BO,BAN,LUAT,DO,TIENG:AM}=T;
const $=(q,g=document)=>g.querySelector(q),$$=(q,g=document)=>[...g.querySelectorAll(q)],app=$('#app'),ngu=ms=>new Promise(r=>setTimeout(r,ms));
let o;try{o=localStorage;o.getItem('x')}catch{const m={};o={getItem:k=>m[k]??null,setItem:(k,v)=>{m[k]=v}}}
const kho=T.moKho(o),day=T.dayGia(kho),it=matchMedia('(prefers-reduced-motion:reduce)');
const U=p=>(T.HINH||{})['asset/'+p]||'asset/'+p,IM=(p,k='')=>`<img src="${U(p)}" class="${k}" alt="">`;
const MA={mau:'#e2452b',sat:'#e09a3e',tinh:'#7cc8ea',anh:'#a5e23f'},CHO=['nv-linh','nv-dung'];
const FORM={quai:'quai','qua-tai':'duy-quatai'};          // chỉ những dạng ĐÃ có hình duyệt
const ngang=()=>innerWidth>innerHeight,ch=(a,b)=>Math.min(Math.max(a,0),b);let Do=kho.doc().deo;
const khung=(he,ma=Do.khung)=>`khung/khung-${ma==='dong'?'':ma+'-'}${he}.webp`;
const cap=t=>t.don?2:T.CONG[t.id]||t.phi>=6?1:0;
for(const id in THE)THE[id].id=id;
function the(id,{mau}={}){const t=THE[id];if(!t)return `<div class="the">${IM('khung/lung-'+Do.lung+'.webp','k')}</div>`;const d=t.loai==='di';
 return `<div class="the he-${t.he}">${IM('tranh/'+id+'.webp','t')}${CHO.includes(id)?'<div class="chohinh">CHỜ HÌNH DUYỆT</div>':''}${IM(khung(t.he,mau),'k')}<span class="ten${t.ten.length>13?' dai':''}">${t.ten}</span>${IM('khung/hiem-'+cap(t)+'.webp','h')}<b class="so phi">${t.phi}</b>${d?`<b class="so utg">${t.u}</b>${IM('khung/vai-'+t.vai+'.webp','loai giua')}<b class="so suc">${t.suc}</b><b class="so ben">${t.ben}</b>`:IM('khung/loai-'+t.loai+'.webp','loai giua')}<div class="bong"></div></div>`}
const moTa=t=>t.loai==='di'?`${VAI[t.vai][0]}: ${VAI[t.vai][1]} ${t.chu}`:t.chu;
const nenCua=(b,k=ngang()?'ngang':'doc',d=Do)=>`url(${U(`ban/ban-${d.ban}-${k}.webp`)}),url(${U(`ban/nen-${d.nen==='theo'?b.nen:d.nen}-${k}.webp`)})`;

// ═══ Màn ngoài trận ═══
let boChon='duy',man_='chu';const DAI={duy:'nv-duy',linh:'tre',dung:'nhan'};
const giuCho=f=>{const y=$('.man')?.scrollTop||0;f();if($('.man'))$('.man').scrollTop=y};
function ve_(k,h){man_=k;app.innerHTML=h;AM.nhac('xac-intro')}
const loaNut=s=>`<button class="nho" data-loa aria-label="Âm thanh" style="${s.cai.nhac||s.cai.tieng?'':'filter:brightness(.55)'}">♪</button>`;
const dauMan=(t,x='')=>`<div class="dau2"><button class="nho" data-di="chu" aria-label="Quay lại">‹</button><h2>${t}</h2>${x}</div>`;
function trangChu(){const s=kho.doc();Do=s.deo;if(!s.bo[boChon])boChon='duy';const b=s.bo[boChon],loi=T.kiemBo(b,s.co,s.dang);
 ve_('chu',`<main class="man"><div class="dau2" style="margin:0"><span class="xu" style="flex:1">${s.xu} Xu</span>${loaNut(s)}</div><h1 class="tieude">TIÊU BẢN <em>CHIẾN</em></h1><p class="duoi">Đấu Ủ Dị Thể · bản chơi thử, dữ liệu giả.</p>
 <div class="ba">${Object.values(s.bo).map(x=>`<button class="bochon${x.id===boChon?' c':''}" data-bo="${x.id}" aria-pressed="${x.id===boChon}"><div class="the he-${NGUOI[x.nguoi].he}">${IM('tranh/'+DAI[x.id]+'.webp','t')}${IM(khung(NGUOI[x.nguoi].he),'k')}<span class="ten${x.ten.length>11?' dai':''}">${x.ten}</span>${IM('khung/hiem-2.webp','h')}</div></button>`).join('')}</div>
 <p class="motabo"><b>${b.manh}.</b> ${b.y} Điểm yếu: ${b.yeu.toLowerCase()}.${loi.length?`<br><span class="loi">${loi[0]}</span>`:''}</p>
 ${s.dangChoi?'<button class="nut xanh" data-tiep style="width:100%;margin-bottom:10px">Chơi tiếp trận dở</button>':''}
 ${BAN.map(x=>`<button class="ban1" data-ban="${x.id}" style="--n:url(${U('ban/nen-'+x.nen+'-ngang.webp')})" ${loi.length?'disabled':''}><span><b>${x.ten}</b><small>${x.doi} · ${BO[x.bo].ten}</small><small>${x.y}</small></span><strong>${['Dễ','Vừa','Khó'][x.kho]}</strong></button>`).join('')}
 <div class="bon"><button class="nut" data-di="bo">Bộ bài</button><button class="nut" data-di="rua">Phòng Rửa Ảnh</button><button class="nut" data-di="sap">Sạp Đồ Nghề</button><button class="nut" data-di="luat">Luật chơi</button></div></main>`)}
let nhap=null,loc='het';
function manBo(){const s=kho.doc();if(!nhap||nhap.id!==boChon)nhap=T.chep(s.bo[boChon]);const dem={};nhap.la.forEach(i=>dem[i]=(dem[i]||0)+1);const loi=T.kiemBo(nhap,s.co,s.dang);
 const xep=(a,b)=>THE[a].phi-THE[b].phi||THE[a].ten.localeCompare(THE[b].ten,'vi'),cung=Object.keys(s.co).filter(i=>s.co[i]>0&&(!THE[i].nguoi||THE[i].nguoi===nhap.nguoi)&&(loc==='het'||THE[i].he===loc||THE[i].loai===loc)).sort(xep);
 ve_('bo',`<main class="man">${dauMan(nhap.ten)}<div class="ba">${Object.values(s.bo).map(x=>`<button class="nut${x.id===boChon?' xanh':''}" data-bo2="${x.id}">${NGUOI[x.nguoi].ten}</button>`).join('')}</div>
 <h3 style="margin:16px 0 6px">Dạng biến hình</h3><div class="doi">${NGUOI[nhap.nguoi].dang.map(d=>{const x=DANG[d],co=s.dang.includes(d);return `<button class="nut${nhap.dang===d?' chinh':''}" data-dang="${d}" ${co?'':'disabled'} style="text-align:left">${x.ten} · cần ${NGUOI[x.nguoi].can} ${NGUOI[x.nguoi].moc}<br><span style="font-size:14px;color:#e6cf9f">${co?x.chu:'Rửa ở Phòng Rửa Ảnh.'}</span></button>`}).join('')}</div>
 <h3 style="margin:18px 0 6px">Trong bộ: ${nhap.la.length}/20</h3><div class="luoi">${Object.keys(dem).sort(xep).map(i=>`<button data-bot="${i}" aria-label="Bớt ${THE[i].ten}">${the(i)}<span class="dem">×${dem[i]}</span></button>`).join('')}</div>
 ${loi.length?`<p class="loi">${loi[0]}</p>`:'<p class="tot">Bộ hợp lệ.</p>'}<div class="doi"><button class="nut" data-boreset>Về bộ gốc</button><button class="nut chinh" data-luubo ${loi.length?'disabled':''}>Lưu bộ</button></div>
 <h3 style="margin:20px 0 0">Thẻ đang có</h3><div class="loc">${[['het','Tất cả'],...Object.entries(HE).map(([k,v])=>[k,v.ten]),...Object.entries(LOAI)].map(([k,v])=>`<button data-loc="${k}" class="${loc===k?'c':''}">${v}</button>`).join('')}</div>
 <div class="luoi">${cung.map(i=>{const con=s.co[i]-(dem[i]||0);return `<button data-them="${i}" class="${con>0?'':'mo1'}" aria-label="Thêm ${THE[i].ten}">${the(i)}<span class="dem">${con}</span></button>`}).join('')}</div><p class="duoi">Chạm để thêm hoặc bớt. Giữ lâu để đọc thẻ.</p></main>`)}
const tui=s=>`<div class="tam tui"><span>Xu <i>${s.xu}</i></span><span>Giấy ảnh <i>${s.giay}</i></span><span>Hóa chất <i>${s.hoa}</i></span>${['com-suon-quy','ho-kim-giay','tay-troi'].map(k=>`<span>${THE[k].ten} <i>${s.tieu[k]||0}</i></span>`).join('')}${Object.keys(NGUOI).map(k=>`<span>Trận A ${NGUOI[k].ten} <i>${s.tran[k].length}/${T.CAN_A}</i></span>`).join('')}</div>`;
const theMon=id=>{if(id[0]!=='*')return the(id);const d=DANG[id.slice(1)],f=FORM[d.id],he=NGUOI[d.nguoi].he;return `<div class="the he-${he}">${IM('tranh/'+(he==='mau'?'dem-ri-mau':he==='tinh'?'nv-linh':'nv-dung')+'.webp','t')}${f?`<img src="${U('nguoi/'+f+'-idle.webp')}" alt="" style="position:absolute;left:14%;top:10%;width:72%;height:65%;object-fit:contain">`:'<div class="chohinh">CHỜ HÌNH DUYỆT</div>'}${IM(khung(he),'k')}<span class="ten">${d.ten}</span>${IM('khung/hiem-2.webp','h')}</div>`};
function manRua(){const s=kho.doc();ve_('rua',`<main class="man">${dauMan('Phòng Rửa Ảnh')}<p class="duoi">Anh Dũng rửa Tiêu bản thành thẻ. Thẻ nhà thám hiểm cần ${T.CAN_A} trận hạng A cùng chính người đó.</p>${tui(s)}
 <div class="luoi">${Object.keys(T.CONG).map(id=>{const k=kho.kiem(id,s);return `<button data-mon="${id}"><div class="${k.ok||k.day?'':'mo1'}">${theMon(id)}</div><span class="dem">${k.day?'Đã có':k.ok?'Rửa được':'Còn thiếu'}</span></button>`}).join('')}</div>
 <details class="thu tam" ${moThu?'open':''}><summary>Bàn thử cho người kiểm (dữ liệu giả)</summary><div class="doi"><button class="nut" data-t="vt">Thêm vật tư</button><button class="nut" data-t="skin">Có đủ 3 dạng</button>
 ${Object.keys(NGUOI).map(k=>`<button class="nut" data-t="a:${k}">+1 trận A · ${NGUOI[k].ten}</button><button class="nut" data-t="19:${k}">Đặt 19/20 · ${NGUOI[k].ten}</button>`).join('')}
 <button class="nut" data-t="saihang">Gửi trận hạng B</button><button class="nut" data-t="lap">Gửi lặp trận cuối</button><button class="nut" data-t="truoc">Rớt mạng trước khi gửi</button><button class="nut" data-t="sau">Rớt mạng sau khi trừ</button><button class="nut" data-t="xoa">Xóa sổ thử</button></div><p class="tot" id="baothu">${baoThu}</p></details></main>`)}
let baoThu='',moThu=false,tranCuoi=null;
function thu(k){moThu=true;let r;const A=(ng,x={})=>kho.ghiTran(tranCuoi={id:T.maMoi('tran'),nguoi:ng,hang:'A',ket:'xong',thamGia:1,...x});
 if(k==='vt'){kho.sua(s=>{s.xu+=1000;s.giay+=10;s.hoa+=12;for(const q of ['com-suon-quy','ho-kim-giay','tay-troi'])s.tieu[q]=(s.tieu[q]||0)+3});r='Đã thêm vật tư giả.'}
 else if(k==='skin'){kho.sua(s=>s.skin=['duy:qua-tai','linh:hoa','dung:long']);r='Đã đánh dấu sở hữu 3 dạng.'}
 else if(k==='saihang')r=A('duy',{hang:'B'}).ly;
 else if(k==='lap'){if(!tranCuoi)r='Chưa có trận nào để gửi lặp.';else{const q=kho.ghiTran(tranCuoi);r=q.lap?'Trận này đã tính rồi, không cộng thêm.':q.ly||'Đã tính.'}}
 else if(k==='truoc'||k==='sau'){day.rot=k;r='Lần rửa kế tiếp sẽ rớt mạng một lần.'}
 else if(k==='xoa'){kho.xoa();nhap=null;Do=kho.doc().deo;r='Đã xóa sổ thử.'}
 else{const [m,ng]=k.split(':');if(m==='19'){kho.sua(s=>{s.tran[ng]=Array.from({length:19},(_,i)=>ng+'-gia-'+i)});r='Đã đặt 19/20.'}else{const q=A(ng);r=q.ok?`${NGUOI[ng].ten}: ${q.n}/20.`:q.ly}}
 baoThu=r;manRua()}
let veSau=null;
function hopMon(id){const s=kho.doc(),k=kho.kiem(id,s),ma=T.maMoi('rua'),d=id[0]==='*'?DANG[id.slice(1)]:THE[id];
 const h=hop(`<div class="to">${theMon(id)}</div><h3>${T.tenMon(id)}</h3><p>${id[0]==='*'?d.chu:moTa(d)}</p><ul class="dk">${k.thieu.map(x=>`<li><span>${x.ten}</span><b class="${x.du?'du':'thieu'}">${Math.min(x.co,9999)}/${x.can}</b></li>`).join('')}</ul><p class="loi" id="bao"></p><div class="doi"><button class="nut" data-dong>Để sau</button><button class="nut chinh" id="rua" ${k.ok?'':'disabled'}>${k.day?'Đã có đủ':'Rửa ảnh'}</button></div>`);
 const nut=$('#rua',h);nut.onclick=async()=>{nut.disabled=true;nut.textContent='Đang rửa…';AM.keu('rua');const r=await T.guiChac(day,ma,id); // cùng một mã suốt hộp này: bấm mấy lần cũng một lần trừ
  if(r.ok){$('.to .the',h).classList.add('rua');$('.dk',h).remove();$('#bao',h).className='tot';$('#bao',h).textContent=id[0]==='*'?'Đã mở dạng mới. Chọn nó trong Bộ bài.':'Đã có thẻ mới. Thêm nó trong Bộ bài.';nut.parentNode.innerHTML='<button class="nut xanh" data-dong style="grid-column:1/3">Xong</button>';veSau=manRua;setTimeout(()=>AM.giong(id),900)}
  else{$('#bao',h).textContent=r.ly;nut.disabled=false;nut.textContent='Rửa ảnh'}}}

// ── một ống Tiêu bản: đáy, dịch, mầm, kính, nắp
const DICH={mau:'#a0241ccc',sat:'#a86a24cc',tinh:'#2f86b0cc',anh:'#5c9a22cc'};
const ongTinh=()=>`${IM('khung/be-day.webp','day')}<div class="dichl"></div>${IM('khung/be-kinh.webp','kinh')}${IM('khung/be-nap.webp','nap mo_')}${IM('khung/be-nap-kep.webp','nap kep')}<div class="nham"></div>`;
const lienHTML=(b,P,W)=>{const w=W*P['w'+b]/100,x=P['x'+b],r=(x[2]-x[0])/100*W+w*1.02,h=w*P.k*.86;return ['day','kinh'].map(k=>`<img class="lien l-${k}" src="${U('khung/lien-'+k+'.webp')}" alt="" style="left:${x[1]}%;top:${P['y'+b]}%;width:${r}px;height:${h}px">`).join('')};
const hinhCon=id=>id[0]==='*'?'nguoi/'+FORM[id.slice(1)]+'-idle.webp':CHO.includes(id)?'tranh/'+id+'.webp':id==='nv-duy'?'nguoi/quai-idle.webp':'the/'+THE[id].hinh+'.webp';
const pip=(t,c,k)=>Array.from({length:t.u+2},(_,i)=>`<i class="${i<c?'d':i<k?'k':''}${i>=t.u?' b':''}"></i>`).join('');

// ── Sạp Đồ Nghề: thử trước trên bàn, thích mới mua
let quay='ban',thuDo=null,maMua='';
function manSap(){const s=kho.doc();thuDo??={...s.deo};const id=thuDo[quay],m=DO[quay].mon[id],co=kho.coDo(quay,id,s),dang=s.deo[quay]===id,cu=Do;Do=thuDo;const lien=thuDo.be==='lien';
 const mau=(id,x,y,b,he)=>`<div class="o o${b}" style="left:${x}%;top:${y}%;--dich:${DICH[he]}">${ongTinh()}${id?`<div class="v bac1" data-thu="${id}">${IM('the/'+id+'.webp','q')}</div>`:''}</div>`,P={x1:[33,50,67],x0:[33,50,67],y1:42,y0:72,w1:11,w0:11,k:1.45};
 const h=`<main class="man">${dauMan('Sạp Đồ Nghề',`<span class="xu">${s.xu} Xu</span>`)}<div class="xemthu${lien?' kieu-lien':''}" style="background-image:${nenCua(BAN[0],'ngang',thuDo)}">${lien?['y1','y0'].map(k=>['day','kinh'].map(q=>`<img class="lien l-${q}" src="${U('khung/lien-'+q+'.webp')}" alt="" style="left:50%;top:${P[k]}%;width:47%;height:28%">`).join('')).join(''):''}${mau('loa81',33,42,1,'anh')}${mau('cot',50,42,1,'anh')}${mau('',67,42,1,'anh')}${mau('ret',33,72,0,'mau')}${mau('boss',50,72,0,'mau')}${mau('pounce',67,72,0,'mau')}<img class="lg" src="${U('khung/lung-'+thuDo.lung+'.webp')}" alt="">${['ret','ma-ao-mua','cua-kim-sat'].map((i,n)=>`<div class="la1" style="transform:translateX(${-155+n*105}%) rotate(${(n-1)*6}deg)">${the(i)}</div>`).join('')}</div>
 <div class="loc">${Object.entries(DO).map(([k,v])=>`<button data-quay="${k}" class="${k===quay?'c':''}">${v.ten}</button>`).join('')}</div>
 <div class="mon">${Object.entries(DO[quay].mon).map(([k,v])=>`<button data-thumon="${k}" class="${k===id?'c':''}">${v[0]}<small>${s.deo[quay]===k?'Đang dùng':kho.coDo(quay,k,s)?'Đã có':v[1]+' Xu'}</small></button>`).join('')}</div>
 <p class="loi" id="baosap"></p><button class="nut ${dang?'':'xanh'}" id="muado" style="width:100%" ${dang?'disabled':''}>${dang?'Đang dùng':co?'Dùng '+m[0]:`Mua ${m[0]} · ${m[1]} Xu`}</button><p class="duoi" style="margin-top:12px">Đồ ở sạp chỉ để đẹp, không làm hồ sơ mạnh hơn. Thắng trận thì có Xu.</p></main>`;Do=cu;ve_('sap',h);
 $('#muado').onclick=()=>{if(co){kho.deo(quay,id);AM.keu('tha')}else{const r=kho.mua(maMua||=T.maMoi('mua'),quay,id);if(!r.ok){$('#baosap').textContent=r.ly;return}AM.keu('xu')}maMua='';Do=kho.doc().deo;giuCho(manSap)};
 if(quay==='phep')setTimeout(()=>{const v=$('[data-thu=boss]');if(v&&man_==='sap')troi(v,'boss',thuDo.phep)},260)}
function manLuat(){const o=(id,b,c,k,x='')=>`<div class="mh"><div class="o o0" style="--dich:${DICH[THE[id].he]}">${ongTinh()}<div class="v bac${b}">${IM(hinhCon(id),'q')}</div><div class="pips">${pip(THE[id],c,k)}</div></div><small>${x}</small></div>`;
 ve_('luat',`<main class="man luat">${dauMan('Luật Đấu Ủ')}<div class="tam">
 <p>Hai phòng nuôi cấy, mỗi bên một bể ba ống. Ủ dị thể từ hồ sơ, phá bể bên kia, rồi mở bể cho hai đàn tự đánh. Ba vòng, bể nào còn nhiều <b>Ổn định</b> hơn thì thắng. Về 0 là thua ngay.</p>
 <h3>1 · Ủ</h3><p>Luân phiên, mỗi bên tối đa ${LUAT.lan.u} việc: thả hồ sơ dị thể vào ống trống, <b>nuôi</b> (1 Dịch, chín thêm 1), hoặc <b>đổi dịch</b> (1 Dịch).</p>
 <div class="hangmh">${o('pounce',0,0,0,'Non: nửa sức, chưa có bản năng')}${o('pounce',1,1,1,'Chín: đủ sức')}${o('pounce',2,3,3,'Biến dị: +2/+2, thêm bản năng theo dịch')}</div>
 <p>Trước khi mở bể, mỗi con chín thêm 1. Dịch cùng hệ với nó thì thêm 1 nữa. Số ở đồng hồ cát là độ chín cần có.</p>
 <h3>2 · Can thiệp</h3><p>Mỗi bên tối đa ${LUAT.lan.can} việc: dùng Vật chất, Hiện tượng, úp <b>Bảo hộ</b>, chiêu của nhà thám hiểm, hoặc biến hình. Bảo hộ úp sẵn sẽ chặn lần phá rối kế tiếp của địch.</p>
 <p>Rồi chốt. Được <b>giữ nắp một ống</b> để ủ tiếp sang vòng sau, miễn là còn con khác ra sân. Đối thủ chỉ biết lúc mở bể.</p>
 <h3>3 · Xổng</h3><p>Hai bể cùng mở, dị thể tự đánh theo vai:</p>${Object.entries(VAI).map(([k,v])=>`<p class="dongvai">${IM('khung/vai-'+k+'.webp')}<span><b>${v[0]}</b>. ${v[1]}</span></p>`).join('')}
 <p>Bên thua vòng mất Ổn định bằng <b>số vòng + số con địch còn sống</b>, và rút thêm 1 hồ sơ. Ống còn giữ nắp của bên thua lùi 1 độ chín. Hòa thì mỗi bên mất 1.</p>
 <h3>Thế đứng</h3><p>Hai ống kề nhau: cùng hệ thì mỗi con +1 Bền. Đứng cạnh con Đỡ: +1 Sức. Xa hay Đỡ đứng cạnh Chắn thì được che. Hai con Vồ cạnh nhau đánh nhịp đầu +1.</p>
 <h3>Khắc hệ</h3><p>${Object.entries(KHAC).map(([a,b])=>`<b style="color:var(--${a})">${HE[a].ten}</b> khắc <b style="color:var(--${b})">${HE[b].ten}</b>`).join(', ')}. Đánh trúng hệ mình khắc: +1 sát thương.</p>
 <h3>Dịch và bài</h3><p>Dịch mỗi vòng: ${LUAT.dich.join(', ')}. Để dành được nhiều nhất ${LUAT.giu}. Tay đầu ${LUAT.tay} hồ sơ, mỗi vòng sau rút ${LUAT.rut}. Hồ sơ dùng xong nghỉ tới hết trận, không mất khỏi bộ.</p>
 <h3>Nhà thám hiểm</h3>${Object.values(NGUOI).map(n=>`<p><b>${n.ten}</b>. ${n.chieu.ten}: ${n.chieu.chu} Đủ ${n.can} ${n.moc} thì biến hình một lần. ${n.canMoc}.</p>`).join('')}</div></main>`)}
function hop(h){const d=document.createElement('div');d.className='hop';d.setAttribute('role','dialog');d.innerHTML=`<div class="tam">${h}</div>`;app.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-dong]')){d.remove();const f=veSau;veSau=null;f?.()}});return d}
const xemThe=id=>{const t=THE[id];if(!t)return;const q=kho.doc().quen[id]||0,d=t.loai==='di',n=x=>Math.ceil(x/2);AM.keu('giay');AM.giong(id);const H_=(a,b)=>`<div><small>${a}</small><b>${b}</b></div>`;
 hop(`<div class="hoso he-${t.he}"><div class="to">${the(id)}</div><div class="giayhs"><small>HỒ SƠ ${t.ma}</small><h3>${t.ten}</h3><div class="luoihs">${H_('Loại',LOAI[t.loai])}${H_('Môi trường','Dịch '+HE[t.he].ten)}${H_('Chi phí',t.phi+' Dịch')}${d?H_('Vai trò',VAI[t.vai][0])+H_('Ủ tới chín',t.u+' độ')+H_('Bản năng',t.nang.map(k=>NANG[k][0]).join(', ')||'Không'):''}</div>${d?`<table><tr><th></th><th>Non</th><th>Chín</th><th>Biến dị</th></tr><tr><td>Sức</td><td>${n(t.suc)}</td><td>${t.suc}</td><td>${t.suc+2}</td></tr><tr><td>Bền</td><td>${n(t.ben)}</td><td>${t.ben}</td><td>${t.ben+2}</td></tr></table>`:''}<p>${moTa(t)}</p>${q?`<p><b>Vết khắc:</b> ${q} trận thắng</p>`:''}</div></div><button class="nut" data-dong style="width:100%;margin-top:10px">Đóng</button>`)};
function hopLoa(){const s=kho.doc(),h=hop(`<h3>Âm thanh</h3><p>Nhạc là bài phát hành của QUÁI! lêDUY đang có trong game.</p><div class="doi"><button class="nut ${s.cai.nhac?'xanh':''}" data-c="nhac">Nhạc: ${s.cai.nhac?'bật':'tắt'}</button><button class="nut ${s.cai.tieng?'xanh':''}" data-c="tieng">Tiếng động: ${s.cai.tieng?'bật':'tắt'}</button></div><button class="nut" data-dong style="width:100%;margin-top:8px">Xong</button>`);
 $$('[data-c]',h).forEach(b=>b.onclick=()=>{const k=b.dataset.c,q=kho.sua(s=>s.cai[k]=s.cai[k]?0:1).cai;AM.cai(q);b.classList.toggle('xanh',!!q[k]);b.textContent=(k==='nhac'?'Nhạc: ':'Tiếng động: ')+(q[k]?'bật':'tắt');AM.keu('tha')})}

// ═══ Trận đấu ═══ (người chơi luôn là bên 0)
let S=null,tr=null,chon=null,ban=false,H=[],giu=[],nhanh=1,lan={},luot_=0,xem=null,KC={},SAN=null,giuDich=null;
const ms=n=>ngu(it.matches?Math.min(n,60):n*nhanh),dur=n=>it.matches?1:n*(.35+nhanh*.65),banNay=()=>BAN.find(x=>x.id===tr.ban);
function vaoTran(idBan){const b=BAN.find(x=>x.id===idBan),s=kho.doc();if(T.kiemBo(s.bo[boChon],s.co,s.dang).length)return;
 S=T.taoTran(s.bo[boChon],BO[b.bo],(Math.random()*2**31)|0);tr={ma:T.maMoi('tran'),ban:b.id,la:[...new Set(s.bo[boChon].la)]};luuTran();moBan();moHoi().then(ok=>ok&&chay([{k:'vong',n:1,s:S},{k:'luot',b:S.den,s:S}]).then(tiep))}
function chuyenTiep(){const s=kho.doc();if(!s.dangChoi)return trangChu();const {S:q,...t}=s.dangChoi;S=q;tr=t;moBan();tiep()}
const luuTran=()=>{try{kho.sua(s=>{s.dangChoi=S&&S.xong==null?{S,...tr}:null})}catch{}};
const cho=()=>ngang()?{x1:[33,50,67],y1:innerHeight<520?41.5:42.6,x0:[32,50,68],y0:innerHeight<520?68.6:71.4,w1:innerHeight<520?10.6:10.4,w0:innerHeight<520?11:11.4,k:1.36,f:47.4,fw:17}:{x1:[23.5,50,76.5],y1:39.6,x0:[21,50,79],y0:65.4,w1:24,w0:26,k:1.36,f:44.6,fw:47};
function moBan(){Do=kho.doc().deo;man_='dau';chon=null;ban=false;lan={};nhanh=1;luot_++;giu=[];SAN=null;giuDich=null;
 app.innerHTML=`<main class="dau"><div id="c"></div><canvas id="hat"></canvas><section class="hud b1"></section><div class="taydich"></div><section class="hud b0"></section><button class="het" data-het></button><button class="menu" data-thoat aria-label="Rời bàn">≡</button><section class="tay" aria-label="Hồ sơ trên tay"></section></main>`;boTri();ve();AM.nhac(banNay().nhac+'-alt')}
function boTri(){const n=ngang(),P=cho(),c=$('#c'),W=innerWidth,Ho=innerHeight;c.style.backgroundImage=nenCua(banNay());c.className=Do.be==='lien'?'kieu-lien':'';const cw=c.clientWidth;let h=(Do.nen==='theo'?banNay().nen:Do.nen)==='dao'?'<div class="matdao"></div>':'';
 for(const b of [1,0]){if(Do.be==='lien')h+=lienHTML(b,P,cw);for(let i=0;i<3;i++){const w=cw*P['w'+b]/100;h+=`<div class="o o${b}" data-cho="o:${b}:${i}" style="left:${P['x'+b][i]}%;top:${P['y'+b]}%;--w:${w}px;--h:${w*P.k}px">${ongTinh()}<div class="tt"></div></div>`}}
 h+=`<button class="phim" data-buoc aria-label="Các bước của vòng" style="top:${P.f}%;width:${P.fw}%;--pf:${cw*P.fw/100*(n?.064:.068)}px"></button><div class="bays y1" style="left:${n?22:12.5}%;top:${P.f}%;--b:${n?cw*.021:cw*.066}px"></div><div class="bays y0" style="left:${n?78:87.5}%;top:${P.f}%;--b:${n?cw*.021:cw*.066}px"></div><div class="ht"></div>`;c.innerHTML=h;
 const cx=n?Math.min(Ho*.2,140):Math.min(W*.205,Ho*.115),l=n?Math.min(Ho*(Ho<520?.163:.18),142):Math.min(W*.232,Ho*.128);KC={cx,l,n,cw};$('.dau').style.setProperty('--l',l+'px');
 const b1=$('.b1').style,b0=$('.b0').style,he=$('.het').style,td=$('.taydich').style;b1.setProperty('--c',cx*.9+'px');b0.setProperty('--c',cx+'px');const day=n?0:l*1.4+16;
 b0.left=`calc(${n?10:12}px + env(safe-area-inset-left))`;b0.bottom=(n?14:day+(Ho>700?8:4))+'px';const hw=n?Math.min(Ho*.31,220):W*.29;he.width=hw+'px';he.setProperty('--fh',hw*.15+'px');he.right=`calc(${n?12:8}px + env(safe-area-inset-right))`;he.bottom=(n?14:day+2)+'px';
 td.top=n?'-20px':'-14px';td.left=n?cx*2.9+'px':'auto';td.right=n?'auto':'66px';lan={};cd()}
const nguoiHinh=(B,b)=>{if(b===1&&banNay().mat)return ['nguoi/'+banNay().mat+'.webp',' khach'];if(B.nguoi==='duy')return ['nguoi/'+(B.hoa?FORM[B.dang]+'-attack45':'quai-idle')+'.webp',''];return [null,'']};
const ung=()=>!chon?[]:chon.k==='the'?H.filter(a=>a.u===chon.u):chon.k==='ong'?H.filter(a=>a.k==='nuoi'&&a.o===chon.o):H.filter(a=>a.k===chon.k);
const doi=(k,e,h)=>{if(e&&lan[k]!==h){lan[k]=h;e.innerHTML=h;return true}};
const coGiu=()=>S.buoc==='can'&&S.den===0&&!ban&&(T.con(S,0).length>1||S.ben[0].vao);
function ve(){if(!S||!$('.dau'))return;const toi=S.den===0&&!ban&&S.xong==null&&!SAN;H=toi?T.hopLe(S):[];giu=giu.filter(o=>S.ben[0].o[o]);const U_=ung(),[M,K]=S.ben,D=$('.dau');
 const laDich=(b,o)=>U_.some(a=>a.k==='u'?b===0&&a.o===o:a.dich&&a.dich.b===b&&a.dich.o===o),san=SAN?[]:T.dungSan(S,[giu,[]]),lien=!SAN&&S.xong==null;
 for(const b of [1,0])S.ben[b].o.forEach((u,i)=>{const e=$(`[data-cho="o:${b}:${i}"]`),d=laDich(b,i),g=b===0?giu.includes(i):giuDich?.includes(i);
  e.className=`o o${b}${u?' co':''}${d?(U_[0].k==='u'||b===0?' nhan':' dich'):''}${b===0&&chon?.k==='ong'&&chon.o===i?' chon':''}${g?' giu':''}${SAN&&u&&!g?' trong':''}${b===0&&!chon&&u&&H.some(a=>a.k==='nuoi'&&a.o===i)?' nuoi':''}`;e.style.setProperty('--dich',DICH[T.heDich(S,b)]);if(u)e.dataset.u=u.u;else delete e.dataset.u;
  const k='o'+b+i,t=u&&THE[u.id],kk=u&&T.duKien(S,b,i),bc=u&&T.bac(u.id,kk),h=u?`<div class="v bac${T.bac(u.id,u.chin)}" style="--t:${2+u.u%5*.27}s;--n:${Math.min(1,.62+.38*u.chin/t.u)}">${IM(hinhCon(u.id),'q')}</div>`:'';
  const khoa=u?u.u+':'+T.bac(u.id,u.chin)+':'+u.chin:'';if(lan[k]!==khoa){lan[k]=khoa;e.querySelector('.v')?.remove();if(h)$('.kinh',e).insertAdjacentHTML('beforebegin',h)}
  const x=u&&san.find(q=>q.u===u.u),q=u&&(x||T.so(S,b,u,kk));
  doi('t'+k,$('.tt',e),u?`<b class="so suc${q.suc>t.suc?' hon':q.suc<t.suc?' kem':''}">${q.suc}</b><b class="so ben${q.ben>t.ben?' hon':q.ben<t.ben?' kem':''}">${q.ben}</b>${IM('khung/vai-'+t.vai+'.webp','vaic')}<div class="pips">${pip(t,u.chin,lien?kk:0)}</div><span class="tag${lien?' cb'+bc:''}">${t.ten}</span>${u.lanh?IM('khung/bang.webp','bg'):''}${u.che?'<i class="chec">Che</i>':''}`:'')});
 // dây cộng sinh giữa hai ống kề nhau
 $$('.day_').forEach(e=>e.remove());if(!SAN)for(const x of san)for(const y of san)if(x.b===y.b&&y.o===x.o+1&&x.o<3&&y.o<3){const L=[...x.ly.filter(l=>l.endsWith(':'+y.u)),...y.ly.filter(l=>l.endsWith(':'+x.u))].map(l=>l.split(':')[0]);if(!L.length)continue;const P=cho(),e=document.createElement('button');e.className='day_ he-'+x.he;e.dataset.ly=[...new Set(L)].join();e.innerHTML='<i></i>';e.setAttribute('aria-label','Thế đứng');e.style.cssText=`left:${(P['x'+x.b][x.o]+P['x'+x.b][y.o])/2}%;top:${P['y'+x.b]-1.2}%`;$('#c').append(e)}
 const mat=(B,b)=>{const d=DANG[B.dang],[hi,kl]=nguoiHinh(B,b),n=NGUOI[B.nguoi],hoa=b===0&&H.some(a=>a.k==='hoa');
  return `<button class="mat he-${n.he}${kl}${B.hoa?' hoa':''}${hoa?' san':''}" ${b?'data-xem1':'data-hoa'} aria-label="${b?'Đối thủ':'Biến hình'}"><svg class="vong" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="d" cx="50" cy="50" r="46" pathLength="${n.can*10}" stroke-dasharray="${B.hoa?n.can*10+' 0':B.moc?Array(B.moc).fill('8.6 1.4').join(' ')+` 0 ${n.can*10}`:`0 ${n.can*10}`}"/></svg><div class="g">${hi?IM(hi):'<div class="cho1">CHỜ<br>HÌNH<br>DUYỆT</div>'}</div>${IM('khung/a-cua.webp','vo')}<b class="so hp">${B.on}</b>${hoa?`<span class="hoat">${d.ten}</span>`:''}</button>`};
 doi('b1',$('.b1'),mat(K,1)+`<div class="tin"><b>${banNay().doi}</b><small>Ổn định ${K.on}/${LUAT.on}</small><small>Dịch ${HE[T.heDich(S,1)].ten} · còn ${K.dich}</small></div>`);
 const c=NGUOI[M.nguoi].chieu,u_=S.buoc==='u',cOk=u_?H.some(x=>x.k==='dich'):H.some(x=>x.k==='chieu'),conLan=Math.max(0,LUAT.lan[S.buoc]-M.lan);
 doi('b0',$('.b0'),mat(M,0)+`<div class="cot"${KC.n?' style="order:-1"':''}><div class="dien" aria-label="Dịch">${IM('khung/dien.webp')}<b>${M.dich}</b><span class="lanc">${Array.from({length:LUAT.lan[S.buoc]},(_,i)=>`<i class="${i<conLan?'d':''}"></i>`).join('')}</span></div><button class="chieu${cOk?' d':''}${['chieu','van'].includes(chon?.k)?' chon':''}" ${u_?'data-van':'data-chieu'} ${cOk?'':'disabled'}>${u_?`Đổi dịch · 1`:`${c.ten} · ${c.phi}`}</button></div>`);
 doi('td',$('.taydich'),K.tay.map((_,i)=>`<img src="${U('khung/lung-mat.webp')}" alt="" style="transform:rotate(${(i-(K.tay.length-1)/2)*-6}deg)">`).join(''));
 const bu=SAN?2:u_?0:1;doi('phim',$('.phim'),['Ủ','Can thiệp','Xổng'].map((t,i)=>`<i class="${i===bu?'d':i<bu?'x':''}" style="--n:${i}">${t}</i>`).join(''));
 for(const b of [0,1])doi('y'+b,$('.y'+b),S.ben[b].bao?`<img src="${U('khung/lung-'+(b?'mat':Do.lung)+'.webp')}" alt="Bảo hộ úp" ${b?'data-bao1':`data-xem="${S.ben[b].bao}"`}>`:'');
 doi('ht',$('.ht'),`<div class="hientai" ${S.hien?`data-xem="${S.hien}"`:''} style="top:${KC.n?17.4:17.6}%">Vòng ${S.vong}/${LUAT.vong}${S.hien?' · '+THE[S.hien].ten:''}</div>`);
 D.classList.toggle('mau-do',S.hien==='dem-ri-mau');D.classList.toggle('mau-xanh',S.hien==='mua-pha-le');D.classList.toggle('mau-toi',S.hien==='phong-toi');D.classList.toggle('nguy',M.on<=4);
 const con=H.some(x=>x.k!=='thoi'),he=$('.het');he.className='het'+(toi?con?'':' xong':' cho');he.disabled=!toi;doi('het',he,SAN?'Đang đánh':S.den===0?(u_?'Xong ủ':'Mở bể'):'Lượt địch');
 veTay();veChu(U_)}
function xepLa(e,i,n){const l=KC.l,vung=KC.n?Math.min(innerWidth*.47,l*n*.96):innerWidth-44-l*.12,b=n>1?Math.min(l*1.0,(vung-l)/(n-1)):0,k=i-(n-1)/2;const c=e.classList.contains('chon'),x=k*b,h=l*1.4,cat=SAN?h*.72:0;
 e.style.zIndex=c?'':i;e.style.transform=c?`translate(${Math.max(-innerWidth/2+l*.72,Math.min(innerWidth/2-l*.72,x))}px,${-h*(KC.n?.3:.2)-6}px) scale(${KC.n?1.3:1.22})`:`translate(${x}px,${cat+Math.abs(k)**1.7*(KC.n?1.4:2)-8}px) rotate(${k*(n>5?2.2:3)}deg)`}
function veTay(){const t=$('.tay'),M=S.ben[0],cu=new Map($$('.la',t).map(e=>[e.dataset.id2,e])),lam=S.den===0&&!ban&&!SAN;
 M.tay.forEach((q,i)=>{let e=cu.get(''+q.u);cu.delete(''+q.u);const d=H.some(x=>x.u===q.u&&(x.k==='u'||x.k==='la'));if(!e){e=document.createElement('div');e.dataset.id2=q.u;e.dataset.cho='tay:'+q.u;e.dataset.id=q.id;e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',THE[q.id].ten);e.className='la';e.innerHTML=the(q.id);e.style.transform=`translate(${innerWidth*.6}px,-40px) rotate(30deg)`;t.append(e);e.offsetWidth}
  $('.phi',e).classList.toggle('tat',THE[q.id].phi>M.dich);e.classList.toggle('duoc',d||!lam);e.classList.toggle('chon',chon?.k==='the'&&chon.u===q.u);if(!e.classList.contains('keo'))xepLa(e,i,M.tay.length)});cu.forEach(e=>e.remove())}
const LY={dong:'Cùng dòng: mỗi con +1 Bền.',do:'Con Đỡ tiếp sức: +1 Sức.',ren:'Búa Rèn gia cố: +2 Bền.',nup:'Núp sau Chắn: địch phải hạ Chắn trước.',cap:'Săn cặp: nhịp đầu +1 sát thương.'};
const BAC=['còn non','chín','biến dị'];
function veChu(U_){$('.chu')?.remove();if(SAN)return;let h='',he='';const nut=(t,a,k='xanh',tat='')=>`<button class="nut ${k}" ${a} ${tat}>${t}</button>`;
 if(chon){const q=S.ben[0].tay.find(x=>x.u===chon.u),t=q&&THE[q.id];
  if(t){he=t.he;const sai=t.loai==='di'?S.buoc!=='u':S.buoc!=='can',goi=U_.length?U_[0].k==='u'?'Chọn ống trống.':U_[0].dich?'Chọn một con.':'':t.phi>S.ben[0].dich?'Chưa đủ Dịch.':sai?(t.loai==='di'?'Dị thể thả ở bước Ủ.':'Để dành cho bước Can thiệp.'):'Chưa dùng được lúc này.';h=`<div><b>${t.ten}</b>${t.loai==='di'?`Ủ ${t.u} độ. `:''}${moTa(t)} <span class="goi">${goi}</span></div>${U_.length&&U_[0].k==='la'&&!U_[0].dich?nut('Dùng','data-dung'):''}`}
  else if(chon.k==='chieu'){const c=NGUOI[S.ben[0].nguoi].chieu;h=`<div><b>${c.ten}</b>${c.chu} <span class="goi">${c.dich?'Chọn một con.':''}</span></div>${c.dich?'':nut('Dùng','data-dung')}`}
  else if(chon.k==='van')h=`<div><b>Đổi dịch</b>Dịch cùng hệ thì con đó chín nhanh gấp đôi.<div class="van">${Object.keys(HE).map(k=>{const ok=H.some(a=>a.k==='dich'&&a.he===k);return `<button data-he="${k}" ${ok?'':'disabled'} style="--m:${MA[k]}">${HE[k].ten}</button>`}).join('')}</div></div>`;
  else if(chon.k==='hoa'){const B=S.ben[0],d=DANG[B.dang],n=NGUOI[B.nguoi];h=`<div><b>${d.ten}</b>${d.chu}${U_.length?'':` <span class="goi">${B.moc>=n.can?'Dùng ở bước Can thiệp.':`${n.moc} ${B.moc}/${n.can}. ${n.canMoc}.`}</span>`}</div>${U_.length?nut('Hóa','data-dung'):''}`}
  else if(chon.k==='ong'){const u=S.ben[0].o[chon.o],t=THE[u.id],k=T.duKien(S,0,chon.o),g=giu.includes(chon.o);he=t.he;h=`<div><b>${t.ten}</b>Chín ${u.chin}/${t.u}, lúc mở là ${k}: ${BAC[T.bac(u.id,k)]}. ${moTa(t)}</div>${S.buoc==='u'?(U_.length?nut('Nuôi<br>1 Dịch','data-nuoi'):''):g?nut('Bỏ giữ','data-giu','chinh'):nut('Giữ nắp','data-giu','',coGiu()?'':'disabled')}`}}
 else if(xem){const t=THE[xem.id||xem];if(t){he=t.he;h=`<div><b>${t.ten}${xem.u?` · ${BAC[T.bac(t.id,xem.k)]} khi mở`:''}</b>${moTa(t)}</div>`}else h=`<div>${xem}</div>`}
 if(h){const d=document.createElement('div');d.className='chu he-'+he+(chon?'':' nhac');if(!KC.n)d.style.top=U_[0]?.dich?.b===1?'58%':'31%';d.innerHTML=h;$('.dau').append(d)}}

async function lamDi(a){if(ban||!S)return;ban=true;chon=null;xem=null;const cu=luot_;let r;try{r=T.di(S,a,{chup:true})}catch(e){ban=false;console.warn(e);ve();return}
 if(a.k==='thoi')AM.keu('can');await chay(r.e);if(cu!==luot_)return;S=r.s;ban=false;luuTran();tiep()}
async function tiep(){ve();if(S.xong!=null)return ketThuc();if(S.den===1){const cu=luot_;ban=true;ve();await ms(380);if(cu!==luot_)return;const a=T.nghi(S,banNay().kho,Math.random);ban=false;lamDi(a)}else{nhanh=1;ve();nhac()}}
function nhac(){const s=kho.doc(),v=s.nhac2||0,u=S.buoc==='u',M=S.ben[0],N=[[()=>u,'Bước Ủ: kéo một hồ sơ dị thể vào ống trống. Con nào cũng cần thời gian để chín.'],[()=>u&&T.con(S,0).length,'Vạch dưới ống là độ chín. Chạm vào con đang ủ để nuôi nhanh hơn.'],[()=>!u,'Bước Can thiệp: dùng Vật chất hay Bảo hộ. Chạm một ống để giữ nắp, ủ tiếp vòng sau.'],[()=>!u,'Xong thì bấm Mở bể. Hai đàn tự đánh theo vai của chúng.'],[()=>S.vong>1&&u,'Mắt xích giữa hai ống là thế đứng tốt. Giữ lâu một lá để đọc cả hồ sơ.']];if(v<N.length&&N[v][0]()&&!chon){xem=N[v][1];veChu([]);kho.sua(q=>q.nhac2=v+1)}}

// ── hạt: bào tử, tàn lửa, mưa, bọt trong ống, và mảnh vỡ khi va chạm
let cv,g,HA=[],dl=1;const cd=()=>{cv=$('#hat');if(!cv)return;g=cv.getContext('2d');dl=Math.min(1.5,devicePixelRatio||1);cv.width=innerWidth*dl;cv.height=innerHeight*dl;ONG=null};
const no=(x,y,n,mau,v=6)=>{if(it.matches)return;for(let i=0;i<n;i++){const a=Math.random()*6.3,s=v*(.35+Math.random());HA.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.7-v*.45,l:1,k:.022+Math.random()*.03,r:2+Math.random()*5,c:mau[i%mau.length],q:Math.random()*6,n:1})}};
let tk=0,ONG=null;function khung_(t){requestAnimationFrame(khung_);if(document.hidden||!g||!cv?.isConnected||t-tk<15)return;const b=Math.min(3,(t-tk)/16.7);tk=t;const hi=S?.hien;
 if(!it.matches){if(HA.length<(hi?60:26)&&Math.random()<(hi?.7:.16)*b){const X=Math.random()*innerWidth;if(hi==='mua-pha-le')HA.push({x:X,y:-8,vx:.4,vy:7+Math.random()*3,l:1,k:.009,r:2.4,c:'#a9dcf5',q:.2,m:1});else if(hi==='dem-ri-mau')HA.push({x:X,y:innerHeight*.14,vx:0,vy:2.4+Math.random()*2,l:1,k:.008,r:2.6,c:'#c22d1c',q:0,m:1});else HA.push({x:X,y:innerHeight*(.2+Math.random()*.6),vx:(Math.random()-.5)*.35,vy:-.25-Math.random()*.4,l:1,k:.006,r:1+Math.random()*1.6,c:['dao','cong'].includes(Do.nen==='theo'?banNay().nen:Do.nen)?'#b9ef52':'#ffb04a',q:0})}
  if(!SAN&&S&&Math.random()<.22*b){ONG??=$$('#c .o').map(e=>{const r=e.getBoundingClientRect();return [e,r]});const [e,r]=ONG[Math.random()*6|0]||[];if(e?.classList.contains('co'))HA.push({x:r.x+r.width*(.25+Math.random()*.5),y:r.bottom-r.height*.2,vx:0,vy:-.7-Math.random()*.6,l:.9,k:.9/(r.height*.55/1),r:1.2+Math.random()*2.2,c:'#eaffdd',q:0,bo:1})}}
 g.setTransform(dl,0,0,dl,0,0);g.clearRect(0,0,innerWidth,innerHeight);HA=HA.filter(p=>(p.l-=p.k*b)>0);
 for(const p of HA){p.x+=p.vx*b;p.y+=p.vy*b;if(p.n){p.vy+=.42*b;p.vx*=.97;p.q+=.2*b;g.globalAlpha=Math.min(1,p.l*2);g.save();g.translate(p.x,p.y);g.rotate(p.q);g.beginPath();g.moveTo(-p.r,p.r*.5);g.lineTo(0,-p.r);g.lineTo(p.r,p.r*.6);g.closePath();g.lineWidth=2;g.strokeStyle='#140b09';g.stroke();g.fillStyle=p.c;g.fill();g.restore()}
  else if(p.bo){g.globalAlpha=Math.min(.75,p.l*2);g.lineWidth=1.3;g.strokeStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.stroke()}else{g.globalAlpha=p.m?.6*Math.min(1,p.l*3):Math.sin(p.l*3.14)*.7;g.fillStyle=p.c;if(p.m)g.fillRect(p.x,p.y,1.6,p.r*4);else{g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}}}g.globalAlpha=1}
requestAnimationFrame(khung_);

// ── hoạt cảnh: lấy đà → va chạm → thu về
const oDich=d=>$(`[data-cho="o:${d.b}:${d.o}"]`),matE=b=>$(b?'.b1 .mat':'.b0 .mat');
const tam=e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r]},lech=x=>(x/innerWidth-.5)*1.2,chayA=async(e,k,o)=>{if(!e?.isConnected)return;const a=e.animate(k,typeof o==='number'?{duration:dur(o)}:{...o,duration:dur(o.duration)});try{await a.finished}catch{}return a};
const rung=(n=6)=>it.matches||$('#c')?.animate([{transform:'none'},{transform:`translate(${n}px,${-n*.6}px)`},{transform:`translate(${-n*.7}px,${n*.5}px)`},{transform:`translate(${n*.3}px,0)`},{transform:'none'}],{duration:210});
function so(e,t,c=''){if(!e)return;const [x,y]=tam(e),n=document.createElement('div');n.className='num '+c;n.textContent=t;n.style.cssText=`left:${x}px;top:${y}px`;$('.dau').append(n);chayA(n,[{scale:.3,opacity:0},{scale:1.35,opacity:1,offset:.14},{scale:1,offset:.28},{scale:1,opacity:1,offset:.75},{opacity:0,transform:'translateY(-26px)'}],900).then(()=>n.remove())}
async function bien(t,p='',he='',d=640){const n=document.createElement('div');n.className='bien he-'+he;n.innerHTML=t+(p?`<small>${p}</small>`:'');$('.dau').append(n);chayA(n,[{opacity:0,clipPath:'inset(0 50%)'},{opacity:1,clipPath:'inset(0)'}],150);await ms(d);n.remove()}
async function gio(id,t='',d=820){const n=document.createElement('div');n.className='nay';n.innerHTML=(t?`<em>${t}</em>`:'')+the(id);$('.dau').append(n);AM.keu('cam');await chayA(n,[{opacity:0,transform:'translateY(-46%) rotate(-9deg) scale(.7)'},{opacity:1,transform:'translateY(3%) rotate(1.5deg) scale(1.03)',offset:.75},{transform:'none'}],{duration:240,easing:'ease-out'});await ms(d);chayA(n,[{},{opacity:0,transform:'scale(.86) translateY(16%)'}],110).then(()=>n.remove())}
async function moHoi(){const cu=luot_,d=document.createElement('div');d.className='mo';ban=true;d.innerHTML=`<b>HỒI ${['MỘT','HAI','BA'][BAN.indexOf(banNay())]}</b><i></i><h1>${banNay().ten.toUpperCase()}</h1>`;$('.dau').append(d);AM.keu('hoi1');chayA($('i',d),[{scale:'0 1'},{scale:1}],{duration:380,easing:'cubic-bezier(.2,.9,.2,1)'});await ms(1050);await chayA(d,[{clipPath:'inset(0)'},{clipPath:'inset(50% 0)'}],{duration:240,easing:'cubic-bezier(.7,0,1,1)'});d.remove();$('#c')?.animate([{transform:'scale(1.14)'},{transform:'none'}],{duration:dur(700),easing:'cubic-bezier(.1,.8,.2,1)'});return cu===luot_}
const PHEP={dich:['brightness(2) sepia(1) hue-rotate(40deg)',['#b9ef52','#5f9b2a','#dff7a6'],'dich'],lua:['brightness(2.4) sepia(1) saturate(5) hue-rotate(-22deg)',['#ff8a2c','#ffd27a','#c2331a'],'lua'],muc:['brightness(.15)',['#0c0909','#241a1c','#efe2c4'],'muc']};
async function troi(v,id,p){const [f,m,k]=PHEP[p]||PHEP.dich,q=$('.q',v),[x,y,r]=tam(v);AM.keu(k,{lech:lech(x)});setTimeout(()=>{no(x,y+r.height*.28,12,m,5);AM.giong(id,'ra',lech(x))},dur(300));
 await chayA(q,[{transform:'translateY(-70%) scale(.3)',filter:'brightness(0)'},{transform:'translateY(6%) scale(.5,.36)',filter:'brightness(0)',offset:.38,easing:'cubic-bezier(.1,.9,.3,1)'},{transform:'translateY(-8%) scale(.9,1.12)',filter:f,offset:.68},{transform:'scale(1.06,.93)',filter:'none',offset:.85},{transform:'none'}],560)}
const giat=(e,m=1.9)=>chayA(e,[{transform:'none'},{transform:'translateX(7px) rotate(4deg) scale(.95)',filter:`brightness(${m})`,offset:.22},{transform:'translateX(-3px)',offset:.6},{transform:'none'}],320);

// ── sân xổng
const conE=u=>$(`.con[data-u="${u}"]`),choSan=(b,o)=>KC.n?[o===3?(b?80:20):[32,50,68][o],b?46:73]:[o===3?50:[21,50,79][o],o===3?(b?27:77.5):b?42.5:62];
function themCon(x){const [l,t]=choSan(x.b,x.o),w=KC.cw*(KC.n?(x.o===3?.15:.118):(x.o===3?.34:.27)),e=document.createElement('div'),ten=x.id[0]==='*'?DANG[x.id.slice(1)].ten:THE[x.id].ten;e.className=`con con${x.b} bac${x.bac} he-${x.he}${x.con?' con_':''}`;e.dataset.u=x.u;e.style.cssText=`left:${l}%;top:${t}%;width:${w}px;height:${w*1.04}px;z-index:${10+Math.round(t)}`;
 e.innerHTML=`${IM(hinhCon(x.id),'q')}<b class="so suc">${x.suc}</b><b class="so ben">${x.ben}</b>${IM('khung/vai-'+x.vai+'.webp','vaic')}<span class="tag">${ten}</span>${x.kho?'<i class="chec">Che</i>':''}`;$('.san').append(e);x.e=e;return e}
const capNhat=x=>{const s=$('.suc',x.e),b=$('.ben',x.e);s.textContent=x.suc;b.textContent=Math.max(0,x.ben);b.classList.toggle('kem',x.ben<x.max)};
const nhan=(x,t)=>{const n=document.createElement('div');n.className='loinhan';n.textContent=t;x.e.append(n);chayA(n,[{opacity:0,translate:'-50% 40%'},{opacity:1,translate:'-50% 0',offset:.2},{opacity:1,offset:.8},{opacity:0}],820).then(()=>n.remove())};
const TR={ // sự kiện trong trận xổng: không có ảnh chụp trạng thái, sân tự giữ số
 async nhip(e){await ms(e.n===1?160:240)},
 async danh(e){const x=SAN[e.u],y=SAN[e.den];if(!x||!y)return;const [a,b]=tam(x.e),[c,d]=tam(y.e),X=c-a,Y=d-b,xa=x.vai==='xa';AM.giong(x.id,'danh',lech(a));if(x.id[0]==='*')AM.keu('gam',{v:.5,toc:1.3});x.e.style.zIndex=99;
  await chayA(x.e,[{transform:'none'},{transform:`translate(${-X*.09}px,${-Y*.09+6}px) scale(1.08,.92)`}],{duration:150,easing:'ease-out',fill:'forwards'});AM.keu('vut',{lech:lech(a)});
  if(xa){const m=document.createElement('div');m.className='dan';m.style.background=MA[x.he];$('.dau').append(m);chayA(x.e,[{transform:`translate(${-X*.09}px,${-Y*.09+6}px) scale(1.08,.92)`},{transform:`translate(${X*.05}px,${Y*.05}px) scale(.94,1.08)`},{transform:'none'}],200);await chayA(m,[{transform:`translate(${a}px,${b}px) rotate(${Math.atan2(Y,X)}rad) scaleX(.5)`},{transform:`translate(${c}px,${d}px) rotate(${Math.atan2(Y,X)}rad) scaleX(1.6)`}],{duration:130,easing:'cubic-bezier(.6,0,1,1)'});m.remove();x.e.getAnimations().forEach(z=>z.cancel())}
  else{if(x.id[0]==='*')$('.q',x.e).src=U('nguoi/'+FORM[x.id.slice(1)]+'-attack45.webp');await chayA(x.e,[{transform:`translate(${-X*.09}px,${-Y*.09+6}px) scale(1.08,.92)`},{transform:`translate(${X*.7}px,${Y*.7}px) scale(1.02,1.12)`}],{duration:90,easing:'cubic-bezier(.7,0,1,1)',fill:'forwards'});x.ve=[X,Y]}
  AM.keu(e.n>=5?'nang':'trung',{lech:lech(c)});no(a+X*.88,b+Y*.88,10+e.n*2,['#ff5a38','#ffd27a','#f3e6c4'],6+e.n*.6);rung(3+Math.min(8,e.n));await ms(55)},
 async trung(e){const y=SAN[e.u];if(!y)return;y.ben-=e.n;capNhat(y);so(y.e,'-'+e.n);if(e.ly)nhan(y,{khac:'Khắc!',dap:'Vỡ băng!',no:'Nổ!',gai:'Gai!'}[e.ly]);giat(y.e);if(e.ly==='gai'||e.ly==='no')AM.keu('trung',{v:.5});await thuVe();await ms(e.ly==='no'?200:70)},
 async do(e){const y=SAN[e.u];if(!y)return;so(y.e,'Chặn','b');AM.keu('giap');$('.chec',y.e)?.remove();await thuVe();await ms(120)},
 async va(e){const y=SAN[e.den];if(!y)return;y.ben+=e.n;capNhat(y);so(y.e,'+'+e.n,'x');AM.keu('hoi',{v:.5});if(e.u!==e.den)chayA(SAN[e.u].e,[{transform:'none'},{transform:'translateY(-9px) scale(1.06)'},{transform:'none'}],240);await ms(210)},
 async lon(e){const y=SAN[e.u];if(!y)return;y.suc+=e.a;y.ben+=e.c;y.max+=e.c;capNhat(y);so(y.e,`+${e.a}${e.c?'/+'+e.c:' Sức'}`,'x');AM.keu('dien',{v:.5});chayA(y.e,[{transform:'none'},{transform:'scale(1.16)',filter:'brightness(1.5)'},{transform:'none'}],240);await ms(170)},
 async rung(e){const y=SAN[e.u];if(!y)return;so(y.e,'Lạnh','b');AM.keu('bang',{v:.6});y.e.classList.add('lanh');await ms(140)},
 async lo(e){const y=SAN[e.u];if(!y)return;nhan(y,e.ly==='lạnh'?'Còn cóng':'Mới sinh');chayA(y.e,[{translate:'0'},{translate:'-4px'},{translate:'4px'},{translate:'0'}],220);await ms(260);y.e.classList.remove('lanh')},
 async no(e){const x=SAN[e.u];if(x){const [a,b]=tam(x.e);no(a,b,26,['#ff8a2c','#ffd27a','#c2331a'],10);AM.keu('nang');rung(8)}await ms(110)},
 async nuot(e){const x=SAN[e.u],y=SAN[e.den];if(!x||!y)return;nhan(x,'Nuốt!');AM.giong(x.id,'danh');const [a,b]=tam(x.e),[c,d]=tam(y.e);chayA(x.e,[{transform:'none'},{transform:`translate(${(c-a)*.5}px,${(d-b)*.5}px) scale(1.2)`,offset:.5},{transform:'none'}],520);await chayA(y.e,[{},{transform:`translate(${(a-c)*.5}px,${(b-d)*.5}px) scale(.1) rotate(50deg)`,opacity:0}],{duration:280,fill:'forwards'});AM.keu('dat')},
 async chet(e){const x=SAN[e.u];if(!x)return;await thuVe();if(!e.nuot){const [a,b]=tam(x.e);AM.giong(x.id,'chet',lech(a));AM.keu('vo',{lech:lech(a)});no(a,b,16,[MA[x.he],'#2a1a16','#f0e2c2'],7);await chayA(x.e,[{},{transform:'scale(1.06)',filter:'brightness(2.2)',offset:.25},{transform:'scale(.7) translateY(24%)',opacity:0,filter:'brightness(0)'}],{duration:300,fill:'forwards'})}x.e.remove();delete SAN[e.u]},
 async sinh(e){const x={u:e.u,b:e.b,o:e.o,id:e.id,suc:2,ben:2,max:2,vai:'lu',he:THE[e.id].he,bac:0,con:1};SAN[e.u]=x;themCon(x);AM.keu('dich',{v:.6});await chayA(x.e,[{transform:'scale(.1)',filter:'brightness(3)'},{transform:'scale(1.15)'},{transform:'none'}],240)}
};
async function thuVe(){for(const u in SAN||{}){const x=SAN[u];if(!x.ve)continue;const [X,Y]=x.ve;x.ve=null;x.e.getAnimations().forEach(z=>z.cancel());chayA(x.e,[{transform:`translate(${X*.7}px,${Y*.7}px)`},{transform:`translate(${X*.2}px,${Y*.2-14}px) scale(.97,1.04)`,offset:.6},{transform:'scale(1.05,.95)',offset:.86},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,.7,.3,1)'}).then(()=>{x.e.style.zIndex='';if(x.id[0]==='*')$('.q',x.e).src=U(hinhCon(x.id))})}}

const TRUOC={
 async choi(e){const t=THE[e.id];if(e.b===1)await gio(t.loai==='bay'?null:e.id,t.loai==='bay'?'Úp một Bảo hộ':'',t.loai==='bay'?420:t.loai==='di'?480:980);else if(t.loai!=='di'){AM.keu('giay');if(t.loai!=='bay')await gio(e.id,'',300)}},
 async sap(e){AM.keu('bay');rung(6);await gio(e.id,e.b?'Dính Bảo hộ!':'Bảo hộ chặn được!',980)},
 async go(e){AM.keu('vo',{v:.5});await gio(e.id,'Bảo hộ bị gỡ',620)},
 async chieu(e){AM.keu('dien');await bien(NGUOI[S.ben[e.b].nguoi].chieu.ten,'',NGUOI[S.ben[e.b].nguoi].he,e.b?560:260)},
 async hoa(e){const d=DANG[e.dang],f=FORM[e.dang]&&!(e.b===1&&banNay().mat),kh=e.b===1&&banNay().mat,n=document.createElement('div'),A=f?`nguoi/${FORM[e.dang]}-idle.webp`:kh?`nguoi/${kh}.webp`:'khung/lung-mat.webp',B=f?`nguoi/${FORM[e.dang]}-attack45.webp`:A;n.className='hoaq';n.innerHTML=`<div class="r"></div>${IM(A)}${IM(B)}<b>${d.ten}</b>`;$('.dau').append(n);const [r,a,b,t]=n.children;b.style.opacity=t.style.opacity=0;
  AM.keu('hoi1',{v:.6});chayA(r,[{transform:'scaleX(0)'},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.9,.2,1)'});a.style.transform=b.style.transform='translateX(-50%)';await chayA(a,[{transform:'translate(-50%,12%) scale(.9)',filter:'brightness(0)'},{transform:'translate(-50%,4%) scale(.94)',filter:'brightness(0)',offset:.5},{transform:'translate(-50%,6%) scale(1.03,.9)',filter:'brightness(0) drop-shadow(0 0 14px #b9f53a)'}],480);
  a.style.opacity=0;b.style.opacity=t.style.opacity=1;AM.keu('gam',{v:.95,toc:e.dang==='qua-tai'?.82:1});rung(11);no(innerWidth/2,innerHeight*.5,30,['#e2452b','#c9ff57','#f0e2c2'],11);chayA(b,[{transform:'translate(-50%,0) scale(1.24)',filter:'brightness(2)'},{transform:'translate(-50%,0)'}],{duration:210,easing:'ease-out'});chayA(t,[{transform:'translateX(60px) scale(1.5)',opacity:0},{transform:'none',opacity:1}],190);await ms(1050);await chayA(n,[{opacity:1},{opacity:0}],180);n.remove()},
 async vong(e){giuDich=null;giu=[];SAN=null;$('.san')?.remove();$('.dau').classList.remove('xong');AM.nhac(banNay().nhac+'-alt');await bien('Vòng '+e.n,`${LUAT.dich[e.n-1]} Dịch mới`,'anh',760)},
 async buoc(){AM.keu('dien');await bien('Can thiệp','giúp bể mình hoặc phá bể địch','sat',720)},
 async khoa(e){giuDich=e.giu[1];giu=e.giu[0];if(e.giu.flat().length)AM.keu('bay')},
 async xong(e){const D=$('.dau');AM.nhac(banNay().nhac+'-hook');await bien('XỔNG','','mau',520);SAN={};const n=document.createElement('div');n.className='san';$('#c').append(n);D.classList.add('xong');AM.keu('mobe');rung(7);
  const L=e.san.map(x=>({...x}));for(const x of L){SAN[x.u]=x;const c=themCon(x),s=x.o<3?$('.v',oDich(x)):matE(x.b);const [a,b]=s?tam(s):tam(c),[p,q]=tam(c);if(x.o<3){oDich(x).classList.add('trong');no(a,b,8,['#dff7e6',MA[S.ben[x.b].he]],5)}
   chayA(c,[{transform:`translate(${a-p}px,${b-q}px) scale(.8)`,opacity:.2},{transform:`translate(${(a-p)*.5}px,${(b-q)*.5-46}px) scale(1.12)`,opacity:1,offset:.5},{transform:'scale(1.12,.86)',offset:.82},{transform:'none'}],{duration:520,easing:'ease-in-out'}).then(()=>AM.giong(x.id,'ra',lech(p)))}ve();await ms(760);
  const bi=L.filter(x=>x.bac===2);for(const x of bi){nhan(x,'Biến dị!')}if(bi.length)await ms(500)},
 async ketvong(e){await thuVe();await ms(420);const w=e.thang;AM.keu(w===0?'thang':'thua',{v:.55});ban=true;if(nhanh<1)nhanh=1;
  const cu=luot_,h=hop(`<h3 style="font-size:40px;color:${w===0?'#d7ff7a':w===1?'#ff7a5c':'#ffd27a'}">${w===0?'Thắng vòng '+S.vong:w===1?'Thua vòng '+S.vong:'Vòng '+S.vong+' hòa'}</h3><p>${w==null?'Mỗi bể mất 1 Ổn định.':`Còn ${e.con[w]} con đứng. ${w===0?'Bể địch':'Bể mình'} mất <b>${e.n}</b> Ổn định.`}</p><ul class="visao">${e.ly.map(l=>`<li class="${l.b===0?'ta':'dc'}"><small>${l.b===0?'Bể mình':'Bể địch'}</small>${l.chu}</li>`).join('')}</ul><button class="nut chinh" id="vongtiep" style="width:100%">Tiếp</button>`);
  await new Promise(r=>{const x=()=>{h.remove();r()};$('#vongtiep',h).onclick=x;h.addEventListener('click',v=>{if(v.target===h)v.stopImmediatePropagation()},true)});if(cu!==luot_)return;SAN=null;$('.san')?.remove();$('.dau').classList.remove('xong');$$('.trong').forEach(x=>x.classList.remove('trong'))}
};
const SAU={
 async uom(e){const v=$('.v',oDich(e.d));if(v)await troi(v,e.id,e.d.b?'dich':Do.phep)},
 async rut(e){if(e.b===0)AM.keu('cam',{v:.45});await ms(e.b?50:120)},
 async nuoi(e){const o=oDich(e.d);AM.keu('dich');so(o,'+1 chín','x');chayA($('.v',o),[{transform:'none'},{transform:'scale(1.14,.9)'},{transform:'scale(.95,1.1)'},{transform:'none'}],360);await ms(320)},
 async chin(e){const o=oDich(e.d);if(e.tu){chayA($('.pips',o),[{scale:1},{scale:1.5},{scale:1}],240);AM.keu('dien',{v:.3});await ms(90);return}so(o,(e.n>0?'+':'')+e.n+' chín',e.n>0?'x':'b');AM.keu(e.n>0?'dich':'bang',{v:.5});giat($('.v',o),e.n>0?1.5:.6);await ms(260)},
 async dich(e){AM.keu('mobe',{v:.5});for(let i=0;i<3;i++)chayA($('.dichl',oDich({b:e.b,o:i})),[{height:'8%'},{}],420);so(oDich({b:e.b,o:1}),'Dịch '+HE[e.he].ten,'x');await ms(430)},
 async tang(e){const o=oDich(e.d),t=[e.a&&(e.a>0?'+':'')+e.a+' Sức',e.c&&(e.c>0?'+':'')+e.c+' Bền'].filter(Boolean).join(' ');so(o,t,e.a+e.c>0?'x':'');AM.keu(e.a+e.c>0?'dien':'vo',{v:.5});giat($('.v',o),1.5);await ms(240)},
 async lanh(e){const o=oDich(e.d),[x,y]=tam(o);so(o,'Lạnh','b');AM.keu('bang',{lech:lech(x)});no(x,y,9,['#dff5ff','#7cc8ea'],4);chayA($('.bg',o),[{clipPath:'inset(100% 0 0 0)',transform:'scale(1.15)'},{clipPath:'inset(0)',transform:'none'}],{duration:240,easing:'cubic-bezier(.1,.9,.3,1)'});await ms(270)},
 async chan(e){so(oDich(e.d),'Được che','b');AM.keu('giap');await ms(260)},async che(e){so(oDich(e.d),'Che','b');AM.keu('giap',{v:.5});await ms(200)},
 async dao(e){const a=oDich({b:e.b,o:e.o}),b=oDich({b:e.b,o:e.j}),d=tam(b)[0]-tam(a)[0];AM.keu('vut');for(const [x,k] of [[a,d],[b,-d]])chayA($('.v',x),[{transform:`translateX(${k}px)`},{transform:`translateX(${k/2}px) translateY(-24px)`},{transform:'none'}],380);await ms(380)},
 async bao(e){AM.keu('nap');chayA($('.y'+e.b),[{scale:1.8,opacity:0},{scale:1,opacity:1}],240);await ms(200)},async hien(){AM.keu('hoi1',{v:.6});await ms(420)},async vao(){await ms(80)},
 async mat(e){const m=matE(e.b);so(m,'-'+e.n);AM.keu(e.n>2?'nang':'trung',{v:.6,toc:.85});giat(m);if(!e.b)rung(5);await ms(330)},
 async thoi(e){if(e.b&&S.xong==null){AM.keu('can',{v:.4})}},
 async luot(e){if(e.b!==0)return;await ms(60)}
};
async function chay(es){const cu=luot_;for(const e of es){if(cu!==luot_)return;if(TR[e.k]&&!e.s){if(SAN)await TR[e.k](e);continue}if(e.k==='ketvong')await TRUOC.ketvong(e);else if(TRUOC[e.k])await TRUOC[e.k](e);if(cu!==luot_)return;S=e.s||S;ban=true;ve();if(SAU[e.k])await SAU[e.k](e)}}
function ketThuc(){const thang=S.xong===0,b=banNay();let q='';if(!tr.tra){tr.tra=true;if(thang){const r=kho.thuong(tr.ma,tr.ban,tr.la||[]);if(r.ok)q=`<p class="tot">+${r.xu} Xu, +${r.giay} Giấy ảnh, +${r.hoa} Hóa chất, ${Object.keys(r.tieu).map(k=>'Tiêu bản '+THE[k].ten).join(', ')}</p>`}luuTran()}
 AM.keu(thang?'thang':'thua');AM.nhac('xac-intro');const h=hop(`<h3 style="font-size:46px;color:${thang?'#d7ff7a':'#ff7a5c'}">${thang?'Thắng rồi':S.xong==='hoa'?'Hòa':'Thua ván này'}</h3><p>${b.doi} · Ổn định ${S.ben[0].on} : ${S.ben[1].on}</p><ul class="visao">${S.lich.map(l=>`<li class="${l.thang===0?'ta':'dc'}">Vòng ${l.vong}: ${l.thang===0?'mình thắng':l.thang===1?'địch thắng':'hòa'}. ${l.ly[0]?.chu||''}</li>`).join('')}</ul>${q}<div class="doi"><button class="nut" id="ve">Về</button><button class="nut chinh" id="lai">Chơi lại</button></div>`);
 h.addEventListener('click',e=>{if(e.target===h)e.stopImmediatePropagation()},true);$('#ve',h).onclick=()=>{luot_++;S=null;trangChu()};$('#lai',h).onclick=()=>vaoTran(tr.ban)}

// ── Nhập liệu trong trận: chạm, kéo thả, bàn phím dùng chung một đường
function toi(cho){if(!S||S.den!==0||ban||S.xong!=null)return;xem=null;const [k,x,y]=cho.split(':');
 if(k==='tay'){const u=+x;AM.keu('cam');chon=chon?.k==='the'&&chon.u===u?null:{k:'the',u};return ve()}
 const b=+x,o=+y,U_=ung();if(chon&&chon.k!=='ong'){const a=U_.find(a=>a.k==='u'?b===0&&a.o===o:a.dich&&a.dich.b===b&&a.dich.o===o);if(a)return lamDi(a)}
 const u=S.ben[b].o[o],c=chon;chon=null;if(u&&b===0&&!(c?.k==='ong'&&c.o===o)){AM.keu('tha');chon={k:'ong',o}}else if(u&&b===1&&!c)xem={id:u.id,u:u.u,k:T.duKien(S,1,o)};ve()}
const dungNgay=()=>{const U_=ung();if(U_.length&&!U_[0].dich&&U_[0].k!=='u')lamDi(U_[0])};
let keo=null,giuL=0,daGiu=false,daKeo=false;const boKeo=()=>{const l=$('.la.keo');if(l){l.classList.remove('keo');l.style.removeProperty('--bx')}};
app.addEventListener('pointerdown',e=>{if(e.button)return;daGiu=false;const c=e.target.closest('[data-cho]'),la=e.target.closest('[data-id],[data-them],[data-bot]');clearTimeout(giuL);
 if(la||c?.dataset.u){const id=la?la.dataset.id||la.dataset.them||la.dataset.bot:S?.ben.flatMap(b=>b.o).find(u=>u&&u.u===+c.dataset.u)?.id;giuL=setTimeout(()=>{giuL=0;keo=null;daGiu=true;boKeo();if(id)xemThe(id)},480)}
 if(!$('.dau')||$('.hop'))return;if(S?.den===1||SAN)nhanh=.4;if(!c||!c.dataset.cho.startsWith('tay'))return;keo={u:+c.dataset.cho.split(':')[1],x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,rx:0,ry:0,di:false}});
addEventListener('pointermove',e=>{if(!keo)return;if(!keo.di){if(Math.hypot(e.clientX-keo.x,e.clientY-keo.y)<11)return;clearTimeout(giuL);keo.di=true;if(ban||S.den!==0||S.xong!=null){keo=null;return}chon={k:'the',u:keo.u};xem=null;AM.keu('cam');ve();keo.la=$(`.la[data-id2="${keo.u}"]`);keo.la.classList.add('keo');$('.chu')?.remove()}
 const vx=e.clientX-keo.px,vy=e.clientY-keo.py;keo.px=e.clientX;keo.py=e.clientY;keo.ry+=(Math.max(-34,Math.min(34,vx*2.6))-keo.ry)*.35;keo.rx+=(Math.max(-30,Math.min(30,-vy*2.6))-keo.rx)*.35;keoVe()});
function keoVe(){const l=keo.la;l.style.setProperty('--bx',50-keo.ry*2+'%');l.style.transform=`perspective(620px) translate(${keo.px-innerWidth/2}px,${keo.py-innerHeight+l.offsetHeight*.5}px) rotateX(${keo.rx}deg) rotateY(${keo.ry}deg) scale(1.16)`}
setInterval(()=>{if(keo?.la){keo.rx*=.8;keo.ry*=.8;keoVe()}},24);
addEventListener('pointerup',e=>{clearTimeout(giuL);const k=keo;keo=null;boKeo();if(!k||!k.di)return;daKeo=true;setTimeout(()=>daKeo=false,60);
 const d=document.elementsFromPoint(e.clientX,e.clientY).map(z=>z.closest?.('[data-cho]')).find(z=>z&&!z.dataset.cho.startsWith('tay'))?.dataset.cho,U_=ung(),cao=e.clientY<innerHeight-KC.l*1.4-26;
 if(U_.length&&U_[0].k!=='u'&&!U_[0].dich&&cao)return dungNgay();if(d&&U_.length){const [,b,o]=d.split(':').map(Number),a=U_.find(a=>a.k==='u'?b===0&&a.o===o:a.dich&&a.dich.b===b&&a.dich.o===o);if(a)return lamDi(a)}
 if(!(cao&&!U_.length))chon=null;ve()});
addEventListener('pointercancel',()=>{clearTimeout(giuL);keo=null;boKeo();if(chon&&$('.dau')){chon=null;ve()}});
app.addEventListener('click',e=>{AM.mo();if(daGiu){daGiu=false;return}if(daKeo||e.target.closest('.hop'))return;const t=q=>e.target.closest(`[data-${q}]`),g=q=>t(q)?.dataset[q];
 if($('.dau')){if(t('thoat')){const h=hop('<h3>Rời bàn?</h3><p>Trận được giữ lại, lúc nào vào cũng chơi tiếp được.</p><div class="doi"><button class="nut" data-dong>Ở lại</button><button class="nut chinh" id="roi">Rời bàn</button></div><button class="nut" id="loa2" style="width:100%;margin-top:8px">Âm thanh</button>');$('#roi',h).onclick=()=>{luot_++;S=null;SAN=null;trangChu()};$('#loa2',h).onclick=()=>{h.remove();hopLoa()};return}
  if(SAN)return;const mo=k=>{if(ban||S.den!==0)return;AM.keu('tha');chon=chon?.k===k?null:{k};xem=null;ve()};
  if(t('het')){if(!ban&&S.den===0&&S.xong==null)lamDi({k:'thoi',giu:[...giu]});return}if(t('dung'))return dungNgay();if(t('nuoi')){const a=ung()[0];if(a)lamDi(a);return}if(t('he')){lamDi({k:'dich',he:g('he')});return}
  if(t('giu')){const o=chon.o;AM.keu('nap');giu=giu.includes(o)?[]:[o];chon=null;return ve()}
  if(t('chieu'))return mo('chieu');if(t('van'))return mo('van');if(t('hoa')){if(S.ben[0].hoa)return;return mo('hoa')}
  if(t('buoc')){chon=null;xem='Mỗi vòng ba bước: Ủ, Can thiệp, rồi Xổng cho hai đàn tự đánh. Ba vòng thì xong trận.';return ve()}if(t('ly')){chon=null;xem=g('ly').split(',').map(k=>LY[k]).join(' ');return ve()}if(t('bao1')){chon=null;xem='Địch đang úp một Bảo hộ. Lần phá rối kế tiếp của mình sẽ bị chặn.';return ve()}
  if(t('xem1')){chon=null;const K=S.ben[1],n=NGUOI[K.nguoi];xem=`${banNay().doi} dùng bộ ${BO[banNay().bo].ten}. ${n.moc} ${K.moc}/${n.can}${K.hoa?', đã biến hình':''}.`;return ve()}if(t('xem')){chon=null;xem=g('xem');return ve()}
  const c=t('cho');if(c)return toi(c.dataset.cho);if(chon||xem){chon=null;xem=null;ve()}return}
 if(e.target.closest('button'))AM.keu('tha',{v:.5});if(t('loa'))return hopLoa();
 if(t('di')){nhap=null;thuDo=null;return ({chu:trangChu,bo:manBo,rua:manRua,luat:manLuat,sap:manSap})[g('di')]()}
 if(t('bo')){boChon=g('bo');return giuCho(trangChu)}if(t('ban'))return vaoTran(g('ban'));if(t('tiep'))return chuyenTiep();
 if(t('quay')){quay=g('quay');maMua='';return giuCho(manSap)}if(t('thumon')){thuDo={...thuDo,[quay]:g('thumon')};maMua='';return giuCho(manSap)}if(t('thu'))return AM.giong(g('thu'));
 if(t('bo2')){boChon=g('bo2');nhap=null;return manBo()}if(t('dang')){nhap.dang=g('dang');return giuCho(manBo)}
 if(t('bot')){nhap.la.splice(nhap.la.indexOf(g('bot')),1);return giuCho(manBo)}if(t('them')){const i=g('them'),co=kho.doc().co[i],d=nhap.la.filter(x=>x===i).length;if(nhap.la.length<20&&d<Math.min(co,THE[i].don?1:2))nhap.la.push(i);return giuCho(manBo)}
 if(t('loc')){loc=g('loc');return giuCho(manBo)}if(t('boreset')){nhap=T.chep(BO[boChon]);return giuCho(manBo)}if(t('luubo')){kho.sua(s=>s.bo[boChon]=nhap);nhap=null;return trangChu()}
 if(t('mon'))return hopMon(g('mon'));if(t('t'))return giuCho(()=>thu(g('t')))});
addEventListener('contextmenu',e=>{const l=e.target.closest('[data-id]');e.preventDefault();if(l&&!$('.hop')){clearTimeout(giuL);keo=null;xemThe(l.dataset.id)}});
addEventListener('keydown',e=>{AM.mo();const h=$('.hop');if(h){if(e.key==='Escape')h.querySelector('[data-dong]')?.click();else if(e.key==='Enter')$('#vongtiep',h)?.click();return}if(!$('.dau')||!S)return;
 if(e.key==='Escape'){chon=null;xem=null;ve()}else if(e.key==='e'||e.key==='E'){if(!ban&&S.den===0&&S.xong==null)lamDi({k:'thoi',giu:[...giu]})}else if(/^[1-8]$/.test(e.key)){const q=S.ben[0].tay[e.key-1];if(q)toi('tay:'+q.u)}else if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('.la')){e.preventDefault();toi(e.target.closest('.la').dataset.cho)}else if(e.key==='Enter'&&chon)dungNgay()});
let co=0;addEventListener('resize',()=>{clearTimeout(co);co=setTimeout(()=>{if($('.dau')&&S&&!SAN){boTri();ve()}},120)});
AM.cai(kho.doc().cai);trangChu();globalThis.TBCUI={get S(){return S},get ban(){return ban},get SAN(){return SAN},get giu(){return giu},toi,lamDi,kho,H:()=>H,set nhanh(v){nhanh=v}};
})();
