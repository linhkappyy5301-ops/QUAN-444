# Build "Q444 Gai Sắt": Grenze Gotisch (OFL) instanced bold + procedural horn spikes. Accents untouched.
import sys, math, hashlib
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.basePen import BasePen
import pathops
from fontTools import subset

src, out = sys.argv[1], sys.argv[2]
f = TTFont(src)
f = instancer.instantiateVariableFont(f, {"wght": 800})
upm = f['head'].unitsPerEm
gs = f.getGlyphSet()
asc = f['hhea'].ascent; desc = f['hhea'].descent
cap = getattr(f['OS/2'], 'sCapHeight', 700) or 700
xh = getattr(f['OS/2'], 'sxHeight', 480) or 480

class FlatPen(BasePen):
    def __init__(s, gs=None):
        super().__init__(gs); s.contours=[]; s.cur=[]
    def _moveTo(s,p): s.cur=[p]
    def _lineTo(s,p): s.cur.append(p)
    def _curveToOne(s,a,b,c):
        p0=s.cur[-1]
        for i in range(1,7):
            t=i/6; mt=1-t
            s.cur.append((mt**3*p0[0]+3*mt*mt*t*a[0]+3*mt*t*t*b[0]+t**3*c[0], mt**3*p0[1]+3*mt*mt*t*a[1]+3*mt*t*t*b[1]+t**3*c[1]))
    def _qCurveToOne(s,a,b):
        p0=s.cur[-1]
        for i in range(1,5):
            t=i/4; mt=1-t
            s.cur.append((mt*mt*p0[0]+2*mt*t*a[0]+t*t*b[0], mt*mt*p0[1]+2*mt*t*a[1]+t*t*b[1]))
    def _closePath(s):
        if len(s.cur)>2: s.contours.append(s.cur)
        s.cur=[]
    _endPath=_closePath

def area(poly):
    return 0.5*sum(poly[i][0]*poly[(i+1)%len(poly)][1]-poly[(i+1)%len(poly)][0]*poly[i][1] for i in range(len(poly)))
def bbox(poly):
    xs=[p[0] for p in poly]; ys=[p[1] for p in poly]; return min(xs),min(ys),max(xs),max(ys)
def rnd(name,k):
    return int(hashlib.md5((name+str(k)).encode()).hexdigest()[:8],16)/0xffffffff

def dedupe(poly):
    out=[]
    for p in poly:
        if not out or math.hypot(p[0]-out[-1][0],p[1]-out[-1][1])>4: out.append(p)
    if len(out)>2 and math.hypot(out[0][0]-out[-1][0],out[0][1]-out[-1][1])<4: out.pop()
    return out

glyf0=f['glyf']
for gname in f.getGlyphOrder():
    if glyf0[gname].isComposite():
        rp=DecomposingRecordingPen(gs); gs[gname].draw(rp)
        tp0=TTGlyphPen(None); rp.replay(Cu2QuPen(tp0,1.0)); glyf0[gname]=tp0.glyph()
gs=f.getGlyphSet()
cmap = f.getBestCmap()
rev = {}
for cp,g in cmap.items(): rev.setdefault(g,cp)
glyf = f['glyf']; hmtx=f['hmtx']
count=0
for name in f.getGlyphOrder():
    cp = rev.get(name)
    if cp is None: continue
    ch = chr(cp)
    if not ch.isalpha() and not ch.isdigit(): continue
    import unicodedata
    nfd=unicodedata.normalize('NFD',ch)
    if '\u031b' in nfd: continue
    noup = nfd[0] in 'UuOo'
    rec = DecomposingRecordingPen(gs); gs[name].draw(rec)
    path = pathops.Path()
    rec.replay(path.getPen())
    try: path.simplify()
    except Exception: continue
    fp = FlatPen(); path.draw(fp)
    polys=[dedupe(c) for c in fp.contours]; polys=[p for p in polys if len(p)>2]
    if not polys: continue
    areas=[area(p) for p in polys]
    big=max(range(len(polys)),key=lambda i:abs(areas[i]))
    sign=1 if areas[big]>0 else -1
    # accents = small outer contours lying above x-height/cap or below baseline
    accents=[]; mains=[]
    for i,p in enumerate(polys):
        b=bbox(p); h=b[3]-b[1]; w=b[2]-b[0]
        outer=(areas[i]>0)==(sign>0)
        if not outer: continue
        if i!=big and (h<0.2*upm and w<0.35*upm) and (b[1]>xh*0.9 or b[3]<20):
            accents.append(b)
        else: mains.append(p)
    # Body vertical extent of base letter (ignore accents)
    cands=[]
    for p in mains:
        n=len(p)
        for k in range(n):
            a,b,c=p[k-1],p[k],p[(k+1)%n]
            e1=(b[0]-a[0],b[1]-a[1]); e2=(c[0]-b[0],c[1]-b[1])
            l1=math.hypot(*e1); l2=math.hypot(*e2)
            if l1<1 or l2<1: continue
            cross=(e1[0]*e2[1]-e1[1]*e2[0])/(l1*l2); dot=(e1[0]*e2[0]+e1[1]*e2[1])/(l1*l2)
            turn=math.atan2(cross,dot)
            convex = (turn*sign)>0
            if not convex or abs(turn)<math.radians(55): continue
            # outward normal: for CCW(sign>0) outward of edge e is (e.y,-e.x)
            n1=(e1[1]/l1*sign,-e1[0]/l1*sign); n2=(e2[1]/l2*sign,-e2[0]/l2*sign)
            nx,ny=n1[0]+n2[0],n1[1]+n2[1]; nl=math.hypot(nx,ny) or 1
            cands.append((abs(turn),b,(nx/nl,ny/nl)))
    allpts=[q for p in mains for q in p]
    if allpts and not accents and not noup and (ch.isupper() or ch in 'bdhklft' or ch.isdigit()):
        top=max(allpts,key=lambda q:q[1]+0.15*q[0]); cands.append((10,top,(0.35,0.94)))
        top2=max(allpts,key=lambda q:q[1]-0.15*q[0]); cands.append((9,top2,(-0.42,0.91)))
    if allpts and ch.isupper():
        bot=min(allpts,key=lambda q:q[1]-0.1*q[0]); cands.append((8,bot,(0.3,-0.95)))
    cands.sort(key=lambda c:-c[0])
    chosen=[]
    maxsp = 5 if ch.isupper() else 3
    if ch.isdigit(): maxsp=3
    for turn,pt,nrm in cands:
        if len(chosen)>=maxsp: break
        if any(math.hypot(pt[0]-q[0],pt[1]-q[1])<0.16*upm for q,_ in chosen): continue
        if (accents or noup) and nrm[1]>0.25: continue  # no upward spikes when accents sit above
        if accents and any(pt[0]>ab[0]-60 and pt[0]<ab[2]+60 and pt[1]<ab[1] and pt[1]>ab[1]-180 for ab in accents): continue
        chosen.append((pt,nrm))
    if not chosen: continue
    bx0=min(bbox(p)[0] for p in mains); bx1=max(bbox(p)[2] for p in mains)
    sp = pathops.Path(); pen = sp.getPen()
    for k,(pt,nrm) in enumerate(chosen):
        r=rnd(name,k)
        L=upm*((0.15+0.15*r) if ch.isupper() else (0.10+0.08*r))
        if abs(nrm[0])>0.7: L*=0.55
        tipx,tipy=pt[0]+nrm[0]*L, pt[1]+nrm[1]*L
        if nrm[1]>0.3: tipx=max(bx0-25,min(bx1+25,tipx))
        # keep inside line box
        tipy=max(desc*1.02, min(asc*0.98, tipy))
        tx,ty=-nrm[1],nrm[0]  # tangent
        w=upm*0.045
        bend=(r-0.5)*0.9*L  # horn curvature
        back=0.04*upm
        p1=(pt[0]+tx*w-nrm[0]*back, pt[1]+ty*w-nrm[1]*back)
        p2=(pt[0]-tx*w-nrm[0]*back, pt[1]-ty*w-nrm[1]*back)
        mx,my=pt[0]+nrm[0]*L*0.55+tx*bend*0.5, pt[1]+nrm[1]*L*0.55+ty*bend*0.5
        tip=(tipx+tx*bend*0.35, tipy+ty*bend*0.35)
        pen.moveTo(p1); pen.qCurveTo((mx+tx*w*0.5,my+ty*w*0.5), tip); pen.qCurveTo((mx-tx*w*0.3,my-ty*w*0.3), p2); pen.closePath()
    try:
        res = pathops.op(path, sp, pathops.PathOp.UNION)
    except Exception as e:
        print('skip',name,e); continue
    fp2=FlatPen(); res.draw(fp2)
    allx=[q[0] for c in fp2.contours for q in c]
    adv=hmtx[name][0]
    ox0=min(bbox(p)[0] for p in polys); ox1=max(bbox(p)[2] for p in polys)
    lo=max(0,ox0-min(allx)); ro=max(0,max(allx)-ox1)
    shift=lo*0.6
    hmtx.metrics[name]=(int(round(adv+(lo+ro)*0.6)), hmtx[name][1])
    from fontTools.pens.transformPen import TransformPen
    tp = TTGlyphPen(None)
    res.draw(TransformPen(Cu2QuPen(tp, 1.0, reverse_direction=False),(1,0,0,1,shift,0)))
    g = tp.glyph()
    glyf[name]=g
    count+=1
# fix composites referencing changed glyphs: decompose all composites of letters so accents stay put
for n in f.getGlyphOrder():
    g=glyf[n]; g.recalcBounds(glyf)
    if g.numberOfContours: hmtx.metrics[n]=(hmtx[n][0], g.xMin)
# names
nm=f['name']
for rec in list(nm.names):
    if rec.nameID in (1,4,16,21): nm.setName('Q444 Gai Sat', rec.nameID, rec.platformID, rec.platEncID, rec.langID)
    elif rec.nameID==6: nm.setName('Q444GaiSat-Bold', rec.nameID, rec.platformID, rec.platEncID, rec.langID)
    elif rec.nameID==2: nm.setName('Regular', rec.nameID, rec.platformID, rec.platEncID, rec.langID)
    elif rec.nameID==3: nm.setName('Q444 Gai Sat; derived from Grenze Gotisch', rec.nameID, rec.platformID, rec.platEncID, rec.langID)
    elif rec.nameID==0: nm.setName('Copyright 2020 The Grenze Gotisch Project Authors (https://github.com/Omnibus-Type/Grenze-Gotisch). Spike modifications 2026 for QUAN 444.', rec.nameID, rec.platformID, rec.platEncID, rec.langID)
for k in ('STAT','fvar','gvar','avar','HVAR','MVAR','cvar'):
    if k in f: del f[k]
for g in f.getGlyphOrder():
    if g in glyf.keys(): glyf[g].recalcBounds(glyf)
f.save(out+'.full.ttf')
# subset to Latin + Vietnamese + punctuation
opts=subset.Options(); opts.layout_features=['*']; opts.name_IDs=['*']; opts.notdef_outline=True
ss=subset.Subsetter(opts)
text=''.join(chr(c) for c in range(0x20,0x7f))+''.join(chr(c) for c in range(0xa0,0x180))+''.join(chr(c) for c in range(0x1ea0,0x1f00))+'ƠơƯư–—‘’“”…•·◆◈✦↑»'
ss.populate(text=text); ss.subset(f); f.save(out)
print('spiked glyphs',count)
