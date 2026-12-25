#!/usr/bin/env bash
# bash tests/chay.sh · chạy các bài kiểm tra của bản đang chơi (11/), khoảng 10 phút. Kèm tên để chạy riêng: bash tests/chay.sh v30 dung11
cd "$(dirname "$0")/.." || exit 1
bai=("$@"); [ ${#bai[@]} -eq 0 ] && bai=(doithuong118 diban114 v30 dung11 net1141 anhsang131 ro132 net133 sua134 muot135 soi136 gon137 chieu138 nhe138)
hong=0; log=$(mktemp)
loi=0; while IFS= read -r f; do node --check "$f" 2>"$log" || { loi=1; echo "✗ cú pháp $f"; head -4 "$log"; }; done < <(find 11/choi 11/low-poly -maxdepth 1 -name '*.js' ! -name 'gom-*')
[ $loi = 0 ] && echo "✓ cú pháp" || hong=1
if python3 tools/gom.py --kiem >"$log" 2>&1; then echo "✓ bản gom khớp file nguồn"; else hong=1; echo "✗ chạy lại: python3 tools/gom.py"; fi
for t in "${bai[@]}"; do
  [ -f "tests/$t.cjs" ] || { echo "– bỏ qua $t (nhánh này chưa có)"; continue; }
  if timeout 300 node "tests/$t.cjs" >"$log" 2>&1; then echo "✓ $t"; else hong=1; echo "✗ $t"; grep -m5 -iE 'assert|error' "$log" | cut -c1-240; fi
done
rm -f "$log"; [ $hong = 0 ] && echo "TẤT CẢ QUA" || echo "CÓ BÀI HỎNG"; exit $hong
