# Kiểm kê: giữ, chuyển, làm mới

So với bản cổ điển ở nhánh `claude/tieu-ban-chien`.

| Phần | Xử lý | File |
|---|---|---|
| Tên, hệ, giá, id của 53 lá | Giữ nguyên | `src/the.js` |
| Tranh lá | Giữ, vẫn là hình 14.3.9 | `asset/tranh/`, `asset/the/` |
| Khung lá, huy hiệu, lưng bài | Giữ | `asset/khung/khung-*`, `lung-*`, `loai-*` |
| Phông DeMoc16, VietMoc16 | Giữ, lấy từ game | `asset/chu/` |
| Ba bộ mẫu, ba địa điểm | Giữ danh sách lá, sửa lời mô tả | `src/bo.js` |
| Rửa thẻ, điều kiện 20 trận A, chống trừ hai lần | Giữ | `src/kho.js` |
| Sạp Đồ Nghề | Giữ, đổi mặt bàn thành mặt sân | `src/kho.js` |
| Phông nền sáu cảnh | Chuyển: lấy rộng hơn, thấy trời đỏ, trăng và trọn Mắt Xanh | `asset/ban/nen-*`, `ve/nen.py` |
| Chỉ số Sức, Bền | Chuyển: cân lại theo luật ủ | `src/ho-so.js` |
| Kỹ thuật, bẫy, hiện tượng | Chuyển: cùng tên, tác dụng tính theo bể | `src/ho-so.js` |
| Chiêu, dạng của ba nhân vật | Chuyển | `src/ho-so.js` |
| Luật trận | Làm mới | `src/luat.js` |
| Bot | Làm mới | `src/bot.js` |
| Đấu trường nổi trên sông: sân tròn, tường, khán đài, vách ngoài, bốn mặt sân | Làm mới | `ve/san.py`, `asset/ban/san-*` |
| Bục riêng cho hai nhà thám hiểm, có cầu nối vào sân | Làm mới | `ve/san.py` (hàm `buc`), nằm trong `asset/ban/san-*` |
| Khán giả trên khán đài | Dùng lại hình dị thể 14.3.9, thu nhỏ và làm tối | `asset/ban/khan-*` |
| Ống ủ, nắp, lòng ống, miệng ống | Làm mới | `ve/be.py`, `asset/khung/be-*` |
| Huy hiệu năm vai | Làm mới | `asset/khung/vai-*` |
| Màn đấu, máy quay, cận cảnh | Làm mới | `src/ui.js`, `style.css` |
| Tiếng ủ, tiếng nắp, giọng dị thể | Làm mới, tổng hợp bằng mã | `src/tieng.js` |
| Luật chơi sáu cảnh tự diễn, trận tập có Quái chỉ | Làm mới | `src/ui.js` |
| Tờ in 63 × 88 mm | Làm mới | `in-the.html` |
| Bàn gỗ, ô bài vuông, đồng hồ chảy | Bỏ | |

## Nguồn hình và nhạc

- Dị thể và QUÁI! lêDUY: xuất thẳng từ bộ vẽ của game 14.3.9 (`ve/xuat-di-the.cjs`, `ve/xuat-quai.cjs`), không vẽ lại.
- Cảnh nền: Đảo 08 (`11/Art-direction/Dao-08.png`) và bốn cảnh trong `11/choi/net40/` (forge, drain, market, pho). Bộ `net40` là bản phóng lớn làm từ 13.3, vẫn đang chạy ở 14.3.9.
- Nhạc: cắt từ nhạc của chủ dự án trong game. Tiếng động: tự tổng hợp.
- Sân, ống, khung, huy hiệu: tự dựng bằng `ve/*.py`.

## Còn thiếu hình

- Phương Linh, Khứa Dũng: chưa dùng hình, ghi "CHỜ HÌNH DUYỆT".
- Dạng Lửa, Dạng Rồng: cũng chờ.
- Hình lúc còn là mầm: đang dùng bóng thu nhỏ của chính con đó. Chưa có tranh mầm riêng.
- Dị thể chỉ có một dáng gốc mỗi con. Đi, vồ, ngã là do máy dịch chuyển hình, chưa có hoạt ảnh vẽ riêng.
