/* Ba bộ khởi đầu (miễn phí), ba bàn chơi, và luật kiểm bộ. */
(G=>{'use strict';const {THE,DANG,NGUOI}=G.TBC;
const x=(...a)=>a.flatMap(([id,n=2])=>Array(n).fill(id));
const BO={
 duy:{id:'duy',nguoi:'duy',dang:'quai',ten:'Máu và Răng',y:'Đánh nhanh, tự trả Máu, hóa quái rồi dồn.',manh:'Dồn sát thương',yeu:'Hụt hơi khi kéo dài',
  la:x(['banh-mi-rang'],['pounce'],['xe-thit'],['foe-vo'],['hut81'],['doi-mau'],['ret'],['rang-cong',1],['dem-ri-mau',1],['quet-ngang',1],['hoa',1],['boss',1],['xe-may-quy',1])},
 linh:{id:'linh',nguoi:'linh',dang:'tien-nu',ten:'Sương Thạch Anh',y:'Khóa bàn, đập vỡ thứ đã đóng băng.',manh:'Kiểm soát bàn',yeu:'Kết liễu chậm',
  la:x(['foe-nhieu'],['dieu81'],['ten-lanh'],['vo-vun'],['loc'],['kinh-bang',1],['man-thach-anh',1],['cua-kim-sat',1],['tre'],['guong'],['con-gia',1],['mua-pha-le',1],['ma-ao-mua',1])},
 dung:{id:'dung',nguoi:'dung',dang:'tho-san',ten:'Hồ Sơ Dị Thể',y:'Đông quân, nhiều bài, mỗi loài là một tấm hình.',manh:'Lợi bài, lợi quân',yeu:'Từng con thì yếu',
  la:x(['bao'],['bat'],['rac81',1],['cot'],['song',1],['loa81'],['phong-to'],['rua-anh',1],['den-chop',1],['phong-toi',1],['chay-sang',1],['meo',1],['chup-chong',1],['foe-mai',1],['nhan',1])}
};
const BAN=[
 {id:'ca-phe',ten:'Quán cà phê',doi:'Khách Bàn Số 4',bo:'dung',nen:'dao',nhac:'save',mat:'khach-z1',kho:0,y:'Chơi thong thả, hợp làm quen.',thuong:{xu:60,giay:2,hoa:1,tieu:{'com-suon-quy':1}}},
 {id:'tru-so',ten:'Trụ sở XUÂNVỀ',doi:'Khứa Dũng',bo:'duy',nen:'lo',nhac:'ran',mat:null,kho:1,y:'Bộ đánh nhanh. Cẩn thận cuối trận.',thuong:{xu:90,giay:2,hoa:2,tieu:{'ho-kim-giay':1}}},
 {id:'cho-mu',ten:'Chợ Mù',doi:'Người Giữ Sạp',bo:'linh',nen:'cho',nhac:'vndna',mat:'khach-z3',kho:2,y:'Khóa bàn rất chặt.',thuong:{xu:130,giay:3,hoa:2,tieu:{'tay-troi':1}}}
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
