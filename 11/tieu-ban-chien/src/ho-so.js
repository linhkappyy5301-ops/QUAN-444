/* ĐẤU Ủ DỊ THỂ · phần sinh học của hồ sơ. Giữ nguyên id, tên, hệ, giá, tranh ở the.js; file này chỉ thêm cách ủ.
   Mọi con số là SỐ THỬ. Mã hồ sơ (TBC-…) là mã tạm của bản thử, không phải mã thật của game. */
(G=>{'use strict';const {THE}=G.TBC;
// vai trò: con này tự đánh ai, và TẶNG gì cho con kề bên. [tên, lời, tốc độ, quà]
const VAI={
 chan:['Chắn','Địch phải đánh nó trước.',1,'+2 Bền'],
 vo:['Vồ','Nhanh nhất, cắn con yếu nhất.',4,'đòn đầu +2'],
 xa:['Xa','Bắn con mạnh nhất.',3,'+1 Nộ'],
 lu:['Lũ','Cắn hai phát, mỗi phát nửa Sức.',3,'+1 Sức'],
 do_:['Đỡ','Vá con bị thương.',2,'+1 Sức, +1 Bền']};
// bản năng: chỉ có khi đã CHÍN. Mỗi câu một ý, để trên bài không quá hai dòng.
const NANG={
 li:['Lì','chặn đòn đầu.'],hut:['Hút','đánh là hồi máu.'],gai:['Gai','ai cắn nó mất 1.'],lanh:['Lạnh','địch trúng đòn lỡ nhịp.'],
 no:['Nổ','chết gây 2 sát thương.'],sinh:['Sinh','chết đẻ con 2/2.'],ren:['Rèn','con kề +2 Bền.'],loa:['Loa','cả đàn +1 Sức.'],
 an:['Ăn xác','có con chết: +1/+1.'],nuot:['Nuốt','xổng ra nuốt một con non.'],bay:['Bay','bỏ qua Chắn.'],bong:['Bóng','Sức bằng con mạnh nhất.'],dap:['Đập băng','gấp đôi lên con lạnh.']};
const H=(id,vai,u,...nang)=>Object.assign(THE[id],{vai,u,nang});
H('ma-lon','lu',1,'li');H('pounce','vo',1);H('rac81','chan',1,'sinh');H('foe-kim','xa',2,'gai');H('cua-kim-sat','chan',2,'gai');H('ren81','do_',2,'ren');H('foe-mai','chan',3,'li');H('xe-may-quy','vo',3,'li');H('ho-kim-giay','vo',3,'bay');
H('banh-mi-rang','lu',1);H('hut81','vo',2,'hut');H('foe-vo','vo',1);H('ret','lu',2,'no');H('hoa','chan',3,'an');H('boss','vo',4,'nuot');H('com-suon-quy','do_',2,'hut');
H('dieu81','vo',1,'bay');H('foe-nhieu','chan',1,'lanh');H('loc','xa',2,'lanh');H('guong','vo',2,'dap');H('tre','xa',2,'dap');H('ma-ao-mua','do_',3,'lanh');H('tay-troi','xa',3,'bay','lanh');
H('bao','do_',1,'sinh');H('bat','xa',1,'bay');H('cot','chan',2,'sinh');H('loa81','do_',2,'loa');H('song','do_',1,'li');H('meo','vo',2,'bong');H('nhan','xa',3,'loa');
H('nv-duy','vo',3,'hut');H('nv-linh','xa',3,'lanh');H('nv-dung','do_',3,'loa');
// [Sức, Bền] lúc CHÍN, đã cân bằng máy đấu máy cho luật ủ. Non thì còn một nửa.
const SO={"ma-lon":[1,9],"pounce":[3,11],"rac81":[3,11],"foe-kim":[2,12],"cua-kim-sat":[3,15],"ren81":[3,14],"foe-mai":[4,20],"xe-may-quy":[6,15],"banh-mi-rang":[3,10],"hut81":[2,12],"foe-vo":[3,10],"ret":[5,11],"hoa":[3,14],"boss":[6,17],"dieu81":[2,11],"foe-nhieu":[1,14],"loc":[2,15],"guong":[3,17],"tre":[4,15],"ma-ao-mua":[7,21],"bao":[2,12],"bat":[3,13],"cot":[4,15],"loa81":[4,16],"song":[3,12],"meo":[3,15],"nhan":[6,19],"ho-kim-giay":[4,15],"com-suon-quy":[3,15],"tay-troi":[5,15],"nv-duy":[6,15],"nv-linh":[4,17],"nv-dung":[4,15]};
for(const id in SO)[THE[id].suc,THE[id].ben]=SO[id];
// can thiệp: lam = danh sách phép; dich = minh (con mình) | dich (con địch) | null; pha = là phá rối, bảo hộ của địch chặn được
const K=(id,phi,dich,pha,chu,...lam)=>Object.assign(THE[id],{phi,dich,pha,chu,lam});
K('va-ton',1,'minh',0,'Một con mình +3 Bền.',['ben',3]);
K('pha-gi',2,null,0,'Gỡ Bảo hộ địch. Bể địch thành dịch Sắt.',['go'],['dichdich','sat']);
K('mai-sap',2,null,0,'Chặn một lần phá. Con chín nhất của địch −1 chín.',['bao'],['>cham',1]);
K('xe-thit',1,'minh',0,'Mất 1 Ổn định. Một con mình +2 chín.',['mat',1],['chin',2]);
K('doi-mau',1,null,0,'Mất 1 Ổn định, rút 2 lá.',['mat',1],['rut',2]);
K('quet-ngang',4,null,1,'Cả bể địch −1 chín.',['cham-het',1]);
K('rang-cong',2,null,0,'Chặn một lần phá. Địch mất 1 Ổn định.',['bao'],['>mat',1]);
K('dem-ri-mau',2,null,0,'Vòng này mọi con +2 Sức, −1 Bền.',['hien']);
K('ten-lanh',1,'dich',1,'Một con địch bị lạnh: −1 chín, lỡ nhịp đầu.',['lanh']);
K('vo-vun',2,'dich',1,'Một con địch −2 Bền. Đang lạnh thì −4.',['vo',2]);
K('man-thach-anh',2,'minh',0,'Che một con mình: không bị phá, chặn đòn đầu.',['che']);
K('con-gia',4,null,1,'Làm lạnh cả bể địch.',['lanh-het']);
K('kinh-bang',2,null,0,'Chặn một lần phá. Con mạnh nhất của địch bị lạnh.',['bao'],['>lanh']);
K('mua-pha-le',2,null,0,'Hai bể thành Tinh thể. Con lạnh −2 Bền.',['hien']);
K('phong-to',2,'minh',0,'Một con mình +2 Sức, +1 Bền.',['suc',2],['ben',1]);
K('rua-anh',2,null,0,'Rút 2 lá.',['rut',2]);
K('chay-sang',2,'dich',1,'Đẩy một con địch sang ống bên phải nó.',['dao']);
K('chup-chong',3,'minh',0,'Chép một con mình sang ống trống.',['sao']);
K('den-chop',2,null,0,'Chặn một lần phá, rút 1 lá.',['bao'],['rut',1]);
K('phong-toi',2,null,0,'Vòng này mọi con +1 chín.',['hien']);
let stt=0;for(const id in THE){const t=THE[id];t.id=id;t.ma='TBC-'+String(++stt).padStart(3,'0');t.luat=3;t.don=!!t.nguoi;if(t.loai==='di'){t.chu=t.nang.map(k=>NANG[k][0]+': '+NANG[k][1]).join(' ')}for(const k of ['kw','ra','chet','khi','cuoi','moi'])delete t[k]}
// tuyệt chiêu theo vai: chỉ con đã CHÍN, đủ Nộ, mỗi con một lần mỗi vòng. [tên, chọn ai, lời]
const TUYET={
 chan:['Dựng Khiên',null,'Cả đàn chặn được một đòn.'],
 vo:['Vồ Mồi','dich','Cắn một con, gấp đôi Sức, bỏ qua Chắn.'],
 xa:['Xuyên Hàng','dich','Đủ Sức lên một con, nửa Sức lên các con kia.'],
 lu:['Tràn Bầy',null,'Cả đàn địch chịu nửa Sức + 1.'],
 do_:['Cấp Cứu','minh','Một con mình đầy Bền lại, +2 Sức.']};
const LOAI={di:'Dị thể',ky:'Vật chất',hien:'Hiện tượng',bay:'Bảo hộ'};
const HE={mau:{ten:'Máu',bien:'hut'},sat:{ten:'Sắt',bien:'li'},tinh:{ten:'Tinh thể',bien:'lanh'},anh:{ten:'Ảnh',bien:'bay'}},KHAC={sat:'mau',mau:'tinh',tinh:'anh',anh:'sat'};
const NGUOI={
 duy:{ten:'QUÁI! lêDUY',he:'mau',moc:'Máu',can:5,canMoc:'Mất Ổn định hoặc con mình chết: +1',chieu:{ten:'Cắn Răng',phi:0,dich:'minh',chu:'Mất 1 Ổn định. Một con mình +1 chín, +1 Sức.',lam:[['mat',1],['chin',1],['suc',1]]},xuat:{ten:'Trảo Huyết',dich:'dich',chu:'Quái cào một con: 3 sát thương.'},dang:['quai','qua-tai']},
 linh:{ten:'Phương Linh',he:'tinh',moc:'Sương',can:3,canMoc:'Làm lạnh một con: +1',chieu:{ten:'Thạch Anh',phi:1,dich:'dich',pha:1,chu:'Làm lạnh một con địch.',lam:[['lanh']]},xuat:{ten:'Tên Thạch Anh',dich:'dich',chu:'Một con địch mất 1 Bền, lỡ nhịp này.'},dang:['tien-nu','phuong-hoang']},
 dung:{ten:'Khứa Dũng',he:'anh',moc:'Hồ sơ',can:5,canMoc:'Loài mới xuất hiện: +1',chieu:{ten:'Bấm Máy',phi:0,dich:'minh',chu:'Rút 1 lá. Một con mình +2 Bền.',lam:[['rut',1],['ben',2]]},xuat:{ten:'Bắt Khoảnh Khắc',dich:'minh',chu:'Một con mình đầy Nộ, +1 Sức.'},dang:['tho-san','rong']}};
const DANG={
 quai:{ten:'Hóa Quái',phi:0,chu:'Vòng này Quái nhảy vào sân: 4 Sức, 12 Bền.',lam:[['vao',4,12]]},
 'qua-tai':{ten:'Quá Tải',phi:0,skin:'duy:qua-tai',chu:'Mất 1 Ổn định. Vào sân: 6 Sức, 9 Bền, chết thì Nổ.',lam:[['mat',1],['vao',6,9,'no']]},
 'tien-nu':{ten:'Tiên Nữ F',phi:0,chu:'Làm lạnh cả bể địch, che cả bể mình.',lam:[['lanh-het'],['che-het']]},
 'phuong-hoang':{ten:'Dạng Lửa',phi:0,skin:'linh:hoa',chu:'Con địch lạnh −4 Bền. Cả bể mình +1 Sức.',lam:[['dot',4],['suc-het',1]]},
 'tho-san':{ten:'Thợ Săn Khung Hình',phi:0,chu:'Cả bể mình +1 chín. Rút 2 lá.',lam:[['chin-het',1],['rut',2]]},
 rong:{ten:'Dạng Rồng',phi:0,skin:'dung:long',chu:'Cả bể mình +2 Sức, +1 Bền.',lam:[['suc-het',2],['ben-het',1]]}};
for(const n in NGUOI)for(const d of NGUOI[n].dang)Object.assign(DANG[d],{id:d,nguoi:n});
Object.assign(G.TBC,{VAI,NANG,TUYET,LOAI,HE,KHAC,NGUOI,DANG});
})(globalThis);
