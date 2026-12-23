/* 13.1 · Dựng hình GPU cho phố chính.
   Game vẫn vẽ bằng Canvas 2D như cũ. Mỗi khung lấy ba lớp: nền phố, thế giới, và khung cuối (thế giới + chữ, đòn đánh).
   Từ đó dựng bộ đệm vật liệu (vật thể, độ ướt, độ nhám, pháp tuyến, vận tốc) rồi chiếu sáng, phản chiếu, sương, TAA, nhòe, tone map.
   Chữ và hiệu ứng đòn đánh không bị chiếu sáng lại. Không đổi luật chơi, va chạm, camera.
   Máy không có WebGL2 hoặc không theo kịp thì tự hạ nấc rồi tắt: người chơi thấy lại đúng hình gốc. */
(()=>{
'use strict';
const G=globalThis,D=document,qs=new URLSearchParams(location.search),KEY='q444-gpu-v1';
if(typeof ctx==='undefined'||typeof draw!=='function'||typeof pr!=='function')return;
const {min,max,abs,PI,sin,cos,exp,floor,round}=Math;
let chon='auto';try{chon=localStorage.getItem(KEY)||'auto'}catch{}
if(qs.has('gpu'))chon=qs.get('gpu')==='0'?'off':qs.get('gpu')||'auto';
const game=ctx.canvas,still=()=>!!(G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still'));
let nguon=game;let gl=null,cv=null,P={},T={},W=0,H=0,ow=0,oh=0,hw=0,hh=0,dead=false,on=false,frame=0,hist=0,reset=true,last=0;
let nac=0,cham=0,nhanh=0,dem=0,tong=0,moc=0,expo=1; // nấc 0 đủ, 1 bỏ nhòe + SSR ngắn, 2 không TAA, 3 tắt

// ---------- HDRI: bầu trời đêm Quận 444 dạng equirect dải sáng cao, dựng từ chính các nguồn sáng trong game ----------
function hdri(kieu){
 const w=128,h=64,a=new Float32Array(w*h*4);
 const B=kieu==='cong'?{hi:[.01,.05,.045],mid:[.03,.13,.09],lo:[.012,.03,.028],den:[[.1,.06,.03,[2,9,5]],[.42,.02,.05,[3,12,7]],[.71,.05,.035,[9,5,1.5]],[.88,.03,.03,[2,8,6]]]}
  :{hi:[.012,.02,.05],mid:[.30,.10,.05],lo:[.03,.022,.02],den:[[.06,.03,.022,[24,11,3.4]],[.17,.045,.02,[18,7,2]],[.29,.01,.026,[26,13,5]],[.41,.05,.02,[14,5,1.4]],[.55,.0,.024,[22,10,3]],[.66,.06,.018,[3,12,7]],[.77,.02,.022,[20,9,3]],[.9,.05,.02,[16,5,1.6]],[.36,-.62,.03,[2.4,2.7,3.2]]]};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=(x+.5)/w,v=(y+.5)/h*2-1,i=(y*w+x)*4; // v: -1 đỉnh trời, 1 dưới đất
  const t=v<0?exp(v*4.2):0,c=[0,1,2].map(k=>v<0?B.hi[k]+(B.mid[k]-B.hi[k])*t:B.mid[k]*.35*exp(-v*7)+B.lo[k]);
  for(const [du,dv,r,m] of B.den){let q=abs(u-du);q=min(q,1-q)*2;const e=exp(-(q*q+(v+dv)*(v+dv)*.5)/(r*r));for(let k=0;k<3;k++)c[k]+=m[k]*e}
  a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2];a[i+3]=1;
 }
 // chiếu lên điều hòa cầu bậc 2 cho ánh sáng khuếch tán
 const sh=Array.from({length:9},()=>[0,0,0]);let tw=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const th=(y+.5)/h*PI,ph=(x+.5)/w*2*PI,s=sin(th),d=[s*cos(ph),cos(th),s*sin(ph)],i=(y*w+x)*4;tw+=s;
  const b=[.282095,.488603*d[1],.488603*d[2],.488603*d[0],1.092548*d[0]*d[1],1.092548*d[1]*d[2],.315392*(3*d[2]*d[2]-1),1.092548*d[0]*d[2],.546274*(d[0]*d[0]-d[1]*d[1])];
  for(let n=0;n<9;n++)for(let k=0;k<3;k++)sh[n][k]+=min(a[i+k],20)*b[n]*s;
 }
 const A=[PI,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];
 return {w,h,a,sh:new Float32Array(sh.flatMap((c,n)=>c.map(v=>v*4*PI/tw*A[n]/PI)))};
}

const VS=`#version 300 es
out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const HEAD=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 uv;
vec3 lin(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}
vec3 srgb(vec3 c){c=max(c,0.);return max(1.055*pow(c,vec3(.416666667))-.055,0.);}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.07+7.3)*.29+ns(p*4.3+1.7)*.16;}
`;
const FS={
// Bộ đệm G thứ nhất: r vật thể, g chữ + hiệu ứng, ba vận tốc màn hình
mat:`uniform sampler2D F,S;uniform vec2 cam;uniform vec4 aR[14];uniform vec4 aV[14];uniform int nA;out vec4 o;
void main(){vec2 q=vec2(uv.x*.5,uv.y);vec3 a=texture(S,q).rgb,b=texture(S,q+vec2(.5,0)).rgb,f=textureLod(F,uv,1.).rgb;
 vec3 d=abs(b-a),r=(b+.03)/(a+.03);float hi=max(r.r,max(r.g,r.b)),lo=min(r.r,min(r.g,r.b));
 float m=smoothstep(.035,.12,max(d.r,max(d.g,d.b)));m*=1.-step(hi,1.02)*smoothstep(.2,.1,hi-lo);
 if(lo>1.){vec2 z=vec2(3.,2.)/vec2(textureSize(S,0));vec3 g1=texture(S,q+vec2(.5,0)+z).rgb-texture(S,q+z).rgb,g2=texture(S,q+vec2(.5,0)-z).rgb-texture(S,q-z).rgb,c=b-a;float k=max(lum(abs(g1-c)),lum(abs(g2-c)));m*=smoothstep(.018,.07,k);}
 vec3 e=abs(f-b);float t=smoothstep(.05,.16,max(e.r,max(e.g,e.b)));
 vec2 v=cam;for(int i=0;i<14;i++){if(i>=nA)break;vec2 k=(uv-aR[i].xy)/aR[i].zw;if(dot(k,k)<1.){v=mix(v,aV[i].xy,m);break;}}
 v*=1.-t;o=vec4(m,t,clamp(v*8.+.5,0.,1.));}`,
// Bộ đệm G thứ hai: r khoảng cách tới chân vật (để soi gương), g che khuất tiếp xúc, b độ ướt, a vùng (0 phông, .5 mặt đường, 1 nước)
g2:`uniform sampler2D M,S;uniform mat3 toW;uniform vec4 R;uniform float dmax,san;uniform int buoc;out vec4 o;
void main(){float m=texture(M,uv).r;vec3 w=toW*vec3(uv,1);if(R.x<-1e5)w.xy=vec2(uv.x*900.,-uv.y*1500.);
 float trong=step(R.x,w.x)*step(R.y,w.y)*step(w.x,R.z)*step(w.y,R.w),truoc=max(step(w.x,R.x),step(R.w,w.y))*step(R.y-160.,w.y);
 float vung=trong>.5?.5:truoc>.5?1.:0.,dist=0.;if(R.x<-1e5)vung=uv.y<san?.5:0.;
 if(vung>.1&&m<.55){float pv=0.;for(int i=1;i<=buoc;i++){float s=pow(float(i)/float(buoc),1.45)*dmax;if(texture(M,uv+vec2(0,s)).r>.6){float a=pv,b=s;for(int k=0;k<3;k++){float c=(a+b)*.5;if(texture(M,uv+vec2(0,c)).r>.6)b=c;else a=c;}dist=b/dmax;break;}pv=s;}}
 float ao=(textureLod(M,uv+vec2(0,.007),2.).r*.42+textureLod(M,uv+vec2(0,.014),3.5).r*.34+textureLod(M,uv+vec2(0,.02),5.).r*.24)*(1.-m*.75);
 float pud=smoothstep(.47,.63,fb(w.xy*.0125+3.1)),uot=vung>.9?1.:vung>.1?mix(.26,1.,pud):0.;
 if(vung>.9){vec2 q=vec2(uv.x*.5,uv.y);vec3 a=vec3(0);float lo=1.,hi=0.;for(int i=0;i<9;i++){vec3 k=texture(S,q+vec2(float(i%3-1)*.0035,float(i/3-1)*.012)).rgb;a+=k/9.;float l=dot(k,vec3(.3,.59,.11));lo=min(lo,l);hi=max(hi,l);}uot=smoothstep(-.015,.035,a.b-a.r)*smoothstep(.34,.12,hi-lo)*smoothstep(.02,-.04,a.g-a.b-.02);}
 if(R.x<-1e5)uot*=smoothstep(san,san-.10,uv.y);o=vec4(dist,ao,uot,vung);}`,
// Trích sáng, có nới dải: chỗ nào vẽ là đèn thì trả lại cường độ thật của đèn
sang:`uniform sampler2D F,M;out vec4 o;void main(){vec3 c=lin(textureLod(F,uv,1.).rgb);float l=lum(c),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));
 float den=smoothstep(.32,.9,mx)*mix(.55,1.,smoothstep(.05,.5,(mx-mn)/(mx+.001)));o=vec4(c*(.18+den*3.4),1);}`,
xuong:`uniform sampler2D X;uniform vec2 px;out vec4 o;void main(){vec4 c=texture(X,uv)*4.;c+=texture(X,uv+px*vec2(-1,-1))+texture(X,uv+px*vec2(1,-1))+texture(X,uv+px*vec2(-1,1))+texture(X,uv+px*vec2(1,1));o=c*.125;}`,
len:`uniform sampler2D X,Y;uniform vec2 px;uniform float k;out vec4 o;void main(){vec4 c=texture(X,uv+px*vec2(-2,0))+texture(X,uv+px*vec2(2,0))+texture(X,uv+px*vec2(0,-2))+texture(X,uv+px*vec2(0,2));c+=2.*(texture(X,uv+px*vec2(-1,1))+texture(X,uv+px*vec2(1,1))+texture(X,uv+px*vec2(-1,-1))+texture(X,uv+px*vec2(1,-1)));o=mix(texture(Y,uv),c/12.,k);}`,
// Chiếu sáng
chieu:`uniform sampler2D F,S,M,N,L1,L2,E;uniform vec3 sh[9];uniform mat3 toW;uniform vec4 R;uniform vec2 px;uniform float t,dmax,q,phim;uniform vec3 mu;out vec4 o;
vec3 SH(vec3 d){return max(sh[0]*.282095+sh[1]*.488603*d.y+sh[2]*.488603*d.z+sh[3]*.488603*d.x+sh[4]*1.092548*d.x*d.y+sh[5]*1.092548*d.y*d.z+sh[6]*.315392*(3.*d.z*d.z-1.)+sh[7]*1.092548*d.x*d.z+sh[8]*.546274*(d.x*d.x-d.y*d.y),0.);}
vec3 env(vec3 d,float r){return textureLod(E,vec2(atan(d.z,d.x)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989),r*5.).rgb;}
float H(vec2 p,float l){return lum(textureLod(F,p,l).rgb);}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.14159*d*d);}
void main(){
 vec3 raw=texture(F,uv).rgb,c=lin(raw);vec4 m=texture(M,uv),g=texture(N,uv);float vat=m.r,chu=m.g,uot=g.b*(1.-vat),vung=g.a;vec3 w=toW*vec3(uv,1);if(R.x<-1e5)w.xy=vec2(uv.x*900.,-uv.y*1500.);
 // pháp tuyến: từ nét vẽ, hai cỡ chi tiết; mặt nước và vũng thêm gợn
 vec2 e=px*1.1,e2=px*3.5;vec2 dn=vec2(H(uv+vec2(e.x,0),0.)-H(uv-vec2(e.x,0),0.),H(uv+vec2(0,e.y),0.)-H(uv-vec2(0,e.y),0.))*1.1;
 dn+=vec2(H(uv+vec2(e2.x,0),2.)-H(uv-vec2(e2.x,0),2.),H(uv+vec2(0,e2.y),2.)-H(uv-vec2(0,e2.y),2.))*1.5;
 vec2 gon=vec2(ns(w.xy*.11+vec2(t*.9,-t*.5))-.5,ns(w.yx*.13+vec2(-t*.7,t*.8)+9.)-.5);gon+=.5*(vec2(ns(w.xy*.32-t*1.3),ns(w.yx*.35+t*1.1))-.5);
 float mat=step(.1,vung)*(1.-vat);dn*=mix(1.,mix(.55,.12,uot),mat);dn+=gon*uot*mix(.10,.16,step(.9,vung));
 vec3 n=normalize(vec3(-dn,mix(1.,1.25,mat))); // x phải, y lên, z về phía người xem
 // vật liệu: đồng, sắt nhẵn hơn gỗ và vải; đường ướt nhẵn nhất ở vũng
 float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),bh=(mx-mn)/(mx+.004);
 float kim=vat*smoothstep(.25,.6,bh)*step(c.b,c.g)*smoothstep(.03,.2,mx)*smoothstep(1.05,.5,mx);
 float nham=mix(mix(.74,.36,kim),mix(.62,.09,uot),mat);
 // ánh sáng tại chỗ: cường độ và hướng lấy từ trường sáng đã làm nhòe của chính các ngọn đèn trong khung
 vec3 gan=texture(L1,uv).rgb,xa=texture(L2,uv).rgb,E1=gan*.6+xa*.8;vec2 s=vec2(.018,.026);
 vec2 dl=vec2(lum(texture(L2,uv+vec2(s.x,0)).rgb)-lum(texture(L2,uv-vec2(s.x,0)).rgb),lum(texture(L2,uv+vec2(0,s.y)).rgb)-lum(texture(L2,uv-vec2(0,s.y)).rgb));
 vec3 ld=normalize(vec3(dl/(lum(xa)+.02)*2.2,.62));
 float ndl=max(dot(n,ld),0.),pha=.5+.5*dot(n,ld);
 vec3 alb=c/(lum(c)*.55+.28);vec3 lit=c*mix(.90,1.16,pha)+alb*E1*pow(pha,1.6)*mix(.085,.05,mat);
 vec3 nw=normalize(mat>.5?vec3(n.x,.92,n.y+.25):vec3(n.x,n.y+.18,n.z));lit*=mix(vec3(1),.82+SH(nw)*mu*1.7,.55);
 // bóng tiếp xúc: chân vật ăn xuống nền, hắt nhẹ lên thân
 float ao=g.g;lit*=1.-ao*mix(.20,.66,mat)*(1.-.35*smoothstep(.2,1.,lum(E1)));
 lit=mix(lit,c+alb*E1*.03,phim*.45);
 // phản xạ
 vec3 v=vec3(0,0,1),h=normalize(ld+v);float a=max(nham*nham,.02),spec=ggx(max(dot(n,h),0.),max(a,.07))*ndl;vec3 F0=mix(vec3(.04),c*1.4+.05,kim);
 lit+=min(spec,6.)*F0*E1*mix(.55,.9,kim)*(1.-mat*.5);
 vec3 rv=reflect(-normalize(mat>.5?vec3(uv.x-.5,.62,1.):vec3((uv.x-.5)*.6,.1,1.)),nw);vec3 ev=env(rv,max(nham,mix(.16,.42,step(.9,vung))))*mu;
 if(mat>.5)ev=min(ev,vec3(.7));float fr=.04+.96*pow(1.-clamp(dot(nw,normalize(vec3(0,.52,.85))),0.,1.),5.);
 lit+=ev*mix(F0*.16*vat,vec3(min(fr*.5+.035,mix(.16,.035,step(.9,vung))))*uot,mat);
 if(mat>.02&&uot>.02){
  float k=0.;vec3 rf=vec3(0);vec2 lech=vec2(gon.x*.010,gon.y*.016)*mix(.55,1.5,step(.9,vung));
  if(g.r>0.&&q<2.){float d=g.r*dmax;vec2 p=uv+vec2(0,d*2.)+lech*(1.+d*22.);float cm=texture(M,p).r;
   float lod=clamp(1.+d*26.*(1.3-uot),0.,4.);rf=lin(textureLod(F,p,lod).rgb);k=smoothstep(.15,.7,cm)*exp(-d*7.)*smoothstep(1.,.86,g.r)*step(p.y,.995);}
  // vệt đèn kéo dài trên mặt ướt
  vec3 vet=vec3(0);float tw=0.;for(int i=1;i<=6;i++){float f=float(i);vec2 p=uv+vec2(0,.016*f*f*.55+.012)+lech*(1.+f*.5);float wt=exp(-f*.42);vet+=texture(L1,p).rgb*wt*step(p.y,.995);tw+=wt;}vet/=tw;
  float man=mix(.10,.62,uot);vec3 nen=lit;
  lit=mix(lit,rf*mix(vec3(.62,.66,.70),vec3(1),.35)+lit*.22,k*man*1.05*(1.-chu));
  lit+=vet*uot*mix(.17,.12,step(.9,vung))*(1.-k*.6);
 }
 // không khí: càng sâu càng ngả màu trời và ánh đèn, có luồng sương trôi sát đất
 float sau=R.x<-1e5?smoothstep(.2,1.,uv.y)*.55:vung<.1?1.:clamp(1.-(w.y-R.y)/max(R.w-R.y,1.),0.,1.);if(R.x>-1e5)sau=mix(sau,clamp((uv.y-.25)*1.3,0.,1.),vat*.6+step(.9,vung)*.5);
 float khoi=fb(w.xy*.0055+vec2(t*.05,-t*.022)),day=(1.-exp(-sau*sau*1.15))*.30+khoi*khoi*.10*(.35+sau)*mix(1.,.5,vat);
 vec3 mau=SH(vec3(0,.25,-1.))*mu*.10+xa*.30;lit=mix(lit,lit*.80+mau,day);
 o=vec4(max(mix(lit,c*1.06,chu),0.),1);}`,
// Khử răng cưa theo thời gian: chiếu lại khung trước theo vận tốc, kẹp màu trong YCoCg, xuất ở độ nét màn hình
taa:`uniform sampler2D X,Q,M;uniform vec2 px,jit;uniform float giu;out vec4 o;
vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 Z(vec3 c){float t=c.x-c.z;return vec3(t+c.y,c.x+c.z,t-c.y);}
vec3 nen(vec3 c){return c/(1.+lum(c));}vec3 no(vec3 c){return c/max(1.-lum(c),.02);}
void main(){vec2 p=uv+jit;vec3 c=nen(texture(X,p).rgb),m1=vec3(0),m2=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 s=Y(nen(texture(X,p+vec2(x,y)*px).rgb));m1+=s;m2+=s*s;}
 m1/=9.;vec3 sd=sqrt(max(m2/9.-m1*m1,0.));vec4 m=texture(M,uv);vec2 v=(m.ba-.5)/8.;vec2 q=uv-v;
 vec2 ts=vec2(textureSize(Q,0)),sp=q*ts,t1=floor(sp-.5)+.5,ff=sp-t1,w0=ff*(-.5+ff*(1.-.5*ff)),w1=1.+ff*ff*(-2.5+1.5*ff),w2=ff*(.5+ff*(2.-1.5*ff)),w3=ff*ff*(-.5+.5*ff),w12=w1+w2,p0=(t1-1.)/ts,p3=(t1+2.)/ts,pm=(t1+w2/w12)/ts;
 vec3 hh=texture(Q,vec2(pm.x,p0.y)).rgb*w12.x*w0.y+texture(Q,vec2(p0.x,pm.y)).rgb*w0.x*w12.y+texture(Q,pm).rgb*w12.x*w12.y+texture(Q,vec2(p3.x,pm.y)).rgb*w3.x*w12.y+texture(Q,vec2(pm.x,p3.y)).rgb*w12.x*w3.y;hh/=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y;
 vec3 h=Y(nen(max(hh,0.)));h=clamp(h,m1-sd*1.15,m1+sd*1.15);float k=giu*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);k*=mix(1.,.55,clamp(length(v/px)*.12,0.,1.));
 o=vec4(max(no(Z(mix(Y(c),h,k))),0.),1);}`,
// Kết: nhòe theo vận tốc, quầng sáng, tự chỉnh phơi sáng, tone map điện ảnh, làm nét, hạt phim
ket:`uniform sampler2D X,B1,B2,B3,M;uniform vec2 px,pm;uniform float expo,nhoe,hat,quang,netk,phim;uniform int buoc;out vec4 o;
vec3 film(vec3 x){vec3 a=x*.74;a=(a*(2.51*a+.03))/(a*(2.43*a+.59)+.14);vec3 b=x*(1.+x*.11)/(1.+x*.82);return mix(b,clamp(a,0.,1.),mix(.42,.16,phim));}
void main(){vec4 m=texture(M,uv);vec2 v=(m.ba-.5)/8.*nhoe;float l=length(v/px);v*=min(1.,16./max(l,.001));vec3 c=texture(X,uv).rgb;
 if(l>1.2&&m.g<.5&&buoc>0){vec3 s=c;float w=1.,j=hs(gl_FragCoord.xy)-.5;for(int i=0;i<buoc;i++){float k=(float(i)+.5+j)/float(buoc)-.5;vec2 p=uv+v*k;vec4 z=texture(M,p);float g=(1.-z.g)*(abs(z.r-m.r)<.5?1.:.12);s+=texture(X,p).rgb*g;w+=g;}c=s/w;}
 else{vec3 s=texture(X,uv+vec2(px.x,0)).rgb+texture(X,uv-vec2(px.x,0)).rgb+texture(X,uv+vec2(0,px.y)).rgb+texture(X,uv-vec2(0,px.y)).rgb;vec3 d=c-s*.25;c=max(c+clamp(d,-.2*c-.012,.24*c+.014)*netk,0.);}
 vec3 bl=texture(B1,uv).rgb*.42+texture(B2,uv).rgb*.33+texture(B3,uv).rgb*.25;c+=bl*quang*(1.-m.g*.45);
 c=film(c*expo);float y=lum(c);c=mix(vec3(y),c,mix(1.07,1.,phim));c*=mix(vec3(.965,1.,1.035),vec3(1.025,1.,.965),smoothstep(.02,.55,y));
 vec2 q=uv-.5;c*=1.-dot(q,q)*.24;c=srgb(c);c+=(hs(gl_FragCoord.xy+hat*61.)-.5)*(.011+.004*(1.-y));o=vec4(c,1);}`
};
function shader(k,s){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);return x}
function chuongtrinh(n,fs){
 const p=gl.createProgram(),a=shader(gl.VERTEX_SHADER,VS),b=shader(gl.FRAGMENT_SHADER,HEAD+fs);gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(n+': '+(gl.getShaderInfoLog(b)||gl.getProgramInfoLog(p)));
 const u={},m=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<m;i++){const x=gl.getActiveUniform(p,i),k=x.name.replace('[0]','');u[k]={l:gl.getUniformLocation(p,x.name),t:x.type,n:x.size}}
 return {p,u};
}
let HDR=null;
function kho(w,h,o={}){
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const f=o.hdr?HDR:[gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE],mip=!!o.mip;
 gl.texImage2D(gl.TEXTURE_2D,0,f[0],w,h,0,f[1],f[2],null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 let b=null;if(!o.nguon){b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('bộ đệm '+w+'x'+h)}
 return {t,b,w,h,mip};
}
const bo=x=>{if(x){gl.deleteTexture(x.t);x.b&&gl.deleteFramebuffer(x.b)}};
function ve(n,dich,u){
 const p=P[n];gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,dich?.b||null);gl.viewport(0,0,dich?dich.w:ow,dich?dich.h:oh);let k=0;
 for(const i in u){const x=p.u[i],v=u[i];if(!x)continue;
  if(x.t===gl.SAMPLER_2D){gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,v.t);gl.uniform1i(x.l,k++)}
  else if(x.t===gl.FLOAT)gl.uniform1f(x.l,v);else if(x.t===gl.INT)gl.uniform1i(x.l,v);
  else if(x.t===gl.FLOAT_VEC2)gl.uniform2fv(x.l,v);else if(x.t===gl.FLOAT_VEC3)gl.uniform3fv(x.l,v);else if(x.t===gl.FLOAT_VEC4)gl.uniform4fv(x.l,v);else if(x.t===gl.FLOAT_MAT3)gl.uniformMatrix3fv(x.l,false,v)}
 gl.drawArrays(gl.TRIANGLES,0,3);
}
function mip(x){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x.t);gl.generateMipmap(gl.TEXTURE_2D)}

const moi={};// HDRI theo khu
function troi(){const k=typeof Q4!=='undefined'&&Q4.zone?'cong':'pho';if(moi[k])return moi[k];const h=hdri(k),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 const half=new Uint16Array(h.a.length),f=new Float32Array(1),n=new Int32Array(f.buffer);
 for(let i=0;i<h.a.length;i++){f[0]=h.a[i];const x=n[0],e=((x>>23)&255)-112;half[i]=e<=0?0:e>30?0x7bff:e<<10|(x>>13)&1023}
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,h.w,h.h,0,gl.RGBA,gl.HALF_FLOAT,half);gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 return moi[k]={t,sh:h.sh};
}
function mo(){
 if(gl||dead)return !!gl;
 cv=D.createElement('canvas');cv.id='sang38';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:absolute;pointer-events:none;display:none;margin:0;padding:0;border:0;max-width:none;max-height:none';
 gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:qs.has('gpu')});
 if(!gl){dead=true;return false}
 try{
  HDR=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')?[gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT]:null;if(!HDR)throw Error('không có bộ đệm dải sáng cao');
  for(const k in FS)P[k]=chuongtrinh(k,FS[k]);gl.bindVertexArray(gl.createVertexArray());gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 }catch(e){console.warn('Ánh sáng GPU:',e.message);dead=true;gl=null;cv=null;return false}
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();tat();dead=true});
 return true;
}
const chup=D.createElement('canvas'),sc=chup.getContext('2d',{alpha:false});
function kichthuoc(){
 if(cv.previousSibling!==nguon){nguon.after(cv);cv.dataset.o='';cv.style.zIndex=getComputedStyle(nguon).zIndex}
 const r=nguon.getBoundingClientRect(),p=nguon.offsetParent?.getBoundingClientRect?.()||r;if(!r.width||!r.height)return false;
 const s=min(r.width/nguon.width,r.height/nguon.height),w=nguon.width*s,h=nguon.height*s,x=r.left-p.left+(r.width-w)/2-(nguon.offsetParent?.clientLeft||0),y=r.top-p.top+(r.height-h)/2-(nguon.offsetParent?.clientTop||0);
 const st=[x,y,w,h].map(v=>round(v*100)/100).join();if(st!==cv.dataset.o){cv.dataset.o=st;Object.assign(cv.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})}
 let k=min(devicePixelRatio||1,2);k=min(k,Math.sqrt((nac?1.1e6:2.1e6)/(w*h)));const a=max(2,round(w*k)),b=max(2,round(h*k));
 if(nguon.width===W&&nguon.height===H&&a===ow&&b===oh&&T.F)return true;
 for(const n in T)Array.isArray(T[n])?T[n].forEach(bo):bo(T[n]);
 W=nguon.width;H=nguon.height;ow=cv.width=a;oh=cv.height=b;hw=W>>1;hh=H>>1;chup.width=hw*2;chup.height=hh;
 T={F:kho(W,H,{nguon:1,mip:1}),S:kho(hw*2,hh,{nguon:1}),M:kho(hw,hh,{mip:1}),N:kho(hw,hh),C:kho(W,H,{hdr:1}),Q:[kho(ow,oh,{hdr:1}),kho(ow,oh,{hdr:1})],D:[],U:[]};
 let u=hw,v=hh;for(let i=0;i<6;i++){T.D.push(kho(u,v,{hdr:1}));if(i<5)T.U.push(kho(u,v,{hdr:1}));u=max(2,u>>1);v=max(2,v>>1)}
 reset=true;return true;
}
// ---------- Móc vào vòng vẽ ----------
let co=0,wM=null,cu=null,nguoi=new WeakMap(),canh=null;
function lop(n){
 if(!on)return;if(chup.height!==game.height>>1||chup.width!==(game.width>>1)*2){co=0;return}
 sc.imageSmoothingEnabled=true;sc.drawImage(game,n*hw,0,hw,hh);co|=1<<n;
 if(!n){ // ma trận từ màn hình sang mặt đường
  const t=ctx.getTransform(),q=(x,y)=>{const p=pr(x,y,0);return [(t.a*p[0]+t.c*p[1]+t.e)/W,1-(t.b*p[0]+t.d*p[1]+t.f)/H]};
  const o=q(0,0),a=q(100,0),b=q(0,100),ax=(a[0]-o[0])/100,ay=(a[1]-o[1])/100,bx=(b[0]-o[0])/100,by=(b[1]-o[1])/100,d=ax*by-bx*ay;
  if(abs(d)>1e-12)wM=[by/d,-ay/d,0,-bx/d,ax/d,0,(bx*o[1]-by*o[0])/d,(ay*o[0]-ax*o[1])/d,1];
  const z=(t.a||1)/W,R=typeof Q4!=='undefined'&&Q4.R;canh={q,z,ty:(t.d||1)/H,R:R?[R.x0,R.y0,R.x1,R.y1]:[-1e6,-1e6,1e6,1e6],o:q(ixCam,iyCam),room:R};
 }
}
const boc=(ten,ham,sau)=>{const cu_=G[ten];if(!cu_?.[ham])return;G[ten]=Object.create(cu_,{[ham]:{value(...a){const r=cu_[ham](...a);try{sau()}catch(e){loi(e)}return r}}})};
boc('Q18Duy','floor',()=>lop(0));boc('Q90Lens','finish',()=>lop(1));
let hong=0;function loi(e){if(++hong<3)console.warn('Ánh sáng GPU:',e?.message||e);if(hong>4){tat();dead=true}}
function tat(){if(cv)cv.style.display='none';on=false}
const HAL=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=floor(i/b)}return r};
const goc=draw;
draw=function(t){
 const dung=chon!=='off'&&nac<3&&!dead&&(mode==='play'||mode==='dying'||mode==='pause')&&player&&mo();
 if(dung&&!on){on=true;reset=true}else if(!dung&&on)tat();
 if(!on)return goc.apply(this,arguments);
 if(nguon!==game){nguon=game;reset=true}phim_=0;
 try{if(!kichthuoc()){tat();return goc.apply(this,arguments)}}catch(e){loi(e);return goc.apply(this,arguments)}
 co=0;const quiet=still(),jx=quiet||nac>1?0:(HAL(frame%8+1,2)-.5)*.7,jy=quiet||nac>1?0:(HAL(frame%8+1,3)-.5)*.7;
 let r;ctx.save();try{ctx.translate(jx*VW/W,jy*VH/H);r=goc.apply(this,arguments)}finally{ctx.restore()}
 try{dung_(t,jx,jy,quiet)}catch(e){loi(e);tat()}
 return r;
};
// Cảnh cốt truyện, bảng thoại, đảo và bìa: một khung vẽ bất kỳ, không có bộ đệm vật thể. san = vạch mặt đất (0 đáy, 1 đỉnh), dưới vạch là nền ướt.
let phim_=0,sanP=0;
function phim(c,san=0,t=performance.now()/1000){
 if(chon==='off'||nac>2||dead||!c?.isConnected||c.width<64||!mo())return;
 try{if(nguon!==c){nguon=c;reset=true}if(!kichthuoc())return;on=false;phim_=1;co=0;sanP=san;dung_(t,0,0,true)}catch(e){loi(e);tat()}
}
function dung_(t,jx,jy,quiet){
 const now=performance.now(),dt=min(.1,(now-last)/1000)||.016;last=now;frame++;
 if(!(co&1)||!wM){co=0}
 const day=co===3;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T.F.t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,nguon);gl.generateMipmap(gl.TEXTURE_2D);
 if(!day){sc.drawImage(nguon,0,0,hw,hh);sc.drawImage(nguon,hw,0,hw,hh)}
 gl.bindTexture(gl.TEXTURE_2D,T.S.t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,chup);
 // vận tốc máy quay và từng nhân vật
 let cam=[0,0],n=0;const aR=new Float32Array(56),aV=new Float32Array(56);
 if(day){
  if(cu&&cu.room===canh.room&&abs(cu.z-canh.z)<1e-7){const p=cu.wx,a=canh.q(p[0],p[1]),b=cu.p;cam=[a[0]-b[0],a[1]-b[1]];if(abs(cam[0])>.06||abs(cam[1])>.06){cam=[0,0];reset=true}}else reset=true;
  cu={room:canh.room,z:canh.z,wx:[ixCam,iyCam],p:canh.q(ixCam,iyCam)};
  const them=(o,h)=>{if(n>13||!o||o.dead)return;const p=canh.q(o.x,o.y);p[1]+=(o.z||0)*IZ*IZOOM*canh.ty;const l=nguoi.get(o);nguoi.set(o,p);if(p[0]<-.1||p[0]>1.1||p[1]<-.2||p[1]>1.1)return;
   const i=n++*4;aR[i]=p[0];aR[i+1]=p[1]+h*.5*canh.ty;aR[i+2]=h*.55*canh.z;aR[i+3]=h*.66*canh.ty;if(l&&!reset){aV[i]=max(-.06,min(.06,p[0]-l[0]));aV[i+1]=max(-.06,min(.06,p[1]-l[1]))}};
  them(player,84);if(boss&&!boss.dead)them(boss,170);for(const e of enemies)them(e,70);
 }else{cu=null;reset=true}
 const E=troi(),R=day?canh.R:[-1e6,-1e6,1e6,1e6],san=phim_?sanP:0,toW=day?wM:[1,0,0,0,1,0,0,0,1],dm=.21,px=[1/W,1/H],tt=quiet?0:t%1000;
 ve('mat',T.M,{F:T.F,S:T.S,cam,aR,aV,nA:n});mip(T.M);
 ve('g2',T.N,{M:T.M,S:T.S,toW,R,san,dmax:dm,buoc:nac?12:22});
 ve('sang',T.D[0],{F:T.F,M:T.M});for(let i=1;i<6;i++)ve('xuong',T.D[i],{X:T.D[i-1],px:[1/T.D[i-1].w,1/T.D[i-1].h]});
 for(let i=4;i>=1;i--){const a=i===4?T.D[5]:T.U[i+1];ve('len',T.U[i],{X:a,Y:T.D[i],px:[.5/a.w,.5/a.h],k:.62})}
 ve('chieu',T.C,{phim:phim_,F:T.F,S:T.S,M:T.M,N:T.N,L1:T.U[2],L2:T.U[4],E,sh:E.sh,toW,R,px,t:tt,dmax:dm,q:nac,mu:[1,1,1]});
 const a=T.Q[hist],b=T.Q[hist^=1];
 ve('taa',b,{X:T.C,Q:a,M:T.M,px,jit:[jx/W,-jy/H],giu:reset||quiet||nac>1?0:.86});reset=false;
 expo+=((G.Q38Sang.phoi||1)-expo)*min(1,dt*2);
 ve('ket',null,{X:b,B1:T.U[1],B2:T.U[2],B3:T.U[4],M:T.M,px:[1/ow,1/oh],pm:px,expo,nhoe:quiet||nac?0:min(1.1,.55*.0167/max(dt,.008)),hat:quiet?0:frame%64,quang:phim_?.06:.085,netk:phim_?.12:.95,phim:phim_,buoc:nac?0:7});
 if(cv.style.display!=='block')cv.style.display='block';
 if(!phim_&&game.className!==cv.className)cv.className=game.className;
 do_(now);
}
// ---------- Giữ nhịp: hạ hiệu ứng trước khi đụng tới độ nét của tranh ----------
let truoc=0;
function do_(now){
 if(qs.has('gpu')||chon==='on'){return}
 const d=now-truoc;truoc=now;if(d<=0||d>300||mode!=='play'){dem=tong=0;return}
 dem++;tong+=d;if(tong<1200)return;const tb=tong/dem;dem=tong=0;if(now-moc<2200)return;
 if(tb>21.5){nhanh=0;if(++cham>=2){cham=0;moc=now;nac++;reset=true}}
 else if(tb<17.6){cham=0;if(++nhanh>=14&&nac>0&&!G.Q38Sang.ha){nhanh=0;moc=now;nac--;G.Q38Sang.ha=true}}else cham=nhanh=0;
}
G.Q38Sang={phim,phoi:1,ha:false,get on(){return on},get nac(){return nac},set nac(v){nac=v;reset=true},get hong(){return hong},get che(){return chon},
 chon(v){chon=v;nac=0;try{localStorage.setItem(KEY,v)}catch{}if(v==='off')tat()},get canvas(){return cv},
 xem(n){return T[n]},thu:(n,x)=>{ve(n,null,x)}};
})();
