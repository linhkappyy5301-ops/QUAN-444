# QUẬN 444 · Alpha 5.0 "ÂM BẢN" (2026-12-16)

Bản hợp nhất chính thức: Alpha 4.0 + UI Hẻm Máy (PR 1) + cân chiều cao & nhạc (PR 2, 3) + giao diện v2 (PR 4)
+ Field Kit / Chợ đêm & Bến hàng của ChatGPT (PR 5) + Qua ải (PR 6) + sheet đòn đánh Duy của ChatGPT, rồi thêm lớp
"gây nghiện" và cốt truyện. Không xây lại từ đầu; nhân vật và thế giới giữ nguyên.

## Điểm yếu tìm thấy khi chơi bản gộp → cách sửa
| Điểm yếu | Sửa |
|---|---|
| Khu Chợ Đêm / Bến Hàng của ChatGPT bị hệ Qua ải đè, hợp đồng khu 2/3 vào nhầm ải đường phố; 4 quái mới không bao giờ xuất hiện | Chợ Đêm & Bến Hàng thành chủ đề ải riêng (sạp bạt, kho chợ, đường ray, container, kho lạnh) trong `stages444.js`; Kim Tuyến / Vồ / Mai Sắt / Sứa Nhiễu vào bảng đợt quái theo khu; sổ lệnh luôn 3 khu khác nhau |
| Hai hệ nhạc tranh nhau | `music444.js` là bộ chọn duy nhất (thêm 4 MP3 của ChatGPT, bối cảnh chợ/bến/cốt truyện); `q444-next.js` nhường |
| Cư dân ngoài đường vẽ bằng sprite của Mai Kính Gỉ, tọa độ bản đồ lớn | Cư dân đứng trong ải (áo mưa tối + thẻ chân dung riêng) |
| Đánh "nhẹ tay": không khựng, không số, rung màn không chạy ở 2.5D | `juice444.js`: khựng đòn, rung màn thật, số sát thương, chí mạng, hất lùi, vết máu, combo 3 đòn của Duy dùng sheet ChatGPT, nhặt tinh thể có chuỗi âm thanh, hút đồ |
| Thua là đứt mạch | Màn "TÍN HIỆU MẤT" + nút **THỬ LẠI NGAY (R)** |
| Không có mục tiêu ngắn hạn trong một hợp đồng | `kyuc444.js`: **Ký ức kết tinh** — đầu hợp đồng & sau mỗi ải chọn 1 trong 3 nâng cấp tạm (20 loại, 3 riêng cho từng nhân vật, ký ức đỏ có giá) |
| Không có điểm số để muốn chơi lại | NHỊP × (combo), điểm ải sạch / ải nhanh, xếp hạng S/A/B/C/D + xu thưởng, kỷ lục |
| Người mới không biết phím | Mẹo theo ngữ cảnh (đi, đánh, lướt, né vòng đỏ, quét, tiến hóa, hỗ trợ, kỹ năng, cửa ải, máu thấp), hiện một lần; hợp đồng "Đêm đầu tiên ở Hẻm 444" 1 ải, quái yếu hơn |
| Desktop: dock kỹ năng R/V/B đè thanh Quá tải và dock hỗ trợ | Dời sang cột phải (`alpha5.css`) |
| Không có câu chuyện | `story444.js`: 8 cuộn băng "Âm Bản" (xem `docs/STORY.md`) |

## Tiến trình độ khó
- Hợp đồng đầu: quái ×0.8 máu. Sau đó +3% mỗi hợp đồng đã xong (tối đa +42%), nhân với hệ số A/S cũ.
- Ký ức đỏ "QUÊN": +40% xu nhưng quái dai hơn 15%.

## Lưu trữ (save chính không đổi cấu trúc)
| Key | Nội dung |
|---|---|
| `qt444-living-v1` | save chính (giữ nguyên schema; chỉ trừ tinh thể khi người chơi tự bấm Trả ký ức) |
| `qt444-story-v1` | cốt truyện: băng đã xem, cờ, số tên mất/trả, kết thúc |
| `qt444-hint-v1` | mẹo đã xem |
| `qt444-grade-v1` | hạng & điểm cao nhất |

## Thứ tự script
living → game → contracts25 → district25 → stages444 → ui444 → q444-rules → q444-next → q444-frontier → music444 →
nhac444 → **juice444 → kyuc444 → story444**. `tests/alpha5.cjs` khẳng định thứ tự này khớp `index.html`.

## Kiểm thử
- `node tests/smoke.cjs`, `tests/q444-next.cjs`, `tests/q444-duel.cjs`, `tests/q444-frontier.cjs` (viết lại cho hệ ải),
  `tests/alpha5.cjs` (chơi trọn cốt truyện bằng máy: đêm đầu, 8 băng, lựa chọn, dân số, trả ký ức, 2 kết, ký ức kết tinh,
  chết → thử lại, save cũ/hỏng).
- Trình duyệt (Playwright/Chromium): máy tính 1280×720, điện thoại ngang 844×390, dọc 390×844; 0 lỗi console.
- Chưa thử trên điện thoại thật; cân bằng mới kiểm bằng máy + vài lượt chơi ngắn.

## Alpha 5.1 (cùng ngày)
- **ĐĨA 444**: mỗi bài của Quái! Lê Duy là một bản đồ 3 ải + một trùm riêng → xem `docs/DIA-444.md`.
- **Điện thoại v3**: map phủ kín màn hình cả dọc lẫn ngang, điều khiển nổi nhỏ và trong suốt (joystick mờ góc trái, cụm nút tròn góc phải, thanh trên mỏng); xoay máy giữa trận vẫn khớp. Máy tính giữ 960×540. Test: `tests/ui-fit.cjs`.
- Thứ tự script mới: … → nhac444 → **bai444** → juice444 → kyuc444 → story444.
