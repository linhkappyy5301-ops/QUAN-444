"""Bến Tàu Punk, compact Vietnamese display lettering for Quận 444.

Run python tools/bentau96.py with fonttools[woff] available. Reuse our
existing mark library, terminal signs and operators from bentau95.py.
Coordinates use a 700-unit cap height on a 1000-unit em. Counter shapes
are cut in the opposite winding from their surrounding silhouettes.
"""
from pathlib import Path
import unicodedata as ud
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.reverseContourPen import ReverseContourPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from bentau95 import faces as original, shape, shift

faces=original.copy()

def cut(letter,*paths):
    width=original[letter][0]
    faces[letter]=(width,[shape(p) if isinstance(p,str) else p for p in paths])

# Blunt chisel and razor cuts. A few broken edges catch the eye at sign
# scale. Keep the joins thick and the open counters clear at HUD scale.
cut('A','4,-14 126,594 222,700 394,700 448,431 386,355 459,381 543,0 387,0 367,130 180,130 164,20',
        '!202,250 347,250 285,573 266,573')
cut('B','26,0 26,617 111,700 391,700 494,613 494,437 405,376 351,366 409,350 503,289 503,87 384,0',
        '!174,415 289,415 348,461 348,541 302,578 174,578',
        '!174,121 306,121 356,160 356,252 299,297 174,297')
cut('C','25,78 25,237 114,311 25,276 25,588 161,707 384,707 489,625 489,480 340,423 340,542 293,581 239,581 173,525 173,153 218,117 286,117 342,162 342,246 489,296 489,107 344,-7 135,-7')
cut('D','28,0 28,700 350,700 503,590 503,128 337,0',
        '!176,122 278,122 354,187 354,519 291,578 176,578')
cut('Đ','4,286 4,386 57,386 57,700 381,700 533,589 533,130 367,0 57,0 57,286',
        '!205,122 308,122 385,189 385,520 321,578 205,578 205,399 332,433 299,305 205,287')
cut('E','27,0 27,608 125,700 463,700 401,573 172,573 172,419 409,446 351,307 172,294 172,125 460,125 395,0')
cut('F','29,-16 29,700 448,700 397,571 176,571 176,395 411,427 350,289 176,274 176,39')
cut('G','132,-7 24,78 24,594 166,707 398,707 499,624 499,515 355,464 355,541 309,583 232,583 171,536 171,158 218,119 299,119 365,174 365,278 243,278 298,395 510,395 510,0 407,0 394,51 317,-7')
cut('H','28,-13 28,658 175,700 175,407 360,429 360,657 508,700 508,210 442,137 508,166 508,0 360,0 360,308 175,286 175,34')
cut('I','14,0 41,107 72,107 72,586 12,586 52,700 284,700 259,587 221,587 221,106 281,106 235,0')
cut('J','14,90 14,232 161,285 161,148 206,109 227,109 274,152 274,578 87,578 151,700 421,700 421,112 286,-7 120,-7')
cut('K','26,-12 26,655 174,700 174,433 145,344 211,446 360,700 522,700 306,393 376,247 301,272 409,197 524,0 352,0 219,261 174,188 174,35')
cut('L','27,0 27,649 177,700 177,282 109,193 177,228 177,121 448,121 383,0')
cut('M','28,-14 28,700 219,700 330,341 449,700 634,700 634,0 499,0 499,407 516,492 368,94 297,81 144,494 166,398 166,34')
cut('N','27,-10 27,700 168,700 389,269 379,350 379,656 520,700 520,0 384,0 157,433 167,351 167,38')
cut('O','25,83 25,586 162,708 399,708 508,620 508,114 367,-8 138,-8',
        '!175,149 217,113 293,113 360,171 360,545 314,584 242,584 175,526')
cut('P','26,-14 26,700 379,700 492,603 492,358 350,233 174,233 174,31',
        '!174,358 277,358 345,419 345,541 299,578 174,578')
cut('Q','25,83 25,586 162,708 399,708 508,620 508,114 450,60 541,-89 405,-71 355,-8 138,-8',
        '!175,149 214,113 281,113 206,225 317,247 360,182 360,545 314,584 242,584 175,526')
cut('R','27,-11 27,700 383,700 494,611 494,399 382,292 331,278 402,247 533,-8 360,19 236,242 174,242 174,34',
        '!174,361 285,361 347,418 347,540 301,578 174,578')
cut('S','21,76 21,197 170,251 170,149 216,114 270,114 330,161 330,227 26,369 26,594 161,707 370,707 475,627 475,518 328,462 328,550 286,589 225,589 172,544 172,472 393,376 352,356 478,339 478,109 340,-7 132,-7')
cut('T','-1,571 49,700 500,700 438,571 318,571 318,190 249,110 318,144 318,34 167,-11 167,571')
cut('U','25,81 25,700 175,700 175,151 220,114 293,114 359,172 359,656 508,700 508,111 368,-7 139,-7')
cut('V','0,700 155,700 263,172 369,700 523,700 454,419 381,345 442,369 360,0 159,0')
cut('W','2,700 153,700 219,240 287,700 421,700 490,241 553,700 699,700 570,0 423,0 351,423 271,26 124,-8')
cut('X','-1,0 178,360 7,700 170,700 263,476 362,700 515,700 341,364 519,0 352,0 259,239 159,29')
cut('Y','0,700 155,700 249,431 343,700 499,700 324,302 324,36 173,-12 173,292')
cut('Z','18,0 18,95 304,575 20,575 78,700 465,700 465,596 343,387 404,413 298,314 181,124 473,124 408,0')
cut('0','25,83 25,586 159,708 378,708 482,620 482,114 346,-8 136,-8',
        '!161,306 342,516 342,547 298,586 230,586 161,532',
        '!166,156 215,113 283,113 347,166 347,407 166,198')
cut('1','41,0 81,120 204,120 204,536 49,458 95,610 237,700 355,700 355,120 476,120 425,0')
cut('4','10,128 10,267 222,700 374,700 143,259 291,259 291,414 432,489 432,259 510,259 466,143 432,143 432,23 290,-16 290,143')
cut('7','26,575 73,700 495,700 495,590 369,298 277,220 349,250 240,0 84,0 342,575')
cut('!','42,115 191,141 166,-2 30,-14','61,174 44,650 228,700 162,220')
cut('-','21,247 57,363 314,413 276,299')
cut('Ơ',*faces['O'][1],'386,598 499,679 499,756 597,756 597,639 494,553')
cut('Ư',*faces['U'][1],'422,626 504,681 504,756 599,756 599,632 489,550')
for ch in original:
    parts=ud.normalize('NFD',ch)
    if len(parts)<2 or ch in ('Ơ','Ư'):continue
    base=ud.normalize('NFC',parts[0]+'\u031b') if '\u031b' in parts else parts[0]
    cut(ch,*faces[base][1],*original[ch][1][len(original[base][1]):])
cut('₫',*faces['Đ'][1],'28,-132 28,-58 511,-58 511,-132')
cut('$',*faces['S'][1],'198,676 198,772 290,772 290,676','198,-83 198,25 290,25 290,-83')

WIDTH=.855
# Centre the optical tilt between the cap and baseline. Bearings stay
# outside the inks' main verticals even at small display sizes.
def xy(x,y):
    return round(.835*x+.117*y-28), round(y)

def outline(paths):
    pen=TTGlyphPen(None)
    for hole,pts in paths:
        ends=[p[-2:] for p in pts]
        winding=sum(x*v-y*u for (x,y),(u,v) in zip(ends,ends[1:]+ends[:1]))
        axis=ReverseContourPen(pen) if (winding>0)!=hole else pen
        axis.moveTo(xy(*pts[0]))
        for p in pts[1:]:
            if len(p)==2:axis.lineTo(xy(*p))
            else:axis.qCurveTo(xy(*p[:2]),xy(*p[2:]))
        axis.closePath()
    return pen.glyph()

def make():
    fb=FontBuilder(1000,isTTF=True)
    order=['.notdef']
    cmap={};glyphs={'.notdef':outline([shape('30,0 30,700 430,700 430,0'),shape('!90,60 370,60 370,640 90,640')])}
    metrics={'.notdef':(round(500*WIDTH),xy(30,0)[0])}
    for c,(width,paths) in faces.items():
        name='uni%04X'%ord(c) if c!=' ' else 'space'
        order.append(name)
        cmap[ord(c)]=cmap[ord(c.lower())]=name
        glyphs[name]=g=outline(paths)
        g.recalcBounds(glyphs)
        metrics[name]=(round(width*WIDTH),g.xMin)
    for a,b in {'\xa0':' ','‘':"'",'’':"'",'“':'"','”':'"','−':'-','‑':'-'}.items():cmap[ord(a)]=cmap[ord(b)]
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=990,descent=-210)
    fb.setupNameTable(dict(familyName='Q444 Ben Tau Punk',styleName='ExtraBold',uniqueFontIdentifier='Quan444-BenTauPunk-1.0',fullName='Q444 Ben Tau Punk ExtraBold',psName='Q444BenTauPunk-ExtraBold',version='Version 1.000',designer='Quận 444',description='Bến Tàu Punk / Chữ biển hiệu Quận 444'))
    fb.setupOS2(sTypoAscender=990,sTypoDescender=-210,sTypoLineGap=0,usWinAscent=1048,usWinDescent=210,usWeightClass=800,sCapHeight=700,sxHeight=700)
    fb.setupPost()
    fb.setupMaxp()
    # Optical kerning stays on the diagonal combinations. Keep figures
    # tabular and leave tone marks over accented vowels full clearance.
    rules=[]
    def base(c):
        parts=ud.normalize('NFD',c)
        return ud.normalize('NFC',parts[0]+'\u031b') if '\u031b' in parts else parts[0]
    def charset(chars):
        return '['+' '.join(cmap[ord(c)] for c in faces if base(c) in chars)+']'
    for a,b,k in [('A','TVWY',-96),('TVWY','A',-104),('L','TVY',-90),('L','W',-68),
                  ('L','OƠUƯ',5),('L','J',20),('L','SCGQ',10),('F','A',-67),('P','A',-66),
                  ('VY','OƠCG',-21),('A','OƠUƯ',-18),('K','OƠCG',-17),
                  ('O','TVXY',-11),('D','TVW',-4),('T','OƠCG',-17),
                  ('T','T',13),('E','VWY',21),('E','X',16),('D','A',-16),('UY','T',9),
                  ('ƠƯ','A',-66),('ƠƯ','TVWYX',32),('KRX','AX',21),
                  ('F','XYVW',25),('I','VWXY',22),('K','VWY',15),('VXYW','VYW',14),('Y','X',14),
                  ('T','VWY',23),('T','X',16),('S','T',9),('DĐ','X',-23),('A','XA',16),('TVYF','J',-70)]:
        rules.append(f'enum pos {charset(a)} {charset(b)} {round(k*WIDTH)};')
    addOpenTypeFeaturesFromString(fb.font,'feature kern {\n'+'\n'.join(rules)+'\n} kern;')
    fb.font['head'].created=fb.font['head'].modified=3880483200
    fb.font.recalcTimestamp=False
    fb.font.flavor='woff2'
    out=Path(__file__).resolve().parent.parent/'choi'/'assets'/'fonts'/'Q444BenTauPunk.woff2'
    fb.save(out)
    print(out,len(faces),len(cmap),out.stat().st_size)
if __name__=='__main__':make()
