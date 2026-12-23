#!/usr/bin/env python3
"""Dựng 11/dau-di-ban.html từ 11/index.html. Chạy lại mỗi khi index.html đổi: python3 tools/dau-di-ban.py

Trang này là máy của bản hiện tại, bỏ các lớp vẽ phố mới để lộ phố bản cũ, thêm phần cốt truyện dị bản."""
import re,sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent/'11'
BO=['v10-world','v10-pho','v10-districts','v13-street','v13-tide','v14-paving','v14-props','v14-facades','v21-street','v21-tide']
def build():
    t=(root/'index.html').read_text()
    for d in BO:
        t,n=re.subn(r'<script src="%s\.js[^>]*></script>\n?'%re.escape(d),'',t);assert n==1,d
    t,n=re.subn(r'(<script src="v10-preview\.js[^>]*></script>)',r'<script src="v31-bong.js?v=115"></script>\1<script src="v33-lenh.js?v=115"></script>',t);assert n==1
    t=re.sub(r'<link rel="canonical"[^>]*>','<meta name="robots" content="noindex">',t,count=1)
    t=re.sub(r'<link rel="manifest"[^>]*>','',t)
    a='</body></html>';assert a in t
    return t.replace(a,'<script src="v33-diban.js?v=1200"></script>'+a)
if __name__=='__main__':
    out=root/'dau-di-ban.html';new=build()
    if '--kiem' in sys.argv:sys.exit(0 if out.read_text()==new else 'dau-di-ban.html cũ hơn index.html, chạy lại tools/dau-di-ban.py')
    out.write_text(new);print('đã dựng',out)
