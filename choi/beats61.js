// Ngày thứ 29 · Một cuộc gặp tự nguyện sau khi dọn ải.
// Thứ tự [tuần][cuộc gặp][lựa chọn] dùng lại trong nhật ký chuyến sau.
(() => {
  'use strict';
  const act = (label, reply, echo, effect) => ({label, reply, echo, effect});
  const beat = (kind, who, line, ...actions) => ({kind, who, line, actions});
  window.BEATS61 = [
    // 1 · Từ tiệm rửa hình xuống bến
    [
      beat('person', 'Bé Tí', 'Anh quay phim ơi, con cá trong cục pin của anh nó đói kìa.',
        act('Thả hột xôi', 'Nó đớp cái bụp. Cục pin nhảy lên một nấc. Tí chìa tay xin lại miếng lá chuối.', 'Trên vạch pin còn dính hột nếp.', 'charge'),
        act('Bật máy nghe', 'Con cá há miệng. Tiếng chìa khóa rớt ở tiệm rửa hình vang lên hai lần.', 'Lần thứ hai nghe cả tiếng Duy giật mình.', 'scan')),
      beat('event', 'Tờ hình ướt', 'Ảnh chụp ba đứa ngồi trên đò. Phía sau còn thấy cái yên xe rách ngoài đời.',
        act('Lật tấm hình', 'Dũng nhận ra nét bút của mình. “Lùi chút. Chừa chỗ cho tao.”', 'Cả ba đứng xích vô, theo thói quen.', 'guard'),
        act('Đưa lên đèn', 'Trong miếng kiếng xe, Mắt Xanh mở trừng trừng. Linh úp tờ hình xuống.', 'Có một đốm xanh xuyên qua giấy.', 'scan')),
      beat('beast', 'Ma Lon', 'Tụi bây tắt tiếng mưa rồi hả? Tui hứng cả lon mà hổng nghe gì hết.',
        act('Vặn tiếng lên', 'Ào một cái. Dũng la bài hãi. Nãy giờ ảnh đứng ngay dưới máng xối.', 'Dũng đi tới đâu, giày kêu tới đó.', 'heal'),
        act('Gõ vô thành lon', 'Cốc. Nước trong lon nhảy lên một ô vuông. Dũng gõ thêm, nó lên thêm một ô.', 'Mấy ô nước dính vô thanh pin.', 'charge'))
    ],
    // 2 · Mười bốn khách đò
    [
      beat('person', 'Tín Radio', 'Loa đám cưới trên xe bồn hát lớn quá. Ông nghe được chữ nào hông?',
        act('Chờ ca sĩ lấy hơi', 'Lọc xong rồi. Có người trong xe hỏi “Má ngồi dịch vô chút được hông?”', 'Nghe có tiếng nhích cái ghế nhựa.', 'scan'),
        act('Gõ ba tiếng', 'Cộc, cộc. Hụt một tiếng. Cả đám ghé sát loa thì bên kia gõ cái rầm.', 'Tín cười, xoa lỗ tai đỏ chót.', 'charge')),
      beat('event', 'Dép trên rào', 'Mười bốn đôi. Một chiếc dép trẻ con vừa sút quai, sắp rớt xuống kênh.',
        act('Lấy dây buộc', 'Linh xé một sợi từ áo mưa. Dũng kéo thử. Chắc rồi.', 'Trên rào có cái nơ thắt hơi lệch.', 'guard'),
        act('Tìm chiếc cùng đôi', 'Hai đế dép vẽ hai nửa con cá. Úp lại mới thấy nó đang cười.', 'Linh lấy ngón tay đồ theo cái miệng cá.', 'heal')),
      beat('beast', 'Ghẹ Mắt Đèn', 'Sáu cái xe dưới kênh. Tui rọi đèn, có mỗi một cái xe chịu chớp lại.',
        act('Mượn đèn soi kính', 'Trên cửa kính mờ hơi người có ngón tay từ bên trong vẽ một mũi tên.', 'Mũi tên chỉ về phía gầm cầu.', 'scan'),
        act('Ra hiệu tắt đèn', 'Trong tối nghe rõ tiếng thắng rít. Ghẹ kẹp áo kéo Dũng né qua một bên.', 'Tà áo Dũng còn in dấu hai cái càng.', 'guard'))
    ],
    // 3 · Mặt B. Chỉ đổi câu mở đầu sau cảnh sân chung cư.
    [
      {...beat('person', 'Tín Radio', 'Cả tầng lầu kêu “Má ơi” bằng giọng Duy. Có chỗ nào trên băng còn nghe ra từng người hông?',
        act('Nghe bên tai trái', 'Dưới tiếng Duy có người đang dỗ con. “Má đây. Má cột lại cái tóc cho.”', 'Tín gạch một vạch ở đầu tiếng ru.', 'scan'),
        act('Ngồi nghe với Tín', 'Tín chia đôi tai nghe. Hai đứa cứ ngồi vậy đến khi máy nhả băng.', 'Bên tai trái vẫn còn hơi ấm.', 'heal')),
        afterIncident:'Tui định cắt chỗ Duy còn đánh sau khi quái đã ngã. Ổng xin tui để nguyên.'},
      {...beat('event', 'Băng mặt B', 'Băng mắc trong máy. Một con thiêu thân đậu ngay chỗ dải phim sắp đứt.',
        act('Nối bằng băng keo', 'Dũng đưa tay che đèn. Con thiêu thân đợi anh dán xong mới bay đi.', 'Đoạn nối chạy qua đầu từ nghe khực một tiếng.', 'guard'),
        act('Xoay bằng bút chì', 'Một giọng con gái đếm nhịp. Tới bốn, cô cố tình bỏ trống. Loa tự đếm giùm.', 'Cây bút chì quay thêm đúng một vòng.', 'charge')),
        afterIncident:'Dũng tua tới khúc sân chung cư im tiếng. Máy kẹt. Dải băng mỏng dính căng lên.'},
      {...beat('beast', 'Ốc Mặt Người', 'Tui giữ được một tiếng trên cầu thang. Nghe coi có phải giọng cậu hông?',
        act('Áp tai vô vỏ', '“Anh đóng cửa giùm em.” Duy lắc đầu. “Giọng tui. Nhưng nhà tui đâu có cửa sắt.”', 'Có tiếng cửa sắt kéo từ bên trong vỏ.', 'scan'),
        act('Chờ nó nói hết', 'Ốc ngập ngừng. “Tui sợ mở ra rồi, lần sau muốn nghe lại thì hết.” Linh gật đầu.', 'Ốc thôi rụt cổ vào trong.', 'heal')),
        afterIncident:'Tui giữ được một tiếng trước lúc cái sân im bặt. Muốn nghe hông?'}
    ],
    // 4 · Người nhận máy
    [
      beat('person', 'Tín Radio', 'Tui quay thử một ca được. Tới giờ lên đài ai cầm giùm tui?',
        act('Thử chuyền máy', 'Dũng đỡ lấy. Hình rung dữ dội, nhưng tiếng rao ngoài hẻm vẫn liền một mạch.', 'Hai bàn tay cùng lọt vô một khung hình.', 'charge'),
        act('Hỏi giờ Tín nghỉ', '“Chín giờ nha. Chín giờ rưỡi có đá banh.” Tín lấy bút khoanh đúng nửa tiếng.', 'Tờ lịch có thêm một trận banh.', 'heal')),
      beat('event', 'Sổ nhận ca', 'Một người ký tên rồi lấy móng tay cào mực. Giấy sắp thủng tới trang sau.',
        act('Đưa cục gôm', '“Cho tui sửa lại. Tối phải coi con, sáng tui quay được.” Dũng lật sang trang sạch.', 'Dòng chữ mới nằm ngay hàng buổi sáng.', 'guard'),
        act('Lấy tờ khác', 'Người đó gấp tờ cũ làm tư. “Để tui về hỏi con tui có muốn quay chung hông.”', 'Tờ giấy kêu sột soạt trong túi áo.', 'scan')),
      beat('beast', 'Ma Áo Mưa', 'Tui cầm máy được hông? Tay áo bên trái còn nguyên đó.',
        act('Chỉnh dây đeo', 'Lần đầu ống kính chĩa vô rốn. Lần sau thấy cả con hẻm đi làm về.', 'Máy lắc nhẹ theo gió lùa vô tay áo.', 'guard'),
        act('Hỏi muốn quay gì', '“Mặt trong cái dù. Mưa nhỏ quay nghe khác mưa lớn dữ lắm.” Dũng đưa luôn cái mic.', 'Trong tai nghe, mưa vừa đổi nhịp.', 'charge'))
    ]
  ];
})();
