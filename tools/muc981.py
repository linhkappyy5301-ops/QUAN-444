"""Build Quận 444 lettering with fonttools[woff]. Run python tools/muc981.py.
Display ink derives from our drawn Bến Tàu alphabet. Reading ink derives from
the two bundled Saira SemiCondensed cuts. See sairasemicondensed.txt (OFL).
"""
import math
import random
import zlib
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools.pens.ttGlyphPen import TTGlyphPen

FONTS = Path(__file__).resolve().parents[1]/'choi'/'assets'/'fonts'


class Cut(BasePen):
    # A broken knife stroke cuts in at long edges. Keeping the stem, dot and
    # horn separate makes Ậ, Ữ and Ợ readable even at a 12px cap height.
    def __init__(self, glyphs, name, sign):
        super().__init__(glyphs)
        self.out = TTGlyphPen(None)
        self.sign = sign
        self.rand = random.Random(zlib.crc32(name.encode()))
        self.slant = .057 if sign else .071
        self.lean = self.rand.uniform(-.026,.028) if sign else 0
        self.row = self.rand.randint(-11,9) if sign else 0

    def coord(self, pt):
        x,y=pt
        return round(x*(1 if self.sign else .93) + (y-326)*(self.slant+self.lean)),round(y+self.row)

    def _moveTo(self, p):
        self.first=self.at=p
        self.out.moveTo(self.coord(p))

    def _lineTo(self, p):
        x,y=self.at
        dx,dy=p[0]-x,p[1]-y
        self.at=p
        length=math.hypot(dx,dy)
        if length>=(110 if self.sign else 152):
            # TrueType outlines wind clockwise on the outside. Positive
            # cuts point into the ink. Shallow nicks on reading text only.
            r=self.rand
            a,b=dy/length,-dx/length
            def mark(q,d):
                self.out.lineTo(self.coord((x+dx*q+a*d,y+dy*q+b*d)))
            n=max(1,int(length/(118 if self.sign else 237)))
            for i in range(n):
                t=(i+r.uniform(.25,.69))/n
                if self.sign:
                    mark(t-.105/n,r.uniform(-7,6))
                    mark(t,r.uniform(-8,4))
                    mark(t+.14/n,r.uniform(18,49))
                    mark(t+.094/n,r.uniform(-5,6))
                    mark(t+.18/n,r.uniform(-10,2))
                else:
                    mark(t-.095/n,r.uniform(-3,4))
                    if length>=230 and r.random()>.32:
                        mark(t+.075/n,r.uniform(9,22))
                    mark(t+.049/n,r.uniform(-3,2))
        self.out.lineTo(self.coord(p))

    def _qCurveToOne(self, b, c):
        self.at=c
        self.out.qCurveTo(self.coord(b),self.coord(c))

    def _closePath(self):
        if self.at!=self.first:self._lineTo(self.first)
        self.out.closePath()


def build(src,dest,sign=False,bold=False):
    font=TTFont(FONTS/src,recalcTimestamp=False)
    original=font.getGlyphSet()
    drawn={}
    for name in font.getGlyphOrder():
        cut=Cut(original,name,sign)
        original[name].draw(cut)
        drawn[name]=cut.out.glyph()
    for name,g in drawn.items():
        font['glyf'][name]=g
        g.recalcBounds(font['glyf'])
        w,_=font['hmtx'][name]
        font['hmtx'][name]=(round(w*(1 if sign else .93)),g.xMin)
    for k in ('cvt ','prep','fpgm','hdmx','VDMX','LTSH','DSIG','STAT'):
        if k in font:del font[k]
    family='Q444 Mau Kho' if sign else 'Q444 Bui Sat'
    style='Bold' if bold or sign else 'Regular'
    ps=family.replace(' ','')+'-'+style
    names={1:family,2:style,3:ps+'-981',4:family+' '+style,5:'Version 1.000',6:ps,16:family,17:style}
    table=font['name']
    table.names=[n for n in table.names if n.nameID not in (*names,18,21,22,25)]
    for i,s in names.items():table.setName(s,i,3,1,1033)
    os=font['OS/2']
    os.usWeightClass=800 if sign else (700 if bold else 500)
    os.fsSelection=(os.fsSelection&~97)|(32 if style=='Bold' else 64)
    font['head'].macStyle=1 if style=='Bold' else 0
    font['head'].modified=3880483200
    font.flavor='woff2'
    path=FONTS/(dest+'.woff2')
    font.save(path)
    verify=TTFont(path)
    assert all(ord(c) in verify.getBestCmap() for c in 'QuậnĐảoTrụSởTủđồChơiKháchHồiMáuĐiểmDanhẢnhBữaTiệc444')
    print(path.name,path.stat().st_size)


if __name__=='__main__':
    build('Q444BenTauPunk.woff2','MauKho981',True)
    for weight,suffix in [(500,''),(700,'Dam')]:
        build(f'sairasemicondensed{weight}.ttf','BuiSat'+suffix+'981',bold=weight==700)
