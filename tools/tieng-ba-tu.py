#!/usr/bin/env python3
"""Dựng âm thanh gốc cho cảnh Bà Tư chống cổng vào 11/choi/nhac/ba-tu/. Không dùng mẫu thu của ai.
Chủ đề Bà Tư: ba nốt La, Đô, Mi (một, hai, ba) trên đàn gảy. Cần numpy, scipy, ffmpeg."""
import numpy as np,subprocess,pathlib
from scipy.signal import lfilter,butter,sosfilt,fftconvolve
R=44100;rng=np.random.default_rng(444);OUT=pathlib.Path(__file__).resolve().parent.parent/'11/choi/nhac/ba-tu'
T=lambda s:np.arange(int(s*R))/R
def bp(x,lo,hi,n=2):return sosfilt(butter(n,[lo,hi],'band',fs=R,output='sos'),x)
def lp(x,f,n=2):return sosfilt(butter(n,f,'low',fs=R,output='sos'),x)
def gay(midi,s=3.4,v=1.,am=.5):
    """dây gảy Karplus-Strong, bớt chói, có nhấn nhẹ"""
    f=440*2**((midi-69)/12);N=R/f-.5;n=int(N);fr=N-n
    e=np.zeros(int(s*R));b=lp(rng.uniform(-1,1,n),2300+1500*am,1);e[:n]=b-b.mean()
    g=.5**(1/(f*1.15));a=np.zeros(n+3);a[0]=1;h=np.convolve([.5,.5],[1-fr,fr]);a[n:n+3]-=g*h
    y=lfilter([1],a,e);t=T(s)[:len(y)];y*=np.minimum(1,t/.002)*np.exp(-t*.35)
    return v*y/np.abs(y).max()
def phong(x,s=2.2,mix=.28):
    t=T(s);ir=bp(rng.normal(size=len(t)),180,3600)*np.exp(-t*3.1/s*2);ir/=np.sqrt((ir**2).sum())
    w=fftconvolve(x,ir);y=np.zeros(len(w));y[:len(x)]=x;return y+mix*w
def dat(L,ds):
    y=np.zeros(int((L+6)*R))
    for t,x in ds:i=int(t*R);y[i:i+len(x)]+=x[:len(y)-i]
    return y
def vong(y,L):
    n=int(L*R);z=y[:n].copy();d=y[n:2*n];z[:len(d)]+=d;return z
def ghi(ten,y,dinh=.8,k='64k'):
    y=y/np.abs(y).max()*dinh
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(R),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',k,str(OUT/(ten+'.mp3'))],input=y.astype('f4').tobytes(),check=True)
A,C,D,E,g_=57,60,62,64,67
b=.82
ca=[(0,A),(1,C),(2,E),(5,D),(6,C),(7,A),(10,A),(11,C),(12,E),(13,g_),(15.5,E),(17,D),(18,C),(20,A)]
L=24*b
nen=np.zeros(int(L*R))
tn=T(L)
for m,v in ((45,.05),(52,.032)):
    f=440*2**((m-69)/12);f=round(f*L)/L;nen+=v*np.sin(2*np.pi*f*tn)*(.75+.25*np.sin(2*np.pi*tn/L*2))
y=dat(L,[(max(0,t*b+rng.normal(0,.012)),gay(m,4.2,.55+.12*(m==E),.35)) for t,m in ca]+[(t*b,gay(m,5,.22,.1)) for t,m in ((0,45),(5,38),(10,45),(17,41),(20,45))])
ghi('ba-tu',vong(phong(y),L)+nen,.72)
# Mắt Xanh (Sắt): cùng ba nốt, máy đếm đúng từng phần mười sáu, không ngân, không lệch. Cùng 24 nhịp với Bà Tư nên chồng khít.
def xung(m,s=.2,v=1.):
    f=440*2**((m-69)/12);q=T(s);return v*lp(np.sign(np.sin(2*np.pi*f*q))*.5+.5*np.sin(2*np.pi*f*q+2.2*np.sin(2*np.pi*f*2.01*q)*np.exp(-q*14)),2600)*np.exp(-q*17)*np.minimum(1,q/.002)
may=[(i*b/4,xung((A+12,C+12,E+12,C+12)[i%4] if (i//16)%3<2 else (D+12,g_+12,E+12,g_)[i%4],.24,.5 if i%4 else .8)) for i in range(96)]
f1=round(55*L)/L;be=.16*np.sin(2*np.pi*f1*tn)*(.6+.4*np.sign(np.sin(2*np.pi*tn/(b*2))))
xanh=vong(phong(dat(L,may),1.1,.16),L)*.7+lp(be,220)
nau=vong(phong(y),L)+nen
ghi('mat-xanh',xanh,.6)
ghi('hoa-hop',.95*nau/np.abs(nau).max()+.42*xanh/np.abs(xanh).max(),.8)
for i,m in enumerate((A,C,E),1):ghi('not%d'%i,phong(gay(m,4,1,.3),2.8,.34),.6)
t=T(2.6)
# cổng sập: khối trầm, thép ngân, bụi rơi
s=1.1*np.sin(2*np.pi*(46+58*np.exp(-t*26))*t)*np.exp(-t*7)
for f,d,v in ((173,3.4,.3),(286,4.2,.22),(411,5.1,.17),(733,7,.1),(1190,10,.06)):s+=v*np.sin(2*np.pi*f*t+rng.uniform(0,6))*np.exp(-t*d)
s+=.8*bp(rng.normal(size=len(t)),200,5200)*np.exp(-t*34)+.05*bp(rng.normal(size=len(t)),900,3500)*np.exp(-t*2.6)
ghi('sap',phong(np.tanh(s*1.3),2.4,.3),.95)
# dây đứt: tách khô rồi dây quất
t=T(1.3);s=bp(rng.normal(size=len(t)),1200,7000)*np.exp(-t*60)+.5*np.sin(2*np.pi*(90+160*np.exp(-t*14))*t)*np.exp(-t*9)
f0=np.cumsum(520*np.exp(-t*3)+110)/R;s+=.2*np.sin(2*np.pi*f0)*np.exp(-t*4.4)
ghi('dut',phong(s,1.6,.25),.85)
# sắt nghiến: dính-trượt
t=T(3);f0=np.cumsum(118+22*np.sin(2*np.pi*t/3*2)+7*np.sin(2*np.pi*t/3*7))/R;x=np.zeros(len(t))
q=np.diff(np.floor(f0*.36),prepend=0)>0;x[q]=rng.uniform(.4,1,q.sum())
s=sum(v*bp(x,f*.97,f*1.03,1) for f,v in ((236,1),(518,.8),(871,.6),(1440,.35)))+.02*bp(rng.normal(size=len(t)),300,1500)
k=int(.4*R);w=np.linspace(0,1,k);z=s[:-k].copy();z[:k]=z[:k]*w+s[-k:]*(1-w);ghi('nghien',z,.6)
# xích chạy
s=np.zeros(int(1.7*R));x=.03
while x<1.45:
    t=T(.12);h=rng.uniform(.4,1);j=int(x*R)
    s[j:j+len(t)]+=h*sum(v*np.sin(2*np.pi*f*rng.uniform(.95,1.05)*t)*np.exp(-t*d) for f,d,v in ((1650,48,.5),(2740,64,.35),(620,38,.5)))+h*.3*bp(rng.normal(size=len(t)),1500,6000)*np.exp(-t*110)
    x+=rng.uniform(.045,.105)
ghi('xich',phong(s,1.2,.2),.6)
t=T(.3);ghi('buoc',lp(rng.normal(size=len(t)),700)*np.exp(-t*34)+.6*np.sin(2*np.pi*92*t)*np.exp(-t*26),.5)
t=T(.7);ghi('hat',bp(rng.normal(size=len(t)),250,1900)*np.sin(np.pi*np.clip(t/.5,0,1))**2+.5*np.sin(2*np.pi*70*t)*np.exp(-t*12),.6)
# mưa rất nhẹ: hạt rời rạc trên sắt, không phải tiếng xì đều
Lm=11;n=int(Lm*R);s=.1*bp(rng.normal(size=n),500,2600)
for _ in range(1500):
    j=rng.integers(0,n-1800);t=T(.04);f=rng.uniform(900,4200);s[j:j+len(t)]+=rng.uniform(.05,1)**3*np.sin(2*np.pi*f*t)*np.exp(-t*rng.uniform(110,260))
k=int(.5*R);w=np.linspace(0,1,k);z=s[:-k].copy();z[:k]=z[:k]*w+s[-k:]*(1-w);ghi('mua',z,.5,'48k')
# nhịp tim (thu qua máy quay) và cọng rau gãy
t=T(1.1);h=lambda d,v:v*np.where(t>d,np.sin(2*np.pi*(52-14*np.clip(t-d,0,1))*(t-d))*np.exp(-np.clip(t-d,0,9)*19),0)
ghi('tim',h(.02,1)+h(.3,.72)+.012*bp(rng.normal(size=len(t)),900,3000),.75)
t=T(.16);ghi('rau',bp(rng.normal(size=len(t)),1400,7000)*np.exp(-t*85)+.5*bp(rng.normal(size=len(t)),500,2400)*np.exp(-np.clip(t-.022,0,1)*120)*(t>.022),.5)
