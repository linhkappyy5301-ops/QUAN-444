// The same catalogue drives street frontage, purchase validation, advice and
// battle stats. A plan is a suggestion. It never spends or changes an existing lot.
(()=>{
 'use strict';
 const local=[
  [['kitchen','Bếp khuya','bep-than','+1% máu cả đội'],['ink','Tiệm xăm','nha-pho','+1% công cả đội']],
  [['radio','Trạm vô tuyến','nha-pho','+4% tầm đánh của dân'],['supply','Kho tiếp tế','thung-dau','+4% hồi từ hộp máu']],
  [['rescue','Nhà cứu đò','chot-bao-ve','Hồi 1% máu khi qua ải'],['cannon','Ụ pháo','thung-dau','+4% sát thương của dân']],
  [['clinic','Trạm y tế','nha-pho','+1% máu cả đội'],['bunker','Hầm trú','chot-bao-ve','Giảm 0,6% sát thương nhận']],
  [['blade','Lò rèn','sua-xe','+1% công cả đội'],['steel','Xưởng giáp','bai-xe','Giảm 0,6% sát thương nhận']]
 ];
 const services=local.map((row,z)=>[
   ['night','Cà phê đêm','oc','Hồi thêm 0,2 EN/giây'],
   ['patrol','Trạm dân phòng','chot-bao-ve','Giảm 0,4% sát thương nhận'],...row
  ].map(([id,name,art,desc])=>Object.freeze({id,name,art,desc,cost:[360,540,850,420,480][z]})));
 const plan=(name,desc,rows)=>Object.freeze({name,desc,targets:rows.map((r,z)=>r.map(i=>services[z][i].id))});
 const plans=[
  plan('Thành phố không ngủ','Ra chiêu liên tục. Mỗi khu mở 2–3 quán cà phê.',[[0,0,3],[0,0,0],[0,0,2],[0,0,2],[0,0,3]]),
  plan('Cơ động 444','Dựng trạm, che chắn cho đội. Thuê người ở Chốt gác.',[[1,1,2],[1,1,2],[1,1,3],[1,1,3],[1,1,3]]),
  plan('Phố tiếp tế','Bếp, kho và trạm y tế giữ sức qua nhiều ải.',[[2,2,3],[3,3,2],[2,2,3],[2,2,3],[2,2,3]])
 ];
 function effects(p={}){
  return {hp:((p.kitchen||0)+(p.clinic||0))/100,atk:((p.ink||0)+(p.blade||0))/100,
   regen:(p.night||0)/5,armor:((p.patrol||0)*4+((p.bunker||0)+(p.steel||0))*6)/1000,
   reach:1+(p.radio||0)*.04,aid:1+(p.supply||0)*.04,rescue:(p.rescue||0)/100,
   fire:1+(p.cannon||0)*.04};
 }
 globalThis.QGoi144={services,plans,effects};
})();
