# Nhạc nền QUẬN 444 (audio pass, 2026-12)

File: `dist/music444.js` (nạp sau `district25.js`; không đổi thứ tự 4 script cũ).

## Bài nhạc theo bối cảnh
| Bối cảnh | Bài | Thể loại | Nguồn |
|---|---|---|---|
| Menu chính | Hẻm 444 Lúc Nửa Đêm | beat hip-hop gốc | `assets/hem-444-midnight.mp3` (giữ nguyên) |
| Trụ sở, bảng hợp đồng, kết thúc | Đèn Vàng Trụ Sở | lo-fi boom bap | tổng hợp procedural |
| Khu A (đường phố) | Hẻm 444 Lúc Nửa Đêm / Hẻm Ướt / Chuông Đồng Tôn Đản | hip-hop / trap đêm / phonk | MP3 gốc + procedural, xoay vòng mỗi lần xuất kích |
| Cống ngầm B3 | Cống B3 Tần Số Thấp / Ống Rỉ B3 | hip-hop / industrial dub | MP3 gốc + procedural, xoay vòng |
| Giao chiến | Va Chạm | drum & bass | procedural |
| Boss thức dậy | Nhịp Quái | industrial techno | procedural |
| Card Duel | Ván Bài Ba Lượt | ngũ cung căng thẳng | procedural |
| Thắng / thua | đoạn nhạc ngắn | stinger | procedural |

- Nhạc giao chiến chỉ bật khi thật sự có trao đổi sát thương (quái hoặc người chơi mất máu) và tắt sau ~6 giây yên.
- Phím **N**: đổi sang bài khác của bối cảnh hiện tại (khu A, B3). Thứ tự xoay vòng lưu ở `localStorage` key riêng `qt444-music-v1`; save chính `qt444-living-v1` không đổi.
- Phím M / nút nhạc ở menu vẫn tắt/bật như cũ. Không có giọng nói, không tải gì từ mạng.
- Âm lượng các bài được cân về khoảng -25 dBFS trung bình, ngang hai MP3 gốc ở volume 0.36.

## Bản quyền
Tất cả bài procedural là sáng tác gốc viết bằng code Web Audio API cho dự án này (không sample, không file ngoài), thuộc dự án QUẬN 444. Không dùng tài sản có giấy phép bên thứ ba.

## Nghe thử trong console trình duyệt
`Q4Music.list()`, `Q4Music.preview('trap')`, `Q4Music.release()`, `Q4Music.state()`.
