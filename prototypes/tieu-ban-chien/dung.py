#!/usr/bin/env python3
"""python3 dung.py  →  ra/tieu-ban-chien.html (một file, chơi ngoại tuyến) và ra/tieu-ban-chien.zip (đủ mã nguồn)."""
import base64,json,os,re,zipfile
G=os.path.dirname(os.path.abspath(__file__));os.chdir(G);os.makedirs('ra',exist_ok=True)
T={'webp':'image/webp','woff2':'font/woff2','mp3':'audio/mpeg'}
b=lambda p:f"data:{T[p.rsplit('.',1)[1]]};base64,"+base64.b64encode(open(p,'rb').read()).decode()
D=[os.path.join(r,f).replace('\\','/') for r,_,fs in os.walk('asset') for f in sorted(fs)]
css=open('style.css').read()
for p in set(re.findall(r'url\((asset/[^)]+)\)',css)):css=css.replace(f'url({p})',f'url({b(p)})')
h=open('index.html').read().replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
js='TBC.HINH='+json.dumps({p:b(p) for p in D if p.endswith('.webp')})+';TBC_NHAC='+json.dumps({os.path.basename(p)[:-4]:b(p) for p in D if p.endswith('.mp3')})+';'
def nhet(m):
    p=m[1];s=open(p).read().replace('</script','<\\/script');return ('<script>'+js+'</script>' if p=='src/ui.js' else '')+'<script>'+s+'</script>'
h=re.sub(r'<script src="([^"]+)"></script>',nhet,h);open('ra/tieu-ban-chien.html','w').write(h)
with zipfile.ZipFile('ra/tieu-ban-chien.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r,ds,fs in os.walk('.'):
        ds[:]=[d for d in ds if d not in('ra','__pycache__')]
        for f in sorted(fs):p=os.path.relpath(os.path.join(r,f),'.');z.write(p,'tieu-ban-chien/'+p)
print('html',len(h)//1024,'KB · zip',os.path.getsize('ra/tieu-ban-chien.zip')//1024,'KB')
