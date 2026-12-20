/* QUẬN 444 · 9.9.9 · HẠNG NHÀ THÁM HIỂM
   1. Hệ số tài nguyên theo hạng: F ×1 → S ×4 (tuyến tính, mỗi bậc +0,5).
      Áp cho xu, tinh thể và nghiên cứu kiếm được từ mọi nguồn (kèo, đơn hằng ngày, đảo, sự kiện).
      Cách làm: mỗi lần lưu, phần tăng thêm kể từ lần lưu trước được nhân theo hạng.
      Nếu trong cùng lần lưu có tài nguyên bị TRỪ (mua bán, đổi chác) thì không nhân,
      để không ai đổi qua đổi lại mà nhân tiền. XP KHÔNG nhân, để tốc độ lên hạng giữ nguyên.
   2. Màn ăn mừng khi lên hạng, ghi rõ đặc quyền của hạng mới.
   Hạng đã thấy lưu ở q444-hang-v1 (theo tài khoản); lần đầu chạy chỉ ghi nhận hạng hiện tại. */
(()=>{
'use strict';
const G=globalThis,D=document;
if(typeof ldSave!=='function'||typeof ldRank!=='function'||G.QHang999)return;
const RANKS=typeof LD_RANKS!=='undefined'?LD_RANKS:['F','E','D','C','B','A','S'];
const MUL=[1,1.5,2,2.5,3,3.5,4];
const KEYS=['coins','crystals','research'],NAMES={coins:'tiền',crystals:'tinh thể',research:'nghiên cứu'};
const SEEN='q444-hang-v1';
const store=()=>G.Q98Save?.local||localStorage;
const fmt=m=>'×'+String(m).replace('.',',');
const rank=()=>{try{return Math.max(0,Math.min(6,ldRank()))}catch{return 0}};

// ---------- Hệ số tài nguyên ----------
const snap=()=>({obj:LD,rank:rank(),v:KEYS.map(k=>Math.floor(+LD[k]||0))});
let base=snap();
const save0=ldSave;
function grant(){
 if(base.obj!==LD)return null;
 const d=KEYS.map((k,i)=>Math.floor(+LD[k]||0)-base.v[i]);
 if(d.some(x=>x<0)||!d.some(x=>x>0))return null;
 const m=MUL[base.rank]||1;if(m<=1)return null;
 const extra={};
 KEYS.forEach((k,i)=>{const e=Math.round(d[i]*(m-1));if(e>0){LD[k]=Math.floor(+LD[k]||0)+e;extra[k]=e}});
 return Object.keys(extra).length?{extra,m,r:base.rank}:null;
}
ldSave=function(){
 let bonus=null;
 try{bonus=grant()}catch{}
 const out=save0.apply(this,arguments);
 base=snap();
 if(bonus)note(bonus);
 checkRank();
 return out;
};

// Thông báo nhỏ, nổi trên mọi hộp thoại (popover nằm ở lớp trên cùng).
const chip=D.createElement('div');
chip.id='hang999Chip';chip.setAttribute('role','status');
if('popover' in chip)chip.popover='manual';
D.body.append(chip);
let chipTimer=0,pend={};
function note(b){
 for(const [k,v] of Object.entries(b.extra))pend[k]=(pend[k]||0)+v;
 chip.innerHTML='<b>THƯỞNG HẠNG '+RANKS[b.r]+' '+fmt(b.m)+'</b><span>'+Object.entries(pend).map(([k,v])=>k==='coins'?'+'+(G.QTien999?G.QTien999.money(v):v+' xu'):'+'+v+' '+NAMES[k]).join(' · ')+'</span>';
 chip.classList.add('on');
 try{if(chip.showPopover&&!chip.matches(':popover-open'))chip.showPopover()}catch{}
 clearTimeout(chipTimer);
 chipTimer=setTimeout(()=>{chip.classList.remove('on');pend={};try{chip.hidePopover?.()}catch{}},3600);
 try{if(typeof refreshTop==='function')refreshTop()}catch{}
}

// ---------- Đặc quyền theo hạng ----------
function perks(r){
 const cap=G.Q4H?.cap?.(r);
 const out=[
  ['Tài nguyên '+fmt(MUL[r]),'Tiền, tinh thể và nghiên cứu từ mọi nhiệm vụ nhân '+fmt(MUL[r])+(r?' (hạng F '+fmt(1)+').':'.')],
 ];
 if(cap!=null)out.push(['Kèo tới hạng '+RANKS[cap],'Bảng kèo có thể ra hợp đồng tới hạng '+RANKS[cap]+'.']);
 if(r===2)out.push(['ĐĨA 444','Nhiệm vụ đặc biệt ĐĨA 444 bắt đầu xuất hiện trên bảng kèo.']);
 else if(r>2)out.push(['ĐĨA 444','Nhiệm vụ đặc biệt ĐĨA 444 xuất hiện thường hơn.']);
 out.push(['Đấu trường','Ghép trận với các đội nhà thám hiểm hạng '+RANKS[r]+'.']);
 return out;
}

// ---------- Màn ăn mừng lên hạng ----------
let queue=null;
function readSeen(){try{const v=store().getItem(SEEN);return v==null?null:Math.max(0,Math.min(6,parseInt(v,10)||0))}catch{return null}}
function writeSeen(r){try{store().setItem(SEEN,String(r))}catch{}}
if(readSeen()==null)writeSeen(rank());
function checkRank(){
 const r=rank(),seen=readSeen();
 if(seen==null){writeSeen(r);return}
 if(r>seen){writeSeen(r);queue={from:queue?.from??seen,to:r};schedule()}
}
const dlg=D.createElement('dialog');
dlg.id='hang999';dlg.setAttribute('aria-labelledby','hang999Title');
D.body.append(dlg);
let waitTimer=0;
const busy=()=>{try{return mode==='play'||mode==='dying'||mode==='entry69'}catch{return false}};
function schedule(){
 clearTimeout(waitTimer);
 if(!queue)return;
 if(busy()){waitTimer=setTimeout(schedule,700);return}
 waitTimer=setTimeout(()=>{if(!queue)return;if(busy())return schedule();show(queue.from,queue.to);queue=null},450);
}
function fanfare(){
 try{if(typeof sound!=='function')return;[[392,.14],[523,.14],[659,.16],[784,.34]].forEach(([f,d],i)=>setTimeout(()=>sound(f,d,'square',.05),i*130));setTimeout(()=>sound(1046,.5,'triangle',.05),620)}catch{}
}
function show(from,to){
 const list=perks(to).map(([t,d],i)=>'<li style="--i:'+i+'"><b>'+t+'</b><span>'+d+'</span></li>').join('');
 const sparks=Array.from({length:22},(_,i)=>'<i style="--a:'+(i*360/22)+'deg;--d:'+(i%3*.12)+'s"></i>').join('');
 dlg.className='r'+RANKS[to];
 dlg.innerHTML='<div class="h9stage"><div class="h9burst" aria-hidden="true">'+sparks+'</div>'+
  '<div class="h9old" aria-hidden="true">'+RANKS[from]+'</div><div class="h9new" aria-hidden="true">'+RANKS[to]+'</div></div>'+
  '<div class="h9text"><small>QUẬN 444 · CHÚC MỪNG</small><h2 id="hang999Title">THĂNG HẠNG '+RANKS[from]+' → '+RANKS[to]+'</h2>'+
  '<p>Bạn giờ là <b>nhà thám hiểm hạng '+RANKS[to]+'</b>.</p>'+
  '<h3>ĐẶC QUYỀN MỚI</h3><ul>'+list+'</ul>'+
  '<button type="button" class="h9ok">NHẬN ĐẶC QUYỀN</button></div>';
 dlg.querySelector('.h9ok').onclick=()=>dlg.close();
 try{dlg.showModal()}catch{dlg.setAttribute('open','')}
 fanfare();
 dlg.querySelector('.h9ok').focus();
}
dlg.addEventListener('keydown',e=>{if(e.key!=='Escape'&&e.key!=='Tab'&&e.key!=='Enter'&&e.key!==' ')e.stopPropagation()});

G.QHang999=Object.freeze({mul:r=>MUL[r??rank()],perks,show,get rank(){return rank()}});
})();
