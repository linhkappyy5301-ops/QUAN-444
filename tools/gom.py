#!/usr/bin/env python3
"""Gom file của bản đang chơi. Sửa ở 11/goc.html và 11/choi/*, rồi chạy: python3 tools/gom.py

goc.html (hơn 420 file rời) -> index.html + dau-di-ban.html + choi/gom-*.js + choi/gom-*.css.
Mỗi file code vẫn chạy thành một <script> riêng, đúng chỗ và đúng thứ tự cũ: chỉ gom lúc TẢI, không trộn code vào nhau.
Code được bỏ ghi chú và khoảng trắng (terser), không đổi tên biến. Lần đầu cần: npm install --prefix tools"""
import re,sys,json,hashlib,pathlib,subprocess
root=pathlib.Path(__file__).resolve().parent.parent/'11';choi=root/'choi'
BO=['v10-world','v10-pho','v10-districts','v13-street','v13-tide','v14-paving','v14-props','v14-facades','v21-street','v21-tide'] # dị bản: bỏ các lớp vẽ phố mới
RIENG={'v10-preview.js','v31-bong.js','v35-tieng.js','v33-lenh.js','v33-diban.js','mat-xanh1476.js','mx/generate.js'} # tự hỏi địa chỉ của mình, hoặc chỉ dị bản dùng
PHAN=3 # số gói code: tải song song, gói đầu xong là chạy trước
S=re.compile(r'<script src="([^"?]+)(?:\?[^"]*)?"></script>');L=re.compile(r'<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?">')
ma=lambda s:hashlib.sha256(s.encode()).hexdigest()[:10]
def diban(t,archive=True):
    for d in BO if archive else []:
        t,n=re.subn(r'<script src="%s\.js[^>]*></script>\n?'%re.escape(d),'',t);assert n==1,d
    t,n=re.subn(r'(<script src="v10-preview\.js[^>]*></script>)',r'<script src="v31-bong.js?v=1477"></script>\1<script src="v33-lenh.js?v=115"></script>',t);assert n==1
    t=re.sub(r'<link rel="canonical"[^>]*>','<meta name="robots" content="noindex">',t,count=1)
    t=re.sub(r'<link rel="manifest"[^>]*>','',t)
    a='</body></html>';assert a in t
    return t.replace(a,'<script src="v33-diban.js?v=1477"></script><script src="mat-xanh1476.js?v=1477"></script>'+a)
def bop(code):
    """Bỏ ghi chú, khoảng trắng. Không nén logic, không đổi tên."""
    js="""const {minify}=require('terser');let s='';process.stdin.on('data',d=>s+=d).on('end',async()=>{const o=JSON.parse(s);for(const k in o)o[k]=(await minify({[k]:o[k]},{compress:false,mangle:false,format:{semicolons:true}})).code;process.stdout.write(JSON.stringify(o))})"""
    return json.loads(subprocess.run(['node','-e',js],input=json.dumps(code),capture_output=True,text=True,check=True,cwd=root.parent/'tools').stdout)
def dau():
    """Dấu vân tay của mọi file nguồn, để biết đã gom lại chưa mà không cần terser."""
    goc=(root/'goc.html').read_text();h=hashlib.sha256(goc.encode()+pathlib.Path(__file__).read_bytes())
    for f in S.findall(goc)+L.findall(goc)+['mat-xanh1476.js']:h.update((choi/f).read_bytes())
    return h.hexdigest()
def cum(t,rx):
    """Các thẻ đứng liền nhau -> [(đầu, cuối, [tên file])]"""
    ra=[]
    for m in rx.finditer(t):
        if rx is S and m.group(1) in RIENG:continue
        if ra and not t[ra[-1][1]:m.start()].strip():ra[-1][1]=m.end();ra[-1][2].append(m.group(1))
        else:ra.append([m.start(),m.end(),[m.group(1)]])
    return ra
def build():
    goc=(root/'goc.html').read_text();assert '<!--' not in goc,'goc.html có ghi chú HTML, gom.py chưa xử lý';out={}
    # css: mỗi cụm liền nhau thành một file, cùng thư mục nên đường dẫn hình không đổi
    css={}
    for i,(a,b,ten) in enumerate(cum(goc,L),1):
        s=''
        for f in ten:
            x=(choi/f).read_text().lstrip('\ufeff');assert '@import' not in x and '@charset' not in x,f
            s+=re.sub(r'\n\s+','\n',re.sub(r'/\*.*?\*/','',x,flags=re.S))+'\n'
        n=f'gom-{i}.css';out['choi/'+n]=s;css[tuple(ten)]=f'<link rel="stylesheet" href="{n}?v={ma(s)}">'
    # js: một danh sách theo thứ tự chạy, chia đều theo dung lượng
    ds=[f for _,_,t in cum(goc,S) for f in t];assert len(ds)==len(set(ds)),'file bị nạp hai lần'
    code={f:(choi/f).read_text().lstrip('\ufeff') for f in ds}
    for f,x in code.items():assert 'currentScript' not in x,f+' hỏi địa chỉ của mình: thêm vào RIENG'
    code=bop(code);tong=sum(map(len,code.values()));goi={};dem=0
    for f in ds:goi[f]=min(PHAN,dem*PHAN//tong+1);dem+=len(code[f])
    nguon={}
    for k in range(1,PHAN+1):
        s=('window.Q37={k:{},g(...a){const D=document,t=D.currentScript;for(const n of a){const s=D.createElement("script"),c=this.k[n];delete this.k[n];s.textContent=c+"\\n//# sourceURL="+n;t.before(s);s.remove()}}};\n' if k==1 else '')
        s+='Object.assign(Q37.k,{\n'+',\n'.join(json.dumps(f)+':'+json.dumps(code[f],ensure_ascii=False).replace('\u2028','\\u2028').replace('\u2029','\\u2029') for f in ds if goi[f]==k)+'\n});\n'
        out[f'choi/gom-{k}.js']=s;nguon[k]=f'gom-{k}.js?v={ma(s)}'
    def trang(t):
        co=set();moi=[];cuoi=0
        for a,b,ten in cum(t,S):
            h='';ch=[]
            xa=lambda:'<script>Q37.g(%s)</script>'%','.join("'%s'"%x for x in ch) if ch else ''
            for f in ten:
                if goi[f] not in co:
                    h+=xa();ch.clear();co.add(goi[f]);h+=f'<script src="{nguon[goi[f]]}"></script>'
                ch.append(f)
            h+=xa();moi+=[t[cuoi:a],h];cuoi=b
        t=''.join(moi)+t[cuoi:]
        c=cum(t,L);
        for a,b,ten in reversed(c):t=t[:a]+css[tuple(ten)]+t[b:]
        tai=''.join(f'<link rel="preload" as="script" href="{nguon[k]}">' for k in nguon)
        m=re.search(r'<base [^>]*>',t);return t[:m.end()]+tai+t[m.end():]
    out['index.html']=trang(goc);out['dau-di-ban.html']=trang(diban(goc));out['ban-sao.html']=trang(diban(goc,archive=False));return out
if __name__=='__main__':
    so=choi/'gom.json'
    if '--kiem' in sys.argv:
        o=json.loads(so.read_text()) if so.exists() else {'nguon':'','ra':{}}
        hu=[k for k,v in o['ra'].items() if not (root/k).exists() or ma((root/k).read_text())!=v]
        sys.exit('chạy lại python3 tools/gom.py '+' '.join(hu) if o['nguon']!=dau() or hu else 0)
    o=build()
    for f in choi.glob('gom-*.*'):
        if 'choi/'+f.name not in o:f.unlink()
    for k,v in o.items():(root/k).write_text(v)
    so.write_text(json.dumps({'nguon':dau(),'ra':{k:ma(v) for k,v in o.items()}},indent=1)+'\n')
    print('đã gom:',', '.join(f'{k} {len(v.encode())//1024} KB' for k,v in o.items()))
