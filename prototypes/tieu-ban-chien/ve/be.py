"""Ống Tiêu bản, bể liền, nắp, huy hiệu vai trò. python3 ve/be.py asset/khung"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from khac import *
RA=sys.argv[1]
def luu(a,t,k=.8,q=88):im=Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA');im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS).save(f'{RA}/{t}.webp',quality=q)
def kinh(W,H,x0,x1,y0,y1,truoc,ngan=()):
    """thân kính trong: rìa đậm, vệt sáng dọc khắc tay"""
    Y,X=np.mgrid[0:H,0:W].astype(float);X=X+(nhieu(H,W,40,1,3)-.5)*3;u=(X-x0)/(x1-x0);m=(u>0)&(u<1)&(Y>y0)&(Y<y1);a=np.zeros((H,W,4))
    ria=np.clip(1-np.minimum(u,1-u)*(x1-x0)/26,0,1)
    if truoc:
        al=ria**1.5*.5;c=np.array([190,236,214.])[None,None]*np.ones((H,W,1));n=nhieu(H,W,9,6,5)
        for p,w,k in ((.13,.022,.62),(.2,.009,.45),(.84,.012,.38)):
            v=np.clip(1-np.abs(u-p)/w,0,1)*(np.clip((Y-y0-24)/30,0,1)*np.clip((y1-26-Y)/60,0,1))*(n>.3);al=np.maximum(al,v*k);c=np.where((v>.2)[...,None],[244,255,236],c)
        muc=(np.minimum(X-x0,x1-X)<4)&m
        for g in ngan:
            v=np.abs(X-g)<5;al=np.where(v&m,.5,al);muc|=(np.abs(np.abs(X-g)-6)<1.6)&m
        a[...,:3]=np.where(muc[...,None],MUC,c);a[...,3]=np.where(muc,255,al*255)*m
    else:
        a[...,:3]=np.array([22,34,30.]);a[...,3]=(150-60*np.clip((Y-y0)/(y1-y0),0,1))*m
    return a
def ong_():
    W,H=300,440;S=kinh(W,H,34,266,46,392,False)
    K=Khac(W,H,71,1.4);K.dap(K.bauduc(150,396,142,38),30,'#7c4a2a',vat=18,bong=.8);K.dap(K.bauduc(150,386,118,24),6,'#c08a4e',vat=7,nen=24,bong=1)
    for g in np.linspace(.35,2.8,6):K.dinh(150+np.cos(g)*128,396+np.sin(g)*29,7,'#e0ac6a')
    d=K.roi(venm=.4).astype(float);al=d[...,3:]/255;S=S*(1-al)+d*al;luu(S,'be-day')
    F=kinh(W,H,34,266,46,392,True);K=Khac(W,H,72,1.4);d=np.maximum(np.abs(K.bauduc(150,46,124,24))-9,-1e9);K.dap(d,14,'#a8683a',vat=7,bong=1)
    K.dap(np.maximum(K.bauduc(150,396,142,38),-(K.y-398)),26,'#7c4a2a',vat=12,bong=.8)
    for g in np.linspace(.5,2.64,5):K.dinh(150+np.cos(g)*128,398+np.sin(g)*27,7,'#e0ac6a')
    d=K.roi(venm=.4).astype(float);al=d[...,3:]/255;luu(np.where(al>.02,F*(1-al)+d*al,F),'be-kinh')
    for t,kep in (('be-nap',0),('be-nap-kep',1)):
        K=Khac(W,150,73,1.4);K.dap(K.bauduc(150,104,136,34),18,'#8a5230',vat=14,bong=.85);K.dap(K.bauduc(150,86,100,26),26,'#a8683a',vat=20,nen=12,tron=True,bong=1);K.dap(K.hop(134,34,166,84,8),16,'#7c4a2a',vat=8,nen=30,bong=.8)
        K.rang(150,38,34 if not kep else 40,8,12,'#c0301f' if kep else '#c08a4e',nen=44)
        for g in np.linspace(.3,2.84,6):K.dinh(150+np.cos(g)*122,104+np.sin(g)*27,6,'#e0ac6a')
        if kep:
            for q in (0,1):
                x=26+q*248;K.dap(K.hop(x-14,70,x+14,144,7),22,'#5d5a5c',vat=8,nen=34,bong=.9);K.dinh(x,86,7,'#e0ac6a');K.dinh(x,128,7,'#e0ac6a')
        luu(K.roi(venm=.4).astype(float),t)
def lien():
    W,H=1000,400;S=kinh(W,H,26,974,44,352,False);K=Khac(W,H,74,1.4);K.dap(K.hop(4,322,996,396,16),30,'#7c4a2a',vat=16,bong=.8)
    for x in np.linspace(30,970,14):K.dinh(x,378,7,'#e0ac6a')
    d=K.roi(venm=.4).astype(float);al=d[...,3:]/255;luu(S*(1-al)+d*al,'lien-day')
    F=kinh(W,H,26,974,44,352,True,(342,658));K=Khac(W,H,75,1.4);K.dap(K.hop(8,30,992,58,8),16,'#a8683a',vat=8,bong=1);K.dap(K.hop(4,346,996,396,14),26,'#7c4a2a',vat=12,bong=.8)
    for x in np.linspace(30,970,14):K.dinh(x,376,7,'#e0ac6a')
    for x in (20,980):K.dap(K.hop(x-15,34,x+15,380,8),20,'#8a5230',vat=8,nen=4,bong=.9)
    d=K.roi(venm=.4).astype(float);al=d[...,3:]/255;luu(np.where(al>.02,F*(1-al)+d*al,F),'lien-kinh')
def hieu():
    P=lambda K,L:K.dagiac([(75+(x-12)*4.9,75+(y-12)*4.9) for x,y in L])
    for t,c in (('chan','#7f9aa6'),('vo','#d2452b'),('xa','#d19a3c'),('lu','#9a7bc4'),('do_','#8fbf3c'),('u','#c9a25a')):
        K=Khac(150,150,81,1);K.dap(K.tron(75,75,70),20,'#8a5230',vat=11,bong=.9);K.dap(K.tron(75,75,55),8,mau(c)*.36,vat=6,nen=14)
        if t=='chan':K.dap(P(K,[(12,3),(20,6),(19,14),(12,21),(5,14),(4,6)]),14,c,vat=9,nen=16,bong=1);K.dap(K.hop(71,44,79,104,2),3,mau(c)*.5,vat=2,nen=30)
        if t=='vo':
            for i in range(3):d,u=K.duong([(44+i*24,36),(40+i*24,70),(50+i*24,112)],10,2);K.dap(d,12,c,vat=7,nen=16,tron=True,bong=1)
        if t=='xa':
            for r in (40,20):K.dap(np.abs(K.tron(75,75,r))-4.5,8,c,vat=4,nen=16,bong=1)
            for q in (K.hop(70,22,80,56,2),K.hop(70,94,80,128,2),K.hop(22,70,56,80,2),K.hop(94,70,128,80,2)):K.dap(q,9,c,vat=3,nen=18,bong=1)
        if t=='lu':
            for x,y,r in ((54,56,17),(97,60,15),(75,96,19)):K.dap(K.tron(x,y,r),14,c,vat=11,nen=16,tron=True,bong=1);K.dap(K.bauduc(x,y,3.5,r*.6),3,'#140b09',vat=2,nen=30)
        if t=='do_':K.dap(np.minimum(K.hop(62,34,88,116,5),K.hop(34,62,116,88,5)),13,c,vat=7,nen=16,bong=1)
        if t=='u':
            K.dap(P(K,[(6,3.5),(18,3.5),(13,12),(18,20.5),(6,20.5),(11,12)]),12,'#d8f0a0',vat=6,nen=16,bong=1)
            for y in (30,120):K.dap(K.hop(38,y-6,112,y+6,4),10,c,vat=4,nen=18,bong=1)
        luu(K.roi().astype(float),'vai-'+t if t!='u' else 'u',.72)
ong_();lien();hieu()
