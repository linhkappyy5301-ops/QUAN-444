#!/usr/bin/env python3
"""Sprite-window contract. Crop existing approved transparent stand art, never
synthesize, repaint, color-key or stretch. Head-first original and evolved
variants have authored source windows; wide non-humanoid forms fit silhouette.
The source and its SHA remain measurable and the game only loads small icons."""
from pathlib import Path
from PIL import Image
import hashlib,json,sys
ROOT=Path(__file__).resolve().parents[1]/'11'/'choi'
OUT=ROOT/'portraits1421';SIZE=256
# 11 visible identities, permanent actor id + form, source, crop center X, top Y,
# square span. For nonhuman forms with no conventional face, use fitted body.
# The empty transparent margins preserve the head/anchor, never fill background.
ROWS=[
('duy',0,False,'v10-private/team15/duy.png',(116,-14,233)),
('dung',1,False,'v10-private/team15/dung.png',(129,-15,242)),
('linh',2,False,'v10-private/team15/linh.png',(132,-14,233)),
('thien',3,False,'assets/duo72/thien.idle.webp',(104,-13,214)),
('khang',4,False,'assets/duo72/khang.idle.webp',(126,-11,224)),
('dacol',5,False,'assets/ghost/idle.webp',(91,-13,208)),
('hong',6,False,'v27/hong/stand.webp',(194,-12,307)),
('heaven',7,False,'v27/khoi/stand.webp',(155,-12,322)),
('u-nhi',8,False,'epic/uni-idle.webp',(153,18,120)),
('an',8,True,'epic/an-idle.webp',(161,7,122)),
('dream',9,False,'epic/slime-idle.webp',(173,4,248)),
('duy-evo',0,True,'v10-private/team15/quai.png',(122,-13,266)),
('dung-evo',1,True,'assets/dung74/dung-evo.webp',(290,-16,330)),
('linh-evo',2,True,'assets/linh-evo.png',(636,68,420)),
('thien-evo',3,True,'assets/duo72/thien.swallow.webp',None),
('khang-evo',4,True,'assets/duo72/khang.ritual.webp',(190,-3,230)),
('dacol-evo',5,True,'assets/ghost/evolve.webp',(120,-12,238)),
('hong-evo',6,True,'v27/hong/evolve.webp',None),
('heaven-evo',7,True,'v27/khoi/evolve.webp',(143,-10,340)),
('dream-evo',9,True,'epic/spirit.webp',None),
]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def render(row):
 key,i,e,src,box=row; im=Image.open(ROOT/src).convert('RGBA')
 a=im.getchannel('A'); assert min(a.getextrema())==0 and max(a.getextrema())>128,src+' must be transparent source'
 if box is None:
  bb=a.point(lambda x:255 if x>=24 else 0).getbbox()
  im=im.crop(bb);im.thumbnail((SIZE-16,SIZE-16),Image.Resampling.LANCZOS)
  canvas=Image.new('RGBA',(SIZE,SIZE));canvas.alpha_composite(im,((SIZE-im.width)//2,(SIZE-im.height)//2));return canvas
 cx,y,n=box;left=round(cx-n/2);tile=im.crop((left,y,left+n,y+n))
 # crop() pads out-of-bounds with transparent zeros; one isotropic resize.
 return tile.resize((SIZE,SIZE),Image.Resampling.LANCZOS)
def main():
 OUT.mkdir(exist_ok=True);meta=[]
 for row in ROWS:
  key,i,e,src,box=row;target=OUT/(key+'.webp');im=render(row);tmp=OUT/('.'+key+'.webp')
  im.save(tmp,format='WEBP',lossless=True,method=6)
  data=tmp.read_bytes()
  if '--check' in sys.argv:
   assert target.exists() and target.read_bytes()==data,'Regenerate '+key
   tmp.unlink()
  else:tmp.replace(target)
  alpha=im.getchannel('A');bb=alpha.point(lambda x:255 if x>=32 else 0).getbbox();assert bb
  # Fully opaque corners show a baked panel was accidentally imported.
  assert alpha.getpixel((0,0))<8 and alpha.getpixel((SIZE-1,0))<8,key
  edge=[alpha.getpixel((0,y)) for y in range(SIZE)]+[alpha.getpixel((SIZE-1,y)) for y in range(SIZE)];assert sum(v<8 for v in edge)>SIZE*.4,key
  meta.append(dict(key=key,id=i,evolved=e,source=src,source_sha256=sha(ROOT/src),crop=box,alpha_bounds=bb,sha256=sha(target)))
 text=json.dumps({'size':SIZE,'entries':meta},ensure_ascii=False,indent=2)+'\n'
 if '--check' in sys.argv:assert (OUT/'manifest.json').read_text()==text
 else:(OUT/'manifest.json').write_text(text)
 print(len(meta),'approved sprite windows, transparent corners, exact crops, no stretch')
if __name__=='__main__':main()
