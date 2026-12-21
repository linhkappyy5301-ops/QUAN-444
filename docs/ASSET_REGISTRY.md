# Danh mục hình · lượt kiểm đầu tiên

## Gói duyệt riêng 10.3

- Tách tệp riêng khỏi Git. Cảnh Đảo 08, Duy/Quái 04, bốn nền 09, bộ ba chỉnh từ mẫu người, âm thanh và dữ liệu truyện nằm trong gói duyệt. Giữ nguyên nguồn hình công khai trong kho.
- Sáu tệp đổi màu ở bản riêng là assets/dung-new.png và assets/motion/{dung-idle,linh-idle,dung-run57,linh-run57,linh-action}.webp. Nguồn GIMP và phép so Godot đi kèm ZIP. Giữ phụ kiện, tư thế, biên alpha và điểm đặt chân gốc. Không đưa mẫu dân cũ bị từ chối vào bộ mẫu duyệt.
- Băng Đỏ 444 v04 dùng lại từ blob 7744f139. Âm màn trập được dựng bằng [ZzFX](../tools/sound103/LICENSE). Không tích hợp dịch vụ tạo ảnh, giọng hay nhạc trả phí.

Cây mã b5a7100 có 346 tệp PNG, WebP và SVG trong các đường dẫn của gói game dự kiến (choi, tai và 98/index.html). Con số này gồm cả biểu tượng và ảnh ghép nhiều tư thế. Chưa đánh giá thẩm mỹ từng hình. Các mục dưới đây ưu tiên chuỗi B3 và tư thế Duy.

| Mã | Nguồn cần đối chiếu | Tình trạng và bước kế |
|---|---|---|
| ENV-001 | [Cửa cống](../choi/assets/film69/b3.webp) · [mã mở cảnh](../choi/film69.js) | Đang dùng. Kiểm vị trí cắt sang phố. |
| ENV-002 | [Ảnh khu 1](../choi/assets/ban71/z1b.webp) · [dữ liệu địa điểm](../choi/life72-data.js) | Có trong kho. So với hồ sơ đúng kèo. |
| CAM-001 | [Kế hoạch ải](../choi/stages444.js) · [phép chiếu](../choi/district25.js) | Cần ghi khung đầu điều khiển và lúc xuống cống. |
| CHAR-001 | [Duy dạng người](../choi/assets/human-idle.png) · [bộ khớp](../choi/rig73.js) | KEEP · Duy chốt làm mốc. Giữ ảnh, tỉ lệ và chuyển động. |
| CHAR-002 | [Khứa Dũng](../choi/assets/motion/dung-idle.webp) | Kiểm tỉ lệ và máy ảnh. |
| CHAR-003 | [Phương Linh](../choi/assets/motion/linh-idle.webp) | Kiểm tỉ lệ và độ rõ tinh thể. |
| ANIM-001 | [Dải trong game](../choi/assets/motion/duy-nguoi-attack.png) · [bản thử khác](../art-reference/motion-review/duy-nguoi-attack.png) | Hai blob khác nhau. Bản thử chưa được phép thay hình đang chạy. |
| UI-001 | [Đấu trường](../choi/dau-truong999.js) | Xem lại tên chế độ trước phát hành. |
| VFX-001 | [Tuyệt chiêu](../choi/tuyet999.js) | Thu clip một đòn đơn và một cảnh chồng hiệu ứng. |

## Cách cập nhật một dòng

Giữ tách biệt ba câu hỏi. Tệp có đang dùng hay chỉ nằm trong kho? Duy duyệt phiên bản nào cho mục đích nào? Nguồn và quyền sử dụng thương mại đã được kiểm chưa? Chưa xác minh thì ghi **chờ kiểm**, kể cả khi tệp đã có trong game.

Khi duyệt, chọn KEEP (giữ), REFINE (sửa), REBUILD (làm lại) hoặc ARCHIVE (lưu lịch sử). Ghi đường dẫn, mã phiên bản, tác giả/nguồn, quyền và bằng chứng, yêu cầu ghi công, tình trạng sử dụng AI nếu biết, ràng buộc rig, dung lượng, thiết bị đã thử, người duyệt, ngày và đường lui. Xác minh mọi nơi gọi tệp trước khi thay. Chưa có quyết định loại bỏ ở mốc này.

## 21/12/2026 · Kiểm kê mốc duyệt 04

Mã CHAR-003 đã dùng cho Phương Linh ở bảng trên. Trong các bản ghi cũ, «CHAR-003 / 03» chỉ Quái! Lê Duy. Từ bản này, tra quái theo CHAR-001-Q để tránh lẫn. Chỉ phân biệt trong tài liệu, giữ mọi mã trong game.

- **CHAR-001.** PNG người 230 × 514, Git blob `f8aff4e324bee87a97e3c4289e1e47703a2fbb97`. Đã so byte với main.
- **CHAR-001-Q · REFINE.** [Quái đang chạy](../choi/assets/duy-idle.png) vẫn là blob `526692d6a4a4863f822758a0f45105140728e2d7`. Có thể đối chiếu và quay lại. Giữ nguyên mọi mã skin.
- **CHAR-001-Q / 03 · Lịch sử.** Đứng nhìn phải, quái nguyên bản. Nguồn riêng của Duy, có hỗ trợ tạo ảnh, dùng vùng đầu 02 ghép ở mép khăn. Bản đối chiếu riêng `Quan444-Quai-Le-Duy-03.html`, lấy dữ liệu PNG ở `img#new`, 839 × 1631 px sau bỏ lề dọc. SHA-256 của PNG giải mã là `c3c0bc40fdd5f96e305440ee564e001e4b47ced5020a4f3a8b3e5a032f368b53`. Điểm neo ngang khoảng 52,92%, cạnh dưới đặt đúng sàn. Đã có yêu cầu sửa vai và chiều cao.
- **CHAR-001-Q / 04 · KEEP · Duy duyệt thiết kế ngày 21/12/2026.** Ảnh riêng `Quan444-Quai-Le-Duy-04.png` trong `img#new` của `Quan444-Tram-Radio-04.html`, 839 × 1631. SHA-256 `3eeea054ef8c2901d80858205bf89f925cfc133917dc66b28a1406f3755d691e`. Tạo giáp vai có hỗ trợ công cụ tạo ảnh, chỉ lấy phần vai ghép vào 03. Xem `Quan444-So-Dang-04.png` và phim `Quan444-Tram-Radio-04.mp4`. Tỉ lệ 175/172, neo chân, giáp sắt thường. Chưa duyệt tích hợp, quyền thương mại và ghi công. Không lấy ảnh tạo trung gian làm chuẩn.
- **TYPE-001.** Băng Đỏ 444 v04 ở [nhánh thử](https://github.com/linhkappyy5301-ops/QUAN-444/blob/cf9fb0a0c7e8b0ee26a0cb681807c37703eb337b/choi/BangDo444-v04.woff2), blob `7744f1395a54848b22b8f367c00cf898ae6137ed`. Đã dùng để duyệt, còn kiểm hiển thị và quyền thương mại.
- **ENV-003.** Sân Trạm Radio 444 chỉ là bản đối chiếu dùng lại vật liệu. Chưa duyệt cảnh, chưa đưa vào gameplay. Không đăng tư liệu, ảnh riêng hoặc tệp thử lên nhánh công khai.
- **ENV-004 · Đảo 06, mẫu so trước khi đổi góc.** Tranh 1600 × 900 trong `Quan444-Dao-06.png`, SHA-256 `cb5446984d6434f9ecb1fafde7d5f3a3532fd06285928cadcb07f1d075f12c37`. Màn có nút trong `Quan444-Man-Dao-06.png`. Cùng bố cục. Kết xuất bằng mã từ khối và nét tự dựng, mã mầm 444. Không đưa ảnh tham chiếu vào tranh. Gói nguồn riêng `Quan444-Nguon-Dao-06.zip`. Giữ mọi tệp ngoài kho công khai.
- **UI-006 · Trang thử đảo riêng.** Nhúng bản WebP của ENV-004, font TYPE-001, hình cũ để đối chiếu, hai dạng Duy và bốn cặp trang phục đã có. Nút Nhận kèo dẫn vào bản thử ENV-003 với chín lớp. Không thay ảnh trong game. Xem [phép kiểm](TECHNICAL_BIBLE.md).
- **ENV-005 · Đảo 07, chờ duyệt.** Tranh riêng `Quan444-Dao-07.png` 3200 × 1800, SHA-256 `b9ee49677fa8afa581e3d4d5d90cb1433fceacbef0797f64e7451b0aac4f14c1`. Ảnh với giao diện `Quan444-Man-Dao-07.png`. Bố cục và lớp chi tiết dựng bằng mã, không sinh ảnh mới qua dịch vụ. So với ENV-004 trong [trang thử](TECHNICAL_BIBLE.md).
- **UI-007 · Kính lúp trên mẫu 07.** Trang riêng `Quan444-Dao-07.html` nhúng hai tranh WebP 06 và 07. Giữ chữ TYPE-001, Duy 04, bốn cặp trang phục và sân 05. Gói riêng `Quan444-Nguon-Dao-07.zip` có mã dựng, kiểm thử và hướng dẫn. Không đăng các tệp này lên kho công khai.
- **UI-008 · Đảo chuyển động chờ duyệt.** Mẫu riêng `Quan444-Dao-08.html`, SHA-256 `e3b859b70833ddaef5649d900c70b346854ec7196823fe00f1ffb242af10d2bd`. Mã và các lớp vẽ trong `Quan444-Nguon-Dao-08.zip`. Phim riêng `Quan444-Dao-08.mp4`, 1440 × 810, 20 giây, không âm thanh. Giữ nguyên ENV-005 để đối chiếu. Xem [cách kiểm](TECHNICAL_BIBLE.md).
- **VIS-009 · Mẫu riêng chờ duyệt.** Gói `Quan444-Nguon-Visual-09.zip` gồm `asset-audit.csv` liệt kê 340 hình PNG/WebP/SVG/JPG từ cây main b5a7100, phân nhóm bằng tên đường dẫn, chưa kiểm vẻ ngoài từng tệp. Bốn cảnh, mẫu cư dân/dị thể và các skin chỉnh màu dùng trong `Quan444-Visual-09.html`. Mẫu 04 và 08 giữ nguyên. Còn thiếu thay asset đang chạy. [Chi tiết](TECHNICAL_BIBLE.md).
