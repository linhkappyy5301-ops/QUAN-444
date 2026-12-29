# Gọi từ setup.sh hoặc check.sh. Không ghi cấu hình vào máy hay vào game.
qa=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)
repo=$(cd "$qa/../.." && pwd -P)
QUAI_HOME=${QUAI_HOME:-${XDG_CACHE_HOME:-$HOME/.cache}/quan-444/qa-v1}
QUAI_HOME=$(python3 -c 'from pathlib import Path; import sys; print(Path(sys.argv[1]).expanduser().resolve())' "$QUAI_HOME")
if [[ "$QUAI_HOME" = / || "$QUAI_HOME/" == "$repo/"* || "$repo/" == "$QUAI_HOME/"* ]]; then
  echo "Hãy chọn QUAI_HOME riêng ngoài kho game." >&2
  return 2
fi
export QUAI_HOME
export QUAI_PROMPTFOO_DIR="$QUAI_HOME/eval"
export GITLEAKS_BIN="$QUAI_HOME/bin/gitleaks"
export QUAI_SPECIFY="$QUAI_HOME/venv/bin/specify"
export NODE_PATH="$QUAI_HOME/npm/node_modules"
export PLAYWRIGHT_BROWSERS_PATH="$QUAI_HOME/browsers"
quai_cft="$PLAYWRIGHT_BROWSERS_PATH/cft-161.0.8219.4-linux64"
if [[ -z "${CHROMIUM_PATH:-}" && -x "$quai_cft/chrome-headless-shell" ]]; then
  export CHROMIUM_PATH="$quai_cft/chrome-headless-shell"
fi
export DO_NOT_TRACK=1 UV_NO_PROGRESS=1
export PROMPTFOO_DISABLE_TELEMETRY=1 PROMPTFOO_DISABLE_UPDATE=1
unset FILE_143 QUAI_SKIN_PROOF QUAI_BUILD PREVIEW_DIR
