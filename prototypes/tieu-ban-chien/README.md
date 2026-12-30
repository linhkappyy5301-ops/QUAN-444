# TIÊU BẢN CHIẾN · Đấu Ủ Dị Thể

Bản chơi thử độc lập, một người đấu bot. Gốc: `main` 1080d40 (14.3.9), nhánh `claude/dau-u-di-the`. Bản luật cũ để so sánh: nhánh `claude/tieu-ban-chien`.

## Chạy

Mở `index.html`, không cần mạng hay máy chủ. Hoặc `python3 dung.py` để ra một file duy nhất `ra/tieu-ban-chien.html` và gói `ra/tieu-ban-chien.zip`.

## Đọc gì

- `LUAT.md`: luật, đủ để chơi bằng giấy, và bảng số của 53 hồ sơ.
- `KIEM-KE.md`: phần nào giữ, chuyển, làm mới, nguồn hình nhạc, hình còn thiếu.
- `GHEP-CHATGPT.md`: hướng dẫn ghép từng bước, dán thẳng cho ChatGPT.
- `GHEP.md`: cách nối vào game và việc Duy cần chốt.
- `du-lieu-mau.json`: mẫu dữ liệu. `in-the.html`: tờ in thử.

## File

`src/the.js` lá gốc, `src/ho-so.js` cách ủ, `src/bo.js` bộ và quán, `src/luat.js` luật, `src/bot.js` bot, `src/kho.js` rửa thẻ và sạp, `src/tieng.js` âm thanh, `src/ui.js` màn hình. Chơi không cần thư viện ngoài. `ve/` là công cụ dựng hình (Python: numpy, scipy, Pillow), không cần khi chơi.

## Kiểm

```
node tests/luat.cjs
node tests/kho.cjs
node tests/can-bang.cjs
node tests/chieu-sau.cjs
PLAYWRIGHT=… CHROMIUM=… node tests/giao-dien.cjs
PLAYWRIGHT=… CHROMIUM=… node tests/quay.cjs tran.webm ngang
```

## Biết là còn thiếu

- Chưa thử trên iPhone thật, chưa đo khung hình trên máy yếu.
- Máy đấu máy: ba bộ thắng nhau trong khoảng 45 tới 56%. Chưa có người thật chơi để chỉnh.
- Hình thiếu ghi trong `KIEM-KE.md`.
