/* TIÊU BẢN CHIẾN · dữ liệu thẻ. Mọi con số là SỐ THỬ, chưa phải canon.
   Khác lạ duy nhất ở đây: hiệu ứng viết bằng dữ liệu, luat.js mới là nơi chạy.
   he: mau | sat | tinh | anh.  loai: di (dị thể) | ky (kỹ thuật) | hien (hiện tượng) | bay (bẫy)
   kw: vo (đánh ngay) | canh | bay | li (chặn cú đầu) | hut (đánh bao nhiêu hồi bấy nhiêu) */
(G=>{'use strict';
const T={};
const di=(id,ten,he,phi,suc,ben,o={})=>T[id]={id,ten,he,loai:'di',phi,suc,ben,hinh:o.hinh||id,chu:'',...o};
const ky=(id,ten,he,phi,chu,lam,o={})=>T[id]={id,ten,he,loai:'ky',phi,chu,lam,...o};
const bay=(id,ten,he,phi,chu,khi,lam,o={})=>T[id]={id,ten,he,loai:'bay',phi,chu,khi,lam,...o};
const hien=(id,ten,he,phi,chu,o={})=>T[id]={id,ten,he,loai:'hien',phi,chu,...o};

// ── Sắt: thẻ chung, bộ nào cũng dùng được
di('ma-lon','Ma Lon','sat',1,1,1,{kw:['li']});
di('pounce','Chó Sắt','sat',2,3,1,{kw:['vo']});
di('rac81','Cua Rác','sat',2,2,2,{chu:'Khi chết: rút 1 lá.',chet:[['rut',1]]});
di('foe-kim','Kim Tuyến','sat',3,2,3,{chu:'Khi ra: 2 sát thương lên một dị thể địch.',ra:[['st',2]],dich:'di-dich'});
di('cua-kim-sat','Cua Kìm Sắt','sat',3,2,5,{kw:['canh']});
di('ren81','Búa Rèn','sat',4,3,4,{chu:'Khi ra: dị thể kề bên của mình +1 Sức, +1 Bền.',ra:[['ke',1,1]]});
di('foe-mai','Mai Sắt','sat',4,2,7,{kw:['canh']});
di('xe-may-quy','Xe Máy Quỷ','sat',5,5,4,{kw:['vo']});
ky('va-ton','Vá Tôn','sat',1,'Một dị thể của mình +3 Bền và có Canh.',[['tang',0,3],['kw','canh']],{dich:'di-minh',hinh:'ren81'});
ky('pha-gi','Phá Gỉ','sat',2,'Gỡ mọi bẫy của địch và hiện tượng trên bàn. Rút 1 lá.',[['go'],['rut',1]],{hinh:'neo81'});
bay('mai-sap','Mái Sập','sat',3,'Khi địch thả dị thể có Sức từ 4: nó chịu 5 sát thương.','ra',[['st',5]],{can:u=>u.suc>=4,hinh:'cua-kim-sat'});

// ── Máu: QUÁI! lêDUY. Trả bằng Máu của mình để đánh nhanh
di('banh-mi-rang','Bánh Mì Răng','mau',1,3,2,{chu:'Khi ra: mình mất 2 Máu.',ra:[['mat',2]]});
di('hut81','Đỉa Hút','mau',3,2,4,{kw:['hut']});
di('foe-vo','Vồ Mái Tôn','mau',3,3,2,{kw:['vo']});
di('ret','Rết Ngàn Đốt','mau',4,4,3,{chu:'Khi chết: 2 sát thương lên nhà thám hiểm địch.',chet:[['mat-dich',2]]});
di('hoa','Hoa Huyết','mau',5,3,5,{chu:'Mỗi khi dị thể khác chết: +1 Sức, +1 Bền.',nghe:'chet'});
di('boss','Mồm Cống','mau',7,6,6,{chu:'Khi ra: nuốt một dị thể địch có Sức từ 3 trở xuống.',ra:[['nuot']],dich:'di-dich',can:u=>u.suc<=3});
ky('xe-thit','Xé','mau',1,'2 sát thương lên một dị thể. Mình còn từ 12 Máu trở xuống: 4 sát thương.',[['st',2,'lieu',4]],{dich:'di',hinh:'pounce'});
ky('doi-mau','Đổi Máu','mau',2,'Mình mất 3 Máu, rút 2 lá.',[['mat',3],['rut',2]],{hinh:'hut81'});
ky('quet-ngang','Quét Ngang','mau',4,'2 sát thương lên mọi dị thể địch. Đang hóa thân: 3.',[['st-het',2,'hoa',3]],{hinh:'foe-vo'});
bay('rang-cong','Răng Dưới Cống','mau',2,'Khi dị thể địch đánh: nó chịu 4 sát thương trước.','danh',[['st',4]],{hinh:'boss'});
hien('dem-ri-mau','Đêm Rỉ Máu','mau',2,'Mọi dị thể +1 Sức.',{hinh:'hoa'});

// ── Tinh thể: Phương Linh. Đóng băng rồi đập vỡ
di('dieu81','Diều Đứt','tinh',2,2,2,{kw:['bay']});
di('foe-nhieu','Sứa Nhiễu','tinh',2,1,4,{chu:'Dị thể nào đánh nó thì bị đóng băng.',bidanh:'bang'});
di('loc','Lộc Thủy','tinh',3,2,4,{chu:'Khi ra: đóng băng dị thể đối diện.',ra:[['bang-doi']]});
di('guong','Kẻ Phản Chiếu','tinh',4,3,5,{chu:'Gấp đôi sát thương lên dị thể đang đóng băng.',doi:true});
di('tre','Cá Trê Điện','tinh',4,3,4,{chu:'Khi ra: 2 sát thương lên mọi dị thể địch đang đóng băng.',ra:[['st-bang',2]]});
di('ma-ao-mua','Ma Áo Mưa','tinh',5,4,5,{chu:'Mỗi lượt, lần đầu một dị thể địch bị đóng băng: rút 1 lá.',nghe:'bang'});
ky('ten-lanh','Mũi Tên Lạnh','tinh',1,'1 sát thương lên một dị thể địch rồi đóng băng nó.',[['st',1],['bang']],{dich:'di-dich',hinh:'dieu81'});
ky('vo-vun','Vỡ Vụn','tinh',2,'Phá hủy một dị thể địch đang đóng băng.',[['pha']],{dich:'di-dich',can:u=>u.bang>0,hinh:'guong'});
ky('man-thach-anh','Màn Thạch Anh','tinh',2,'Nhận 4 Giáp, rút 1 lá.',[['giap',4],['rut',1]],{hinh:'loc'});
ky('con-gia','Cơn Giá','tinh',4,'Đóng băng mọi dị thể địch.',[['bang-het']],{hinh:'ma-ao-mua'});
bay('kinh-bang','Kính Băng','tinh',2,'Khi địch thả dị thể: nó chịu 2 sát thương và bị đóng băng.','ra',[['st',2],['bang']],{hinh:'foe-nhieu'});
hien('mua-pha-le','Mưa Pha Lê','tinh',2,'Cuối mỗi lượt, mọi dị thể đang đóng băng chịu 1 sát thương.',{hinh:'tre'});

// ── Ảnh: Khứa Dũng. Đông quân, nhiều bài
di('bao','Bào Tử B3','anh',1,2,2,{chu:'Khi chết: rút 1 lá.',chet:[['rut',1]]});
di('bat','Dơi Ăng-ten','anh',2,2,3,{kw:['bay']});
di('cot','Cột Mặt','anh',3,3,3,{chu:'Khi ra: để thêm một Cột Mặt 2/2 ở ô trống kề bên.',ra:[['chep-ke']]});
di('loa81','Loa Phường','anh',3,3,5,{chu:'Mỗi khi mình thả dị thể khác: nó +1 Sức.',nghe:'ra'});
di('song','Nhiễu Tần Số','anh',3,3,3,{chu:'Khi ra: rã băng dị thể của mình, rút 1 lá.',ra:[['ra-bang'],['rut',1]]});
di('meo','Bóng Rơi','anh',4,3,4,{chu:'Khi ra: Sức của nó bằng Sức dị thể mạnh nhất trên bàn.',ra:[['bat-chuoc']]});
di('nhan','Thiên Nhãn','anh',6,5,6,{chu:'Khi ra: rút 2 lá.',ra:[['rut',2]]});
ky('phong-to','Phóng To','anh',2,'Một dị thể của mình +2 Sức, +2 Bền.',[['tang',2,2]],{dich:'di-minh',hinh:'bat'});
ky('rua-anh','Rửa Ảnh','anh',3,'Rút 2 lá.',[['rut',2]],{hinh:'nhan'});
ky('chay-sang','Cháy Sáng','anh',3,'Trả một dị thể địch về tay chủ nó.',[['tra']],{dich:'di-dich',hinh:'song'});
ky('chup-chong','Chụp Chồng','anh',4,'Để thêm một bản sao của một dị thể mình vào ô trống.',[['chep']],{dich:'di-minh',canTrong:true,hinh:'cot'});
bay('den-chop','Đèn Chớp','anh',2,'Khi dị thể địch đánh: hủy đòn đó, nó bị đóng băng.','danh',[['huy'],['bang']],{hinh:'loa81'});
hien('phong-toi','Phòng Tối','anh',2,'Dị thể của cả hai bên rẻ hơn 1 Điện (ít nhất 1).',{hinh:'meo'});

// ── Thẻ phải rửa ở Phòng Rửa Ảnh mới có
di('ho-kim-giay','Hổ Kim Giây','sat',5,4,5,{chu:'Khi ra: đánh được ngay nếu cuộn phim đang có 2 khung cùng hệ.',ra:[['vo-phim']],hiem:true});
di('com-suon-quy','Cơm Sườn Quỷ','mau',4,3,5,{chu:'Khi ra: hồi 3 Máu.',ra:[['hoi',3]],hiem:true});
di('tay-troi','Tay Trời Lộn Ngược','tinh',6,5,5,{kw:['bay'],chu:'Khi ra: đóng băng một dị thể địch.',ra:[['bang']],dich:'di-dich',hiem:true});
di('nv-duy','QUÁI! lêDUY','mau',6,6,5,{kw:['vo'],chu:'Khi ra: thêm 2 Mốc.',ra:[['moc',2]],hinh:'@duy',nguoi:'duy',don:true});
di('nv-linh','Phương Linh','tinh',6,4,6,{chu:'Khi ra: đóng băng dị thể địch ở mọi ô với tới.',ra:[['bang-tam']],hinh:'@linh',nguoi:'linh',don:true});
di('nv-dung','Khứa Dũng','anh',6,4,5,{chu:'Khi ra: rút 2 lá, dị thể khác của mình +1 Sức.',ra:[['rut',2],['tang-het',1,0]],hinh:'@dung',nguoi:'dung',don:true});

// ── Nhà thám hiểm: chiêu riêng, mốc và dạng biến hình (để ngoài bộ 20 lá, luôn thấy)
const NGUOI={
 duy:{ten:'QUÁI! lêDUY',he:'mau',hinh:'duy',moc:'Máu',canMoc:'Mỗi dị thể chết, hoặc mình tự trả Máu: +1',
  chieu:{ten:'Cắn Răng',phi:1,chu:'Mình mất 2 Máu. Một dị thể của mình +2 Sức.',lam:[['mat',2],['tang',2,0]],dich:'di-minh'},dang:['quai','qua-tai']},
 linh:{ten:'Phương Linh',he:'tinh',hinh:'linh',moc:'Sương',canMoc:'Mỗi dị thể địch bị đóng băng: +1',
  chieu:{ten:'Thạch Anh',phi:2,chu:'Đóng băng một dị thể địch.',lam:[['bang']],dich:'di-dich'},dang:['tien-nu','phuong-hoang']},
 dung:{ten:'Khứa Dũng',he:'anh',hinh:'dung',moc:'Hồ sơ',ruaLai:true,canMoc:'Mỗi loài mới xuất hiện trên bàn: +1',
  chieu:{ten:'Bấm Máy',phi:2,chu:'Rút 1 lá. Dị thể của mình ở ô giữa +1 Sức.',lam:[['rut',1],['giua',1]]},dang:['tho-san','rong']}
};
const DANG={
 'quai':{id:'quai',nguoi:'duy',ten:'Hóa Quái',hinh:'duy-san',moc:6,phi:4,chu:'Hồi 2 Máu. Từ giờ mỗi lượt Duy tự đánh một lần, 2 sát thương.',lam:[['hoi',2]],danh:2},
 'qua-tai':{id:'qua-tai',nguoi:'duy',ten:'Quá Tải',hinh:'duy-quatai',moc:6,phi:5,chu:'2 sát thương lên mọi thứ bên địch. Cuối mỗi lượt mình: địch mất 2 Máu, mình mất 1.',lam:[['st-het',2],['mat-dich',2]],cuoi:[['mat-dich',2],['mat',1]],skin:'duy:qua-tai'},
 'tien-nu':{id:'tien-nu',nguoi:'linh',ten:'Tiên Nữ F',hinh:'linh-tien',moc:5,phi:5,chu:'Nhận 4 Giáp, đóng băng mọi dị thể địch. Cuối mỗi lượt mình: dị thể địch đang băng chịu 1 sát thương.',lam:[['giap',4],['bang-het']],cuoi:[['st-bang',1]]},
 'phuong-hoang':{id:'phuong-hoang',nguoi:'linh',ten:'Dạng Lửa',hinh:'linh-hoa',moc:5,phi:4,chu:'Dị thể địch đang băng chịu 5 sát thương. Từ giờ mỗi lượt Linh bắn một mũi, 2 sát thương.',lam:[['st-bang',5]],danh:2,xa:true,skin:'linh:hoa'},
 'tho-san':{id:'tho-san',nguoi:'dung',ten:'Thợ Săn Khung Hình',hinh:'dung-san',moc:5,phi:4,chu:'Rút 2 lá. Từ giờ dị thể đầu tiên mỗi lượt rẻ hơn 2 Điện và +1 Sức, +1 Bền.',lam:[['rut',2]],giam:2},
 'rong':{id:'rong',nguoi:'dung',ten:'Dạng Rồng',hinh:'dung-long',moc:7,phi:5,chu:'Mọi dị thể của mình +2 Sức, +2 Bền.',lam:[['tang-het',2,2]],skin:'dung:long'}
};
const HE={mau:{ten:'Máu',combo:'2 sát thương lên nhà thám hiểm địch, hồi 2 Máu',lam:[['mat-dich',2],['hoi',2]]},
 sat:{ten:'Sắt',combo:'mọi dị thể của mình +1 Sức, +1 Bền',lam:[['tang-het',1,1]]},
 tinh:{ten:'Tinh thể',combo:'đóng băng dị thể địch mạnh nhất, nó chịu 2 sát thương',lam:[['bang-manh',2]]},
 anh:{ten:'Ảnh',combo:'rút 2 lá',lam:[['rut',2]]}};
const LOAI={di:'Dị thể',ky:'Kỹ thuật',hien:'Hiện tượng',bay:'Bẫy'};
const KW={vo:['Vồ','Đánh được ngay lượt vừa ra.'],canh:['Canh','Địch với tới nó thì phải đánh nó trước.'],bay:['Bay','Đánh được mọi ô, bỏ qua Canh.'],li:['Lì','Chặn lần sát thương đầu tiên.'],hut:['Hút','Gây bao nhiêu sát thương, hồi bấy nhiêu Máu.']};
G.TBC=G.TBC||{};Object.assign(G.TBC,{THE:T,NGUOI,DANG,HE,LOAI,KW});
})(globalThis);
