# Spec Kit · QUẬN 444

Dùng Python 3.11 trở lên và Bash trên Linux, macOS hoặc WSL. Nếu chưa có môi trường công cụ, chạy các lệnh sau từ thư mục gốc của game. Lần cài đầu cần tải gói từ PyPI.

```bash
LAB="$(mktemp -d)"
uv venv --python 3.12 "$LAB/venv"
uv pip install --python "$LAB/venv/bin/python" 'specify-cli==1.5.1'
python3 tools/quai/spec-kit/prepare.py --cli "$LAB/venv/bin/specify"
```

Khi đã có `specify` 1.5.1 trong PATH, chỉ cần `python3 tools/quai/spec-kit/prepare.py`. Mỗi lượt tạo một thư mục thử riêng trong TMPDIR hoặc /tmp, cài mẫu Codex từ gói có sẵn, tắt sự kiện và kiểm tra đủ hồ sơ. Bước này chạy ngoại tuyến và không gọi mô hình.

Mở thư mục được in ra ở cuối. Đọc nguyên tắc trong `.specify/memory/constitution.md`, rồi dùng `specs/001-sau-tran/tasks.md` để ghi kết quả kiểm thử. Nếu muốn dùng lâu dài, lưu riêng bản ghi đã rà trước khi dọn thư mục tạm. Chỉ sửa bốn tệp Markdown nguồn trong `tools/quai/spec-kit` trên nhánh thử khi chủ đích là cập nhật mẫu cho lần sau.

Nếu đã có môi trường Codex phù hợp, có thể mở thư mục thử và dùng `$speckit-clarify` để rà câu hỏi còn bỏ ngỏ. Bước tùy chọn này dùng hạn mức riêng. Mã game vẫn ở kho gốc, chạy Playwright tại đó. Spec Kit chỉ xác nhận cấu trúc hồ sơ, không chứng minh các tình huống trong phiếu đã đạt.

[Tích hợp Codex của GitHub](https://github.github.io/spec-kit/integrations/codex.html) · [Gói đã thử](https://pypi.org/project/specify-cli/1.5.1/)
