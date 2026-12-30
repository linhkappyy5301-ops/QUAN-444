import sys,os;sys.path.insert(0,os.path.dirname(__file__))
from khac import *
RA=sys.argv[1];os.makedirs(RA,exist_ok=True)
def ra(K,ten,k=1,**q):anh(K.roi(**q)).resize((int(K.W*k),int(K.H*k)),Image.LANCZOS).save(f'{RA}/{ten}.webp',quality=90)
def cong(K,x,y,g,L,r,nen,c='#e3cf9f',be=.8):
    P=[(x,y)];a=g
    for i in range(8):P.append((P[-1][0]+np.cos(a)*L/8,P[-1][1]+np.sin(a)*L/8));a+=be/8
    d,u=K.duong(P,r,r*.08);K.dap(d,r*1.1,mau(c)*np.where((np.sin(u*.3)>.88)[...,None],.72,1),vat=r,nen=nen,tron=True,bong=.4)
def tinhthe(K,cx,cy,g,L,r,nen,c='#8fd0ee'):
    dx,dy=np.cos(g),np.sin(g);X=(K.x-cx)*dx+(K.y-cy)*dy;Y=-(K.x-cx)*dy+(K.y-cy)*dx
    d=np.maximum(np.abs(Y)/r+np.maximum(X-L*.62,0)/(L*.38),0);m=np.where((X>0)&(d<1),-(1-d)*r,9.)
    K.dap(m,r*.9,mau(c)*np.where((Y>r*.12)[...,None],.62,np.where((Y<-r*.35)[...,None],1.25,1)),vat=r,nen=nen,bong=1)
def khung(he,ma=None):
    W,H=480,672;K=Khac(W,H,{'mau':3,'sat':5,'tinh':7,'anh':9}[he],1.4);w=lambda g=0:K.hop(46-g,50-g,434+g,506+g,14)
    C={'mau':'#8e241c','sat':'#a5673a','tinh':'#4c6f8c','anh':'#33422c'}[he]
    C={'bac':'#8d979c','than':'#26201f'}.get(ma,C)
    K.dap(K.hop(10,14,470,660,34),30,C,vat=16,bong=.7);n=nhieu(H,W,46,1,2);K.a*=(.84+n*.32)[...,None]
    if he=='sat' and not ma:K.ri(.6,'#4f7d68',4)
    if he=='mau':
        for i in range(7):                                                                    # thớ thịt
            d,u=K.duong([(16+i*9+np.sin(t*9+i)*6,20+t*640) if i<3 else (464-(i-3)*9+np.sin(t*8+i)*6,20+t*640) for t in np.linspace(0,1,24)],4);K.dap(d,8,'#c2412f',vat=4,nen=24,tron=True,gop=i>0)
    K.dap(np.maximum(w(15),-w(0)),12,{'mau':'#e0c890','sat':'#d49a58','tinh':'#b9d6e6','anh':'#7da046'}[he],vat=6,nen=28,bong=.9)
    if he=='mau':
        for x in np.linspace(86,394,8):cong(K,x,54,np.pi/2+(x-240)/900,46 if 150<x<330 else 58,15,34,be=0)
        for q in (0,1):cong(K,30+q*420,40,(-2.2 if q==0 else -.95),66,18,34,be=(1.1 if q==0 else -1.1))
    if he=='sat':
        for q in (0,1):K.rang(18+q*444,560,58,10,12,'#7c4a2a',nen=26,xoay=q)
        for x in (28,452):
            for y in (60,170,280,390,500):K.dinh(x,y,8,'#e0ac6a')
        for q in (0,1):K.dap(K.hop(150+q*150,16,180+q*150,54,8),14,'#7c4a2a',vat=7,nen=30,bong=.8)
    if he=='tinh':
        for (x,y,g,L,r) in ((30,64,-2.2,74,18),(58,34,-1.75,62,15),(22,110,-2.8,46,13),(450,64,-.95,74,18),(422,34,-1.4,62,15),(458,110,-.3,46,13),(26,600,2.6,58,16),(454,600,.55,58,16)):tinhthe(K,x,y,g,L,r,30)
    if he=='anh':
        for y in range(48,640,38):
            for x in (17,451):K.ho(K.hop(x,y,x+13,y+20,4),20,'#0d100c',vat=3)
        for q in (0,1):
            d,u=K.duong([(38+q*404,120),(38+q*404,440)],8);K.dap(d,10,'#a6ee3c',vat=8,nen=34,tron=True,em=.95)
            for y in (116,280,444):K.dap(K.hop(26+q*404,y-9,50+q*404,y+9,5),14,'#c08a4e',vat=6,nen=36,bong=.9)
    p=nhieu(H,W,20,1,14);K.dap(K.hop(24,500,456,588,8),8,mau('#ffe9b4')*(.86+p[...,None]*.24),vat=5,nen=38,bong=.05)      # nhãn giấy
    for x in (36,444):K.dinh(x,512,6,'#6f6a64')
    K.dap(K.hop(118,590,362,642,14),6,mau(C)*.6,vat=6,nen=30)
    lo=w(0)<0
    K.al=np.where(lo&(K.a.sum(2)>=0)&(K.id==1),0,K.al)
    if he=='mau':K.al=np.where(lo&(K.h<34.5),0,K.al)
    if ma=='than':v=nhieu(H,W,44,1,12);m=(np.abs(v-.5)<.022)&(K.id==1);K.a=np.where(m[...,None],mau('#ff6a2c'),K.a);K.em=np.where(m,.95,K.em)
    ra(K,'khung-'+(ma+'-' if ma else '')+he,.8,**({'venm':.75} if ma=='bac' else {}))
def nen_so():
    K=Khac(150,150,5,1);K.dap(K.dagiac([(75,8),(138,46),(120,138),(75,122),(30,138),(12,46)]),22,'#c08a4e',vat=12,bong=.9);K.dap(K.dagiac([(75,24),(123,53),(109,121),(75,107),(41,121),(27,53)]),10,'#b52a1c',vat=8,nen=18,bong=.9);ra(K,'suc')
    K=Khac(150,150,6,1);d=np.minimum(K.tron(75,88,54),K.dagiac([(75,4),(118,56),(32,56)]));K.dap(d,22,'#6c7a70',vat=12,bong=.9);d=np.minimum(K.tron(75,88,41),K.dagiac([(75,26),(106,62),(44,62)]));K.dap(d,12,'#2e6b3c',vat=12,nen=16,bong=1);ra(K,'ben')
    for t,c,e in (('phi','#8bd62c',.0),('phi-tat','#4b5147',0)):
        K=Khac(150,150,7,1);K.rang(75,75,72,10,14,'#a8683a');K.al=np.where(K.tron(75,75,75)<0,K.al,0);K.dap(K.tron(75,75,50),16,'#5b3420',vat=8,nen=16,bong=.8);K.dap(K.tron(75,75,42),18,c,vat=34,nen=14,tron=True,bong=1,em=e);ra(K,t)
    for t,c in (('dien','#a9f03a'),('dien-tat','#2b332c')):
        K=Khac(60,120,8,.8);K.dap(K.hop(8,12,52,108,20),22,c,vat=20,tron=True,bong=1,em=.9 if t=='dien' else 0)
        for y in (13,107):K.dap(K.hop(4,y-11,56,y+11,6),24,'#c08a4e',vat=8,nen=6,bong=.9)
        ra(K,t)
    for t,v,c in (('hiem-0','#6f6a64','#a7a298'),('hiem-1','#c08a4e','#8bd62c'),('hiem-2','#f0b93e','#d1301f')):
        K=Khac(170,120,9,1)
        if t=='hiem-2':
            for g in (-2.7,-2.2,-1.57,-.94,-.44):cong(K,85+np.cos(g)*28,70+np.sin(g)*24,g,40,11,10,'#ffd980',0)
        K.dap(K.bauduc(85,72,46 if t!='hiem-0' else 26,30 if t!='hiem-0' else 22),20,v,vat=11,nen=8,bong=1);K.dap(K.bauduc(85,72,32 if t!='hiem-0' else 13,18 if t!='hiem-0' else 10),14,c,vat=16,nen=18,tron=True,bong=1,em=.75 if t!='hiem-0' else 0)
        if t=='hiem-1':K.dap(K.bauduc(85,72,5,16),2,'#101408',vat=2,nen=30)
        ra(K,t)
def oA():
    for t,c,e in (('a-o','#2d4a37',0),('a-o-sang','#7fb52f',.5),('a-o-dich','#c23c24',.55)):
        K=Khac(520,240,12,1.4);K.dap(K.bauduc(260,122,250,108),26,'#7c4a2a',vat=18,bong=.8)
        for g in np.linspace(0,2*np.pi,15)[:-1]:K.dinh(260+np.cos(g)*229,122+np.sin(g)*93,8,'#d9a05e')
        K.dap(K.bauduc(260,122,208,78),6,'#c08a4e',vat=8,nen=18,bong=1);K.ho(K.bauduc(260,122,196,70),22,c,vat=14,em=e)
        for q in (150,96):K.dap(np.abs(K.bauduc(260,122,q,q*.355))-2.2,2,mau(c)*1.35,vat=2,nen=4,em=e)
        ra(K,t)
def nut():
    for t,c,e in (('a-het','#8f2a1d',0),('a-het-sang','#8fdc2e',.0),('a-het-cho','#454b44',0)):
        K=Khac(420,210,15,1.4);K.dap(K.hop(6,8,414,202,56),24,'#8a5230',vat=18,bong=.85)
        for x in (34,386):
            for y in (105,):K.dinh(x,y,13,'#e0ac6a')
        K.dap(K.hop(56,30,364,180,42),8,'#2b1a14',vat=6,nen=14);K.dap(K.hop(66,34,354,168,38),30,c,vat=26,nen=20,tron=True,bong=1,em=e)
        for x in (100,320):cong(K,x-(30 if x<200 else -30),20,(.9 if x<200 else np.pi-.9),44,12,34,be=(.3 if x<200 else -.3))
        ra(K,t)
def cua():
    K=Khac(360,360,18,1.4);K.dap(K.tron(180,180,174),28,'#8a5230',vat=20,bong=.85)
    for g in np.linspace(0,2*np.pi,13)[:-1]:K.dinh(180+np.cos(g)*150,180+np.sin(g)*150,11,'#e0ac6a')
    K.dap(K.tron(180,180,131),10,'#d39a58',vat=9,nen=20,bong=1)
    for g in (2.2,2.7,.95,.44):cong(K,180+np.cos(g)*150,180+np.sin(g)*150,g+1.57*(1 if g<1.5 else -1),0.1,1,30)
    K.al=np.where(K.tron(180,180,118)<0,0,K.al);ra(K,'a-cua')
    for t,c in (('a-phim','#8a5230'),):
        K=Khac(620,210,20,1.4);K.dap(K.hop(6,10,614,200,26),24,c,vat=14,bong=.85);K.ho(K.hop(40,34,580,176,10),20,'#0e0b0b',vat=8)
        for x in range(56,570,34):
            for y in (44,156):K.dap(K.hop(x,y-5,x+17,y+6,3),2,'#d9c79b',vat=2,nen=6)
        for x in (22,598):
            for y in (30,180):K.dinh(x,y,8,'#e0ac6a')
        ra(K,t)
def them():
    K=Khac(300,300,22,1.4);K.dap(K.hop(4,4,296,296,26),22,'#7c4a2a',vat=16,bong=.7);K.dap(K.hop(30,30,270,270,12),0,mau('#241a17')*(.9+nhieu(300,300,30,1,3)[...,None]*.25),vat=4,nen=8)
    for x in (22,278):
        for y in (22,278):K.dinh(x,y,8,'#e0ac6a')
    ra(K,'tam')
    for t,c in (('nut','#3a2a22'),('nut-do','#96301f'),('nut-xanh','#6f9c27')):
        K=Khac(300,160,23,1.2);K.dap(K.hop(4,4,296,156,20),18,'#7c4a2a',vat=11,bong=.8);K.dap(K.hop(20,20,280,140,12),12,c,vat=9,nen=10,bong=.6);ra(K,t)
    K=Khac(300,420,24,1.4);K.dap(K.hop(4,4,296,416,24),18,'#6c1f16',vat=12,bong=.6);K.dap(np.maximum(-K.hop(34,34,266,386,12),K.hop(24,24,276,396,16)),5,'#d39a58',vat=4,nen=16,bong=1)      # lưng bài: một con mắt khép
    K.dap(K.bauduc(150,210,92,62),14,'#c08a4e',vat=12,nen=16,bong=.9);K.dap(K.bauduc(150,210,72,44),10,'#1d1411',vat=8,nen=18)
    for g in np.linspace(.35,2.8,7):cong(K,150+np.cos(g)*88,206+np.sin(g)*56,g,40,9,26,be=0)
    d,u=K.duong([(82,206),(115,222),(150,228),(185,222),(218,206)],5);K.dap(d,8,'#8bd62c',vat=5,nen=26,tron=True,em=.8);ra(K,'lung-mat')
    def lung(c,v):
        K=Khac(300,420,24,1.4);K.dap(K.hop(4,4,296,416,24),18,c,vat=12,bong=.6);K.dap(np.maximum(-K.hop(34,34,266,386,12),K.hop(24,24,276,396,16)),5,v,vat=4,nen=16,bong=1);return K
    K=lung('#231f24','#c08a4e');q=np.hypot(K.x-150,K.y-210);a=np.arctan2(K.y-210,K.x-150);K.dap(q-104,12,mau('#17151a')+(np.clip(np.cos(a*2+.9),0,1)**6*60)[...,None],vat=6,nen=16,them=np.sin(q*.9)*1.6,bong=1)      # đĩa than
    K.dap(q-40,5,'#b5301f',vat=5,nen=28);K.dap(np.abs(q-30)-2,2,'#ecd9a6',vat=2,nen=33);K.dinh(150,210,7,'#d9b070');ra(K,'lung-dia')
    K=lung('#3b2a1c','#8a5230')                                                                          # hàm răng khép
    for q in (0,1):K.dap(K.hop(44,70 if q==0 else 270,256,150 if q==0 else 350,22),14,'#8e241c',vat=14,nen=16,tron=True)
    for i in range(6):
        x=62+i*35;cong(K,x,140,np.pi/2,96,17,24,be=0)
        if i<5:cong(K,x+18,282,-np.pi/2,96,17,24,be=0)
    ra(K,'lung-rang')
    K=lung('#20342a','#c9a25a')                                                                          # ba số bốn đục trên thép
    for j in range(3):
        y=62+j*102;P=[(172,y),(204,y),(204,y+52),(226,y+52),(226,y+72),(204,y+72),(204,y+92),(172,y+92),(172,y+72),(84,y+72),(84,y+52)];d=K.dagiac(P);l=K.dagiac([(172,y+26),(172,y+52),(130,y+52)]);K.dap(np.maximum(d,-l),14,['#c08a4e','#a8e23a','#c08a4e'][j],vat=7,nen=16,bong=1)
    ra(K,'lung-444')
    K=Khac(420,460,25,1.4)                                                                             # tảng băng
    for x,y,g,L,r in ((70,440,-1.9,200,44),(150,450,-1.72,270,54),(350,440,-1.2,210,46),(270,452,-1.42,280,56),(210,456,-1.57,180,60),(40,446,-2.35,110,30),(384,446,-.8,110,30)):tinhthe(K,x,y,g,L,r,6)
    a=np.asarray(anh(K.roi(venm=.1))).copy();a[...,3]=(a[...,3]*.86).astype(np.uint8);Image.fromarray(a,'RGBA').resize((336,368),Image.LANCZOS).save(f'{RA}/bang.webp',quality=88)
    f=lambda K,P:K.dagiac([(75+(x-12)*5.0,75+(y-12)*5.0) for x,y in P])
    for t,c in (('ky','#d19a3c'),('hien','#8a6fc0'),('bay','#b52a1c')):
        K=Khac(150,150,26,1);K.dap(K.tron(75,75,70),20,'#8a5230',vat=11,bong=.9);K.dap(K.tron(75,75,54),8,mau(c)*.42,vat=6,nen=14)
        if t=='ky':K.dap(f(K,[(13,3),(5,13),(11,13),(9,21),(19,10),(13,10)]),12,c,vat=6,nen=16,bong=1)
        if t=='hien':K.dap(np.maximum(K.tron(75,75,40),-K.tron(92,62,33)),12,c,vat=8,nen=16,bong=1)
        if t=='bay':
            for q in (0,1):
                for x in (42,64,86,108):K.dap(K.dagiac([(x-11,40 if q==0 else 110),(x+11,40 if q==0 else 110),(x,74 if q==0 else 78)]),10,'#ead9ae',vat=5,nen=16,bong=.5)
        ra(K,'loai-'+t)
for h in ('mau','sat','tinh','anh'):
    for ma in (None,'bac','than'):khung(h,ma)
nen_so();oA();nut();cua()
them()
