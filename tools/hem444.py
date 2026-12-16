"""Hẻm 444 — original cut-brush display faces for Quận 444.
Rebuild from repository root with Python 3 and fonttools: python tools/hem444.py
Each path lists the centerline of one painted mark, in design units, y up.
The first number is the body width. The number after the colon selects the nib.
"""
from pathlib import Path
from math import hypot
import random
import unicodedata as ud
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools import agl

OUT=Path(__file__).resolve().parents[1]/'dist/assets/fonts'
OUT.mkdir(exist_ok=True, parents=True)
# Keep all characters hand authored. Deliberately uneven baselines, crossbars
# and points of tension give the forms their torn-up gig poster rhythm.
DESIGN={
 'A':(595,'56,-15 274,627:111','275,623 542,18:139','30,172 498,276:103'),
 'B':(580,'119,557 76,26:129','3,559 380,647 475,563 94,306:108','93,319 433,341 510,211 424,109 39,22:117'),
 'C':(549,'470,502 424,643 72,376 55,236 205,52 476,148:131'),
 'D':(605,'80,-9 97,588:133','-2,557 287,638 532,404 470,218 58,6:122'),
 'E':(535,'96,568 55,36:128','0,561 497,669:117','42,293 393,363:100','41,36 485,131:119'),
 'F':(528,'132,582 63,-15:138','0,556 498,666:116','16,274 395,349:112'),
 'G':(579,'474,509 414,650 64,386 79,189 289,26 508,304:121','235,269 523,342:112'),
 'H':(598,'95,610 51,12:136','541,662 478,0:140','-2,267 564,389:110'),
 'I':(299,'183,630 107,34:146','6,568 304,662:84','-1,11 244,80:90'),
 'J':(468,'60,560 467,672:108','361,606 291,167 182,37 7,232:138'),
 'K':(584,'110,600 45,4:132','511,673 104,290 553,9:132'),
 'L':(497,'102,641 54,41 458,146:141'),
 'M':(739,'56,-10 89,595 340,238 616,655 665,20:121'),
 'N':(618,'65,-7 82,595 504,29 543,665:127'),
 'O':(610,'208,548 66,327 191,52 314,26 541,343 410,629 192,548:126'),
 'P':(571,'119,554 52,-17:136','-2,560 384,639 490,522 420,378 105,229:126'),
 'Q':(624,'218,558 59,330 176,68 316,37 538,362 404,634 197,535:124','250,280 602,-97:105'),
 'R':(577,'107,557 56,0:138','-9,549 410,647 503,523 124,278 560,-22:122'),
 'S':(544,'455,498 406,637 51,411 442,263 464,183 184,21 26,139:130'),
 'T':(570,'15,534 569,668:132','308,600 229,-35:143'),
 'U':(594,'65,595 64,186 206,27 405,97 527,664:133'),
 'V':(581,'35,588 252,13 537,674:139'),
 'W':(795,'41,612 196,45 375,363 566,34 740,656:121'),
 'X':(594,'39,615 547,10:130','518,675 32,-8:115'),
 'Y':(578,'37,604 269,299 532,674:134','271,320 220,-23:131'),
 'Z':(550,'-4,550 458,657 54,28 527,122:132'),
 'Đ':(625,'97,-4 126,600:125','20,558 313,644 555,407 495,208 70,18:123','-14,283 282,353:94'),
 '0':(569,'246,613 63,418 84,155 237,26 473,242 485,521 343,641 222,599:113','42,50 519,615:60'),
 '1':(368,'-1,409 270,638 188,10:145','9,18 351,90:96'),
 '2':(538,'32,455 280,633 442,551 452,399 55,35 495,108:132'),
 '3':(525,'7,577 430,645 180,335 391,353 457,221 222,24 22,111:129'),
 '4':(565,'287,646 26,194 559,325:130','446,652 345,-70:145'),
 '5':(539,'486,678 88,600 55,339 350,402 463,246 224,26 26,115:128'),
 '6':(552,'427,660 84,386 59,184 193,36 434,137 480,289 330,403 74,290:124'),
 '7':(531,'-6,559 455,665 136,-22:145','104,283 441,343:91'),
 '8':(552,'207,326 63,508 340,637 461,551 381,425 45,207 146,41 388,97 464,238 205,358:119'),
 '9':(547,'157,4 434,370 456,535 330,639 75,528 58,323 181,229 419,379:125'),
 '!':(222,'135,666 66,219:145','63,97 39,7:133'),
 '?':(514,'35,450 309,645 429,536 374,399 183,287 193,207:130','191,106 175,20:117'),
 '&':(622,'564,371 249,29 56,102 88,258 446,494 357,640 140,574 138,436 554,4:113'),
 '%':(684,'26,5 620,653:99','59,516 127,627 226,556 190,419 91,416 59,527:78','426,109 487,244 608,171 572,68 481,28 426,116:80'),
 '#':(627,'206,585 118,11:92','503,631 399,41:94','39,384 605,483:94','4,135 566,238:89'),
 '@':(749,'414,319 298,183 205,257 231,396 360,482 413,409 433,208 574,230 666,422 542,627 275,645 41,437 48,160 229,5 532,50:89'),
 '*':(384,'46,340 342,596:79','156,665 218,280:87','10,533 338,412:80'),
 '+':(456,'240,499 192,115:108','26,278 417,354:103'),
 '=':(460,'22,380 423,446:87','12,175 395,243:87'),
 '<':(415,'352,508 57,277 354,115:101'),
 '>':(415,'38,451 347,316 41,83:101'),
 '/':(443,'375,681 52,-35:114'),
 chr(92):(443,'39,645 372,0:108'),
 '(':(306,'271,691 56,380 215,-34:109'),
 ')':(306,'65,664 245,368 69,-63:108'),
 '[':(315,'282,689 91,647 47,-25 268,19:95'),
 ']':(315,'27,637 258,692 212,12 0,-32:95'),
 '{':(323,'302,700 151,625 147,394 26,338 111,277 85,42 264,5:90'),
 '}':(323,'55,650 200,622 182,398 287,361 177,291 165,81 30,-9:90'),
 '|':(172,'88,698 76,-62:83'),
 '$':(558,'432,492 382,575 57,398 450,250 441,163 165,64 37,166:117','320,724 216,-69:72'),
 '^':(402,'42,398 184,644 355,432:93'),
 '~':(473,'24,270 166,371 282,301 442,393:89'),
 chr(96):(248,'18,714 165,552:81'),
 '-':(381,'20,261 355,327:105'),
 '_':(511,'-1,-85 506,-36:95'),
 '–':(522,'28,244 501,331:98'),
 '—':(769,'20,243 753,339:99'),
 '.':(210,'103,109 72,15:124'),
 ',':(208,'117,71 48,-137:105'),
 ':':(216,'146,483 110,400:126','103,180 69,84:122'),
 ';':(213,'136,482 105,396:118','119,110 35,-108:109'),
 "'":(205,'130,676 56,455:104'),
 '"':(371,'112,675 55,462:104','310,695 243,492:107'),
 '°':(358,'32,549 150,682 300,602 234,450 90,456 32,545:82'),
 '…':(652,'98,101 61,16:118','324,114 289,31:121','547,126 515,41:120'),
 '·':(207,'113,374 69,278:111'),
 '•':(289,'168,385 103,235:171'),
 '×':(474,'49,469 409,111:99','401,520 53,87:102'),
 '→':(638,'8,245 557,335:91','351,480 580,339 318,88:97'),
 '←':(638,'41,245 590,335:91','266,480 36,244 277,97:93'),
 '↓':(489,'265,614 228,27:93','35,210 214,15 451,283:87'),
 '↑':(490,'216,18 281,603:96','40,341 274,595 462,420:87')
}
ACCENTS={
 '\u0302':('-135,18 0,121 128,39:70',), # circumflex
 '\u0306':('-134,118 -83,29 57,22 127,123:68',),
 '\u0301':('-74,14 108,126:83',),
 '\u0300':('-119,127 65,18:79',),
 '\u0303':('-152,22 -72,96 59,28 151,112:64',),
 '\u0309':('-73,112 54,139 83,90 2,12:66',),
 '\u031b':('0,0 109,44 127,153:70',),
 '\u0323':('19,54 -18,-12:110',),
 '\u0308':('-97,78 -113,31:84','104,92 91,43:85')
}
def parse(mark):
    route,nib=mark.split(':')
    return [tuple(map(float,xy.split(','))) for xy in route.split()],float(nib)

def brush(a,b,nib,gen,panel,mark,start,end):
    """Paint a chiseled stroke. Positive paths are clockwise, cuts counterclockwise."""
    (x,y),(u,v)=a,b
    d=hypot(u-x,v-y)
    dx,dy=(u-x)/d,(v-y)/d
    r=nib*(.54 if panel else .50)
    p=lambda t,f:(x+dx*t-dy*f*r,y+dy*t+dx*f*r)
    # The butt of each pass is cut on a bias. Secondary bristles step beyond it.
    sign=gen.choice([-1,1])
    x0=(-.22 if start else -.66)*r
    x1=d+(.20 if end else .69)*r
    slant=(.36 if panel or mark else .80)*sign
    if not start:x0-=r*.10
    jitter=.035 if panel or mark else .095
    def side(k):
        return [p(x0+k*slant*r,k*gen.uniform(.86,1.01)),
                p(.29*d,k*gen.uniform(1-jitter,1+jitter)),
                p(.67*d,k*gen.uniform(.92-jitter,.99+jitter)),
                p(x1+k*slant*r,k*gen.uniform(.83,1.03))]
    main=side(1)
    if not panel and not mark and end and d>240:
        main.extend([p(x1+slant*r*.68-r*.29,.62),p(x1+slant*r*.48+r*.25,.50)])
    main+=side(-1)[::-1]
    yield main,False
    if panel or mark or d<158:return
    i=gen.choice([-1,1])
    # A few thin parallel hairs survive at the tip and fray along the edge.
    if end:
        yield [p(.54*d,i*.81),p(x1+r*gen.uniform(1.4,2.4),i*.86),p(.79*d,i*.55)],False
    if start:
        yield [p(.27*d,-i*.91),p(x0-gen.uniform(1,1.95)*r,-i*.66),p(.47*d,-i*.48)],False
    k=gen.choice([-1,1])
    yield [p(.11*d,k*.84),p(.32*d,k*1.11),p(d*gen.uniform(.75,1.07),k*1.19),p(.51*d,k*.93)],False
    if d>355:
        yield [p(.18*d,-k*1.30),p(.54*d,-k*1.17),p(.86*d,-k*1.18)],False
    # A scratch is a negative contour wholly inside its parent brush stroke.
    for j in range(2 if d>365 else 1):
        mid=gen.uniform(-.70,-.30) if j else gen.uniform(.25,.73)
        lo=gen.uniform(.07,.25)*d
        hi=gen.uniform(.80,.95)*d
        yield [p(lo,mid-.03),p((lo+hi)*.46,mid+.065),p(hi,mid),p((lo+hi)*.56,mid-.057)],True

def base_shape(ch,panel):
    size,*marks=DESIGN[ch]
    gen=random.Random(444+ord(ch))
    paths=[]
    for desc in marks:
        line,nib=parse(desc)
        for k,(a,b) in enumerate(zip(line,line[1:])):
            paths.extend(brush(a,b,nib,gen,panel,False,k==0,k==len(line)-2))
    return size,paths

def accents(base,diacritics,width,panel,top):
    result=[]
    gen=random.Random(ord(base))
    def add(code,cx,cy,alt=None):
        for desc in alt or ACCENTS[code]:
            line,nib=parse(desc)
            line=[(x+cx,y+cy) for x,y in line]
            for k,(a,b) in enumerate(zip(line,line[1:])):
                result.extend(brush(a,b,nib,gen,panel,True,k==0,k==len(line)-2))
    place=width/2+{'O':17,'U':18,'E':-8,'I':26,'Y':-6}.get(base,0)
    up=min(top,746)+55
    if '\u031b' in diacritics:
        if base=='U':
            add('\u031b',488,541,('0,0 176,70 191,234:75',))
        else:
            add('\u031b',width-140,514)
    if '\u0323' in diacritics:
        add('\u0323',width*.46,-174 if base in 'UYI' else -146)
    for mark in ('\u0302','\u0306','\u0308'):
        if mark in diacritics:
            add(mark,place,up)
            up+=180
    for mark in ('\u0300','\u0301','\u0309','\u0303'):
        if mark in diacritics:add(mark,place,up)
    return result

def emblems():
    """Small icon cuts from the same nib as the lettering, kept upright."""
    def fill(coords):
        return [(parse(coords+':1')[0],False)]
    def ring(outer,inner):
        return [fill(outer)[0],(fill(inner)[0][0],True)]
    def stroke(*marks):
        result=[]
        for m in marks:
            line,w=parse(m)
            for i,(a,b) in enumerate(zip(line,line[1:])):
                result.extend(brush(a,b,w,random.Random(0),True,True,i==0,i==len(line)-2))
        return result
    def octagon(r):
        return [(300+r*x,330+r*y) for x,y in [(-.36,1),(.42,1),(1,.36),(1,-.4),(.4,-1),(-.37,-1),(-1,-.36),(-1,.4)]]
    disc=[(octagon(256),False)]
    eye=disc+[(octagon(180),True)]
    pupil=[(octagon(101),False)]
    diamond=ring('0,315 300,645 602,341 297,14','106,315 303,536 491,342 299,125')
    square=ring('34,48 34,599 569,599 569,48','104,117 104,533 500,533 500,117')
    bar=stroke('75,334 522,334:90')
    plus=bar+stroke('301,589 301,91:96')
    targets=stroke('302,662 302,413:62','307,265 307,7:62','-6,327 213,327:60','379,327 607,327:60')
    star=fill('-18,329 213,396 315,657 382,413 609,333 389,253 291,9 214,249')
    wave='39,303 183,397 366,310 530,409'
    return {
      '◈':diamond+fill('185,323 301,448 413,339 293,219'),
      '◆':fill('25,321 292,618 578,345 304,52'),'◇':diamond,
      '○':eye,'◉':eye+pupil,'◎':eye+[(octagon(108),False),(octagon(54),True)],'●':disc,
      '▣':square+fill('190,193 190,455 416,455 416,193'),'□':square,
      '▤':square+stroke('140,433 473,433:59','140,320 474,320:59','140,214 475,214:60'),
      '■':fill('38,66 38,598 573,598 573,66'),'█':fill('-60,-85 -60,767 659,767 659,-85'),
      '❚':fill('174,51 174,609 409,609 409,51'),
      '♪':fill('334,660 500,548 558,465 530,351 480,431 395,467 385,157 318,76 176,37 73,91 88,190 181,257 316,247'),
      '✦':star,'✳':plus+stroke('100,152 487,536:90','102,529 479,132:93'),
      '⌖':eye+targets,'✚':stroke('24,332 587,332:157','302,611 297,50:157'),
      '✖':stroke('78,551 536,104:120','513,549 78,97:112'),
      '▶':fill('61,68 68,609 561,336'),'◀':fill('53,328 548,596 540,62'),
      '➤':fill('23,566 569,320 25,79 144,290 381,317 136,354'),
      '▾':fill('65,480 540,480 305,171'),'▴':fill('60,169 545,169 298,488'),
      '▼':fill('8,568 595,568 306,69'),
      '✓':stroke('21,308 184,108 556,591:106'),
      '≥':stroke('87,590 516,416 69,240:80','61,86 548,118:77'),
      '≤':stroke('519,607 72,412 533,262:82','46,101 545,137:75'),
      '»':stroke('39,520 241,346 48,138:90','306,506 509,327 295,125:91'),
      '◖':fill('361,618 119,554 39,345 126,120 364,51'),
      '☰':bar+stroke('77,519 544,519:90','64,147 528,147:90'),
      '⏭':fill('12,124 12,542 256,331')+fill('250,111 250,548 495,332')+fill('519,103 519,561 596,561 596,103'),
      '⇲':stroke('52,572 516,94:95','139,91 525,91 524,487:94'),
      '∞':stroke('302,324 137,481 31,408 42,226 158,188 476,474 565,416 561,205 446,183 282,354:75'),
      '♥':fill('311,35 36,347 59,530 194,588 309,492 435,604 553,520 578,370'),
      '⚡':fill('361,703 50,288 260,317 183,-19 572,420 332,381 494,704'),
      '⚔':stroke('15,589 539,69:79','559,595 56,69:76','46,295 243,99:59','344,83 523,275:60'),
      '☣':[(octagon(141),False),(octagon(85),True)]+stroke('201,606 145,555 169,466 305,420 446,474 443,576 394,620:71','50,326 44,394 155,428 221,352 194,175 98,136 34,182:71','569,318 550,396 475,428 383,354 406,161 499,132 567,178:71','199,68 304,232 392,67:70'),
      '☏':stroke('86,578 58,411 184,202 390,83 541,140:111','70,595 208,498:130','436,243 524,139:118'),
      '♨':stroke('42,278 103,145 311,81 503,147 557,273:75','131,302 98,415 164,517:59','314,269 264,453 327,620:64','468,303 435,431 498,531:57'),
      '☼':eye+stroke('0,659 107,543:70','603,646 497,544:70','16,26 128,129:70','611,24 478,128:70'),
      '☾':fill('458,649 193,565 87,336 181,124 487,31 315,226 295,411'),
      '☽':fill('139,649 402,565 516,336 427,124 127,31 282,226 301,411'),
      '≈':stroke('39,383 183,477 366,390 530,489:76','39,195 183,289 366,202 530,301:76'),
      '≋':stroke('39,453 183,547 366,460 530,559:63',wave+':63','39,153 183,247 366,160 530,259:63'),
      '〰':stroke(wave+':82'),
      '¤':eye+stroke('47,604 161,500:86','433,505 550,621:86','27,55 136,143:87','432,159 570,50:86'),
      '↻':stroke('497,381 422,534 243,577 75,463 50,286 165,132 329,94 479,172:92','254,352 506,335 561,584:79')
    }

def glyph_name(char):
    return agl.UV2AGL.get(ord(char),f'uni{ord(char):04X}')
def build(panel=False):
    alias={'‘':"'",'’':"'",'“':'"','”':'"','−':'-','‑':'-','‒':'–','‐':'-','∙':'·','⋅':'·','đ':'Đ'}
    alias.update({'✕':'×','＋':'+','›':'>','⟶':'→'})
    glyphs={}; metrics={}; cmap={}
    def add(name,paths,width,small=False,combining=False):
        pen=TTGlyphPen(None)
        # Ink deforms affinely. Sidebearings retain the natural overhang of an italic face.
        yscale=.83 if small else 1.
        xscale=(.82 if panel else .89)*(.91 if small else 1.)
        slant=.095 if panel else .175
        margin=48 if panel else 41
        origin=margin+(17 if not panel else 6)
        xmin=0
        for j,(path,hole) in enumerate(paths):
            pts=[(round((x+slant*(y-330))*xscale+origin),round(y*yscale)) for x,y in path]
            area=sum(a*d-c*b for (a,b),(c,d) in zip(pts,pts[1:]+pts[:1]))
            if not area:continue
            if (area<0)==hole:pts.reverse()
            pen.moveTo(pts[0])
            for q in pts[1:]:pen.lineTo(q)
            pen.closePath()
        obj=pen.glyph()
        if obj.numberOfContours>0:
            obj.flags[0]|=0x40
            xmin=min(pt[0] for pt in obj.coordinates)
        glyphs[name]=obj
        metrics[name]=(0 if combining else round(width*xscale+2*margin),xmin)
    add('.notdef',[([(60,5),(60,620),(454,620),(454,5)],False),([(126,85),(126,550),(388,550),(388,85)],True)],525)
    for ch in (' ','\u00a0','\u2009','\u202f'):
        name=glyph_name(ch);add(name,[],200 if ch in ' \u00a0' else 65);cmap[ord(ch)]=name
    bases={c:base_shape(c,panel) for c in DESIGN}
    charset=sorted(set(DESIGN)|set(alias)|set(chr(i) for i in range(33,127))|
                   set(chr(i) for i in range(192,0x1b1))|set(chr(i) for i in range(0x1ea0,0x1efa)))
    for char in charset:
        normalized=ud.normalize('NFD',alias.get(char,char))
        base,*marks=normalized
        if base.upper() not in bases or any(m not in ACCENTS for m in marks):continue
        original=base
        base=base.upper()
        w,paths=bases[base]
        if marks:
            if '\u031b' in marks:w+=72 if base=='U' else 45
            top=max(y for shape,hole in paths for _,y in shape if not hole)
            paths=paths+accents(base,marks,w,panel,top)
        name=glyph_name(char)
        add(name,paths,w,char.islower())
        cmap[ord(char)]=name
    for m in ACCENTS:
        name=glyph_name(m)
        marks=accents('A',[m],595,panel,715)
        marks=[([(x-655,y) for x,y in shape],hole) for shape,hole in marks]
        add(name,marks,0,combining=True)
        cmap[ord(m)]=name
    for ch,shapes in emblems().items():
        name=glyph_name(ch)
        add(name,shapes,600)
        cmap[ord(ch)]=name
    add('uni3000',[],1030)
    cmap[0x3000]='uni3000'
    family='Hem 444 Panel' if panel else 'Hem 444'
    stem=family.replace(' ','')
    fb=FontBuilder(1000,isTTF=True)
    fb.setupGlyphOrder(list(glyphs))
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=990,descent=-210,lineGap=0)
    fb.setupNameTable({'familyName':family,'styleName':'Regular','uniqueFontIdentifier':'Q444:1.0:'+stem,
                       'fullName':family,'psName':stem+'-Regular','version':'Version 1.000',
                       'description':'Hand-cut Vietnamese brush capitals and small caps for Quận 444.'})
    fb.setupOS2(sTypoAscender=990,sTypoDescender=-210,sTypoLineGap=0,
                usWinAscent=max(g.yMax for g in glyphs.values() if g.numberOfContours),
                usWinDescent=-min(g.yMin for g in glyphs.values() if g.numberOfContours),
                sxHeight=560,sCapHeight=670,fsSelection=0xC0,version=4)
    fb.setupPost()
    fb.setupMaxp()
    fb.font.recalcTimestamp=False
    fb.font['head'].created=fb.font['head'].modified=3800000000
    out=OUT/(stem+'.ttf')
    fb.save(out)
    check=TTFont(out)
    valid=check.getBestCmap()
    vi=set('đĐ')|{ud.normalize('NFC',base+tone) for base in 'AĂÂEÊIOÔƠUƯYaăâeêioôơuưy' for tone in ('','\u0300','\u0301','\u0309','\u0303','\u0323')}
    assert not vi-set(map(chr,valid)),sorted(vi-set(map(chr,valid)))
    print(out.name,len(valid),'characters',len(vi),'Vietnamese test glyphs',out.stat().st_size,'bytes')
    for text in ['QUẬN','444','QUẬN 444','THÁM HIỂM','TRỤ SỞ','CÁCH CHƠI','CÀI ĐẶT']:
        print(text,sum(metrics[cmap[ord(c)]][0] for c in text)/1000,'em')

if __name__=='__main__':
    build();build(True)
