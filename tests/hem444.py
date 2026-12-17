"""Verify VN display fonts. Requires fonttools and Pillow built with libraqm."""
from pathlib import Path
from unicodedata import normalize
from fontTools.ttLib import TTFont
from PIL import ImageFont, features

DIST = Path(__file__).resolve().parents[1] / "dist"
tones = ("", "\u0300", "\u0301", "\u0309", "\u0303", "\u0323")
vi = {"Đ", "đ"} | {normalize("NFC", base + tone)
                    for base in "AĂÂEÊIOÔƠUƯYaăâeêioôơuưy" for tone in tones}
assert len(vi) == 146
assert features.check("raqm"), "Install Pillow with libraqm for Unicode shaping"
letters = {c for p in DIST.iterdir() if p.suffix in (".js", ".html", ".css")
           for c in normalize("NFC", p.read_text(encoding="utf-8")) if c.isalpha()}

for stem in ("Hem444", "Hem444Panel"):
    path = DIST / "assets" / "fonts" / (stem + ".ttf")
    with TTFont(path) as font:
        mapping = font.getBestCmap()
        missing = (letters | vi) - set(map(chr, mapping))
        assert not missing, (stem, sorted(missing))
        assert all(font["glyf"][mapping[ord(c)]].numberOfContours for c in vi)
    face = ImageFont.truetype(str(path), 96, layout_engine=ImageFont.Layout.RAQM)
    def render(s):
        pixels = face.getmask(s, mode="L")
        return face.getbbox(s), pixels.size, bytes(pixels)
    seen = set()
    for char in sorted(vi):
        glyph = render(char)
        assert glyph == render(normalize("NFD", char)), (stem, char, "NFD")
        assert glyph not in seen, (stem, char, "duplicate")
        seen.add(glyph)
    for line in ("QUẬN 444", "KÝ ỨC KẾT TINH", "Đột kích Huyết Sắt", "Hẻm Kim Giây"):
        assert render(line) == render(normalize("NFD", line)), (stem, line)
    print(stem, len(mapping), "code points,", len(seen), "distinct VN forms, NFC = NFD")
