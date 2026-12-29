#!/usr/bin/env python3
"""Cài Gitleaks từ bản phát hành chính thức vào thư mục công cụ riêng."""
import argparse
import hashlib
import io
from pathlib import Path
import platform
import subprocess
import tarfile
import urllib.request
import zipfile

VERSION = "8.30.1"
# https://github.com/gitleaks/gitleaks/releases/tag/v8.30.1
SHA256 = {
    "darwin_arm64": "b40ab0ae55c505963e365f271a8d3846efbc170aa17f2607f13df610a9aeb6a5",
    "darwin_x64": "dfe101a4db2255fc85120ac7f3d25e4342c3c20cf749f2c20a18081af1952709",
    "linux_arm64": "e4a487ee7ccd7d3a7f7ec08657610aa3606637dab924210b3aee62570fb4b080",
    "linux_x64": "551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb",
    "windows_arm64": "b95f5e4f5c425cedca7ee203d9afd29597e692c4924a12ed42f970537c72cc0f",
    "windows_x64": "d29144deff3a68aa93ced33dddf84b7fdc26070add4aa0f4513094c8332afc4e",
}


def install(folder):
    platform_key = platform.system().lower() + "_" + {"amd64": "x64", "x86_64": "x64",
        "arm64": "arm64", "aarch64": "arm64"}.get(platform.machine().lower(), "")
    if platform_key not in SHA256:
        raise SystemExit("Chỉ hỗ trợ Linux, macOS và Windows trên x64/arm64.")
    win = platform_key.startswith("windows")
    name, suffix = ("gitleaks.exe", "zip") if win else ("gitleaks", "tar.gz")
    filename = f"gitleaks_{VERSION}_{platform_key}.{suffix}"
    url = f"https://github.com/gitleaks/gitleaks/releases/download/v{VERSION}/{filename}"
    with urllib.request.urlopen(url, timeout=90) as response:
        archive = response.read()
    if hashlib.sha256(archive).hexdigest() != SHA256[platform_key]:
        raise SystemExit("Sai SHA-256 của bản tải. Dừng trước khi giải nén.")
    if win:
        with zipfile.ZipFile(io.BytesIO(archive)) as bundle:
            binary = bundle.read(name)
    else:
        with tarfile.open(fileobj=io.BytesIO(archive), mode="r:gz") as bundle:
            binary = bundle.extractfile(name).read()
    folder.mkdir(parents=True, exist_ok=True)
    target = folder / name
    if target.is_symlink() or (target.exists() and target.read_bytes() != binary):
        raise SystemExit("Đã có tệp khác. Dùng thư mục mới để giữ nguyên bản cũ.")
    if not target.exists():
        with target.open("xb") as out:
            out.write(binary)
        target.chmod(0o755)
    output = subprocess.check_output([str(target), "version"], text=True)
    if output.strip() != VERSION:
        raise SystemExit("Phiên bản Gitleaks không khớp.")
    print(f"Gitleaks {VERSION} · SHA-256 OK · {target}")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("bin_dir", type=Path)
    install(cli.parse_args().bin_dir.expanduser().resolve())
