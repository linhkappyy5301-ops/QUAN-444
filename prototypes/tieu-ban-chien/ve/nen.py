"""Phông nền phía sau đấu trường, cắt từ cảnh 14.x. python3 ve/nen.py asset/ban"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from khac import *
GOC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../11/choi/net40/');RA=sys.argv[1];os.makedirs(RA,exist_ok=True)
def ong(K,P,r,m,nen,bong=.7,em=0,gan=0):
    d,u=K.duong(P,r);t=(np.sin(u*2*np.pi/gan)*r*.12) if gan else None;return K.dap(d,r*1.15,m,vat=r,nen=nen,tron=True,bong=bong,em=em,them=t)
SW={0:(900,1733),1:(1600,900)}
def vung(x,y,cx,cy,rx,ry,c,k):return 1+(np.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2))*k)[...,None]*(mau(c)/150-0.62)
def nen(khoa,phong,ngang):
    W,H=SW[ngang];y0=int(H*(.15 if ngang else .155));S=Image.new('RGB',(W,H),'#120c0c')
    if not phong:                                                                       # Đảo 08: Mắt Xanh ngay sau lưng bàn
        P=Image.open(GOC+'../../Art-direction/Dao-08.png').convert('RGB');k=W/1600*(1.12 if ngang else 1.72);P=P.resize((int(1600*k),int(900*k)),Image.LANCZOS)
        S.paste(P,(int(W/2-828*k),int(H*(.088 if ngang else .098)-352*k)));n=P.crop((int(330*k),int(690*k),int(1330*k),int(880*k))).resize((W,H-int(H*.42)));S.paste(n,(0,int(H*.42)))
    else:
        P=Image.open(GOC+phong).convert('RGB');k=(W*(1.0 if ngang else 2.05))/P.width;P=P.resize((int(P.width*k),int(P.height*k)),Image.LANCZOS)
        san=int(P.height*.63);ox=(W-P.width)//2;S.paste(P,(ox,y0+int(H*.02)-san));fl=P.crop((0,int(P.height*.72),P.width,P.height)).resize((P.width,H-y0));S.paste(fl,(ox,y0+int(H*.02)+int(P.height*.09)))
    Y,X=np.mgrid[0:H,0:W];x,y=X/W,Y/H;a=np.asarray(S,float)*np.where(y<.2,1.05 if not phong else .95,.55)[...,None]
    a*=np.clip(1.2-((x-.5)**2*1.1+(y-.47)**2*1.5),.35,1.05)[...,None];g=.86 if ngang else .80;a*=np.where(y>g,np.clip(1-(y-g)*3,.45,1),1)[...,None]
    Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f'{RA}/nen-{khoa}-{"ngang" if ngang else "doc"}.webp',quality=80)
if __name__=='__main__':
    for n in (0,1):
        for k,p in (('dao',None),('lo','forge.webp'),('cho','market.webp'),('cong','drain.webp'),('pho','pho.webp')):nen(k,p,n)
