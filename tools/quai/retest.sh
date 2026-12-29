#!/usr/bin/env bash
# Chạy chẩn đoán riêng, luôn giữ kết quả và giới hạn của lần kiểm tra gốc.
set -euo pipefail
umask 077
source "$(dirname "$0")/env.sh"
cd "$repo"
if [[ $# != 1 || ! "${1:-}" =~ ^[a-zA-Z0-9_-]+$ || ! -s "tests/$1.cjs" || -L "tests/$1.cjs" ]]; then
  echo 'Cần tên một bài, ví dụ bash tools/quai/retest.sh diban114' >&2
  exit 2
fi
if [[ -z "${CHROMIUM_PATH:-}" ]]; then
  CHROMIUM_PATH=$(node -p 'require("playwright").chromium.executablePath()')
fi
[[ "$CHROMIUM_PATH" = /* && -x "$CHROMIUM_PATH" ]] || { echo 'Thiếu Chromium. Hãy chạy setup.sh.' >&2; exit 2; }
tmp=$(cd "${TMPDIR:-/tmp}" && pwd -P)
case "$tmp/" in "$repo/"*) echo "Đặt TMPDIR ngoài kho game." >&2; exit 2 ;; esac
out=$(mktemp -d "$tmp/quai-retest.XXXXXXXX")
export QUAI_REAL_BROWSER="$CHROMIUM_PATH" CHROMIUM_PATH="$out/browser" TMPDIR="$out"
cat > "$CHROMIUM_PATH" <<'BROWSER'
#!/bin/bash
exec "$QUAI_REAL_BROWSER" --disable-gpu-compositing --disable-accelerated-2d-canvas "$@"
BROWSER
chmod 700 "$CHROMIUM_PATH"
exec > >(tee "$out/nhat-ky.txt") 2>&1
trap 's=$?; echo "Kết quả chạy lại · mã $s · $out/nhat-ky.txt"' EXIT
echo "Thử lại $1 · phần mềm dựng hình 2D · tối đa 800 giây"
if [[ -e .git ]]; then git rev-parse --verify HEAD; fi
"$CHROMIUM_PATH" --version
timeout -k 10 800 node "tests/$1.cjs"
