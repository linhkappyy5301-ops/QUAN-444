"""Phông nền phía sau đấu trường, cắt từ cảnh 14.x. python3 ve/nen.py asset/ban"""
import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from khac import *
GOC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../11/choi/net40/');RA=sys.argv[1];os.makedirs(RA,exist_ok=True)
def ong(K,P,r,m,nen,bong=.7,em=0,gan=0):
    d,u=K.duong(P,r);t=(np.sin(u*2*np.pi/gan)*r*.12) if gan else None;return K.dap(d,r*1.15,m,vat=r,nen=nen,tron=True,bong=bong,em=em,them=t)
SW={0:(1170,2253),1:(2210,1170)}
def nen(khoa,phong,ngang):
    W,H=SW[ngang];Y,X=np.mgrid[0:H,0:W];x,y=X/W,Y/H
    if not phong:                                                                       # Đảo 08 trọn vẹn: trời đỏ, trăng, đảo; đấu trường nổi trên sông phía trước
        P=Image.open(GOC+'../../Art-direction/Dao-08.png').convert('RGB');k=W/1600 if ngang else 1.06;P=P.resize((int(1600*k),int(900*k)),Image.LANCZOS);oy=int(H*(.16 if ngang else .147)-352*k);ox=0 if ngang else int(W/2-828*k);S=Image.new('RGB',(W,H))
        L=P.transpose(Image.FLIP_LEFT_RIGHT);S.paste(L,(ox-P.width,oy));S.paste(L,(ox+P.width,oy));S.paste(P,(ox,oy))
        n=P.crop((int(560*k),int(735*k),int(1240*k),int(850*k))).resize((int(1100*k),int(150*k)),Image.LANCZOS);y1=oy+int(735*k);i=0;Z=S.copy()
        while y1<H:                                                                     # nước sông trống, lật so le để không thấy lặp
            for q in range(-1,W//n.width+2):
                t=n.transpose(Image.FLIP_LEFT_RIGHT) if (q+i)%2 else n;t=t.transpose(Image.FLIP_TOP_BOTTOM) if i%2 else t;Z.paste(t,(q*n.width+(i*n.width*3//7)%n.width-n.width//2,y1))
            y1+=n.height;i+=1
        m=Image.fromarray((np.clip((Y-(oy+735*k))/(60*k),0,1)*255).astype(np.uint8));S=Image.composite(Z,S,m)
        a=np.asarray(S,float)*1.16;s_=np.clip((y-(.44 if not ngang else .5))/.2,0,1)[...,None];a=a*(1-s_*.25)+mau('#0c1a1c')*s_*.6
        g=np.exp(-(((x-.5)/(.34 if ngang else .5))**2+((y-(1.0 if ngang else .86))/.09)**2));v=(np.sin(Y*.55+nhieu(H,W,60,3,5)*16)>.55)*nhieu(H,W,34,5,8);a+=(g*v)[...,None]*mau('#ffb04a')*.42   # đèn sân hắt xuống nước
    else:
        P=Image.open(GOC+phong).convert('RGB');hz=int(H*(.31 if ngang else .275));k=max(W*(1.02 if ngang else 1.75)/P.width,hz/(P.height*.60));P=P.resize((int(P.width*k),int(P.height*k)),Image.LANCZOS)
        a0=np.asarray(P,float);san=int(P.height*.63);ox=(P.width-W)//2;a=np.zeros((H,W,3));t=a0[max(0,san-hz):,ox:ox+W];h=min(H,len(t));a[:h]=t[:h];m=a0[int(P.height*.72):int(P.height*.9),ox:ox+W].mean((0,1));nh=nhieu(H,W,90,2,3)[...,None]
        f=np.clip((y-hz/H-.02)/.14,0,1)[...,None];a=a*1.05*(1-f)+(m*.42*(.7+nh*.6)+np.array([8,6,6]))*f
    a*=np.clip(1.16-((x-.5)**2*(1.0 if ngang else .5)+(y-.42)**2*.9),.4,1.08)[...,None]
    Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f'{RA}/nen-{khoa}-{"ngang" if ngang else "doc"}.webp',quality=80)
if __name__=='__main__':
    for n in (0,1):
        for k,p in (('dao',None),('lo','forge.webp'),('cho','market.webp'),('cong','drain.webp'),('pho','pho.webp')):nen(k,p,n)
