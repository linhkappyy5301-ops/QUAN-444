#!/usr/bin/env bash
# Chạy đủ: bash tests/chay.sh · Chạy riêng: bash tests/chay.sh v30 dung11
cd "$(dirname "$0")/.." || exit 1
bai=("$@")
if (( $# == 0 )); then
  bai=(story1444 v30 dung11 net1141 anhsang131 ro132 net133
       sua134 muot135 soi136 gon137 chieu138 nhe138 doi1403 polish141 ui142
       portrait1421 portrait1421-skins portrait1421-battle tile444 join1423 keo1423 skin1425 nhat1425 loive1473 new444
       diban114 doithuong118 pho143 viec143
       xk-loi1479 xk-muot1479 xk-hem1479 xk-iphone1479 xk-giaodien1479 xk-tyle1479 hem1480 tran1490 quan1500 no-photo1505 chusau1506 on-dinh1507 kho1506 tru-so1506 chu1506 binh1506 dao-da1508 nhe1510)
fi

log=$(mktemp) || exit 1
trap 'rm -f "$log"' EXIT
hong=0
for f in 11/choi/*.js 11/low-poly/*.js; do
  [[ ${f##*/} == gom-* ]] && continue
  if ! node --check "$f" >"$log" 2>&1; then
    hong=1
    echo "✗ cú pháp $f"
    head -n 6 "$log" | cut -c1-240
  fi
done
if (( hong == 0 )); then echo "✓ cú pháp"; fi
if python3 tools/gom.py --kiem >"$log" 2>&1; then
  echo "✓ bản gom khớp file nguồn"
else
  hong=1
  echo "✗ kiểm tra bản gom"
  tail -n 6 "$log" | cut -c1-240
fi

tong=${#bai[@]}
qua=0
i=0
for t in "${bai[@]}"; do
  ((i+=1))
  echo "[$i/$tong] $t"
  if [[ -z $t || $t == */* || ! -f tests/$t.cjs || ! -s tests/$t.cjs ]]; then
    echo "✗ thiếu bài kiểm tra hoặc tệp rỗng: tests/$t.cjs"
    continue
  fi
  if timeout -k 10 300 node "tests/$t.cjs" >"$log" 2>&1; then
    ((qua+=1))
    echo "✓ $t"
    grep -F 'Xem lại ' "$log" | cut -c1-180
  else
    ma=$?
    if (( ma == 124 )); then
      echo "✗ $t quá 300 giây"
    else
      echo "✗ $t (mã thoát $ma)"
    fi
    if (( $(wc -l <"$log") > 24 )); then
      head -n 8 "$log" | cut -c1-240
      echo '…'
    fi
    tail -n 24 "$log" | cut -c1-240
  fi
done
echo "Qua $qua/$tong bài · Hỏng $((tong-qua)) bài"
if (( hong || qua != tong )); then
  echo "CÓ BÀI HỎNG"
  exit 1
fi
echo "TẤT CẢ QUA"
