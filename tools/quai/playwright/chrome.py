"""Chrome for Testing dành cho Playwright 1.66.1 trên Linux x86-64."""
import hashlib
import pathlib
import platform
import shutil
import sys
import tempfile
import urllib.request
import zipfile

VERSION = "161.0.8219.4"
SHA256 = "5a72bbd73f9031eaca95a604d8e0c2a88286bf35109f2036928ca28c0152a430"
NAME = "chrome-headless-shell-linux64"
URL = f"https://storage.googleapis.com/chrome-for-testing-public/{VERSION}/linux64/{NAME}.zip"


def install(target):
    if (platform.system(), platform.machine()) != ("Linux", "x86_64"):
        raise SystemExit("Bản Chrome này chỉ dành cho Linux x86-64.")
    if target.exists() or target.is_symlink():
        raise SystemExit("Thư mục Chrome đã tồn tại. Kiểm tra QUAI_HOME trước khi tiếp tục.")
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=target.parent) as folder:
        tmp = pathlib.Path(folder)
        archive = tmp / "chrome.zip"
        with urllib.request.urlopen(URL, timeout=120) as response, archive.open("xb") as out:
            shutil.copyfileobj(response, out)
        with archive.open("rb") as src:
            if hashlib.file_digest(src, "sha256").hexdigest() != SHA256:
                raise SystemExit("Sai SHA-256 của Chrome. Dừng trước khi giải nén.")
        with zipfile.ZipFile(archive) as package:
            package.extractall(tmp)
        (tmp / NAME / "chrome-headless-shell").chmod(0o700)
        (tmp / NAME).rename(target)


if __name__ == "__main__":
    install(pathlib.Path(sys.argv[1]))
