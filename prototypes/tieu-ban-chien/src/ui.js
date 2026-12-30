/* TIÊU BẢN CHIẾN · giao diện "Bàn Mổ". Chỉ đọc trạng thái và gửi hành động cho luat.js, không tự tính luật. */
(()=>{'use strict';const T=globalThis.TBC,{THE,NGUOI,DANG,HE,LOAI,KW,BO,BAN,LUAT,DO,TIENG:AM}=T;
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
function the(id,{phi,s,mau}={}){const t=THE[id];if(!t)return `<div class="the">${IM('khung/lung-'+Do.lung+'.webp','k')}</div>`;
 return `<div class="the he-${t.he}">${IM('tranh/'+id+'.webp','t')}${CHO.includes(id)?'<div class="chohinh">CHỜ HÌNH DUYỆT</div>':''}${IM(khung(t.he,mau),'k')}<span class="ten${t.ten.length>13?' dai':''}">${t.ten}</span>${IM('khung/hiem-'+cap(t)+'.webp','h')}<b class="so phi${phi!=null&&phi<t.phi?' re':''}">${phi??t.phi}</b>${t.loai==='di'?`<b class="so suc">${t.suc}</b><b class="so ben">${t.ben}</b>`:IM('khung/loai-'+t.loai+'.webp','loai')}<div class="bong"></div></div>`}
const moTa=t=>[...(t.kw||[]).map(k=>`${KW[k][0]}: ${KW[k][1]}`),t.chu].filter(Boolean).join(' ')||'Không có khả năng riêng.';
const nenCua=(b,k=ngang()?'ngang':'doc',d=Do)=>`url(${U(`ban/ban-${d.ban}-${k}.webp`)}),url(${U(`ban/nen-${d.nen==='theo'?b.nen:d.nen}-${k}.webp`)})`;

// ═══ Màn ngoài trận ═══
let boChon='duy',man_='chu';const DAI={duy:'nv-duy',linh:'tre',dung:'nhan'};
const giuCho=f=>{const y=$('.man')?.scrollTop||0;f();if($('.man'))$('.man').scrollTop=y};
function ve_(k,h){man_=k;app.innerHTML=h;AM.nhac('xac-intro')}
const loaNut=s=>`<button class="nho" data-loa aria-label="Âm thanh" style="${s.cai.nhac||s.cai.tieng?'':'filter:brightness(.55)'}">♪</button>`;
const dauMan=(t,x='')=>`<div class="dau2"><button class="nho" data-di="chu" aria-label="Quay lại">‹</button><h2>${t}</h2>${x}</div>`;
function trangChu(){const s=kho.doc();Do=s.deo;if(!s.bo[boChon])boChon='duy';const b=s.bo[boChon],loi=T.kiemBo(b,s.co,s.dang);
 ve_('chu',`<main class="man"><div class="dau2" style="margin:0"><span class="xu" style="flex:1">${s.xu} Xu</span>${loaNut(s)}</div><h1 class="tieude">TIÊU BẢN <em>CHIẾN</em></h1><p class="duoi">Bản chơi thử. Dữ liệu giả, không đụng hồ sơ Quận 444.</p>
 <div class="ba">${Object.values(s.bo).map(x=>`<button class="bochon${x.id===boChon?' c':''}" data-bo="${x.id}" aria-pressed="${x.id===boChon}"><div class="the he-${NGUOI[x.nguoi].he}">${IM('tranh/'+DAI[x.id]+'.webp','t')}${IM(khung(NGUOI[x.nguoi].he),'k')}<span class="ten${x.ten.length>11?' dai':''}">${x.ten}</span>${IM('khung/hiem-2.webp','h')}</div></button>`).join('')}</div>
 <p class="motabo"><b>${b.manh}.</b> ${b.y} Điểm yếu: ${b.yeu.toLowerCase()}.${loi.length?`<br><span class="loi">${loi[0]}</span>`:''}</p>
 ${s.dangChoi?'<button class="nut xanh" data-tiep style="width:100%;margin-bottom:10px">Chơi tiếp trận dở</button>':''}
 ${BAN.map(x=>`<button class="ban1" data-ban="${x.id}" style="--n:url(${U('ban/nen-'+x.nen+'-ngang.webp')})" ${loi.length?'disabled':''}><span><b>${x.ten}</b><small>${x.doi} · ${BO[x.bo].ten}</small><small>${x.y}</small></span><strong>${['Dễ','Vừa','Khó'][x.kho]}</strong></button>`).join('')}
 <div class="bon"><button class="nut" data-di="bo">Bộ bài</button><button class="nut" data-di="rua">Phòng Rửa Ảnh</button><button class="nut" data-di="sap">Sạp Đồ Nghề</button><button class="nut" data-di="luat">Luật chơi</button></div></main>`)}
let nhap=null,loc='het';
function manBo(){const s=kho.doc();if(!nhap||nhap.id!==boChon)nhap=T.chep(s.bo[boChon]);const dem={};nhap.la.forEach(i=>dem[i]=(dem[i]||0)+1);const loi=T.kiemBo(nhap,s.co,s.dang);
 const xep=(a,b)=>THE[a].phi-THE[b].phi||THE[a].ten.localeCompare(THE[b].ten,'vi'),cung=Object.keys(s.co).filter(i=>s.co[i]>0&&(!THE[i].nguoi||THE[i].nguoi===nhap.nguoi)&&(loc==='het'||THE[i].he===loc||THE[i].loai===loc)).sort(xep);
 ve_('bo',`<main class="man">${dauMan(nhap.ten)}<div class="ba">${Object.values(s.bo).map(x=>`<button class="nut${x.id===boChon?' xanh':''}" data-bo2="${x.id}">${NGUOI[x.nguoi].ten}</button>`).join('')}</div>
 <h3 style="margin:16px 0 6px">Dạng biến hình</h3><div class="doi">${NGUOI[nhap.nguoi].dang.map(d=>{const x=DANG[d],co=s.dang.includes(d);return `<button class="nut${nhap.dang===d?' chinh':''}" data-dang="${d}" ${co?'':'disabled'} style="text-align:left">${x.ten} · ${x.moc} mốc, ${x.phi} Điện<br><span style="font-size:14px;color:#e6cf9f">${co?x.chu:'Rửa ở Phòng Rửa Ảnh.'}</span></button>`}).join('')}</div>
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

// ── Sạp Đồ Nghề: thử trước trên bàn, thích mới mua
let quay='ban',thuDo=null,maMua='';
function manSap(){const s=kho.doc();thuDo??={...s.deo};const id=thuDo[quay],m=DO[quay].mon[id],co=kho.coDo(quay,id,s),dang=s.deo[quay]===id,cu=Do;Do=thuDo;
 const mau=(id,x,y,k)=>`<div class="o" style="left:${x}%;top:${y}%"><div class="d">${IM('khung/a-o.webp')}</div>${id?`<div class="v" data-thu="${id}">${IM('the/'+id+'.webp','q')}<b class="so suc">${THE[id].suc}</b><b class="so ben">${THE[id].ben}</b></div>`:''}</div>`;
 const h=`<main class="man">${dauMan('Sạp Đồ Nghề',`<span class="xu">${s.xu} Xu</span>`)}<div class="xemthu" style="background-image:${nenCua(BAN[0],'ngang',thuDo)}">${mau('loa81',33,43)}${mau('',67,43)}${mau('boss',50,74)}<img class="lg" src="${U('khung/lung-'+thuDo.lung+'.webp')}" alt="">${['ret','ma-ao-mua','cua-kim-sat'].map((i,n)=>`<div class="la1" style="transform:translateX(${-155+n*105}%) rotate(${(n-1)*6}deg)">${the(i)}</div>`).join('')}</div>
 <div class="loc">${Object.entries(DO).map(([k,v])=>`<button data-quay="${k}" class="${k===quay?'c':''}">${v.ten}</button>`).join('')}</div>
 <div class="mon">${Object.entries(DO[quay].mon).map(([k,v])=>`<button data-thumon="${k}" class="${k===id?'c':''}">${v[0]}<small>${s.deo[quay]===k?'Đang dùng':kho.coDo(quay,k,s)?'Đã có':v[1]+' Xu'}</small></button>`).join('')}</div>
 <p class="loi" id="baosap"></p><button class="nut ${dang?'':'xanh'}" id="muado" style="width:100%" ${dang?'disabled':''}>${dang?'Đang dùng':co?'Dùng '+m[0]:`Mua ${m[0]} · ${m[1]} Xu`}</button><p class="duoi" style="margin-top:12px">Đồ ở sạp chỉ để đẹp, không làm bài mạnh hơn. Thắng trận thì có Xu.</p></main>`;Do=cu;ve_('sap',h);
 $('#muado').onclick=()=>{if(co){kho.deo(quay,id);AM.keu('tha')}else{const r=kho.mua(maMua||=T.maMoi('mua'),quay,id);if(!r.ok){$('#baosap').textContent=r.ly;return}AM.keu('xu')}maMua='';Do=kho.doc().deo;giuCho(manSap)};
 if(quay==='phep')setTimeout(()=>{const v=$('[data-thu=boss]');if(v&&man_==='sap')troi(v,'boss',thuDo.phep)},260)}
function manLuat(){ve_('luat',`<main class="man luat">${dauMan('Luật chơi')}<div class="tam">
 <p>Hạ Máu của nhà thám hiểm bên kia từ ${LUAT.mau} về 0. Mỗi lượt có thêm 1 Điện, nhiều nhất ${LUAT.dien}, rồi rút 1 lá.</p>
 <h3>Ba ô, tầm với</h3><p>Dị thể đánh được ô đối diện và ô kề bên. Ô đối diện trống thì đánh thẳng vào người. Dị thể mới ra phải chờ tới lượt sau. Hai bên cùng chịu đòn.</p>
 <h3>Cuộn phim</h3><p>Mỗi lá đánh ra là một khung hình, cuộn giữ 3 khung cuối. Đủ một trong hai kiểu dưới đây thì nổ combo rồi cuộn mới bắt đầu.</p>
 <p>${Object.entries(HE).map(([k,v])=>`<b style="color:var(--${k})">3 khung ${v.ten}</b>: ${v.combo}.`).join('<br>')}<br><b>3 loại thẻ khác nhau</b>: rút 1 lá, thêm 1 Điện.</p>
 <h3>Biến hình</h3><p>Dạng biến hình nằm ngoài bộ 20 lá. Đủ mốc và đủ Điện là hóa được, một lần mỗi trận.</p><p>${Object.values(NGUOI).map(n=>`<b>${n.ten}</b> tích ${n.moc}. ${n.canMoc}.`).join('<br>')}</p>
 <h3>Bẫy và hiện tượng</h3><p>Úp tối đa 2 bẫy khác nhau. Bẫy tự nổ trong lượt địch, mỗi lần một cái, không nối chuỗi. Bàn chỉ có một hiện tượng, kéo dài 4 lượt.</p>
 <h3>Từ khóa</h3><p>${Object.values(KW).map(k=>`<b>${k[0]}</b>: ${k[1]}`).join('<br>')}<br><b>Đóng băng</b>: lỡ lượt đánh kế tiếp.</p>
 <h3>Hết bài, trời sáng</h3><p>Hết bài thì chồng đã dùng được rửa lại thành bộ mới, mất 2, 4, 6… Máu. Khứa Dũng rửa miễn phí. Từ vòng ${LUAT.sang}, đầu lượt mỗi bên mất 1, 2, 3… Máu.</p>
 <h3>Vết khắc</h3><p>Thắng trận nào thì mỗi loại thẻ trong bộ được thêm một vết khắc. Vết khắc là kỷ niệm, không tăng sức.</p></div></main>`)}
function hop(h){const d=document.createElement('div');d.className='hop';d.setAttribute('role','dialog');d.innerHTML=`<div class="tam">${h}</div>`;app.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-dong]')){d.remove();const f=veSau;veSau=null;f?.()}});return d}
const xemThe=id=>{const t=THE[id];if(!t)return;const q=kho.doc().quen[id]||0;AM.keu('giay');AM.giong(id);hop(`<div class="to">${the(id)}</div><h3 class="he-${t.he}" style="color:var(--he)">${t.ten}</h3><p>${LOAI[t.loai]} · ${HE[t.he].ten} · ${t.phi} Điện</p><p>${moTa(t)}</p>${q?`<p style="color:#ffd27a">Vết khắc: ${q} trận thắng</p>`:''}<button class="nut" data-dong style="width:100%">Đóng</button>`)};
function hopLoa(){const s=kho.doc(),h=hop(`<h3>Âm thanh</h3><p>Nhạc là bài phát hành của QUÁI! lêDUY đang có trong game.</p><div class="doi"><button class="nut ${s.cai.nhac?'xanh':''}" data-c="nhac">Nhạc: ${s.cai.nhac?'bật':'tắt'}</button><button class="nut ${s.cai.tieng?'xanh':''}" data-c="tieng">Tiếng động: ${s.cai.tieng?'bật':'tắt'}</button></div><button class="nut" data-dong style="width:100%;margin-top:8px">Xong</button>`);
 $$('[data-c]',h).forEach(b=>b.onclick=()=>{const k=b.dataset.c,q=kho.sua(s=>s.cai[k]=s.cai[k]?0:1).cai;AM.cai(q);b.classList.toggle('xanh',!!q[k]);b.textContent=(k==='nhac'?'Nhạc: ':'Tiếng động: ')+(q[k]?'bật':'tắt');AM.keu('tha')})}

// ═══ Trận đấu ═══ (người chơi luôn là bên 0)
let S=null,tr=null,chon=null,ban=false,H=[],nhanh=1,lan={},luot_=0,xem=null,veLai=0;
const ms=n=>ngu(it.matches?Math.min(n,60):n*nhanh),dur=n=>it.matches?1:n*(.35+nhanh*.65),banNay=()=>BAN.find(x=>x.id===tr.ban);
function vaoTran(idBan){const b=BAN.find(x=>x.id===idBan),s=kho.doc();if(T.kiemBo(s.bo[boChon],s.co,s.dang).length)return;
 S=T.taoTran(s.bo[boChon],BO[b.bo],(Math.random()*2**31)|0);tr={ma:T.maMoi('tran'),ban:b.id,la:[...new Set(s.bo[boChon].la)]};luuTran();moBan();moHoi().then(ok=>ok&&chay([{k:'luot',b:S.den,n:1,s:S}]).then(tiep))}
function chuyenTiep(){const s=kho.doc();if(!s.dangChoi)return trangChu();const {S:q,...t}=s.dangChoi;S=q;tr=t;moBan();tiep()}
const luuTran=()=>{try{kho.sua(s=>{s.dangChoi=S&&S.xong==null?{S,...tr}:null})}catch{}};
const cho=()=>ngang()?{x1:[33,50,67],y1:42.4,x0:[31.5,50,68.5],y0:innerHeight<520?68.6:70.6,w1:11.6,w0:innerHeight<520?12:13,k:1.05,f:44.5,fw:15}:{x1:[24,50,76],y1:39.4,x0:[20.5,50,79.5],y0:67,w1:24.5,w0:28,k:1.2,f:43.7,fw:40};
let KC={};
function moBan(){Do=kho.doc().deo;man_='dau';chon=null;ban=false;lan={};nhanh=1;luot_++;
 app.innerHTML=`<main class="dau"><div id="c"></div><canvas id="hat"></canvas><section class="hud b1"></section><div class="taydich"></div><section class="hud b0"></section><button class="het" data-het></button><button class="menu" data-thoat aria-label="Rời bàn">≡</button><section class="tay" aria-label="Bài trên tay"></section><svg id="ten"></svg></main>`;boTri();ve();AM.nhac(banNay().nhac+'-alt')}
function boTri(){const n=ngang(),P=cho(),c=$('#c'),W=innerWidth,Ho=innerHeight;c.style.backgroundImage=nenCua(banNay());const cw=c.clientWidth;let h=(Do.nen==='theo'?banNay().nen:Do.nen)==='dao'?'<div class="matdao"></div>':'';
 for(const b of [1,0])for(let i=0;i<3;i++){const w=cw*P['w'+b]/100;h+=`<div class="o o${b}" data-cho="o:${b}:${i}" style="left:${P['x'+b][i]}%;top:${P['y'+b]}%;--w:${w}px;--h:${w*P.k}px"><div class="d">${IM('khung/a-o.webp')}${IM('khung/a-o-sang.webp','s xanh')}${IM('khung/a-o-dich.webp','s do')}</div></div>`}
 h+=`<button class="phim" data-phim aria-label="Cuộn phim" style="top:${P.f}%;width:${P.fw}%"></button><div class="bays y1" style="left:${n?24:17}%;top:${P.f}%;--b:${n?cw*.02:cw*.062}px"></div><div class="bays y0" style="left:${n?76:83}%;top:${P.f}%;--b:${n?cw*.02:cw*.062}px"></div><div class="ht"></div>`;c.innerHTML=h;
 const cx=n?Math.min(Ho*.2,140):Math.min(W*.205,Ho*.115),l=n?Math.min(Ho*.185,142):Math.min(W*.232,Ho*.128);KC={cx,l,n};const D=$('.dau').style;D.setProperty('--l',l+'px');
 const b1=$('.b1').style,b0=$('.b0').style,he=$('.het').style,td=$('.taydich').style;b1.setProperty('--c',cx*.9+'px');b0.setProperty('--c',cx+'px');const day=n?0:l*1.4+16;
 b0.left=`calc(${n?10:12}px + env(safe-area-inset-left))`;b0.bottom=(n?14:day+(Ho>700?10:4))+'px';const hw=n?Math.min(Ho*.31,220):W*.3;he.width=hw+'px';he.setProperty('--fh',hw*.15+'px');he.right=`calc(${n?12:8}px + env(safe-area-inset-right))`;he.bottom=(n?14:day+2)+'px';
 td.top=n?'-20px':'-14px';td.left=n?cx*2.6+'px':'auto';td.right=n?'auto':'66px';lan={};veLai++;cd()}
const nguoiHinh=(B,b)=>{if(B.nguoi==='duy'&&!(b===1&&banNay().mat))return ['nguoi/'+(B.hoa?FORM[B.dang]+'-attack45':'quai-idle')+'.webp',''];if(b===1&&banNay().mat)return ['nguoi/'+banNay().mat+'.webp',' khach'];return [null,'']};
function ung(){if(!chon)return [];return H.filter(a=>a.k===chon.k&&(chon.u==null||a.u===chon.u)&&(chon.o==null||a.o===chon.o))}
const doi=(k,e,h)=>{if(e&&lan[k]!==h){lan[k]=h;e.innerHTML=h;return true}};
function ve(){if(!S||!$('.dau'))return;const toi=S.den===0&&!ban&&S.xong==null;H=toi?T.hopLe(S):[];const U_=ung(),[M,K]=S.ben,D=$('.dau');
 const canO=chon?.k==='la'&&THE[M.tay.find(q=>q.u===chon.u)?.id]?.loai==='di'&&chon.o==null;
 const laDich=(b,o)=>U_.some(a=>canO?b===0&&a.o===o:a.dich&&a.dich.b===b&&(o==='mat'?a.dich.mat:a.dich.o===o));
 for(const b of [1,0])S.ben[b].o.forEach((u,i)=>{const e=$(`[data-cho="o:${b}:${i}"]`),d=laDich(b,i),sg=b===0&&H.some(a=>a.k==='danh'&&a.o===i);
  e.className=`o o${b}${u?' co':''}${d?(canO||b===0?' nhan':' dich'):''}${sg&&!chon?' sang':''}${b===0&&chon?.o===i&&(chon.k==='danh'||chon.k==='la')?' chon':''}`;if(u)e.dataset.u=u.u;else delete e.dataset.u;
  const t=u&&THE[u.id],suc=u&&T.sucCua(S,u),h=u?`<div class="v${u.kw.includes('bay')?' bay':''}${b===0&&(u.nghi||u.danh)?' nghi':''}" style="--t:${2+u.u%5*.27}s">${t.nguoi?(t.nguoi==='duy'?IM('nguoi/quai-idle.webp','q'):IM('tranh/'+u.id+'.webp','q')):IM('the/'+t.hinh+'.webp','q')}${u.bang?IM('khung/bang.webp','bg'):''}<b class="so suc${suc>t.suc?' hon':''}">${suc}</b><b class="so ben${u.ben<u.max?' kem':u.ben>t.ben?' hon':''}">${u.ben}</b><span class="tag">${t.ten}</span><div class="kw">${u.kw.map(k=>`<i>${KW[k][0]}</i>`).join('')}</div></div>`:'';
  const k='o'+b+i;if(lan[k]!==h){lan[k]=h;e.querySelector('.v')?.remove();if(h)e.insertAdjacentHTML('beforeend',h)}});
 const mat=(B,b)=>{const d=DANG[B.dang],[hi,kl]=nguoiHinh(B,b),n=NGUOI[B.nguoi],hoa=b===0&&H.some(a=>a.k==='hoa'),than=b===0&&H.some(a=>a.k==='than');
  return `<button class="mat he-${n.he}${kl}${B.hoa?' hoa':''}${hoa?' san':''}${than&&!chon?' sang':''}${b===1&&laDich(1,'mat')?' dich':''}" ${b?'data-cho="mat:1"':B.hoa?'data-cho="than"':'data-hoa'} aria-label="${b?'Đối thủ':B.hoa?d.ten:'Biến hình'}"><svg class="vong" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="d" cx="50" cy="50" r="46" pathLength="${d.moc*10}" stroke-dasharray="${B.hoa?d.moc*10+' 0':B.moc?Array(Math.min(B.moc,d.moc)).fill('8.6 1.4').join(' ')+` 0 ${d.moc*10}`:`0 ${d.moc*10}`}"/></svg><div class="g">${hi?IM(hi):'<div class="cho1">CHỜ<br>HÌNH<br>DUYỆT</div>'}</div>${IM('khung/a-cua.webp','vo')}<b class="so hp">${Math.max(0,B.mau)}</b>${B.giap?`<b class="gp">+${B.giap}</b>`:''}${hoa?`<span class="hoat">${d.ten}</span>`:''}</button>`};
 doi('b1',$('.b1'),mat(K,1)+`<div class="tin"><b>${banNay().doi}</b><small>Điện ${K.dien}/${K.dienMax}</small><small>${K.hoa?DANG[K.dang].ten:`${NGUOI[K.nguoi].moc} ${Math.min(K.moc,DANG[K.dang].moc)}/${DANG[K.dang].moc}`}</small></div>`);
 const c=NGUOI[M.nguoi].chieu,cOk=H.some(x=>x.k==='chieu');
 doi('b0',$('.b0'),mat(M,0)+`<div class="cot"${KC.n?' style="order:-1"':''}><div class="dien">${Array.from({length:LUAT.dien},(_,i)=>i<M.dienMax||i<M.dien?IM(i<M.dien?'khung/dien.webp':'khung/dien-tat.webp'):'').join('')}</div><button class="chieu${cOk?' d':''}${chon?.k==='chieu'?' chon':''}" data-chieu ${cOk?'':'disabled'}>${c.ten} · ${c.phi} Điện</button></div>`);
 doi('td',$('.taydich'),K.tay.map((_,i)=>`<img src="${U('khung/lung-mat.webp')}" alt="" style="transform:rotate(${(i-(K.tay.length-1)/2)*-6}deg)">`).join(''));
 doi('phim',$('.phim'),[0,1,2].map(i=>M.phim[i]?`<i class="d" style="--n:${i};--m:${MA[M.phim[i].he]};background-image:url(${U('tranh/'+(M.phim[i].id||phimId(M.phim[i]))+'.webp')})"></i>`:`<i style="--n:${i}"></i>`).join(''));
 for(const b of [0,1])doi('y'+b,$('.y'+b),S.ben[b].bay.map(q=>`<img src="${U('khung/lung-'+(b?'mat':Do.lung)+'.webp')}" alt="Bẫy úp" ${b?'':`data-xem="${q.id}" style="pointer-events:auto"`}>`).join(''));
 doi('ht',$('.ht'),S.hien?`<div class="hientai" data-xem="${S.hien.id}" style="top:${ngang()?17.6:18.2}%">${THE[S.hien.id].ten} · còn ${S.hien.con} lượt</div>`:'');
 D.classList.toggle('mau-do',S.hien?.id==='dem-ri-mau');D.classList.toggle('mau-xanh',S.hien?.id==='mua-pha-le');D.classList.toggle('mau-toi',S.hien?.id==='phong-toi');D.classList.toggle('nguy',M.mau<=8);
 const con=H.some(x=>x.k!=='het'),he=$('.het');he.className='het'+(toi?con?'':' xong':' cho');he.disabled=!toi;doi('het',he,S.den===0?'Hết lượt':'Lượt địch');
 veTay();veChu(U_,canO)}
const phimId=p=>Object.keys(THE).find(i=>THE[i].he===p.he&&THE[i].loai===p.loai);
function xepLa(e,i,n){const l=KC.l,vung=KC.n?Math.min(innerWidth*.47,l*n*.96):innerWidth-30-l*.12,b=n>1?Math.min(l*1.0,(vung-l)/(n-1)):0,k=i-(n-1)/2;const c=e.classList.contains('chon'),x=k*b,h=l*1.4;
 e.style.zIndex=c?'':i;e.style.transform=c?`translate(${Math.max(-innerWidth/2+l*.72,Math.min(innerWidth/2-l*.72,x))}px,${-h*(KC.n?.3:.2)-6}px) scale(${KC.n?1.3:1.22})`:`translate(${x}px,${Math.abs(k)**1.7*(KC.n?1.4:2)-8}px) rotate(${k*(n>5?2.2:3)}deg)`}
function veTay(){const t=$('.tay'),M=S.ben[0],cu=new Map($$('.la',t).map(e=>[e.dataset.id2,e]));
 M.tay.forEach((q,i)=>{let e=cu.get(''+q.u);cu.delete(''+q.u);const phi=T.phiLa(S,0,q.id),d=H.some(x=>x.k==='la'&&x.u===q.u);if(!e){e=document.createElement('div');e.dataset.id2=q.u;e.dataset.cho='tay:'+q.u;e.dataset.id=q.id;e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',THE[q.id].ten);e.className='la';e.innerHTML=the(q.id,{phi});e.dataset.phi=phi;e.style.transform=`translate(${innerWidth*.6}px,-40px) rotate(30deg)`;t.append(e);e.offsetWidth}
  else if(+e.dataset.phi!==phi){e.innerHTML=the(q.id,{phi});e.dataset.phi=phi}
  $('.phi',e)?.classList.toggle('tat',phi>M.dien);e.classList.toggle('duoc',d||S.den!==0||ban);e.classList.toggle('chon',chon?.k==='la'&&chon.u===q.u);if(!e.classList.contains('keo'))xepLa(e,i,M.tay.length)});cu.forEach(e=>e.remove())}
function veChu(U_,canO){$('.chu')?.remove();let h='',he='';if(chon){const q=S.ben[0].tay.find(x=>x.u===chon.u),t=q&&THE[q.id];
  if(chon.k==='la'&&t){he=t.he;const goi=!U_.length?(T.phiLa(S,0,q.id)>S.ben[0].dien?'Chưa đủ Điện.':'Chưa dùng được lúc này.'):canO?'Chọn ô trống.':U_[0].dich?'Chọn mục tiêu.':'';h=`<div><b>${t.ten}</b>${moTa(t)} <span class="goi">${goi}</span></div>${U_.length&&!canO&&!U_[0].dich?'<button class="nut xanh" data-dung>Dùng</button>':''}`}
  else if(chon.k==='chieu'){const c=NGUOI[S.ben[0].nguoi].chieu;h=`<div><b>${c.ten}</b>${c.chu} <span class="goi">${c.dich?'Chọn mục tiêu.':''}</span></div>${c.dich?'':'<button class="nut xanh" data-dung>Dùng</button>'}`}
  else if(chon.k==='hoa'){const d=DANG[S.ben[0].dang];h=`<div><b>${d.ten}</b>${d.chu}${U_.length?'':` <span class="goi">Cần ${d.moc} ${NGUOI[S.ben[0].nguoi].moc} và ${d.phi} Điện. ${NGUOI[S.ben[0].nguoi].canMoc}.</span>`}</div>${U_.length?'<button class="nut xanh" data-dung>Hóa</button>':''}`}
  else if(chon.k==='danh'){const u=S.ben[0].o[chon.o];if(u)h=`<div><b>${THE[u.id].ten}</b>${moTa(THE[u.id])} <span class="goi">Chọn mục tiêu đỏ.</span></div>`}
  else if(chon.k==='than')h='<div class="goi">Chọn mục tiêu để tự đánh.</div>'}
 else if(xem){const t=THE[xem];if(t){he=t.he;h=`<div><b>${t.ten}</b>${moTa(t)}</div>`}else h=`<div>${xem}</div>`}
 if(h){const d=document.createElement('div');d.className='chu he-'+he+(chon?'':' nhac');if(!KC.n)d.style.top='46.5%';d.innerHTML=h;$('.dau').append(d)}}

async function lamDi(a){if(ban||!S)return;ban=true;chon=null;xem=null;const cu=luot_;let r;try{r=T.di(S,a,{chup:true})}catch(e){ban=false;console.warn(e);ve();return}
 if(a.k==='het')AM.keu('can');await chay(r.e);if(cu!==luot_)return;S=r.s;ban=false;luuTran();tiep()}
async function tiep(){ve();if(S.xong!=null)return ketThuc();if(S.den===1){const cu=luot_;ban=true;ve();await ms(430);if(cu!==luot_)return;const a=T.nghi(S,banNay().kho,Math.random);ban=false;lamDi(a)}else{nhanh=1;ve();nhac()}}
function nhac(){const s=kho.doc(),v=s.nhac||0;const N=['Kéo một lá sáng vào đĩa trống. Chạm lá rồi chạm đĩa cũng được.','Cuộn phim giữa bàn: đủ 3 khung cùng màu là nổ combo.','Con nào đĩa sáng xanh là đánh được. Kéo nó sang địch.','Giữ lâu một lá để đọc to. Vòng quanh mặt đầy thì chạm vào để biến hình.'];if(v<N.length&&!chon&&S.luot>0){xem=N[v];veChu([],false);kho.sua(q=>q.nhac=v+1)}}

// ── hạt: bào tử, tàn lửa, mưa, và mảnh vỡ khi va chạm
let cv,g,HA=[],dl=1;const cd=()=>{cv=$('#hat');if(!cv)return;g=cv.getContext('2d');dl=Math.min(1.5,devicePixelRatio||1);cv.width=innerWidth*dl;cv.height=innerHeight*dl};
const no=(x,y,n,mau,v=6)=>{if(it.matches)return;for(let i=0;i<n;i++){const a=Math.random()*6.3,s=v*(.35+Math.random());HA.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.7-v*.45,l:1,k:.022+Math.random()*.03,r:2+Math.random()*5,c:mau[i%mau.length],q:Math.random()*6,n:1})}};
let tk=0;function khung_(t){requestAnimationFrame(khung_);if(document.hidden||!g||!cv?.isConnected||t-tk<15)return;const b=Math.min(3,(t-tk)/16.7);tk=t;const hi=S?.hien?.id;
 if(!it.matches&&HA.length<(hi?60:24)&&Math.random()<(hi?.75:.2)*b){const X=Math.random()*innerWidth;if(hi==='mua-pha-le')HA.push({x:X,y:-8,vx:.4,vy:7+Math.random()*3,l:1,k:.009,r:2.4,c:'#a9dcf5',q:.2,m:1});else if(hi==='dem-ri-mau')HA.push({x:X,y:innerHeight*.14,vx:0,vy:2.4+Math.random()*2,l:1,k:.008,r:2.6,c:'#c22d1c',q:0,m:1});else HA.push({x:X,y:innerHeight*(.2+Math.random()*.6),vx:(Math.random()-.5)*.35,vy:-.25-Math.random()*.4,l:1,k:.006,r:1+Math.random()*1.6,c:['dao','cong'].includes(Do.nen==='theo'?banNay().nen:Do.nen)?'#b9ef52':'#ffb04a',q:0})}
 g.setTransform(dl,0,0,dl,0,0);g.clearRect(0,0,innerWidth,innerHeight);HA=HA.filter(p=>(p.l-=p.k*b)>0);
 for(const p of HA){p.x+=p.vx*b;p.y+=p.vy*b;if(p.n){p.vy+=.42*b;p.vx*=.97;p.q+=.2*b;g.globalAlpha=Math.min(1,p.l*2);g.save();g.translate(p.x,p.y);g.rotate(p.q);g.beginPath();g.moveTo(-p.r,p.r*.5);g.lineTo(0,-p.r);g.lineTo(p.r,p.r*.6);g.closePath();g.lineWidth=2;g.strokeStyle='#140b09';g.stroke();g.fillStyle=p.c;g.fill();g.restore()}else{g.globalAlpha=p.m?.6*Math.min(1,p.l*3):Math.sin(p.l*3.14)*.7;g.fillStyle=p.c;if(p.m)g.fillRect(p.x,p.y,1.6,p.r*4);else{g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}}}g.globalAlpha=1}
requestAnimationFrame(khung_);

// ── hoạt cảnh: lấy đà → va chạm → thu về
const oDich=d=>d.mat?$(d.b?'.b1 .mat':'.b0 .mat'):$(`[data-cho="o:${d.b}:${d.o}"]`),oU=u=>$(`.o[data-u="${u}"] .v`);
const tam=e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r]},lech=x=>(x/innerWidth-.5)*1.2,chayA=async(e,k,o)=>{if(!e?.isConnected)return;const a=e.animate(k,typeof o==='number'?{duration:dur(o)}:{...o,duration:dur(o.duration)});try{await a.finished}catch{}return a};
const rung=(n=6)=>it.matches||$('#c')?.animate([{transform:'none'},{transform:`translate(${n}px,${-n*.6}px)`},{transform:`translate(${-n*.7}px,${n*.5}px)`},{transform:`translate(${n*.3}px,0)`},{transform:'none'}],{duration:210});
const may=(x,y)=>{const c=$('#c'),d=$('.dau');if(it.matches||!c)return;for(const q of ['top','bottom']){const e=document.createElement('div');e.className='den';e.style[q]=0;d.append(e);chayA(e,[{height:0},{height:'2.6%',offset:.25},{height:'2.6%',offset:.7},{height:0}],620).then(()=>e.remove())}const r=c.getBoundingClientRect();c.style.transformOrigin=`${(x-r.x)/r.width*100}% ${(y-r.y)/r.height*100}%`;c.animate([{transform:'none'},{transform:'scale(1.06) rotate(-.5deg)',offset:.34,easing:'cubic-bezier(.1,.9,.3,1)'},{transform:'scale(1.05) rotate(-.4deg)',offset:.6},{transform:'none'}],{duration:dur(680)})};
function so(d,t,c=''){const e=oDich(d);if(!e)return;const [x,y]=tam(e),n=document.createElement('div');n.className='num '+c;n.textContent=t;n.style.cssText=`left:${x}px;top:${y}px`;$('.dau').append(n);chayA(n,[{scale:.3,opacity:0},{scale:1.4,opacity:1,offset:.14},{scale:1,offset:.28},{scale:1,opacity:1,offset:.75},{opacity:0,transform:'translateY(-26px)'}],950).then(()=>n.remove())}
async function bien(t,p='',he='',d=640){const n=document.createElement('div');n.className='bien he-'+he;n.innerHTML=t+(p?`<small>${p}</small>`:'');$('.dau').append(n);chayA(n,[{opacity:0,clipPath:'inset(0 50%)'},{opacity:1,clipPath:'inset(0)'}],150);await ms(d);n.remove()}
async function gio(id,t='',d=820){const n=document.createElement('div');n.className='nay';n.innerHTML=(t?`<em>${t}</em>`:'')+the(id);$('.dau').append(n);AM.keu('cam');await chayA(n,[{opacity:0,transform:'translateY(-46%) rotate(-9deg) scale(.7)'},{opacity:1,transform:'translateY(3%) rotate(1.5deg) scale(1.03)',offset:.75},{transform:'none'}],{duration:240,easing:'ease-out'});await ms(d);chayA(n,[{},{opacity:0,transform:'scale(.86) translateY(16%)'}],110).then(()=>n.remove())}
async function moHoi(){const cu=luot_,d=document.createElement('div');d.className='mo';ban=true;d.innerHTML=`<b>HỒI ${['MỘT','HAI','BA'][BAN.indexOf(banNay())]}</b><i></i><h1>${banNay().ten.toUpperCase()}</h1>`;$('.dau').append(d);AM.keu('hoi1');chayA($('i',d),[{scale:'0 1'},{scale:1}],{duration:380,easing:'cubic-bezier(.2,.9,.2,1)'});await ms(1050);await chayA(d,[{clipPath:'inset(0)'},{clipPath:'inset(50% 0)'}],{duration:240,easing:'cubic-bezier(.7,0,1,1)'});d.remove();$('#c')?.animate([{transform:'scale(1.14)'},{transform:'none'}],{duration:dur(700),easing:'cubic-bezier(.1,.8,.2,1)'});return cu===luot_}
const PHEP={dich:['brightness(2) sepia(1) hue-rotate(40deg)',['#b9ef52','#5f9b2a','#dff7a6'],'dich'],lua:['brightness(2.4) sepia(1) saturate(5) hue-rotate(-22deg)',['#ff8a2c','#ffd27a','#c2331a'],'lua'],muc:['brightness(.15)',['#0c0909','#241a1c','#efe2c4'],'muc']};
async function troi(v,id,p){const [f,m,k]=PHEP[p]||PHEP.dich,q=$('.q',v),[x,y,r]=tam(v);AM.keu(k,{lech:lech(x)});$$('.so,.tag,.kw',v).forEach(s=>s.animate([{scale:0},{scale:0,offset:.72},{scale:1.35,offset:.88},{scale:1}],{duration:dur(600)}));const lat=v.parentNode.classList.contains('o1')?'':'';
 setTimeout(()=>{no(x,y+r.height*.28,p==='muc'?26:18,m,p==='lua'?8:6);AM.keu('dat',{v:.55,lech:lech(x)});AM.giong(id,'ra',lech(x))},dur(330));
 await chayA(q,[{transform:'translateY(34%) scale(.5,.1)',filter:'brightness(0)'},{transform:'translateY(16%) scale(.86,.4)',filter:'brightness(0)',offset:.34,easing:'cubic-bezier(.1,.9,.3,1)'},{transform:'translateY(-14%) scale(.94,1.14)',filter:f,offset:.62},{transform:'scale(1.09,.9)',filter:'none',offset:.8},{transform:'none'}],580)}
let don=null; // đòn đang tung: con đánh còn đứng sát mục tiêu, chờ thu về
async function thuVe(){if(!don)return;const {f,X,Y,a}=don;don=null;if(!f.isConnected)return;a?.cancel();f.style.zIndex='';await chayA(f,[{transform:`translate(${X*.72}px,${Y*.72}px)`},{transform:`translate(${X*.2}px,${Y*.2-14}px) scale(.97,1.04)`,offset:.6},{transform:'scale(1.05,.95)',offset:.86},{transform:'none'}],{duration:300,easing:'cubic-bezier(.3,.7,.3,1)'})}
const TRUOC={
 async danh(e){const d=oDich(e.dich),f=e.than?$(e.b?'.b1 .mat':'.b0 .mat'):$(`[data-cho="o:${e.b}:${e.o}"]`);if(!d||!f)return;const u=!e.than&&S.ben[e.b].o[e.o],[a,b]=tam(f),[x,y]=tam(d),X=x-a,Y=y-b;f.style.zIndex=30;may(x,y);if(u)AM.giong(u.id,'danh',lech(a));else AM.keu('gam',{v:.4,toc:1.3});
  const s=u?T.sucCua(S,u):2;await chayA(f,[{transform:'none'},{transform:`translate(${-X*.1}px,${-Y*.1+8}px) scale(1.07,.93)`,offset:.7},{transform:`translate(${-X*.12}px,${-Y*.12+9}px) scale(1.09,.91)`}],{duration:190,easing:'ease-out',fill:'forwards'});AM.keu('vut',{lech:lech(a)});
  const q=await chayA(f,[{transform:`translate(${-X*.12}px,${-Y*.12+9}px) scale(1.09,.91)`},{transform:`translate(${X*.72}px,${Y*.72}px) scale(1.02,1.12)`}],{duration:95,easing:'cubic-bezier(.7,0,1,1)',fill:'forwards'});f.getAnimations().forEach(z=>z!==q&&z.cancel());don={f,X,Y,a:q};AM.keu(s>=5?'nang':'trung',{lech:lech(x)});no(a+X*.86,b+Y*.86,14+s*2,['#ff5a38','#ffd27a','#f3e6c4'],7+s*.5);rung(4+Math.min(8,s));await ms(60)},
 async choi(e){const t=THE[e.id];if(e.b===1){const an=t.loai==='bay';await gio(an?null:e.id,an?'Úp một bẫy':'',an?420:t.loai==='di'?560:900)}else if(t.loai!=='di'){AM.keu('giay');if(t.loai==='ky')await gio(e.id,'',300)}},
 async sap(e){AM.keu('bay');rung(6);await gio(e.id,e.b?'Dính bẫy!':'Bẫy của mình!',980)},
 async chet(e){await thuVe();const v=oU(e.u);if(!v)return;const [x,y]=tam(v),t=THE[e.id]||THE[S.ben.flatMap(b=>b.o).find(u=>u?.u===e.u)?.id];if(t)AM.giong(t.id,'chet',lech(x));AM.keu('vo',{lech:lech(x)});no(x,y,16,[MA[t?.he]||'#c08a4e','#2a1a16','#f0e2c2'],7);await chayA(v,[{},{transform:'scale(1.06)',filter:'brightness(2.2)',offset:.25},{transform:'scale(.7) translateY(24%)',opacity:0,filter:'brightness(0)'}],330)},
 async tra(e){await thuVe();const v=oU(e.u);AM.keu('vut');if(v)await chayA(v,[{},{transform:'translateY(-60px) scale(.6)',opacity:0,filter:'brightness(3)'}],280)},
 async combo(e){await thuVe();AM.keu('phim');if(e.b===0)chayA($('.phim'),[{scale:1},{scale:1.3},{scale:1}],380);await bien(e.loai==='he'?'3 khung '+HE[e.he].ten:'3 loại thẻ',e.loai==='he'?HE[e.he].combo:'rút 1 lá, thêm 1 Điện',e.he||'anh',900)},
 async hoa(e){const d=DANG[e.dang],f=FORM[e.dang]&&!(e.b===1&&banNay().mat),kh=e.b===1&&banNay().mat,n=document.createElement('div'),A=f?`nguoi/${FORM[e.dang]}-idle.webp`:kh?`nguoi/${kh}.webp`:'khung/lung-mat.webp',B=f?`nguoi/${FORM[e.dang]}-attack45.webp`:A;n.className='hoaq';n.innerHTML=`<div class="r"></div>${IM(A)}${IM(B)}<b>${d.ten}</b>`;$('.dau').append(n);const [r,a,b,t]=n.children;b.style.opacity=t.style.opacity=0;
  AM.keu('hoi1',{v:.6});AM.nhac(banNay().nhac+'-hook');chayA(r,[{transform:'scaleX(0)'},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.9,.2,1)'});a.style.transform=b.style.transform='translateX(-50%)';await chayA(a,[{transform:'translate(-50%,12%) scale(.9)',filter:'brightness(0)'},{transform:'translate(-50%,4%) scale(.94)',filter:'brightness(0)',offset:.5},{transform:'translate(-50%,6%) scale(1.03,.9)',filter:'brightness(0) drop-shadow(0 0 14px #b9f53a)'}],480);
  a.style.opacity=0;b.style.opacity=t.style.opacity=1;AM.keu('gam',{v:.95,toc:e.dang==='qua-tai'?.82:1});rung(11);no(innerWidth/2,innerHeight*.5,30,['#e2452b','#c9ff57','#f0e2c2'],11);chayA(b,[{transform:'translate(-50%,0) scale(1.24)',filter:'brightness(2)'},{transform:'translate(-50%,0)'}],{duration:210,easing:'ease-out'});chayA(t,[{transform:'translateX(60px) scale(1.5)',opacity:0},{transform:'none',opacity:1}],190);await ms(1050);await chayA(n,[{opacity:1},{opacity:0}],180);n.remove()},
 async luot(e){await thuVe();if(S.xong==null)await bien(e.b?'Lượt địch':'Lượt mình','',e.b?'mau':'anh',e.b?380:520)},
 async sang(e){AM.keu('hoi1',{v:.5});await bien('Trời gần sáng',`mất ${e.n} Máu`,'sat',600)},
 async chieu(e){AM.keu('dien');if(e.b)await bien(NGUOI[S.ben[1].nguoi].chieu.ten,'',NGUOI[S.ben[1].nguoi].he,480)}
};
const giat=(e,mau=1.9)=>chayA(e,[{transform:'none'},{transform:'translateX(7px) rotate(4deg) scale(.95)',filter:`brightness(${mau})`,offset:.22},{transform:'translateX(-3px)',offset:.6},{transform:'none'}],340);
const SAU={
 async ra(e){const v=oU(e.u);if(v)await troi(v,e.id||S.ben.flatMap(b=>b.o).find(u=>u?.u===e.u)?.id,e.b?'dich':Do.phep)},
 async rut(e){if(e.b===0)AM.keu('cam',{v:.45});await ms(e.b?60:130)},
 async st(e){so(e.d,'-'+e.n);const v=oDich(e.d);if(!don)AM.keu('trung',{v:.5,lech:lech(tam(v)[0])});giat($('.v',v)||v);await ms(don?70:210)},
 async mat(e){so({b:e.b,mat:true},'-'+e.n);if(!don)AM.keu('trung',{v:.55,toc:.85});giat($(e.b?'.b1 .mat':'.b0 .mat'));if(!e.b)rung(5);await ms(don?90:260)},
 async hoi(e){so({b:e.b,mat:true},'+'+e.n,'x');AM.keu('hoi');await ms(200)},async giap(e){so({b:e.b,mat:true},(e.n>0?'+':'')+e.n,'b');AM.keu('giap',{v:.5});await ms(190)},
 async bang(e){so(e.d,'Băng','b');const v=oDich(e.d),[x,y]=tam(v);AM.keu('bang',{lech:lech(x)});no(x,y,9,['#dff5ff','#7cc8ea'],4);const b=$('.bg',v);chayA(b,[{clipPath:'inset(100% 0 0 0)',transform:'scale(1.15)'},{clipPath:'inset(0)',transform:'none'}],{duration:240,easing:'cubic-bezier(.1,.9,.3,1)'});await ms(260)},
 async chan(e){so(e.d,'Chặn','b');AM.keu('giap');await ms(220)},async tang(e){so(e.d,`+${e.a}/+${e.c}`,'x');AM.keu('dien',{v:.5});chayA($('.v',oDich(e.d)),[{transform:'none'},{transform:'scale(1.14)',filter:'brightness(1.5)'},{transform:'none'}],260);await ms(170)},async kw(e){so(e.d,KW[e.kw][0],'x');AM.keu('giap',{v:.4});await ms(170)},
 async can(e){AM.keu('rua');await bien('Rửa lại bộ bài',e.n?`mất ${e.n} Máu`:'miễn phí','sat',600)},
 async hien(e){AM.keu('hoi1',{v:.6});await ms(420)},async go(){AM.keu('vo',{v:.5});await ms(230)},async bay(){}
};
async function chay(es){const cu=luot_;for(const e of es){if(cu!==luot_)return;if(TRUOC[e.k])await TRUOC[e.k](e);if(cu!==luot_)return;S=e.s||S;ban=true;ve();if(SAU[e.k])await SAU[e.k](e)}if(cu===luot_)await thuVe();don=null}
function ketThuc(){const thang=S.xong===0,b=banNay();let q='';if(!tr.tra){tr.tra=true;if(thang){const r=kho.thuong(tr.ma,tr.ban,tr.la||[]);if(r.ok)q=`<p class="tot">+${r.xu} Xu, +${r.giay} Giấy ảnh, +${r.hoa} Hóa chất, ${Object.keys(r.tieu).map(k=>'Tiêu bản '+THE[k].ten).join(', ')}</p>`}luuTran()}
 AM.keu(thang?'thang':'thua');AM.nhac('xac-intro');const h=hop(`<h3 style="font-size:46px;color:${thang?'#d7ff7a':'#ff7a5c'}">${thang?'Thắng rồi':S.xong==='hoa'?'Hòa':'Thua ván này'}</h3><p>${b.doi} · ${Math.ceil(S.luot/2)} vòng · Máu ${Math.max(0,S.ben[0].mau)} : ${Math.max(0,S.ben[1].mau)}</p>${q}<div class="doi"><button class="nut" id="ve">Về</button><button class="nut chinh" id="lai">Chơi lại</button></div>`);
 h.addEventListener('click',e=>{if(e.target===h)e.stopImmediatePropagation()},true);$('#ve',h).onclick=()=>{luot_++;S=null;trangChu()};$('#lai',h).onclick=()=>vaoTran(tr.ban)}

// ── Nhập liệu trong trận: chạm, kéo thả, bàn phím dùng chung một đường
function toi(cho){if(!S||S.den!==0||ban||S.xong!=null)return;xem=null;const [k,x,y]=cho.split(':');
 if(k==='tay'){const u=+x;AM.keu('cam');if(chon?.k==='la'&&chon.u===u){chon=null;return ve()}chon={k:'la',u};return ve()}
 const U_=ung();if(chon){
  if(k==='o'){const b=+x,oo=+y;if(chon.k==='la'&&chon.o==null&&U_.some(a=>a.o!=null)){const V=U_.filter(a=>b===0&&a.o===oo);if(V.length){if(!V[0].dich)return lamDi(V[0]);chon.o=oo;return ve()}}
   else{const a=U_.find(a=>a.dich&&a.dich.b===b&&a.dich.o===oo);if(a)return lamDi(a)}}
  if(k==='mat'){const a=U_.find(a=>a.dich?.mat&&a.dich.b===+x);if(a)return lamDi(a)}}
 if(k==='than'&&H.some(a=>a.k==='than')){chon=chon?.k==='than'?null:{k:'than'};return ve()}
 if(k==='o'&&+x===0&&H.some(a=>a.k==='danh'&&a.o===+y)&&!(chon?.k==='danh'&&chon.o===+y)){AM.keu('tha');chon={k:'danh',o:+y};return ve()}
 if(k==='o'){const u=S.ben[+x].o[+y];const c=chon;chon=null;if(u&&!c)xem=u.id;return ve()}
 chon=null;ve()}
const dungNgay=()=>{const U_=ung();if(U_.length&&!U_[0].dich&&U_[0].o==null)lamDi(U_[0])};
let keo=null,giu=0,daGiu=false,daKeo=false;const boKeo=()=>{const l=$('.la.keo');if(l){l.classList.remove('keo');l.style.removeProperty('--bx')}const v=$('#ten');if(v)v.innerHTML=''};
app.addEventListener('pointerdown',e=>{if(e.button)return;daGiu=false;const c=e.target.closest('[data-cho]'),la=e.target.closest('[data-id],[data-them],[data-bot]');clearTimeout(giu);
 if(la||c?.dataset.u){const id=la?la.dataset.id||la.dataset.them||la.dataset.bot:S?.ben.flatMap(b=>b.o).find(u=>u&&u.u===+c.dataset.u)?.id;giu=setTimeout(()=>{giu=0;keo=null;daGiu=true;boKeo();if(id)xemThe(id)},480)}
 if(!$('.dau')||$('.hop')||!c)return;if(S?.den===1)nhanh=.35;keo={c:c.dataset.cho,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,rx:0,ry:0,di:false}});
addEventListener('pointermove',e=>{if(!keo)return;if(!keo.di){if(Math.hypot(e.clientX-keo.x,e.clientY-keo.y)<11)return;clearTimeout(giu);keo.di=true;if(ban||S.den!==0||S.xong!=null){keo=null;return}
  const [k,x,y]=keo.c.split(':');if(k==='tay')chon={k:'la',u:+x};else if(k==='o'&&+x===0&&H.some(a=>a.k==='danh'&&a.o===+y))chon={k:'danh',o:+y};else if(k==='than'&&H.some(a=>a.k==='than'))chon={k:'than'};else{keo=null;return}xem=null;AM.keu('cam');ve();
  if(k==='tay'){const u=ung()[0];if(!u||!u.dich||u.o!=null){keo.la=$(`.la[data-id2="${x}"]`);keo.la.classList.add('keo');$('.chu')?.remove()}}}
 if(keo.la){const vx=e.clientX-keo.px,vy=e.clientY-keo.py;keo.px=e.clientX;keo.py=e.clientY;keo.ry+=(Math.max(-34,Math.min(34,vx*2.6))-keo.ry)*.35;keo.rx+=(Math.max(-30,Math.min(30,-vy*2.6))-keo.rx)*.35;keoVe()}else veTen(keo.c,e.clientX,e.clientY)});
function keoVe(){const l=keo.la;l.style.setProperty('--bx',50-keo.ry*2+'%');l.style.transform=`perspective(620px) translate(${keo.px-innerWidth/2}px,${keo.py-innerHeight+l.offsetHeight*.5}px) rotateX(${keo.rx}deg) rotateY(${keo.ry}deg) scale(1.16)`}
setInterval(()=>{if(keo?.la){keo.rx*=.8;keo.ry*=.8;keoVe()}},24);
function veTen(c,x,y){const f=$(`[data-cho="${c}"]`);if(!f)return;const [a,b]=tam(f),mx=(a+x)/2+(b-y)*.12,my=(b+y)/2-46,d=`M${a} ${b}Q${mx} ${my} ${x} ${y}`;$('#ten').innerHTML=`<path d="${d}" fill="none" stroke="#140b09" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c23a24" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffd27a" stroke-width="3" stroke-dasharray="5 15" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#140b09" stroke-width="9"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="#ff5a38" stroke-width="5"/>`}
addEventListener('pointerup',e=>{clearTimeout(giu);const k=keo;keo=null;boKeo();if(!k||!k.di)return;daKeo=true;setTimeout(()=>daKeo=false,60);
 const d=document.elementsFromPoint(e.clientX,e.clientY).map(z=>z.closest?.('[data-cho]')).find(z=>z&&!z.dataset.cho.startsWith('tay'))?.dataset.cho,U_=ung();
 if(chon?.k==='la'&&U_.length&&U_[0].o==null&&!U_[0].dich){if(e.clientY<innerHeight-KC.l*1.4-26)return dungNgay();chon=null;return ve()}
 if(d)toi(d);else{chon=null;ve()}});
addEventListener('pointercancel',()=>{clearTimeout(giu);keo=null;boKeo();if(chon){chon=null;ve()}});
app.addEventListener('click',e=>{AM.mo();if(daGiu){daGiu=false;return}if(daKeo||e.target.closest('.hop'))return;const t=q=>e.target.closest(`[data-${q}]`),g=q=>t(q)?.dataset[q];
 if($('.dau')){if(t('thoat')){const h=hop('<h3>Rời bàn?</h3><p>Trận được giữ lại, lúc nào vào cũng chơi tiếp được.</p><div class="doi"><button class="nut" data-dong>Ở lại</button><button class="nut chinh" id="roi">Rời bàn</button></div><button class="nut" id="loa2" style="width:100%;margin-top:8px">Âm thanh</button>');$('#roi',h).onclick=()=>{luot_++;S=null;trangChu()};$('#loa2',h).onclick=()=>{h.remove();hopLoa()};return}
  if(t('het')){if(!ban&&S.den===0&&S.xong==null)lamDi({k:'het'});return}if(t('dung')){if(chon?.k==='hoa')return lamDi({k:'hoa'});return dungNgay()}
  if(t('chieu')){if(ban)return;AM.keu('tha');chon=chon?.k==='chieu'?null:{k:'chieu'};xem=null;return ve()}if(t('hoa')){if(ban||S.den!==0||S.ben[0].hoa)return;AM.keu('tha');chon=chon?.k==='hoa'?null:{k:'hoa'};xem=null;return ve()}
  if(t('phim')){chon=null;xem='Cuộn phim: 3 khung cùng màu, hoặc 3 loại thẻ khác nhau, là nổ combo.';return ve()}if(t('xem')){chon=null;xem=g('xem');return ve()}
  const c=t('cho');if(c)return toi(c.dataset.cho);if(chon||xem){chon=null;xem=null;ve()}return}
 if(e.target.closest('button'))AM.keu('tha',{v:.5});if(t('loa'))return hopLoa();
 if(t('di')){nhap=null;thuDo=null;return ({chu:trangChu,bo:manBo,rua:manRua,luat:manLuat,sap:manSap})[g('di')]()}
 if(t('bo')){boChon=g('bo');return giuCho(trangChu)}if(t('ban'))return vaoTran(g('ban'));if(t('tiep'))return chuyenTiep();
 if(t('quay')){quay=g('quay');maMua='';return giuCho(manSap)}if(t('thumon')){thuDo={...thuDo,[quay]:g('thumon')};maMua='';return giuCho(manSap)}if(t('thu'))return AM.giong(g('thu'));
 if(t('bo2')){boChon=g('bo2');nhap=null;return manBo()}if(t('dang')){nhap.dang=g('dang');return giuCho(manBo)}
 if(t('bot')){nhap.la.splice(nhap.la.indexOf(g('bot')),1);return giuCho(manBo)}if(t('them')){const i=g('them'),co=kho.doc().co[i],d=nhap.la.filter(x=>x===i).length;if(nhap.la.length<20&&d<Math.min(co,THE[i].don?1:2))nhap.la.push(i);return giuCho(manBo)}
 if(t('loc')){loc=g('loc');return giuCho(manBo)}if(t('boreset')){nhap=T.chep(BO[boChon]);return giuCho(manBo)}if(t('luubo')){kho.sua(s=>s.bo[boChon]=nhap);nhap=null;return trangChu()}
 if(t('mon'))return hopMon(g('mon'));if(t('t'))return giuCho(()=>thu(g('t')))});
addEventListener('contextmenu',e=>{const l=e.target.closest('[data-id]');e.preventDefault();if(l&&!$('.hop')){clearTimeout(giu);keo=null;xemThe(l.dataset.id)}});
addEventListener('keydown',e=>{AM.mo();const h=$('.hop');if(e.key==='Escape'&&h){h.querySelector('[data-dong]')?.click();return}if(!$('.dau')||h||!S)return;
 if(e.key==='Escape'){chon=null;xem=null;ve()}else if(e.key==='e'||e.key==='E'){if(!ban&&S.den===0&&S.xong==null)lamDi({k:'het'})}else if(/^[1-7]$/.test(e.key)){const q=S.ben[0].tay[e.key-1];if(q)toi('tay:'+q.u)}else if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('.la')){e.preventDefault();toi(e.target.closest('.la').dataset.cho)}else if(e.key==='Enter'&&chon)dungNgay()});
let co=0;addEventListener('resize',()=>{clearTimeout(co);co=setTimeout(()=>{if($('.dau')&&S){boTri();ve()}},120)});
AM.cai(kho.doc().cai);trangChu();globalThis.TBCUI={get S(){return S},get ban(){return ban},toi,lamDi,kho,H:()=>H,set nhanh(v){nhanh=v}};
})();
