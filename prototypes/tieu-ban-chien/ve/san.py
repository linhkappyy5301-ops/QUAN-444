"""Đấu trường nổi: dò tia lên địa hình tròn xoay (sàn, tường, gờ, khán đài, vách ngoài). python3 ve/san.py asset/ban"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from khac import *
from PIL import ImageDraw
RA=sys.argv[1]
def goc(K):cx=K.W/2;return np.hypot(K.x-cx,K.y-cx)/cx,np.arctan2(K.y-cx,K.x-cx),cx
def vanh(K,r0,r1,cao,m,vat=8,nen=0,bong=.6,them=None):
    q,a,c=goc(K);return K.dap(np.maximum(q-r1,r0-q)*c,cao,m,vat=vat,nen=nen,bong=bong,them=them)
def tia(cx,g,r0,r1,lech=0,n=2):return [(cx+np.cos(g+lech*t)*cx*(r0+(r1-r0)*t),cx+np.sin(g+lech*t)*cx*(r0+(r1-r0)*t)) for t in np.linspace(0,1,n)]
def thep(N):
    K=Khac(N,N,111,1.2);q,a,c=goc(K);n=nhieu(N,N,60,1,4)[...,None];K.dap((q-1)*c,10,mau('#4d5a55')*(.8+n*.4),vat=6,nen=0,bong=.3)
    for j,(r0,r1,m) in enumerate(((.27,.50,12),(.50,.745,24),(.745,.93,24))):                                # tấm thép hình quạt, chia đều quanh tâm
        w=2*np.pi/m
        for i in range(m):
            g0=i*w+(w/2 if j==1 else 0);t=(a-g0+np.pi)%(2*np.pi)-np.pi;d=np.maximum(np.maximum(q-r1+.004,r0+.004-q)*c,(np.abs(t)-w/2)*q*c+3)
            f=(1.0,.84)[(i+j)%2];K.dap(d,7,mau(['#8b8a78','#7d8478','#86806c'][j])*f*(.86+n*.28),vat=7,nen=10,bong=.35)
    for r,m in ((.50,24),(.745,48)):
        for i in range(m):g=2*np.pi*i/m;K.dinh(c+np.cos(g)*r*c,c+np.sin(g)*r*c,7,'#b9a98a')
    vanh(K,.93,1.0,14,'#8c5a34',10,10,.7)
    for i in range(72):g=2*np.pi*i/72;K.dap(K.tron(c+np.cos(g)*.965*c,c+np.sin(g)*.965*c,8),8,'#e0b070',vat=6,nen=22,tron=True,bong=.8)
    for i in range(4):                                                                                      # bốn vạch chia sân chỉ đúng vào cửa
        d,u=K.duong(tia(c,np.pi*(.25+.5*i),.30,.92),10);K.dap(d,5,'#c9a06a',vat=5,nen=16,bong=.6)
    K.ri(.34,'#7d4a2c',21)
    vanh(K,.205,.27,22,'#9a6238',12,14,.85)
    for i in range(18):g=2*np.pi*i/18;K.dinh(c+np.cos(g)*.2375*c,c+np.sin(g)*.2375*c,9,'#e8bb7c')
    K.dap((q-.205)*c,-4,'#1b2019',vat=12,nen=10)
    for i in range(12):d,u=K.duong(tia(c,2*np.pi*i/12,.05,.20,.5,8),8,12);K.dap(d,15,'#a8743f',vat=9,nen=8,tron=True,bong=.8)
    K.dap((q-.06)*c,20,'#d09a58',vat=12,nen=12,tron=True,bong=1);return K.roi(venm=.25)
def gach(N):
    K=Khac(N,N,121,2.6);q,a,c=goc(K);K.dap((q-1)*c,4,'#2c211c',vat=6);n=nhieu(N,N,50,1,4)[...,None]
    r=.12;j=0
    while r<.98:                                                                                            # gạch hẻm lát xoáy
        m=max(8,int(2*np.pi*r/.105));w=2*np.pi/m;t=((a+j*.5*w+r*.8)%w);d=np.maximum(np.maximum(q-(r+.066),r-q)*c,np.maximum(.012/r-t,t-w+.0)*q*c);k=np.floor((a+j*.5*w+r*.8)/w);f=np.sin(k*12.98+j*7.3)*.5+.5
        K.dap(d+3,12,(mau('#6b4a3a')*(1-f[...,None])+mau('#7d5a3e')*f[...,None])*(.72+n*.5),vat=9,nen=4,bong=.25);r+=.072;j+=1
    v=nhieu(N,N,110,1,55);K.a=np.where((v>.76)[...,None],K.a*.55+mau('#3f5a34')*.45,K.a);vanh(K,.0,.12,18,'#4b4a4d',10,10,.8);vanh(K,.03,.08,-8,'#141113',6,26);return K.roi(ven='#ffb14a',venm=.3)
def da(N):
    K=Khac(N,N,131,2.2);q,a,c=goc(K);n=nhieu(N,N,70,1,6)[...,None];g_=nhieu(N,N,7,1,3);K.dap((q-1)*c,6,'#2a1211',vat=8)
    for i in range(8):
        w=np.pi/4;t=((a+.2+q*.5-i*w)%(2*np.pi));d=np.where(t>w,20,np.maximum(np.maximum(q-.975,.24-q)*c,np.maximum(-t,t-w)*q*c+8));K.dap(d,18,mau(['#6e2822','#5a2420','#7a3026'][i%3])*(.72+n*.5),vat=22,nen=6,bong=.4,them=n[...,0]*8+g_*2)
        for r in np.arange(.28,.96,.042):
            g=i*w-.2-r*.5;x,y=c+np.cos(g)*r*c,c+np.sin(g)*r*c;tx,ty=-np.sin(g),np.cos(g);d,u=K.duong([(x-tx*20,y-ty*20),(x+tx*20,y+ty*20)],5);K.dap(d,8,'#d8c08a',vat=4,nen=26,tron=True)
    for i in range(16):
        d,u=K.duong(tia(c,2*np.pi*i/16,.98,.70+.06*(i%2),.16,8),24,4);K.dap(d,24,'#dcc797',vat=16,nen=24,tron=True,bong=.4)
    vanh(K,.17,.24,20,'#8a5230',12,20,.85);K.dap((q-.17)*c,8,'#ddc797',vat=60,nen=10,tron=True,bong=.4)
    for i in range(10):d,u=K.duong(tia(c,2*np.pi*i/10,.02,.16,.3,6),5);K.dap(d,-6,'#4a1512',vat=4,nen=24)
    return K.roi(ven='#ff5a3c',venm=.35)
def dia(N):
    K=Khac(N,N,141,1.4);q,a,c=goc(K);an=np.clip(np.cos(a*2+.9),0,1)**5+np.clip(np.cos(a*2-1.6),0,1)**9*.5
    K.dap((q-1)*c,10,mau('#1d1c22')+(an*64)[...,None]*np.array([1,.86,.7]),vat=8,nen=0,them=np.sin(q*c*.42)*2.2,bong=.8)
    for r in (.92,.78,.64,.5):vanh(K,r-.004,r+.004,-3,'#0f0e11',2,12)
    vanh(K,.0,.32,10,'#a8301f',6,12,.5);vanh(K,.265,.275,3,'#ecd9a6',3,22);vanh(K,.12,.13,3,'#ecd9a6',3,22);n=nhieu(N,N,50,1,4);K.a*=(.82+n*.34)[...,None]
    for i in range(24):g=2*np.pi*i/24;K.dap(np.maximum(np.abs(((a-g+np.pi)%(2*np.pi))-np.pi)*q*c-4,np.maximum(q-.25,.14-q)*c),2,'#d8a04c',vat=3,nen=22)
    vanh(K,0,.05,26,'#d9b070',10,18,1);return K.roi(ven='#ffb14a',venm=.4)
def tuong(W,H,kieu):
    """tường vành trải phẳng: vòm răng thép, ống máu, bồn, đèn"""
    K=Khac(W,H,151,2);n=nhieu(H,W,60,1,4)[...,None];b={'thep':'#33453c','gach':'#4c372d','da':'#4a2320','dia':'#33272a'}[kieu];K.dap(K.hop(0,0,W,H,0),6,mau(b)*(.7+n*.5),vat=4)
    M=12;w=W/M
    for i in range(M):
        x=i*w;K.dap(K.hop(x+6,H*.12,x+w-6,H*.96,8),8,mau(b)*(1.15+.2*(i%2))*(.75+n*.4),vat=8,nen=6,bong=.35)
        cx=x+w/2
        if i%2==0:                                                                                           # cửa vòm có răng, bên trong sáng dịch
            d=np.minimum(K.hop(cx-w*.27,H*.5,cx+w*.27,H*.97,4),K.bauduc(cx,H*.5,w*.27,H*.26));K.dap(d-14,20,'#8a5230',vat=12,nen=12,bong=.85);K.dap(d,-14,'#10231b',vat=10,nen=18)
            for k in range(5):K.dap(K.hop(cx-w*.22+k*w*.11-4,H*.3,cx-w*.22+k*w*.11+4,H*.96,2),10,'#4b5a50',vat=4,nen=8,bong=.8)
            K.dap(np.maximum(d+3,H*.8-K.y+np.sin(K.x*.06)*7),3,'#54b89a' if kieu!='da' else '#c2391f',vat=4,nen=4,em=.75)
            for t in np.linspace(-1.25,1.25,7):
                px,py=cx+np.sin(t)*w*.285,H*.5-np.cos(t)*H*.275 if abs(t)<1.57 else 0;P=[(px,py),(px-np.sin(t)*w*.10,py+np.cos(t)*H*.13)];d2,u=K.duong(P,13,2);K.dap(d2,16,'#e0cb9b',vat=11,nen=30,tron=True,bong=.4)
        else:                                                                                                # bồn đồng có kính đo
            K.dap(K.hop(cx-w*.2,H*.24,cx+w*.2,H*.92,w*.14),36,mau('#7a4a2c' if i%4==1 else '#3f6a5a')*(.8+n*.4),vat=w*.17,nen=12,tron=True,bong=.8)
            for y in (.36,.8):K.dap(K.hop(cx-w*.215,H*y-9,cx+w*.215,H*y+9,4),10,'#b57a42',vat=6,nen=40,bong=.9)
            K.dap(K.tron(cx,H*.57,w*.085),10,'#c08a4e',vat=7,nen=46,bong=1);K.dap(K.tron(cx,H*.57,w*.062),2,'#ecdcb4',vat=4,nen=50);d2,u=K.duong([(cx,H*.57),(cx+w*.035,H*.57-w*.035*(1 if i%4==1 else -.4))],3);K.dap(d2,2,'#a52a1c',vat=2,nen=54)
        K.dap(K.hop(x-13,0,x+13,H,3),30,'#6a4430',vat=9,nen=10,bong=.7)
        for y in (.2,.5,.8):K.dinh(x+(2 if i==0 else 0),H*y,7,'#c9a06a')
        for y,m,r in ((.16,'#a5281d',11),(.21,'#7c1c16',8)):d2,u=K.duong([(x+t*w,H*y+np.sin(t*np.pi)*H*(.05 if i%2 else .09)) for t in np.linspace(0,1,12)],r);K.dap(d2,r,m,vat=r,nen=34,tron=True,bong=.7,them=np.sin(u*.45)*1.6)
    K.dap(K.hop(-20,-20,W+20,H*.1,4),40,'#8a5230',vat=12,nen=14,bong=.85)
    for i in range(M*4):K.dinh((i+.5)*W/(M*4),H*.05,7,'#e0ac6a')
    return K.roi(den=(-.35,-.8,.55),venm=.35,ven='#ff9a4a')
def mau_(T,u,v):
    h,w=T.shape[:2];U=np.clip(u,0,1)*(w-1);V=np.clip(v,0,1)*(h-1);return np.stack([nd.map_coordinates(T[...,i].astype(float),[V,U],order=1,mode='nearest') for i in range(T.shape[2])],-1)
def ngoai(W,H,kieu):
    """mặt ngoài đấu trường: vách tôn, ống, ô sáng"""
    K=Khac(W,H,171,1.6);n=nhieu(H,W,60,1,4)[...,None];b={'thep':'#4a4238','gach':'#54392c','da':'#4a2622','dia':'#332a2e'}[kieu];M=20;w=W/M;K.dap(K.hop(0,0,W,H,0),5,mau(b)*(.7+n*.5),vat=4)
    for i in range(M):
        x=i*w;K.dap(K.hop(x+5,H*.14,x+w-5,H*.9,6),9,mau(b)*(1.2+.2*(i%2))*(.8+n*.4),vat=8,nen=6,bong=.4)
        if i%2:K.dap(K.tron(x+w/2,H*.5,H*.17),16,'#8a5230',vat=9,nen=12,bong=.8);K.dap(K.tron(x+w/2,H*.5,H*.11),2,'#ffb347',vat=5,nen=10,em=.95)
        K.dap(K.hop(x-9,0,x+9,H,3),24,'#6a4430',vat=8,nen=10,bong=.7)
    for y,r in ((.8,.05),(.93,.07)):
        d,u=K.duong([(-20,H*y),(W+20,H*y)],H*r);K.dap(d,H*r,'#7c2a20' if r<.06 else '#6b4a34',vat=H*r,nen=26,tron=True,bong=.7)
    K.dap(K.hop(-20,-20,W+20,H*.12,3),30,'#8a5230',vat=10,nen=14,bong=.8);return K.roi(venm=.3)
# ── máy quay ở xa, tiêu cự dài: hình tròn ra đúng hình tròn nhìn chéo. Đơn vị: bán kính sân = 1, z là chiều sâu
MAY={0:dict(W=1170,H=2253,S=585,yc=.528,ph=52,cao=.24,bac=3,buoc=.062),1:dict(W=2210,H=1170,S=655,yc=.60,ph=26,cao=.19,bac=2,buoc=.05)}
R1,SAU,DAY_=1.11,.075,-.30
class May:
    def __init__(s,ngang):
        s.__dict__.update(MAY[ngang]);p=np.radians(s.ph);s.dist=6.5;s.A=np.array([0,-np.sin(p),np.cos(p)]);s.R=np.array([1.,0,0]);s.U=np.array([0,np.cos(p),np.sin(p)]);s.C=-s.A*s.dist
    def chieu(s,x,y,z):v=np.array([x,y,z])-s.C;d=v@s.A;k=s.dist/d*s.S;return s.W/2+v@s.R*k,s.yc*s.H-v@s.U*k,k
    def tuong(s,g):k=np.clip((np.cos(g)+.45)/1.1,0,1);k=k*k*(3-2*k);return .065+(s.cao-.065)*k
    def nac(s,g):g=np.abs(g);return np.select([g<.85,g<1.18,g<1.45],[s.bac,min(s.bac,2),1],0)
    def dia(s,r,g):
        h=s.tuong(g);b=np.ceil(np.clip((r-R1)/SAU,0,9));n=s.nac(g);return np.where(r<1,0,np.where(r<R1,h,np.where(b<=n,h+b*s.buoc-.03,-9)))
def do(ngang,SS=1.5):
    """dò tia lên địa hình tròn xoay của đấu trường; trả vị trí chạm, loại mặt"""
    M=May(ngang);y0=int(M.H*(.10 if ngang else .20));y1=int(M.H*(.99 if ngang else .93));w,h=int(M.W*SS),int((y1-y0)*SS);y,x=np.mgrid[0:h,0:w].astype(np.float32)
    px=(x/SS-M.W/2)/M.S;py=((y/SS+y0)-M.yc*M.H)/M.S;D=[(M.A[i]*M.dist+M.R[i]*px-M.U[i]*py).astype(np.float32) for i in range(3)];C=M.C
    def P(t):return C[0]+D[0]*t,C[1]+D[1]*t,C[2]+D[2]*t
    def tren(t):X,Y,Z=P(t);return Y-np.maximum(M.dia(np.hypot(X,Z),np.arctan2(X,Z)),np.where(np.hypot(X,Z)<R1,DAY_-1,-9))
    a=np.full((h,w),.70,np.float32);xong=np.zeros((h,w),bool);b=a.copy();B=300
    for i in range(B):
        t=.70+.62*(i+1)/B;m=(~xong)&(tren(np.float32(t))<0);b[m]=t;a[m]=t-.62/B;xong|=m
    for _ in range(9):c=(a+b)/2;m=tren(c)<0;b=np.where(m,c,b);a=np.where(m,a,c)
    X,Y,Z=P(b);r=np.hypot(X,Z);g=np.arctan2(X,Z);Ht=M.dia(r,g);X0,_,Z0=P(a-.0004);trong=np.hypot(X0,Z0)<r;dung_=Y<Ht-.006;co=xong&(Y>DAY_)
    # 0 trống, 1 sàn, 2 tường trong, 3 mặt gờ, 4 bậc khán đài, 5 vách bậc, 6 vách ngoài
    L=np.zeros((h,w),int);L[co&~dung_&(r<1.0)]=1;L[co&dung_&trong&(r<R1)]=2;L[co&~dung_&(r>=1.0)&(r<R1)]=3;L[co&~dung_&(r>=R1)]=4;L[co&dung_&trong&(r>=R1)]=5;L[co&dung_&~trong]=6
    return dict(M=M,L=L,X=X,Y=Y,Z=Z,r=r,g=g,SS=SS,y0=y0,h=h,w=w)
def dung(kieu,S,T,N,G,ngang):
    M=G['M'];L,X,Y,Z,r,g=(G[k] for k in ('L','X','Y','Z','r','g'));h,w,SS=G['h'],G['w'],G['SS'];o=np.zeros((h,w,4))
    def lay(i,c,k):m=L==i;o[m,:3]=(c*k[...,None])[m];o[m,3]=255
    F=mau_(S,X/2+.5,-Z/2+.5)[...,:3];k=1.16+.34*np.exp(-((X**2+(Z+.05)**2)/.55))-.62*np.clip((r-.80)/.2,0,1)*np.clip(Z*1.2+.35,0,1);k-=.30*np.clip((r-.9)/.1,0,1);lay(1,F,k)
    ht=M.tuong(g);u=(g/(2*np.pi)+.5)*2%1;W_=mau_(T,u,1-Y/ht)[...,:3];lay(2,W_,.92+.5*np.clip(Y/ht,0,1)-.22*np.abs(np.sin(g)))
    nh=nhieu(h,w,26*SS,1,3);dt=np.abs((g*30/np.pi)%1-.5)<.10;ro=np.hypot((((g*30/np.pi)%1)-.5)/9.5,(r-1.055))<.013;c=np.broadcast_to(mau({'thep':'#a26a3e','gach':'#8f6a4c','da':'#a25038','dia':'#b08a4e'}[kieu]),(h,w,3)).copy();c[ro]=mau('#f0c88c');lay(3,c,.72+.42*nh+.2*np.cos(g+.7)-.45*((r<1.012)|(r>1.098)))
    c=np.broadcast_to(mau('#4a3630'),(h,w,3));lay(4,c,.6+.5*nh);lay(5,np.broadcast_to(mau('#2c1e1c'),(h,w,3)),.7+.4*nh)
    v=(M.tuong(g)-Y)/(M.tuong(g)-DAY_);W2=mau_(N,(g/(2*np.pi)+.5)*2%1,v)[...,:3];lay(6,W2,(1.12-.75*np.clip(v,0,1)**1.5)*(.75+.35*np.cos(g+np.pi-.5)))
    e=np.zeros((h,w),bool);nac=np.where(L>=3,np.floor((r-R1)/SAU+20),0)+L*100
    for ax in (0,1):e|=np.roll(nac,1,ax)!=nac
    d=nd.distance_transform_edt(~e);k=np.clip(1.5*SS-d+.5,0,1)*(o[...,3]>0);o[...,:3]=o[...,:3]*(1-k[...,None])+MUC*k[...,None]
    im=Image.fromarray(np.clip(o,0,255).astype(np.uint8),'RGBA').resize((M.W,int(h/SS+.5)),Image.LANCZOS);A=Image.new('RGBA',(M.W,M.H));A.paste(im,(0,G['y0']))
    q=ImageDraw.Draw(A)                                                                                      # cột đèn đứng trên gờ
    for gg in (-1.02,-.36,.36,1.02):
        rr=1.055;y_=float(M.tuong(np.array(gg)));a=M.chieu(np.sin(gg)*rr,y_,np.cos(gg)*rr);b=M.chieu(np.sin(gg)*rr,y_+.30,np.cos(gg)*rr);z=a[2]
        q.line([a[:2],b[:2]],fill=(20,14,16),width=int(z*.034));q.line([a[:2],b[:2]],fill=(138,90,54),width=int(z*.017))
        for dx in (-.045,.045):
            x,y=b[0]+dx*z,b[1];R=z*.036;q.ellipse([x-R*1.35,y-R*1.35,x+R*1.35,y+R*1.35],fill=(20,14,16));q.ellipse([x-R,y-R,x+R,y+R],fill=(255,226,158));q.ellipse([x-R*.5,y-R*.5,x+R*.5,y+R*.5],fill=(255,250,226))
    A=ghepBuc(A,ngang);A.save(f'{RA}/san-{kieu}-{"ngang" if ngang else "doc"}.webp',quality=84)
# bục riêng cho hai nhà thám hiểm, ở NGOÀI đấu trường: (tâm x, tâm y, bán kính ngang, cao vách, đầu cầu nối vào sân, màu cờ), tính theo điểm ảnh khung
BUC={0:dict(n0=(136,2070,122,46,(330,1800),'#a8281c'),n1=(1004,446,120,130,None,'#4f8a2a')),1:dict(n0=(196,752,150,96,(420,700),'#a8281c'),n1=(2014,752,150,96,(1790,700),'#4f8a2a'))}
def buc(ngang,ai):
    M=May(ngang);x0,y0,rx,cao,cau,co=BUC[ngang][ai];ry=rx*np.sin(np.radians(M.ph));K=Khac(M.W,M.H,181,1.2);n=nhieu(M.H,M.W,40,1,4)[...,None]
    q=np.hypot((K.x-x0)/rx,(K.y-y0)/ry);a=np.arctan2((K.y-y0)/ry,(K.x-x0)/rx);q2=np.hypot((K.x-x0)/rx,(K.y-y0-cao)/ry);h=rx*(.62 if ngang else .46)*np.cos(np.radians(M.ph))*1.25
    if cau:                                                                                                  # cầu ván nối vào vành sân
        A=np.array([x0,y0],float);B=np.array(cau,float);v=(B-A)/np.hypot(*(B-A));A=A+v*rx*.6;w=rx*(.20 if ngang else .27)
        d,u=K.duong([tuple(A),tuple(B)],w+7);K.dap(d,12,'#6a4430',vat=6,nen=0,bong=.7);d,u=K.duong([tuple(A),tuple(B)],w);K.dap(d,8,mau('#a57a4c')*np.where((u%24<4)[...,None],.35,1)*(.8+n*.4),vat=5,nen=10)
    vach=np.minimum(np.maximum(np.abs(K.x-x0)-rx,np.maximum(y0-K.y,K.y-y0-cao)),(q2-1)*ry);u=np.arcsin(np.clip((K.x-x0)/rx,-1,1))
    K.dap(vach,8,mau('#4a4238')*(1.25-.5*np.clip((K.y-y0)/(cao+ry),0,1))[...,None]*(.8+n*.4),vat=5,nen=0,bong=.4)
    for i in range(-3,4):
        g=i*.45;x=x0+np.sin(g)*rx;y=y0+np.cos(g)*ry;K.dap(K.hop(x-5*np.cos(g)-2,y,x+5*np.cos(g)+2,y+cao+4,2),14,'#6a4430',vat=4,nen=8,bong=.7)
    for i in range(-3,3):
        g=(i+.5)*.45;x=x0+np.sin(g)*rx;y=y0+np.cos(g)*ry+cao*.56;r=min(cao*.2,15);K.dap(K.bauduc(x,y,r*1.5*np.cos(g)+2,r*1.5),12,'#8a5230',vat=6,nen=12,bong=.8);K.dap(K.bauduc(x,y,r*np.cos(g)+1,r),2,'#ffb347',vat=4,nen=12,em=.95)
    K.dap((q-1)*ry,16,'#a86c3c',vat=8,nen=20,bong=.8)
    for i in range(28):g=2*np.pi*i/28;K.dap(K.bauduc(x0+np.cos(g)*rx*.93,y0+np.sin(g)*ry*.93,5,5*ry/rx+1.4),6,'#f0c88c',vat=4,nen=36,tron=True,bong=.9)
    K.dap((q-.86)*ry,6,mau('#a8a084')*(.9+n*.3),vat=5,nen=24,bong=.35)
    for i in range(10):g=2*np.pi*i/10+.3;K.dap(np.maximum(np.abs(((a-g+np.pi)%(2*np.pi))-np.pi)*q*ry-2.2,np.maximum(q-.85,.5-q)*ry),-6,'#2a2420',vat=2,nen=26)
    K.dap(np.abs(q-.5)*ry-6,6,co,vat=4,nen=30,bong=.6)
    G=np.linspace(np.pi*1.04,np.pi*1.96,9);R=[(x0+np.cos(g)*rx*.95,y0+np.sin(g)*ry*.95) for g in G]            # lan can lưng bục
    for t in (.52,1.):d,u=K.duong([(x,y-h*t) for x,y in R],4.5 if t<1 else 6.5);K.dap(d,9,'#b57a42',vat=5,nen=40,tron=True,bong=.9)
    for x,y in R:K.dap(K.hop(x-4,y-h-4,x+4,y+3,2),12,'#7c4a2a',vat=4,nen=44,bong=.8);K.dinh(x,y-h-5,7,'#e0b070')
    for x,y in (R[0],R[-1]):                                                                                  # cột cờ hai bên
        t=h*2.15;K.dap(K.hop(x-5,y-t,x+5,y+4,2),14,'#7c4a2a',vat=5,nen=50,bong=.9);K.dinh(x,y-t-6,11,'#ffd27a');sg=1 if x>x0 else -1;w=rx*.30
        X=(K.x-x)*sg;d=np.maximum(np.maximum(4-X,X-w),np.maximum(y-t+8-K.y,K.y-(y-t+8+h*.95-np.abs((X-w/2)/(w/2))*h*.25)));K.dap(d+np.sin(X*.16+K.y*.05)*1.5,7,mau(co)*(.86+.22*np.sin(X*.22))[...,None],vat=5,nen=46,bong=.2);K.dap(K.bauduc(x+sg*w*.52,y-t+8+h*.36,w*.27,h*.16),3,'#f0e2c2',vat=3,nen=54);K.dap(K.bauduc(x+sg*w*.52,y-t+8+h*.36,w*.07,h*.15),2,'#140b09',vat=2,nen=58)
    return anh(K.roi(venm=.3,net=1.5,vach=.35,am=.4))
def ghepBuc(A,ngang):
    """đối thủ ở màn dọc đứng sau lưng khán đài; còn lại đứng trước"""
    n1,n0=buc(ngang,'n1'),buc(ngang,'n0');B=Image.new('RGBA',A.size)
    if ngang:B.alpha_composite(A);B.alpha_composite(n1)
    else:B.alpha_composite(n1);B.alpha_composite(A)
    B.alpha_composite(n0);return B
def khan(ngang):
    """khán giả: dị thể 14.3.9 thu nhỏ, chìm trong bóng tối; tách hai lớp để nhún so le"""
    M=May(ngang);G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../asset/the/');ds='pounce bat bao cot loa81 song meo banh-mi-rang foe-vo cua-kim-sat ren81 foe-nhieu loc guong tre rac81 ret nhan foe-kim hoa'.split();r=np.random.default_rng(4);A=[Image.new('RGBA',(M.W,M.H)) for _ in 'ab'];n=0
    for b in range(M.bac,0,-1):
        rr=R1+(b-.45)*SAU;g=-1.5+(b%2)*.06
        while g<1.5:
            if M.nac(np.array(g))>=b and min(abs(g-k) for k in (-1.02,-.36,.36,1.02))>.04:
                x,y,k=M.chieu(np.sin(g)*rr,float(M.tuong(np.array(g)))+b*M.buoc-.03,np.cos(g)*rr);im=Image.open(G+ds[r.integers(len(ds))]+'.webp').convert('RGBA');h=k*r.uniform(.125,.165);q=min(h/im.height,h*1.15/im.width);im=im.resize((max(1,int(im.width*q)),max(1,int(im.height*q))),Image.LANCZOS)
                if g>0:im=im.transpose(Image.FLIP_LEFT_RIGHT)
                p=np.asarray(im,float).copy();L=p[...,:3].mean(-1,keepdims=True);p[...,:3]=np.where(L>150,p[...,:3]*.95,p[...,:3]*(.44+.07*(M.bac-b)))+np.array([10,5,4]);im=Image.fromarray(np.clip(p,0,255).astype(np.uint8),'RGBA');A[n%2].alpha_composite(im,(int(x-im.width/2),int(y-im.height)));n+=1
            g+=r.uniform(.105,.14)
    for t,a in zip('ab',A):a.save(f'{RA}/khan-{t}-{"ngang" if ngang else "doc"}.webp',quality=80)
# chỗ đứng theo toạ độ sân (x, z); in ra để dán vào src/ui.js
CHO={0:dict(b1=[(-.60,.50),(0,.64),(.60,.50)],b0=[(-.60,-.33),(0,-.52),(.60,-.33)],s1=[(-.56,.40),(0,.54),(.56,.40),(.46,.80)],s0=[(-.56,-.28),(0,-.46),(.56,-.28),(-.34,-.80)],bw=.37,sw=.44),
 1:dict(b0=[(-.29,.56),(-.55,.16),(-.80,-.26)],b1=[(.29,.56),(.55,.16),(.80,-.26)],s0=[(-.23,.50),(-.46,.12),(-.70,-.28),(-.34,-.52)],s1=[(.23,.50),(.46,.12),(.70,-.28),(.34,-.52)],bw=.25,sw=.31)}
def in_cho():
    for n in (1,0):
        M=May(n);c=CHO[n];o={};f=lambda v,n=1:round(float(v),n)
        for b in ('b0','b1','s0','s1'):o[b]=[[f(x/M.W*100,1),f(y/M.H*100,1),f(k*c[b[0]+'w']/M.W*100,1)] for x,y,k in (M.chieu(X,0,Z) for X,Z in c[b])]
        for b,cc in (('n0',.265 if n else .160),('n1',.235 if n else .098)):x,y,r=BUC[n][b][:3];o[b]=[f(x/M.W*100),f((y+r*.22)/M.H*100),f(cc*100)]
        o['den']=[[f(x/M.W*100),f(y/M.H*100)] for x,y,_ in (M.chieu(np.sin(g)*1.055,float(M.tuong(np.array(g)))+.30,np.cos(g)*1.055) for g in (-1.02,-.36,.36,1.02))]
        print('CHO_'+'DN'[n],o)
if __name__=='__main__':
    in_cho()
    if sys.argv[2:]==['cho']:sys.exit()
    ks=sys.argv[2:] or ['thep','gach','da','dia'];GG=[do(0),do(1)]
    for n in (0,1):khan(n)
    for k in ks:
        S={'thep':thep,'gach':gach,'da':da,'dia':dia}[k](1500);T=tuong(3000,330,k);N=ngoai(3600,360,k)
        for n in (0,1):dung(k,S,T,N,GG[n],n)
