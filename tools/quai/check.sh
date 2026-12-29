#!/usr/bin/env bash
# Kiểm tra cục bộ theo yêu cầu, không tự cài đặt hay phát hành.
set -euo pipefail
umask 077
source "$(dirname "$0")/env.sh"
cd "$repo"
if (( $# > 1 )) || [[ ${1:-} != "" && $1 != --full ]]; then
  echo 'Cách dùng: bash tools/quai/check.sh [--full]' >&2
  exit 2
fi
if [[ ! -x "$QUAI_SPECIFY" || ! -x "$GITLEAKS_BIN" || ! -d "$QUAI_PROMPTFOO_DIR/node_modules/promptfoo" || ! -d "$NODE_PATH/@playwright/mcp" ]]; then
  echo "Cần cài trước bằng bash tools/quai/setup.sh với cùng QUAI_HOME." >&2
  exit 2
fi
tmp=$(cd "${TMPDIR:-/tmp}" && pwd -P)
case "$tmp/" in "$repo/"*) echo "Đặt TMPDIR ngoài kho game." >&2; exit 2 ;; esac
out=$(mktemp -d "$tmp/quai-qa.XXXXXXXX")
echo "Bằng chứng trong $out"
exec > >(tee "$out/nhat-ky.txt") 2>&1
trap 's=$?; if ((s)); then echo "DỪNG · mã $s · xem $out/nhat-ky.txt"; fi' EXIT
export TMPDIR="$out" PREVIEW_DIR="$out"
mkdir -p "$out/mcp"
if [[ -z "${CHROMIUM_PATH:-}" ]]; then
  CHROMIUM_PATH=$(node -p 'require("playwright").chromium.executablePath()')
fi
[[ -x "$CHROMIUM_PATH" && "$CHROMIUM_PATH" = /* ]] || { echo "Thiếu Chromium. Đặt CHROMIUM_PATH tuyệt đối."; exit 2; }
export CHROMIUM_PATH
"$CHROMIUM_PATH" --version
node -e '
const assert=require("node:assert/strict");
assert.equal(require("playwright/package.json").version,"1.66.1");
assert.equal(require(process.env.NODE_PATH+"/@playwright/mcp/package.json").version,"0.0.88");
console.log("Playwright 1.66.1 · MCP 0.0.88")'
build=$(python3 - <<'PY'
import pathlib, re
def version(page):
    src=pathlib.Path(page).read_text(encoding="utf-8")
    m=re.search(r"<title>QUẬN 444 (\d+\.\d+\.\d+)\b",src)
    if not m: raise SystemExit("Thiếu phiên bản trong "+page)
    return m[1]
expected=version("11/goc.html")
if expected != version("11/index.html"): raise SystemExit("Tiêu đề nguồn và bản gom không khớp")
print(expected)
PY
)
echo "QUẬN 444 $build · Chromium mô phỏng, hồ sơ khách"
if [[ -e .git ]]; then
  git rev-parse --verify HEAD
  if [[ -n "$(git status --porcelain --untracked-files=normal)" ]]; then echo "Thư mục có thay đổi ngoài commit." ; fi
else
  echo "Bản giải nén không có lịch sử Git"
fi
"$QUAI_HOME/venv/bin/python" -B "$qa/spec-kit/prepare.py" --cli "$QUAI_SPECIFY"
python3 "$qa/gitleaks/check.py" --self-test
python3 "$qa/gitleaks/check.py" "$repo"
python3 tools/gom.py --kiem
timeout -k 10 120 "$QUAI_HOME/venv/bin/python" -B "$qa/playwright/mcp_smoke.py" "$build" "$out/mcp"
node "$qa/promptfoo/check.cjs"
# Chỉ ghi đạt khi toàn bộ phép thử (gồm cả tải lại và ảnh chậm) trả mã 0.
result=pass
QUAI_BUILD="$build" QUAI_SKIN_PROOF="$out/kiem-tra.png" timeout -k 10 300 node tests/skin1425.cjs || result=fail
python3 - "$out/report.json" "$build" "$result" <<'PY'
import json,sys
with open(sys.argv[1],"x",encoding="utf-8") as stream:
    json.dump(dict(version=sys.argv[2],environment="chromium-emulated",scope="skin-check",
                   result=sys.argv[3],evidence="kiem-tra.png"), stream,indent=2)
PY
[[ $result == pass ]] || { echo 'Kiểm tra trang phục trượt. Không xác nhận đạt.'; exit 1; }
node "$qa/promptfoo/check.cjs" "$out/report.json" "$build"
timeout -k 10 300 node tests/duong143.cjs
if [[ ${1:-} == --full ]]; then
  bash tests/chay.sh
  for name in ui143 hang143 pho143 viec143; do
    echo "Kiểm tra $name"
    timeout -k 10 420 node "tests/$name.cjs"
  done
fi
echo "Đạt bộ kiểm tra ${1:-nhanh} · kết quả nằm trong $out"
