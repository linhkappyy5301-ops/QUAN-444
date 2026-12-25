#!/usr/bin/env python3
"""Dựng các trang lối vào cũ (/, /98/, /choi/, /tai/) thành trang chuyển sang bản đang chơi /11/.

Máy nào còn hồ sơ bản cũ thì được hỏi một câu, không tự chuyển: hồ sơ cũ và mới nằm riêng, không được làm người chơi tưởng mất."""
import pathlib
root=pathlib.Path(__file__).resolve().parent.parent
MAU='''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#16120e"><title>QUẬN 444: MẮT XANH VÀ MẮT NÂU</title>
<link rel="canonical" href="https://linhkappyy5301-ops.github.io/QUAN-444/11/"><link rel="icon" href="%(g)s11/choi/assets/duy-face.png">
<meta property="og:title" content="QUẬN 444: MẮT XANH VÀ MẮT NÂU"><meta property="og:type" content="website"><meta property="og:image" content="https://linhkappyy5301-ops.github.io/QUAN-444/11/menu-444-11.jpg"><meta property="og:url" content="https://linhkappyy5301-ops.github.io/QUAN-444/11/">
<script>
// Chỉ chuyển trang. Không đọc nội dung, không sửa, không xóa hồ sơ nào.
(()=>{let cu=false;try{cu=!!(localStorage.getItem('qt444-living-v1')||localStorage.getItem('qt444-tk77-v1'))}catch{}
if(cu)document.documentElement.className='hoi';else location.replace('%(g)s11/')})();
</script>
<noscript><meta http-equiv="refresh" content="0;url=%(g)s11/"></noscript>
<style>@font-face{font-family:Q;src:url(%(g)s11/choi/ButDe444.woff2)}*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-content:center;padding:24px;background:#16120e;color:#f3e4c3;font:18px/1.5 system-ui,sans-serif;text-align:center}main{visibility:hidden;max-width:420px}.hoi main{visibility:visible}h1{font:400 34px/1.1 Q,system-ui;margin:0 0 12px}p{margin:0 0 22px;color:#cdbb98}a{display:block;padding:15px;margin:12px 0;border:1px solid #8a6a3c;color:inherit;text-decoration:none;font-weight:700}a.moi{background:#a8301f;border-color:#a8301f;color:#fff}a:focus-visible{outline:3px solid #ffd58a;outline-offset:3px}</style></head>
<body><main><h1>Quận 444 có bản mới</h1><p>Bản mới có cốt truyện riêng và hồ sơ riêng. Hồ sơ bản cũ của bạn vẫn còn trên máy này.</p><a class="moi" href="%(g)s11/">Vào bản mới</a><a href="%(g)s98/ban-cu.html">Mở bản cũ với hồ sơ cũ</a></main></body></html>
'''
for p,g in [('index.html','./'),('98/index.html','../'),('choi/index.html','../'),('tai/index.html','../')]:
    (root/p).write_text(MAU%{'g':g})
print('đã dựng 4 lối vào')
