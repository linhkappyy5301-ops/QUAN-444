/* 13.1 · Dựng hình GPU cho phố chính.
   Game vẫn vẽ bằng Canvas 2D như cũ. Mỗi khung tách ba lớp thật: nền phố, vật thể (vẽ riêng trên nền trong nên có alpha đúng từng nét), và chữ + đòn đánh.
   Từ đó dựng bộ đệm vật liệu (vật thể, độ ướt, độ nhám, pháp tuyến, vận tốc) rồi chiếu sáng, phản chiếu, sương, TAA, nhòe, tone map.
   Chữ và hiệu ứng đòn đánh không bị chiếu sáng lại. Không đổi luật chơi, va chạm, camera.
   Máy không có WebGL2 hoặc không theo kịp thì tự hạ nấc rồi tắt: người chơi thấy lại đúng hình gốc. */
(()=>{
'use strict';
const G=globalThis,D=document,qs=new URLSearchParams(location.search),KEY='q444-gpu-v1';
if(typeof ctx==='undefined'||typeof draw!=='function'||typeof pr!=='function')return;
const {min,max,abs,PI,sin,cos,exp,floor,round}=Math;
// 13.4: máy cảm ứng mặc định tắt, 'auto' cũ cũng tính là tắt; người chơi tự bật thì lưu 'bat' và vẫn được giữ nhịp.
const TAY=matchMedia('(pointer:coarse)').matches;let chon='auto';try{chon=localStorage.getItem(KEY)||'auto'}catch{}if(TAY&&chon==='auto')chon='off';
if(qs.has('gpu'))chon=qs.get('gpu')==='0'?'off':qs.get('gpu')||'auto';
const game=ctx.canvas,still=()=>!!(G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still'));
let nguon=game,mat_=false;let gl=null,cv=null,P={},T={},W=0,H=0,ow=0,oh=0,hw=0,hh=0,dead=false,on=false,frame=0,hist=0,reset=true,last=0;
let nac=0,cham=0,nhanh=0,dem=0,tong=0,moc=0; // nấc 0 đủ, 1 bỏ nhòe + SSR ngắn, 2 không TAA, 3 tắt

// ---------- HDRI: bầu trời đêm Quận 444 dạng equirect dải sáng cao, dựng từ chính các nguồn sáng trong game ----------
function hdri(kieu){
 const w=128,h=64,a=new Float32Array(w*h*4);
 const B=kieu==='cong'?{hi:[.01,.05,.045],mid:[.03,.13,.09],lo:[.012,.03,.028],den:[[.1,.06,.03,[2,9,5]],[.42,.02,.05,[3,12,7]],[.71,.05,.035,[9,5,1.5]],[.88,.03,.03,[2,8,6]]]}
  :{hi:[.012,.02,.05],mid:[.30,.10,.05],lo:[.03,.022,.02],den:[[.06,.03,.022,[24,11,3.4]],[.17,.045,.02,[18,7,2]],[.29,.01,.026,[26,13,5]],[.41,.05,.02,[14,5,1.4]],[.55,.0,.024,[22,10,3]],[.66,.06,.018,[3,12,7]],[.77,.02,.022,[20,9,3]],[.9,.05,.02,[16,5,1.6]],[.36,.62,.03,[7,8,10]]]};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=(x+.5)/w,v=(y+.5)/h*2-1,i=(y*w+x)*4; // v: -1 đỉnh trời, 1 dưới đất
  const t=v<0?exp(v*4.2):0,c=[0,1,2].map(k=>v<0?B.hi[k]+(B.mid[k]-B.hi[k])*t:B.mid[k]*.35*exp(-v*7)+B.lo[k]);
  for(const [du,dv,r,m] of B.den){let q=abs(u-du);q=min(q,1-q)*2;const e=exp(-(q*q+(v+dv)*(v+dv)*.5)/(r*r));for(let k=0;k<3;k++)c[k]+=m[k]*e}
  a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2];a[i+3]=1;
 }
 // chiếu lên điều hòa cầu bậc 2 cho ánh sáng khuếch tán
 const sh=Array.from({length:9},()=>[0,0,0]);let tw=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const th=(y+.5)/h*PI,ph=((x+.5)/w-.5)*2*PI,s=sin(th),d=[s*cos(ph),cos(th),s*sin(ph)],i=(y*w+x)*4;tw+=s;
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
uniform sampler2D NO;float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture(NO,(i+f+.5)/256.).r;}
float fb(vec2 p){return ns(p)*.55+ns(p*2.07+7.3)*.29+ns(p*4.3+1.7)*.16;}
`;
const FS={
// Bộ đệm G thứ nhất: r vật thể, g chữ + hiệu ứng, ba vận tốc màn hình
mat:`uniform sampler2D S,L;uniform mat3 lui;uniform vec4 aR[14];uniform vec4 aV[14];uniform int nA;out vec4 o;
void main(){vec2 al=texture(S,vec2(.5+uv.x*.5,uv.y)).rb;float m=smoothstep(.62,.9,al.x),soi=smoothstep(.62,.9,al.y);vec2 v=uv-(lui*vec3(uv,1)).xy;
 for(int i=0;i<14;i++){if(i>=nA)break;vec2 k=(uv-aR[i].xy)/aR[i].zw;if(dot(k,k)<1.&&m>.5){v=aV[i].xy;break;}}
 o=vec4(m,soi,v);}`,
// Bộ đệm G thứ hai: r khoảng cách tới chân vật (để soi gương), g che khuất tiếp xúc, b độ ướt, a vùng (0 phông, .5 mặt đường, 1 nước)
g2:`uniform sampler2D M,S;uniform mat3 toW;uniform vec4 R;uniform vec4 aG[14];uniform int nA;uniform float dmax,san;uniform int buoc;out vec4 o;
float mem(vec2 p,float l){vec2 k=exp2(l)*.75/vec2(textureSize(M,0));return (textureLod(M,p+k,l).r+textureLod(M,p-k,l).r+textureLod(M,p+vec2(k.x,-k.y),l).r+textureLod(M,p+vec2(-k.x,k.y),l).r)*.25;}
void main(){float m=texture(M,uv).r;vec3 w=toW*vec3(uv,1);if(R.x<-1e5)w.xy=vec2(uv.x*900.,-uv.y*1500.);
 float trong=step(R.x,w.x)*step(R.y,w.y)*step(w.x,R.z)*step(w.y,R.w),truoc=max(step(w.x,R.x),step(R.w,w.y))*step(R.y-160.,w.y);
 float vung=trong>.5?.5:truoc>.5?1.:0.,dist=0.;if(R.x<-1e5)vung=uv.y<san?.5:0.;
 if(vung>.1&&m<.55){float pv=0.;for(int i=1;i<=buoc;i++){float s=pow(float(i)/float(buoc),1.45)*dmax;if(texture(M,uv+vec2(0,s)).g>.6){float a=pv,b=s;for(int k=0;k<3;k++){float c=(a+b)*.5;if(texture(M,uv+vec2(0,c)).g>.6)b=c;else a=c;}dist=b/dmax;break;}pv=s;}}
 // nhân vật soi gương qua đúng vạch chân, nên chân nhọn hay đang bay vẫn ra bóng liền mạch
 if(vung>.1&&m<.55)for(int i=0;i<14;i++){if(i>=nA)break;vec4 g=aG[i];float d=g.y-uv.y;if(abs(uv.x-g.x)<g.z&&d>-.004&&d<g.w){dist=texture(M,vec2(uv.x,g.y+d)).g>.4?max(d,.001)/dmax:0.;break;}}
 float ao=(mem(uv+vec2(0,.007),2.)*.42+mem(uv+vec2(0,.014),3.)*.34+mem(uv+vec2(0,.02),4.)*.24)*(1.-m*.75);
 if(vung>.1&&m<.9)for(int i=0;i<14;i++){if(i>=nA)break;vec4 g=aG[i];vec2 e=(uv-g.xy-vec2(0,.002))/vec2(g.z,g.z*.62);float d=dot(e,e);ao=max(ao,(exp(-d*7.)*.85+exp(-d*1.5)*.48)*(1.-m));}
 float pud=smoothstep(.44,.58,fb(w.xy*vec2(.0092,.0125)+3.1)),uot=vung>.9?1.:vung>.1?mix(.40,1.,pud):0.;
 if(vung>.9){vec2 q=vec2(uv.x*.5,uv.y);vec3 a=vec3(0);float lo=1.,hi=0.;for(int i=0;i<9;i++){vec3 k=texture(S,q+vec2(float(i%3-1)*.0035,float(i/3-1)*.012)).rgb;a+=k/9.;float l=dot(k,vec3(.3,.59,.11));lo=min(lo,l);hi=max(hi,l);}uot=smoothstep(-.015,.035,a.b-a.r)*smoothstep(.34,.12,hi-lo)*smoothstep(.02,-.04,a.g-a.b-.02);}
 if(R.x<-1e5)uot*=smoothstep(san,san-.10,uv.y);o=vec4(dist,ao,uot,vung);}`,
// Trích sáng, có nới dải: chỗ nào vẽ là đèn thì trả lại cường độ thật của đèn
sang:`uniform sampler2D F,M,L;out vec4 o;void main(){vec4 k=textureLod(L,uv,1.);vec3 c=vec3(0);float W=0.;vec2 z=.75/vec2(textureSize(M,0));for(int i=0;i<4;i++){vec3 e=lin(textureLod(F,uv+z*vec2(i<2?1:-1,(i&1)*2-1),0.).rgb);float w=1./(1.+lum(e));c+=e*w;W+=w;}c=lin(srgb(c/W)*(1.-k.a*.85)+k.rgb);float l=lum(c),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));
 float den=smoothstep(.32,.9,mx)*mix(.55,1.,smoothstep(.05,.5,(mx-mn)/(mx+.001)));o=vec4(c*(.18+den*3.4),1);}`,
xuong:`uniform sampler2D X;uniform vec2 px;out vec4 o;void main(){vec4 c=texture(X,uv)*4.;c+=texture(X,uv+px*vec2(-1,-1))+texture(X,uv+px*vec2(1,-1))+texture(X,uv+px*vec2(-1,1))+texture(X,uv+px*vec2(1,1));o=c*.125;}`,
len:`uniform sampler2D X,Y;uniform vec2 px;uniform float k;out vec4 o;void main(){vec4 c=texture(X,uv+px*vec2(-2,0))+texture(X,uv+px*vec2(2,0))+texture(X,uv+px*vec2(0,-2))+texture(X,uv+px*vec2(0,2));c+=2.*(texture(X,uv+px*vec2(-1,1))+texture(X,uv+px*vec2(1,1))+texture(X,uv+px*vec2(-1,-1))+texture(X,uv+px*vec2(1,-1)));o=mix(texture(Y,uv),c/12.,k);}`,
// Tấm gương riêng ở nửa độ nét: tính đúng tại tâm điểm ảnh rồi mới làm mềm, nên mép bóng không còn răng cưa hay đường nối
guong:`uniform sampler2D F,M,N;uniform float dmax;out vec4 o;void main(){o=vec4(0);vec4 g=texelFetch(N,ivec2(gl_FragCoord.xy),0);if(g.r<=.0005||g.a<.1)return;float d=g.r*dmax;vec2 p=uv+vec2(0,d*2.);if(p.y>.995)return;
 float cm=smoothstep(.25,.85,max(textureLod(M,p,0.).g,textureLod(M,p,1.5).g)),lod=clamp(1.2+d*14.,0.,3.8);vec3 c=lin(textureLod(F,p,lod).rgb);c*=1./(1.+max(lum(c)-.22,0.)*1.6);
 float k=cm*exp(-d*mix(11.,5.,step(.9,g.a)))*smoothstep(1.,.62,g.r)*smoothstep(1.,.93,p.y);o=vec4(c*k,k);}`,
// Chiếu sáng
chieu:`uniform sampler2D F,S,M,N,L1,L2,E,GU;uniform float asp;uniform vec3 sh[9];uniform mat3 toW;uniform vec4 R;uniform vec2 px;uniform float t,dmax,q,phim;uniform vec3 mu;uniform vec4 nv;out vec4 o;
vec3 SH(vec3 d){return max(sh[0]*.282095+sh[1]*.488603*d.y+sh[2]*.488603*d.z+sh[3]*.488603*d.x+sh[4]*1.092548*d.x*d.y+sh[5]*1.092548*d.y*d.z+sh[6]*.315392*(3.*d.z*d.z-1.)+sh[7]*1.092548*d.x*d.z+sh[8]*.546274*(d.x*d.x-d.y*d.y),0.);}
vec3 env(vec3 d,float r){return textureLod(E,vec2(atan(d.z,d.x)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989),r*5.).rgb;}
float H(vec2 p,float l){return lum(textureLod(F,p,l).rgb);}
float ggx(float nh,float a){float d=nh*nh*(a*a-1.)+1.;return a*a/(3.14159*d*d);}
void main(){
 vec3 raw=texture(F,uv).rgb,c=lin(raw);vec4 m=texture(M,uv),g=texture(N,uv);float vat=m.r,chu=0.,uot=g.b*(1.-vat),vung=g.a;vec3 w=toW*vec3(uv,1);if(R.x<-1e5)w.xy=vec2(uv.x*900.,-uv.y*1500.);
 // pháp tuyến: từ nét vẽ, hai cỡ chi tiết; mặt nước và vũng thêm gợn
 vec2 e=px*1.1,e2=px*3.5;vec2 dn=vec2(H(uv+vec2(e.x,0),0.)-H(uv-vec2(e.x,0),0.),H(uv+vec2(0,e.y),0.)-H(uv-vec2(0,e.y),0.))*1.1;
 dn+=vec2(H(uv+vec2(e2.x,0),2.)-H(uv-vec2(e2.x,0),2.),H(uv+vec2(0,e2.y),2.)-H(uv-vec2(0,e2.y),2.))*1.5;
 vec2 gon=vec2(ns(w.xy*.11+vec2(t*.9,-t*.5))-.5,ns(w.yx*.13+vec2(-t*.7,t*.8)+9.)-.5);gon+=.5*(vec2(ns(w.xy*.32-t*1.3),ns(w.yx*.35+t*1.1))-.5);
 float mat=step(.1,vung)*(1.-vat);dn*=mix(1.,mix(.55,.12,uot),mat);dn+=gon*uot*mix(.10,.16,step(.9,vung));
 if(vat>.5){dn*=smoothstep(.015,.09,lum(c));vec2 z=px*9.;vec2 gm=vec2(textureLod(M,uv+vec2(z.x,0),3.).r-textureLod(M,uv-vec2(z.x,0),3.).r,textureLod(M,uv+vec2(0,z.y),3.).r-textureLod(M,uv-vec2(0,z.y),3.).r);dn+=gm*2.1;}
 vec3 n=normalize(vec3(-dn,mix(1.,1.25,mat))); // x phải, y lên, z về phía người xem
 // vật liệu: đồng, sắt nhẵn hơn gỗ và vải; đường ướt nhẵn nhất ở vũng
 float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),bh=(mx-mn)/(mx+.004);
 float kim=.6*vat*smoothstep(.25,.6,bh)*step(c.b,c.g)*smoothstep(.03,.2,mx)*smoothstep(1.05,.5,mx);
 float nham=mix(mix(.74,.36,kim),mix(.62,.09,uot),mat);
 // ánh sáng tại chỗ: cường độ và hướng lấy từ trường sáng đã làm nhòe của chính các ngọn đèn trong khung
 vec3 gan=texture(L1,uv).rgb,xa=texture(L2,uv).rgb,E1=gan*.6+xa*.8;E1/=1.+lum(E1)*.55*(1.-vat);vec2 s=vec2(.018,.026);
 vec2 dl=vec2(lum(texture(L2,uv+vec2(s.x,0)).rgb)-lum(texture(L2,uv-vec2(s.x,0)).rgb),lum(texture(L2,uv+vec2(0,s.y)).rgb)-lum(texture(L2,uv-vec2(0,s.y)).rgb));
 vec3 ld=normalize(vec3(dl/(lum(xa)+.02)*2.2,.62));
 float ndl=max(dot(n,ld),0.),pha=.5+.5*dot(n,ld);
 vec3 alb=c/(lum(c)*.55+.28);vec3 lit=c*mix(mix(.68,.88,mat),mix(1.38,1.16,mat),pha)+alb*E1*pow(pha,1.6)*mix(.17,.085,mat);
 vec3 nw=normalize(mat>.5?vec3(n.x,.92,n.y+.25):vec3(n.x,n.y+.18,n.z));lit*=mix(vec3(1),.82+SH(nw)*mu*1.7,.55);
 // bóng tiếp xúc: chân vật ăn xuống nền, hắt nhẹ lên thân
 float ao=min(g.g,1.);lit*=1.-ao*.20*(1.-mat);
 lit=mix(lit,c+alb*E1*.03,phim*.10);

 // viền sáng: mép vật thể quay về phía đèn bắt sáng, tách người khỏi nền
 if(vat>.5){vec2 z=px*vec2(5.,5.);vec2 gm=vec2(texture(M,uv+vec2(z.x,0)).r-texture(M,uv-vec2(z.x,0)).r,texture(M,uv+vec2(0,z.y)).r-texture(M,uv-vec2(0,z.y)).r);float lg=length(gm);if(lg>.05){float v=max(dot(-gm/lg,normalize(dl+vec2(1e-5,2e-3))),0.);float muc0=smoothstep(.012,.075,lum(c));lit+=(E1*.55+mu*.01)*(.20+alb*.80)*mix(.12,1.,muc0)*v*v*min(lg,1.)*mix(1.6,2.1,phim);vec2 k0=(uv-nv.xy)/max(nv.zw,vec2(1e-5));lit+=alb*vec3(.26,.34,.32)*min(lg,1.)*.34*muc0*smoothstep(1.5,.9,dot(k0,k0));}}
 // phản xạ
 vec3 v=vec3(0,0,1),h=normalize(ld+v);float a=max(nham*nham,.02),spec=ggx(max(dot(n,h),0.),max(a,.07))*ndl;vec3 F0=mix(vec3(.04),c*1.4+.05,kim);
 lit+=min(spec,6.)*F0*E1*mix(.55,.9,kim)*(1.-mat*.5);
 vec3 rv=reflect(-normalize(mat>.5?vec3(uv.x-.5,.62,1.):vec3((uv.x-.5)*.6,.1,1.)),nw);vec3 ev=env(rv,max(nham,mix(.16,.42,step(.9,vung))))*mu;
 if(mat>.5)ev=min(ev,vec3(.7));float fr=.04+.96*pow(1.-clamp(dot(nw,normalize(vec3(0,.52,.85))),0.,1.),5.);
 lit+=ev*(1.-phim*.8*mat)*mix(F0*.16*vat,vec3(min(fr*.5+.035,mix(.16,.035,step(.9,vung))))*uot,mat);
 if(mat>.02&&uot>.02){
  float k=0.;vec3 rf=vec3(0);vec2 g3=vec2(ns(w.xy*.05+t*.35)-.5,ns(w.yx*.06-t*.3)-.5),lech=vec2(g3.x*.0045+gon.x*.001,g3.y*.012+gon.y*.002)*mix(.55,1.8,step(.9,vung));
  if(q<2.){vec4 a=vec4(0);float W=0.;for(int y=-2;y<=2;y++)for(int x=-1;x<=1;x++){float w0=(x==0?2.:1.)*(3.-abs(float(y)));a+=textureLod(GU,uv+lech*.8+vec2(float(x)*.0034*asp,float(y)*.0052),1.3)*w0;W+=w0;}a/=W;k=min(a.a*1.7,1.);rf=a.rgb/max(a.a,.004);}
  // vệt đèn kéo dài trên mặt ướt
  vec3 vet=vec3(0);float tw=0.;for(int i=1;i<=6;i++){float f=float(i);vec2 p=uv+vec2(0,.016*f*f*.55+.012)+lech*(1.+f*.5);float wt=exp(-f*.42);vet+=texture(L1,p).rgb*wt*smoothstep(1.,.95,p.y);tw+=wt;}vet/=tw;
  float man=mix(.25,.80,smoothstep(.28,1.,uot));vec3 nen=lit;
  lit=mix(lit,rf*mix(vec3(.62,.66,.70),vec3(1),.35)+lit*.22,k*man*1.05*(1.-chu));
  lit+=vet*uot*mix(.34,.16,step(.9,vung))*(1.-k*.6);
 }
 lit*=1.-ao*.72*mat*(1.-.25*smoothstep(.2,1.,lum(E1)));
 {float muc=smoothstep(.030,.004,lum(c))*vat;lit=mix(lit,c,muc*.75);}
 // không khí: càng sâu càng ngả màu trời và ánh đèn, có luồng sương trôi sát đất
 float sau=R.x<-1e5?smoothstep(.2,1.,uv.y)*.55:vung<.1?1.:clamp(1.-(w.y-R.y)/max(R.w-R.y,1.),0.,1.);if(R.x>-1e5)sau=mix(sau,clamp((uv.y-.25)*1.3,0.,1.),vat*.6+step(.9,vung)*.5);
 float khoi=fb(w.xy*.0055+vec2(t*.05,-t*.022)),day=(1.-exp(-sau*sau*1.15))*.36+khoi*khoi*.10*(.35+sau)*mix(1.,.3,vat);
 vec3 mau=SH(vec3(0,.25,-1.))*mu*.10+xa*vec3(.24,.23,.27);day*=mix(1.,.38,vat);lit=mix(lit,lit*.84+mau,day);lit+=(xa*(.030+.085*khoi*khoi)+gan*gan/(1.+gan)*.012*(.5+khoi))*mix(1.,.10,vat)*(1.-phim*.5);
 o=vec4(max(lit,0.),1);}`,
// Khử răng cưa theo thời gian: chiếu lại khung trước theo vận tốc, kẹp màu trong YCoCg, xuất ở độ nét màn hình
taa:`uniform sampler2D X,Q,M;uniform vec2 px,jit;uniform mat3 lui;uniform float giu;out vec4 o;
vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 Z(vec3 c){float t=c.x-c.z;return vec3(t+c.y,c.x+c.z,t-c.y);}
vec3 nen(vec3 c){return c/(1.+lum(c));}vec3 no(vec3 c){return c/max(1.-lum(c),.02);}
void main(){ivec2 mt=textureSize(M,0),mc=ivec2(uv*vec2(mt));vec4 m=texelFetch(M,mc,0);vec2 p=uv+jit*(1.-m.r);vec3 c=nen(texture(X,p).rgb),m1=vec3(0),m2=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 s=Y(nen(texture(X,p+vec2(x,y)*px).rgb));m1+=s;m2+=s*s;}
 m1/=9.;vec3 sd=sqrt(max(m2/9.-m1*m1,0.));for(int i=0;i<4;i++){vec4 z=texelFetch(M,clamp(mc+ivec2(i<2?1:-1,(i&1)*2-1),ivec2(0),mt-1),0);if(z.r>m.r+.3)m=z;}vec2 cam=uv-(lui*vec3(uv,1)).xy,v=m.ba;if(dot(v-cam,v-cam)>1e-8){vec3 z=nen(texture(Q,uv-v).rgb),z2=nen(texture(Q,uv-cam).rgb),z0=nen(texture(X,p).rgb);if(dot(abs(z2-z0),vec3(1))<dot(abs(z-z0),vec3(1)))v=cam;}vec2 q=uv-v;
 vec2 ts=vec2(textureSize(Q,0)),sp=q*ts,t1=floor(sp-.5)+.5,ff=sp-t1,w0=ff*(-.5+ff*(1.-.5*ff)),w1=1.+ff*ff*(-2.5+1.5*ff),w2=ff*(.5+ff*(2.-1.5*ff)),w3=ff*ff*(-.5+.5*ff),w12=w1+w2,p0=(t1-1.)/ts,p3=(t1+2.)/ts,pm=(t1+w2/w12)/ts;
 vec3 hh=texture(Q,vec2(pm.x,p0.y)).rgb*w12.x*w0.y+texture(Q,vec2(p0.x,pm.y)).rgb*w0.x*w12.y+texture(Q,pm).rgb*w12.x*w12.y+texture(Q,vec2(p3.x,pm.y)).rgb*w3.x*w12.y+texture(Q,vec2(pm.x,p3.y)).rgb*w12.x*w3.y;hh/=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y;
 vec3 h=Y(nen(max(hh,0.)));float mep=clamp(textureLod(M,uv,2.).r*(1.-textureLod(M,uv,2.).r)*4.,0.,1.)*step(.6,length(v/px));sd*=mix(1.1,.5,mep);h=clamp(h,m1-sd,m1+sd);float k=giu*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);k*=mix(1.,.62,m.r);k*=mix(1.,.55,clamp(length(v/px)*.12,0.,1.))*mix(1.,.55,mep);
 o=vec4(max(no(Z(mix(Y(c),h,k))),0.),1);}`,
loc:`uniform sampler2D X;uniform float r;out vec4 o;void main(){float th=uv.y*3.14159265,ph=(uv.x-.5)*6.2831853;vec3 n=vec3(sin(th)*cos(ph),cos(th),sin(th)*sin(ph)),t=normalize(cross(abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0),n)),b=cross(n,t),s=vec3(0);float a=r*r,w=0.;for(int i=0;i<96;i++){float u=(float(i)+.5)/96.,f=float(i)*2.39996323,c=sqrt((1.-u)/(1.+(a*a-1.)*u)),z=sqrt(1.-c*c);vec3 h=n*c+(t*cos(f)+b*sin(f))*z,l=2.*c*h-n;float k=dot(n,l);if(k>0.){s+=min(textureLod(X,vec2(atan(l.z,l.x)*.15915494+.5,acos(clamp(l.y,-1.,1.))*.31830989),r*2.5).rgb,vec3(24.))*k;w+=k;}}o=vec4(s/max(w,.001),1);}`,
phoi:`uniform sampler2D X,Q;uniform float k;out vec4 o;void main(){float s=0.;for(int i=0;i<16;i++)s+=log(lum(textureLod(X,(vec2(i&3,i>>2)+.5)*.25,0.).rgb)+.004);s=exp(s/16.);float c=texture(Q,vec2(.5)).r;o=vec4(c<=0.||k>=1.?s:mix(c,s,k),0,0,1);}`,
// Kết: nhòe theo vận tốc, quầng sáng, tự chỉnh phơi sáng, tone map điện ảnh, làm nét, hạt phim
ket:`uniform sampler2D X,B1,B2,B3,M,L,PH,F;uniform vec2 jit;uniform vec2 px,pm;uniform float expo,nhoe,hat,quang,netk,phim;uniform int buoc;out vec4 o;
float vai(float x){return x<.5?x:.5+.5*(1.-exp(-(x-.5)*2.1));}float aces(float x){x*=.80;return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
float cong(float x){return mix(vai(x),aces(x),mix(.24,.10,phim));}
vec3 film(vec3 x){float Y0=lum(x);vec3 y=vec3(cong(x.r),cong(x.g),cong(x.b)),h=x*cong(Y0)/max(Y0,1e-4);h=mix(h,vec3(lum(h)),smoothstep(.85,1.7,max(h.r,max(h.g,h.b)))*.35*(1.-phim*.7));return mix(y,h,.62);}
void main(){vec4 m=texture(M,uv);vec2 v=m.ba*nhoe*mix(1.,.3,m.r);float l=length(v/px);v*=min(1.,16./max(l,.001));vec3 c=texture(X,uv).rgb;
 if(l>1.2&&buoc>0){vec3 s=c;float w=1.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy+hat*5.588,vec2(.06711056,.00583715))))-.5;for(int i=0;i<buoc;i++){float k=(float(i)+.5+j)/float(buoc)-.5;vec2 p=uv+v*k;vec4 z=texture(M,p);float g=(abs(z.r-m.r)<.5?1.:.04);s+=texture(X,p).rgb*g;w+=g;}c=s/w;}
 else{vec3 s=texture(X,uv+vec2(px.x,0)).rgb+texture(X,uv-vec2(px.x,0)).rgb+texture(X,uv+vec2(0,px.y)).rgb+texture(X,uv-vec2(0,px.y)).rgb;vec3 d=c-s*.25;c=max(c+clamp(d*1.5,-.34*c-.012,.42*c+.02)*netk*mix(1.,.55,m.r),0.);}
 vec3 bl=texture(B1,uv).rgb*.42+texture(B2,uv).rgb*.33+texture(B3,uv).rgb*.25;c+=bl*quang;
 c=film(c*expo*clamp(pow(.030/max(texture(PH,vec2(.5)).r,.001),mix(.22,.32,phim)),.88,mix(1.10,1.32,phim)));float y=lum(c);c=mix(vec3(y),c,mix(1.12,1.04,phim));c*=mix(vec3(.93,.985,1.08),vec3(1.03,.995,.975),smoothstep(.02,.55,y));
 c+=vec3(.0016,.0018,.0022)*(1.-y)*(1.-phim);vec2 q=uv-.5;c*=1.-dot(q,q)*.24;c=srgb(c);if(phim>.5&&(uv.y<.2||uv.y>.8)){float b=0.;for(int i=0;i<9;i++)b=max(b,lum(textureLod(F,vec2(.05+float(i)*.112,uv.y),0.).rgb));c*=smoothstep(.016,.045,b);}vec4 k=texture(L,uv);c=c*(1.-k.a)+k.rgb+c*k.rgb*.35*(1.-k.a);c+=(hs(gl_FragCoord.xy+hat*61.)-.5)*(.006+.004*(1.-y));o=vec4(c,1);}`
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
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const f=o.hdr?HDR:[gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE],mip=!!o.mip;if(o.nguon&&mip)gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,o.mip);
 gl.texImage2D(gl.TEXTURE_2D,0,f[0],w,h,0,f[1],f[2],null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 let b=null;if(!o.nguon){b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('bộ đệm '+w+'x'+h)}
 return {t,b,w,h,mip};
}
const bo=x=>{if(x){gl.deleteTexture(x.t);x.b&&gl.deleteFramebuffer(x.b)}};
function ve(n,dich,u){
 const p=P[n];if(p.u.NO)u.NO=nhieu();gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,dich?.b||null);gl.viewport(0,0,dich?dich.w:ow,dich?dich.h:oh);let k=0;
 for(const i in u){const x=p.u[i],v=u[i];if(!x)continue;
  if(x.t===gl.SAMPLER_2D){gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,v.t);gl.uniform1i(x.l,k++)}
  else if(x.t===gl.FLOAT)gl.uniform1f(x.l,v);else if(x.t===gl.INT)gl.uniform1i(x.l,v);
  else if(x.t===gl.FLOAT_VEC2)gl.uniform2fv(x.l,v);else if(x.t===gl.FLOAT_VEC3)gl.uniform3fv(x.l,v);else if(x.t===gl.FLOAT_VEC4)gl.uniform4fv(x.l,v);else if(x.t===gl.FLOAT_MAT3)gl.uniformMatrix3fv(x.l,false,v)}
 gl.drawArrays(gl.TRIANGLES,0,3);
}
function mip(x){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x.t);gl.generateMipmap(gl.TEXTURE_2D)}

let NHI=null;function nhieu(){if(NHI)return NHI;const a=new Uint8Array(65536);let z=9;for(let i=0;i<65536;i++){z=Math.imul(z^z>>>15,0x2c1b3c6d)+i|0;z^=z>>>12;a[i]=(z>>>8)&255}const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,a);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.REPEAT);return NHI={t}}
const moi={};// HDRI theo khu
function troi(){const k=typeof Q4!=='undefined'&&Q4.zone?'cong':'pho';if(moi[k])return moi[k];const h=hdri(k),t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 const half=new Uint16Array(h.a.length),f=new Float32Array(1),n=new Int32Array(f.buffer);
 for(let i=0;i<h.a.length;i++){f[0]=h.a[i];const x=n[0],e=((x>>23)&255)-112;half[i]=e<=0?0:e>30?0x7bff:e<<10|(x>>13)&1023}
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,h.w,h.h,0,gl.RGBA,gl.HALF_FLOAT,half);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const g=gl.createTexture(),b=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,g);gl.texStorage2D(gl.TEXTURE_2D,6,gl.RGBA16F,h.w,h.h);
 for(const [x,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,x,v);
 for(let i=0;i<6;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,g,i);ve('loc',{b,w:h.w>>i,h:h.h>>i},{X:{t},r:max(.03,i/5)})}
 gl.deleteFramebuffer(b);gl.deleteTexture(t);return moi[k]={t:g,sh:h.sh};
}
if(TAY&&chon!=='on')nac=1; // điện thoại bắt đầu ở nấc nhẹ, chạy dư sức mới lên nấc đủ
function mo(){
 if(gl||dead)return !!gl&&!mat_;
 cv=D.createElement('canvas');cv.id='sang38';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:absolute;pointer-events:none;display:none;margin:0;padding:0;border:0;max-width:none;max-height:none';
 gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:chon!=='on',preserveDrawingBuffer:qs.has('gpu')});
 if(!gl){dead=true;return false}
 if(chon!=='on'){const x=gl.getExtension('WEBGL_debug_renderer_info');if(/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(x?x.UNMASKED_RENDERER_WEBGL:gl.RENDERER))){dead=true;gl=cv=null;return false}} // máy vẽ bằng CPU: giữ hình gốc
 try{
  HDR=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')?[gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT]:null;if(!HDR)throw Error('không có bộ đệm dải sáng cao');
  for(const k in FS)P[k]=chuongtrinh(k,FS[k]);gl.bindVertexArray(gl.createVertexArray());gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 }catch(e){console.warn('Ánh sáng GPU:',e.message);dead=true;gl=null;cv=null;return false}
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();tat();dead=true;mat_=true});
 cv.addEventListener('webglcontextrestored',()=>{cv.remove();gl=cv=null;NHI=null;P={};T={};for(const k in moi)delete moi[k];W=H=ow=oh=0;reset=moiP=true;dead=false;mat_=false;hong=0});
 return true;
}
const chup=D.createElement('canvas'),sc=chup.getContext('2d',{alpha:false});
function kichthuoc(){
 if(cv.previousSibling!==nguon){nguon.after(cv);cv.dataset.o='';cv.style.zIndex=getComputedStyle(nguon).zIndex}
 const r=nguon.getBoundingClientRect(),p=nguon.offsetParent?.getBoundingClientRect?.()||r;if(!r.width||!r.height)return false;
 const s=min(r.width/nguon.width,r.height/nguon.height),w=nguon.width*s,h=nguon.height*s,x=r.left-p.left+(r.width-w)/2-(nguon.offsetParent?.clientLeft||0),y=r.top-p.top+(r.height-h)/2-(nguon.offsetParent?.clientTop||0);
 const st=[x,y,w,h].map(v=>round(v*100)/100).join();if(st!==cv.dataset.o){cv.dataset.o=st;Object.assign(cv.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})}
 let k=min(devicePixelRatio||1,2);k=min(k,Math.sqrt((nac?1.1e6:2.1e6)/(w*h)));const a=max(2,round(w*k)),b=max(2,round(h*k));
 if(nguon.width===W&&nguon.height===H&&a===ow&&b===oh&&T.F&&T.nac===nac)return true;
 if(T.xoa)gl.deleteFramebuffer(T.xoa);delete T.xoa;delete T.nac;for(const n in T)Array.isArray(T[n])?T[n].forEach(bo):bo(T[n]);
 W=nguon.width;H=nguon.height;ow=cv.width=a;oh=cv.height=b;hw=W>>1;hh=H>>1;
 const fw=nac?round(W*.75):W,fh=nac?round(H*.75):H;if(nac){kF.width=fw;kF.height=fh}T={F:kho(fw,fh,{nguon:1,mip:4}),L:kho(W,H,{nguon:1,mip:1}),S:kho(hw*2,hh,{nguon:1}),M:kho(hw,hh,{mip:1,hdr:1}),N:kho(hw,hh,{hdr:1}),GU:kho(hw,hh,{hdr:1,mip:1}),C:kho(round(W*(nac?.75:1)),round(H*(nac?.75:1)),{hdr:1}),Q:[kho(ow,oh,{hdr:1}),kho(ow,oh,{hdr:1})],D:[],U:[],P:[kho(1,1,{hdr:1}),kho(1,1,{hdr:1})]};
 let u=hw,v=hh;for(let i=0;i<6;i++){T.D.push(kho(u,v,{hdr:1}));if(i<5)T.U.push(i?kho(u,v,{hdr:1}):null);u=max(2,u>>1);v=max(2,v>>1)}
 T.xoa=gl.createFramebuffer();T.nac=nac;trong_=0;reset=moiP=true;return true;
}
// ---------- Móc vào vòng vẽ: tách lớp ----------
// Nền vẽ xong thì cất đi, vật thể vẽ lên khung trong suốt để có alpha thật, rồi ghép lại. Chữ và đòn đánh cũng vậy.
let buocL=0,wM=null,cu=null,thoiRung=false,nguoi=new WeakMap(),canh=null,rung=null;
const kF=D.createElement('canvas'),gF=kF.getContext('2d',{alpha:false}),kA=D.createElement('canvas'),cA=kA.getContext('2d',{alpha:false}),kB=D.createElement('canvas'),cB=kB.getContext('2d',{alpha:false}),kM=D.createElement('canvas'),cM=kM.getContext('2d');
const sach=(g,f)=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.shadowBlur=0;g.filter='none';try{f(g)}finally{g.restore()}};
const chep=(g,tu)=>{g.globalCompositeOperation='copy';g.drawImage(tu,0,0);g.globalCompositeOperation='source-over'};
function du(c){const w=c.width,h=c.height;for(const k of [kA,kB])if(k.width!==w||k.height!==h){k.width=w;k.height=h}const a=w>>1,b=h>>1;if(kM.width!==a||kM.height!==b){kM.width=a;kM.height=b}if(chup.width!==a*2||chup.height!==b){chup.width=a*2;chup.height=b}}
// Nhãn tên vẽ chung lượt với vật thể: hoãn lại, viết lên sau cùng để không bị nhuộm đèn, không soi bóng xuống nước, và có viền tối cho dễ đọc
const chuV=[],KIEU=['font','fillStyle','strokeStyle','lineWidth','lineJoin','textAlign','textBaseline','globalAlpha','shadowColor','shadowBlur','shadowOffsetX','shadowOffsetY','letterSpacing'];let viet=false;
for(const k of ['fillText','strokeText']){const cu_=ctx[k];ctx[k]=function(...a){if(buocL===1&&!phim_&&!viet&&chuV.length<80){chuV.push([k,a,ctx.getTransform(),KIEU.map(n=>ctx[n])]);return}return cu_.apply(this,a)}}
function hoan(f){if(buocL!==1||phim_||viet||chuV.length>=80)return false;chuV.push([f,0,ctx.getTransform(),KIEU.map(n=>ctx[n])]);return true} // cả tấm biển: hoãn trọn hàm vẽ
function vietChu(){if(!chuV.length)return;viet=true;ctx.save();try{ctx.globalCompositeOperation='source-over';ctx.filter='none';
 const dat=c=>{ctx.setTransform(c[2]);KIEU.forEach((n,i)=>{if(c[3][i]!==undefined)ctx[n]=c[3][i]})};
 for(const c of chuV)if(c[0]==='fillText'){dat(c);ctx.shadowBlur=0;ctx.lineJoin='round';ctx.strokeStyle='#0d0907';ctx.globalAlpha=c[3][7]*.72;ctx.lineWidth=max(3,(parseFloat(/([\d.]+)px/.exec(c[3][0])?.[1])||14)*.26);ctx.strokeText(...c[1])}
 for(const c of chuV){dat(c);if(c[1])ctx[c[0]](...c[1]);else c[0]()}}finally{ctx.restore();viet=false;chuV.length=0}}
function tachNen(g){chuV.length=0; // nền xong
 const c=g.canvas;du(c);chep(cA,c);sach(g,()=>g.clearRect(0,0,c.width,c.height));buocL=1;
}
function ghepVat(g){ // vật thể xong: lấy alpha, trả nền về phía sau
 const c=g.canvas,a=kM.width,b=kM.height;cM.globalCompositeOperation='copy';cM.drawImage(c,0,0,a,b);cM.globalCompositeOperation='source-in';cM.fillStyle='#fff';cM.fillRect(0,0,a,b);
 sc.fillStyle='#000';sc.fillRect(a,0,a,b);sc.drawImage(kM,a,0);sach(g,()=>{g.globalCompositeOperation='destination-over';g.drawImage(kA,0,0)});buocL=2;
}
function tachChu(g){const c=g.canvas;chep(cB,c);sc.drawImage(kA,0,0,kM.width,kM.height);sach(g,()=>g.clearRect(0,0,c.width,c.height));buocL=3;if(g===ctx)vietChu()}
function tra(g){if(buocL===1)ghepVat(g);if(g===ctx&&buocL===2)vietChu();if(buocL>=3)sach(g,()=>{g.globalCompositeOperation='destination-over';g.drawImage(kB,0,0)})}
const doiRung=k=>{if(!rung)return;const m=ctx.getTransform();ctx.setTransform(m.a,m.b,m.c,m.d,m.e+rung[0]*k,m.f+rung[1]*k)};
function buocVe(n){
 if(!on)return;
 if(n===0){thoiRung=false;doiRung(1);return}
 if(n===1){
  const t=ctx.getTransform(),q=(x,y)=>{const p=pr(x,y,0);return [(t.a*p[0]+t.c*p[1]+t.e-(rung?.[0]||0))/W,1-(t.b*p[0]+t.d*p[1]+t.f-(rung?.[1]||0))/H]};
  const o=q(0,0),a=q(100,0),b=q(0,100),ax=(a[0]-o[0])/100,ay=(a[1]-o[1])/100,bx=(b[0]-o[0])/100,by=(b[1]-o[1])/100,d=ax*by-bx*ay;
  if(abs(d)>1e-12)wM=[by/d,-ay/d,0,-bx/d,ax/d,0,(bx*o[1]-by*o[0])/d,(ay*o[0]-ax*o[1])/d,1];
  const R=typeof Q4!=='undefined'&&Q4.R;canh={q,z:(t.a||1)/W,ty:(t.d||1)/H,R:R?[R.x0,R.y0,R.x1,R.y1]:[-1e6,-1e6,1e6,1e6],room:R};
  canh.q=(x,y)=>[o[0]+ax*x+bx*y,o[1]+ay*x+by*y];canh.tien=[ax,ay,0,bx,by,0,o[0],o[1],1];tachNen(ctx);doiRung(-1);thoiRung=true;return;
 }
 if(n===2){if(buocL===1)ghepVat(ctx);return}
 if(buocL===2)tachChu(ctx);if(!thoiRung)doiRung(-1);thoiRung=false;rung=null;
}
const boc=(ten,ham,truoc,sau)=>{const cu_=G[ten];if(!cu_?.[ham])return;G[ten]=Object.create(cu_,{[ham]:{value(...a){try{truoc?.()}catch(e){loi(e)}const r=cu_[ham](...a);try{sau?.()}catch(e){loi(e)}return r}}})};
boc('Q18Duy','floor',null,()=>buocVe(1));boc('Q90Lens','begin',()=>buocVe(0));boc('Q90Lens','finish',()=>buocVe(2),()=>buocVe(3));
let hong=0;function loi(e){if(++hong<3)console.warn('Ánh sáng GPU:',e?.message||e);if(hong>4){tat();dead=true}}
function tat(){if(cv)cv.style.display='none';on=false}
const HAL=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=floor(i/b)}return r};
const goc=draw;
draw=function(t){
 const dung=chon!=='off'&&nac<3&&!dead&&(mode==='play'||mode==='dying'||mode==='pause')&&player&&mo();
 if(dung&&!on){on=true;reset=true}else if(!dung&&on)tat();if(nac===3&&!thu_&&nguon!==game){nguon=game;nac=2;reset=true}if(nac===3&&thu_){phim_=0;do_(performance.now())}
 if(!on)return goc.apply(this,arguments);
 if(nguon!==game){nguon=game;reset=true}phim_=0;
 try{if(!kichthuoc()){tat();return goc.apply(this,arguments)}}catch(e){loi(e);return goc.apply(this,arguments)}
 buocL=0;const quiet=still(),jx=quiet||nac>1?0:(HAL(frame%8+1,2)-.5)*.44,jy=quiet||nac>1?0:(HAL(frame%8+1,3)-.5)*.44;rung=[jx,jy];
 let r;try{r=goc.apply(this,arguments)}catch(e){try{tra(ctx)}catch{}throw e}
 try{dung_(t,jx,jy,quiet)}catch(e){loi(e);tat()}
 try{tra(ctx)}catch(e){loi(e)}
 return r;
};
// Cảnh cốt truyện, bảng thoại, đảo và bìa: một khung vẽ bất kỳ, không có bộ đệm vật thể. san = vạch mặt đất (0 đáy, 1 đỉnh), dưới vạch là nền ướt.
let hp=0,moiP=true,phim_=0,sanP=0,trong_=0;
const duoc=c=>chon!=='off'&&nac<3&&!dead&&c?.isConnected&&c.width>=64&&mo();
function phim(c,san=0,t=performance.now()/1000){
 const g=c?.getContext?.('2d');
 try{if(nac===3&&!thu_&&nguon!==c&&c?.isConnected){nguon=c;nac=2;reset=true}if(!duoc(c)){if(nac===3&&thu_){phim_=1;do_(performance.now())}if(buocL&&g)tra(g);buocL=0;if(cv&&cv.style.display!=='none')tat();return}
  if(nguon!==c){nguon=c;reset=true}if(!kichthuoc()){if(buocL)tra(g);buocL=0;return}on=false;phim_=1;sanP=san;
  if(buocL===1){ghepVat(g);tachChu(g)}else{du(c);chep(cB,c);sc.fillStyle='#000';sc.fillRect(0,0,chup.width,chup.height);sc.drawImage(c,0,0,kM.width,kM.height);buocL=0}
  dung_(t,0,0,true);if(buocL)tra(g);buocL=0}catch(e){loi(e);try{if(buocL)tra(g)}catch{}buocL=0;tat()}
}
// gọi ngay sau khi vẽ phông của một cảnh, trước khi vẽ người: nhờ vậy cảnh truyện cũng có bóng tiếp xúc và phản chiếu
function tach(g){try{if(duoc(g.canvas))tachNen(g)}catch(e){loi(e);buocL=0}}
function dung_(t,jx,jy,quiet){
 const now=performance.now(),dt=min(.1,(now-last)/1000)||.016;last=now;frame++;
 const day=!phim_&&buocL===3&&!!wM,vat=buocL===3;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T.F.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 if(!vat&&!phim_){du(nguon);chep(cB,nguon);sc.fillStyle='#000';sc.fillRect(0,0,chup.width,chup.height);sc.drawImage(nguon,0,0,kM.width,kM.height)}
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,nac?(gF.drawImage(kB,0,0,kF.width,kF.height),kF):kB);gl.generateMipmap(gl.TEXTURE_2D);
 gl.bindTexture(gl.TEXTURE_2D,T.L.t);if(vat){gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,nguon);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);trong_=0}
 else if(!trong_){gl.bindFramebuffer(gl.FRAMEBUFFER,T.xoa);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,T.L.t,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.generateMipmap(gl.TEXTURE_2D);trong_=1}
 gl.bindTexture(gl.TEXTURE_2D,T.S.t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,chup);
 // vận tốc máy quay và từng nhân vật
 let lui=[1,0,0,0,1,0,0,0,1],n=0;const aG=new Float32Array(56),aR=new Float32Array(56),aV=new Float32Array(56);
 if(day){
  // uv khung này -> thế giới -> uv khung trước: đúng cả khi máy quay đang phóng to thu nhỏ
  const A=cu&&cu.room===canh.room&&cu.tien;if(A&&wM){const m=[];for(let c=0;c<3;c++)for(let k=0;k<3;k++)m[c*3+k]=A[k]*wM[c*3]+A[3+k]*wM[c*3+1]+A[6+k]*wM[c*3+2];
   if(max(abs(m[0]*.5+m[3]*.5+m[6]-.5),abs(m[1]*.5+m[4]*.5+m[7]-.5))>.06)reset=true;else lui=m}else reset=true;
  cu={room:canh.room,tien:canh.tien};
  const them=(o,h)=>{if(n>13||!o||o.dead)return;const p=canh.q(o.x,o.y),nen=p[1];p[1]+=(o.z||0)*IZ*IZOOM*canh.ty;const l=nguoi.get(o);nguoi.set(o,p);if(p[0]<-.1||p[0]>1.1||p[1]<-.2||p[1]>1.1)return;
   const i=n++*4;aG[i]=p[0];aG[i+1]=nen;aG[i+2]=h*.62*canh.z;aG[i+3]=min(.205,(h*1.15+(o.z||0))*canh.ty);aR[i]=p[0];aR[i+1]=p[1]+h*.5*canh.ty;aR[i+2]=h*.38*canh.z;aR[i+3]=h*.56*canh.ty;if(l&&!reset){aV[i]=max(-.06,min(.06,p[0]-l[0]));aV[i+1]=max(-.06,min(.06,p[1]-l[1]))}};
  them(player,84);if(boss&&!boss.dead)them(boss,170);for(const e of enemies.length>12?[...enemies].sort((a,b)=>(a.x-player.x)**2+(a.y-player.y)**2-(b.x-player.x)**2-(b.y-player.y)**2):enemies)them(e,70);
 }else{cu=null;reset=true}
 const E=troi(),R=day?canh.R:[-1e6,-1e6,1e6,1e6],san=phim_?sanP:0,toW=day?wM:[1,0,0,0,1,0,0,0,1],dm=.21,px=[1/W,1/H],tt=quiet?0:t%1000;
 ve('mat',T.M,{S:T.S,L:T.L,lui,aR,aV,nA:n});mip(T.M);
 ve('g2',T.N,{M:T.M,S:T.S,toW,R,san,aG,nA:n,dmax:dm,buoc:nac?12:22});
 ve('sang',T.D[0],{F:T.F,M:T.M,L:T.L});for(let i=1;i<6;i++)ve('xuong',T.D[i],{X:T.D[i-1],px:[1/T.D[i-1].w,1/T.D[i-1].h]});
 for(let i=4;i>=1;i--){const a=i===4?T.D[5]:T.U[i+1];ve('len',T.U[i],{X:a,Y:T.D[i],px:[.5/a.w,.5/a.h],k:.62})}
 if(nac<2){ve('guong',T.GU,{F:T.F,M:T.M,N:T.N,dmax:dm});mip(T.GU)}
 ve('chieu',T.C,{GU:T.GU,asp:H/W*1.78,phim:phim_,F:T.F,S:T.S,M:T.M,N:T.N,L1:T.U[2],L2:T.U[4],E,sh:E.sh,toW,R,px,t:tt,dmax:dm,q:nac,mu:[1,1,1],nv:day&&aR[2]?aR.subarray(0,4):[-9,-9,.01,.01]});
 const a=T.Q[hist],b=T.Q[hist^=1];
 if(nac<2&&!quiet)ve('taa',b,{X:T.C,Q:a,M:T.M,px:[1/T.C.w,1/T.C.h],lui,jit:[jx/W,-jy/H],giu:reset||quiet||nac>1?0:.86});if(nac<2&&!quiet)reset=false;
 const p1=T.P[hp],p2=T.P[hp^=1];ve('phoi',p2,{X:T.D[4],Q:p1,k:moiP?1:min(1,dt*1.6)});moiP=false;
 ve('ket',null,{F:T.F,X:nac<2&&!quiet?b:T.C,B1:T.U[1],B2:T.U[2],B3:T.U[4],M:T.M,L:T.L,px:[1/ow,1/oh],pm:px,expo:phim_?1.0:1.18,nhoe:quiet||nac?0:min(1.1,.55*.0167/max(dt,.008)),hat:quiet?0:frame%64,PH:p2,quang:phim_?.15:.11,netk:phim_?.12:.85,phim:phim_,buoc:nac?0:7});
 if(cv.style.display!=='block')cv.style.display='block';
 if(!phim_&&game.className!==cv.className)cv.className=game.className;
 do_(now);
}
// ---------- Giữ nhịp: hạ hiệu ứng trước khi đụng tới độ nét của tranh ----------
let truoc=0,thu_=0,dau_=0,khoa=0,lanK=0,lenN=0;
let phC=0;function do_(now){
 if(phC!==nguon){phC=nguon;if(thu_)nac=dau_;thu_=dem=tong=cham=0;truoc=now;return} // cảnh truyện và lúc chơi nặng nhẹ khác nhau, không so chéo
 if(qs.has('gpu')||chon==='on')return;
 const d=now-truoc;truoc=now;if(d<=0||d>300||mode!=='play'&&!phim_){dem=tong=0;return}
 dem++;tong+=d;if(tong<1200)return;const tb=tong/dem;dem=tong=0;if(now-moc<2200)return;
 // đo xem hạ nấc có giúp không; không giúp thì thử tiếp tới tắt hẳn. Tắt rồi vẫn chậm y vậy là màn hình bị khóa nhịp, trả lại nấc cũ
 if(thu_){if(tb<thu_*.93){thu_=0;dau_=nac}else if(nac<3){nac++;moc=now;reset=true;return}else{thu_=0;khoa=now+600000;nac=dau_;moc=now;reset=true;return}}
 if(tb>(phim_?140:21.5)&&now>khoa){nhanh=0;if(++cham>=2){cham=0;moc=now;thu_=tb;dau_=nac;nac++;reset=true}}
 else if(tb<17.6){cham=0;if(++nhanh>=16&&nac>0&&lenN<2){nhanh=0;moc=now;nac--;lenN++;reset=true}}else cham=nhanh=0;
}
G.Q38Sang={phim,tach,hoan,roi(c){if((!c||nguon===c)&&cv&&cv.style.display!=='none')tat()},get ban(){return !dead&&chon!=='off'&&nac<3&&performance.now()>khoa},ha:false,get on(){return on},get nac(){return nac},set nac(v){nac=v;reset=true},get hong(){return hong},get che(){return chon},
 chon(v){chon=v;nac=TAY&&v!=='on'?1:0;thu_=khoa=0;if(v==='on'&&!gl)dead=false;try{localStorage.setItem(KEY,v)}catch{}if(v==='off')tat()},get canvas(){return cv},
 xem(n){return T[n]},thu:(n,x)=>{ve(n,null,x)}};
// Công tắc trong Cài đặt
{const f=D.querySelector('#settings57 .musicLevel63');if(f){const l=D.createElement('label');l.innerHTML='<span><b>Ánh sáng nâng cao</b><small>Phản chiếu, bóng đổ và quầng sáng. Tắt nếu máy nóng hoặc giật.</small></span><input type="checkbox" role="switch" id="toggle-anhsang">';f.before(l);const o=l.querySelector('input');o.checked=chon!=='off';o.onchange=()=>G.Q38Sang.chon(o.checked?TAY?'bat':'auto':'off')}}
})();
