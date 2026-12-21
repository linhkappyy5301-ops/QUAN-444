# QUẬN 444 · Công cụ và bản thử 10.3

Game web 2.5D dùng JavaScript, trình vẽ và giao diện có sẵn. Giữ vòng chơi từ đảo đến Nhận kèo, chọn hợp đồng, vào ải, đánh thời gian thực, chọn đường, nhận thưởng rồi trở lại trụ sở. Phố là nơi gặp dân và tìm đường. Kho, tổ đội và luyện chiêu dùng quy tắc mở khóa hiện tại. Xem [các luồng chơi](GAME_DESIGN.md).

## Cách chạy

Dùng máy chủ HTTP cục bộ từ gốc nhánh để mở play10.html. Trang này tách dữ liệu trong RAM và dùng hình công khai. Dùng bản riêng trong [bàn giao](HANDOVER.md) để kiểm hình thật và mở đầu. Phím Enter, Space hoặc mũi tên phải chuyển đoạn, Esc bỏ qua. Trên điện thoại chạm Tiếp, Đến đảo hoặc Bỏ qua. Sau cảnh, dùng bộ điều khiển hiện hành của game. Không đăng nhập hồ sơ thật.

## Đối chiếu 19 dự án

| Số và công cụ | Cách áp dụng hoặc lý do để sau |
|---|---|
| 01 Codex | Làm việc trên mã và tài nguyên hiện có. Tách kiểm hình, bàn phím, bản đồ và an toàn lưu. Không yêu cầu cài CLI trên máy người chơi. |
| 02 Godot | Dùng riêng để so chân, tỉ lệ bộ ba và hướng nhìn. Dự án so mẫu nằm trong ZIP. |
| 03 Bevy, 04 Phaser, 05 PixiJS | Giữ vòng cập nhật, thời gian đòn và bộ vẽ đang chạy. Đánh giá lại từng phương án khi có số đo hiệu năng máy thật. |
| 06 Three.js, 07 React Three Fiber, 08 Drei, 09 Babylon.js | Giữ lớp phối cảnh của game. Chỉ thử một trình 3D riêng nếu có cảnh thật cần hình học hoặc vật liệu mới. |
| 10 Blender MCP, 13 Godot MCP | Chưa nối dịch vụ điều khiển phần mềm. Dự án so mẫu chạy trực tiếp bằng Godot. |
| 11 Rapier, 12 Matter.js | Không thay va chạm, đường đạn, vùng đánh hay chuyển động của bản hiện hành. |
| 14 Colyseus, 15 Zustand | Không thêm máy chủ nhiều người, React hay kho tiến trình thứ hai. Đối thủ đấu trường vẫn do máy điều khiển. |
| 16 Pixelorama | Chưa cài. Dùng lớp nguồn GIMP và ImageMagick cho bộ màu đã duyệt. |
| 17 Tiled | Xuất sơ đồ đối chiếu .tmj từ chính dữ liệu phố. Chưa cài trình biên tập. Game không đọc ngược tệp này. |
| 18 Howler.js | Giữ trộn nhạc, tắt âm và phát nhạc hiện tại. Tránh nạp một bộ phát thứ hai. |
| 19 ZzFX | Dùng bản Micro 1.4 để dựng một tiếng màn trập ngoại tuyến. Nguồn và giấy phép MIT ở tools/sound103. |

Năm nhóm hướng dẫn game-feel, game-ui-ux, dialogue-systems, level-design và save-systems nằm ở .agents/skills, kèm LICENSE và NOTICE từ [nguồn cố định](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/4a1a306d4edd3b7668012d3f5a2849246ed5be10). Chỉ dùng trong sản xuất. Không đưa chúng vào lượt tải của người chơi.

## Lệnh đối chiếu

Chạy tại gốc nhánh với Node. Tên đầu ra chỉ dành cho thư mục làm việc cục bộ. FFmpeg dùng để tái tạo âm thanh thử.

```sh
node tools/map103.cjs Vao-pho-103.tmj
node tests/map103.cjs Vao-pho-103.tmj
node tests/stride101.cjs
node tests/remaster10.cjs
node tools/sound103/click.cjs | ffmpeg -f f32le -ar 44100 -ac 1 -i - -c:a pcm_s16le shutter.wav
```

Kiểm [kết quả và giới hạn](TECHNICAL_BIBLE.md) trước khi thay tài sản. Mỗi lần thay bộ vẽ cần đo độ trễ đầu vào, tỉ lệ trúng, đọc được động tác và bộ nhớ trên cùng thiết bị, cùng màn, cùng đội hình.
