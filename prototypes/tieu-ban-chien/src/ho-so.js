/* ĐẤU Ủ DỊ THỂ · phần sinh học của hồ sơ. Giữ nguyên id, tên, hệ, giá, tranh ở the.js; file này chỉ thêm cách ủ.
   Mọi con số là SỐ THỬ. Mã hồ sơ (TBC-…) là mã tạm của bản thử, không phải mã thật của game. */
(G=>{'use strict';const {THE}=G.TBC;
// vai trò: quyết định con này tự đánh ai khi xổng. [tên, lời, tốc độ]
const VAI={
 chan:['Chắn','Đứng ra hứng đòn. Địch phải đánh nó trước.',1],
 vo:['Vồ','Ra tay sớm nhất, nhắm con ít Bền nhất.',4],
 xa:['Xa','Bắn con mạnh nhất, đứng cạnh Chắn thì được che.',3],
 lu:['Lũ','Đánh hai phát, mỗi phát nửa Sức.',3],
 do_:['Đỡ','Con kề bên +1 Sức. Trong trận thì vá con bị thương.',2]};
// bản năng: chỉ có khi đã CHÍN
const NANG={
 li:['Lì','Chặn đòn đầu tiên.'],hut:['Hút','Đánh bao nhiêu hồi bấy nhiêu.'],gai:['Gai','Ai lại gần đánh nó thì chịu 1.'],lanh:['Lạnh','Con bị nó đánh lỡ một nhịp.'],
 no:['Nổ','Lúc chết gây 2 sát thương lên con gần nhất.'],sinh:['Sinh','Lúc chết để lại một con 2/2.'],ren:['Rèn','Con kề bên +2 Bền.'],loa:['Loa','Cả đàn +1 Sức.'],
 an:['Ăn xác','Mỗi con khác chết: +1 Sức, +1 Bền.'],nuot:['Nuốt','Lúc xổng: nuốt con còn non yếu nhất bên địch.'],bay:['Bay','Bỏ qua Chắn.'],bong:['Bóng','Lúc xổng: Sức bằng con mạnh nhất trên sân.'],dap:['Đập băng','Gấp đôi sát thương lên con đang lạnh.']};
const H=(id,vai,u,...nang)=>Object.assign(THE[id],{vai,u,nang});
H('ma-lon','lu',1,'li');H('pounce','vo',1);H('rac81','chan',1,'sinh');H('foe-kim','xa',2,'gai');H('cua-kim-sat','chan',2,'gai');H('ren81','do_',2,'ren');H('foe-mai','chan',3,'li');H('xe-may-quy','vo',3,'li');H('ho-kim-giay','vo',3,'bay');
H('banh-mi-rang','lu',1);H('hut81','vo',2,'hut');H('foe-vo','vo',1);H('ret','lu',2,'no');H('hoa','chan',3,'an');H('boss','vo',4,'nuot');H('com-suon-quy','do_',2,'hut');
H('dieu81','vo',1,'bay');H('foe-nhieu','chan',1,'lanh');H('loc','xa',2,'lanh');H('guong','vo',2,'dap');H('tre','xa',2,'dap');H('ma-ao-mua','do_',3,'lanh');H('tay-troi','xa',3,'bay','lanh');
H('bao','do_',1,'sinh');H('bat','xa',1,'bay');H('cot','chan',2,'sinh');H('loa81','do_',2,'loa');H('song','do_',1,'li');H('meo','vo',2,'bong');H('nhan','xa',3,'loa');
H('nv-duy','vo',3,'hut');H('nv-linh','xa',3,'lanh');H('nv-dung','do_',3,'loa');
// [Sức, Bền] lúc CHÍN, đã cân bằng máy đấu máy cho luật ủ. Non thì còn một nửa.
const SO={"ma-lon":[1,6],"pounce":[3,7],"rac81":[3,7],"foe-kim":[2,8],"cua-kim-sat":[3,10],"ren81":[3,9],"foe-mai":[4,13],"xe-may-quy":[6,10],"banh-mi-rang":[3,7],"hut81":[2,8],"foe-vo":[3,7],"ret":[5,8],"hoa":[3,9],"boss":[6,11],"dieu81":[2,7],"foe-nhieu":[1,9],"loc":[2,10],"guong":[3,11],"tre":[4,10],"ma-ao-mua":[6,14],"bao":[2,7],"bat":[3,8],"cot":[4,9],"loa81":[4,10],"song":[3,8],"meo":[3,10],"nhan":[6,12],"ho-kim-giay":[4,10],"com-suon-quy":[3,10],"tay-troi":[5,10],"nv-duy":[6,10],"nv-linh":[4,11],"nv-dung":[4,10]};
for(const id in SO)[THE[id].suc,THE[id].ben]=SO[id];
// can thiệp: lam = danh sách phép; dich = minh (con mình) | dich (con địch) | null; pha = là phá rối, bảo hộ của địch chặn được
const K=(id,phi,dich,pha,chu,...lam)=>Object.assign(THE[id],{phi,dich,pha,chu,lam});
K('va-ton',1,'minh',0,'Một con mình +3 Bền.',['ben',3]);
K('pha-gi',2,null,0,'Gỡ bảo hộ của địch, đổi dịch bể địch thành Sắt.',['go'],['dichdich','sat']);
K('mai-sap',2,null,0,'Chặn lần phá rối kế tiếp. Con chín nhất của kẻ phá chậm 1.',['bao'],['>cham',1]);
K('xe-thit',1,'minh',0,'Mất 1 Ổn định. Một con mình chín thêm 2.',['mat',1],['chin',2]);
K('doi-mau',1,null,0,'Mất 1 Ổn định, rút 2 hồ sơ.',['mat',1],['rut',2]);
K('quet-ngang',4,null,1,'Khuấy bể địch: mọi con chậm chín 1.',['cham-het',1]);
K('rang-cong',2,null,0,'Chặn lần phá rối kế tiếp. Kẻ phá mất 1 Ổn định.',['bao'],['>mat',1]);
K('dem-ri-mau',2,null,0,'Vòng này: mọi con hai bên +2 Sức, −1 Bền.',['hien']);
K('ten-lanh',1,'dich',1,'Làm lạnh một con địch: chín chậm 1, xổng ra lỡ nhịp đầu.',['lanh']);
K('vo-vun',2,'dich',1,'Một con địch −2 Bền. Đang lạnh thì −4.',['vo',2]);
K('man-thach-anh',2,'minh',0,'Che một con mình: miễn phá rối, chặn đòn đầu.',['che']);
K('con-gia',4,null,1,'Làm lạnh mọi con địch.',['lanh-het']);
K('kinh-bang',2,null,0,'Chặn lần phá rối kế tiếp. Con mạnh nhất của kẻ phá bị lạnh.',['bao'],['>lanh']);
K('mua-pha-le',2,null,0,'Vòng này: hai bể thành dịch Tinh thể, con đang lạnh −2 Bền.',['hien']);
K('phong-to',2,'minh',0,'Một con mình +2 Sức, +1 Bền.',['suc',2],['ben',1]);
K('rua-anh',2,null,0,'Rút 2 hồ sơ.',['rut',2]);
K('chay-sang',2,'dich',1,'Đổi chỗ con địch này với ống bên phải nó, phá thế đứng.',['dao']);
K('chup-chong',3,'minh',0,'Thêm một bản sao còn non của một con mình vào ống trống.',['sao']);
K('den-chop',2,null,0,'Chặn lần phá rối kế tiếp, mình rút 1.',['bao'],['rut',1]);
K('phong-toi',2,null,0,'Vòng này: mọi con hai bên chín thêm 1.',['hien']);
let stt=0;for(const id in THE){const t=THE[id];t.id=id;t.ma='TBC-'+String(++stt).padStart(3,'0');t.luat=2;t.don=!!t.nguoi;if(t.loai==='di'){t.chu=t.nang.map(k=>NANG[k][0]+': '+NANG[k][1]).join(' ')}for(const k of ['kw','ra','chet','khi','cuoi','moi'])delete t[k]}
// tuyệt chiêu theo vai: chỉ con đã CHÍN, đủ Nộ, mỗi con một lần mỗi vòng. [tên, chọn ai, lời]
const TUYET={
 chan:['Dựng Khiên',null,'Cả đàn mình chặn được một đòn.'],
 vo:['Vồ Mồi','dich','Lao vào một con, gấp đôi Sức, bỏ qua Chắn.'],
 xa:['Xuyên Hàng','dich','Đủ Sức lên một con, nửa Sức lên các con còn lại.'],
 lu:['Tràn Bầy',null,'Mọi con địch chịu nửa Sức cộng 1.'],
 do_:['Cấp Cứu','minh','Một con mình hồi đầy Bền, +2 Sức.']};
const LOAI={di:'Dị thể',ky:'Vật chất',hien:'Hiện tượng',bay:'Bảo hộ'};
const HE={mau:{ten:'Máu',bien:'hut'},sat:{ten:'Sắt',bien:'li'},tinh:{ten:'Tinh thể',bien:'lanh'},anh:{ten:'Ảnh',bien:'bay'}},KHAC={sat:'mau',mau:'tinh',tinh:'anh',anh:'sat'};
const NGUOI={
 duy:{ten:'QUÁI! lêDUY',he:'mau',moc:'Máu',can:5,canMoc:'Mất Ổn định hay con mình chết: +1',chieu:{ten:'Cắn Răng',phi:0,dich:'minh',chu:'Mất 1 Ổn định. Một con mình chín thêm 1, +1 Sức.',lam:[['mat',1],['chin',1],['suc',1]]},xuat:{ten:'Trảo Huyết',dich:'dich',chu:'Quái lao vào cào một con: 3 sát thương, bỏ qua Chắn.'},dang:['quai','qua-tai']},
 linh:{ten:'Phương Linh',he:'tinh',moc:'Sương',can:3,canMoc:'Mỗi lần làm lạnh một con: +1',chieu:{ten:'Thạch Anh',phi:1,dich:'dich',pha:1,chu:'Làm lạnh một con địch.',lam:[['lanh']]},xuat:{ten:'Tên Thạch Anh',dich:'dich',chu:'Một con địch chịu 1 sát thương và lỡ nhịp này.'},dang:['tien-nu','phuong-hoang']},
 dung:{ten:'Khứa Dũng',he:'anh',moc:'Hồ sơ',can:5,canMoc:'Mỗi loài mới xuất hiện trong hai bể: +1',chieu:{ten:'Bấm Máy',phi:0,dich:'minh',chu:'Rút 1 hồ sơ. Một con mình +2 Bền.',lam:[['rut',1],['ben',2]]},xuat:{ten:'Bắt Khoảnh Khắc',dich:'minh',chu:'Một con đã chín của mình đầy Nộ và +1 Sức.'},dang:['tho-san','rong']}};
const DANG={
 quai:{ten:'Hóa Quái',phi:0,chu:'Vòng này QUÁI! lêDUY tự nhảy vào sân: 4 Sức, 8 Bền.',lam:[['vao',4,8]]},
 'qua-tai':{ten:'Quá Tải',phi:0,skin:'duy:qua-tai',chu:'Mất 1 Ổn định. Vòng này Duy nhảy vào sân: 6 Sức, 6 Bền, chết thì Nổ.',lam:[['mat',1],['vao',6,6,'no']]},
 'tien-nu':{ten:'Tiên Nữ F',phi:0,chu:'Làm lạnh mọi con địch. Che mọi con mình.',lam:[['lanh-het'],['che-het']]},
 'phuong-hoang':{ten:'Dạng Lửa',phi:0,skin:'linh:hoa',chu:'Con địch đang lạnh −4 Bền. Con mình +1 Sức.',lam:[['dot',4],['suc-het',1]]},
 'tho-san':{ten:'Thợ Săn Khung Hình',phi:0,chu:'Mọi con mình chín thêm 1. Rút 2 hồ sơ.',lam:[['chin-het',1],['rut',2]]},
 rong:{ten:'Dạng Rồng',phi:0,skin:'dung:long',chu:'Mọi con mình +2 Sức, +1 Bền.',lam:[['suc-het',2],['ben-het',1]]}};
for(const n in NGUOI)for(const d of NGUOI[n].dang)Object.assign(DANG[d],{id:d,nguoi:n});
Object.assign(G.TBC,{VAI,NANG,TUYET,LOAI,HE,KHAC,NGUOI,DANG});
})(globalThis);
