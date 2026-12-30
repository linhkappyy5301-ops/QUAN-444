"""Bộ khắc: dựng mặt bàn, khung bài, nút từ bản đồ độ cao rồi rọi đèn và khắc mực. Không dùng ảnh ngoài."""
import numpy as np
from PIL import Image
from scipy import ndimage as nd
MUC=np.array([20,14,16],float)
def mau(h):h=h.lstrip('#');return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
def nhieu(H,W,o,hat,seed=0):
    r=np.random.default_rng(seed);a=r.random((max(2,int(H/o)+3),max(2,int(W/(o if np.isscalar(hat) and hat==1 else o*hat))+3)))
    a=nd.zoom(a,(H/(a.shape[0]-2),W/(a.shape[1]-2)),order=3)[:H,:W];return np.pad(a,((0,H-a.shape[0]),(0,W-a.shape[1])),'edge')
class Khac:
    def __init__(s,W,H,seed=1,run=1.6):
        s.W,s.H,s.seed=W,H,seed;s.y,s.x=np.mgrid[0:H,0:W].astype(float)
        s.x+= (nhieu(H,W,26,1,seed)-.5)*run*2;s.y+=(nhieu(H,W,26,1,seed+1)-.5)*run*2  # nét tay, không thẳng tuyệt đối
        s.h=np.zeros((H,W));s.a=np.zeros((H,W,3));s.id=np.zeros((H,W),int);s.al=np.zeros((H,W));s.em=np.zeros((H,W));s.bong=np.zeros((H,W));s.n=0
    # khoảng cách có dấu
    def hop(s,x0,y0,x1,y1,r=0,xien=0):
        cx,cy=(x0+x1)/2,(y0+y1)/2;X,Y=s.x-cx,s.y-cy
        if xien:c,q=np.cos(xien),np.sin(xien);X,Y=X*c+Y*q,-X*q+Y*c
        dx=np.abs(X)-(x1-x0)/2+r;dy=np.abs(Y)-(y1-y0)/2+r
        return np.hypot(np.maximum(dx,0),np.maximum(dy,0))+np.minimum(np.maximum(dx,dy),0)-r
    def tron(s,cx,cy,r):return np.hypot(s.x-cx,s.y-cy)-r
    def bauduc(s,cx,cy,a,b):
        k=np.hypot((s.x-cx)/a,(s.y-cy)/b);return (k-1)*min(a,b)
    def dagiac(s,P):
        d=np.full((s.H,s.W),1e9);trong=np.zeros((s.H,s.W),bool);n=len(P)
        for i in range(n):
            (ax,ay),(bx,by)=P[i],P[(i+1)%n];ex,ey=bx-ax,by-ay;wx,wy=s.x-ax,s.y-ay
            t=np.clip((wx*ex+wy*ey)/(ex*ex+ey*ey+1e-9),0,1);d=np.minimum(d,np.hypot(wx-ex*t,wy-ey*t))
            c=((ay>s.y)!=(by>s.y))&(s.x<(bx-ax)*(s.y-ay)/((by-ay) or 1e-9)+ax);trong^=c
        return np.where(trong,-d,d)
    def duong(s,P,r,r2=None):
        """khoảng cách tới đường gấp khúc; trả (d, dọc) để làm gân ống"""
        d=np.full((s.H,s.W),1e9);u=np.zeros((s.H,s.W));L=0;T=sum(np.hypot(b[0]-a[0],b[1]-a[1]) for a,b in zip(P,P[1:]))
        for (ax,ay),(bx,by) in zip(P,P[1:]):
            ex,ey=bx-ax,by-ay;l=np.hypot(ex,ey) or 1;t=np.clip(((s.x-ax)*ex+(s.y-ay)*ey)/(l*l),0,1);q=np.hypot(s.x-ax-ex*t,s.y-ay-ey*t);k=L+t*l
            rr=r if r2 is None else r+(r2-r)*k/T;q=q-rr;m=q<d;d=np.where(m,q,d);u=np.where(m,k,u);L+=l
        return d,u
    # đắp vật liệu lên
    def dap(s,d,cao,mau_,vat=8,nen=None,tron=False,bong=.3,em=0,gop=False,them=None):
        m=d<0
        if not m.any():return s
        k=np.clip(-d/vat,0,1);p=np.sqrt(np.clip(1-(1-k)**2,0,1)) if tron else k
        b=nen if nen is not None else 0
        hh=b+cao*p+(them if them is not None else 0)
        if not gop:s.n+=1
        s.h=np.where(m,hh,s.h);s.id=np.where(m,s.n,s.id);c=mau_ if isinstance(mau_,np.ndarray) and mau_.ndim==3 else np.broadcast_to(mau(mau_) if isinstance(mau_,str) else mau_,(s.H,s.W,3))
        s.a=np.where(m[...,None],c,s.a);s.al=np.where(m,1,s.al);s.em=np.where(m,em,s.em);s.bong=np.where(m,bong,s.bong);return s
    def ho(s,d,sau,mau_=None,vat=6,em=0):
        m=d<0;k=np.clip(-d/vat,0,1);s.n+=1;s.h=np.where(m,s.h-sau*k,s.h);s.id=np.where(m,s.n,s.id)
        if mau_:s.a=np.where(m[...,None],mau(mau_),s.a)
        s.em=np.where(m,em,s.em);return s
    def dinh(s,cx,cy,r,m='#b57a42'):
        x0,x1,y0,y1=int(cx-r*2),int(cx+r*2),int(cy-r*2),int(cy+r*2);b=s.h[max(0,min(s.H-1,int(cy))),max(0,min(s.W-1,int(cx)))]
        return s.dap(s.tron(cx,cy,r),r*1.0,m,vat=r,nen=b,tron=True,bong=.8)
    def rang(s,cx,cy,R,n,cao,m,nen=0,xoay=0):
        a=np.arctan2(s.y-cy,s.x-cx)+xoay;q=np.hypot(s.x-cx,s.y-cy);w=(np.cos(a*n)>-.1)*R*.15
        s.dap(q-(R*.88+w),cao,m,vat=6,nen=nen,bong=.5);s.dap(np.abs(q-R*.5)-R*.17,-cao*.5,mau(m)*.35 if isinstance(m,str) else m,vat=5,nen=nen+cao)
        k=np.abs(np.sin(a*2.5))*q-R*.075;s.dap(np.maximum(k,np.abs(q-R*.5)-R*.19),cao*.9,m,vat=4,nen=nen);s.dap(q-R*.3,cao*1.35,m,vat=7,nen=nen);return s.dinh(cx,cy,R*.13)
    def ri(s,muc=.5,ma='#8f4526',seed=9,vung=None):
        n=nhieu(s.H,s.W,60,1,seed)*.6+nhieu(s.H,s.W,14,1,seed+1)*.4;k=np.clip((n-(1-muc*.55))*7,0,1)
        if vung is not None:k=k*vung
        s.a=s.a*(1-k[...,None]*.75)+mau(ma)*k[...,None]*.75;return s
    def roi(s,den=(-.55,-.72,.62),am=.27,net=3.0,vach=1.0,ven='#ff7a3c',venm=.35,co=1.0,bongdo=.6):
        L=np.array(den);L=L/np.linalg.norm(L);h=nd.gaussian_filter(s.h,1.1)+nhieu(s.H,s.W,5,1,s.seed+5)*.5
        gy,gx=np.gradient(h*co);nz=1/np.sqrt(gx*gx+gy*gy+1);nx,ny=-gx*nz,-gy*nz
        l=np.clip(nx*L[0]+ny*L[1]+nz*L[2],0,1)/L[2]*.62
        sh=np.zeros_like(h);dx,dy=-L[0]/L[2],-L[1]/L[2]                       # bóng đổ theo độ cao
        for k in (6,12,20,30,44):
            q=nd.shift(s.h,(dy*k*.62,dx*k*.62),order=1,mode='nearest');sh=np.maximum(sh,np.clip((q-s.h-k*.52)/9,0,1))
        ao=np.clip((nd.gaussian_filter(s.h,16)-s.h)/26,0,.6);l=l*(1-sh*bongdo)*(1-ao)
        b=np.array([.16,.42,.72,1.02]);q=np.digitize(l,[.2,.42,.68,.95]);muc=np.array([.13,.36,.66,.96,1.26])[q];l2=muc*.62+np.clip(l,0,1.4)*.38  # bậc màu kiểu khắc gỗ
        l2=np.maximum(l2,am*.6)
        c=s.a*l2[...,None]*np.array([1.03,1,.96]);lanh=np.clip(.5-l2,0,.5)[...,None];c=c*(1-lanh*.5)+np.array([18,24,30])*lanh
        H=np.array([.35,.45,.82]);H=H/np.linalg.norm(H);R=np.array([L[0],L[1],L[2]+1]);R/=np.linalg.norm(R)
        sp=np.clip(nx*R[0]+ny*R[1]+nz*R[2],0,1)**38*s.bong*(1-sh);c+=(np.clip(sp-.28,0,1)*1.5)[...,None]*np.array([255,232,196])*.62
        rim=np.clip(nx*.75+ny*.6-.35,0,1)*venm*s.bong;c+=rim[...,None]*mau(ven)
        g=nhieu(s.H,s.W,9,4,s.seed+7);v=np.sin((s.x*.62+s.y)*(2*np.pi/6.2)+g*3)                                           # vạch khắc trong vùng tối
        k=np.clip((.56-l2)*2.3,0,1)*(v>.25+g*.5)*.55*vach;c=c*(1-k[...,None])+MUC*k[...,None]
        ht=nhieu(s.H,s.W,2,1,s.seed+8);c*=(.9+ht*.2)[...,None]
        e=np.zeros((s.H,s.W),bool);i=s.id
        for ax in (0,1):e|=np.roll(i,1,ax)!=i;e|=np.abs(np.roll(s.h,1,ax)-s.h)>9
        d=nd.distance_transform_edt(~e);w=net*(.62+nhieu(s.H,s.W,34,1,s.seed+3)*.8);k=np.clip(w-d+.5,0,1);c=c*(1-k[...,None])+MUC*k[...,None]
        c=np.where((s.em>0)[...,None],np.maximum(c,s.a*(s.em*(.72+.5*np.clip(l,0,1)))[...,None]),c);c=np.where((k>.5)[...,None]&(s.em>0)[...,None],MUC,c)
        glow=nd.gaussian_filter(s.a*(s.em[...,None]>0),(15,15,0));c+=glow*.42*(s.em[...,None]==0)*(s.al[...,None])
        return np.dstack([np.clip(c,0,255),s.al*255]).astype(np.uint8)
def anh(c):return Image.fromarray(c,'RGBA')
def go(K,mau_,ngang=True,seed=3,s_=1.0):
    """vân gỗ: trả (màu, độ cao thêm)"""
    a,b=(K.x,K.y) if ngang else (K.y,K.x);n=nhieu(K.H,K.W,30,6 if ngang else .16,seed);g=np.sin(b*.23*s_+n*9)+.5*np.sin(b*.61*s_+n*17);d=(g>1.05)
    c=mau(mau_)*(.86+n[...,None]*.34)*(1-.42*d[...,None]);return c,-2.2*d
def nghieng(im,W,H,tren,duoi,y0,y1):
    """nghiêng mặt phẳng ra xa: tren/duoi = bề ngang mép trên/dưới (0..1+)"""
    w,h=im.size;q=[((1-tren)/2*W,y0),((1+tren)/2*W,y0),((1+duoi)/2*W,y1),((1-duoi)/2*W,y1)];s=[(0,0),(w,0),(w,h),(0,h)]
    A=[];B=[]
    for (X,Y),(x,y) in zip(q,s):A+= [[X,Y,1,0,0,0,-x*X,-x*Y],[0,0,0,X,Y,1,-y*X,-y*Y]];B+=[x,y]
    return im.transform((W,H),Image.PERSPECTIVE,np.linalg.solve(np.array(A,float),np.array(B,float)),Image.BICUBIC)
