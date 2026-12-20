# Quận 444 · Chọn công cụ cho bản thử Ngày thứ 29

**Quyết định ngày 21.12.2026**. Tiếp tục phát triển bản 2.5D hiện có. Giữ Canvas và JavaScript, bản web trên PC và cảm ứng. Chưa có thay đổi trên máy Windows. Các công cụ tác giả được tách khỏi những tệp người chơi tải về.

## Đã đưa vào dự án

Đã chép năm nhóm tài liệu từ [bản cố định của danh mục cộng đồng](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/4a1a306d4edd3b7668012d3f5a2849246ed5be10) vào `.agents/skills/` kèm LICENSE và NOTICE. Có thể đọc trực tiếp khi làm trên nhánh này. Không chạy trình cài đặt, máy chủ ngoài hoặc tác vụ định kỳ. Các tệp không nằm trong gói chơi ngoại tuyến.

| Thư mục | Áp dụng trên nhánh này |
| --- | --- |
| dialogue-systems | Mỗi cảnh có mã ổn định. Tách dữ liệu thoại, điều kiện mở, lưu và cách trình bày. Khi đọc lại chỉ hiển thị. |
| save-systems | Lưu phần tháng dưới n29 có phiên bản trong hồ sơ lịch hiện có. Giữ lịch, băng trước đây, tài khoản và kiểm tra xung đột khi nhiều tab cùng mở. |
| game-feel | Giới hạn xung lực trong một phòng, tôn trọng giảm chuyển động, đóng cảnh khi mất hiển thị, tránh giữ nhân vật bị khóa. |
| game-ui-ux | Cửa sổ thoại dùng được trên bàn phím và cảm ứng. Xác nhận riêng kết phim. Tiêu đề và chữ nhỏ cùng họ chữ có dấu. |
| level-design | Giới hạn cảnh vỡ trận ở một lần. Để thử tiếp tuyến 5 ải bên dưới. |

## Danh sách 19 kho đã lọc

| Thứ tự | Kho nguồn | Tình trạng | Khi nào hữu ích |
| --- | --- | --- | --- |
| 1 | [openai/codex](https://github.com/openai/codex) | Đang dùng | Viết mã, đối chiếu kho, chạy kiểm thử. Không cần cài CLI trên máy người chơi. |
| 2 | [godotengine/godot](https://github.com/godotengine/godot) | Tạm gác | Đổi engine buộc dựng lại cách vẽ, các màn và quy trình lưu. |
| 3 | [bevyengine/bevy](https://github.com/bevyengine/bevy) | Tạm gác | Chưa có nhu cầu viết lại trò chơi bằng Rust. |
| 4 | [phaserjs/phaser](https://github.com/phaserjs/phaser) | Tạm gác | Đã có vòng lặp, nhận phím, cảm ứng và va chạm. |
| 5 | [pixijs/pixijs](https://github.com/pixijs/pixijs) | Chỉ đo thử nếu cần | Khi đo được nghẽn ở khâu vẽ nhiều sprite, so cùng một cảnh Canvas và WebGL trên cùng thiết bị. |
| 6 | [mrdoob/three.js](https://github.com/mrdoob/three.js) | Thử ngoài game khi cần | Nếu cần xoay camera thật, thử một góc phố với mái che và độ sâu. So với ảnh nền tách lớp. |
| 7 | [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | Tạm gác | Dự án hiện dùng JavaScript trực tiếp và Canvas. Chưa dùng React. |
| 8 | [pmndrs/drei](https://github.com/pmndrs/drei) | Tạm gác | Bộ tiện ích gắn với React Three Fiber. |
| 9 | [BabylonJS/Babylon.js](https://github.com/BabylonJS/Babylon.js) | Tạm gác | Chưa có lý do để dựng lại toàn bộ cảnh trong engine 3D. |
| 10 | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | Tạm gác | Blender cần mở ổn định trước. Nếu cần kết nối sau này, kiểm tra mã bên thứ ba và giới hạn quyền truy cập tệp. |
| 11 | [dimforge/rapier](https://github.com/dimforge/rapier) | Tạm gác | Chỉ thử nếu có bài toán va chạm hoặc khớp nối mà mô phỏng sẵn có chưa xử lý được. |
| 12 | [liabru/matter-js](https://github.com/liabru/matter-js) | Tạm gác | Vật thể 2D rơi và nảy chưa phải vấn đề gây lặp ải. |
| 13 | [Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp) | Tạm gác | Chỉ hữu ích nếu dự án thực sự chuyển sang Godot. |
| 14 | [colyseus/colyseus](https://github.com/colyseus/colyseus) | Để sau | Chỉ cần khi có thử nghiệm nhiều người chơi với máy chủ đồng bộ trận. |
| 15 | [pmndrs/zustand](https://github.com/pmndrs/zustand) | Tạm gác | Giữ nguyên nơi lưu trạng thái trong đợt đổi cốt truyện. |
| 16 | [Orama-Interactive/Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | Ứng viên đầu tiên | Sau khi duyệt một dáng người, nếu chọn pixel art, dùng lớp, khung liền trước và sau để so chân, tay, khăn. Nếu chọn vẽ mực độ phân giải cao, dùng bộ vẽ phù hợp trước khi thu nhỏ. |
| 17 | [mapeditor/tiled](https://github.com/mapeditor/tiled) | Ứng viên thứ hai | Thử một lớp đặt điểm xuất hiện, cổng, hướng chạy và khu an toàn. Cần viết bộ đọc JSON riêng trước khi dùng trong game. |
| 18 | [goldfire/howler.js](https://github.com/goldfire/howler.js) | Chờ đo | Nếu phát sinh lỗi phát nhiều lớp nhạc, tiếp tục sau khi khóa máy hoặc nhạc trễ, lập ca tái hiện trước khi thay bộ phát. |
| 19 | [KilledByAPixel/ZzFX](https://github.com/KilledByAPixel/ZzFX) | Chỉ thử âm báo | Có thể thử tiếng nút bấm trong bản riêng. Giữ nhạc, tiếng người và không khí phố của Quận. |

## Phép thử tiếp theo cho một kèo S

Giữ nguyên tổng máu địch, thưởng và số lượt của một kèo mẫu. Đặt mục tiêu khác nhau để xem người chơi có phải đổi cách đánh hay không. Đây là kế hoạch thử, chưa bật vào bản chơi.

1. Ở chợ, dụ một con lao qua cửa sắt để mở lối. Dùng hình dáng và âm báo cho biết đường lao.
2. Qua mái nhà, đánh rơi trinh sát bay bằng nhảy hoặc giữ nó lại bằng tinh thể. Phải có phương án cho đội chưa mở Linh.
3. Dưới cầu, hộ tống xe giữa hai đợt phục kích. Nhánh lòng đường nhanh hơn, nhánh hẻm có chỗ hồi sức.
4. Qua trạm radio, chọn bảo vệ máy để giữ đoạn ghi âm hoặc phá nguồn nhiễu giảm quân tiếp viện. Chỉ kết quả tương ứng tác động đến ải cuối.
5. Ở B3, tận dụng cú lao đã học để phá giáp phía sau. Nếu giữ được băng, nghe chỉ dẫn trước đòn. Nếu phá nguồn nhiễu, ít quân tiếp viện hơn.

Đặt máy quay lại màn hình khi người thử đồng ý. Hỏi họ đổi chiến thuật ở đâu, có nhận ra hệ quả ở ải 5 không. So sánh số lần chỉ giữ đánh, thời lượng mỗi ải và số người tự chọn chơi thêm một kèo. Nếu cả hai đường đều có thể vượt bằng một nút, sửa hành vi và bố cục trước khi tăng máu.

## Kiểm tra trước khi nhập nhánh

- Đọc [quy ước thử Lê Duy](THU-LE-DUY.md). Nhận mẫu định hướng, làm một hình, chờ duyệt. Chưa thay các sprite đang dùng.
- Chạy `node tests/ngay29.cjs` và `node tests/vo-tran29.cjs` trên bản sao. Thử đăng nhập Vãng lai, hồ sơ tuần 6, đóng trang giữa trận và mở lại. Xem cảnh kịch bản tuần 3 trên phố và cả phương án xem băng khi không đánh.
- Nếu có Node trên Windows, mở bản sao trên cổng riêng trong trình duyệt bằng máy chủ web cục bộ. Dùng hồ sơ thử. Không đưa bản thử vào đường dẫn chơi chung. Thử cỡ 360 × 800, 390 × 844, 1366 × 768 và điện thoại xoay ngang. So dấu Việt, nút, vùng che và nhịp chuyển cảnh.
- Kiểm tra kèo Băng cuối từ đảo ở tuần 4, kể cả lượt 56. Chọn Quay lại trên màn xác nhận, lưu và tải lại sau mỗi kết. Phần chống xung đột dùng cơ chế cũ của lịch.
- Chưa thay thế đội hình, kho đồ, hệ thống mở khóa, tiến trình phụ hoặc âm nhạc. Vẫn cần duyệt thực tế trên thiết bị trước khi đưa sang bản chính.
