"""14.7.7 · Dựng hai bộ chữ duy nhất của game từ chữ có sẵn trong repo.
ChuHem1477 = Hem444Panel (chữ đọc, nút, HUD). ChuDe1477 = DeMoc16 (tiêu đề).
Cả hai dùng chữ hoa nhỏ thay chữ thường nên mọi nhãn cùng một dáng.
Riêng tên "lêDUY" giữ đúng chữ l, ê thường (luật của chủ dự án).
Chạy: python3 tools/chu1477.py (cần fonttools, brotli)."""
import pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
D=pathlib.Path(__file__).parent.parent/'11/choi'
def ve(src,g,tr):
    gs=src.getGlyphSet();r=DecomposingRecordingPen(gs);gs[g].draw(r);p=TTGlyphPen(None);r.replay(TransformPen(p,tr));gl=p.glyph();gl.recalcBounds(None);return gl
def dat(t,ten,gl,adv,cp=None):
    if ten not in t.getGlyphOrder():t.setGlyphOrder(t.getGlyphOrder()+[ten])
    t['glyf'].glyphs[ten]=gl;t['hmtx'][ten]=(round(adv),gl.xMin if gl.numberOfContours else 0)
    if cp:
        for s in t['cmap'].tables:
            if s.isUnicode():s.cmap[cp]=ten
def mot(nguon,ra,ho,hoanho=None,phu=None):
    t=TTFont(D/nguon);c=dict(t.getBestCmap());u=t['head'].unitsPerEm
    for x in ('GSUB','GPOS','GDEF','DSIG','HVAR','MVAR','gvar','fvar','avar','STAT'):
        if x in t:del t[x]
    thap=phu or t;tc=thap.getBestCmap();k=u/thap['head'].unitsPerEm
    for ch,ten in (('l','l.ten'),('ê','ecirc.ten')):
        g=tc[ord(ch)];dat(t,ten,ve(thap,g,(k,0,0,k,0,0)),thap['hmtx'][g][0]*k)
    if hoanho:
        for cp,g in list(c.items()):
            hoa=chr(cp).upper()
            if chr(cp).isalpha() and hoa!=chr(cp) and len(hoa)==1 and ord(hoa) in c:
                G=c[ord(hoa)];dat(t,'nho%04X'%cp,ve(t,G,(hoanho,0,0,hoanho,0,0)),t['hmtx'][G][0]*hoanho+.018*u,cp)
    def lat(a,b):
        g=c[ord(a)];adv=t['hmtx'][g][0];dat(t,'lat%04X'%ord(b),ve(t,g,(-1,0,0,1,adv,0)),adv,ord(b))
    if ord('‹') not in c:lat('›','‹')
    if ord('«') not in c and ord('»') in c:lat('»','«')
    c=dict(t.getBestCmap())
    for a,b in {'❯':'›','❮':'‹','▸':'▶','⋯':'…'}.items():
        if ord(a) not in c and ord(b) in c:
            for s in t['cmap'].tables:
                if s.isUnicode():s.cmap[ord(a)]=c[ord(b)]
    c=t.getBestCmap();n=lambda x:c[ord(x)]
    addOpenTypeFeaturesFromString(t,"languagesystem DFLT dflt;languagesystem latn dflt;\nlookup A{sub %s by l.ten;}A;lookup B{sub %s by ecirc.ten;}B;\nfeature ccmp{sub %s'lookup A %s'lookup B %s %s %s;}ccmp;"%(n('l'),n('ê'),n('l'),n('ê'),n('D'),n('U'),n('Y')))
    h=t['hhea'];o=t['OS/2'];h.ascent=o.sTypoAscender=o.usWinAscent=round(1.24*u);h.descent=o.sTypoDescender=-round(.37*u);o.usWinDescent=round(.37*u);h.lineGap=o.sTypoLineGap=0
    for r in t['name'].names:
        if r.nameID in(1,4,16):r.string=ho
        if r.nameID==6:r.string=ho.replace(' ','')
    t.flavor='woff2';t.save(D/ra);print(ra,(D/ra).stat().st_size,'chữ')
mot('assets/fonts/Hem444Panel.ttf','ChuHem1477.woff2','Chu Hem 1477',phu=TTFont(D/'VietMoc16.woff2'))
mot('DeMoc16.woff2','ChuDe1477.woff2','Chu De 1477',.84)
