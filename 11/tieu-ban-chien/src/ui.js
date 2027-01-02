/* TIÊU BẢN CHIẾN · giao diện Đấu Ủ Dị Thể. Chỉ đọc trạng thái và gửi hành động cho luat.js, không tự tính luật. */
(()=>{'use strict';const T=globalThis.TBC,{THE,NGUOI,DANG,HE,LOAI:LOAI0,VAI:VAI0,NANG:NANG0,TUYET:TUYET0,KHAC,BO,BAN,LUAT,DO,TIENG:AM}=T;
const plain=v=>String(v??'')
 .replace(/Ổn định/gi,'máu bể').replace(/Bền/g,'Máu').replace(/bền/g,'máu')
 .replace(/Sức/g,'Công').replace(/sức/g,'công').replace(/Nộ/g,'điểm chiêu').replace(/nộ/g,'điểm chiêu')
 .replace(/độ chín/gi,'điểm nuôi').replace(/chín nhanh/gi,'lớn nhanh').replace(/chín chậm/gi,'lớn chậm')
 .replace(/chín nhất/gi,'lớn nhất').replace(/([+−-]\d+) chín/gi,'$1 điểm nuôi').replace(/chưa chín|còn non/gi,'chưa lớn').replace(/bị mở lúc/gi,'ra sân lúc').replace(/một con mình/gi,'một quái của bạn').replace(/một con địch/gi,'một quái địch').replace(/cả bể địch/gi,'mọi quái địch').replace(/cả bể mình/gi,'mọi quái của bạn').replace(/chặn một lần phá/gi,'chặn 1 thẻ phá')
 .replace(/đã chín/gi,'đã lớn').replace(/xổng ra|Xổng/gi,'thả ra').replace(/bản năng/gi,'kỹ năng riêng')
 .replace(/Bảo hộ/gi,'thẻ chắn').replace(/Can thiệp/gi,'Dùng thẻ').replace(/Vật chất/gi,'Thẻ hỗ trợ')
 .replace(/Hiện tượng/gi,'Thẻ sự kiện').replace(/Dịch/g,'năng lượng').replace(/cắn theo/gi,'đánh theo')
 .replace(/mỗi phát nửa Công/gi,'mỗi đòn nửa Công').replace(/nhịp đầu/gi,'lượt đánh đầu');
const VAI=Object.fromEntries(Object.entries(VAI0).map(([k,v])=>[k,[({chan:'Đỡ đòn',vo:'Đánh nhanh',xa:'Bắn xa',lu:'Đánh đôi',do_:'Hồi máu'})[k],plain(v[1]),v[2],plain(v[3])]]));
const NANG=Object.fromEntries(Object.entries(NANG0).map(([k,v])=>[k,[v[0],plain(v[1])]]));
const TUYET=Object.fromEntries(Object.entries(TUYET0).map(([k,v])=>[k,[v[0],v[1],plain(v[2])]]));
const LOAI={di:'Thẻ quái',ky:'Thẻ hỗ trợ',hien:'Thẻ sự kiện',bay:'Thẻ chắn'};
const CARD_COPY={
 'va-ton':'Hồi 3 máu cho một quái bạn.',
 'pha-gi':'Gỡ thẻ chắn địch. Đổi bình địch sang Sắt.',
 'mai-sap':'Chặn 1 thẻ phá. Quái địch lớn nhất mất 1 điểm nuôi.',
 'xe-thit':'Mất 1 máu bể. Thêm 2 điểm nuôi cho 1 quái.',
 'doi-mau':'Mất 1 máu bể. Rút thêm 2 thẻ.',
 'quet-ngang':'Mọi quái địch mất 1 điểm nuôi.',
 'rang-cong':'Chặn 1 thẻ phá. Địch mất 1 máu bể.',
 'dem-ri-mau':'Vòng này mọi quái +2 Công, −1 Máu.',
 'ten-lanh':'Quái địch mất 1 điểm nuôi và lỡ đòn đầu.',
 'vo-vun':'Quái địch mất 2 máu; nếu đang lạnh thì mất 4.',
 'man-thach-anh':'Bảo vệ 1 quái bạn khỏi phá và đòn đánh đầu.',
 'con-gia':'Đóng băng mọi quái địch.',
 'kinh-bang':'Chặn 1 thẻ phá. Đóng băng quái địch mạnh nhất.',
 'mua-pha-le':'Hai bình thành Tinh thể. Quái đang lạnh −2 Máu.',
 'phong-to':'Một quái bạn +2 Công, +1 Máu.',
 'rua-anh':'Rút thêm 2 thẻ.',
 'chay-sang':'Đẩy một quái địch sang ô bên phải.',
 'chup-chong':'Sao chép quái bạn sang ô trống.',
 'den-chop':'Chặn thẻ phá 1 lần, rút thêm 1 thẻ.',
 'phong-toi':'Vòng này mọi quái +1 điểm nuôi.'
};const cardCopy=t=>CARD_COPY[t.id]||plain(t.chu);
const $=(q,g=document)=>g.querySelector(q),$$=(q,g=document)=>[...g.querySelectorAll(q)],app=$('#app'),ngu=ms=>new Promise(r=>setTimeout(r,ms));
// Public game: keep card progression inside the active main-game profile namespace.
// A fresh or embedded review must never read or write the durable account.
const routeParams=new URLSearchParams(location.search);
const validTrial=/^[a-z0-9-]{1,48}$/i.test(routeParams.get('trial')||'');
let volatile=routeParams.has('fresh')||window.top!==window||routeParams.has('trial')&&!validTrial;
let trial=!volatile&&validTrial?routeParams.get('trial'):'';
try{if(document.referrer){const ref=new URL(document.referrer);if(ref.origin===location.origin){if(ref.searchParams.has('fresh')||ref.searchParams.has('trial')&&!/^[a-z0-9-]{1,48}$/i.test(ref.searchParams.get('trial')||''))volatile=true;else if(!trial&&/^[a-z0-9-]{1,48}$/i.test(ref.searchParams.get('trial')||''))trial=ref.searchParams.get('trial')}}}catch{}
const island=()=>new URL('../index.html?v=1503'+(volatile?'&fresh=1':trial?'&trial='+encodeURIComponent(trial):''),location.href);
const back=()=>location.assign(island().href);
function blocked(message){
 const d=document.createElement('dialog'),p=document.createElement('p'),b=document.createElement('button');
 d.style.cssText='margin:auto;max-width:min(88vw,24rem);background:#201e16;padding:1.1rem;border:1px solid #cb9b60;color:#ffe4ab;text-align:center;font:18px/1.4 inherit';
 p.textContent=message;b.className='nut chinh';b.textContent='Về Đảo 08';b.onclick=back;
 d.append(p,b);document.body.append(d);d.oncancel=e=>e.preventDefault();d.showModal();
}
let wallet;
try{
 const vi=globalThis.QVi1500;
 if(volatile){
  const temp=new Map([[vi.main,'{"coins":0}']]);
  wallet=vi.open({getItem:k=>temp.get(k)??null,setItem:(k,v)=>temp.set(k,v)},T.khoMoi);
 }else{
  const raw=localStorage,prefix=(trial?'mvs-trial-'+trial+'/':'mvs-10.25/')+'q98/';
  const owner=()=>JSON.parse(raw.getItem(prefix+'qt444-tk77-v1')||'null')?.cur;
  const first=owner(),guard=()=>{
   if(!first||owner()!==first||(first!=='khach'&&sessionStorage.getItem(prefix+'qt444-tk77-in')!==first))throw Error('Hồ sơ đã đổi.');
  };
  const store={getItem:k=>{guard();return raw.getItem(prefix+k)},setItem:(k,v)=>{guard();raw.setItem(prefix+k,v)}};
  wallet=vi.open(store,T.khoMoi);
  let stale=false;
  function check(){
   if(stale)return;
   try{if(wallet.current())return}catch{}
   stale=true;blocked('Hồ sơ đã thay đổi ở tab khác. Về Đảo 08 để dùng số dư mới.');
  }
  addEventListener('storage',check);addEventListener('pageshow',check);
 }
}catch{blocked('Chưa mở được ví chung. Vào Đảo 08 rồi chọn Đấu bài trong hồ sơ của bạn.');return}
const money=n=>globalThis.QTien999.balance(n);
const kho=T.moKho(null,{realHunts:wallet.hunts,wallet}),day=T.dayGia(kho),it=matchMedia('(prefers-reduced-motion:reduce)');
const U=p=>p.startsWith('../')?p:(T.HINH||{})['asset/'+p]||'asset/'+p,IM=(p,k='')=>`<img src="${U(p)}" class="${k}" alt="">`;
const MA={mau:'#e2452b',sat:'#e09a3e',tinh:'#7cc8ea',anh:'#a5e23f'};
const approvedExplorerArt1462={'nv-linh':'../choi/assets/linh-evo.png','nv-dung':'../choi/assets/dung74/dung-evo.webp'};
const FORM={quai:'quai','qua-tai':'duy-quatai'};          // chỉ những dạng ĐÃ có hình duyệt
const ngang=()=>innerWidth>innerHeight,ch=(a,b)=>Math.min(Math.max(a,0),b);let Do=kho.doc().deo;
const khung=(he,ma=Do.khung)=>`khung/khung-${ma==='dong'?'':ma+'-'}${he}.webp`;
const cap=t=>t.don?2:T.CONG[t.id]||t.phi>=6?1:0;
for(const id in THE)THE[id].id=id;
const cardEsc444=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cardName444=v=>`<span class="ten" data-full="${cardEsc444(v)}" title="${cardEsc444(v)}" aria-label="${cardEsc444(v)}">${cardEsc444(v)}</span>`;
function the(id,{mau}={}){const t=THE[id];if(!t)return `<div class="the">${IM('khung/lung-'+Do.lung+'.webp','k')}</div>`;const d=t.loai==='di';
 return `<div class="the he-${t.he}">${IM('tranh/'+id+'.webp','t')}${approvedExplorerArt1462[id]?IM(approvedExplorerArt1462[id],'cardActor1462 '+id):''}${IM(khung(t.he,mau),'k')}${cardName444(t.ten)}${IM('khung/hiem-'+cap(t)+'.webp','h')}<b class="so phi">${t.phi}</b>${d?`<b class="so utg">${t.u}</b>${IM('khung/vai-'+t.vai+'.webp','loai giua')}<b class="so suc">${t.suc}</b><b class="so ben">${t.ben}</b>`:IM('khung/loai-'+t.loai+'.webp','loai giua')}<div class="bong"></div></div>`}
// chữ trên bài: đúng hai ý, mỗi ý một dòng ngắn. Quà cho con kề bên nằm trong nhãn cạnh tên.
const moTa=t=>t.loai==='di'?`<span class="d1">${VAI[t.vai][0]}: ${VAI[t.vai][1].toLowerCase()}</span><span class="d1">${t.nang.length?t.nang.length>1?t.nang.map(k=>NANG[k][0]).join(' + ')+': '+t.nang.map(k=>NANG[k][1].replace('.','')).join(', ')+'.':NANG[t.nang[0]][0]+': '+NANG[t.nang[0]][1]:'Có thể đưa ra đánh sớm.'}</span>`:cardCopy(t);
const qua=t=>t.loai==='di'?`<em class="qua">Quái bên cạnh nhận: ${VAI[t.vai][3]}</em>`:'';
const nenCua=(b,k=ngang()?'ngang':'doc',d=Do)=>`url(${U(`ban/san-${d.ban}-${k}.webp`)}),url(${U(`ban/nen-${d.nen==='theo'?b.nen:d.nen}-${k}.webp`)})`;

// ═══ Màn ngoài trận ═══
let boChon='duy',man_='chu',hocKe=null;const DAI={duy:'nv-duy',linh:'tre',dung:'nhan'};
const giuCho=f=>{const y=$('.man')?.scrollTop||0;f();if($('.man'))$('.man').scrollTop=y};
function ve_(k,h){man_=k;app.innerHTML=h;app.firstElementChild?.setAttribute('data-ledger1462',k);AM.nhac('xac-intro')}
const loaNut=s=>`<button class="nho" data-loa aria-label="Âm thanh" style="${s.cai.nhac||s.cai.tieng?'':'filter:brightness(.55)'}">♪</button>`;
const dauMan=(t,x='')=>`<div class="dau2"><button class="nho" data-di="chu" aria-label="Quay lại">‹</button><h2>${t}</h2>${x}</div>`;
// HOME only: a selected dossier and one selected arena, instead of six
// oversized cards. The existing click routes own the actual game/save logic.
let banChon444='ca-phe';
const homeEsc444=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Mẫu xem trước, chỉ đọc bộ đang chọn. Không tạo trận, rút lá hay đụng ví.
function table1503(deck,arena){
 const unique=[...new Set((Array.isArray(deck.la)?deck.la:[]).filter(id=>THE[id]?.loai==='di'))];
 if(!unique.length)return '';
 const lead=({duy:'foe-vo',linh:'tre',dung:'nhan'})[deck.id];
 const hero=unique.includes(lead)?lead:unique[0];
 const rest=unique.filter(id=>id!==hero);
 const hand=[rest[1]||rest[0]||hero,rest[0]||hero,hero];
 const rival=({duy:'ret',linh:'guong',dung:'bat'})[arena.bo];
 const art=(id,cls)=>IM(hinhCon(id),cls+(id==='foe-vo'?' turn1503':''));
 const plate=side=>IM('khung/a-o-'+side+'.webp','socket1503');
 const jar=(id,side)=>`<div class="jar1503 ${side}" style="--fluid:${MA[THE[id].he]}">
  ${plate(side==='near1503'?'sang':'dich')}
  <div class="glass1503">${IM('khung/be-day.webp','wall1503')}<div class="liquid1503"></div>
   <div class="bubble1503"></div>${art(id,'sample1503')}${IM('khung/be-kinh.webp','wall1503')}${IM('khung/be-nap.webp','lid1503')}
  </div></div>`;
 return `<div class="table1503" data-table="${homeEsc444(arena.id)}" aria-hidden="true" style="--tone:${MA[THE[hero].he]}">
  ${IM('ban/nen-'+arena.nen+'-ngang.webp','view1503')}
  <div class="desk1503"><i></i></div>
  <div class="pack1503">${IM('khung/lung-'+Do.lung+'.webp')}</div>
  ${jar(rival,'far1503')}${jar(hero,'near1503')}
  <div class="fan1503">${hand.map(id=>`<div class="leaf1503">${the(id)}</div>`).join('')}</div>
  <div class="flare1503"></div>
  <div class="live1503">${art(hero,'actor1503')}</div>
  <div class="impact1503"></div>
  <div class="motes1503"></div>
 </div><small class="stageSig444">${homeEsc444(arena.ten)}</small>`;
}
function trangChu(){
 const s=kho.doc();Do=s.deo;if(!s.bo[boChon])boChon='duy';
 const b=s.bo[boChon],loi=T.kiemBo(b,s.co,s.dang),saved=!!s.dangChoi;
 const fresh=!s.hoc&&!saved&&!(s.thang||s.thua||s.hoaTran||Object.keys(NGUOI).some(k=>kho.soTran(k,s)>0)||Object.values(s.quen||{}).some(Number));
 const arena=BAN.find(x=>x.id===banChon444)||BAN[0];banChon444=arena.id;
 const teamNames={duy:'Duy',linh:'Linh',dung:'Dũng'},identity={duy:'Nuôi nhanh · đổi máu bể',linh:'Làm lạnh · phá nhịp địch',dung:'Ghép cặp · cộng sinh'};
 const note=x=>['Dễ','Vừa','Khó'][x.kho]+' · '+x.doi+(fresh?' · Tập không thưởng':' · Thắng +'+money(x.thuong.xu));
 const arenaPick='<label class="homeArena444" for="arena444"><small>02 / CHỌN BÀN</small><select id="arena444" aria-label="Chọn bàn đấu">'+BAN.map(x=>'<option value="'+homeEsc444(x.id)+'" '+(x.id===arena.id?'selected':'')+'>'+homeEsc444(x.ten)+'</option>').join('')+'</select><span id="arenaNote444">'+homeEsc444(note(arena))+'</span></label>';
 const start='<button type="button" class="homeStart444" id="arenaStart444" data-ban="'+homeEsc444(arena.id)+'" '+(loi.length?'disabled':'')+'><span>'+(fresh?'Vào trận tập':saved?'Bắt đầu trận khác':'Bắt đầu trận')+'</span><i aria-hidden="true">›</i></button>';
 const resume=saved?'<button type="button" class="homeStart444 homeResume444" data-tiep><span>Tiếp tục trận dở</span><i aria-hidden="true">›</i></button><div class="homeAlt444">'+arenaPick+start+'</div>':arenaPick+start;
 ve_('chu','<main class="man homeCinema444"><header class="homeBar444"><button type="button" class="homeBack444" data-tbc-return>‹ Đảo 08</button><span class="homeMoney444">'+(volatile?'Tập · ':'Ví · ')+money(s.xu)+'</span>'+loaNut(s)+'</header>'+
 '<div class="homeBody444"><section class="homeIntro444" aria-label="Tiêu Bản Chiến"><div class="homeStage444" aria-hidden="true">'+table1503(b,arena)+'</div><div class="homeBill444"><h1 class="homeTitle444">TIÊU BẢN <em>CHIẾN</em></h1><p>Ấp dị thể · Ghép đội · Đối chiến</p></div></section>'+
 '<section class="homePlay444" aria-label="Chuẩn bị trận"><div class="homeDeck444"><div class="homeDeckInfo444"><small>01 / CHỌN ĐỘI</small><div class="homeTeamPick444" role="group" aria-label="Chọn đội">'+Object.values(s.bo).map(x=>'<button type="button" data-bo="'+homeEsc444(x.id)+'" aria-pressed="'+(x.id===boChon)+'"><img src="../choi/portraits1421/'+homeEsc444(x.nguoi)+'.webp" alt=""><span>'+homeEsc444(teamNames[x.id]||x.ten)+'</span></button>').join('')+'</div><div class="homeIdentity444"><strong>'+homeEsc444(b.ten)+'</strong><p>'+homeEsc444(identity[b.id]||plain(b.manh))+'</p></div></div></div>'+
 (loi.length?'<p class="homeInvalid444" role="status">'+homeEsc444(loi[0])+'</p>':'')+
 '<div class="homeMatch444">'+resume+'</div>'+
 (fresh&&!saved?'<p class="homeTraining444">Trận đầu có Quái hướng dẫn từng bước.</p>':'')+
 '<nav class="homeUtility444" aria-label="Tiện ích"><button type="button" data-di="bo"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M6 5l16 1-1 19-16-2zM3 7l1 16 13 3M9 9l9 1-1 9-9-1zM11 14l3-3 3 4-3 3z"/></svg>Bộ bài</button><button type="button" data-di="rua"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 6h17l2 15H4zM8 9l1 9 10-1 1-8zM10 15l3-3 4 4M15 10h2"/></svg>Rửa ảnh</button><button type="button" data-di="sap"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 5h22l-2 7H5zM6 12v12h16V12M9 5v7M15 5v7M19 5v7M10 24v-7h8v7"/></svg>Cửa hàng</button><button type="button" data-di="luat"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M6 4h14l3 4v16H6zM20 4v5h3M9 12h11M9 16h9M9 20h8"/></svg>Cách chơi</button><button type="button" data-hoc><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14a10 10 0 1 1 4 8M4 14V5l6 4M12 9l7 5-7 5z"/></svg>'+(s.hoc?'Tập lại':'Tập thử')+'</button></nav>'+
 '<section class="homeInfo444" aria-label="Luật và điểm yếu"><h2>Luật &amp; điểm yếu</h2><p>Mỗi bên có 12 máu bể. Sau 3 vòng, bên còn nhiều máu hơn thắng.</p><p>'+homeEsc444(b.ten)+': '+homeEsc444(plain(b.yeu))+'</p><p>Tiền dùng chung với săn quái. Mẫu rửa thẻ cũng dùng được ở Vườn ươm sau khi quét loài đó.</p></section></section></div></main>');
 const select=$('#arena444');
 if(select)select.onchange=()=>{const x=BAN.find(q=>q.id===select.value);if(!x)return;banChon444=x.id;const start=$('#arenaStart444');if(start)start.dataset.ban=x.id;const n=$('#arenaNote444');if(n)n.textContent=note(x);const stage=$('.homeStage444');if(stage)stage.innerHTML=table1503(b,x)};
}
let nhap=null,loc='het';
function manBo(){const s=kho.doc();if(!nhap||nhap.id!==boChon)nhap=T.chep(s.bo[boChon]);const dem={};nhap.la.forEach(i=>dem[i]=(dem[i]||0)+1);const loi=T.kiemBo(nhap,s.co,s.dang);
 const xep=(a,b)=>THE[a].phi-THE[b].phi||THE[a].ten.localeCompare(THE[b].ten,'vi'),cung=Object.keys(s.co).filter(i=>s.co[i]>0&&(!THE[i].nguoi||THE[i].nguoi===nhap.nguoi)&&(loc==='het'||THE[i].he===loc||THE[i].loai===loc)).sort(xep);
 ve_('bo',`<main class="man deckLedger1462">${dauMan(nhap.ten)}<section class="ledgerIntro1462"><small>BIÊN CHẾ THÁM HIỂM</small><p>Chọn nhà thám hiểm và chuẩn bị 20 lá trước khi vào trận.</p></section><div class="ba deckRoster1462">${Object.values(s.bo).map(x=>`<button class="nut${x.id===boChon?' xanh':''}" data-bo2="${x.id}" aria-pressed="${x.id===boChon}"><img src="../choi/portraits1421/${x.nguoi}.webp" alt=""><span>${NGUOI[x.nguoi].ten}</span></button>`).join('')}</div>
 <h3 class="ledgerSection1462"><small>01</small>Dạng biến hình</h3><div class="doi formShelf1462">${NGUOI[nhap.nguoi].dang.map(d=>{const x=DANG[d],co=s.dang.includes(d);return `<button class="nut${nhap.dang===d?' chinh':''}" data-dang="${d}" ${co?'':'disabled'} style="text-align:left">${x.ten} · cần ${NGUOI[x.nguoi].can} ${NGUOI[x.nguoi].moc}<br><span style="font-size:14px;color:#e6cf9f">${co?plain(x.chu):'Rửa ở Phòng Rửa Ảnh.'}</span></button>`}).join('')}</div>
 <h3 class="ledgerSection1462"><small>02</small>Bộ bài của bạn <strong>${nhap.la.length}/20</strong></h3><div class="deckMeter1462" aria-label="${nhap.la.length} trên 20 lá">${Array.from({length:20},(_,i)=>`<i class="${i<nhap.la.length?'filled':''}"></i>`).join('')}</div><div class="luoi deckSlots1462">${Object.keys(dem).sort(xep).map(i=>`<button data-bot="${i}" aria-label="Bớt ${THE[i].ten}">${the(i)}<span class="dem">×${dem[i]}</span></button>`).join('')}</div>
 ${loi.length?`<p class="loi">${loi[0]}</p>`:'<p class="tot">Bộ bài sẵn sàng.</p>'}<div class="doi"><button class="nut" data-boreset>Về bộ gốc</button><button class="nut chinh" data-luubo ${loi.length?'disabled':''}>Lưu bộ</button></div>
 <h3 class="ledgerSection1462"><small>03</small>Kho thẻ</h3><div class="loc">${[['het','Tất cả'],...Object.entries(HE).map(([k,v])=>[k,v.ten]),...Object.entries(LOAI)].map(([k,v])=>`<button data-loc="${k}" class="${loc===k?'c':''}">${v}</button>`).join('')}</div>
 <div class="luoi deckStock1462">${cung.map(i=>{const con=s.co[i]-(dem[i]||0);return `<button data-them="${i}" class="${con>0?'':'mo1'}" aria-label="Thêm ${THE[i].ten}">${the(i)}<span class="dem">${con}</span></button>`}).join('')}</div><p class="duoi">Chạm thẻ để thêm/bớt. Giữ lâu để xem tác dụng.</p></main>`)}
const tui=s=>`<section class="resourceLedger1462" aria-label="Vật liệu rửa ảnh"><h3 class="ledgerSection1462"><small>01</small>Vật liệu</h3><div class="resourceGrid1462">${[['Ví chung',money(s.xu)],['Giấy ảnh',s.giay],['Hóa chất',s.hoa]].map(([t,n])=>`<div><small>${t}</small><b>${n}</b></div>`).join('')}</div><div class="specimenStock1462">${['com-suon-quy','ho-kim-giay','tay-troi'].map(k=>`<div><img src="${U('tranh/'+k+'.webp')}" alt=""><span>${THE[k].ten}</span><b>${s.tieu[k]||0}</b></div>`).join('')}</div><button class="nut" id="supplies1500" style="width:100%;margin-top:8px">Đổi vật liệu · 1 TB + 200k</button><h3 class="ledgerSection1462"><small>02</small>Hồ sơ hạng A</h3><div class="rankLedger1462">${Object.keys(NGUOI).map(k=>`<div><img src="../choi/portraits1421/${k}.webp" alt=""><span>${NGUOI[k].ten}<i style="--p:${Math.min(1,kho.soTran(k,s)/T.CAN_A)*100}%"></i></span><b>${kho.soTran(k,s)}/${T.CAN_A}</b></div>`).join('')}</div></section>`;
const theMon=id=>{if(id[0]!=='*')return the(id);const d=DANG[id.slice(1)],f=FORM[d.id],he=NGUOI[d.nguoi].he;return `<div class="the he-${he}">${IM('tranh/'+(he==='mau'?'dem-ri-mau':he==='tinh'?'nv-linh':'nv-dung')+'.webp','t')}${f?`<img src="${U('nguoi/'+f+'-idle.webp')}" alt="" style="position:absolute;left:14%;top:10%;width:72%;height:65%;object-fit:contain">`:`<div class="sealedArt1462"><img src="../choi/portraits1421/${d.nguoi}.webp" alt=""><span>HỒ SƠ NIÊM PHONG</span></div>`}${IM(khung(he),'k')}${cardName444(d.ten)}${IM('khung/hiem-2.webp','h')}</div>`};
function manRua(){const s=kho.doc();ve_('rua',`<main class="man darkroom1462">${dauMan('Phòng Rửa Ảnh')}<section class="ledgerIntro1462"><small>ÂM BẢN · HỒ SƠ</small><p>Dùng mẫu chung với Vườn ươm. Thẻ nhà thám hiểm cần ${T.CAN_A} kèo A đã kết thúc (thắng hoặc thua). Dẫn đội, đánh trúng và tham chiến ít nhất 30% trận.</p></section>${tui(s)}<h3 class="ledgerSection1462"><small>03</small>Công thức rửa ảnh</h3>
 <div class="luoi archiveGrid1462">${Object.keys(T.CONG).map(id=>{const k=kho.kiem(id,s);return `<button data-mon="${id}" data-state="${k.day?'owned':k.ok?'ready':'locked'}"><div class="${k.ok||k.day?'':'mo1'}">${theMon(id)}</div><span class="dem">${k.day?'Đã có':k.ok?'Rửa được':'Còn thiếu'}</span></button>`}).join('')}</div>
 </main>`);
 $('#supplies1500').onclick=()=>{
  const ma=T.maMoi('vat-lieu'),ok=s.tb>=1&&s.xu>=20;
  const h=hop(`<h3>Giấy ảnh và hóa chất</h3><p>Giấy ảnh nhận khi thắng bài hoặc đổi tiêu bản. Nhặt khoáng ở Bơm 08 được 1 hóa chất mỗi mạch. Thắng bài cũng có cả hai.</p><p>Đổi 1 TB rèn và 200k lấy 2 giấy ảnh và 1 hóa chất. Giữ nguyên mẫu ươm.</p><ul class="dk"><li><span>Đang có</span><b>${s.tb} TB · ${money(s.xu)}</b></li></ul><p class="loi" id="supplyMsg1500">${ok?'':'Chưa đủ tiền hoặc TB.'}</p><div class="doi"><button class="nut" data-dong>Để sau</button><button class="nut chinh" id="pay1500" ${ok?'':'disabled'}>Đổi ngay</button></div>`);
  $('#pay1500',h).onclick=()=>{
   const r=kho.vatLieu(ma);
   if(!r.ok){$('#supplyMsg1500',h).textContent=r.ly;return}
   h.remove();manRua();$('#supplies1500').textContent='+2 giấy ảnh · +1 hóa chất';
   const el=$('#supplies1500');setTimeout(()=>{if(el.isConnected)el.textContent='Đổi vật liệu · 1 TB + 200k'},1550);
  };
 };
}
let veSau=null;
function hopMon(id){const s=kho.doc(),k=kho.kiem(id,s),ma=T.maMoi('rua'),d=id[0]==='*'?DANG[id.slice(1)]:THE[id];
 const h=hop(`<div class="to">${theMon(id)}</div><h3>${T.tenMon(id)}</h3><p>${id[0]==='*'?d.chu:moTa(d)}</p><ul class="dk">${k.thieu.map(x=>`<li><span>${x.ten}</span><b class="${x.du?'du':'thieu'}">${x.loai==='xu'?money(x.co)+' / '+money(x.can):Math.min(x.co,9999)+'/'+x.can}</b></li>`).join('')}</ul><p class="loi" id="bao"></p><div class="doi"><button class="nut" data-dong>Để sau</button><button class="nut chinh" id="rua" ${k.ok?'':'disabled'}>${k.day?'Đã có đủ':'Rửa ảnh'}</button></div>`);
 const nut=$('#rua',h);nut.onclick=async()=>{nut.disabled=true;nut.textContent='Đang rửa…';AM.keu('rua');const r=await T.guiChac(day,ma,id); // cùng một mã suốt hộp này: bấm mấy lần cũng một lần trừ
  if(r.ok){$('.to .the',h).classList.add('rua');$('.dk',h).remove();$('#bao',h).className='tot';$('#bao',h).textContent=id[0]==='*'?'Đã mở dạng mới. Chọn nó trong Bộ bài.':'Đã có thẻ mới. Thêm nó trong Bộ bài.';nut.parentNode.innerHTML='<button class="nut xanh" data-dong style="grid-column:1/3">Xong</button>';veSau=manRua;setTimeout(()=>AM.giong(id),900)}
  else{$('#bao',h).textContent=r.ly;nut.disabled=false;nut.textContent='Rửa ảnh'}}}

// ── một bình Tiêu bản: miệng sàn, đáy, dịch, mầm, kính, nắp
const DICH={mau:'#854638b8',sat:'#9b7742b8',tinh:'#427a87b8',anh:'#668251b8'};
const ongTinh=()=>`<div class="mieng">${IM('khung/a-o.webp')}${IM('khung/a-o-sang.webp','s xanh')}${IM('khung/a-o-dich.webp','s do')}</div><div class="binh">${IM('khung/be-day.webp','day')}<div class="dichl"></div><div class="mang"></div>${IM('khung/be-kinh.webp','kinh')}${IM('khung/be-nap.webp','nap mo_')}${IM('khung/be-nap-kep.webp','nap kep')}</div>`;
const lop=(id,c)=>{const t=THE[id],b=T.bac(id,c);return b?'bac'+b:c/t.u<.5?'bac0 g0':'bac0 g1'};
const nativeFoe444={'foe-vo':'assets/q444/foe-vo.png','foe-mai':'assets/q444/foe-mai.png','foe-kim':'assets/q444/foe-kim.png','foe-nhieu':'assets/q444/foe-nhieu.png','banh-mi-rang':'assets/saigon444/monsters/banh-mi-rang.webp','com-suon-quy':'assets/saigon444/monsters/com-suon-quy.webp','cua-kim-sat':'assets/saigon444/monsters/cua-kim-sat.webp','ma-ao-mua':'assets/saigon444/monsters/ma-ao-mua.webp','ma-lon':'assets/saigon444/monsters/ma-lon.webp','xe-may-quy':'assets/saigon444/monsters/xe-may-quy.webp','ho-kim-giay':'assets/tape/monsters/ho-kim-giay.webp','tay-troi':'assets/tape/monsters/tay-troi.webp'};
const hinhCon=id=>nativeFoe444[id]?'../choi/'+nativeFoe444[id]:id[0]==='*'?'nguoi/'+FORM[id.slice(1)]+'-idle.webp':approvedExplorerArt1462[id]?approvedExplorerArt1462[id]:id==='nv-duy'?'nguoi/quai-idle.webp':'the/'+THE[id].hinh+'.webp';
/* chỗ đứng trên sân, theo % của khung cảnh: b1 = địch, b0 = mình; [x,y chân,% bề ngang] */
const CHO_N={b0:[[42.0,47.2,6.9],[34.1,56.2,7.2],[25.4,66.6,7.7]],b1:[[58.0,47.2,6.9],[65.9,56.2,7.2],[74.6,66.6,7.7]],s0:[[43.6,48.5,8.6],[36.6,57.1,9.0],[28.4,67.1,9.6],[39.1,73.8,9.9]],s1:[[56.4,48.5,8.6],[63.4,57.1,9.0],[71.6,67.1,9.6],[60.9,73.8,9.9]],n0:[8.9,67.1,26.5],n1:[91.1,67.1,23.5],den:[[24.5,23.6],[40.0,15.7],[60.0,15.7],[75.5,23.6]]};
const CHO_D={b0:[[33.0,40.8,17.0],[15.2,51.6,17.9],[33.0,66.3,19.1]],b1:[[67.0,40.8,17.0],[84.8,51.6,17.9],[67.0,66.3,19.1]],s0:[[35.2,42.7,20.5],[18.5,52.8,21.5],[37.2,66.7,22.9],[13.2,64.0,22.6]],s1:[[64.8,42.7,20.5],[81.5,52.8,21.5],[62.8,66.7,22.9],[86.8,64.0,22.6]],n0:[14.4,22.8,10.6],n1:[85.6,22.8,9.6],den:[[4.5,32.7],[31.9,24.8],[68.1,24.8],[95.5,32.7]]};
const pip=(t,c,k)=>Array.from({length:t.u+2},(_,i)=>`<i class="${i<c?'d':i<k?'k':''}${i>=t.u?' b':''}"></i>`).join('');

// ── Sạp Đồ Nghề: thử trước trên bàn, thích mới mua
let quay='ban',thuDo=null,maMua='';
function manSap(){const s=kho.doc();thuDo??={...s.deo};const id=thuDo[quay],m=DO[quay].mon[id],co=kho.coDo(quay,id,s),dang=s.deo[quay]===id,cu=Do;Do=thuDo;
 const con=(b,i,id,c)=>{const [x,y,w]=CHO_N['b'+b][i];return `<div class="o o${b} co" style="left:${x}%;top:${y}%;width:${w}%;aspect-ratio:1/1.4;--dich:${DICH[b?'anh':'mau']}">${ongTinh().replace('<div class="mang"></div>',`<div class="v ${lop(id,c)}" data-thu="${id}">${IM('the/'+id+'.webp','q')}</div>`)}</div>`};
 const h=`<main class="man workshop1462">${dauMan('Sạp Đồ Nghề',`<span class="xu">Ví · ${money(s.xu)}</span>`)}<section class="ledgerIntro1462"><small>XƯỞNG SẮT · PHỤ KIỆN</small><p>Thử thay vật liệu trên bàn trước khi mua.</p></section><div class="xemthu" style="background-image:${nenCua(BAN[0],'ngang',thuDo)}">${con(1,0,'loa81',2)+con(1,1,'cot',1)+con(1,2,'bat',3)+con(0,0,'ret',2)+con(0,1,'boss',4)+con(0,2,'pounce',1)}<img class="lg" src="${U('khung/lung-'+thuDo.lung+'.webp')}" alt="">${['ret','ma-ao-mua','cua-kim-sat'].map((i,n)=>`<div class="la1" style="transform:translateX(${-155+n*105}%) rotate(${(n-1)*6}deg)">${the(i)}</div>`).join('')}</div>
 <h3 class="ledgerSection1462"><small>01</small>Chi tiết bàn</h3><div class="loc">${Object.entries(DO).map(([k,v])=>`<button data-quay="${k}" class="${k===quay?'c':''}">${v.ten}</button>`).join('')}</div>
 <h3 class="ledgerSection1462"><small>02</small>Chọn vật liệu</h3><div class="mon itemShelf1462">${Object.entries(DO[quay].mon).map(([k,v])=>`<button data-thumon="${k}" class="${k===id?'c':''}" aria-pressed="${k===id}">${quay==='phep'?'<i class="sampleInk1462 '+k+'"></i>':IM(quay==='ban'?'ban/san-'+k+'-ngang.webp':quay==='nen'?'ban/nen-'+(k==='theo'?BAN[0].nen:k)+'-ngang.webp':quay==='lung'?'khung/lung-'+k+'.webp':khung('sat',k),'sampleThumb1462')}<span>${v[0]}<small>${s.deo[quay]===k?'Đang dùng':kho.coDo(quay,k,s)?'Đã có':money(v[1])}</small></span></button>`).join('')}</div>
 <p class="loi" id="baosap"></p><button class="nut ${dang?'':'xanh'}" id="muado" style="width:100%" ${dang?'disabled':''}>${dang?'Đang dùng':co?'Dùng '+m[0]:`Mua ${m[0]} · ${money(m[1])}`}</button><p class="duoi" style="margin-top:12px">Đồ ở sạp chỉ để đẹp, không làm hồ sơ mạnh hơn. Mua bằng tiền chung với săn quái.</p></main>`;Do=cu;ve_('sap',h);

 $('#muado').onclick=()=>{if(co){kho.deo(quay,id);AM.keu('tha')}else{const r=kho.mua(maMua||=T.maMoi('mua'),quay,id);if(!r.ok){$('#baosap').textContent=r.ly;return}AM.keu('xu')}maMua='';Do=kho.doc().deo;giuCho(manSap)};
 if(quay==='phep')setTimeout(()=>{const v=$('[data-thu=boss]');if(v&&man_==='sap')troi(v,'boss',thuDo.phep)},260)}
// ═══ Luật chơi: sáu cảnh nhỏ tự diễn, mỗi cảnh hai dòng ═══
let trangL=0,vaiL='chan',lanL=0;
const CANH=[
 ['Thả quái','Chạm thẻ, chạm ống trống.','Số góc trên trái: giá thẻ.'],
 ['Nuôi quái','Quái cùng màu bình: lớn nhanh hơn.','Dư 2 điểm nuôi: biến dị (+2 Công/Máu).'],
 ['Ghép đôi','Hai con đứng cạnh giúp nhau.','Cùng màu: hỗ trợ ×2.'],
 ['Dùng thẻ','Có tối đa 2 hành động: dùng thẻ hoặc chiêu.','Có thể giữ 1 con để nuôi vòng sau.'],
 ['Thả ra đánh','Quái tự đánh. Sáng vàng: bấm để tung chiêu.','Quái đứng cạnh sẽ đánh theo.'],
 ['Thắng','Tổng máu quái còn lại cao hơn: thắng vòng.','Hết 3 vòng, còn nhiều máu bể hơn: thắng trận.']];
const binhL=(b,x,y,w,id,c,m,k='')=>`<div class="o o${b} ${id?'co':''} ${k}" style="left:${x}%;top:${y}%;width:${w}%;aspect-ratio:1/1.4;--dich:${DICH[m]}">${ongTinh().replace('<div class="mang"></div>',id?`<div class="v ${lop(id,c)}">${IM(hinhCon(id),'q')}</div>`:'')}${id?`<div class="tt"><div class="pips">${pip(THE[id],c,c)}</div></div>`:''}</div>`;
const conL=(b,x,y,w,id,k='')=>`<div class="con con${b} ${k}" style="left:${x}%;top:${y}%;width:${w}%;aspect-ratio:1"><div class="bongd"></div>${IM(hinhCon(id),'q')}<div class="nos"></div><span class="hoat">Chiêu!</span></div>`;
const chuL=(c,x,y,t,k='x')=>{t=plain(t);const n=document.createElement('div');n.className='num nhoL '+k;n.textContent=t;n.style.cssText=`left:${x}%;top:${y}%`;c.append(n);chayA(n,[{scale:.3,opacity:0},{scale:1.25,opacity:1,offset:.15},{scale:1,offset:.3},{opacity:1,offset:.8},{opacity:0,transform:'translateY(-20px)'}],1500).then(()=>n.remove())};
const laL=async(c,id,x,y)=>{const n=document.createElement('div');n.className='laL';n.innerHTML=the(id);n.style.cssText=`left:${x}%;top:${y}%`;c.append(n);const h=c.clientHeight;await chayA(n,[{transform:`translate(-50%,${h*.9}px) rotate(-8deg)`},{transform:'translate(-50%,-50%) scale(1.15)',offset:.55},{transform:'translate(-50%,-50%) scale(1.15)',offset:.8},{transform:'translate(-50%,-50%) scale(.2)',opacity:0}],1500);n.remove()};
const DIEN=[
 async(c,ok)=>{c.innerHTML=binhL(0,50,93,31);await ngu(350);if(!ok())return;await laL(c,'banh-mi-rang',50,60);if(!ok())return;c.innerHTML=binhL(0,50,93,31,'banh-mi-rang',0,'mau');chayA($('.binh',c),[{transform:'translateY(88%)',clipPath:'inset(-20% -20% 88% -20%)'},{transform:'none',clipPath:'inset(-20%)'}],420);chuL(c,76,46,'−1 Dịch','b');await ngu(2200)},
 async(c,ok)=>{for(const [n,t] of [[0,'Non'],[1,'Chín'],[3,'Biến dị']]){if(!ok())return;c.innerHTML=binhL(0,50,93,33,'foe-vo',n,'mau')+`<b class="nhanL ${n===3?'x':''}">${t}</b>`;giat($('.v',c),1.7);if(n)chuL(c,79,46,n===3?'+2/+2':'+1 điểm nuôi');await ngu(1500)}},
 async(c,ok)=>{const id={chan:'hoa',vo:'foe-vo',xa:'bat',lu:'ret',do_:'com-suon-quy'}[vaiL],ban_=vaiL==='xa'?['loa81','anh']:['hut81','mau'];for(const [mb,ml,x2] of [[ban_[0],ban_[1],2],[vaiL==='xa'?'hut81':'cot','mau',1]]){if(!ok())return;c.innerHTML=binhL(0,28,93,29,id,9,THE[id].he)+binhL(0,72,93,29,mb,9,THE[mb].he)+`<div class="day_ he-${THE[id].he}" style="left:50%;top:80%;width:17%"><i></i></div><b class="nhanL ${x2>1?'x':''}">${x2>1?'Trùng màu':'Khác màu'}</b>`;await ngu(420);if(!ok())return;chuL(c,72,42,TENQUA[vaiL](x2));giat($$('.v',c)[1],1.7);await ngu(1900)}},
 async(c,ok)=>{const v=(g,l)=>binhL(0,27,93,29,'pounce',1,'sat',g)+binhL(1,73,93,29,'loc',1,'tinh')+(l||'');c.innerHTML=v('');await laL(c,'va-ton',30,55);if(!ok())return;chuL(c,27,42,'+3 Bền');await ngu(700);if(!ok())return;await laL(c,'ten-lanh',70,55);if(!ok())return;$$('.tt',c)[1].insertAdjacentHTML('beforeend',IM('khung/bang.webp','bg'));chuL(c,73,42,'Lạnh','b');await ngu(1300);if(!ok())return;$$('.o',c)[0].classList.add('giu');chuL(c,27,42,'Giữ nắp');await ngu(1700)},
 async(c,ok)=>{c.innerHTML=conL(0,18,64,25,'foe-vo')+conL(0,33,94,29,'ret')+conL(1,78,88,32,'cot');const [a,b,d]=$$('.con',c),W=c.clientWidth,lao=async(e,x,y,n)=>{await chayA(e,[{transform:'none'},{transform:'translateX(-6%) scale(1.06,.92)',offset:.4},{transform:`translate(${W*x}px,${y}px) scale(1.05)`,offset:.7},{transform:'none'}],620);chuL(c,76,50,n,'');giat(d)};const no_=n=>$('.nos',b).innerHTML=[0,1].map(i=>`<i class="${i<n?'d':''}"></i>`).join('');no_(0);await ngu(500);if(!ok())return;no_(1);await lao(b,.3,0,'-3');await ngu(350);if(!ok())return;no_(2);b.classList.add('san_');await ngu(1200);if(!ok())return;b.classList.remove('san_');no_(0);AM.keu('trung',{v:.35});await lao(b,.32,-10,'-6');if(!ok())return;chuL(c,20,20,'Cắn theo!');await lao(a,.44,20,'-5');d.style.transition='opacity .4s,scale .4s';d.style.opacity=0;d.style.scale='.7';await ngu(1500)},
 async(c,ok)=>{const od=(n,t,k)=>`<div class="odL ${k}"><b>${n}</b><span>${t}</span><div class="od"><div>${Array.from({length:LUAT.on},(_,i)=>`<i class="${i<n?'d':''}"></i>`).join('')}</div></div></div>`;for(const [v,m,n,l] of [[1,12,12,'Vào trận'],[1,12,9,'Vòng 1, còn 2 con: −3'],[2,8,9,'Vòng 2, còn 2 con: −4'],[3,8,4,'Vòng 3, còn 2 con: −5']]){if(!ok())return;c.innerHTML=od(m,'Mình','ta')+od(n,'Địch','dc')+`<b class="nhanL duoiL">${l}</b>`;giat($('.odL.'+(v===2?'ta':'dc'),c),1.6);await ngu(1700)}c.innerHTML+='';chuL(c,50,50,'8 hơn 4: thắng!');await ngu(1500)}];
function manLuat(){const s=kho.doc(),[ten,a,b]=CANH[trangL];
 ve_('luat',`<main class="man luat fieldManual1462">${dauMan('Luật chơi')}<section class="ledgerIntro1462"><small>SỔ TAY ĐẤU TRƯỜNG · ${trangL+1}/${CANH.length}</small><p>Học bằng chuyển động thật trên chính bàn đấu.</p></section><section class="tam sanL"><div class="canhL" id="canhL" style="background-image:${nenCua(BAN[0],'ngang')}"><div class="dienL"></div></div>
 ${trangL===2?`<div class="vaiL">${Object.entries(VAI).map(([k,v])=>`<button data-vail="${k}" class="${k===vaiL?'c':''}">${IM('khung/vai-'+k+'.webp')}${v[0]}</button>`).join('')}</div>`:''}
 <h3><i>${trangL+1}</i>${ten}</h3><p class="haidong">${trangL===2?`<b>${VAI[vaiL][0]}</b> tặng con kề bên <b>${VAI[vaiL][3]}</b>.`:a}<br>${b}</p>
 <div class="luiL"><button class="nut" data-trang="${trangL-1}" ${trangL?'':'disabled'}>‹</button><div>${CANH.map((_,i)=>`<button data-trang="${i}" class="${i===trangL?'c':''}" aria-label="Cảnh ${i+1}"></button>`).join('')}</div>${trangL<CANH.length-1?`<button class="nut chinh" data-trang="${trangL+1}">Tiếp ›</button>`:'<button class="nut xanh" data-hoc>Chơi thử</button>'}</div></section>
 <button class="nut xanh" data-hoc style="width:100%;margin:12px 0">Chơi thử có Quái chỉ từng bước</button>
 <details class="tam tra"><summary>Mẹo phối hợp</summary>${[['foe-vo','ret','Đánh nhanh + Đánh đôi','Quái đánh đôi thêm Công cho bạn bên cạnh và đánh theo khi tung chiêu.'],['cua-kim-sat','ren81','Đỡ đòn + Hồi máu','Quái đỡ đòn thêm 4 Máu, giúp bảo vệ cả đội.'],['bat','nhan','Hai quái bắn xa cùng màu','Đủ điểm chiêu ngay khi vào trận.'],['ten-lanh','guong','Lạnh rồi đập','Làm lạnh trước, Đập băng gấp đôi sát thương.'],['xe-thit','boss','Nuôi nhanh','Thẻ Xé thêm 2 điểm nuôi. Mồm Cống ra sớm một vòng.'],['quet-ngang','rang-cong','Chắn đòn phá','Dùng thẻ chắn trước, ngăn địch phá quái của bạn.']].map(([x,y,t,c])=>`<div class="meoL"><span>${the(x)}${the(y)}</span><p><b>${t}</b>${c}</p></div>`).join('')}</details>
 <details class="tam tra"><summary>Năm kiểu quái</summary>${Object.entries(VAI).map(([k,v])=>`<div class="dongvai">${IM('khung/vai-'+k+'.webp')}<p><b>${v[0]}</b> ${v[1]}<br>Đứng cạnh ${v[3]}. Chiêu! ${TUYET[k][2]}</p></div>`).join('')}</details>
 <details class="tam tra"><summary>Màu khắc nhau</summary><p>${Object.entries(KHAC).map(([a,b])=>`<b style="color:${MA[a]}">${HE[a].ten}</b> khắc <b style="color:${MA[b]}">${HE[b].ten}</b>`).join('<br>')}</p><p>Đánh trúng màu mình khắc: +1 sát thương.</p></details>
 <details class="tam tra"><summary>Kỹ năng riêng</summary><p>Chỉ mở khi quái đã lớn.</p>${Object.values(NANG).map(v=>`<p><b>${v[0]}</b>: ${v[1]}</p>`).join('')}</details>
 <details class="tam tra"><summary>Nhà thám hiểm</summary>${Object.values(NGUOI).map(n=>`<p><b>${n.ten}</b><br>${n.chieu.ten}: ${plain(n.chieu.chu)}<br>Ra tay (${LUAT.xuat} năng lượng): ${plain(n.xuat.chu)}<br>Đủ ${n.can} ${n.moc} thì biến hình một lần. ${plain(n.canMoc)}.</p>`).join('')}</details></main>`);
 const lan_=++lanL,c=$('#canhL .dienL'),ok=()=>c.isConnected&&lan_===lanL;(async()=>{while(ok()){await DIEN[trangL](c,ok);if(it.matches)return;await ngu(500)}})()}

// ═══ Trận tập: Quái chỉ từng bước, chỉ nhận đúng nước đang dạy ═══
const tayCua=id=>S.ben[0].tay.find(q=>q.id===id),laCua=id=>`.la[data-id="${id}"]`,ongSo=(b,o)=>`[data-cho="o:${b}:${o}"]`;
const HOC=[
 {chu:'Chạm <b>Vồ Mái Tôn</b>, rồi ống giữa.<br>Cùng màu bình: quái lớn nhanh hơn.',ok:a=>a.k==='u'&&a.o===1&&tayCua('foe-vo')?.u===a.u,den:()=>chon?.k==='the'&&chon.u===tayCua('foe-vo')?.u?ongSo(0,1):laCua('foe-vo')},
 {chu:'Thả <b>Bánh Mì Răng</b> bên cạnh.<br>Cùng màu: quà ×2.',ok:a=>a.k==='u'&&a.o!==1&&tayCua('banh-mi-rang')?.u===a.u,den:()=>chon?.k==='the'&&chon.u===tayCua('banh-mi-rang')?.u?ongSo(0,0):laCua('banh-mi-rang')},
 {chu:'Chạm Vồ Mái Tôn, bấm <b>Nuôi</b>.<br>Tốn 1 năng lượng: thêm 1 điểm nuôi.',ok:a=>a.k==='nuoi'&&a.o===1,den:()=>chon?.k==='ong'&&chon.o===1?'[data-nuoi]':ongSo(0,1)},
 {chu:'Chạm <b>Mũi Tên Lạnh</b>, chọn quái địch.<br>Nó lớn chậm và lỡ đánh.',ok:a=>a.k==='la'&&tayCua('ten-lanh')?.u===a.u,den:()=>chon?.k==='the'&&chon.u===tayCua('ten-lanh')?.u?ongSo(1,0):laCua('ten-lanh')},
 {chu:'Bấm <b>VÀO TRẬN</b>.<br>Hai đội quái tự đánh.',ok:a=>a.k==='thoi',den:()=>'[data-het]'},
 {chu:'Chạm Duy, chọn quái địch.<br><b>Ra tay</b> tốn 1 năng lượng.',ok:a=>a.k==='xuat',den:()=>chon?.k==='xuat'?'.con1':'.nth0'},
 {chu:'Chạm quái sáng vàng rồi chọn quái địch.<br><b>Tuyệt chiêu!</b> Quái bên cạnh đánh theo.',ok:a=>a.k==='tc',den:()=>chon?.k==='tc'?'.con1':'.con0.san_'}];
const lessonInfo=()=>{
 const step=tr.hoc,is=id=>chon?.k==='the'&&chon.u===tayCua(id)?.u;
 if(step===0)return is('foe-vo')?{title:'Đặt quái vào bình',why:'Bấm bình số 2. Bạn dùng 3 năng lượng.',btn:'ĐẶT VÀO BÌNH 2'}:{title:'Chọn một thẻ quái',why:'Vồ Mái Tôn giá 3 năng lượng.',btn:'CHỌN VỒ MÁI TÔN'};
 if(step===1)return is('banh-mi-rang')?{title:'Đặt quái bên cạnh',why:'Cùng màu: hai quái hỗ trợ gấp đôi.',btn:'ĐẶT VÀO BÌNH 1'}:{title:'Thêm một quái cùng màu',why:'Chọn Bánh Mì Răng, giá 1 năng lượng.',btn:'CHỌN BÁNH MÌ RĂNG'};
 if(step===2)return chon?.k==='ong'&&chon.o===1?{title:'Nuôi thêm: xem lợi ích',why:'Tốn một năng lượng và một lượt.',preview:nuoiDuBao(1,ung()).html,btn:'NUÔI THÊM',attr:'data-nuoi'}:{title:'Chọn quái bạn đã đặt',why:'Nuôi Vồ Mái Tôn để nó lớn mạnh.',btn:'CHỌN VỒ MÁI TÔN'};
 if(step===3)return is('ten-lanh')?{title:'Làm chậm quái địch',why:'Quái bị lạnh lớn chậm và lỡ đòn đầu.',btn:'DÙNG THẺ LÊN ĐỊCH'}:{title:'Chọn thẻ để phá địch',why:'Mũi Tên Lạnh giá 1 năng lượng.',btn:'CHỌN MŨI TÊN LẠNH'};
 if(step===4)return {title:'Bắt đầu chiến đấu',why:'Quái ra khỏi bình và tự đánh.',btn:'RA ĐỜI'};
 if(step===5)return chon?.k==='xuat'?{title:'Duy ra tay',why:'Chọn quái địch để Duy đánh.',btn:'DUY ĐÁNH QUÁI ĐỊCH'}:{title:'Nhân vật cũng có thể đánh',why:'Duy hỗ trợ 1 lần, giá 1 năng lượng.',btn:'CHỌN QUÁI! lêDUY'};
 if(step===6)return chon?.k==='tc'?{title:'Tung tuyệt chiêu',why:'Quái đứng cạnh sẽ đánh theo.',btn:'TUNG TUYỆT CHIÊU'}:{title:'Quái sáng vàng có tuyệt chiêu',why:'Chọn quái sáng vàng của bạn.',btn:'CHỌN QUÁI SÁNG VÀNG'};
 return null;
};
const HOC_DICH=[a=>a.k==='u'&&a.o===0,a=>a.k==='u'&&a.o===1,a=>a.k==='thoi',a=>a.k==='thoi'];
function vaoHoc(idBan=null){hocKe=BAN.some(x=>x.id===idBan)?idBan:null;S=T.taoTran(BO.duy,BO.dung,444);const [A,B]=S.ben;S.den=S.dau=0;A.dich=7;B.dich=6;const tay=L=>L.map(id=>({u:++S.u,id}));A.tay=tay(['foe-vo','banh-mi-rang','ten-lanh','ret','hoa']);B.tay=tay(['cot','loa81','bat','meo','bao']);
 tr={ma:'hoc',ban:'ca-phe',la:[],hoc:0,dich:0};moBan();const cu=luot_;ban=true;ve();bien('Trận tập','Chạm vào thứ đang sáng!','anh',1100).then(()=>{if(!S||cu!==luot_)return;ban=false;tiep()})}
const buocHoc=()=>{if(tr?.hoc==null)return null;while(HOC[tr.hoc]&&!H.some(HOC[tr.hoc].ok)&&H.length)tr.hoc++;return HOC[tr.hoc]||null};
function chiHoc(){$('.chi')?.remove();const b=tr?.hoc!=null&&!ban&&S.den===0&&S.xong==null&&buocHoc(),e=b&&$(b.den());
 const panel=$('.dau .chu:not(.duoi2)');
 if(panel&&!KC.n){
  panel.classList.add('tactical1462');const ph=panel.getBoundingClientRect().height,topSafe=$('.hud.b0').getBoundingClientRect().bottom+45,foot=$('.het').getBoundingClientRect().top-6;
  const target=e?e.getBoundingClientRect():null,slots=$$('.o', $('#c')).map(q=>q.getBoundingClientRect()),w=panel.getBoundingClientRect().width,L=(innerWidth-w)/2,R=L+w;
  const hits=(r,y)=>r?Math.max(0,Math.min(R,r.right)-Math.max(L,r.left))*Math.max(0,Math.min(y+ph,r.bottom)-Math.max(y,r.top)):0;
  const maxY=Math.max(topSafe,foot-ph);const candidates=[innerHeight*.425,innerHeight*.175,innerHeight*.70,innerHeight*.54,topSafe,maxY].map(y=>Math.max(topSafe,Math.min(maxY,y)));
  const score=y=>(target?hits(target,y)*22:0)+slots.reduce((sum,r)=>sum+hits(r,y),0)*.8+Math.abs(y-innerHeight*.425)*.18;
  candidates.sort((a,b)=>score(a)-score(b));panel.style.setProperty('--panelY1462',Math.round(candidates[0])+'px');
 }
 if(!e)return;const r=e.getBoundingClientRect(),n=document.createElement('div');n.className='chi';n.style.cssText=`left:${r.x+r.width/2}px;top:${r.y+r.height/2}px;width:${Math.max(56,r.width*1.12)}px;height:${Math.max(56,r.height*1.08)}px`;n.innerHTML='<i></i>';$('.dau').append(n)}
function xongHoc(){ban=true;const idBan=hocKe||'ca-phe';hocKe=null;kho.sua(s=>{s.hoc=1;s.nhac2=9});AM.keu('thang');const h=hop('<h3 style="font-size:40px;color:#d7ff7a">Bạn làm được rồi!</h3><p>Bạn đã biết nuôi, ghép quái và tung chiêu!<br>Thử các cặp quái khác trong trận thật!</p><div class="doi"><button class="nut" id="ve">Về</button><button class="nut chinh" id="that">Đấu trận đầu</button></div>');h.addEventListener('click',e=>{if(e.target===h)e.stopImmediatePropagation()},true);$('#ve',h).onclick=()=>{luot_++;S=null;SAN=null;trangChu()};$('#that',h).onclick=()=>{h.remove();SAN=null;vaoTran(idBan)}}
function hop(h){const d=document.createElement('div');d.className='hop';d.setAttribute('role','dialog');d.innerHTML=`<div class="tam">${h}</div>`;app.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-dong]')){d.remove();const f=veSau;veSau=null;f?.()}});return d}
// gợi ý phối hợp: cùng bộ, cùng màu, quà của nó đúng thứ con này cần
const CAN={chan:['do_','lu'],vo:['lu','xa'],xa:['chan','lu'],lu:['do_','vo'],do_:['chan','xa']};
const hopVoi=t=>Object.values(THE).filter(x=>x.loai==='di'&&x.id!==t.id&&!x.don&&CAN[t.vai].includes(x.vai)).sort((a,b)=>(b.he===t.he)-(a.he===t.he)||a.phi-b.phi).slice(0,3);
const xemThe=id=>{const t=THE[id];if(!t)return;const q=kho.doc().quen[id]||0,d=t.loai==='di',n=x=>Math.ceil(x/2);AM.keu('giay');AM.giong(id);const H_=(a,b)=>`<div><small>${a}</small><b>${b}</b></div>`;
 hop(`<div class="hoso he-${t.he}"><div class="to">${the(id)}</div><div class="giayhs"><small>HỒ SƠ ${t.ma}</small><h3>${t.ten}</h3><div class="luoihs">${H_('Loại',LOAI[t.loai])}${H_('Màu bình',HE[t.he].ten)}${H_('Giá thẻ',t.phi+' năng lượng')}${d?H_('Vai trò',VAI[t.vai][0])+H_('Điểm nuôi để lớn',t.u)+H_('Kỹ năng riêng',t.nang.map(k=>NANG[k][0]).join(', ')||'Không'):''}</div>${d?`<table><tr><th></th><th>Nhỏ</th><th>Lớn</th><th>Biến dị</th></tr><tr><td>Công</td><td>${n(t.suc)}</td><td>${t.suc}</td><td>${t.suc+2}</td></tr><tr><td>Máu</td><td>${n(t.ben)}</td><td>${t.ben}</td><td>${t.ben+2}</td></tr></table>`:''}<p>${moTa(t)}</p>${d?`<p><b>Tuyệt chiêu: ${TUYET[t.vai][0]}.</b> ${TUYET[t.vai][2]}</p><p><b>Tặng quái cạnh mình: ${VAI[t.vai][3]}.</b> Thử ghép với:</p><div class="hopvoi">${hopVoi(t).map(x=>`<span class="he-${x.he}">${IM('the/'+x.hinh+'.webp')}<small>${x.ten}</small></span>`).join('')}</div>`:''}${q?`<p><b>Vết khắc:</b> ${q} trận thắng</p>`:''}</div></div><button class="nut" data-dong style="width:100%;margin-top:10px">Đóng</button>`)};
function hopLoa(){const s=kho.doc(),h=hop(`<h3>Âm thanh</h3><p>Bản xem thử dùng hiệu ứng âm thanh gốc, chưa kèm nhạc.</p><div class="doi"><button class="nut ${s.cai.nhac?'xanh':''}" data-c="nhac">Nhạc: ${s.cai.nhac?'bật':'tắt'}</button><button class="nut ${s.cai.tieng?'xanh':''}" data-c="tieng">Tiếng động: ${s.cai.tieng?'bật':'tắt'}</button></div><button class="nut" data-dong style="width:100%;margin-top:8px">Xong</button>`);
 $$('[data-c]',h).forEach(b=>b.onclick=()=>{const k=b.dataset.c,q=kho.sua(s=>s.cai[k]=s.cai[k]?0:1).cai;AM.cai(q);b.classList.toggle('xanh',!!q[k]);b.textContent=(k==='nhac'?'Nhạc: ':'Tiếng động: ')+(q[k]?'bật':'tắt');AM.keu('tha')})}

// ═══ Trận đấu ═══ (người chơi luôn là bên 0)
let TOC=1;const PREP_SPEED=.65;let NV=null,S=null,tr=null,chon=null,ban=false,H=[],giu=[],nhanh=TOC,lan={},luot_=0,xem=null,KC={},SAN=null,giuDich=null;
const ms=n=>ngu(it.matches?Math.min(n,60):n*nhanh),dur=n=>it.matches?1:n*(.35+nhanh*.65),banNay=()=>BAN.find(x=>x.id===tr.ban);
function vaoTran(idBan){const b=BAN.find(x=>x.id===idBan),s=kho.doc();if(!b||T.kiemBo(s.bo[boChon],s.co,s.dang).length)return;
 // Veteran saves, resumed games and finished practice never get blocked by a new onboarding flag.
 if(!s.hoc&&!s.dangChoi&&!(s.thang||s.thua||s.hoaTran||Object.keys(NGUOI).some(k=>kho.soTran(k,s)>0)||Object.values(s.quen||{}).some(Number)))return vaoHoc(idBan);
 S=T.taoTran(s.bo[boChon],BO[b.bo],(Math.random()*2**31)|0);tr={ma:T.maMoi('tran'),ban:b.id,la:[...new Set(s.bo[boChon].la)]};luuTran();moBan();const cu=luot_;moHoi().then(ok=>ok&&chay([{k:'vong',n:1,s:S},{k:'luot',b:S.den,s:S}]).then(()=>{if(!S||cu!==luot_)return;ban=false;tiep()}))}
function chuyenTiep(){const s=kho.doc();if(!s.dangChoi)return trangChu();const {S:q,...t}=s.dangChoi;S=q;tr=t;if(S.xong!=null){trangChu();ketThuc();return}moBan();tiep()}
const luuTran=()=>{if(tr?.hoc!=null)return;try{kho.sua(s=>{s.dangChoi=S&&(S.xong==null||!tr.tra)?{S,...tr}:null})}catch{}};
const cho=()=>ngang()?CHO_N:CHO_D;
function moBan(){Do=kho.doc().deo;man_='dau';chon=null;ban=false;lan={};nhanh=PREP_SPEED;luot_++;giu=[];SAN=null;giuDich=null;NV=null;
 app.innerHTML=`<main class="dau"><div id="c"></div><canvas id="hat"></canvas><section class="hud b1"></section><section class="hud b0"></section><section class="duoi_"></section><button class="het" data-het></button><button class="menu" data-thoat aria-label="Rời bàn"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path stroke="currentColor" stroke-width="2" d="M2 4h14M2 9h14M2 14h14"/></svg></button><button class="tocUX" data-toc aria-label="Đổi tốc độ hoạt ảnh" title="Đổi tốc độ hoạt ảnh">${TOC===1?'×1':'×2'}</button><section class="tay" aria-label="Hồ sơ trên tay"></section></main>`;const field=$('.dau');field.addEventListener('scroll',()=>{if(field.scrollTop||field.scrollLeft){field.scrollTop=0;field.scrollLeft=0}},{passive:true});boTri();ve();AM.nhac(banNay().nhac+(S.buoc==='xong'?'-hook':'-alt'))}
function boTri(){const n=ngang(),P=cho(),c=$('#c'),W=innerWidth,Ho=innerHeight;c.style.backgroundImage=nenCua(banNay());const cw=c.clientWidth,chh=c.clientHeight;let h=(Do.nen==='theo'?banNay().nen:Do.nen)==='dao'?'<div class="matdao"></div>':'';h+=P.den.map(([x,y],i)=>`<i class="densan" style="left:${x}%;top:${y}%;--i:${i}"></i>`).join('')+'<div class="suong"></div>';
 for(const b of [1,0])P['b'+b].forEach(([x,y,p],i)=>{const w=cw*p/100;h+=`<div class="o o${b}" data-cho="o:${b}:${i}" role="button" tabindex="0" aria-label="${b===0?'Ống bạn':'Ống địch'} ${i+1}" style="left:${x}%;top:${y}%;--w:${w}px;--h:${w*1.4}px;z-index:${Math.round(y)}">${ongTinh()}<div class="tt"></div><div class="nham"></div></div>`});
 for(const b of [1,0]){const [x,y,p]=P['n'+b],hh=chh*p/100;h+=`<button class="nth nth${b}" style="left:${x}%;top:${y}%;height:${hh}px;--hh:${hh}px;z-index:${n?50:b?20:55}"></button>`}
 h+='<div class="ht"></div>';c.innerHTML=h;const l=n?Math.min(Ho*.185,146):Math.min(W*.18,Ho*.122);KC={l,n,cw,chh};const D=$('.dau').style;D.setProperty('--l',l+'px');D.setProperty('--z',Math.max(1,Math.min(1.5,(n?Ho/560:W/390)))+'');
 const day=n?0:l*1.4+20,hw=n?Math.min(Ho*.27,210):W*.29,he=$('.het').style,du=$('.duoi_').style;he.width=hw+'px';he.setProperty('--fh',hw*.15+'px');he.right=`calc(${n?12:8}px + env(safe-area-inset-right))`;he.bottom=`calc(${n?10:day}px + env(safe-area-inset-bottom))`;du.left=n?`calc(12px + env(safe-area-inset-left))`:'10px';du.bottom=`calc(${n?12:day+4}px + env(safe-area-inset-bottom))`;lan={};cd()}
/* nhà thám hiểm đứng thật ở mép sân. Chưa có hình duyệt thì dựng tấm bảng ghi rõ. */
const nguoiHinh=(B,b)=>b===1&&banNay().mat?'nguoi/'+banNay().mat+'.webp':!B.hoa?'../choi/v10-private/team15/'+B.nguoi+'.png':B.nguoi==='duy'?(B.dang==='qua-tai'?'nguoi/duy-quatai-idle.webp':'../choi/v10-private/team15/quai.png'):B.nguoi==='linh'?'../choi/assets/linh-evo.png':B.nguoi==='dung'?'../choi/assets/dung74/dung-evo.webp':null;
const ung=()=>!chon?[]:chon.k==='the'?H.filter(a=>a.u===chon.u):chon.k==='ong'?H.filter(a=>a.k==='nuoi'&&a.o===chon.o):chon.k==='tc'?H.filter(a=>a.k==='tc'&&a.u===chon.u):H.filter(a=>a.k===chon.k);
const doi=(k,e,h)=>{if(e&&lan[k]!==h){lan[k]=h;e.innerHTML=h;return true}};
const coGiu=()=>S.buoc==='can'&&S.den===0&&!ban&&(T.con(S,0).length>1||S.ben[0].vao);
function ve(){if(!S||!$('.dau'))return;const D=$('.dau');if(D.scrollTop||D.scrollLeft){D.scrollTop=0;D.scrollLeft=0}if(S.tran&&!SAN)dungLai();const xong=!!SAN,toi=S.den===0&&!ban&&S.xong==null;H=toi?T.hopLe(S):[];if(toi&&tr?.hoc!=null){const step=buocHoc();if(step)H=H.filter(step.ok)}giu=giu.filter(o=>S.ben[0].o[o]);const U_=ung(),[M,K]=S.ben;D.classList.toggle('xong',xong);D.dataset.turn=toi?'you':ban?'busy':'enemy';D.dataset.phase=xong?'fight':S.buoc==='u'?'grow':'cards';
 const laDich=(b,o)=>U_.some(a=>a.k==='u'?b===0&&a.o===o:a.dich&&a.dich.b===b&&a.dich.o===o),san=xong?[]:T.dungSan(S,[giu,[]]),P=cho();
 for(const b of [1,0])S.ben[b].o.forEach((u,i)=>{const e=$(`[data-cho="o:${b}:${i}"]`),d=laDich(b,i),g=b===0?giu.includes(i):giuDich?.includes(i),tr_=xong&&(!u||!g);
  e.className=`o o${b}${u?' co':''}${d?(U_[0].k==='u'||b===0?' nhan':' dich'):''}${b===0&&chon?.k==='ong'&&chon.o===i?' chon':''}${g?' giu':''}${tr_&&u?' trong':''}${b===0&&!chon&&u&&H.some(a=>a.k==='nuoi'&&a.o===i)?' nuoi':''}`;e.style.setProperty('--dich',DICH[T.heDich(S,b)]);if(u)e.dataset.u=u.u;else delete e.dataset.u; e.dataset.label=u?(b===0?'Quái bạn':'Quái địch'):(b===0?'Bình '+(i+1):'');e.dataset.slot=String(i+1); e.setAttribute('aria-label',u?(THE[u.id].ten+' · '+(b===0?'quái bạn':'quái địch')):(b===0?'Ô trống '+(i+1):'Ô địch '+(i+1)));
  const k='o'+b+i,t=u&&THE[u.id],kk=u&&T.duKien(S,b,i),bc=u&&T.bac(u.id,kk),lp=u&&lop(u.id,u.chin),khoa=u?u.u+':'+lp:'',actual=u?T.bac(u.id,u.chin):0;e.dataset.growth=u?String(actual):'empty';
  if(lan[k]!==khoa){const cu=lan[k];lan[k]=khoa;const old=$('.v',e);if(old&&u&&cu?.split(':')[0]===''+u.u){old.className='v '+lp}else{old?.remove();if(u)$('.kinh',e).insertAdjacentHTML('beforebegin',`<div class="v ${lp}" style="--t:${2+u.u%5*.27}s">${IM(hinhCon(u.id),'q')}</div>`)}}
  const q=u&&(san.find(q=>q.u===u.u)||T.so(S,b,u,kk));
  doi('t'+k,$('.tt',e),u&&!tr_?`<b class="so suc${q.suc>t.suc?' hon':q.suc<t.suc?' kem':''}">${q.suc}</b><b class="so ben${q.ben>t.ben?' hon':q.ben<t.ben?' kem':''}">${q.ben}</b>${IM('khung/vai-'+t.vai+'.webp','vaic')}<div class="pips">${pip(t,u.chin,xong?0:kk)}</div><span class="tag${xong?'':' cb'+bc}" data-full="${cardEsc444(t.ten)}" title="${cardEsc444(t.ten)}" aria-label="${cardEsc444(t.ten)}">${cardEsc444(t.ten)}</span>${!xong&&actual>0?'<small class="birthReady444">Ra đời</small>':''}${u.lanh?IM('khung/bang.webp','bg'):''}${u.che?'<i class="chec">Che</i>':''}`:'')});
 $$('.goiy').forEach(e=>e.remove());if(!xong&&U_[0]?.k==='u')for(const a of U_){const L=keBen(a);if(L.length)oDich({b:0,o:a.o}).insertAdjacentHTML('beforeend',`<div class="goiy">${L.map(x=>`<i>${x}</i>`).join('')}</div>`)}
 // dây cộng sinh giữa hai bình kề nhau
 $$('.day_').forEach(e=>e.remove());for(const x of san)for(const y of san)if(x.b===y.b&&y.o===x.o+1&&x.o<3&&y.o<3){const L=[...x.ly.filter(l=>l.endsWith(':'+y.u)),...y.ly.filter(l=>l.endsWith(':'+x.u))].map(l=>l.split(':')[0]);if(!L.length)continue;const [ax,ay]=P['b'+x.b][x.o],[bx,by]=P['b'+x.b][y.o],e=document.createElement('button'),dx=(bx-ax)*KC.cw/100,dy=(by-ay)*KC.chh/100;e.className='day_ he-'+x.he;e.dataset.ly=[...new Set(L)].join();e.innerHTML=`<i></i>`;e.setAttribute('aria-label','Quái cạnh nhau: '+[...new Set(L)].map(k=>LY[k]).join('<br>'));e.style.cssText=`left:${(ax+bx)/2}%;top:${(ay+by)/2-1.6}%;width:${Math.hypot(dx,dy)*.5}px;rotate:${Math.atan2(dy,dx)}rad`;$('#c').append(e)}
 for(const b of [0,1]){const B=S.ben[b],n=NGUOI[B.nguoi],d=DANG[B.dang],hi=nguoiHinh(B,b),e=$('.nth'+b),hoa=b===0&&H.some(a=>a.k==='hoa'),xu=b===0&&H.some(a=>a.k==='xuat');e.className=`nth nth${b}${hoa||xu?' san_':''}${B.hoa?' hoa':''}${B.vao&&xong?' vang':''}${b===0&&['hoa','xuat'].includes(chon?.k)?' chon':''}`;e.setAttribute('aria-label',b?'Đối thủ':'Nhà thám hiểm');
  doi('n'+b,e,`<div class="than">${hi?IM(hi):'<div class="bang_">CHỜ<br>HÌNH<br>DUYỆT</div>'}</div>${hoa?`<span class="hoat">${d.ten}</span>`:xu?`<span class="hoat">Ra tay · ${LUAT.xuat} năng lượng</span>`:''}`);
  const od=`<div class="od${B.on<=4?' nguy_':''}" aria-label="Máu bể ${B.on}"><b title="Máu bể">${B.on}</b><div>${Array.from({length:LUAT.on},(_,i)=>`<i class="${i<B.on?'d':''}"></i>`).join('')}</div></div>`,mc=`<div class="mocs he-${n.he}">${B.hoa?`<span>${d.ten}</span>`:`<span>Biến hình</span>${Array.from({length:n.can},(_,i)=>`<i class="${i<B.moc?'d':''}"></i>`).join('')}`}</div>`;
  doi('b'+b,$('.b'+b),`<strong><span class="hudSide444">${b?'ĐỊCH':'BẠN'}</span><small title="${cardEsc444(b?banNay().doi:n.ten)}">${cardEsc444(b?banNay().doi:n.ten)}</small></strong>${od}<div class="hang2">${mc}</div><div class="hang2 hang3"><span class="dichso energyGauge" data-energy="${B.dich}" aria-label="${b?'Địch':'Bạn'} còn ${B.dich} năng lượng">${IM('khung/dien.webp')}<span><small>NĂNG LƯỢNG</small><b>${B.dich}</b></span></span><span class="dichso dh he-${T.heDich(S,b)}">${HE[T.heDich(S,b)].ten}</span>${B.bao?`<button class="baoup" aria-label="Bảo hộ" ${b?'data-bao1':`data-xem="${B.bao}"`}><img src="${U('khung/lung-'+(b?'mat':Do.lung)+'.webp')}" alt=""></button>`:''}</div>`)}
 const c=NGUOI[M.nguoi].chieu,u_=S.buoc==='u',cOk=u_?H.some(x=>x.k==='dich'):H.some(x=>x.k==='chieu'),conLan=S.buoc==='xong'?0:Math.max(0,LUAT.lan[S.buoc]-M.lan);
 doi('du',$('.duoi_'),xong?'':`<span class="lanc">Còn ${conLan} lượt ${Array.from({length:LUAT.lan[S.buoc]},(_,i)=>`<i class="${i<conLan?'d':''}"></i>`).join('')}</span><button class="chieu${cOk?' d':''}${['chieu','van'].includes(chon?.k)?' chon':''}" ${u_?'data-van':'data-chieu'} ${cOk?'':'disabled'}>${u_?'Đổi màu · 1':`${c.ten} · ${c.phi}`}</button>`);
 const bu=xong?2:u_?0:1;doi('ht',$('.ht'),`<div class="buoc" data-buoc><u>Vòng ${S.vong}/${LUAT.vong}</u> ${['1 Nuôi','2 Dùng thẻ','3 Đấu'].map((t,i)=>`<i class="${i===bu?'d':''}">${t}</i>`).join('')}</div>${S.hien?`<div class="hientai" data-xem="${S.hien}">${THE[S.hien].ten}</div>`:''}`);
 D.classList.toggle('mau-do',S.hien==='dem-ri-mau');D.classList.toggle('mau-xanh',S.hien==='mua-pha-le');D.classList.toggle('mau-toi',S.hien==='phong-toi');D.classList.toggle('nguy',M.on<=4);
 if(xong)for(const u in SAN){const x=SAN[u],e=x.e,dc=U_.some(a=>a.den===x.u),ok=x.b===0&&H.some(a=>a.k==='tc'&&a.u===x.u);e.classList.toggle('dich',dc&&x.b===1);e.classList.toggle('nhan',dc&&x.b===0);e.classList.toggle('san_',ok);e.classList.toggle('chon',chon?.k==='tc'&&chon.u===x.u)}
 const con=H.some(x=>x.k!=='thoi'&&x.k!=='danh'),he=$('.het');he.className='het'+(toi?con&&!xong?'':' xong_':' cho');he.disabled=!toi||(tr?.hoc!=null&&!!buocHoc()&&!H.some(a=>a.k==='thoi'||a.k==='danh'));doi('het',he,xong?(toi?'Đánh tiếp':'Đang đánh'):S.den===0?(u_?'Ra đời':'VÀO TRẬN'):'Lượt địch');
 veTay();veChu(U_)}
function xepLa(e,i,n){const l=KC.l,vung=KC.n?Math.min(innerWidth*.55,l*n*1.06):innerWidth-12,b=n>1?Math.min(l*1.06,(vung-l)/(n-1)):0,k=i-(n-1)/2;const c=e.classList.contains('chon'),x=k*b,ria=KC.n?innerWidth*.195-l*.7:innerWidth/2-l*.8,h=l*1.4,cat=SAN?h*1.3:0,lx=0;
 e.style.zIndex=c?'':i;if(!c){e.style.transform=`translate(${x}px,${cat-6}px)`;return}e.style.transform=`translate(${Math.max(-ria,Math.min(ria,x+lx))}px,${-h*(KC.n?.36:.3)-6}px) scale(${KC.n?1.4:1.45})`}
function veTay(){const t=$('.tay'),M=S.ben[0],cu=new Map($$('.la',t).map(e=>[e.dataset.id2,e])),lam=S.den===0&&!ban&&!SAN;$('.tay').classList.toggle('an',!!SAN);
 M.tay.forEach((q,i)=>{let e=cu.get(''+q.u);cu.delete(''+q.u);const d=H.some(x=>x.u===q.u&&(x.k==='u'||x.k==='la'));if(!e){e=document.createElement('div');e.dataset.id2=q.u;e.dataset.cho='tay:'+q.u;e.dataset.id=q.id;e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',THE[q.id].ten+' · '+THE[q.id].phi+' năng lượng'+(THE[q.id].loai==='di'?' · '+VAI[THE[q.id].vai][0]:''));e.className='la';e.innerHTML=the(q.id);e.style.transform=`translate(${innerWidth*.6}px,-40px) rotate(30deg)`;t.append(e);e.offsetWidth}
  $('.phi',e).classList.toggle('tat',THE[q.id].phi>M.dich);e.classList.toggle('duoc',d||!lam);e.classList.toggle('liveReady',!!(d&&lam));e.dataset.status=d&&lam?'DÙNG ĐƯỢC':THE[q.id].phi>M.dich?'THIẾU NL':lam?'CHƯA ĐẾN BƯỚC':'';e.classList.toggle('chon',chon?.k==='the'&&chon.u===q.u);if(!e.classList.contains('keo'))xepLa(e,i,M.tay.length)});cu.forEach(e=>e.remove())}
const TENQUA={chan:n=>`+${2*n} Máu`,vo:n=>`đòn đầu +${2*n}`,xa:n=>`+${n} điểm chiêu`,lu:n=>`+${n} Công`,do_:n=>`+${n} Công, +${n} Máu`},tenLy=k=>k==='ren'?'+2 Máu':TENQUA[k.replace('2','')](k.endsWith('2')?2:1);
const LY=new Proxy({},{get:(_,k)=>k==='ren'?'Rèn: +2 Máu.':`${VAI[k.replace('2','')][0]} tặng ${tenLy(k)}${k.endsWith('2')?' (trùng màu, gấp đôi)':''}.`});
/* đặt con này vào ống o thì được và cho gì: thử thật bằng luật rồi đọc kết quả */
function keBen(a){const z=T.di(S,a).s,L=T.dungSan(z,[[],[]]).filter(x=>x.b===0&&x.o<3),x=L.find(x=>x.o===a.o),nhan_=x.ly.map(l=>tenLy(l.split(':')[0])),cho_=L.filter(y=>y.ly.some(l=>l.endsWith(':'+x.u))).map(y=>tenLy(y.ly.find(l=>l.endsWith(':'+x.u)).split(':')[0]));return [nhan_[0]&&`Nhận ${nhan_.join(', ')}`,cho_[0]&&`Cho ${cho_[0]}`].filter(Boolean)}
const tenX=x=>x.id[0]==='*'?DANG[x.id.slice(1)].ten:THE[x.id].ten,BAC=['Quái nhỏ','Quái lớn','Biến dị'];
const theoAi=x=>{const L=Object.values(SAN).filter(z=>z.b===x.b&&z!==x&&!z.con&&z.o<3&&x.o<3&&Math.abs(z.o-x.o)===1&&z.ben>0).map(tenX);return L.length?`<span class="d1 goi">${L.join(' và ')} cắn theo.</span>`:''};
function nuoiDuBao(o,actions){
 const B=S?.ben?.[0],u=B?.o?.[o];if(!u)return {html:'',legal:false};
 const a=(actions||T.hopLe(S)).find(x=>x.k==='nuoi'&&x.o===o),k=T.duKien(S,0,o);
 const du=(state,unit)=>T.dungSan(state,[[],[]]).find(x=>x.b===0&&x.u===unit.u)||T.so(state,0,unit,T.duKien(state,0,o));
 const q=du(S,u),tier=BAC[q.bac];
 if(!a){const why=u.nuoi?'Đã nuôi thêm vòng này.':B.dich<1?'Thiếu 1 năng lượng.':S.den!==0?'Chưa tới lượt bạn.':B.lan>=LUAT.lan.u?'Đã hết lượt nuôi.':'Chưa thể nuôi thêm.';return {html:`<div class="growthForecast noGrow"><strong>Khi thả: ${tier} · ${q.suc} Công · ${q.ben} Máu</strong><small>${why}</small></div>`,legal:false}}
 try{const next=T.di(S,a).s,after=next.ben[0].o[o];if(!after||after.u!==u.u)throw Error('preview target changed');const n=du(next,after),cost=B.dich-next.ben[0].dich,turn=1,diff=n.suc!==q.suc||n.ben!==q.ben,ix=T.duKien(next,0,o),word=n.bac!==q.bac?`${tier} → ${BAC[n.bac]}`:n.bac===2?'Đã đạt bậc tối đa':`${tier} · chưa lên bậc`,stat=(label,v,w)=>`<div><small>${label}</small><b>${v}<i> → </i><em class="${w>v?'gain':w<v?'loss':'same'}">${w}</em></b></div>`;
 const note=n.bac!==q.bac?'Lên bậc khi thả.':diff?'Chỉ số thay đổi khi thả.':n.bac===2?'Công và Máu không tăng.':'Thêm 1 điểm nuôi; Công và Máu chưa tăng.';
 return {legal:true,html:`<div class="growthForecast"><header><strong>${word}</strong><span class="growCost">−${cost} năng lượng · −${turn} lượt</span></header><div class="growStats">${stat('Công',q.suc,n.suc)}${stat('Máu',q.ben,n.ben)}</div><small>${note} (${k} → ${ix} điểm)</small></div>`}
 }catch{return {legal:false,html:`<div class="growthForecast noGrow"><small>Chưa tính được dự báo. Hãy chọn lại quái.</small></div>`}}
}
function veChu(U_){$('.chu')?.remove();$('.chi')?.remove();let h='',he='';const nut=(t,a,k='xanh',tat='')=>`<button class="nut ${k}" ${a} ${tat}>${t}</button>`;
 if(SAN&&(ban||S.den!==0))return;
 if(chon){const q=S.ben[0].tay.find(x=>x.u===chon.u),t=q&&THE[q.id];
  if(t){he=t.he;const sai=t.loai==='di'?S.buoc!=='u':S.buoc!=='can',goi=U_.length?U_[0].k==='u'?'Chạm ô sáng để đặt':U_[0].dich?'Chạm quái sáng để dùng thẻ':'':t.phi>S.ben[0].dich?'Không đủ năng lượng':sai?(t.loai==='di'?'Dùng ở bước NUÔI':'Dùng ở bước 2'):'Chưa dùng được';h=`<div><b>${t.ten}</b><span class="liveCardMeta">${t.phi} năng lượng · ${t.loai==='di'?t.u+' điểm nuôi để lớn':LOAI[t.loai]}</span>${t.loai==='di'?'<span class="d1">'+VAI[t.vai][0]+' · '+t.suc+' Công · '+t.ben+' Máu</span>'+qua(t):cardCopy(t)}</div>${U_.length&&U_[0].k==='la'&&!U_[0].dich?nut('Dùng','data-dung'):''}${goi?`<span class="moc_">${goi}</span>`:''}`}
  else if(chon.k==='chieu'){const c=NGUOI[S.ben[0].nguoi].chieu;h=`<div><b>${c.ten}</b>${plain(c.chu)}</div>${c.dich?'<span class="moc_">Chọn một con</span>':nut('Dùng','data-dung')}`}
  else if(chon.k==='van')h=`<div><b>Đổi màu bình</b>Quái cùng màu bình sẽ lớn nhanh gấp đôi.<div class="van">${Object.keys(HE).map(k=>{const ok=H.some(a=>a.k==='dich'&&a.he===k);return `<button data-he="${k}" ${ok?'':'disabled'} style="--m:${MA[k]}">${HE[k].ten}</button>`}).join('')}</div></div>`;
  else if(chon.k==='hoa'){const B=S.ben[0],d=DANG[B.dang],n=NGUOI[B.nguoi];h=`<div><b>${d.ten}</b>${plain(d.chu)}</div>${U_.length?'':`<span class="moc_">${B.moc>=n.can?'Dùng ở bước 2':`${n.moc} ${B.moc}/${n.can} · ${plain(n.canMoc)}`}</span>`}${U_.length?nut('Hóa','data-dung'):''}`}
  else if(chon.k==='tc'){const x=SAN[chon.u],c=TUYET[x.vai];he=x.he;h=`<div><b>${c[0]}</b>${c[2]}${theoAi(x)}</div>${c[1]?'<span class="moc_">Chọn một con</span>':nut('Chiêu!','data-dung')}`}
  else if(chon.k==='xuat'){const x=NGUOI[S.ben[0].nguoi].xuat;h=`<div><b>${x.ten}</b>${plain(x.chu)}</div><span class="moc_">Chọn một con</span>`}
  else if(chon.k==='ong'){const u=S.ben[0].o[chon.o],t=THE[u.id],k=T.duKien(S,0,chon.o),g=giu.includes(chon.o);he=t.he;if(S.buoc==='u'){const preview=nuoiDuBao(chon.o,U_);h=`<div><b>${t.ten}</b>${preview.html}</div>${preview.legal?nut('Nuôi thêm','data-nuoi'):''}`}else h=`<div><b>${t.ten}<em class="qua">Khi thả: ${BAC[T.bac(u.id,k)]}</em></b>${moTa(t)}</div>${g?nut('Thả vòng này','data-giu','chinh'):nut('Giữ lại','data-giu','',coGiu()?'':'disabled')}`}}
 else if(xem){const t=THE[xem.id||xem];if(t){he=t.he;h=`<div><b>${t.ten}${xem.u?`<em class="qua">Khi thả: ${BAC[T.bac(t.id,xem.k)]}</em>`:qua(t)}</b>${moTa(t)}</div>`}else h=`<div>${xem}</div>`}
 else if(SAN&&H.length>1)h=`<div><b>${H.some(a=>a.k==='tc')?'TUNG CHIÊU!':'RA TAY'}</b>${H.some(a=>a.k==='tc')?'Quái sáng vàng đã đủ chiêu! Chạm để dùng.':'Chạm nhân vật của bạn để đánh một lần.'}</div>`;
 else if(!ban&&S.den===0&&S.xong==null&&!SAN) {const u=S.buoc==='u',available=H.some(a=>a.k==='u'||a.k==='la'),own=T.con(S,0).length;h=u?`<div><b>${available?'CHỌN QUÁI':'Ra đời'}</b>${available?'1. Chọn thẻ sáng. 2. Chạm một bình trống.':own?'Chạm quái để nuôi thêm, hoặc bấm Ra đời.':'Bấm Ra đời để dùng thẻ.'}</div>`:`<div><b>${available?'DÙNG THẺ':'VÀO TRẬN'}</b>${available?'Chọn thẻ sáng, rồi chọn quái muốn dùng thẻ lên.':'Chạm quái để giữ lại hoặc bấm VÀO TRẬN.'}</div>`;}
 const bh=!ban&&S.den===0&&S.xong==null&&buocHoc();if(bh){const z=lessonInfo();if(z){h=`<section class="lessonV5"><header><span>HƯỚNG DẪN</span><span>BƯỚC ${tr.hoc+1}/7</span></header><div class="lessonProgress" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i class="${i<=tr.hoc?'done':''}"></i>`).join('')}</div><div class="lessonCopy"><b>${z.title}</b><p>${z.why}</p>${z.preview||''}</div><button class="lessonButton" data-guide ${z.attr||''} aria-label="${z.btn}">${z.btn}<span aria-hidden="true"> ›</span></button></section>`;he='anh'}}
 if(h){const d=document.createElement('div');d.className='chu he-'+he+(chon||bh?'':' nhac');if(bh)d.classList.add('hocUX');if(!KC.n)d.style.top=SAN?'84%':'27%';if(SAN)d.classList.add('duoi2');d.innerHTML=h;$('.dau').append(d)}chiHoc()}

function liveFeedback(line,kind='ok'){const d=$('.dau');if(!d||!line)return;$('.liveFeedback',d)?.remove();const e=document.createElement('div');e.className='liveFeedback '+kind;e.setAttribute('role','status');e.textContent=line;d.append(e);setTimeout(()=>e.remove(),2200)}
function feedbackFor(a,before,after){if(before.den!==0||!after||after.xong!=null)return;const q=before.ben[0].tay.find(x=>x.u===a.u),nm=q&&THE[q.id]?.ten;let msg='';
 if(a.k==='u'){const o=a.o,row=after.ben[0].o,n=row[o],adj=[row[o-1],row[o+1]].filter(Boolean);msg='Đã nuôi '+nm;if(n&&adj.some(x=>THE[x.id].he===THE[n.id].he))msg='GHÉP CÙNG MÀU! Hỗ trợ ×2';else if(adj.length)msg='GHÉP QUÁI! Hỗ trợ nhau'}
 else if(a.k==='nuoi'){msg='Nuôi thêm · +1 điểm'}
 else if(a.k==='la'){msg=nm?'ĐÃ DÙNG: '+nm:'Đã dùng thẻ'}
 else if(a.k==='dich'){msg='MÀU BÌNH: '+HE[a.he].ten}
 else if(a.k==='tc'){msg='TUYỆT CHIÊU! Quái cạnh bên có thể đánh theo'}
 else if(a.k==='hoa'){msg='BIẾN HÌNH!'}
 else if(a.k==='xuat'){msg='NHÂN VẬT RA TAY!'}
 if(msg)liveFeedback(msg,a.k==='tc'||a.k==='hoa'?'power':'ok')}
async function lamDi(a){if(ban||!S)return;if(tr.hoc!=null&&S.den===0){const b=buocHoc();if(b){if(!b.ok(a)){chon=null;AM.keu('giap',{v:.5});ve();chayA($('.chu'),[{translate:'var(--tx) 0'},{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'none'}],260);return}tr.hoc++}}ban=true;chon=null;xem=null;$('.chu')?.remove();$('.chi')?.remove();const endButton=$('.het');if(endButton)endButton.disabled=true;const stageEl=$('.dau');if(stageEl)stageEl.dataset.turn='busy';const cu=luot_,before=S;let r;try{r=T.di(S,a,{chup:true})}catch(e){ban=false;console.warn(e);ve();return}
 if(a.k==='thoi')AM.keu('can');await chay(r.e);if(cu!==luot_)return;S=r.s;dongBo();ban=false;luuTran();tiep();feedbackFor(a,before,S)}
async function tiep(){ve();if(tr.hoc!=null&&S.vong>1&&S.xong==null)return xongHoc();if(S.xong!=null)return ketThuc();if(S.den===1){const cu=luot_;ban=true;ve();await ms(SAN?160:380);if(cu!==luot_)return;const a=tr.hoc!=null&&S.buoc!=='xong'?T.hopLe(S).find(HOC_DICH[tr.dich++]||(x=>x.k==='thoi'))||{k:'thoi'}:tr.hoc!=null?{k:'danh'}:T.nghi(S,banNay().kho,Math.random);ban=false;lamDi(a)}else{nhanh=SAN?TOC:PREP_SPEED;ve()}}
function nhac(){if(tr?.hoc!=null)return;const s=kho.doc(),v=s.nhac2||0,u=S.buoc==='u',N=[[()=>u,'Kéo một dị thể vào ống trống.'],[()=>u&&T.con(S,0).length,'Đặt sát nhau thì tặng quà cho nhau.<br>Cùng màu: hiệu ứng ×2.'],[()=>!u,'Giúp bể mình hoặc phá bể địch.<br>Xong thì bấm Mở bể.'],[()=>S.vong>1&&u,'Giữ lâu một lá để đọc hết hồ sơ.']];if(v<N.length&&N[v][0]()&&!chon){xem=N[v][1];veChu([]);kho.sua(q=>q.nhac2=v+1)}}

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
const oDich=d=>$(`[data-cho="o:${d.b}:${d.o}"]`),matE=b=>$('.nth'+b+' .than');
const tam=e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r]},lech=x=>(x/innerWidth-.5)*1.2,chayA=async(e,k,o)=>{if(!e?.isConnected)return;const a=e.animate(k,typeof o==='number'?{duration:dur(o)}:{...o,duration:dur(o.duration)});await Promise.race([a.finished.catch(()=>{}),ngu(dur(typeof o==='number'?o:o.duration)+120)]);return a};
const rung=(n=6)=>it.matches||$('#c')?.animate([{transform:'none'},{transform:`translate(${n}px,${-n*.6}px)`},{transform:`translate(${-n*.7}px,${n*.5}px)`},{transform:`translate(${n*.3}px,0)`},{transform:'none'}],{duration:210});
function so(e,t,c=''){if(!e)return;t=plain(t);const [x,y]=tam(e),n=document.createElement('div');n.className='num '+c;n.textContent=t;n.style.cssText=`left:${x}px;top:${y}px`;$('.dau').append(n);chayA(n,[{scale:.3,opacity:0},{scale:1.35,opacity:1,offset:.14},{scale:1,offset:.28},{scale:1,opacity:1,offset:.75},{opacity:0,transform:'translateY(-26px)'}],900).then(()=>n.remove())}
async function bien(t,p='',he='',d=640){const n=document.createElement('div');n.className='bien he-'+he+(t==='Ra đời'?' birthBanner444':'');n.innerHTML=t+(p?`<small>${p}</small>`:'');$('.dau').append(n);chayA(n,[{opacity:0,clipPath:'inset(0 50%)'},{opacity:1,clipPath:'inset(0)'}],150);await ms(d);n.remove()}
async function gio(id,t='',d=820){const n=document.createElement('div');n.className='nay';n.innerHTML=(t?`<em>${t}</em>`:'')+the(id);$('.dau').append(n);AM.keu('cam');await chayA(n,[{opacity:0,transform:'translateY(-46%) rotate(-9deg) scale(.7)'},{opacity:1,transform:'translateY(3%) rotate(1.5deg) scale(1.03)',offset:.75},{transform:'none'}],{duration:240,easing:'ease-out'});await ms(d);chayA(n,[{},{opacity:0,transform:'scale(.86) translateY(16%)'}],110).then(()=>n.remove())}
async function moHoi(){const cu=luot_,d=document.createElement('div');d.className='mo';ban=true;d.innerHTML=`<b>HỒI ${['MỘT','HAI','BA'][BAN.indexOf(banNay())]}</b><i></i><h1>${banNay().ten.toUpperCase()}</h1>`;$('.dau').append(d);AM.keu('hoi1');chayA($('i',d),[{scale:'0 1'},{scale:1}],{duration:380,easing:'cubic-bezier(.2,.9,.2,1)'});await ms(1050);await chayA(d,[{clipPath:'inset(0)'},{clipPath:'inset(50% 0)'}],{duration:240,easing:'cubic-bezier(.7,0,1,1)'});d.remove();$('#c')?.animate([{transform:'scale(1.14)'},{transform:'none'}],{duration:dur(700),easing:'cubic-bezier(.1,.8,.2,1)'});return cu===luot_}
const PHEP={dich:['brightness(2) sepia(1) hue-rotate(40deg)',['#b9ef52','#5f9b2a','#dff7a6'],'dich'],lua:['brightness(2.4) sepia(1) saturate(5) hue-rotate(-22deg)',['#ff8a2c','#ffd27a','#c2331a'],'lua'],muc:['brightness(.15)',['#0c0909','#241a1c','#efe2c4'],'muc']};
async function troi(v,id,p){const [f,m,k]=PHEP[p]||PHEP.dich,q=$('.q',v),[x,y,r]=tam(v);AM.keu(k,{lech:lech(x)});setTimeout(()=>{no(x,y+r.height*.28,12,m,5);AM.giong(id,'ra',lech(x))},dur(300));
 await chayA(q,[{transform:'translateY(-70%) scale(.3)',filter:'brightness(0)'},{transform:'translateY(6%) scale(.5,.36)',filter:'brightness(0)',offset:.38,easing:'cubic-bezier(.1,.9,.3,1)'},{transform:'translateY(-8%) scale(.9,1.12)',filter:f,offset:.68},{transform:'scale(1.06,.93)',filter:'none',offset:.85},{transform:'none'}],560)}
const giat=(e,m=1.9)=>chayA(e,[{transform:'none'},{transform:'translateX(7px) rotate(4deg) scale(.95)',filter:`brightness(${m})`,offset:.22},{transform:'translateX(-3px)',offset:.6},{transform:'none'}],320);

// ── sân xổng
function themCon(x){const [l,t,w]=cho()['s'+x.b][x.o],W=KC.cw*w/100,e=document.createElement('div');e.className=`con con${x.b} bac${x.bac} he-${x.he}${x.con?' con_':''}`;e.dataset.u=x.u;e.dataset.con=x.u;e.dataset.z=Math.round(t);e.style.cssText=`left:${l}%;top:${t}%;width:${W}px;height:${W*.98}px;z-index:${Math.round(t)}`;
 e.innerHTML=`<div class="bongd"></div>${IM(hinhCon(x.id),'q')}<b class="so suc"></b><b class="so ben"></b><span class="tag">${IM('khung/vai-'+x.vai+'.webp')}${tenX(x)}</span><div class="nos"></div><i class="chec">Che</i><span class="hoat">Chiêu!</span>`;$('.san').append(e);x.e=e;capNhat(x);return e}
let fightBeat=0, fightLead=null, fightMax=[1,1], fightUlt=null, fightFallen=new Map(), fightNote='';
const fightHp=()=>[0,1].map(b=>Object.values(SAN||{}).filter(q=>q.b===b&&q.ben>0).reduce((sum,q)=>sum+Math.max(0,q.ben),0));
function scoreFight(initial=false){
 if(!SAN||!$('.dau'))return;
 let e=$('.fightScore');if(!e){e=document.createElement('section');e.className='fightScore';e.innerHTML='<header><b class="fsBeat">TRẬN ĐẤU</b><span class="fsState">ĐANG SO TÀI</span></header><div class="fsTeams"><div class="fsSide you"><span>BẠN</span><strong>0</strong><small>MÁU QUÁI</small><i><em></em></i></div><div class="fsSide foe"><span>ĐỊCH</span><strong>0</strong><small>MÁU QUÁI</small><i><em></em></i></div></div><p class="fsAction" role="status"></p>';$('.dau').append(e)}
 const hp=fightHp();if(initial){fightLead=null;fightMax=hp.map(v=>Math.max(v,1))}
 const max=Math.max(...fightMax,...hp,1);fightMax=fightMax.map((v,i)=>Math.max(v,hp[i]));
 e.querySelector('.fsBeat').textContent=fightBeat?'LƯỢT ĐÁNH '+fightBeat+'/'+LUAT.nhip:'BẮT ĐẦU TRẬN';
 const state=hp[0]===hp[1]?'GIẰNG CO':hp[0]>hp[1]?'BẠN ĐANG DẪN':'ĐỊCH ĐANG DẪN';
 const sides=e.querySelectorAll('.fsSide');sides.forEach((v,i)=>{v.querySelector('strong').textContent=hp[i];v.querySelector('em').style.width=(100*hp[i]/max)+'%';v.classList.toggle('critical',hp[i]>0&&hp[i]<=Math.max(4,max*.18));v.classList.toggle('ahead',hp[i]>hp[1-i]);});
 const lead=hp[0]===hp[1]?null:(hp[0]>hp[1]?0:1);
 if(!initial&&fightLead!==null&&lead!==null&&lead!==fightLead&&hp.every(v=>v>0)){e.classList.remove('fsFlip');void e.offsetWidth;e.classList.add('fsFlip');e.querySelector('.fsState').textContent=lead===0?'BẠN LẬT KÈO!':'ĐỊCH LẬT KÈO!';setTimeout(()=>e.classList.remove('fsFlip'),1200)}else if(!e.classList.contains('fsFlip'))e.querySelector('.fsState').textContent=state;
 if(lead!==null)fightLead=lead;
 e.querySelector('.fsAction').textContent=fightNote;
}
function callFight(text,kind='hit'){fightNote=text;scoreFight();const e=$('.fsAction');if(e){e.dataset.kind=kind;e.classList.remove('pulse');void e.offsetWidth;e.classList.add('pulse')}}
function beamFight(from,to,color,kind='support'){
 if(!from?.isConnected||!to?.isConnected)return;
 const [a,b]=tam(from),[c,d]=tam(to),len=Math.max(8,Math.hypot(c-a,d-b));const e=document.createElement('i');e.className='fightBeam '+kind;e.style.cssText='left:'+a+'px;top:'+b+'px;width:'+len+'px;--beam:'+color+';--angle:'+Math.atan2(d-b,c-a)+'rad';$('.dau')?.append(e);chayA(e,[{transform:'rotate(var(--angle)) scaleX(.04)',opacity:.1},{transform:'rotate(var(--angle)) scaleX(1)',opacity:1,offset:.35},{transform:'rotate(var(--angle)) scaleX(1)',opacity:.75,offset:.75},{transform:'rotate(var(--angle)) scaleX(1)',opacity:0}],520).then(()=>e.remove())
}
function closeFight(){ $('.fightScore')?.remove();$$('.fightBeam').forEach(e=>e.remove());fightBeat=0;fightLead=null;fightUlt=null;fightNote='';fightFallen.clear()}
function moSan_(){closeFight();const n=document.createElement('div');n.className='san';$('#c').append(n);SAN={}}
function dungLai(){moSan_();for(const x of S.tran.san)if(x.ben>0){SAN[x.u]={...x};themCon(SAN[x.u])}fightBeat=S.tran.nhip||0;fightNote='Trận đang diễn ra';scoreFight(true)}
/* sân diễn theo sự kiện; hết lượt thì khớp lại với luật, lỡ bỏ hoạt cảnh cũng không lệch số */
function dongBo(){if(!SAN)return;if(!S.tran){SAN=null;$('.san')?.remove();closeFight();return}for(const x of S.tran.san){if(x.ben>0){if(!SAN[x.u]){SAN[x.u]={...x};themCon(SAN[x.u])}else{Object.assign(SAN[x.u],x);capNhat(SAN[x.u])}}else if(SAN[x.u]){SAN[x.u].e.remove();delete SAN[x.u]}}}
const capNhat=x=>{const s=$('.suc',x.e),b=$('.ben',x.e);s.textContent=x.suc;b.textContent=Math.max(0,x.ben);b.classList.toggle('kem',x.ben<x.max);$('.chec',x.e).style.display=x.kho>0?'':'none';$('.nos',x.e).innerHTML=x.bac&&!x.con?(x.dung?'':Array.from({length:LUAT.no},(_,i)=>`<i class="${i<x.no?'d':''}"></i>`).join('')):''};
const nhan=(x,t)=>{const n=document.createElement('div');n.className='loinhan';n.textContent=t;x.e.append(n);chayA(n,[{opacity:0,translate:'-50% 40%'},{opacity:1,translate:'-50% 0',offset:.2},{opacity:1,offset:.8},{opacity:0}],820).then(()=>n.remove())};
async function catCanh(anh_,ten,he,lat){const n=document.createElement('div');n.className='catc he-'+he+(lat?' lat':'');n.innerHTML=`<div></div>${IM(anh_)}<b>${ten}</b>`;$('.dau').append(n);chayA(n,[{clipPath:'polygon(0 50%,100% 50%,100% 50%,0 50%)'},{clipPath:'polygon(0 12%,100% 0,100% 88%,0 100%)'}],{duration:130,easing:'cubic-bezier(.2,.9,.2,1)',fill:'forwards'});chayA($('img',n),[{transform:'translateX(-26%) scale(1.25)'},{transform:'translateX(5%) scale(1)'}],{duration:560,easing:'cubic-bezier(.1,.8,.3,1)'});await ms(540);await chayA(n,[{opacity:1},{opacity:0}],110);n.remove()}
const zoom=(e,k=1.16,t=520)=>{if(it.matches||!e)return;const c=$('#c'),r=c.getBoundingClientRect(),[x,y]=tam(e);c.style.transformOrigin=`${(x-r.x)/r.width*100}% ${(y-r.y)/r.height*100}%`;c.animate([{transform:'none'},{transform:`scale(${k}) rotate(-.6deg)`,offset:.3,easing:'cubic-bezier(.1,.9,.3,1)'},{transform:`scale(${k*.985}) rotate(-.4deg)`,offset:.65},{transform:'none'}],{duration:dur(t)})};
const hoReo=()=>it.matches||$$('.khan').forEach((k,i)=>k.animate([{transform:'none'},{transform:'translateY(-1.3%)'},{transform:'none'},{transform:'translateY(-.8%)'},{transform:'none'}],{duration:620,delay:i*90}));
const vongNo=(e,m)=>{const [x,y]=tam(e),n=document.createElement('div');n.className='vongno';n.style.cssText=`left:${x}px;top:${y}px;--m:${m}`;$('.dau').append(n);chayA(n,[{transform:'scale(.1)',opacity:1},{transform:'scale(1)',opacity:.9,offset:.6},{transform:'scale(1.25)',opacity:0}],440).then(()=>n.remove())};
const TR={ // sự kiện trong trận xổng: không có ảnh chụp trạng thái, sân tự giữ số
 async nhip(e){await thuVe();fightBeat=e.n;callFight(e.n>1?'Hai đội tiếp tục ra đòn':'Hai đội bắt đầu tấn công','beat');await ms(e.n===1?280:360)},
 async danh(e){const x=SAN[e.u],y=SAN[e.den];if(!x||!y)return;await thuVe();if(!x.e.isConnected||!y.e.isConnected)return;
  const [a,b,rx]=tam(x.e),[c,d,ry]=tam(y.e),X=c-a,Y=d-b,L=Math.max(1,Math.hypot(X,Y)),xa=x.vai==='xa',pounce=x.vai==='vo',swarm=x.vai==='lu';
  const frac=Math.max(.35,Math.min(.91,1-(rx.width+ry.width)*.18/L)),DX=X*frac,DY=Y*frac,sg=X>=0?1:-1;
  if(e.theo){callFight('HỖ TRỢ! '+tenX(x)+' đánh theo','support');nhan(x,'ĐÁNH THEO!');const u=fightUlt&&SAN[fightUlt];if(u&&u.b===x.b&&u!==x)beamFight(u.e,x.e,'#d1ef8d','support');await ms(210)}
  else callFight(tenX(x)+(xa?' ngắm bắn ':' lao vào ')+tenX(y),'hit');
  x.e.style.zIndex=99;x.e.classList.add('fightActor');y.e.classList.add('fightTarget');
  AM.giong(x.id,'danh',lech(a));if(x.id[0]==='*')AM.keu('gam',{v:.48,toc:1.1});
  const wind=`translate(${-X*.075}px,${-Y*.075+5}px) scale(1.10,.91)`;
  await chayA(x.e,[{transform:'none'},{transform:wind}],{duration:xa?240:230,easing:'ease-out',fill:'forwards'});
  if(xa){
   AM.keu('vut',{lech:lech(a)});const m=document.createElement('div');m.className='dan fightProjectile';m.style.background=MA[x.he];$('.dau').append(m);
   beamFight(x.e,y.e,MA[x.he],'shot');
   chayA(x.e,[{transform:wind},{transform:'scale(.93,1.12)',offset:.4},{transform:'none'}],280);
   await chayA(m,[{transform:`translate(${a}px,${b}px) rotate(${Math.atan2(Y,X)}rad) scaleX(.6)`},{transform:`translate(${c}px,${d}px) rotate(${Math.atan2(Y,X)}rad) scaleX(1.4)`}],{duration:260,easing:'cubic-bezier(.3,.05,.75,.95)'});m.remove();x.e.getAnimations().forEach(z=>z.cancel());x.e.classList.remove('fightActor');x.e.style.zIndex=x.e.dataset.z;
  }else{
   if(x.id[0]==='*'&&FORM[x.id.slice(1)])$('.q',x.e).src=U('nguoi/'+FORM[x.id.slice(1)]+'-attack45.webp');
   AM.keu('vut',{lech:lech(a)});const arc=pounce?Math.min(35,L*.18):swarm?12:6;
   await chayA(x.e,[{transform:wind},{transform:`translate(${DX*.38}px,${DY*.38-arc}px) rotate(${sg*5}deg) scale(.95,1.08)`,offset:.46},{transform:`translate(${DX}px,${DY}px) rotate(${sg*2}deg) scale(1.13,.92)`}],{duration:pounce?340:swarm?260:320,easing:'cubic-bezier(.22,.7,.35,1)',fill:'forwards'});
   x.ve={dx:DX,dy:DY,rot:sg*2}; 
  }
  // Holding the contact briefly makes the incoming real impact or block legible.
  await ms(100)
 },
 async trung(e){const y=SAN[e.u];if(!y)return;const x=SAN[e.tu];const [c,d]=tam(y.e);y.ben-=e.n;capNhat(y);so(y.e,'-'+e.n);
  const cause={khac:'KHẮC HỆ',dap:'VỠ BĂNG',no:'NỔ',gai:'PHẢN ĐÒN',tc:'TUYỆT CHIÊU',xuat:'DUY RA TAY',theo:'ĐÁNH THEO'}[e.ly];
  if(cause)nhan(y,cause);
  callFight((x?tenX(x):cause||'Đòn đánh')+' → '+tenX(y)+'  −'+e.n+' máu',e.ly==='theo'?'support':'hit');
  AM.keu(e.n>=5?'nang':'trung',{v:.6,lech:lech(c)});no(c,d,Math.min(26,8+e.n*2),['#ff5a38','#ffd27a','#f3e6c4'],Math.min(11,5+e.n*.5));rung(3+Math.min(6,e.n));if(e.n>=5)hoReo();
  scoreFight();await giat(y.e,e.n>=5?2:1.5);await ms(e.n>=5?160:90);await thuVe();y.e.classList.remove('fightTarget')
 },
 async do(e){const y=SAN[e.u];if(!y)return;const [x,z]=tam(y.e);callFight(tenX(y)+' CHẶN ĐÒN!','shield');so(y.e,'CHẶN!','b');AM.keu('giap',{v:.65});y.kho--;capNhat(y);vongNo(y.e,'#a8d9ff');no(x,z,12,['#bfe7ff','#f0eac9'],6);await chayA(y.e,[{transform:'none'},{transform:'scale(1.09,.94)',filter:'brightness(1.4)'},{transform:'none'}],310);await ms(130);await thuVe();y.e.classList.remove('fightTarget')},
 async va(e){const y=SAN[e.den],x=SAN[e.u];if(!y)return;await thuVe();callFight(x&&x!==y?tenX(x)+' HỒI MÁU cho '+tenX(y):tenX(y)+' HỒI MÁU','support');
  if(x&&x!==y){const [a,b]=tam(x.e),[c,d]=tam(y.e);beamFight(x.e,y.e,'#b6e67b','support');x.e.style.zIndex=100;await chayA(x.e,[{transform:'none'},{transform:`translate(${(c-a)*.22}px,${(d-b)*.22-9}px) scale(1.12)`,offset:.55},{transform:'none'}],430);x.e.style.zIndex=x.e.dataset.z}else await ms(180);
  y.ben+=e.n;capNhat(y);so(y.e,'+'+e.n+' máu','x');AM.keu('hoi',{v:.48});vongNo(y.e,'#c6ee8b');scoreFight();await chayA(y.e,[{filter:'none'},{filter:'brightness(1.35) drop-shadow(0 0 8px #b6e67b)',offset:.4},{filter:'none'}],420)
 },
 async lon(e){const y=SAN[e.u];if(!y)return;y.suc+=e.a;y.ben+=e.c;y.max+=e.c;capNhat(y);so(y.e,`+${e.a}${e.c?'/+'+e.c:' Sức'}`,'x');AM.keu('dien',{v:.5});chayA(y.e,[{transform:'none'},{transform:'scale(1.16)',filter:'brightness(1.5)'},{transform:'none'}],240);await ms(170)},
 async rung(e){const y=SAN[e.u];if(!y)return;so(y.e,'Lạnh','b');AM.keu('bang',{v:.6});y.e.classList.add('lanh');await ms(140)},
 async lo(e){const y=SAN[e.u];if(!y)return;nhan(y,e.ly==='lạnh'?'Còn cóng':'Mới sinh');chayA(y.e,[{translate:'0'},{translate:'-4px'},{translate:'4px'},{translate:'0'}],220);await ms(260);y.e.classList.remove('lanh')},
 async no(e){const x=SAN[e.u],p=x?tam(x.e):fightFallen.get(e.u);if(p){const [a,b]=p;callFight('DỊ THỂ PHÁT NỔ!','hit');no(a,b,24,['#ff8a2c','#ffd27a','#c2331a'],10);AM.keu('nang',{v:.55});rung(6)}await ms(260)},
 async nuot(e){const x=SAN[e.u],y=SAN[e.den];if(!x||!y)return;nhan(x,'Nuốt!');AM.giong(x.id,'danh');const [a,b]=tam(x.e),[c,d]=tam(y.e);chayA(x.e,[{transform:'none'},{transform:`translate(${(c-a)*.5}px,${(d-b)*.5}px) scale(1.2)`,offset:.5},{transform:'none'}],520);await chayA(y.e,[{},{transform:`translate(${(a-c)*.5}px,${(b-d)*.5}px) scale(.1) rotate(50deg)`,opacity:0}],{duration:280,fill:'forwards'});AM.keu('dat')},
 async chet(e){const x=SAN[e.u];if(!x)return;await thuVe();fightFallen.set(e.u,tam(x.e));callFight(tenX(x)+' GỤC NGÃ!','hit');if(!e.nuot){const [a,b]=tam(x.e);AM.giong(x.id,'chet',lech(a));AM.keu('vo',{lech:lech(a)});no(a,b,16,[MA[x.he],'#2a1a16','#f0e2c2'],7);await chayA(x.e,[{},{transform:'scale(1.06)',filter:'brightness(2.2)',offset:.25},{transform:'scale(.7) translateY(24%)',opacity:0,filter:'brightness(0)'}],{duration:460,fill:'forwards'})}x.e.remove();delete SAN[e.u];scoreFight();await ms(90)},
 async sinh(e){const x={u:e.u,b:e.b,o:e.o,id:e.id,suc:2,ben:2,max:2,vai:'lu',he:THE[e.id].he,bac:0,con:1,kho:0,no:0};SAN[e.u]=x;themCon(x);AM.keu('dich',{v:.6});await chayA(x.e,[{transform:'scale(.1)',filter:'brightness(3)'},{transform:'scale(1.15)'},{transform:'none'}],240)}
};
async function thuVe(){const jobs=[];
 if(NV){const v=NV;NV=null;if(v.f?.isConnected){v.f.getAnimations().forEach(z=>z.cancel());jobs.push(chayA(v.f,[{transform:`translate(${v.X*.76}px,${v.Y*.76}px)`},{transform:`translate(${v.X*.3}px,${v.Y*.3-22}px)`,offset:.55},{transform:'none'}],{duration:380,easing:'ease-in-out'}).then(()=>{if(!v.f.isConnected)return;v.f.style.zIndex=v.f.classList.contains('nth1')?20:KC.n?50:55;if(v.im)v.im.src=U(v.cu)}))}}
 for(const u in SAN||{}){const x=SAN[u];if(!x.ve)continue;const v=x.ve,DX=Array.isArray(v)?v[0]*.7:v.dx,DY=Array.isArray(v)?v[1]*.7:v.dy;const rot=v.rot||0;x.ve=null;if(!x.e.isConnected)continue;x.e.getAnimations().forEach(z=>z.cancel());
  jobs.push(chayA(x.e,[{transform:`translate(${DX}px,${DY}px) rotate(${rot}deg) scale(1.13,.92)`},{transform:`translate(${DX*.37}px,${DY*.37-12}px) scale(.95,1.07)`,offset:.55},{transform:'scale(1.04,.96)',offset:.86},{transform:'none'}],{duration:340,easing:'cubic-bezier(.25,.68,.34,1)'}).then(()=>{if(!x.e.isConnected)return;x.e.style.zIndex=x.e.dataset.z;x.e.classList.remove('fightActor');if(x.id[0]==='*')$('.q',x.e).src=U(hinhCon(x.id))}))}
 if(jobs.length)await Promise.all(jobs)
}
Object.assign(TR,{
 async nokhi(e){const x=SAN[e.u];if(!x)return;x.no=e.no;capNhat(x);if(e.no>=LUAT.no)chayA($('.nos',x.e),[{scale:1},{scale:1.9},{scale:1}],240)},
 async khien(e){const x=SAN[e.u];if(!x)return;x.kho++;capNhat(x);so(x.e,'KHIÊN','b');vongNo(x.e,'#aed9f5');callFight(tenX(x)+' ĐƯỢC CHE CHẮN','shield');AM.keu('giap',{v:.5});await ms(240)},
 async tc(e){const x=SAN[e.u],y=SAN[e.den];if(!x)return;await thuVe();fightUlt=e.u;callFight('TUYỆT CHIÊU! '+tenX(x),'special');x.no=0;x.dung=1;capNhat(x);const c=TUYET[x.vai],m=MA[x.he];AM.giong(x.id,'danh',0);AM.keu('hoi1',{v:.5});await catCanh(hinhCon(x.id),c[0],x.he,x.b);await ms(100);const [a,b]=tam(x.e);
  if(x.vai==='vo'&&y){const [p,q]=tam(y.e),X=p-a,Y=q-b;x.e.style.zIndex=120;zoom(y.e);AM.keu('vut');await chayA(x.e,[{transform:'none'},{transform:`translate(${-X*.14}px,${-Y*.14+10}px) scale(1.16,.84)`,offset:.55},{transform:`translate(${X*.45}px,${Y*.45-60}px) scale(.92,1.2) rotate(${X>0?14:-14}deg)`,offset:.82},{transform:`translate(${X*.8}px,${Y*.8}px) scale(1.25,.9)`}],{duration:430,fill:'forwards'});x.ve=[X*1.14,Y*1.14];AM.keu('nang');no(p,q,34,[m,'#ffd27a','#f3e6c4'],13);vongNo(y.e,m);rung(13);hoReo();await ms(80)}
  else if(x.vai==='xa'&&y){zoom(y.e,1.1);const D=Object.values(SAN).filter(z=>z.b!==x.b);await chayA(x.e,[{transform:'none'},{transform:'scale(1.14,.88)'}],220);AM.keu('nang');for(const z of [y,...D.filter(z=>z!==y)]){const [p,q]=tam(z.e),g=Math.atan2(q-b,p-a),l=Math.hypot(p-a,q-b),t=document.createElement('div');t.className='tiad'+(z===y?'':' nho_');t.style.cssText=`left:${a}px;top:${b}px;width:${l}px;rotate:${g}rad;--m:${m}`;$('.dau').append(t);chayA(t,[{transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.25},{transform:'scaleX(1) scaleY(.1)',opacity:0}],420).then(()=>t.remove());no(p,q,z===y?22:9,[m,'#f3e6c4'],9)}rung(10);await ms(130)}
  else if(x.vai==='lu'){zoom(x.e,1.08);await chayA(x.e,[{transform:'none'},{transform:'translateY(-60px) scale(.95,1.12)',offset:.6},{transform:'scale(1.3,.72)'}],340);AM.keu('nang');vongNo(x.e,m);rung(12);hoReo();no(a,b,34,[m,'#ffd27a','#2a1a16'],13);chayA(x.e,[{transform:'scale(1.3,.72)'},{transform:'none'}],200);await ms(150)}
  else{const z=y||x;vongNo(z.e,m);AM.keu(x.vai==='chan'?'nang':'hoi');chayA(x.e,[{transform:'none'},{transform:'scale(1.2)',filter:'brightness(1.5)'},{transform:'none'}],320);const [px,py]=tam(z.e);no(px,py,18,[m,'#f3e6c4'],7);await ms(220)}},
 async xuat(e){const f=$('.nth'+e.b),y=SAN[e.den],B=S.ben[e.b],n=NGUOI[B.nguoi],hi=nguoiHinh(B,e.b);if(!f||!y)return;await thuVe();callFight(n.ten+' RA TAY!','special');AM.keu('hoi1',{v:.5});if(hi)await catCanh(hi,n.xuat.ten,n.he,e.b);else await bien(n.xuat.ten,'',n.he,480);
  const [a,b]=tam(f),[c,d]=tam(y.e),X=c-a,Y=d-b,im=$('img',f),du=im&&n.he==='mau'&&!(e.b&&banNay().mat);f.style.zIndex=130;AM.keu(du?'gam':'vut',{v:.7,toc:1.2});zoom(y.e,1.1);
  await chayA(f,[{transform:'none'},{transform:`translate(${X*.3}px,${Y*.3-50}px) rotate(${X>0?8:-8}deg)`,offset:.45},{transform:`translate(${X*.76}px,${Y*.76}px)`}],{duration:380,easing:'ease-in',fill:'forwards'});if(du)im.src=U('nguoi/'+(B.hoa?FORM[B.dang]:'quai')+'-attack45.webp');NV={f,X,Y,im:du&&im,cu:hi};
  if(n.he==='anh'){AM.keu('dien');no(c,d,16,['#fff8d8',MA.anh],8)}else{AM.keu('nang');no(c,d,26,[MA[n.he],'#ffd27a','#f3e6c4'],11);vongNo(y.e,MA[n.he]);rung(9)}await ms(120)}
});
const TRUOC={
 async choi(e){const t=THE[e.id];if(e.b===1)await gio(t.loai==='bay'?null:e.id,t.loai==='bay'?'Úp một Bảo hộ':'',t.loai==='bay'?420:t.loai==='di'?480:980);else if(t.loai!=='di'){AM.keu('giay');if(t.loai!=='bay')await gio(e.id,'',300)}},
 async sap(e){AM.keu('bay');rung(6);await gio(e.id,e.b?'Dính Bảo hộ!':'Bảo hộ chặn được!',980)},
 async go(e){AM.keu('vo',{v:.5});await gio(e.id,'Bảo hộ bị gỡ',620)},
 async chieu(e){AM.keu('dien');await bien(NGUOI[S.ben[e.b].nguoi].chieu.ten,'',NGUOI[S.ben[e.b].nguoi].he,e.b?560:260)},
 async hoa(e){const d=DANG[e.dang],f=FORM[e.dang]&&!(e.b===1&&banNay().mat),kh=e.b===1&&banNay().mat,n=document.createElement('div'),A=f?`nguoi/${FORM[e.dang]}-idle.webp`:kh?`nguoi/${kh}.webp`:'khung/lung-mat.webp',B=f?`nguoi/${FORM[e.dang]}-attack45.webp`:A;n.className='hoaq';n.innerHTML=`<div class="r"></div>${IM(A)}${IM(B)}<b>${d.ten}</b>`;$('.dau').append(n);const [r,a,b,t]=n.children;b.style.opacity=t.style.opacity=0;
  AM.keu('hoi1',{v:.6});chayA(r,[{transform:'scaleX(0)'},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.9,.2,1)'});a.style.transform=b.style.transform='translateX(-50%)';await chayA(a,[{transform:'translate(-50%,12%) scale(.9)',filter:'brightness(0)'},{transform:'translate(-50%,4%) scale(.94)',filter:'brightness(0)',offset:.5},{transform:'translate(-50%,6%) scale(1.03,.9)',filter:'brightness(0) drop-shadow(0 0 14px #b9f53a)'}],480);
  a.style.opacity=0;b.style.opacity=t.style.opacity=1;AM.keu('gam',{v:.95,toc:e.dang==='qua-tai'?.82:1});rung(11);no(innerWidth/2,innerHeight*.5,30,['#e2452b','#c9ff57','#f0e2c2'],11);chayA(b,[{transform:'translate(-50%,0) scale(1.24)',filter:'brightness(2)'},{transform:'translate(-50%,0)'}],{duration:210,easing:'ease-out'});chayA(t,[{transform:'translateX(60px) scale(1.5)',opacity:0},{transform:'none',opacity:1}],190);await ms(1050);await chayA(n,[{opacity:1},{opacity:0}],180);n.remove()},
 async vong(e){giuDich=null;giu=[];SAN=null;closeFight();nhanh=PREP_SPEED;$('.san')?.remove();$('.dau').classList.remove('xong');AM.nhac(banNay().nhac+'-alt');await bien('Vòng '+e.n,`${LUAT.dich[e.n-1]} năng lượng mới`,'anh',760)},
 async buoc(){AM.keu('dien');await bien('DÙNG THẺ','Giúp quái bạn hoặc phá quái địch','sat',620)},
 async khoa(e){giuDich=e.giu[1];giu=e.giu[0];if(e.giu.flat().length)AM.keu('bay')},
 async xong(e){const D=$('.dau');nhanh=TOC;AM.nhac(banNay().nhac+'-hook');await bien('Ra đời','','mau',520);moSan_();AM.keu('mobe');rung(7);const L=e.san;D.classList.add('xong');const steps=$$('.buoc i');steps.forEach((v,i)=>v.classList.toggle('d',i===2));
  // nắp bật, hơi phụt, con bước ra; bình rỗng chìm xuống sàn
  for(const x of L){SAN[x.u]={...x};const y=SAN[x.u],c=themCon(y),o=x.o<3?oDich(x):$('.nth'+x.b),[a,b,r]=tam(o),[p,q]=tam(c),X=a-p,Y=b-q;if(x.o<3){o.classList.add('trong');no(a,r.y+10,12,['#e9fff0','#cfe8dc',MA[S.ben[x.b].he]],7)}
   const buoc=(t,h,s='')=>({transform:`translate(${X*(1-t)}px,${Y*(1-t)-h}px) ${s}`});chayA(c,[{...buoc(0,0,'scale(.7)'),opacity:.1},{...buoc(.08,46,'scale(.86,1.1)'),opacity:1,offset:.2},{...buoc(.35,0,'scale(1.08,.88)'),offset:.42},{...buoc(.62,20,'scale(.97,1.05)'),offset:.6},{...buoc(.84,0,'scale(1.05,.93)'),offset:.8},{...buoc(.95,9),offset:.9},{transform:'none'}],{duration:900,easing:'linear'}).then(()=>{if(SAN)AM.giong(x.id,'ra',lech(p))})}
  await ms(1020);fightNote='Ai còn nhiều máu quái hơn sẽ thắng vòng';scoreFight(true);
  const bi=L.filter(x=>x.bac===2);for(const x of bi)nhan(SAN[x.u],'Biến dị!');if(bi.length)await ms(360);
  const links=new Set();for(const q of L){const x=SAN[q.u];for(const reason of q.ly||[]){const u=Number(reason.split(':').pop()),y=SAN[u],k=[q.u,u].sort().join(':');if(!x||!y||links.has(k))continue;links.add(k);beamFight(y.e,x.e,x.he===y.he?'#d3ec8e':'#ffd59d','support')}}
  if(links.size){callFight('QUÁI CẠNH NHAU HỖ TRỢ!','support');await ms(520)}},
 async chon(e){await thuVe();callFight(e.b===0?'Chọn chiêu của bạn':'Địch đang chọn chiêu','beat');await ms(150)},
 async ketvong(e){await thuVe();await ms(420);const w=e.thang;AM.keu(w===0?'thang':'thua',{v:.55});ban=true;if(nhanh<TOC)nhanh=TOC;
  const cu=luot_,h=hop(`<header class="receiptHead1462" data-result="${w===0?'win':w===1?'loss':'draw'}"><small>BIÊN BẢN · VÒNG ${S.vong}/${LUAT.vong}</small><h3>${w===0?'Bạn thắng vòng':w===1?'Bạn thua vòng':'Vòng hòa'}</h3></header><div class="receiptScore1462"><div><small>Máu quái bạn</small><b>${fightHp()[0]}</b></div><i>:</i><div><small>Máu quái địch</small><b>${fightHp()[1]}</b></div></div><p>${w==null?'Mỗi bên mất 1 máu bể.':`Đội thắng còn ${e.con[w]} quái. ${w===0?'Địch':'Bạn'} mất <b>${e.n}</b> máu bể.`}</p><ul class="visao">${e.ly.slice(0,2).map(l=>`<li class="${l.b===0?'ta':'dc'}"><small>${l.b===0?'Bể mình':'Bể địch'}</small>${plain(l.chu)}</li>`).join('')}</ul>${e.ly.length>2?`<details class="lyUX"><summary>Xem thêm vì sao</summary><ul class="visao">${e.ly.slice(2).map(l=>`<li class="${l.b===0?'ta':'dc'}">${plain(l.chu)}</li>`).join('')}</ul></details>`:''}<button class="nut chinh" id="vongtiep" style="width:100%">Tiếp</button>`);
  await new Promise(r=>{const x=()=>{h.remove();r()};$('#vongtiep',h).onclick=x;h.addEventListener('click',v=>{if(v.target===h)v.stopImmediatePropagation()},true)});if(cu!==luot_)return;SAN=null;$('.san')?.remove();closeFight();$('.dau').classList.remove('xong')}
};
const SAU={
 async uom(e){const o=oDich(e.d),v=$('.v',o);if(!v)return;AM.keu('nap');rung(2);const [x,,r]=tam(o);no(x,r.bottom-8,9,['#c9d6cc','#7a6a58'],5);chayA(v,[{opacity:0},{opacity:0}],330);await chayA($('.binh',o),[{transform:'translateY(88%)',clipPath:'inset(-20% -20% 88% -20%)'},{transform:'translateY(-5%)',clipPath:'inset(-20% -20% -5% -20%)',offset:.82},{transform:'none',clipPath:'inset(-20%)'}],{duration:340,easing:'cubic-bezier(.2,.8,.3,1)'});await troi(v,e.id,e.d.b?'dich':Do.phep)},
 async rut(e){if(e.b===0)AM.keu('cam',{v:.45});await ms(e.b?50:120)},
 async nuoi(e){const o=oDich(e.d);AM.keu('dich');so(o,'+1 điểm nuôi','x');chayA($('.v',o),[{transform:'none'},{transform:'scale(1.14,.9)'},{transform:'scale(.95,1.1)'},{transform:'none'}],360);await ms(320)},
 async chin(e){const o=oDich(e.d);if(e.tu){chayA($('.pips',o),[{scale:1},{scale:1.5},{scale:1}],240);AM.keu('dien',{v:.3});await ms(90);return}so(o,(e.n>0?'+':'')+e.n+' điểm nuôi',e.n>0?'x':'b');AM.keu(e.n>0?'dich':'bang',{v:.5});giat($('.v',o),e.n>0?1.5:.6);await ms(260)},
 async dich(e){AM.keu('mobe',{v:.5});for(let i=0;i<3;i++)chayA($('.dichl',oDich({b:e.b,o:i})),[{height:'8%'},{}],420);so(oDich({b:e.b,o:1}),'Dịch '+HE[e.he].ten,'x');await ms(430)},
 async tang(e){const o=oDich(e.d),t=[e.a&&(e.a>0?'+':'')+e.a+' Công',e.c&&(e.c>0?'+':'')+e.c+' Máu'].filter(Boolean).join(' ');so(o,t,e.a+e.c>0?'x':'');AM.keu(e.a+e.c>0?'dien':'vo',{v:.5});giat($('.v',o),1.5);await ms(240)},
 async lanh(e){const o=oDich(e.d),[x,y]=tam(o);so(o,'Lạnh','b');AM.keu('bang',{lech:lech(x)});no(x,y,9,['#dff5ff','#7cc8ea'],4);chayA($('.bg',o),[{clipPath:'inset(100% 0 0 0)',transform:'scale(1.15)'},{clipPath:'inset(0)',transform:'none'}],{duration:240,easing:'cubic-bezier(.1,.9,.3,1)'});await ms(270)},
 async chan(e){so(oDich(e.d),'Được che','b');AM.keu('giap');await ms(260)},async che(e){so(oDich(e.d),'Che','b');AM.keu('giap',{v:.5});await ms(200)},
 async dao(e){const a=oDich({b:e.b,o:e.o}),b=oDich({b:e.b,o:e.j}),d=tam(b)[0]-tam(a)[0];AM.keu('vut');for(const [x,k] of [[a,d],[b,-d]])chayA($('.v',x),[{transform:`translateX(${k}px)`},{transform:`translateX(${k/2}px) translateY(-24px)`},{transform:'none'}],380);await ms(380)},
 async bao(e){AM.keu('nap');chayA($('.b'+e.b+' .baoup'),[{scale:1.8,opacity:0},{scale:1,opacity:1}],240);await ms(200)},async hien(){AM.keu('hoi1',{v:.6});await ms(420)},async vao(){await ms(80)},
 async mat(e){const m=matE(e.b);so(m,'-'+e.n);AM.keu(e.n>2?'nang':'trung',{v:.6,toc:.85});giat(m);if(!e.b)rung(5);await ms(330)},
 async thoi(e){if(e.b&&S.xong==null){AM.keu('can',{v:.4})}},
 async luot(e){if(e.b!==0)return;await ms(60)}
};
async function chay(es){const cu=luot_;for(const e of es){if(cu!==luot_)return;if(TR[e.k]&&SAN){await TR[e.k](e);if(cu!==luot_)return;scoreFight();S=e.s||S;continue}if(TRUOC[e.k])await TRUOC[e.k](e);if(cu!==luot_)return;S=e.s||S;ban=true;ve();if(SAU[e.k])await SAU[e.k](e)}if(cu===luot_&&SAN)await thuVe()}
// Result ceremony: actual match metadata, original in-game models and arena.
// Reward bookkeeping and native callbacks are unchanged. No invented victory assets.
const rewardIcon1463={
 xu:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 31v6c0 4 9 7 19 7s19-3 19-7v-6" fill="#7d532b" stroke="#221c15" stroke-width="2"/><ellipse cx="24" cy="31" rx="19" ry="7" fill="#b38b4e" stroke="#241c13" stroke-width="2"/><path d="M7 22v7c0 4 7 6 17 6s17-2 17-6v-7" fill="#8c6234" stroke="#241c13" stroke-width="2"/><ellipse cx="24" cy="21" rx="17" ry="8" fill="#d1ab66" stroke="#2d2519" stroke-width="2"/><ellipse cx="24" cy="21" rx="12" ry="5.5" fill="#a77e45" stroke="#f1cf87" stroke-width="1.4"/><path d="M19 18l10 5m-10 0 10-5M10 28l1 4m7-1v5m11-5v5m8-8v4" stroke="#4f3722" stroke-width="1.4" fill="none"/></svg>',
 giay:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 12l27-6 7 30-27 6z" fill="#a98f62" stroke="#29251c" stroke-width="2"/><path d="M10 6l29 6-5 30-29-6z" fill="#e0c99a" stroke="#30271c" stroke-width="2"/><path d="M14 11l19 4-3 17-20-4z" fill="#34443b" stroke="#6e593c"/><path d="M13 25l7-6 5 4 3-5 3 9z" fill="#7e977c"/><path d="M9 34l20 4" stroke="#795e3c" stroke-width="1.5"/></svg>',
 hoa:'<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 6h14v13l9 16q2 7-7 8H15q-8 0-6-8l8-16z" fill="#354e3b" stroke="#201d14" stroke-width="2.4"/><path d="M14 28q10-4 20 0l5 10q0 4-7 4H15q-5 0-4-4z" fill="#7f9b60" stroke="#34472e"/><path d="M15 7h18v5H15z" fill="#9e7442" stroke="#2b2419" stroke-width="1.7"/><path d="M19 14v8l-4 10" stroke="#d0d8ae" stroke-width="1.8" fill="none"/><circle cx="22" cy="32" r="2" fill="#d4df9b"/><circle cx="29" cy="36" r="1.4" fill="#c0d583"/><path d="M12 38q9 4 23 1" stroke="#d0b87a" stroke-width="1.2" fill="none"/></svg>'
};
const resultRoundCopy1463=v=>plain(v).replace(/Bên thua thả ít hơn:/gi,'Bên thua có ít dị thể hơn:').replace(/(\d+) con chọi (\d+)/g,'$1 so với $2');
// Original incubator glass, lid and base are reused as real pressure gauges.
// Actual health fraction is display-only; never writes a new game value.
function resultPressure1464(B,side,name){
 const n=Math.max(0,Math.min(LUAT.on,B.on)),fill=Math.round(n/LUAT.on*100),h=side==='yours'?'your':'foe';
 return `<div class="resultPressure1464 ${h}" aria-label="${cardEsc444(name)} · ${n}/${LUAT.on} máu bể"><div class="pressureBody1464"><div class="pressureGlass1464" aria-hidden="true">${IM('khung/be-day.webp','pressureBase1464')}<div class="pressureLiquid1464" style="--fill1464:${fill}%"></div>${IM('khung/be-kinh.webp','pressureShell1464')}${IM('khung/be-nap.webp','pressureLid1464')}<i class="pressureTicks1464"></i></div><div class="pressureRead1464"><small title="${cardEsc444(name)}">${cardEsc444(name.replace(/^Khách Bản Số /i,'Khách số '))}</small><b>${n}<sup>/${LUAT.on}</sup></b></div></div></div>`
}
function resultHero1463(S,b){
 const w=S.xong,win=w===0,draw=w==='hoa',state=win?'win':draw?'draw':'loss',a=S.ben[0],d=S.ben[1],model0=nguoiHinh(a,0)||'../choi/v10-private/team15/'+a.nguoi+'.png',model1=nguoiHinh(d,1)||'../choi/v10-private/team15/'+d.nguoi+'.png';
 return `<section class="resultHero1463" data-result="${state}" aria-label="Kết quả ${win?'thắng':draw?'hòa':'thua'}">
  <div class="resultScene1463" aria-hidden="true" style="background-image:${nenCua(b,'ngang',Do)}"></div>
  <div class="resultVignette1463" aria-hidden="true"></div>
  <header class="resultMast1463"><small>TIÊU BẢN CHIẾN · ${cardEsc444(b.ten)}</small><h3>${win?'THẮNG TRẬN':draw?'HÒA TRẬN':'THUA TRẬN'}</h3><span>${(S.lich||[]).length?((S.lich||[]).filter(l=>l.thang===0).length)+'/'+S.lich.length+' VÒNG THẮNG':''}</span></header>
  <div class="resultContest1463">
   <div class="resultFighter1463 yours ${win?'favoured':draw?'':'dimmed'}">${IM('khung/a-o.webp','resultPedestal1463')}${IM(model0,'resultModel1463')}<span class="resultFighterLabel1463">BẠN</span></div>
   <div class="resultFighter1463 foe ${!win&&!draw?'favoured':draw?'':'dimmed'}">${IM('khung/a-o.webp','resultPedestal1463')}${IM(model1,'resultModel1463')}<span class="resultFighterLabel1463">ĐỊCH</span></div>
  </div>
  <div class="resultDuel1463 biochemicalDuel1464">${resultPressure1464(a,'yours',NGUOI[a.nguoi].ten)}<div class="resultMedal1463"><div class="resultMedalArt1464">${IM('khung/ben.webp')}<span>MÁU BỂ</span></div></div>${resultPressure1464(d,'foe',b.doi)}</div>
 </section>`
}
function resultRounds1463(S){
 const rounds=S.lich||[];if(!rounds.length)return '';
 return `<section class="resultRoundrail1463" aria-label="Kết quả từng vòng"><div class="resultRailTitle1463"><span>DIỄN BIẾN</span><small>${rounds.length}/${LUAT.vong} VÒNG</small></div><div class="resultRounds1463">${rounds.map(l=>`<div data-result="${l.thang===0?'win':l.thang===1?'loss':'draw'}"><small>VÒNG ${l.vong}</small><b>${l.thang===0?'THẮNG':l.thang===1?'THUA':'HÒA'}</b></div>`).join('')}</div><details class="resultExplain1463"><summary>Xem diễn biến từng vòng</summary><ul>${rounds.map(l=>`<li><b>Vòng ${l.vong}</b><span>${cardEsc444(resultRoundCopy1463(l.ly[0]?.chu||''))}</span></li>`).join('')}</ul></details></section>`
}
function resultRewards1463(r){
 const tieu=Object.keys(r.tieu||{});
 return `<section class="resultLoot1463"><div class="resultRailTitle1463"><span>CHIẾN LỢI PHẨM</span><small>ĐÃ NHẬN</small></div><div class="resultResources1463">${[['xu','Tiền',money(r.xu)],['giay','Giấy ảnh',r.giay],['hoa','Hóa chất',r.hoa]].map(([k,t,n])=>`<div class="resultReward1463">${k==='hoa'?'<div class="lootFlask1464" aria-hidden="true">'+IM('khung/be-day.webp','lfBase')+'<i></i>'+IM('khung/be-kinh.webp','lfGlass')+IM('khung/be-nap.webp','lfLid')+'</div>':rewardIcon1463[k]}<div><b>+${n}</b><small>${t}</small></div></div>`).join('')}</div>${tieu.length?`<div class="resultSpecimens1463">${tieu.map(k=>`<div class="resultSpecimen1463">${IM('tranh/'+k+'.webp')}<div><small>TIÊU BẢN NHẬN ĐƯỢC</small><b>${cardEsc444(THE[k].ten)}</b></div><strong>+${r.tieu[k]}</strong></div>`).join('')}</div>`:''}</section>`
}
function ketThuc(){if(tr.hoc!=null)return xongHoc();const thang=S.xong===0,b=banNay();let q='';
 if(!tr.tra){const r=kho.ketQua(tr.ma,tr.ban,S.xong,tr.la||[]);if(r.ok){tr.tra=true;
  if(thang)q=resultRewards1463(r);
 }else q='<p class="loi">Chưa lưu kết quả. Bấm Lưu lại trước khi rời.</p>';luuTran()}
 AM.keu(thang?'thang':'thua');AM.nhac('xac-intro');const h=hop(`<div class="resultLayout1463">${resultHero1463(S,b)}<div class="resultBook1463">${resultRounds1463(S)}${q}</div></div><footer class="resultActions1463"><button class="nut" id="ve">Về sảnh</button><button class="nut chinh" id="lai">${tr.tra?'Chơi lại':'Lưu lại'}</button></footer>`);
 h.classList.add('resultHall1463');h.setAttribute('aria-label','Kết quả trận đấu');
 h.addEventListener('click',e=>{if(e.target===h)e.stopImmediatePropagation()},true);$('#ve',h).onclick=()=>{luot_++;S=null;trangChu()};$('#lai',h).onclick=()=>{if(!tr.tra){h.remove();ketThuc();return}vaoTran(tr.ban)}}

// ── Nhập liệu trong trận: chạm, kéo thả, bàn phím dùng chung một đường
function toiCon(u){if(ban||S.den!==0||!SAN?.[u])return;xem=null;const a=ung().find(a=>a.den===u);if(a)return lamDi(a);const x=SAN[u];AM.keu('tha');if(H.some(a=>a.k==='tc'&&a.u===u)&&!(chon?.k==='tc'&&chon.u===u))chon={k:'tc',u};else{chon=null;xem=x.id[0]==='*'?`${tenX(x)} đang tự đánh: ${x.suc} Sức, ${x.ben} Bền.`:x.id}ve()}
function toi(cho){if(!S||S.den!==0||ban||SAN||S.xong!=null)return;xem=null;const [k,x,y]=cho.split(':');
 if(k==='tay'){const u=+x;AM.keu('cam');chon=chon?.k==='the'&&chon.u===u?null:{k:'the',u};return ve()}
 const b=+x,o=+y,U_=ung();if(chon&&chon.k!=='ong'){const a=U_.find(a=>a.k==='u'?b===0&&a.o===o:a.dich&&a.dich.b===b&&a.dich.o===o);if(a)return lamDi(a)}
 const u=S.ben[b].o[o],c=chon;chon=null;if(u&&b===0&&!(c?.k==='ong'&&c.o===o)){AM.keu('tha');chon={k:'ong',o}}else if(u&&b===1&&!c)xem={id:u.id,u:u.u,k:T.duKien(S,1,o)};ve()}
const dungNgay=()=>{const U_=ung();if(U_.length&&!U_[0].dich&&U_[0].den==null&&U_[0].k!=='u')lamDi(U_[0])};
let keo=null,giuL=0,daGiu=false,daKeo=false;const boKeo=()=>{const l=$('.la.keo');if(l){l.classList.remove('keo');l.style.removeProperty('--bx')}};
app.addEventListener('pointerdown',e=>{if(e.button)return;daGiu=false;const c=e.target.closest('[data-cho]'),la=e.target.closest('[data-id],[data-them],[data-bot]');clearTimeout(giuL);
 if(la||c?.dataset.u){const id=la?la.dataset.id||la.dataset.them||la.dataset.bot:S?.ben.flatMap(b=>b.o).find(u=>u&&u.u===+c.dataset.u)?.id;giuL=setTimeout(()=>{giuL=0;keo=null;daGiu=true;boKeo();if(id)xemThe(id)},480)}
 if(!$('.dau')||$('.hop'))return;if(!c||!c.dataset.cho.startsWith('tay'))return;keo={u:+c.dataset.cho.split(':')[1],x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,rx:0,ry:0,di:false}});
addEventListener('pointermove',e=>{if(!keo)return;if(!keo.di){if(Math.hypot(e.clientX-keo.x,e.clientY-keo.y)<11)return;clearTimeout(giuL);keo.di=true;if(ban||S.den!==0||S.xong!=null){keo=null;return}chon={k:'the',u:keo.u};xem=null;AM.keu('cam');ve();keo.la=$(`.la[data-id2="${keo.u}"]`);keo.la.classList.add('keo');$('.chu')?.remove()}
 const vx=e.clientX-keo.px,vy=e.clientY-keo.py;keo.px=e.clientX;keo.py=e.clientY;keo.ry+=(Math.max(-34,Math.min(34,vx*2.6))-keo.ry)*.35;keo.rx+=(Math.max(-30,Math.min(30,-vy*2.6))-keo.rx)*.35;keoVe()});
function keoVe(){const l=keo.la;l.style.setProperty('--bx',50-keo.ry*2+'%');l.style.transform=`perspective(620px) translate(${keo.px-innerWidth/2}px,${keo.py-innerHeight+l.offsetHeight*.5+(parseFloat(getComputedStyle(l.parentElement).bottom)||0)}px) rotateX(${keo.rx}deg) rotateY(${keo.ry}deg) scale(1.16)`}
setInterval(()=>{if(keo?.la){keo.rx*=.8;keo.ry*=.8;keoVe()}},24);
addEventListener('pointerup',e=>{clearTimeout(giuL);const k=keo;keo=null;boKeo();if(!k||!k.di)return;daKeo=true;setTimeout(()=>daKeo=false,60);
 const d=document.elementsFromPoint(e.clientX,e.clientY).map(z=>z.closest?.('[data-cho]')).find(z=>z&&!z.dataset.cho.startsWith('tay'))?.dataset.cho,U_=ung(),cao=e.clientY<innerHeight-KC.l*1.4-26;
 if(U_.length&&U_[0].k!=='u'&&!U_[0].dich&&cao)return dungNgay();if(d&&U_.length){const [,b,o]=d.split(':').map(Number),a=U_.find(a=>a.k==='u'?b===0&&a.o===o:a.dich&&a.dich.b===b&&a.dich.o===o);if(a)return lamDi(a)}
 if(!(cao&&!U_.length))chon=null;ve()});
addEventListener('pointercancel',()=>{clearTimeout(giuL);keo=null;boKeo();if(chon&&$('.dau')){chon=null;ve()}});
app.addEventListener('click',e=>{if(e.target.closest('[data-tbc-return]')){back();return}AM.mo();if(daGiu){daGiu=false;return}if(daKeo||e.target.closest('.hop'))return;const t=q=>e.target.closest(`[data-${q}]`),g=q=>t(q)?.dataset[q];
 if($('.dau')){if(t('guide')){
 if(ban||S?.den!==0||tr?.hoc==null||S.xong!=null)return;
 const z=buocHoc();if(!z)return;if(z.den()==='[data-nuoi]'){const a=ung().find(v=>v.k==='nuoi'&&v.o===1);if(a)lamDi(a);return}
 const target=$(z.den());if(target&&target!==t('guide')&&!target.disabled)target.click();return;
 }if(t('toc')){TOC=TOC===1?.55:1;nhanh=SAN?TOC:PREP_SPEED;t('toc').textContent=TOC===1?'×1':'×2';return}if(t('thoat')){const h=hop('<h3>Rời bàn?</h3><p>'+(tr.hoc!=null?'Trận tập mở lại lúc nào cũng được.':'Trận được giữ lại, vào chơi tiếp được.')+'</p><div class="doi"><button class="nut" data-dong>Ở lại</button><button class="nut chinh" id="roi">Rời bàn</button></div><button class="nut" id="loa2" style="width:100%;margin-top:8px">Âm thanh</button>');$('#roi',h).onclick=()=>{hocKe=null;luot_++;S=null;SAN=null;trangChu()};$('#loa2',h).onclick=()=>{h.remove();hopLoa()};return}
  const cn=t('con');if(cn)return toiCon(+cn.dataset.con);const mo=k=>{if(ban||S.den!==0)return;AM.keu('tha');chon=chon?.k===k?null:{k};xem=null;ve()};
  if(t('het')){if(!ban&&S.den===0&&S.xong==null)lamDi(SAN?{k:'danh'}:{k:'thoi',giu:[...giu]});return}if(t('dung'))return dungNgay();if(t('nuoi')){const a=ung()[0];if(a)lamDi(a);return}if(t('he')){lamDi({k:'dich',he:g('he')});return}
  if(t('giu')){const o=chon.o;AM.keu('nap');giu=giu.includes(o)?[]:[o];chon=null;return ve()}
  if(t('chieu'))return mo('chieu');if(t('van'))return mo('van');if(e.target.closest('.nth0')){if(SAN)return H.some(a=>a.k==='xuat')?mo('xuat'):undefined;if(S.ben[0].hoa){chon=null;xem=`Đã ${DANG[S.ben[0].dang].ten}. Lúc xổng, chạm vào để ra tay: ${NGUOI[S.ben[0].nguoi].xuat.chu}`;return ve()}return mo('hoa')}
  if(SAN){if(chon||xem){chon=null;xem=null;ve()}return}
  if(t('buoc')){chon=null;xem='Nuôi quái → dùng thẻ → vào trận.<br>Hết 3 vòng, ai còn nhiều máu bể hơn thắng.';return ve()}if(t('ly')){chon=null;xem=g('ly').split(',').map(k=>LY[k]).join(' ');return ve()}if(t('bao1')){chon=null;xem='Địch đang úp một Bảo hộ.<br>Lần phá kế tiếp của mình sẽ bị chặn.';return ve()}
  if(e.target.closest('.nth1')||e.target.closest('.b1')){chon=null;const K=S.ben[1],n=NGUOI[K.nguoi];xem=`${banNay().doi} dùng bộ ${BO[banNay().bo].ten}. ${n.moc} ${K.moc}/${n.can}${K.hoa?', đã biến hình':''}.`;return ve()}if(t('xem')){chon=null;xem=g('xem');return ve()}
  const c=t('cho');if(c)return toi(c.dataset.cho);if(chon||xem){chon=null;xem=null;ve()}return}
 if(e.target.closest('button'))AM.keu('tha',{v:.5});if(t('loa'))return hopLoa();
 if(t('di')){nhap=null;thuDo=null;return ({chu:trangChu,bo:manBo,rua:manRua,luat:manLuat,sap:manSap})[g('di')]()}
 if(t('hoc'))return vaoHoc();if(t('trang')){trangL=ch(+g('trang'),CANH.length-1);return giuCho(manLuat)}if(t('vail')){vaiL=g('vail');return giuCho(manLuat)}
 if(t('bo')){boChon=g('bo');return giuCho(trangChu)}if(t('ban')){const id=g('ban');if(!kho.doc().dangChoi)return vaoTran(id);const h=hop('<h3>Đổi sang trận khác?</h3><p>Trận đang dở sẽ kết thúc nếu bắt đầu trận mới.</p><div class="doi"><button class="nut" data-dong>Giữ trận dở</button><button type="button" class="nut chinh" id="newBattle444">Bắt đầu trận khác</button></div>');$('#newBattle444',h).onclick=()=>{h.remove();vaoTran(id)};return}if(t('tiep'))return chuyenTiep();
 if(t('quay')){quay=g('quay');maMua='';return giuCho(manSap)}if(t('thumon')){thuDo={...thuDo,[quay]:g('thumon')};maMua='';return giuCho(manSap)}if(t('thu'))return AM.giong(g('thu'));
 if(t('bo2')){boChon=g('bo2');nhap=null;return manBo()}if(t('dang')){nhap.dang=g('dang');return giuCho(manBo)}
 if(t('bot')){nhap.la.splice(nhap.la.indexOf(g('bot')),1);return giuCho(manBo)}if(t('them')){const i=g('them'),co=kho.doc().co[i],d=nhap.la.filter(x=>x===i).length;if(nhap.la.length<20&&d<Math.min(co,THE[i].don?1:2))nhap.la.push(i);return giuCho(manBo)}
 if(t('loc')){loc=g('loc');return giuCho(manBo)}if(t('boreset')){nhap=T.chep(BO[boChon]);return giuCho(manBo)}if(t('luubo')){kho.sua(s=>s.bo[boChon]=nhap);nhap=null;return trangChu()}
 if(t('mon'))return hopMon(g('mon'))});
addEventListener('contextmenu',e=>{const l=e.target.closest('[data-id]');e.preventDefault();if(l&&!$('.hop')){clearTimeout(giuL);keo=null;xemThe(l.dataset.id)}});
addEventListener('keydown',e=>{AM.mo();const h=$('.hop');if(h){if(e.key==='Escape')h.querySelector('[data-dong]')?.click();else if(e.key==='Enter')$('#vongtiep',h)?.click();return}if(!$('.dau')||!S)return;
 if(e.key==='Escape'){chon=null;xem=null;ve()}else if(e.key==='e'||e.key==='E'){if(!ban&&S.den===0&&S.xong==null)lamDi(SAN?{k:'danh'}:{k:'thoi',giu:[...giu]})}else if(/^[1-8]$/.test(e.key)){const q=S.ben[0].tay[e.key-1];if(q)toi('tay:'+q.u)}else if((e.key==='Enter'||e.key===' ')&&e.target.closest?.('.la')){e.preventDefault();toi(e.target.closest('.la').dataset.cho)}else if(e.key==='Enter'&&chon)dungNgay()});
let co=0;addEventListener('resize',()=>{clearTimeout(co);co=setTimeout(()=>{if(!$('.dau')||!S)return;if(SAN){SAN=null;$('.san')?.remove()}boTri();ve()},120)});
AM.cai(kho.doc().cai);trangChu();globalThis.TBCUI={get S(){return S},get ban(){return ban},get SAN(){return SAN},get giu(){return giu},toi,lamDi,kho,H:()=>H,set nhanh(v){nhanh=v}};
})();
