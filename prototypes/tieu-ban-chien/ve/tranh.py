"""Ghép tranh lá bài: cảnh 14.x phía sau, dị thể / QUÁI! lêDUY 14.3.9 phía trước. Không vẽ lại nhân vật."""
import sys
from khac import *
import os
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../11/');N=G+'choi/net40/';THE,NG,RA=sys.argv[1:4]  # thư mục ra của xuat-di-the.cjs, xuat-quai.cjs, thư mục đích
C={'dao':G+'Art-direction/Dao-08.png','lo':N+'forge.webp','cong':N+'drain.webp','cho':N+'market.webp','pho':N+'pho.webp'};B={}
def nen(k,x,y,r):
    if k not in B:B[k]=Image.open(C[k]).convert('RGB')
    m=B[k];w=m.width*r;h=w*460/392;x0=min(max(0,m.width*x-w/2),m.width-w);y0=min(max(0,m.height*y-h/2),m.height-h);return m.crop((int(x0),int(y0),int(x0+w),int(y0+h))).resize((392,460),Image.LANCZOS)
def ghep(ten,src,canh,mau_,to=.86,cao=0,lat=False,dam=.62):
    a=np.asarray(nen(*canh),float);Y,X=np.mgrid[0:460,0:392];q=np.exp(-(((X-196)/170)**2+((Y-220)/190)**2));c=mau(mau_)
    a=a*(dam*.62+q[...,None]*.42)+c*(q[...,None]*.34);a*=np.clip(1.25-np.hypot((X-196)/260,(Y-230)/300)*.55,.35,1.1)[...,None]
    S=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
    if src:
        m=Image.open(src).convert('RGBA')
        if 'quai-' in src:r,g_,b_,al_=m.split();lut=[min(255,int(i*1.24+3)) for i in range(256)];m=Image.merge('RGBA',(r.point(lut),g_.point(lut),b_.point(lut),al_))
        m=m.transpose(Image.FLIP_LEFT_RIGHT) if lat else m;k=min(392*to/m.width,460*to/m.height);m=m.resize((int(m.width*k),int(m.height*k)),Image.LANCZOS);x=(392-m.width)//2;y=int(460*.94-m.height-cao)
        bg=np.asarray(S,float);Yb=np.exp(-(((X-196)/(m.width*.44))**2+((Y-460*.935+cao*0)/16)**2));S=Image.fromarray((bg*(1-.75*Yb[...,None])).astype(np.uint8))
        al=nd.gaussian_filter(np.pad(np.asarray(m,float)[...,3],14),7)/255;vi=np.zeros((460,392));yy,xx=y-14,x-14;ys,xs=max(0,yy),max(0,xx);ye,xe=min(460,yy+al.shape[0]),min(392,xx+al.shape[1]);vi[ys:ye,xs:xe]=al[ys-yy:ye-yy,xs-xx:xe-xx]
        b=np.asarray(S,float);b=b+(c*1.1)[None,None]*vi[...,None]*.55;S=Image.fromarray(np.clip(b,0,255).astype(np.uint8));S.paste(m,(x,y),m)
    S.save(f'{RA}/{ten}.webp',quality=86)
MAU={'mau':'#d2452b','sat':'#e09a3e','tinh':'#4fb0d8','anh':'#8fdc2e'}
CANH={'mau':('lo',[(.5,.45),(.82,.4),(.2,.42),(.62,.4)]),'sat':('pho',[(.2,.4),(.55,.5),(.8,.45),(.4,.35)]),'tinh':('cong',[(.5,.42),(.2,.4),(.8,.4),(.42,.5)]),'anh':('dao',[(.52,.4),(.25,.45),(.78,.38),(.62,.32)])}
# id: (hình, hệ, cảnh riêng, tỉ lệ). Dị thể dùng đúng hình của nó; kỹ thuật, bẫy, hiện tượng có hình riêng.
DI={'mau':'banh-mi-rang hut81 foe-vo ret hoa boss com-suon-quy','sat':'ma-lon pounce rac81 foe-kim cua-kim-sat ren81 foe-mai xe-may-quy ho-kim-giay','tinh':'dieu81 foe-nhieu loc guong tre ma-ao-mua tay-troi','anh':'bao bat cot loa81 song meo nhan'}
KHAC={'va-ton':('z3','sat'),'pha-gi':('reaper','sat'),'mai-sap':('hook','sat'),'rang-cong':('snake','mau'),'dem-ri-mau':('doom','mau'),'ten-lanh':('z2','tinh'),'vo-vun':('helix','tinh'),'man-thach-anh':('luoi81','tinh'),'con-gia':('trieu-cuong','tinh'),'kinh-bang':('sos','tinh'),'mua-pha-le':('fly','tinh'),'phong-to':('lion','anh'),'rua-anh':('z0','anh'),'chay-sang':('meteor','anh'),'chup-chong':('angel','anh'),'den-chop':('may-doi-no','anh'),'phong-toi':('z1','anh')}
n=0
for he,ds in DI.items():
    for id in ds.split():k,c=CANH[he];x,y=c[n%4];n+=1;ghep(id,THE+id+'.webp',(k,x,y,.35),MAU[he],.95)
for id,(h,he) in KHAC.items():k,c=CANH[he];x,y=c[n%4];n+=1;ghep(id,THE+h+'.webp',(('cho' if id in('va-ton','chup-chong') else k),x,y,.42),MAU[he],.86,16)
ghep('xe-thit',NG+'quai-attack20.webp',('lo',.2,.42,.36),MAU['mau'],.9);ghep('doi-mau',NG+'quai-idle.webp',('cong',.8,.4,.38),MAU['mau'],.8);ghep('quet-ngang',NG+'quai-attack45.webp',('lo',.82,.4,.4),MAU['mau'],.97);ghep('nv-duy',NG+'quai-attack45.webp',('dao',.52,.4,.5),MAU['mau'],.97)
ghep('nv-linh',None,('cong',.5,.42,.4),MAU['tinh']);ghep('nv-dung',None,('dao',.52,.4,.4),MAU['anh'])
