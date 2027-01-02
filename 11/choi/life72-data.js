// Activity tables. Each row preserves the original sound and reward IDs.
// A slot in this calendar represents one action, not a story scene.
(()=>{
 'use strict';
 const sounds=["Mưa mái tôn","Sắt chạm sắt","Còi tàu","Rì rầm chợ","Tách màn trập","Sóng radio"];
 const tracks=[{"title":"Cúi xuống!","beat":"nhac/783/cui-bed.mp3","vocal":"nhac/783/cui-a.mp3"},{"title":"Xác thiên thần","beat":"nhac/803/xac-intro.mp3"},{"title":"Thần chết không có miệng!","beat":"nhac/783/than-bed.mp3","vocal":"nhac/783/than-a.mp3"},{"title":"Save My Soul!","beat":"nhac/783/save-bed.mp3","vocal":"nhac/783/save-a.mp3"},{"title":"Tết Đến Rồi! ft. BIG GRIMM","beat":"nhac/803/tet-bed.mp3","vocal":"nhac/803/tet-a.mp3"},{"title":"Trốn Khỏi…","beat":"nhac/803/tron-alt.mp3","vocal":"nhac/803/tron-a.mp3"},{"title":"Rắn Đen Freestyle ft. Dacol","beat":"nhac/783/ran-bed.mp3","vocal":"nhac/783/ran-a.mp3"},{"title":"VNDNA ft. Akira","beat":"nhac/783/vndna-bed.mp3","vocal":"nhac/783/vndna-a.mp3"},{"title":"Sao Băng Xé Trời!","beat":"nhac/783/sao-bed.mp3","vocal":"nhac/783/sao-a.mp3"}];
 const labels={clue:'Ghi mẫu',bond:'Phối hợp',cash:'Làm thêm',art:'Thử kỹ thuật'};
 function row([name,place,task,face,rules]){
   return {name,place,task,face,scenes:rules.map(pair=>({
     text:task+' · Chọn cách thực hiện.',
     choices:pair.map(([kind,sound])=>({
       label:labels[kind],kind,sound,
       result:task+' · '+labels[kind]+' cùng '+name+'.',
       gift:task+' · '+sounds[sound]
     }))
   }))};
 }
 const heroes=[
  ["QUÁI! lêDUY","Phòng thu Xuân Về","Thu âm","portraits1421/duy.webp?v=1421",[[["clue",5],["art",0]],[["bond",3],["art",2]]]],
  ["Khứa Dũng","Tiệm rửa phim","Chụp bìa","portraits1421/dung.webp?v=1421",[[["clue",4],["art",0]],[["bond",4],["cash",3]]]],
  ["Phương Linh","Sạp đá Chợ Đêm","Mài đá","portraits1421/linh.webp?v=1421",[[["clue",5],["cash",1]],[["bond",2],["art",0]]]],
  ["Thiện Tori","Lớp học Chợ Mù","Phụ đứng lớp","portraits1421/thien.webp?v=1421",[[["clue",3],["bond",3]],[["art",1],["cash",0]]]],
  ["Lâm Di Khang","Phòng mẫu Cống Ngầm","Soi mẫu","portraits1421/khang.webp?v=1421",[[["clue",3],["art",4]],[["bond",1],["cash",2]]]],
  ["Dacol","Chân cầu Quận 222","Freestyle","portraits1421/dacol.webp?v=1421",[[["clue",1],["art",2]],[["bond",3],["cash",4]]]]
  ,["Bé Hồng","Sạp cuối Chợ Mù","Chừa ghế","portraits1421/hong.webp?v=1421",[[["bond",0],["clue",3]],[["bond",3],["art",0]]]],
  ["BRINGHEAVENTOYOU","Sân khấu Phỉ Thúy","Ráp bè","portraits1421/heaven.webp?v=1421",[[["bond",5],["art",1]],[["bond",0],["clue",5]]]]
 ,["An & U Nhi","Trụ sở XUÂNVỀ","Dựng cảnh theo lá bài","portraits1421/u-nhi.webp?v=1421",[[["art",4],["clue",5]],[["bond",2],["art",0]]]],
  ["Giấc Mơ Có Thật","Bến tàu","Canh sao rơi","portraits1421/dream.webp?v=1421",[[["clue",2],["art",5]],[["bond",0],["clue",1]]]]
 ].map(row);
 const jobs=[
  ["Cô Tư","Cơm tấm Cô Tư","Phụ quán","assets/ghost/npc0.webp",[[["cash",3],["bond",1]],[["clue",5],["cash",0]]]],
  ["Anh Hải","Bãi giữ xe","Giữ xe","assets/npc-hai.webp",[[["cash",1],["bond",3]],[["clue",4],["cash",0]]]],
  ["Vy Sửa Xe","Hẻm Cơ Khí","Sửa xe","assets/npc-vy.webp",[[["cash",1],["art",1]],[["clue",2],["cash",1]]]],
  ["Dì Sen","Sạp vải Chợ Đêm","Bán hàng","assets/npc-sen.webp",[[["cash",0],["art",4]],[["clue",3],["cash",5]]]],
  ["Bình Gác Đêm","Bến Hàng","Bốc hàng","assets/npc-binh.webp",[[["cash",2],["art",2]],[["clue",1],["cash",3]]]]
 ].map(row);
 const locals=[
  ["Tín Radio","Đài 444","Dò sóng","assets/npc-tin.webp",[[["bond",0],["clue",5]],[["clue",5],["art",5]]]],
  ["Chú Bảy","Đầu hẻm","Đi một vòng","assets/npc-bay.webp",[[["clue",2],["bond",3]],[["clue",4],["bond",2]]]],
  ["Bé Mi","Xe bánh mì","Chơi ô ăn quan","assets/ghost/npc3.webp",[[["clue",0],["bond",3]],[["art",1],["bond",3]]]],
  ["Ông Băng","Sạp băng cũ","Tua băng","assets/ghost/npc4.webp",[[["bond",1],["clue",5]],[["clue",5],["art",2]]]],
  ["Dì Hạnh","Hè phố Rỉ Sét","Quét hẻm","assets/ghost/npc5.webp",[[["clue",0],["bond",3]],[["clue",1],["art",0]]]],
  ["Mai Kính Gỉ","Quán ốc khuya","Đấu khẩu","assets/npc-mai.webp",[[["clue",3],["bond",3]],[["clue",4],["bond",1]]]],
  ["Minh Lưu Trữ","Kho hồ sơ","Lục hồ sơ","assets/npc-minh.webp",[[["clue",5],["bond",0]],[["clue",4],["art",4]]]]
 ].map(row);
 const errands=[
  {"id":"photo","retired":true,"title":"Chụp quái vật","kind":"hero","index":1,"choice":"art","sound":4,"place":"Hẻm Rỉ Sét","bg":"ban71/z0a","sprite":"motion/dung-idle","ask":"Khóa nét rồi chụp đủ 3 ảnh.","gift":"Cuộn phim ba dị thể","result":"Đã chụp đủ 3 ảnh."},
  {"id":"mine","title":"Đào tiêu bản","kind":"hero","index":2,"choice":"clue","sound":1,"place":"Cống ngầm B3","bg":"ban71/z1a","sprite":"motion/linh-idle","ask":"Tìm tiêu bản trước khi hết nhát cuốc.","gift":"Dấu đá B3","result":"Đã tìm thấy tiêu bản."},
  {"id":"rice","title":"Giao cơm","kind":"job","index":0,"choice":"cash","sound":3,"place":"Quán cơm tấm","bg":"tape/dawn","sprite":"saigon444/npc/co-tu","ask":"Giao cơm đến đủ các điểm.","gift":"Phiếu cơm thêm trứng","result":"Đã giao đủ các phần cơm."},
  {"id":"leaf","title":"Phát tờ rơi","kind":"job","index":3,"choice":"bond","sound":3,"place":"Chợ Đêm","bg":"ban71/z2a","sprite":"npc-sen","ask":"Đưa đúng tờ rơi cho từng khách.","gift":"Tờ rơi Chợ Đêm","result":"Đã phát hết tờ rơi."}
 ];
 globalThis.Q72Days={heroes,jobs,locals,tracks,sounds,errands};
})();
