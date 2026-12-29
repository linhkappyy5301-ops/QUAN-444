# Promptfoo cho báo cáo đổi trang phục

Chạy từ thư mục gốc của bản thử. Dùng Node.js 24 LTS (đã thử với 24.24.0). Nếu bộ cài chung đã đặt `QUAI_PROMPTFOO_DIR`, bỏ qua bước cài riêng. Lệnh cài cần mạng để lấy gói npm.

```bash
export QUAI_PROMPTFOO_DIR="$(mktemp -d)"
npm install --prefix "$QUAI_PROMPTFOO_DIR" --ignore-scripts --no-audit --no-fund --save-exact promptfoo@0.128.0
```

Chạy bốn mẫu tự kiểm. Trình kiểm trả mã 0 khi nhận mẫu đúng và loại cả ba mẫu sai (nhận là iPhone thật, kết quả trượt, nhầm phiên bản).

```bash
node tools/quai/promptfoo/check.cjs
```

Để đối chiếu lượt chạy Playwright, dùng đường dẫn tệp JSON và phiên bản kỳ vọng từ mốc cần xét. Ví dụ với bản 14.3.0, giả sử thư mục kết quả là `/tmp/quai`.

```bash
node tools/quai/promptfoo/check.cjs /tmp/quai/report.json 14.3.0
```

Tệp `report.json` chỉ gồm năm trường. Đặt ảnh PNG cùng thư mục. Tên ảnh chỉ dùng chữ Latin không dấu, số, gạch ngang và gạch dưới trước đuôi `.png`.

```json
{"version":"14.3.0","environment":"chromium-emulated","scope":"skin-check","result":"pass","evidence":"kiem-tra.png"}
```

Trình kiểm trả mã khác 0 nếu báo cáo sai phiên bản, ghi môi trường hoặc phạm vi khác, không đạt, thiếu tệp có tiêu đề PNG, hoặc công cụ lỗi. Kiểm tra này chỉ xác nhận khai báo và sự hiện diện của tệp. Hãy đối chiếu ảnh cùng nhật ký gốc để xác nhận hiển thị. Không suy ra FPS, trải nghiệm người mới hay kết quả iPhone thật.

Lúc chấm, cấu hình cố định chỉ dùng [Echo](https://www.promptfoo.dev/docs/providers/echo/) và so khớp chính xác. Không nhận cấu hình từ báo cáo. Tiến trình CLI dùng thư mục tạm và biến môi trường riêng, tắt gửi thống kê, cập nhật, chia sẻ và tạo nội dung từ xa. Tệp nạp trước chặn kết nối TCP qua Node.js và fetch trong tiến trình đó. Không cần khóa hay lệnh gọi mô hình.
