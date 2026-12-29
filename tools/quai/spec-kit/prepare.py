"""Dựng hồ sơ thử QUẬN 444 bằng GitHub Spec Kit, ngoài thư mục game."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

VERSION = "1.5.1"
src = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--cli", default="specify", help="Đường dẫn tới specify")
cli = shutil.which(parser.parse_args().cli)
if not cli:
    raise SystemExit(f"Thiếu specify-cli=={VERSION}.")
cli = str(Path(cli).absolute())

tmp = Path(os.environ.get("TMPDIR") or "/tmp").resolve(strict=True)
game = src.parents[2] if src.parts[-3:] == ("tools", "quai", "spec-kit") else src
if tmp.is_relative_to(game):
    raise SystemExit("Chọn TMPDIR bên ngoài thư mục game.")
root = Path(tempfile.mkdtemp(prefix="quai-spec-", dir=tmp))
project = root / "lab"
env = dict(PATH=os.environ["PATH"], HOME=str(root), TMPDIR=str(root),
           NO_COLOR="1", DO_NOT_TRACK="1", PYTHONDONTWRITEBYTECODE="1",
           PYTHONUTF8="1")


def run(*args, cwd=project):
    result = subprocess.run(args, cwd=cwd, env=env, text=True, capture_output=True,
                            timeout=60, encoding="utf-8")
    if result.returncode:
        raise SystemExit(result.stderr or result.stdout or "Spec Kit gặp lỗi.")
    return result.stdout.strip()


if run(cli, "--version", cwd=root) != f"specify {VERSION}":
    raise SystemExit(f"Cần đúng specify-cli=={VERSION}.")
run(cli, "init", "lab", "--integration", "codex", "--script", "sh",
    "--integration-options=--events false", "--non-interactive",
    "--ignore-agent-tools", cwd=root)
kit = project / ".specify"
skills = project / ".agents/skills"
for name in ("specify", "plan", "tasks", "constitution"):
    if not (skills / f"speckit-{name}/SKILL.md").is_file():
        raise SystemExit(f"Thiếu speckit-{name}.")
if (project / ".codex/config.toml").exists() or (project / ".git").exists():
    raise SystemExit("Hồ sơ thử không được chứa cấu hình Codex hoặc kho Git.")
shutil.copyfile(src / "constitution.md", kit / "memory/constitution.md")
scripts = kit / "scripts/bash"
run("bash", scripts / "create-new-feature.sh", "--json", "--short-name", "sau-tran",
    "Thử điều hướng sau trận")
feature = project / "specs/001-sau-tran"
for name in ("spec.md", "plan.md", "tasks.md"):
    shutil.copyfile(src / name, feature / name)
out = run("bash", scripts / "check-prerequisites.sh", "--json",
          "--require-spec", "--require-tasks", "--include-tasks")
if Path(json.loads(out)["FEATURE_DIR"]).resolve() != feature:
    raise SystemExit("Spec Kit chọn sai hồ sơ.")
print(f"Spec Kit {VERSION} · Đủ hồ sơ sau trận · {project}")
