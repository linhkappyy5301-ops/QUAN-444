"""Generate four original, seamless instrumental game loops (no external samples)."""
from pathlib import Path
import numpy as np, subprocess, wave, tempfile
SR=22050
OUT=Path(__file__).resolve().parents[1]/"dist/assets/q444"
OUT.mkdir(parents=True,exist_ok=True)
THEMES=[
 ("menu-fossil",82,44,[0,3,7,5,-2,3,5,0],"boom",17),
 ("combat-iron",132,40,[0,0,7,3,0,6,3,-2],"break",29),
 ("boss-pressure",106,36,[0,1,6,5,0,3,1,-2],"heavy",44),
 ("duel-tape",94,45,[0,7,3,10,5,3,8,0],"sync",61),
]
def midi(n):return 440*2**((n-69)/12)
def render(theme):
    name,bpm,root,steps,style,seed=theme
    rng=np.random.default_rng(seed); beat=60/bpm; frames=round(32*beat*SR); mix=np.zeros((frames,2),dtype=np.float64)
    def put(sig,start,gain=.2,pan=0):
        ix=(np.arange(len(sig))+round(start*SR))%frames
        mix[ix,0]+=sig*gain*np.sqrt((1-pan)/2);mix[ix,1]+=sig*gain*np.sqrt((1+pan)/2)
    def env(dur,attack=.01,decay=4):
        t=np.arange(round(dur*SR))/SR;return t,np.minimum(1,t/attack)*np.exp(-decay*t/dur)*np.minimum(1,(dur-t)/.018)
    def kick(at,gain=1):
        t,e=env(.32,.004,6);phi=2*np.pi*(42*t+105*.034*(1-np.exp(-t/.034)));put(np.sin(phi)*e,at,.65*gain)
    def snare(at,gain=1):
        t,e=env(.17,.005,5);n=rng.normal(size=len(t));n=np.diff(n,prepend=0)*.4;put((n*.7+np.sin(2*np.pi*178*t)*.25)*e,at,.38*gain, .08)
    def hat(at,gain=1,pan=0):
        t,e=env(.065,.003,5);n=rng.normal(size=len(t));put(np.diff(n,prepend=0)*e,at,.10*gain,pan)
    def bass(at,n,dur,gain=.28):
        t,e=env(dur,.014,1.7);f=midi(n);s=np.sin(2*np.pi*f*t)+.22*np.sin(2*np.pi*f*2*t)+.09*np.sin(2*np.pi*f*3*t);put(np.tanh(s)*e,at,gain)
    def tone(at,n,dur,gain=.10,pan=.0):
        t,e=env(dur,.021,2.9);f=midi(n);s=np.sin(2*np.pi*f*t)+.26*np.sin(2*np.pi*f*2.006*t)+.15*np.sin(2*np.pi*f*3*t)*np.exp(-t*5)
        put(s*e,at,gain,pan)
        if style in ('boom','sync'):put(s*e,at+beat*.75,gain*.23,-pan)
    for bar in range(8):
        at=bar*4*beat;n=root+steps[bar]
        if style=='boom':kicks=[0,1.5,2.75];snares=[1,3];hats=[0,.5,1,1.5,2,2.5,3,3.5];notes=[(0,0,1.6),(2,0,.8),(3,7,.65)]
        elif style=='break':kicks=[0,.75,1.5,2,2.75,3.5];snares=[1,3];hats=list(np.arange(0,4,.25));notes=[(0,0,.65),(.75,0,.40),(1.5,7,.40),(2,0,.6),(3,3,.7)]
        elif style=='heavy':kicks=[0,1.75,2.5];snares=[2,3.5] if bar%2 else [2];hats=[0,.75,1.5,2,2.75,3.5];notes=[(0,0,1.5),(1.75,1,.65),(2.5,6,1.1)]
        else:kicks=[0,1.25,2.5,3.5];snares=[1,3];hats=[0,.5,1.25,1.5,2,2.5,3.25,3.5];notes=[(0,0,.8),(1.25,3,.8),(2.5,7,.65),(3.5,0,.4)]
        for k in kicks:kick(at+k*beat,.85 if k%1 else 1)
        for k in snares:snare(at+k*beat,.8)
        for j,k in enumerate(hats):hat(at+k*beat,.48 if j%2 else .85,(-1)**j*.45)
        for k,off,d in notes:bass(at+k*beat,n+off,d*beat,.31 if style=='heavy' else .26)
        if style=='boom':
            for k,off in [(0,12),(1.5,19),(3,15)]:tone(at+k*beat,n+off,beat*.9,.115,(-1)**bar*.46)
        elif style=='break':
            for k,off in [(0,24),(2,19),(3.25,18)]:tone(at+k*beat,n+off,beat*.45,.075,.34)
        elif style=='heavy':
            tone(at,n+12,beat*3.5,.09,-.45);tone(at+beat*.55,n+18,beat*2.8,.065,.4)
        else:
            for k,off in [(.25,19),(1.5,15),(2.5,22),(3.25,12)]:tone(at+k*beat,n+off,beat*.75,.095,(-1)**int(k*2)*.4)
    mix=np.tanh(mix*1.22)*.83
    with tempfile.NamedTemporaryFile(suffix='.wav') as f:
        with wave.open(f.name,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f.name,'-codec:a','libmp3lame','-b:a','96k',str(OUT/(name+'.mp3'))],check=True)
    print(name, round(frames/SR,2),'s')
for theme in THEMES:render(theme)
