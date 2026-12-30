/* Ba bộ khởi đầu (miễn phí), ba bàn chơi, và luật kiểm bộ. */
(G=>{'use strict';const {THE,DANG,NGUOI}=G.TBC;
const x=(...a)=>a.flatMap(([id,n=2])=>Array(n).fill(id));
const BO={
 duy:{id:'duy',nguoi:'duy',dang:'quai',ten:'Máu và Răng',y:'Tự trả Ổn định để ép chín sớm, rồi Quái nhảy vào sân.',manh:'Liều mà nhanh',yeu:'Ổn định tụt lẹ',
  la:x(['banh-mi-rang'],['pounce'],['xe-thit'],['foe-vo'],['hut81'],['doi-mau'],['ret'],['rang-cong',1],['dem-ri-mau',1],['quet-ngang',1],['hoa',1],['boss',1],['xe-may-quy',1])},
 linh:{id:'linh',nguoi:'linh',dang:'tien-nu',ten:'Sương Thạch Anh',y:'Làm lạnh bể địch cho chín chậm, rồi đập vỡ con đang lạnh.',manh:'Phá nhịp ủ',yeu:'Gặp Bảo hộ là hụt',
  la:x(['foe-nhieu'],['dieu81'],['ten-lanh'],['vo-vun'],['loc'],['kinh-bang',1],['man-thach-anh',1],['tre'],['guong'],['con-gia',1],['mua-pha-le',1],['ma-ao-mua'])},
 dung:{id:'dung',nguoi:'dung',dang:'tho-san',ten:'Hồ Sơ Dị Thể',y:'Xếp đúng thế đứng, con này đỡ con kia, càng nhiều loài càng mạnh.',manh:'Cộng sinh',yeu:'Bị đảo chỗ là rối',
  la:x(['bao'],['bat'],['rac81',1],['cot'],['foe-kim',1],['loa81'],['phong-to',1],['va-ton',1],['rua-anh',1],['den-chop',1],['phong-toi',1],['cua-kim-sat',1],['meo',1],['chup-chong',1],['foe-mai',1],['nhan',1])}
};
const BAN=[
 {id:'ca-phe',ten:'Quán cà phê',doi:'Khách Bàn Số 4',bo:'dung',nen:'dao',nhac:'save',mat:'khach-z1',kho:0,y:'Ủ thong thả, hợp làm quen.',thuong:{xu:60,giay:2,hoa:1,tieu:{'com-suon-quy':1}}},
 {id:'tru-so',ten:'Trụ sở XUÂNVỀ',doi:'Khứa Dũng',bo:'duy',nen:'lo',nhac:'ran',mat:null,kho:1,y:'Ép chín rất sớm. Nhớ có con Chắn.',thuong:{xu:90,giay:2,hoa:2,tieu:{'ho-kim-giay':1}}},
 {id:'cho-mu',ten:'Chợ Mù',doi:'Người Giữ Sạp',bo:'linh',nen:'cho',nhac:'vndna',mat:'khach-z3',kho:2,y:'Phá bể rất gắt. Thủ sẵn Bảo hộ.',thuong:{xu:130,giay:3,hoa:2,tieu:{'tay-troi':1}}}
];
/* kho: {id: số lá đang có}. Bỏ trống thì chỉ kiểm luật, không kiểm sở hữu. */
function kiemBo(bo,kho,dangCo){
 const loi=[],dem={};
 if(!NGUOI[bo.nguoi])loi.push('Chưa chọn nhà thám hiểm.');
 const d=DANG[bo.dang];if(!d||d.nguoi!==bo.nguoi)loi.push('Dạng biến hình không hợp với nhà thám hiểm.');
 else if(dangCo&&d.skin&&!dangCo.includes(d.id))loi.push('Chưa rửa thẻ dạng '+d.ten+'.');
 if(!Array.isArray(bo.la)||bo.la.length!==20)loi.push('Bộ phải đúng 20 lá, đang có '+(bo.la?.length||0)+'.');
 for(const id of bo.la||[]){if(!THE[id]){loi.push('Lá lạ: '+id);continue}dem[id]=(dem[id]||0)+1}
 for(const id in dem){const t=THE[id],toi=t.don?1:2;if(dem[id]>toi)loi.push(t.ten+': tối đa '+toi+' lá.');if(kho&&dem[id]>(kho[id]||0))loi.push(t.ten+': chỉ có '+(kho[id]||0)+' lá.');
  if(t.nguoi&&t.nguoi!==bo.nguoi)loi.push(t.ten+' chỉ vào được bộ của chính mình.')}
 if(Object.values(dem).reduce((a,b)=>a+b,0)&&(bo.la.filter(i=>THE[i]?.loai==='di').length<8))loi.push('Cần ít nhất 8 lá dị thể.');
 return loi}
Object.assign(G.TBC,{BO,BAN,kiemBo});
})(globalThis);
