import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from khac import *
GOC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../11/choi/net40/');RA=sys.argv[1];os.makedirs(RA,exist_ok=True)
def xuong(K,x,y,g,L,r,nen):
    # một chiếc răng/xương cong
    P=[(x+np.cos(g+.9*t)*L*t,y+np.sin(g+.9*t)*L*t) for t in np.linspace(0,1,9)];d,u=K.duong(P,r,r*.12);return K.dap(d,r*1.1,mau('#e0cda0')*np.where((np.sin(u*.22)>.86)[...,None],.7,1),vat=r,nen=nen,tron=True,bong=.35)
def ong(K,P,r,m,nen,bong=.7,em=0,gan=0):
    d,u=K.duong(P,r);t=(np.sin(u*2*np.pi/gan)*r*.12) if gan else None;return K.dap(d,r*1.15,m,vat=r,nen=nen,tron=True,bong=bong,em=em,them=t)
def thep(W,H):
    K=Khac(W,H,11);T=int(W*.055)+18
    K.dap(K.hop(0,0,W,H,46),44,'#8a5230',vat=26,bong=.75)                                             # vành đồng
    n=nhieu(H,W,40,1,4);c=mau('#40594b')*(.78+n[...,None]*.42)
    K.dap(K.hop(T,T,W-T,H-T,30),0,c,vat=5,nen=16,bong=.3)
    nx,ny=(3,4) if H>W*.9 else (5,3)
    for i in range(nx):
        for j in range(ny):
            x0,y0=T+16+(W-2*T-32)*i/nx,T+16+(H-2*T-32)*j/ny;x1,y1=T+16+(W-2*T-32)*(i+1)/nx,T+16+(H-2*T-32)*(j+1)/ny
            f=.9+.2*((i*7+j*3)%4)/3;K.dap(K.hop(x0+5,y0+5,x1-5,y1-5,12),6,c*f,vat=6,nen=16,bong=.35)
            for px in (x0+24,x1-24):
                for py in (y0+24,y1-24):K.dinh(px,py,7,'#7f9c86')
    K.ri(.62,'#7d3d22',21)
    cy=H/2;hm=max(46,H*.052)                                                                          # rãnh xương sống giữa bàn
    K.dap(K.hop(T*.5,cy-hm,W-T*.5,cy+hm,22),20,'#5b3420',vat=12,nen=16,bong=.6);K.ho(K.hop(T*.5+14,cy-hm+14,W-T*.5-14,cy+hm-14,14),24,'#1c1414')
    for k,m in ((-.42,'#b2281d'),(.0,'#8e1b17'),(.42,'#c2392a')):ong(K,[(T*.6+(W-T*1.2)*t,cy+hm*k+np.sin(t*19+k*4)*hm*.13) for t in np.linspace(0,1,40)],hm*.2,m,6,gan=14)
    for t in np.linspace(.05,.95,13 if W>H else 9):
        if abs(t-.5)<.2:continue
        x=T*.6+(W-T*1.2)*t;K.dap(K.hop(x-13,cy-hm*.86,x+13,cy+hm*.86,12),15,'#dcc695',vat=13,nen=14,tron=True)
    for sx in (0,1):                                                                                  # bánh răng, ống dịch xanh hai bên
        x=W*sx;K.rang(x,cy-hm*2.5,hm*1.5,12,12,'#a8683a',nen=44,xoay=sx);K.rang(x,cy+hm*2.3,hm*1.15,10,12,'#c08a4e',nen=44,xoay=.3)
        x=T*.52 if sx==0 else W-T*.52
        for (a,b) in ((T*2.4,cy-hm*4.6),(cy+hm*4,H-T*2.4)):
            ong(K,[(x,a),(x,b)],T*.27,'#9be23a',40,em=.95);
            for q in np.linspace(a,b,4):K.dap(K.hop(x-T*.42,q-13,x+T*.42,q+13,7),16,'#c08a4e',vat=8,nen=46,bong=.9)
    for sx in (0,1):
        for sy in (0,1):
            for g,L in ((.15,2.7),(.62,3.3),(1.1,2.5)):
                X,Y=W*sx,H*sy;a=[g,np.pi/2-g][0];vx,vy=np.cos(a),np.sin(a);P=[(X+(1-2*sx)*(vx*T*L*t),Y+(1-2*sy)*(vy*T*L*t+np.sin(t*3)*T*.18)) for t in np.linspace(0,1,9)]
                d,u=K.duong(P,T*.36,T*.03);K.dap(d,24,mau('#e3cf9f')*np.where((np.sin(u*.2)>.88)[...,None],.72,1),vat=T*.3,nen=40,tron=True)
            K.dap(K.tron(W*sx,H*sy,T*1.35),16,'#7a4628',vat=10,nen=56,bong=.8);K.dinh(W*sx+(1-2*sx)*T*.6,H*sy+(1-2*sy)*T*.6,T*.2,'#d39a58')
    for t in np.linspace(.16,.84,7):
        K.dinh(W*t,T*.5,9);K.dinh(W*t,H-T*.5,9)
    return anh(K.roi(venm=.4))
def go_(W,H):
    K=Khac(W,H,31);T=int(W*.05)+16;c,h=go(K,'#6f4229',True,5);K.dap(K.hop(0,0,W,H,20),36,c*.8,vat=20,bong=.35,them=h);n=9 if H>W*.9 else 7
    for j in range(n):
        y0,y1=T+(H-2*T)*j/n,T+(H-2*T)*(j+1)/n;c,h=go(K,['#70432b','#5f3724','#784a2f','#663c27'][j*7%4],True,40+j);K.dap(K.hop(T,y0+2,W-T,y1-2,5),10,c,vat=7,nen=14,them=h,bong=.22)
        for x in (T+26,W-T-26):K.dinh(x,(y0+y1)/2-12,7,'#5d5a55');K.dinh(x,(y0+y1)/2+14,7,'#5d5a55')
    cy=H/2;hm=max(50,H*.058);w=np.sin(K.x*2*np.pi/34);K.dap(K.hop(T*.4,cy-hm,W-T*.4,cy+hm,6),12,mau('#a83a26')*(.88+.2*nhieu(H,W,50,1,8)[...,None]),vat=5,nen=22,them=w*7,bong=.55);K.ri(.5,'#5b2a1a',12,np.abs(K.y-cy)<hm)
    for x in np.linspace(T,W-T,8):K.dinh(x,cy-hm+14,7,'#d0a060');K.dinh(x,cy+hm-14,7,'#d0a060')
    v=nhieu(H,W,90,1,55);K.a=np.where((v>.83)[...,None],K.a*.6+mau('#5a120e')*.4,K.a)
    for sx in (0,1):
        for sy in (0,1):
            X,Y=W*sx,H*sy;qx,qy=1-2*sx,1-2*sy;f=lambda a,b:K.hop(min(X,X+qx*T*a),min(Y,Y+qy*T*b),max(X,X+qx*T*a),max(Y,Y+qy*T*b),10);K.dap(np.minimum(f(4.2,1.25),f(1.25,4.2)),13,'#4b4a4d',vat=8,nen=44,bong=.7)
            for q in (.62,2.1,3.5):K.dinh(X+qx*T*q,Y+qy*T*.62,9,'#c08a4e');K.dinh(X+qx*T*.62,Y+qy*T*q,9,'#c08a4e')
    for sx in (0,1):K.rang(W*sx,cy,hm*1.6,12,14,'#4f4d50',nen=40,xoay=sx*.3)
    return anh(K.roi(den=(-.35,-.8,.62),ven='#ffb14a',venm=.3))
def da(W,H):
    """da thuộc khâu chỉ, viền sườn xương"""
    K=Khac(W,H,51);T=int(W*.055)+18;K.dap(K.hop(0,0,W,H,60),30,'#3a1a18',vat=24,bong=.5);cy=H/2;hm=max(46,H*.052);nx=2 if H>W*.9 else 3
    for j,(a,b) in enumerate(((T,cy-hm),(cy+hm,H-T))):
        for i in range(nx):
            x0,x1=T+(W-2*T)*i/nx,T+(W-2*T)*(i+1)/nx;n=nhieu(H,W,70,1,6+i+j*3);g=nhieu(H,W,7,1,3);K.dap(K.hop(x0+3,a+3,x1-3,b-3,34),16,mau(['#6e2822','#5e2420','#7a3026'][(i+j)%3])*(.8+n*.4)[...,None],vat=18,nen=12,bong=.4,them=n*7+g*1.6)
            if i:
                for y in np.arange(a+28,b-20,34):
                    for q in (-1,1):d,u=K.duong([(x0-17,y-9*q),(x0+17,y+9*q)],4);K.dap(d,7,'#d8c08a',vat=4,nen=28,tron=True)
    K.dap(K.hop(T*.4,cy-hm,W-T*.4,cy+hm,30),10,'#241011',vat=10,nen=14)
    for t in np.linspace(.03,.97,19 if W>H else 13):                                                    # đốt sống
        x=T*.4+(W-T*.8)*t;K.dap(K.bauduc(x,cy,W*.028,hm*.52),20,'#ddc797',vat=16,nen=20,tron=True,bong=.4)
        if abs(t-.5)>.2:
            for q in (-1,1):d,u=K.duong([(x,cy+q*hm*.4),(x+8,cy+q*hm*.75),(x+22,cy+q*hm*1.15)],10,3);K.dap(d,12,'#cdb585',vat=8,nen=18,tron=True)
    for sx in (0,1):                                                                                      # sườn ôm hai bên
        for y in np.linspace(T*1.2,H-T*1.2,15 if H>W*.9 else 9):
            if abs(y-cy)<hm*1.5:continue
            q=1-2*sx;P=[(W*sx+q*T*(-.2+1.5*np.sin(t*2.2)),y+(t-.5)*T*1.0) for t in np.linspace(0,1.1,8)];d,u=K.duong(P,T*.26,T*.09);K.dap(d,20,'#e0cb9b',vat=T*.2,nen=36,tron=True,bong=.4)
        for sy in (0,1):
            X,Y=W*sx,H*sy;K.dap(K.tron(X,Y,T*1.7),22,'#8a5230',vat=14,nen=50,bong=.9)
            for g in (.3,.78,1.27):K.dinh(X+(1-2*sx)*np.cos(g)*T*1.25,Y+(1-2*sy)*np.sin(g)*T*1.25,9,'#e0ac6a')
    return anh(K.roi(ven='#ff5a3c',venm=.4))
def dia(W,H):
    """bàn máy hát: hai đĩa than, băng từ, màng loa"""
    K=Khac(W,H,61);T=int(W*.055)+18;K.dap(K.hop(0,0,W,H,40),40,'#5b2f1f',vat=24,bong=.8);n=nhieu(H,W,60,1,3);K.dap(K.hop(T,T,W-T,H-T,18),0,mau('#2b2a2e')*(.8+n*.4)[...,None],vat=5,nen=16,bong=.5);cy=H/2;hm=max(46,H*.052)
    for y in ((T+cy-hm)/2,(H-T+cy+hm)/2):
        R=min((W-2*T)*.49,(cy-hm-T)*.9 if W>H else (W-2*T)*.485);cl=K.hop(T+6,(T if y<cy else cy+hm)+4,W-T-6,(cy-hm if y<cy else H-T)-4,16)
        for cx in ([W/2] if H>W*.9 else [W*.27,W*.73]):
            q=np.hypot(K.x-cx,K.y-y);R2=R if H>W*.9 else R*1.0;a=np.arctan2(K.y-y,K.x-cx);an=np.clip(np.cos(a*2+.9),0,1)**6
            K.dap(np.maximum(q-R2,cl),14,mau('#1b1a1f')+(an*46)[...,None]*np.array([1,.86,.7]),vat=8,nen=16,them=np.sin(q*.62)*1.7,bong=.9)
            for r in (.9,.72,.55):K.dap(np.maximum(np.abs(q-R2*r)-2.5,cl),-2,'#0f0e11',vat=2,nen=28)
            K.dap(np.maximum(q-R2*.34,cl),6,'#a8301f' if y>cy else '#b8782f',vat=5,nen=28,bong=.6);K.dap(np.maximum(np.abs(q-R2*.27)-3,cl),2,'#ecd9a6',vat=2,nen=34);K.dinh(cx,y,R2*.05,'#d9b070')
    K.dap(K.hop(T*.5,cy-hm,W-T*.5,cy+hm,20),18,'#7a4628',vat=11,nen=18,bong=.8);K.ho(K.hop(T*.5+14,cy-hm+13,W-T*.5-14,cy+hm-13,12),20,'#141113')
    for k in (-.38,.02,.4):
        P=[(T*.6+(W-T*1.2)*t,cy+hm*k+np.sin(t*15+k*5)*hm*.17) for t in np.linspace(0,1,40)];d,u=K.duong(P,hm*.13);K.dap(d,7,mau('#6b3a26')*np.where((np.sin(u*.05)>.9)[...,None],1.7,1),vat=4,nen=8,bong=1)
    for sx in (0,1):
        for y in (cy-hm*3.2,cy+hm*3.2):
            x=W*sx+(1-2*sx)*T*.45;K.dap(K.tron(x,y,T*1.0),20,'#c08a4e',vat=12,nen=38,bong=1);K.dap(K.tron(x,y,T*.78),-12,'#26211f',vat=T*.5,nen=54,them=np.sin(np.hypot(K.x-x,K.y-y)*.5)*2);K.dap(K.tron(x,y,T*.26),12,'#8f8678',vat=T*.2,nen=44,tron=True,bong=1)
        for sy in (0,1):K.dap(K.tron(W*sx,H*sy,T*1.5),14,'#c08a4e',vat=10,nen=50,bong=1);K.dinh(W*sx+(1-2*sx)*T*.62,H*sy+(1-2*sy)*T*.62,T*.24,'#ecd08c')
    return anh(K.roi(ven='#ffb14a',venm=.45))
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
def ban(khoa,im,ngang,canh_='#5c3320'):
    W,H=SW[ngang];y0=int(H*(.15 if ngang else .155));t,d=(.80,.965) if ngang else (.86,1.035);y1=int(H*(.80 if ngang else .775));m=np.asarray(nghieng(im,W,H,t,d,y0,y1),float);al=m[...,3]/255
    day=int(H*(.030 if ngang else .017));sau=np.zeros((H,W))
    for q in range(day):sau=np.maximum(sau,np.roll(al,q,0))
    vien=(sau>.5)&(al<.5);Y,X=np.mgrid[0:H,0:W];x,y=X/W,Y/H;c=m[...,:3].copy();c[vien]=(mau(canh_)*(.55+.35*(np.sin(X*.1)>.9))[...,None])[vien]
    ed=nd.binary_dilation(vien,iterations=2)&~vien;c[ed]=MUC;c*=vung(x,y,.5,.29,.5,.16,'#e07a52',.6);c*=vung(x,y,.5,.62,.55,.17,'#d8d28a',.42);c*=np.clip(1.2-((x-.5)**2*1.1+(y-.47)**2*1.5),.35,1.05)[...,None]
    bong=nd.gaussian_filter(np.roll(sau,int(H*.03),0),H*.016)*.72;a=np.maximum(np.maximum(al,vien),ed);A=a+bong*(1-a);C=c*(a/np.maximum(A,1e-6))[...,None]
    Image.fromarray(np.dstack([np.clip(C,0,255),A*255]).astype(np.uint8),'RGBA').save(f'{RA}/ban-{khoa}-{"ngang" if ngang else "doc"}.webp',quality=84)
if __name__=='__main__':
    for n in (0,1):
        for k,p in (('dao',None),('lo','forge.webp'),('cho','market.webp'),('cong','drain.webp'),('pho','pho.webp')):nen(k,p,n)
        for k,f,c in (('thep',thep,'#5c3320'),('go',go_,'#4a2716'),('da',da,'#3a1a18'),('dia',dia,'#47261a')):ban(k,f(*((1720,980) if n else (1080,1330))),n,c)
