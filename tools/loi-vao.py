#!/usr/bin/env python3
"""Dựng các trang lối vào cũ (/, /98/, /choi/, /tai/) thành trang chuyển sang bản đang chơi /11/.
Bản cũ đã gỡ ngày 25/12/2026 theo ý chủ dự án. Hồ sơ bản cũ còn trên máy người chơi, trang này không đọc cũng không xóa."""
import pathlib
root=pathlib.Path(__file__).resolve().parent.parent
MAU='''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#16120e"><title>QUẬN 444: MẮT XANH VÀ MẮT NÂU</title>
<link rel="canonical" href="https://linhkappyy5301-ops.github.io/QUAN-444/11/"><link rel="icon" href="%(g)s11/choi/assets/duy-face.png">
<meta property="og:title" content="QUẬN 444: MẮT XANH VÀ MẮT NÂU"><meta property="og:type" content="website"><meta property="og:image" content="https://linhkappyy5301-ops.github.io/QUAN-444/11/menu-444-11.jpg"><meta property="og:url" content="https://linhkappyy5301-ops.github.io/QUAN-444/11/">
<meta http-equiv="refresh" content="2;url=%(g)s11/">
<script>
location.replace('%(g)s11/');
// Máy từng cài bản chơi ngoại tuyến cũ: gọi bản dọn dẹp để trả lại khoảng 100 MB.
if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(a=>a.forEach(r=>r.update())).catch(()=>{});
</script>
<style>body{margin:0;min-height:100svh;display:grid;place-content:center;background:#16120e;color:#f3e4c3;font:18px/1.5 system-ui,sans-serif}a{color:inherit}</style></head>
<body><a href="%(g)s11/">Vào Quận 444</a></body></html>
'''
for p,g in [('index.html','./'),('98/index.html','../'),('choi/index.html','../'),('tai/index.html','../')]:
    (root/p).parent.mkdir(exist_ok=True);(root/p).write_text(MAU%{'g':g})
print('đã dựng 4 lối vào')
