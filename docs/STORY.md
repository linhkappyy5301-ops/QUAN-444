# QUẬN 444 · Cốt truyện "ÂM BẢN" (bản nháp Alpha 5.0)

> **Trạng thái: BẢN NHÁP chờ chủ dự án duyệt.** Mọi tên cư dân mới, lời thoại, sự thật về tinh thể và Ban Điều Phối
> là đề xuất. Nhân vật chính (Lê Duy, Khứa Dũng, Phương Linh) giữ nguyên tạo hình, chiều cao, tính cách đã duyệt; không có
> thành viên thứ tư, không đổi canon. Sửa thoải mái trong `dist/story444.js` (mảng `TAPES`).

## Ý tưởng một câu
Ban Điều Phối trả xu cho đội thám hiểm để nhặt "tinh thể" từ dị thể. Thật ra mỗi tinh thể là **ký ức của một người trong
quận**; nộp một viên, quận quên một người. Ban Điều Phối là **Ban Giải Tỏa**: khi bản điểm danh về 0, Quận 444 bị xóa khỏi
bản đồ. Người chơi (người "đang xem băng") là người quyết định nộp hay giữ cuộn băng cuối.

## Kỹ thuật kể chuyện (lấy cảm hứng kiểu Hotline Miami / Katana Zero, viết hoàn toàn mới)
- Kể bằng **băng VHS / camera an ninh**: REC, giờ luôn kẹt ở 04:44, nhiễu hạt, chữ đánh máy, tiêu đề băng chớp màu.
- **Người kể không đáng tin**: chữ chớp giữa bản "hiện" và bản "thật" (`{dị thể|người}`), Ban nói "Đừng nhìn kỹ".
- **Lựa chọn có đồng hồ**: im lặng cũng là một lựa chọn (băng 3: mặc định "giấu đi"; băng 6: "im lặng là đồng ý").
- **Câu chuyện chảy vào lối chơi**: lời nhắn của Ban trên mỗi hồ sơ hợp đồng đổi giọng dần; tinh thể thì thầm ký ức khi
  nhặt; tần số 444 điểm danh dân số khi xuất kích; tên người bị xóa hiện trên nền đất; dị thể chết đôi khi để lại chữ
  "NỒI CƠM ĐIỆN?"; tiền công chớp thành "VÀNG MÃ"; bảng hiệu sổ lệnh chớp thành "BAN GIẢI TỎA".
- **Số liệu thật của người chơi** nằm trong lời thoại: dân số còn lại, số tên đã mất, số ký ức đã trả, tên MAIN.

## 8 cuộn băng
| Băng | Tên | Mở khi | Bối cảnh | Mở khóa |
|---|---|---|---|---|
| 0 | 04:44 | lần đầu bấm BẮT ĐẦU CHƠI / chọn nhân vật | Đầu hẻm 444 | — |
| 1 | ẢNH LỖI | sau 1 hợp đồng | Tiệm rửa ảnh: ảnh dị thể thành nồi cơm, quạt, ghế | tinh thể thì thầm ký ức |
| 2 | ĐIỂM DANH | sau 2 | Trạm phát thanh: bản điểm danh 4.444 tên bị hụt | dân số ở trụ sở/menu, điểm danh khi xuất kích |
| 3 | TIỀN ÂM PHỦ | sau 3 | Chợ đêm: Mai Kính Gỉ cho thấy xu là vàng mã, đội Kính Gỉ săn tự do | lựa chọn hỏi Ban / giấu đi |
| 4 | NGƯỜI GIỮ TÊN | sau 5 (hoặc 4 + đã hạ Mồm Cống) | Cống B3: Mồm Cống đọc tên cho khỏi quên | lộ tên chủ ký ức, **TRẢ KÝ ỨC** ở trụ sở |
| 5 | SỔ ĐEN | sau 6 | Kho hồ sơ: sổ "ĐÃ GIẢI TỎA", ảnh đủ mặt có người thứ tư cầm máy (= người xem) | — |
| 6 | BAN GIẢI TỎA | sau 8 | Văn phòng Ban: bảng hiệu bong, Ban nói chuyện với người xem | chọn NỘP / GIỮ băng, hợp đồng **BĂNG CUỐI · 04:44** |
| 7 | ÂM BẢN | thắng hợp đồng BĂNG CUỐI | Kết thúc | 2 kết |

"Sau N" = số hợp đồng hoàn thành kể từ khi cập nhật bản 5.0 (người chơi cũ không bị bắt chơi lại).

## Hai kết thúc
- **KẾT TRẮNG · BẢN DƯƠNG**: nộp băng, hoặc giữ băng mà chưa trả đủ ký ức. Quận thành tòa nhà kính; ba người gặp nhau
  như người lạ. Hợp đồng BĂNG CUỐI vẫn còn để thử lại.
- **KẾT ĐEN · ÂM BẢN**: giữ băng **và** gọi về đủ 24 tên (hoặc bằng số tên đã mất nếu ít hơn). Dũng rửa âm bản, cả quận
  hiện ra, Linh đọc tên tới sáng, đồng hồ nhích sang 04:45. Menu đổi dòng chữ.

## Dân số & trả ký ức
- Bản điểm danh bắt đầu 4.444 tên; mỗi tinh thể nộp khi hoàn thành hợp đồng = 1 tên mất.
- Sau băng 4, tên được gọi về **trong lúc chơi** (7.8.4, bỏ nút Trả ký ức ở trụ sở theo quyết định của Duy): mỗi hợp
  đồng thắng trả về 1 tên cho mỗi tiêu bản đã quét + 2 tên cho mỗi boss bị hạ (đề xuất), không vượt số tên đã mất.
  Kết đen vẫn cần giữ băng và gọi về đủ 24 tên (hoặc bằng số tên đã mất nếu ít hơn). Không tốn tinh thể.

## Nhân vật & giọng
- Duy: tham vọng, muốn thuê lại tiệm cho ba, xưng "tao/mày" với Dũng. Dũng: hài, "có hình mới có thật", giữ âm bản.
  Linh: cẩn thận, lên kế hoạch, xưng "tui", gọi hai người là "ông". Không giọng đọc: chỉ chữ.
- NPC có sẵn được dùng: Tín Radio, Mai Kính Gỉ, Minh Lưu Trữ, Mồm Cống. Tên cư dân trong điểm danh/ký ức là hư cấu.

## Sửa cốt truyện
- Lời thoại: `TAPES` trong `dist/story444.js`. Mỗi dòng: `L('ai','chữ',{tùy chọn})`. Người nói: duy, dung, linh, tin,
  mai, minh, ban, radio, mom, sys (lời dẫn).
- Tùy chọn: `bg` (hem, b3, dark, radio, market, dossier, office, white, neg), `fx` (photos, roll, coins, wave, ledger,
  photo4, sign, big, clock, names, static), `glitch:1`, `choice:{t:giây, def:mặc định, opts:[...]}`, `if:()=>điều kiện`.
- Lời nhắn của Ban: `BAN_MSG`. Ký ức: `MEMS`, `FRAG`. Tên cư dân: `NAMES`.
- Lưu riêng `localStorage['qt444-story-v1']`; console: `Q4S.state`, `Q4S.play(3)`, `Q4S.reset()`.
