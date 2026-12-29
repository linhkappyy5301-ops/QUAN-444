#!/usr/bin/env bash
# Cài một lần vào bộ nhớ đệm riêng. Không sửa cấu hình Git, Codex hay nhánh chính.
set -euo pipefail
umask 077
source "$(dirname "$0")/env.sh"
for tool in uv python3 node npm git timeout; do
  command -v "$tool" >/dev/null || { echo "Thiếu $tool" >&2; exit 2; }
done
node -e 'const [m,n]=process.versions.node.split(".").map(Number); if(m!==24||n<15){console.error("Dùng Node.js 24 LTS mới nhất"); process.exit(2)}'
mkdir -p "$QUAI_HOME"
if [[ ! -f "$QUAI_HOME/.quai-lab" ]]; then
  [[ -z "$(ls -A "$QUAI_HOME")" ]] || { echo 'Chọn QUAI_HOME trống dành riêng cho bộ thử.' >&2; exit 2; }
  touch "$QUAI_HOME/.quai-lab"
fi
install_node() {
  local src=$1 dst=$2
  mkdir -p "$dst"
  cp "$src/package.json" "$src/package-lock.json" "$dst/"
  npm ci --prefix "$dst" --ignore-scripts --no-audit --no-fund --prefer-offline
}
install_node "$qa/playwright" "$QUAI_HOME/npm"
if [[ -z "${CHROMIUM_PATH:-}" && "$(uname -sm)" = "Linux x86_64" ]]; then
  python3 "$qa/playwright/chrome.py" "$quai_cft"
  "$quai_cft/chrome-headless-shell" --version
elif [[ -z "${CHROMIUM_PATH:-}" ]]; then
  node "$NODE_PATH/playwright/cli.js" install chromium --no-shell
else
  [[ -x "$CHROMIUM_PATH" && "$CHROMIUM_PATH" = /* ]] || { echo 'CHROMIUM_PATH cần đường dẫn tuyệt đối tới trình duyệt chạy được.' >&2; exit 2; }
  "$CHROMIUM_PATH" --version
fi
install_node "$qa/promptfoo" "$QUAI_PROMPTFOO_DIR"
[[ -x "$QUAI_HOME/venv/bin/python" ]] || uv venv --python 3.12 "$QUAI_HOME/venv"
uv pip install --python "$QUAI_HOME/venv/bin/python" -r "$qa/spec-kit/requirements.txt"
python3 "$qa/gitleaks/install.py" "$QUAI_HOME/bin"
echo "Đã cài tại $QUAI_HOME. Chạy bash tools/quai/check.sh để kiểm tra."
