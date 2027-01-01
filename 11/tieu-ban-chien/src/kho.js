/* TIÊU BẢN CHIẾN · Phòng Rửa Ảnh và sổ đếm trận. Dùng ví và tiêu bản của hồ sơ đang chơi.
   Nguyên tắc: mỗi giao dịch có mã. Đọc lại sổ, kiểm đủ, tính ra sổ MỚI, ghi một lần duy nhất.
   Mã đã có trong sổ thì trả lại kết quả cũ, không trừ thêm. Ghi hỏng thì sổ cũ còn nguyên. */
(G=>{'use strict';const {THE,DANG,NGUOI,BO,BAN}=G.TBC;const KHOA='q444-card-prototype-v1',CAN_A=20;
// Điều kiện: tran = cần 20 trận A của nhân vật; skin = cần sở hữu dạng đó trong game
const CONG={
 'ho-kim-giay':{xu:120,giay:2,hoa:2,tieu:{'ho-kim-giay':2}},
 'com-suon-quy':{xu:90,giay:2,hoa:1,tieu:{'com-suon-quy':2}},
 'tay-troi':{xu:160,giay:3,hoa:2,tieu:{'tay-troi':2}},
 'nv-duy':{xu:400,giay:5,hoa:5,tieu:{'ho-kim-giay':1},tran:'duy'},
 'nv-linh':{xu:400,giay:5,hoa:5,tieu:{'tay-troi':1},tran:'linh'},
 'nv-dung':{xu:400,giay:5,hoa:5,tieu:{'com-suon-quy':1},tran:'dung'},
 '*qua-tai':{xu:300,giay:4,hoa:6,tieu:{'com-suon-quy':1},tran:'duy',skin:'duy:qua-tai'},
 '*phuong-hoang':{xu:300,giay:4,hoa:6,tieu:{'tay-troi':1},tran:'linh',skin:'linh:hoa'},
 '*rong':{xu:300,giay:4,hoa:6,tieu:{'ho-kim-giay':1},tran:'dung',skin:'dung:long'}
};
// Sạp Đồ Nghề: CHỈ đồ trang trí, không cộng sức mạnh, trả bằng ví chung.
const DO={
 ban:{ten:'Mặt sân',mon:{thep:['Thép Cống',0],gach:['Gạch Hẻm',240],da:['Da Xương',420],dia:['Đĩa Than',600]}},
 nen:{ten:'Phông nền',mon:{theo:['Theo từng quán',0],dao:['Đảo Mắt Xanh',150],lo:['Lò Rèn',150],cho:['Chợ Đêm',150],cong:['Cống Ngầm',260],pho:['Phố Mái Tôn',260]}},
 lung:{ten:'Lưng bài',mon:{mat:['Mắt Khép',0],rang:['Hàm Răng',120],dia:['Đĩa Than',180],'444':['Ba Số Bốn',300]}},
 khung:{ten:'Mạ khung',mon:{dong:['Màu gốc',0],bac:['Mạ Bạc',200],than:['Than Hồng',360]}},
 phep:{ten:'Màu mầm mới',mon:{dich:['Dịch Xanh',0],lua:['Tàn Lửa',160],muc:['Vẩy Mực',220]}}
};
const DEO={ban:'thep',nen:'theo',lung:'mat',khung:'dong',phep:'dich'};
const tenMon=id=>id[0]==='*'?DANG[id.slice(1)].ten:THE[id].ten;
function moi(){const co={};for(const b of Object.values(BO))for(const id of b.la)co[id]=2;
 for(const id of ['ma-lon','foe-kim','cua-kim-sat','ren81','foe-mai','va-ton','pha-gi','mai-sap'])co[id]=2;
 return {v:1,rev:0,xu:0,tb:0,giay:4,hoa:3,tieu:{},co,dang:['quai','tien-nu','tho-san'],skin:[],tran:{duy:[],linh:[],dung:[]},gd:{},bo:JSON.parse(JSON.stringify(BO)),dangChoi:null,thang:0,thua:0,hoaTran:0,do:[],deo:{...DEO},quen:{},cai:{nhac:1,tieng:1}}}
function hop(s){if(!(s&&s.v===1&&s.co&&s.tran&&s.gd))return null;s.do??=[];s.deo={...DEO,...s.deo};for(const k in s.deo)if(!DO[k]?.mon[s.deo[k]]){if(DEO[k])s.deo[k]=DEO[k];else delete s.deo[k]}s.quen??={};s.cai??={nhac:1,tieng:1};s.hoaTran=Number.isSafeInteger(s.hoaTran)&&s.hoaTran>=0?s.hoaTran:0;if(s.dangChoi&&(s.dangChoi.S?.v!==3||s.dangChoi.S.xong==null&&s.dangChoi.S.buoc==='xong'&&!s.dangChoi.S.tran))s.dangChoi=null;return s}
/* o: {getItem,setItem} — localStorage hoặc ổ giả khi kiểm */
function moKho(o,{realHunts=null,wallet=null}={}){
 const doc=()=>{if(wallet)return hop(wallet.read());try{return hop(JSON.parse(o.getItem(KHOA)))||moi()}catch{return moi()}};
 const ghi=(s,trade=false)=>{s.rev++;if(wallet)return wallet.save(s,trade);o.setItem(KHOA,JSON.stringify(s))}; // ném lỗi thì người gọi biết là CHƯA ghi
 const giaoDich=(ma,lam,mon)=>{if(!ma||typeof ma!=='string')return {ok:false,ly:'Thiếu mã giao dịch.'};
  const s=doc();if(Object.hasOwn(s.gd,ma)){const c=s.gd[ma];return mon!=null&&c.mon!==mon?{ok:false,ly:'Mã này đã dùng cho món khác.'}:{...c,lap:true}}
  const r=lam(s);if(!r.ok)return r; // từ chối thì không ghi, lần sau đủ điều kiện vẫn dùng lại mã được
  s.gd[ma]=r;try{ghi(s,true)}catch{return {ok:false,ly:'Không ghi được sổ. Chưa trừ gì cả.'}}return r};
 // The live card game counts only committed main-game receipts. Preserve
 // the old prototype's stored history/cards without accepting its fake counters.
 function soTran(ng,s=doc()){
  if(!Object.hasOwn(NGUOI,ng))return 0;
  if(typeof realHunts!=='function')return Array.isArray(s.tran?.[ng])?s.tran[ng].length:0;
  try{
   const raw=realHunts(),a=raw?.v===1?raw.matches?.[ng]:null;
   return Math.min(CAN_A,new Set((Array.isArray(a)?a:[]).filter(id=>typeof id==='string'&&/^tbcA144:[^:]{1,160}:\d+$/.test(id))).size);
  }catch{return 0}
 }
 function kiem(id,s=doc()){const c=CONG[id];if(!c)return {ok:false,thieu:[{ten:'Không có công thức',co:0,can:1,du:false}]};const t=[];
  const them=(ten,co,can,loai)=>t.push({ten,co,can,du:co>=can,loai});
  if(c.tran)them('Trận A cùng '+NGUOI[c.tran].ten,soTran(c.tran,s),CAN_A,'tran');
  if(c.skin)them('Sở hữu dạng '+tenMon(id),s.skin.includes(c.skin)?1:0,1,'skin');
  for(const k in c.tieu)them('Tiêu bản '+THE[k].ten,s.tieu[k]||0,c.tieu[k],'tieu');
  them('Giấy ảnh',s.giay,c.giay,'giay');them('Hóa chất',s.hoa,c.hoa,'hoa');them('Tiền',s.xu,c.xu,'xu');
  const day=id[0]==='*'?s.dang.includes(id.slice(1)):(s.co[id]||0)>=(THE[id].don?1:2);
  return {ok:!day&&t.every(x=>x.du),day,thieu:t}}
 function cheTao(ma,id){return giaoDich(ma,s=>{const k=kiem(id,s);if(k.day)return {ok:false,ly:'Đã có đủ số lá này.'};if(!k.ok)return {ok:false,ly:'Chưa đủ điều kiện.',thieu:k.thieu.filter(x=>!x.du)};
  const c=CONG[id];s.xu-=c.xu;s.giay-=c.giay;s.hoa-=c.hoa;for(const q in c.tieu)s.tieu[q]-=c.tieu[q];
  if(id[0]==='*')s.dang.push(id.slice(1));else s.co[id]=(s.co[id]||0)+1;return {ok:true,loai:'che-tao',mon:id}},id)}
 /* Tính một trận hạng A cho nhân vật. Dữ liệu trận do GAME CHÍNH gửi tới sau này. */
 function ghiTran(t){if(typeof realHunts==='function')return {ok:false,ly:'Chỉ tính trận từ game chính.'};if(!t||typeof t.id!=='string'||!t.id)return {ok:false,ly:'Trận không có mã.'};if(!NGUOI[t.nguoi])return {ok:false,ly:'Không rõ nhân vật.'};
  if(t.hang!=='A')return {ok:false,ly:'Chỉ tính trận hạng A.'};if(t.ket!=='xong')return {ok:false,ly:'Trận bỏ dở không tính.'};if(!(t.thamGia>=.3))return {ok:false,ly:'Nhân vật chưa tham gia đủ.'};
  const s0=doc();if(s0.tran[t.nguoi].length>=CAN_A&&!Object.hasOwn(s0.gd,'tran:'+t.id))return {ok:false,ly:'Đã đủ '+CAN_A+' trận.',du:true};
  return giaoDich('tran:'+t.id,s=>{s.tran[t.nguoi].push(t.id);return {ok:true,loai:'tran',nguoi:t.nguoi,n:s.tran[t.nguoi].length}})}
 // TB rèn không phải mẫu theo loài. Chỉ đổi khi người chơi xác nhận.
 const vatLieu=ma=>giaoDich(ma,s=>{
  if(!wallet||s.tb<1||s.xu<20)return {ok:false,ly:'Cần 1 TB rèn và 200k.'};
  s.xu-=20;s.tb--;s.giay+=2;s.hoa++;
  return {ok:true,loai:'vat-lieu',mon:'vat-lieu'};
 },'vat-lieu');
 const coDo=(l,id,s=doc())=>!!DO[l]?.mon[id]&&(DO[l].mon[id][1]===0||s.do.includes(l+':'+id));
 const mua=(ma,l,id)=>giaoDich(ma,s=>{const m=DO[l]?.mon[id];if(!m)return {ok:false,ly:'Không có món này.'};if(coDo(l,id,s))return {ok:false,ly:'Món này có rồi.'};if(s.xu<m[1])return {ok:false,ly:'Còn thiếu '+(G.QTien999?.balance(m[1]-s.xu)??(m[1]-s.xu)+' xu')+'.'};s.xu-=m[1];s.do.push(l+':'+id);s.deo[l]=id;return {ok:true,loai:'mua',mon:l+':'+id}},l+':'+id);
 const deo=(l,id)=>{if(!coDo(l,id))return false;sua(s=>s.deo[l]=id);return true};
 const thuong=(ma,ban,la=[])=>giaoDich('thuong:'+ma,s=>{const b=BAN.find(x=>x.id===ban);if(!b)return {ok:false,ly:'Không có bàn này.'};const w=b.thuong;s.xu+=w.xu;s.giay+=w.giay;s.hoa+=w.hoa;for(const k in w.tieu)s.tieu[k]=(s.tieu[k]||0)+w.tieu[k];s.thang++;for(const q of new Set(la))if(THE[q])s.quen[q]=(s.quen[q]||0)+1;return {ok:true,loai:'thuong',...w}});
 // Share the original victory receipt namespace: old paid wins cannot
 // pay again as another outcome. Draw/loss earns no resources.
 function ketQua(ma,ban,result,la=[]){
  if(typeof ma!=='string'||!ma||!BAN.some(b=>b.id===ban)||![0,1,'hoa'].includes(result))return {ok:false,ly:'Kết quả không hợp lệ.'};
  const prior=doc().gd['thuong:'+ma];
  if(prior&&(prior.loai==='thuong'?result!==0:prior.ket!==result))return {ok:false,ly:'Trận đã có kết quả khác.'};
  if(result===0)return thuong(ma,ban,la);
  return giaoDich('thuong:'+ma,s=>{
   const k=result===1?'thua':'hoaTran';
   s[k]=(Number.isSafeInteger(s[k])&&s[k]>=0?s[k]:0)+1;
   return {ok:true,loai:'ket-qua',ket:result};
  });
 }
 const sua=f=>{const s=doc();f(s);ghi(s);return s};
 return {doc,soTran,kiem,cheTao,ghiTran,thuong,ketQua,vatLieu,mua,deo,coDo,sua,xoa:()=>{if(wallet)return false;o.setItem(KHOA,JSON.stringify(moi()))}}}

/* Đường dây giả tới "game chính": có thể rớt TRƯỚC khi lệnh tới, hoặc rớt SAU khi game đã làm xong.
   Phía gọi giữ nguyên mã và gửi lại, nên hai kiểu rớt đều không trừ hai lần. */
function dayGia(kho){const d={rot:null,goi:async(ma,id)=>{const r=d.rot;d.rot=null;await new Promise(q=>setTimeout(q,120));if(r==='truoc')throw Error('rớt mạng');const k=kho.cheTao(ma,id);if(r==='sau')throw Error('rớt mạng');return k}};return d}
async function guiChac(day,ma,id,lan=3){let loi;for(let i=0;i<lan;i++)try{return await day.goi(ma,id)}catch(e){loi=e}return {ok:false,ly:'Mất kết nối. Bấm lại để gửi tiếp, không bị trừ hai lần.',mat:true}}
let dem=0;const maMoi=p=>p+'-'+Date.now().toString(36)+'-'+(dem++).toString(36)+'-'+Math.floor(Math.random()*2**32).toString(36);
Object.assign(G.TBC,{DO,DEO,KHOA,CAN_A,CONG,moKho,dayGia,guiChac,maMoi,tenMon,khoMoi:moi});
})(globalThis);
