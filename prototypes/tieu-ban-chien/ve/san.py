"""Đấu trường lab ngoài trời: dò tia sàn tròn + tường vành, camera cao nhìn chéo. python3 ve/san.py asset/ban"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from khac import *
RA=sys.argv[1]
def goc(K):cx=K.W/2;return np.hypot(K.x-cx,K.y-cx)/cx,np.arctan2(K.y-cx,K.x-cx),cx
def vanh(K,r0,r1,cao,m,vat=8,nen=0,bong=.6,them=None):
    q,a,c=goc(K);return K.dap(np.maximum(q-r1,r0-q)*c,cao,m,vat=vat,nen=nen,bong=bong,them=them)
def mang(K,ds,r=11,m='#6f9a2e',em=.62):
    """mương dịch chạy chìm trong sàn"""
    for P in ds:
        d,u=K.duong(P,r+10);K.dap(d,8,'#6a4028',vat=6,nen=14,bong=.8);d,u=K.duong(P,r);K.dap(d,-10,mau(m)*np.where((np.sin(u*.07+nhieu(K.H,K.W,30,1,4)*5)>.75)[...,None],1.35,.92),vat=6,nen=12,em=em)
def tia(cx,g,r0,r1,lech=0,n=2):return [(cx+np.cos(g+lech*t)*cx*(r0+(r1-r0)*t),cx+np.sin(g+lech*t)*cx*(r0+(r1-r0)*t)) for t in np.linspace(0,1,n)]
def thep(N):
    K=Khac(N,N,111,2.2);q,a,c=goc(K);n=nhieu(N,N,60,1,4)[...,None];K.dap((q-1)*c,10,mau('#3c5548')*(.74+n*.5),vat=6,nen=0,bong=.3)
    for (r0,r1,m) in ((.30,.52,10),(.52,.76,16),(.76,.985,22)):                                            # tấm sàn hình quạt so le, không ô vuông
        for i in range(m):
            g0,g1=2*np.pi*i/m+r0*3,2*np.pi*(i+1)/m+r0*3;t=((a-g0)%(2*np.pi));w=g1-g0;d=np.maximum(np.maximum(q-r1+.004,r0+.004-q)*c,np.maximum(-t,t-w)*np.where(t>np.pi+w/2,0,1)*q*c+5);d=np.where(t>w,20,d)
            f=.82+.3*((i*7+int(r0*50))%5)/4;K.dap(d,7,mau(['#40594b','#4b5a4c','#54503f','#3b5650'][(i*3+m)%4])*f*(.8+n*.4),vat=7,nen=10,bong=.35)
    for r,m in ((.52,30),(.76,44),(.965,66)):
        for i in range(m):g=2*np.pi*i/m;K.dinh(c+np.cos(g)*r*c,c+np.sin(g)*r*c,7,'#7f9c86')
    K.ri(.68,'#7d3d22',21);v=nhieu(N,N,120,1,55);K.a=np.where(((v>.8)&(q<.8))[...,None],K.a*.5+mau('#5a120e')*.5,K.a)
    mang(K,[tia(c,g,.34,.9,.35,16) for g in (np.pi*.1,np.pi*.5,np.pi*.9,np.pi*1.1,np.pi*1.5,np.pi*1.9)])
    vanh(K,.255,.315,22,'#8a5230',12,14,.85)
    for i in range(18):g=2*np.pi*i/18;K.dinh(c+np.cos(g)*.285*c,c+np.sin(g)*.285*c,10,'#e0ac6a')
    K.dap((q-.255)*c,-4,'#161a14',vat=12,nen=10)                                                           # nắp cống giữa sân
    for i in range(12):
        d,u=K.duong(tia(c,2*np.pi*i/12,.07,.25,.5,8),9,14);K.dap(d,15,'#9a6a3c',vat=9,nen=8,tron=True,bong=.8)
    K.dap((q-.075)*c,20,'#c08a4e',vat=12,nen=12,tron=True,bong=1);return K.roi(venm=.35)
def gach(N):
    K=Khac(N,N,121,2.6);q,a,c=goc(K);K.dap((q-1)*c,4,'#2c211c',vat=6);n=nhieu(N,N,50,1,4)[...,None]
    r=.12;j=0
    while r<.98:                                                                                            # gạch hẻm lát xoáy
        m=max(8,int(2*np.pi*r/.105));w=2*np.pi/m;t=((a+j*.5*w+r*.8)%w);d=np.maximum(np.maximum(q-(r+.066),r-q)*c,np.maximum(.012/r-t,t-w+.0)*q*c);k=np.floor((a+j*.5*w+r*.8)/w);f=np.sin(k*12.98+j*7.3)*.5+.5
        K.dap(d+3,12,(mau('#6b4a3a')*(1-f[...,None])+mau('#7d5a3e')*f[...,None])*(.72+n*.5),vat=9,nen=4,bong=.25);r+=.072;j+=1
    v=nhieu(N,N,110,1,55);K.a=np.where((v>.76)[...,None],K.a*.55+mau('#3f5a34')*.45,K.a);mang(K,[tia(c,g,.12,.95,.2,12) for g in (.35,2.8,3.5,5.9)],14,'#4fb0a8',.6);vanh(K,.0,.12,18,'#4b4a4d',10,10,.8);vanh(K,.03,.08,-8,'#141113',6,26);return K.roi(ven='#ffb14a',venm=.3)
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
    vanh(K,0,.05,26,'#d9b070',10,18,1);mang(K,[tia(c,g,.36,.94,.5,14) for g in (.2,2.94,3.4,6.1)],11,'#ffb23c',.8);return K.roi(ven='#ffb14a',venm=.4)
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
def gai(H,W):  # chông xương trên miệng tường
    K=Khac(W,H,161,1.6)
    for i in range(26):
        x=(i+.5)*W/26;P=[(x,H+6),(x+(6 if i%2 else -6),H*.5),(x+(16 if i%2 else -14),H*(.12 if i%2 else .3))];d,u=K.duong(P,15 if i%2 else 11,2);K.dap(d,16,mau('#d8c394')*np.where((np.sin(u*.25)>.85)[...,None],.75,1),vat=12,tron=True,bong=.4)
    return K.roi()
def mau_(T,u,v):
    h,w=T.shape[:2];U=np.clip(u,0,1)*(w-1);V=np.clip(v,0,1)*(h-1);return np.stack([nd.map_coordinates(T[...,i].astype(float),[V,U],order=1,mode='nearest') for i in range(T.shape[2])],-1)
def dung(kieu,S,T,G,W,H,ngang,SS=2):
    """camera ở ngoài mép gần, cao, nhìn xuống tâm; đơn vị: bán kính sân = 1"""
    w,h=W*SS,H*SS;y,x=np.mgrid[0:h,0:w].astype(float);px=(x-w/2)/h;py=(y-h/2)/h-(.075 if ngang else .045)
    C,nh,f,lech=((0,1.55,-2.3),(0,0,0),1.36,0) if ngang else ((0,2.35,-1.78),(0,0,.1),1.33,0)
    C=np.array(C,float);A=np.array(nh,float)-C;A/=np.linalg.norm(A);R=np.cross([0,1,0],A);R/=np.linalg.norm(R);U=np.cross(A,R);D=A[None,None]*f+R[None,None]*px[...,None]-U[None,None]*py[...,None]
    sx=1.72 if ngang else .60                                                                                 # máy dọc: sân bầu dục, hẹp ngang cho vừa màn
    Dx,Dy,Dz=D[...,0]/sx,D[...,1],D[...,2];Cx,Cz=C[0]/sx,C[2]
    a=Dx**2+Dz**2;b=2*(Cx*Dx+Cz*Dz);c=Cx*Cx+Cz*Cz-1;dl=b*b-4*a*c;tw=np.where(dl>0,(-b+np.sqrt(np.maximum(dl,0)))/(2*a),-1);yw=C[1]+tw*Dy;gw=np.arctan2(Cx+tw*Dx,Cz+tw*Dz)   # tường phía xa
    ts=np.where(Dy<0,-C[1]/np.minimum(Dy,-1e-6),1e9);X,Z=Cx+ts*Dx,Cz+ts*Dz;q=np.hypot(X,Z)
    HT=.40 if ngang else .46;out=np.zeros((h,w,4));san=q<1
    g=.38;Xr,Zr=X*np.cos(g)-Z*np.sin(g),X*np.sin(g)+Z*np.cos(g);F=mau_(S,Xr/2+.5,-Zr/2+.5);xa=np.clip((Z+1)/2,0,1);bongT=np.clip((q-.86)/.14,0,1)*np.clip(Z+.35,0,1);k=(1.12-.30*xa)*(1-.5*bongT);k*=1+.28*np.exp(-(q/.55)**2)
    out[san,:3]=(F[...,:3]*k[...,None])[san];out[san,3]=255
    tg=(tw>0)&(yw>=0)&(yw<HT)&~san;u=(gw/(2*np.pi)*1.0+.5)*2%1;L=mau_(T,u,1-yw/HT);k=.62+.42*np.clip(yw/HT,0,1)+.25*np.cos(gw);out[tg,:3]=(L[...,:3]*k[...,None])[tg];out[tg,3]=255
    HG=.17;tc=(tw>0)&(yw>=HT)&(yw<HT+HG)&~san&(np.abs(gw)<2.2);L=mau_(G,u,1-(yw-HT)/HG);m=tc&(L[...,3]>128);out[m,:3]=L[m][:,:3]*.85;out[m,3]=255
    tr=(~san)&(out[...,3]==0)&(ts<1e8)&(Z<0)&(q<1.14)                                                         # bờ gần: gờ thép dày + vách tối
    gt=(q-1)/.14;gg=np.arctan2(X,Z);dm=np.where(gt<.62,1,.34)*(.8+.3*(np.sin(gg*60)>.93));out[tr,:3]=(mau('#54382a')*(.8+.35*nhieu(h,w,40,1,3)[...,None])*dm[...,None])[tr];out[tr,3]=255
    ria=(np.abs(q-1)<.006)|((np.abs(gt-.62)<.03)&(Z<0));out[(ria&(out[...,3]>0))&(san|tr)]=[20,14,16,255]
    duoi=(out[...,3]==0)&(Dy<0)&(ts<1e8)&(Z<0)&(q>=1.14);out[duoi]=[13,9,9,235]
    im=Image.fromarray(np.clip(out,0,255).astype(np.uint8),'RGBA').resize((W,H),Image.LANCZOS);im.save(f'{RA}/san-{kieu}-{"ngang" if ngang else "doc"}.webp',quality=84)
if __name__=='__main__':
    ks=sys.argv[2:] or ['thep','gach','da','dia'];G=gai(120,2600)
    for k in ks:
        S={'thep':thep,'gach':gach,'da':da,'dia':dia}[k](1500);T=tuong(2600,520,k)
        np.savez('/tmp/san-'+k,S=S,T=T,G=G)
        for ng,(W,H) in ((0,(900,1733)),(1,(1700,900))):dung(k,S,T,G,W,H,ng)
