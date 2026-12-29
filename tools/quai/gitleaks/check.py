#!/usr/bin/env python3
"""Quét thư mục hiện tại, hoặc phần đã stage, hoặc lịch sử Git cục bộ. Không gửi dữ liệu."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

VERSION = "8.30.1"
ENV = {k: v for k, v in os.environ.items() if not k.startswith(("GIT_", "GITLEAKS_"))}
ENV.update(GIT_ALLOW_PROTOCOL="", GIT_NO_LAZY_FETCH="1", GIT_TERMINAL_PROMPT="0")
TOOL = os.environ.get("GITLEAKS_BIN") or shutil.which("gitleaks")


def run(cmd, folder):
    return subprocess.run(cmd, cwd=folder, capture_output=True, env=ENV, timeout=600)


def scan(root, mode, raw=False):
    flags = ["dir"]
    if mode != "worktree":
        repo = run(["git", "rev-parse", "--show-toplevel"], root)
        if repo.returncode or not root.samefile(os.fsdecode(repo.stdout.strip())):
            raise ValueError("Cần thư mục gốc của kho Git.")
        flags = (["git", "--pre-commit", "--staged"] if mode == "staged"
                 else ["git", "--log-opts=--all --full-history"])
    with tempfile.TemporaryDirectory() as tmp:
        config = Path(tmp) / "rules.toml"
        if raw:
            config.write_text("[extend]\nuseDefault = true\n", encoding="utf-8")
        else:
            config = Path(__file__).resolve().with_name("rules.toml")
        ignore = Path(tmp) / ".gitleaksignore"
        ignore.touch()
        result = run([TOOL, *flags, "--no-banner", "--no-color", "--redact=100",
                      "--config", str(config), "--gitleaks-ignore-path", str(ignore),
                      "--ignore-gitleaks-allow", "--report-format", "json",
                      "--report-path", "-", "--exit-code", "7", "."], root)
    if result.returncode not in (0, 7) or b" ERR " in result.stderr:
        raise ValueError("Quét chưa hoàn tất.")
    rows = json.loads(result.stdout)
    if not isinstance(rows, list) or bool(rows) != (result.returncode == 7):
        raise ValueError("Báo cáo không hợp lệ.")
    # Chỉ lấy số dòng, vị trí và tên quy tắc. Không xuất đoạn mã, khóa hoặc nhật ký Git.
    return [(x["File"], x["StartLine"], x["RuleID"]) for x in rows]


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--raw", action="store_true", help="Quét với luật gốc, không dùng ngoại lệ dự án")
    group = cli.add_mutually_exclusive_group()
    for name in ("self-test", "history", "staged"):
        group.add_argument("--" + name, action="store_true")
    cli.add_argument("root", type=Path, nargs="?", default=Path.cwd())
    args = cli.parse_args()
    if not TOOL or run([TOOL, "version"], Path.cwd()).stdout.strip() != VERSION.encode():
        print("Cần Gitleaks " + VERSION + ". Kiểm tra GITLEAKS_BIN hoặc PATH.")
        return 2
    if args.self_test:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            file = root / "11/choi/roster72.js"
            file.parent.mkdir(parents=True)
            file.write_text("Quan 444 - du lieu thu nghiem\n", encoding="utf-8")
            if scan(root, "worktree"):
                raise ValueError("Báo nhầm dữ liệu sạch.")
            reference = "globalThis.Q75"
            file.write_text(f"const api={reference};\n", encoding="utf-8")
            if scan(root, "worktree") or not scan(root, "worktree", raw=True):
                raise ValueError("Ngoại lệ cho biến đội hình không khớp.")
            other = root / "other.js"
            other.write_bytes(file.read_bytes())
            if not scan(root, "worktree"):
                raise ValueError("Ngoại lệ sai đường dẫn.")
            other.unlink()
            wrong = "qt444-huongdan-v1"
            file.write_text(f"const KEY='{wrong}';\n", encoding="utf-8")
            if not any(rule == "generic-api-key" for _, _, rule in scan(root, "worktree")):
                raise ValueError("Ngoại lệ sai giá trị trong cùng tệp.")
            marker = "ghp_" + "abcdEFghIJkLmnOpQR1234567890abCde999"
            file.write_text("github_token=" + marker + "\n", encoding="utf-8")
            if not any(rule == "github-pat" for _, _, rule in scan(root, "worktree")):
                raise ValueError("Không phát hiện mẫu thử.")
        print("Gitleaks " + VERSION + " · 5/5 mẫu đạt, gồm đúng đường dẫn và chuỗi giả cùng tệp.")
        return 0
    mode = "history" if args.history else "staged" if args.staged else "worktree"
    root = args.root.resolve(strict=True)
    findings = scan(root, mode, args.raw)
    print(f"Gitleaks {VERSION} · {mode} · {len(findings)} cảnh báo")
    for path, line, rule in findings[:20]:
        print(f"  {json.dumps(path, ensure_ascii=False)} dòng {line} ({rule})")
    if len(findings) > 20:
        print("Chỉ hiển thị 20 vị trí đầu tiên.")
    return int(bool(findings))


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError):
        print("Gitleaks chưa xác minh được. Kiểm tra công cụ, thư mục, dữ liệu Git và thời gian chạy.")
        raise SystemExit(2)
