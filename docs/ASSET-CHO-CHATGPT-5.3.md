# Danh sách tài nguyên ChatGPT cần sản xuất — Alpha 5.3

Claude đã làm sẵn "chỗ cắm" trong code. Giao đúng tên file/kích thước dưới đây là game tự nhận (trừ mục ghi "cần Claude nối code").
Không đổi tạo hình đã duyệt của Lê Duy, Khứa Dũng, Phương Linh. Không chèn chữ vào ảnh trừ khi ghi rõ.

## 1. Menu — visual dị thể (tự nhận)
- Thư mục: `dist/assets/menu/`. Tên: `dithe-01.webp` … `dithe-06.webp` (4–8 ảnh).
- 1600×900 px, WebP chất lượng ~82, mỗi ảnh ≤ 350 KB. Không chữ, không logo, không vẽ bộ ba nhân vật chính.
- Chủ thể đặt giữa khung, chừa ~12% đáy (game đè tên dị thể ở đáy). Sài Gòn đêm, found footage, đỏ đất/than/xanh neon/hổ phách.
- Khai báo trong `dist/assets/menu/dithe.json`: `{"anh":[{"file":"dithe-01.webp","ten":"TÊN DỊ THỂ","ma":"M205","noi":"Chợ đêm"}]}`.

## 2. Thẻ bài — artwork + khung mới (tự nhận)
- Artwork: `dist/assets/the/<id>.webp`, 600×800 px (3:4), WebP ≤ 200 KB, artwork đã duyệt, không chữ.
- Khung: `dist/assets/the/khung-<loai>.webp`, 600×800 px, PNG/WebP nền giữa trong suốt, phủ lên ô artwork. Gợi ý 4 loại: `doi444`, `di-the`, `nguoi-quan`, `trum`.
- 20 id thẻ hiện có: duy, dung, linh, trang, song (đội 444); gac, bo, cot, loc, hoa, sat, bao, mom, meo, kim, vo, mai, nhieu (dị thể); kinh, an (người).
- Khai báo trong `dist/assets/the/danh-sach.json`: `"khung":{"doi444":"khung-doi444.webp"}`, `"the":{"duy":{"art":"duy.webp","khung":"doi444","focus":"50% 30%"}}`.
- Tên, hệ, ATK/DEF/COST, mô tả vẫn do game in bằng chữ (đọc được trên điện thoại). Không đổi luật/chỉ số/độ hiếm.

## 3. Motion nhân vật (cần Claude nối code cho từng bộ mới)
Chuẩn đã xác minh trong game (`assets/motion/duy-nguoi-attack.png`, juice444.js):
- **Dải ngang, mỗi khung 192×227 px**, PNG nền trong suốt, **chân chạm mép dưới khung, giữa ngang x≈96**, nhìn sang phải (game tự lật).
- Ví dụ 8 khung = 1536×227. Không dùng lưới 4×2 1536×1024, không dùng 192×208.
- Tên: `dist/assets/motion/<duy|dung|linh>-<nguoi|quai|thuong|tienhoa>-<dongtac>.png`.
- Động tác và số khung đề xuất: idle 6 · run 8 · attack 8 · dash 4 · jump 6 · hurt 3 · death 8 · evolve 10.
- Ưu tiên (ảnh hưởng gameplay, Dũng/Linh hiện chỉ có 1 ảnh đứng): dung-thuong run/attack/hurt; linh-thuong run/attack/hurt;
  dung-tienhoa và linh-tienhoa attack; duy-quai attack/hurt/evolve; sau đó dash/jump/death.
- Gửi kèm ảnh xem trước trên nền xám và 1 dòng ghi chiều cao nhân vật trong khung (px).

## 4. Nhiệm vụ nhạc (brief + ảnh tham khảo, cần Duy duyệt trước)
- Mỗi bài trong 9 bài: 1 trang brief (không khí MV, map, dị thể, trùm, mục tiêu khác "giết hết quái" nếu có, ví dụ đua giờ).
- Không bịa lời bài hát/hình ảnh MV; ghi nguồn MV chính thức đã xem.
- Sprite trùm theo bài (tùy chọn, cần Claude nối code): `dist/assets/bai/<id>-trum-<dongtac>.png`, cùng chuẩn dải ngang, khung 256×320, chân ở đáy.
  id: vndna, taivisao, randen, tet, saobang, savemysoul, xacthienthan, cuixuong, thanchet.

## 5. Nhạc (Duy cung cấp, không phải ChatGPT tạo)
- File chính thức MP3 (192–320 kbps) hoặc OGG, chép vào `dist/nhac/`, bỏ dấu # dòng tương ứng trong `dist/nhac/danh-sach.txt`.
- Tên gợi ý: vndna.mp3, tai-vi-sao.mp3, ran-den-freestyle.mp3, tet-den-roi.mp3, sao-bang-xe-troi.mp3, save-my-soul.mp3,
  xac-thien-than.mp3, cui-xuong-tan-the-roi.mp3, than-chet-khong-co-mieng.mp3. Bài nào chưa có: bản đồ đó im lặng.
