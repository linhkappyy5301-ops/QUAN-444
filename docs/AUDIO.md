# Nhạc nền QUẬN 444 (audio pass, 2026-12)

File: `dist/music444.js` (nạp sau `district25.js`; không đổi thứ tự 4 script cũ).

## Bài nhạc theo bối cảnh
| Bối cảnh | Bài | Thể loại | Nguồn |
|---|---|---|---|
| Menu chính | Hẻm 444 Lúc Nửa Đêm | beat hip-hop gốc | `assets/hem-444-midnight.mp3` (giữ nguyên) |
| Trụ sở, bảng hợp đồng, kết thúc | Cà Phê 4 Giờ Sáng / Đèn Vàng Trụ Sở | lo-fi boom bap | MP3 từ `tools/gen-music.py` + procedural |
| Khu A (đường phố) | Hẻm 444 Lúc Nửa Đêm / Mái Tôn Ướt / Hẻm Ướt / Chuông Đồng Tôn Đản | hip-hop / trap nửa nhịp / trap đêm / phonk | MP3 + procedural, xoay vòng mỗi lần xuất kích |
| Cống ngầm B3 | Cống B3 Tần Số Thấp / Ống Thép B3 / Ống Rỉ B3 | hip-hop / industrial kim loại / industrial dub | MP3 + procedural, xoay vòng |
| Giao chiến | Va Chạm | drum & bass | procedural |
| Boss thức dậy | Mồm Cống Thức Giấc / Nhịp Quái | nhạc trùm / industrial techno | MP3 + procedural, xoay vòng |
| Card Duel | Ván Bài Ba Lượt | ngũ cung căng thẳng | procedural |
| Thắng / thua | đoạn nhạc ngắn | stinger | procedural |

- Nhạc giao chiến chỉ bật khi thật sự có trao đổi sát thương (quái hoặc người chơi mất máu) và tắt sau ~6 giây yên.
- Phím **N**: đổi sang bài khác của bối cảnh hiện tại (khu A, B3). Thứ tự xoay vòng lưu ở `localStorage` key riêng `qt444-music-v1`; save chính `qt444-living-v1` không đổi.
- Phím M / nút nhạc ở menu vẫn tắt/bật như cũ. Không có giọng nói, không tải gì từ mạng.
- Âm lượng các bài được cân về khoảng -25 dBFS trung bình, ngang hai MP3 gốc ở volume 0.36.

Bốn MP3 "Cà Phê 4 Giờ Sáng", "Mái Tôn Ướt", "Ống Thép B3", "Mồm Cống Thức Giấc" đến từ PR cân tỉ lệ nhân vật (`tools/gen-music.py`). `music444.js` nạp sau và thay `ldStartMusic` của `district25.js`, nên bộ chọn bối cảnh duy nhất là ở đây.

## Bản quyền
Tất cả bài procedural là sáng tác gốc viết bằng code Web Audio API cho dự án này (không sample, không file ngoài), thuộc dự án QUẬN 444. Không dùng tài sản có giấy phép bên thứ ba.

## Nghe thử trong console trình duyệt
`Q4Music.list()`, `Q4Music.preview('trap')`, `Q4Music.release()`, `Q4Music.state()`.

## Alpha 5.0 / 5.1 (2026-12-16): một bộ chọn nhạc cho cả game
`music444.js` vẫn là bộ chọn nhạc duy nhất. `q444-next.js` (Field Kit của ChatGPT) tự nhường khi thấy `Q4Music`.

| Bối cảnh | Danh sách xoay vòng |
|---|---|
| Menu | Hẻm 444 Lúc Nửa Đêm · Fossil (MP3 ChatGPT) |
| Trụ sở | Cà Phê 4 Giờ Sáng · lo-fi |
| Hẻm Khu A | Hẻm 444 · Mái Tôn Ướt · trap · phonk |
| Cống B3 | Cống B3 · Ống Thép B3 · dub |
| Chợ Đêm Tôn Đản (mới) | phonk · Mái Tôn Ướt · trap |
| Bến Hàng Số 7 (mới) | Ống Thép B3 · dub · Cống B3 |
| Giao chiến | drum & bass · Iron (MP3 ChatGPT) |
| Trùm | Mồm Cống Thức Giấc · techno · Pressure (MP3 ChatGPT) |
| Đấu thẻ | Ván Bài · Tape (MP3 ChatGPT) |
| Cuộn băng cốt truyện | "Băng 04:44" (ambient băng từ, procedural) |
| **ĐĨA 444 · bài 1–9** | mỗi bài một danh sách riêng `bai_<id>`; khi chưa có file thật thì phát "nhạc tạm" procedural `bai:<id>` cùng tâm trạng bài |

Bốn MP3 của ChatGPT nằm ở `dist/assets/q444/` (menu-fossil, combat-iron, boss-pressure, duel-tape).

### Nhạc của tôi (nhạc thật của Quái! Lê Duy)
- Game **không** tải nhạc từ Spotify/YouTube (điều khoản + DRM). Nhạc thật vào game theo 2 cách:
  1. Trong game: Tạm dừng → **♪ NHẠC CỦA TÔI** → chọn file MP3/WAV trên máy. File lưu trong trình duyệt (IndexedDB `qt444-nhac`), không gửi đi đâu.
  2. Bỏ file vào `dist/nhac/` và ghi một dòng vào `dist/nhac/danh-sach.txt`: `ten-file.mp3 | nơi phát | tên hiển thị`.
- 10 nơi chung (Menu, Trụ sở, Hẻm Khu A, Cống B3, Chợ Đêm, Bến Hàng, Đánh nhau, Đánh trùm, Đánh bài, Cốt truyện) + 9 nơi riêng của ĐĨA 444 (gõ đúng tên bài, ví dụ `XÁC THIÊN THẦN!`).
- **Tự khớp theo tên file**: file tên chứa tên bài (bỏ dấu, ví dụ `xac-thien-than.mp3`, `Rắn Đen Freestyle.mp3`) tự gắn vào màn của bài đó, không cần chọn nơi.
- Dòng `@Spotify | https://…` / `@YouTube | https://…` chỉ là liên kết chính thức hiện trong danh sách, không phát.
- Lập trình: `Q4Music.hook(fn)` cho module khác chọn danh sách theo bối cảnh (ĐĨA 444 dùng để phát nhạc của bài đang chơi).
