/* 13.1 · Bộ dựng hình cho khu Low Poly: vật liệu PBR (nhám, kim loại, pháp tuyến), chiếu sáng bằng HDRI hoàng hôn, AO,
   bóng tiếp xúc, phản xạ theo chiều sâu trên vũng nước, không khí, quầng sáng, TAA, nhòe theo vận tốc, tone map.
   Không đổi hình khối, màu gốc hay luật chơi. Lỗi hoặc máy yếu thì trả về đúng cách vẽ cũ. */
(()=>{
'use strict';
const {min,max,abs,PI,sin,cos,exp,floor,round,sqrt,atan2}=Math,qs=new URLSearchParams(location.search);
let che='auto';try{che=localStorage.getItem('q444-gpu-v1')||'auto'}catch{}
const ep=qs.get('gpu')||(()=>{try{return new URLSearchParams(parent.location.search).get('gpu')}catch{return null}})();if(ep)che=ep==='0'?'off':ep;
const IT=matchMedia('(prefers-reduced-motion:reduce)').matches,TAY=matchMedia('(pointer:coarse)').matches;if(TAY&&che==='auto')che='off';let nac=TAY&&che!=='on'?1:0,dead=che==='off';
const MAT=[-.153,.21,-.965],R0=8; // hướng mặt trời thấp cuối phố, khớp với bầu trời đã vẽ

// ---------- HDRI hoàng hôn ----------
function hdri(){
 const w=256,h=128,a=new Float32Array(w*h*3),lin=c=>c.map(v=>((v/255+.055)/1.055)**2.4),stop=[[1,[62,60,110]],[.6,[101,82,136]],[.33,[172,90,121]],[.15,[239,126,99]],[.05,[255,176,97]],[0,[255,209,148]]].map(([k,c])=>[k,lin(c)]);
 const l=sqrt(MAT[0]**2+MAT[1]**2+MAT[2]**2),s=MAT.map(v=>v/l);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const th=(y+.5)/h*PI,ph=((x+.5)/w-.5)*2*PI,d=[sin(th)*cos(ph),cos(th),sin(th)*sin(ph)],i=(y*w+x)*3;let c;
  if(d[1]>=0){let k=0;while(k<4&&d[1]<stop[k+1][0])k++;const A=stop[k],B=stop[k+1],u=min(1,max(0,(d[1]-B[0])/(A[0]-B[0])));c=A[1].map((v,n)=>v*u+B[1][n]*(1-u));
   const az=max(0,(d[0]*s[0]+d[2]*s[2])/sqrt((d[0]**2+d[2]**2)*(s[0]**2+s[2]**2)+1e-6)),q=.55+.75*az*az;c=c.map(v=>v*q);
   const mu=d[0]*s[0]+d[1]*s[1]+d[2]*s[2],g=exp((mu-1)*22)*1.2;c=[c[0]+g,c[1]+g*.62,c[2]+g*.26];
   const may=Math.max(0,sin(ph*5+sin(ph*3)*1.7+d[1]*31)*sin(ph*2.3+d[1]*13)-.35)*exp(-((d[1]-.2)**2)/.02);c=[c[0]+may*.9,c[1]+may*.42,c[2]+may*.3];
  }else{const u=min(1,-d[1]*3);c=[.30-.20*u,.17-.11*u,.15-.08*u]}
  a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2];
 }
 const sh=Array.from({length:9},()=>[0,0,0]);let tw=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const th=(y+.5)/h*PI,ph=((x+.5)/w-.5)*2*PI,q=sin(th),d=[q*cos(ph),cos(th),q*sin(ph)],i=(y*w+x)*3;tw+=q;
  const b=[.282095,.488603*d[1],.488603*d[2],.488603*d[0],1.092548*d[0]*d[1],1.092548*d[1]*d[2],.315392*(3*d[2]*d[2]-1),1.092548*d[0]*d[2],.546274*(d[0]**2-d[1]**2)];
  for(let n=0;n<9;n++)for(let k=0;k<3;k++)sh[n][k]+=min(a[i+k],6)*b[n]*q}
 const A=[PI,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];
 const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),im=g.createImageData(w,h);
 for(let i=0,j=0;i<a.length;i+=3,j+=4){for(let k=0;k<3;k++)im.data[j+k]=min(255,round(sqrt(min(1,a[i+k]/R0))*255));im.data[j+3]=255}g.putImageData(im,0,0);
 return {c,a,w,h,sh:sh.flatMap((v,n)=>v.map(x=>x*4*PI/tw*A[n]/PI))};
}
// Tấm vật liệu lặp: rg pháp tuyến, b độ nhám, a khe bẩn (đóng gói trong b vì ảnh canvas nhân alpha)
function vatlieu(){
 const n=256,H=new Float32Array(n*n);let z=7;const rnd=()=>((z=Math.imul(z,1103515245)+12345>>>0)/4294967296);
 for(const [f,k] of [[8,.5],[16,.3],[32,.2],[64,.16],[128,.12]]){const g=Float32Array.from({length:f*f},rnd);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*f,v=y/n*f,i=floor(u),j=floor(v);let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const G=(p,q)=>g[(q%f)*f+p%f];H[y*n+x]+=k*((G(i,j)*(1-a)+G(i+1,j)*a)*(1-b)+(G(i,j+1)*(1-a)+G(i+1,j+1)*a)*b)}}
 const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),im=g.createImageData(n,n),P=(x,y)=>H[((y+n)%n)*n+(x+n)%n];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;im.data[i]=128+(P(x-1,y)-P(x+1,y))*520;im.data[i+1]=128+(P(x,y-1)-P(x,y+1))*520;im.data[i+2]=P(x,y)*200;im.data[i+3]=255}
 g.putImageData(im,0,0);return c;
}
const NOI=`float q8h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float q8n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(q8h(i),q8h(i+vec2(1,0)),f.x),mix(q8h(i+vec2(0,1)),q8h(i+1.),f.x),f.y);}
float q8vung(vec2 p){return smoothstep(.54,.74,q8n(p*.27+3.7)*.72+q8n(p*.61+1.3)*.28);}`;
const SHF=`vec3 q8SH(vec3 d){return max(sh[0]*.282095+sh[1]*.488603*d.y+sh[2]*.488603*d.z+sh[3]*.488603*d.x+sh[4]*1.092548*d.x*d.y+sh[5]*1.092548*d.y*d.z+sh[6]*.315392*(3.*d.z*d.z-1.)+sh[7]*1.092548*d.x*d.z+sh[8]*.546274*(d.x*d.x-d.y*d.y),0.);}`;
const kho={},goc=[];const hoan=()=>{for(const [m,a,b] of goc){m.onBeforeCompile=a;m.customProgramCacheKey=b;m.needsUpdate=true}goc.length=0;xong=new WeakSet()};let xong=new WeakSet();
function lam(m,K){
 if(xong.has(m))return;xong.add(m);
 if(m.isMeshBasicMaterial&&!m.transparent){goc.push([m,m.onBeforeCompile,m.customProgramCacheKey]);m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n gl_FragColor.a=.5;').replace('#include <opaque_fragment>','{float x=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)),y=min(outgoingLight.r,min(outgoingLight.g,outgoingLight.b));outgoingLight*=1.+smoothstep(.35,.95,x)*(.10+1.1*(x-y)/(x+.01));}\n#include <opaque_fragment>').replace('#include <fog_fragment>','')};m.customProgramCacheKey=()=>'q8s'+(m.map?1:0)+(m.vertexColors?1:0);m.needsUpdate=true;return}
 if(!m.isMeshLambertMaterial)return;
 goc.push([m,m.onBeforeCompile,m.customProgramCacheKey]);const cu=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{cu?.call(m,s,r);
  Object.assign(s.uniforms,{q8E:{value:kho.E},q8V:{value:kho.V},sh:{value:kho.sh},q8S:{value:kho.sun}});
  s.vertexShader='varying vec3 q8W;varying vec3 q8O;varying vec3 q8NO;varying vec3 q8NW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n q8O=position;q8W=(modelMatrix*vec4(transformed,1.)).xyz;q8NO=normal;q8NW=normalize(mat3(modelMatrix)*normal);');
  s.fragmentShader='uniform sampler2D q8E,q8V;uniform vec3 sh[9];uniform vec3 q8S;varying vec3 q8W;varying vec3 q8O;varying vec3 q8NO;varying vec3 q8NW;\n'+NOI+SHF+`
vec3 q8env(vec3 d,float r){vec3 c=textureLod(q8E,vec2(atan(d.z,d.x)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989),r*${kho.hd?'5.':'6.5'}).rgb;return ${kho.hd?'c':'c*c*'+R0+'.'};}
`+s.fragmentShader.replace('vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;',`
 vec3 q8a=diffuseColor.rgb;float q8x=max(q8a.r,max(q8a.g,q8a.b)),q8i=min(q8a.r,min(q8a.g,q8a.b)),q8b=(q8x-q8i)/(q8x+.003);
 vec3 q8n=normalize(cross(dFdx(q8W),dFdy(q8W)));vec3 q8v=normalize(cameraPosition-q8W);if(dot(q8n,q8v)<0.)q8n=-q8n;
 vec3 q8s=normalize(q8NW);if(dot(q8s,q8v)<0.)q8s=-q8s;q8n=normalize(mix(q8n,q8s,step(.5,dot(q8n,q8s))*.85));
 bool q8dat=q8n.y>.82&&q8W.y<.16&&abs(q8W.x)<40.;vec3 q8k=abs(q8NO);vec2 q8u=q8k.y>q8k.x&&q8k.y>q8k.z?q8O.xz:q8k.x>q8k.z?q8O.zy:q8O.xy;
 vec3 q8t=texture2D(q8V,q8dat?q8W.xz*.42:q8u*.8+.31).rgb,q8m=texture2D(q8V,q8dat?q8W.xz*2.3:q8u*3.7).rgb;
 float q8kl=smoothstep(.30,.12,q8b)*smoothstep(.05,.14,q8x)*smoothstep(.62,.34,q8x)*(q8dat?0.:1.);
 float q8r=q8dat?.78:mix(mix(.62,.38,smoothstep(.45,.8,q8b)*step(.18,q8x)),.34,q8kl);q8r=clamp(q8r+(q8t.b-.5)*.34+(q8m.b-.5)*.18,.12,1.);
 float q8p=q8dat?q8vung(q8W.xz)*smoothstep(.10,.045,q8W.y-.03):0.;
 vec2 q8d=((q8t.rg-.5)*.55+(q8m.rg-.5)*.5)*(q8dat?mix(.62,.03,q8p):.30);
 vec3 q8c=normalize(abs(q8n.y)<.9?cross(vec3(0,1,0),q8n):vec3(1,0,0)),q8e=cross(q8n,q8c);q8n=normalize(q8n+q8c*q8d.x+q8e*q8d.y);
 q8a*=mix(1.,.80+.40*q8t.b,.75)*mix(1.,.55,q8p);{vec3 e=fwidth(q8n);q8r=mix(sqrt(q8r*q8r+min(.18,dot(e,e)*.5)),.06,q8p);}
 float q8nl=max(dot(q8n,q8S),0.),q8nv=max(dot(q8n,q8v),.02);vec3 q8h_=normalize(q8S+q8v);float q8nh=max(dot(q8n,q8h_),0.),q8vh=max(dot(q8v,q8h_),0.);
 float q8bong=1.;
 #ifdef USE_SHADOWMAP
 #if NUM_DIR_LIGHT_SHADOWS > 0
 {DirectionalLightShadow q=directionalLightShadows[0];q8bong=getShadow(directionalShadowMap[0],q.shadowMapSize,q.shadowIntensity,q.shadowBias,q.shadowRadius,vDirectionalShadowCoord[0]);}
 #endif
 #endif
 vec3 q8F0=mix(vec3(.04),q8a,q8kl);float q8al=max(q8r*q8r,.012),q8q=q8nh*q8nh*(q8al*q8al-1.)+1.,q8D=q8al*q8al/(3.14159*q8q*q8q),q8g=q8r+1.;q8g=q8g*q8g*.125;
 float q8G=.25/((q8nl*(1.-q8g)+q8g)*(q8nv*(1.-q8g)+q8g));vec3 q8F=q8F0+(1.-q8F0)*pow(1.-q8vh,5.);
 vec3 q8L=vec3(1.,.72,.46)*3.5*q8bong;vec3 q8o=(q8a*(1.-q8kl)*(1.-q8F)*.3183+min(q8D*q8G,q8dat?1.6:7.)*q8F)*q8L*q8nl;
 vec3 q8R=reflect(-q8v,q8n);vec2 q8ab=vec2(-1.04,1.04)*min(1.-q8r-.0,1.)*1.;vec4 q8z=q8r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float q8w=min(q8z.x*q8z.x,exp2(-9.28*q8nv))*q8z.x+q8z.y;vec2 q8AB=vec2(-1.04,1.04)*q8w+q8z.zw;
 float q8che=mix(.55,1.,clamp(q8R.y*2.5+.6,0.,1.))*mix(.6,1.,q8bong);
 q8o+=q8a*(1.-q8kl)*q8SH(q8n)*1.02;q8o+=min(q8env(q8R,q8r),vec3(q8dat?.5:6.))*(q8F0*q8AB.x+q8AB.y)*q8che;
 q8o+=q8a*vec3(.42,.22,.15)*max(-q8n.y*.5+.5,0.)*.34;float q8fl=pow(.5+.5*dot(q8n,normalize(q8v+vec3(0,.35,0))),1.5);q8o+=q8a*(1.-q8kl*.5)*vec3(1.,.90,.86)*q8fl*(q8dat?.36:.80);if(!q8dat)q8o+=(q8a*.7+.03)*vec3(1.,.66,.46)*pow(1.-q8nv,3.)*.55;
 vec3 outgoingLight=q8o+totalEmissiveRadiance*2.;`);
  s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>','');
 };
 m.customProgramCacheKey=()=>'q8-'+(m.vertexColors?1:0)+(m.map?1:0);m.needsUpdate=true;
}

const VS=`#version 300 es
out vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const HEAD=`#version 300 es
precision highp float;precision highp sampler2D;in vec2 uv;out vec4 o;
vec3 lin(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}vec3 srgb(vec3 c){c=max(c,0.);return max(1.055*pow(c,vec3(.416666667))-.055,0.);}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
uniform mat4 iP,P,iV,V;vec3 vp(vec2 u,float d){vec4 q=iP*vec4(vec3(u,d)*2.-1.,1.);return q.xyz/q.w;}
`;
const FS={
// AO nửa cầu + bóng tiếp xúc về phía mặt trời
ao:`uniform sampler2D Z;uniform vec2 px;uniform vec3 S;uniform float fr;uniform int buoc;
void main(){float d=texture(Z,uv).r;if(d>=1.){o=vec4(1);return;}vec3 p=vp(uv,d);vec3 r=vp(uv+vec2(px.x,0),texture(Z,uv+vec2(px.x,0)).r)-p,l=p-vp(uv-vec2(px.x,0),texture(Z,uv-vec2(px.x,0)).r),t=vp(uv+vec2(0,px.y),texture(Z,uv+vec2(0,px.y)).r)-p,b=p-vp(uv-vec2(0,px.y),texture(Z,uv-vec2(0,px.y)).r);
 vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+fr*5.588,vec2(.06711056,.00583715)))),a=0.,R=.62;
 for(int i=0;i<buoc;i++){float k=(float(i)+j)/float(buoc),g=(float(i)+j)*2.39996+fr*1.7;vec2 q=uv+vec2(cos(g),sin(g))*sqrt(k)*R*vec2(P[0][0],P[1][1])*.5/max(-p.z,.5);vec3 v=vp(q,texture(Z,q).r)-p;float L=dot(v,v);a+=max(dot(v,n)-.025+p.z*.0012,0.)/(L+.06)*smoothstep(R*R*2.,0.,L);}
 a=clamp(1.-a*1.15/float(buoc)*R,0.,1.);
 float c=1.;vec3 st=S*.42/8.;for(int i=1;i<=8;i++){vec3 q=p+n*.012+st*(float(i)-j);vec4 h=P*vec4(q,1);vec2 w=h.xy/h.w*.5+.5;float z=vp(w,texture(Z,w).r).z-q.z;if(z>.012&&z<.22){c=.25+.6*float(i)/8.;break;}}
 o=vec4(a,c,0,1);}`,
// Phản xạ theo chiều sâu cho mặt đường ướt
ssr:`uniform sampler2D Z,C;uniform vec3 mat_;uniform float fr;uniform int buoc;${NOI}
void main(){o=vec4(0);float d=texture(Z,uv).r;if(d>=1.)return;vec3 p=vp(uv,d);vec3 w=(iV*vec4(p,1)).xyz;if(w.y>.13||w.y<-.2)return;float v8=q8vung(w.xz)*smoothstep(.10,.045,w.y-.03);if(v8<.02)return;
 vec3 nw=normalize(vec3((q8n(w.xz*9.)-.5)*.022,1.,(q8n(w.zx*9.+5.)-.5)*.022)),n=mat3(V)*nw,r=reflect(normalize(p),n);float j=hs(gl_FragCoord.xy+fr*3.1),s=.06,t=.05+j*.06;vec2 q=uv;
 for(int i=0;i<buoc;i++){vec3 x=p+r*t;vec4 h=P*vec4(x,1);if(h.w<=0.)break;q=h.xy/h.w*.5+.5;if(q.x<0.||q.x>1.||q.y>1.||q.y<0.)break;float z=vp(q,texture(Z,q).r).z-x.z;
  if(z>0.&&z<.35+s*2.6){float a=t-s,b=t;for(int k=0;k<4;k++){float m=(a+b)*.5;x=p+r*m;h=P*vec4(x,1);q=h.xy/h.w*.5+.5;if(vp(q,texture(Z,q).r).z>x.z)b=m;else a=m;}
   float f=smoothstep(0.,.08,q.x)*smoothstep(1.,.92,q.x)*smoothstep(1.,.88,q.y);f*=exp(-t*.13);o=vec4(min(texture(C,q).rgb,vec3(2.2)),f*v8);return;}s*=1.16;t+=s;}}`,
// Ghép: trời, AO, phản xạ, không khí có tán xạ về phía mặt trời
ghep:`uniform sampler2D C,Z,A,F,K;uniform vec3 sun,eye;uniform vec2 pa;uniform float t,q;uniform vec3 sh[9];uniform vec4 aS[14];uniform int nA;${NOI}${SHF}
void main(){float d=texture(Z,uv).r;vec4 c=texture(C,uv);vec3 k=lin(texture(K,uv).rgb);{float y=lum(k);k=max(mix(vec3(y),k,1.22),0.);k*=vec3(1.)+vec3(.9,.42,.04)*smoothstep(.62,1.,y);}vec3 dir=normalize((iV*vec4(vp(uv,1.),0)).xyz);float mu=max(dot(dir,sun),0.);
 if(d>=1.){o=vec4(k*(1.-c.a)+c.rgb+vec3(1.,.50,.18)*(pow(mu,24.)*.16+pow(mu,220.)*.55),1.);return;}
 vec3 p=vp(uv,d),w=(iV*vec4(p,1)).xyz,h=c.rgb;float tu=smoothstep(.12,.0,abs(c.a-.5));
 if(w.y<.22){float b=0.;for(int i=0;i<14;i++){if(i>=nA)break;vec2 e=(w.xz-aS[i].xz)/(aS[i].w*.62);float cao=max(aS[i].y-.8-w.y,0.),k=dot(e,e)/(1.+cao*1.2);b=max(b,(exp(-k*4.5)*.62+exp(-k*1.2)*.30)/(1.+cao*1.6));}h*=1.-b*(1.-tu);}
 if(q<2.){vec2 a=vec2(0);float s=0.;for(int i=0;i<5;i++){vec2 u=uv+(i==0?vec2(0):i==1?vec2(1,1):i==2?vec2(-1,1):i==3?vec2(1,-1):vec2(-1,-1))*pa;float z=vp(u,texture(Z,u).r).z,g=exp(-abs(z-p.z)*7.)+.001;a+=texture(A,u).rg*g;s+=g;}a/=s;vec3 am=mix(vec3(a.x),vec3(1),h/(1.+h)*.35);h*=mix(am*mix(vec3(.44,.45,.56),vec3(1),a.y),vec3(1),tu);
  vec4 f=vec4(0);for(int i=0;i<12;i++){float g=float(i)*2.4,e=sqrt((float(i)+.5)/12.);vec4 y=texture(F,uv+vec2(cos(g),sin(g)*1.7)*e*pa*2.6);f+=vec4(y.rgb*y.a,y.a);}f/=12.;f.rgb/=max(f.a,.02);if(f.a>.01){float nv=max(-dir.y,.02),fr=.035+.965*pow(1.-nv,5.);h=mix(h,h*.70+f.rgb*vec3(.40,.37,.38),f.a*clamp(fr*1.25+.05,0.,.78));}}
 float r=length(p),cao=exp(-max(w.y,0.)*.30),day=1.-exp(-(max(r-9.,0.)*.0058+max(r-24.,0.)*.0048)*mix(.55,1.,cao)*(.8+.4*q8n(w.xz*.11+t*.05)));
 vec3 mau=mix(q8SH(vec3(dir.x,.18,dir.z))*.55,vec3(1.50,.66,.32),pow(mu,5.)*.6);float ruc=smoothstep(.35,.9,max(h.r,max(h.g,h.b))-min(h.r,min(h.g,h.b)));h=mix(h,mau,min(day,.62)*(1.-max(ruc*.62,tu*.86)));o=vec4(h,1);}`,
sang:`uniform sampler2D C;void main(){vec3 c=min(texture(C,uv).rgb,vec3(24.));float l=lum(c);o=vec4(c*(smoothstep(.75,2.4,l)+.03),1);}`,
xuong:`uniform sampler2D X;uniform vec2 px;void main(){vec4 c=texture(X,uv)*4.;c+=texture(X,uv+px*vec2(-1,-1))+texture(X,uv+px*vec2(1,-1))+texture(X,uv+px*vec2(-1,1))+texture(X,uv+px*vec2(1,1));o=c*.125;}`,
len:`uniform sampler2D X,Y;uniform vec2 px;uniform float k;void main(){vec4 c=texture(X,uv+px*vec2(-2,0))+texture(X,uv+px*vec2(2,0))+texture(X,uv+px*vec2(0,-2))+texture(X,uv+px*vec2(0,2));c+=2.*(texture(X,uv+px*vec2(-1,1))+texture(X,uv+px*vec2(1,1))+texture(X,uv+px*vec2(-1,-1))+texture(X,uv+px*vec2(1,-1)));o=mix(texture(Y,uv),c/12.,k);}`,
// Vận tốc: máy quay từ chiều sâu, vật chuyển động theo khối cầu bao
toc:`uniform sampler2D Z;uniform mat4 cu,nayk;uniform vec4 aS[14];uniform vec4 aV[14];uniform int nA;uniform vec2 px;void main(){vec2 b=uv;float d=texture(Z,uv).r;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float z=texture(Z,uv+vec2(x,y)*px).r;if(z<d){d=z;b=uv+vec2(x,y)*px;}}
 vec3 w=(iV*vec4(vp(b,min(d,.99999)),1)).xyz;vec3 k=w;float ng=0.;for(int i=0;i<14;i++){if(i>=nA)break;vec3 e=(w-aS[i].xyz)/vec3(aS[i].w,aS[i].w*1.25,aS[i].w);if(dot(e,e)<1.&&w.y>.1){k-=aV[i].xyz;ng=1.;break;}}
 vec4 h=cu*vec4(k,1);vec4 h2=nayk*vec4(w,1);vec2 v=h2.xy/h2.w*.5-h.xy/h.w*.5;o=vec4(v,ng,1);}`,
taa:`uniform sampler2D X,Q,T;uniform vec2 px,jit;uniform float giu,song;vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 Zz(vec3 c){float t=c.x-c.z;return vec3(t+c.y,c.x+c.z,t-c.y);}
vec3 ne(vec3 c){return c/(1.+lum(c));}vec3 no(vec3 c){return c/max(1.-lum(c),.02);}
void main(){vec2 p=uv+jit;vec3 c=Y(ne(texture(X,p).rgb)),a=vec3(0),b=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 s=Y(ne(texture(X,p+vec2(x,y)*px).rgb));a+=s;b+=s*s;}a/=9.;vec3 sd=sqrt(max(b/9.-a*a,0.));vec4 T0=texture(T,uv);vec2 v=T0.rg,q=uv-v;
 vec2 ts=vec2(textureSize(Q,0)),sp=q*ts,t1=floor(sp-.5)+.5,f=sp-t1,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,p0=(t1-1.)/ts,p3=(t1+2.)/ts,pm=(t1+w2/w12)/ts;
 vec3 h=texture(Q,vec2(pm.x,p0.y)).rgb*w12.x*w0.y+texture(Q,vec2(p0.x,pm.y)).rgb*w0.x*w12.y+texture(Q,pm).rgb*w12.x*w12.y+texture(Q,vec2(p3.x,pm.y)).rgb*w3.x*w12.y+texture(Q,vec2(pm.x,p3.y)).rgb*w12.x*w3.y;h/=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y;
 h=Y(ne(max(h,0.)));h=clamp(h,a-sd*1.05,a+sd*1.05);float k=giu*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*mix(1.,.80,clamp(length(v/px)*.06,0.,1.))*mix(1.,song,T0.b);o=vec4(max(no(Zz(mix(c,h,k))),0.),1);}`,
loc:`uniform sampler2D X;uniform float r;void main(){float th=uv.y*3.14159265,ph=(uv.x-.5)*6.2831853;vec3 n=vec3(sin(th)*cos(ph),cos(th),sin(th)*sin(ph)),t=normalize(cross(abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0),n)),b=cross(n,t),s=vec3(0);float a=r*r,w=0.;for(int i=0;i<96;i++){float u=(float(i)+.5)/96.,f=float(i)*2.39996323,c=sqrt((1.-u)/(1.+(a*a-1.)*u)),z=sqrt(1.-c*c);vec3 h=n*c+(t*cos(f)+b*sin(f))*z,l=2.*c*h-n;float k=dot(n,l);if(k>0.){s+=textureLod(X,vec2(atan(l.z,l.x)*.15915494+.5,acos(clamp(l.y,-1.,1.))*.31830989),r*3.).rgb*k;w+=k;}}o=vec4(s/max(w,.001),1);}`,
thu:`uniform sampler2D X;void main(){vec3 c=vec3(0);for(int i=0;i<16;i++)c+=min(texture(X,uv+(vec2(i&3,i>>2)-1.5)*vec2(.0104,.0179)).rgb,vec3(4.));o=vec4(c/16.,1);}`,
phoi:`uniform sampler2D X,Q;uniform float k;void main(){float s=0.;for(int i=0;i<16;i++)s+=log(lum(textureLod(X,(vec2(i&3,i>>2)+.5)*.25,0.).rgb)+.01);s=exp(s/16.);float c=texture(Q,vec2(.5)).r;o=vec4(c<=0.||k>=1.?s:mix(c,s,k),0,0,1);}`,
ket:`uniform sampler2D X,B1,B2,B3,T,PH,Z;uniform vec2 px;uniform float nhoe,hat;uniform int buoc;
vec3 film(vec3 x){x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 v=texture(T,uv).rg*nhoe*.8;float l=length(v/px);v*=min(1.,22./max(l,.001));vec3 c=texture(X,uv).rgb;if(l>1.5&&buoc>0){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+hat*5.588,vec2(.06711056,.00583715))))-.5,z0=vp(uv,texture(Z,uv).r).z,w=1.;vec3 s=c;for(int i=0;i<buoc;i++){vec2 e=uv+v*((float(i)+.5+j)/float(buoc)-.5);float g=mix(1.,.05,smoothstep(.3,1.2,vp(e,texture(Z,e).r).z-z0));s+=min(texture(X,e).rgb,vec3(12.))*g;w+=g;}c=s/w;}
 else{vec3 s=texture(X,uv+vec2(px.x,0)).rgb+texture(X,uv-vec2(px.x,0)).rgb+texture(X,uv+vec2(0,px.y)).rgb+texture(X,uv-vec2(0,px.y)).rgb;vec3 d=c-s*.25;c=max(c+clamp(d,-.16*c,.16*c)*.3,0.);}
 c+=(texture(B1,uv).rgb*.4+texture(B2,uv).rgb*.35+texture(B3,uv).rgb*.25)*.20;c=film(c*1.38*clamp(pow(.16/max(texture(PH,vec2(.5)).r,.004),.3),.82,1.22));float y=lum(c);c=mix(vec3(y),c,1.13);c*=mix(vec3(.94,.98,1.07),vec3(1.02,1.,.97),smoothstep(0.,.5,y));vec2 e=uv-.5;c*=1.-dot(e,e)*.34;c=srgb(c);c+=(hs(gl_FragCoord.xy+hat*61.)-.5)*.012;o=vec4(c,1);}`
};
let gl,PR={},T={},rt=null,W=0,H=0,ow=0,oh=0,fr=0,hi=0,moi=true,cuVP=null,last=0,hp=0,HDR,skyT,hong=0,luuP=null;
const id=new WeakMap();
function sh_(k,s){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);return x}
function pro(n,f){const p=gl.createProgram(),b=sh_(gl.FRAGMENT_SHADER,HEAD+f);gl.attachShader(p,sh_(gl.VERTEX_SHADER,VS));gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(n+': '+(gl.getShaderInfoLog(b)||gl.getProgramInfoLog(p)));
 const u={};for(let i=0,m=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<m;i++){const x=gl.getActiveUniform(p,i);u[x.name.replace('[0]','')]={l:gl.getUniformLocation(p,x.name),t:x.type}}return {p,u}}
function bd(w,h,hdr=true){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const f=hdr?HDR:[gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE];gl.texImage2D(gl.TEXTURE_2D,0,f[0],w,h,0,f[1],f[2],null);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return {t,b,w,h}}
function ve(n,d,u){const p=PR[n];gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,d?.b||null);gl.viewport(0,0,d?d.w:ow,d?d.h:oh);let k=0;for(const i in u){const x=p.u[i],v=u[i];if(!x)continue;
 if(x.t===gl.SAMPLER_2D){gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,v.t||v);gl.bindSampler?.(k,null);gl.uniform1i(x.l,k++)}else if(x.t===gl.FLOAT)gl.uniform1f(x.l,v);else if(x.t===gl.INT)gl.uniform1i(x.l,v);else if(x.t===gl.FLOAT_VEC2)gl.uniform2fv(x.l,v);else if(x.t===gl.FLOAT_VEC3)gl.uniform3fv(x.l,v);else if(x.t===gl.FLOAT_VEC4)gl.uniform4fv(x.l,v);else if(x.t===gl.FLOAT_MAT4)gl.uniformMatrix4fv(x.l,false,v)}gl.drawArrays(gl.TRIANGLES,0,3)}
function dung(r,scene,sun,K){
 gl=r.getContext();HDR=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')?[gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT]:null;if(!HDR)throw Error('không có HDR');if(che!=='on'){const x=gl.getExtension('WEBGL_debug_renderer_info');if(/swiftshader|llvmpipe|software|basic render/i.test(x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)))throw Error('máy dựng hình bằng CPU')}
 for(const k in FS)PR[k]=pro(k,FS[k]);const h=hdri(),E=new K.CT(h.c),V=new K.CT(vatlieu());for(const x of [E,V]){x.wrapS=1000;x.wrapT=x===V?1000:1001;x.generateMipmaps=true;x.minFilter=1008;x.flipY=false;x.colorSpace='';x.anisotropy=x===V?4:1}
 kho.hd=0;try{ // HDRI nửa dấu phẩy động, lọc trước theo GGX cho từng độ nhám
  r.initTexture(E);const px=new Float32Array(h.w*h.h*4);for(let i=0;i<h.w*h.h;i++){for(let k=0;k<3;k++)px[i*4+k]=h.a[i*3+k];px[i*4+3]=1}
  const t=gl.createTexture(),g=gl.createTexture(),b=gl.createFramebuffer(),va=gl.createVertexArray();gl.bindVertexArray(va);gl.activeTexture(gl.TEXTURE0);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,h.w,h.h,0,gl.RGBA,gl.FLOAT,px);gl.generateMipmap(gl.TEXTURE_2D);
  const ts=()=>{for(const [x,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,x,v)};ts();
  gl.bindTexture(gl.TEXTURE_2D,g);gl.texStorage2D(gl.TEXTURE_2D,6,gl.RGBA16F,h.w,h.h);ts();for(const k of [gl.DEPTH_TEST,gl.BLEND,gl.CULL_FACE,gl.SCISSOR_TEST])gl.disable(k);gl.colorMask(true,true,true,true);
  for(let i=0;i<6;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,g,i);ve('loc',{b,w:h.w>>i,h:h.h>>i},{X:t,r:max(.03,i/5)})}
  gl.deleteFramebuffer(b);gl.deleteTexture(t);gl.bindVertexArray(null);gl.deleteVertexArray(va);const q=r.properties.get(E);gl.deleteTexture(q.__webglTexture);q.__webglTexture=g;kho.hd=1;r.resetState()}catch(e){console.warn('HDRI:',e.message);r.resetState()}
 // một mặt trời: ánh nắng cùng phía với mặt trời đã vẽ cuối phố, chỉ nâng cao hơn chút để phố không chìm trong bóng
 if(!kho.cho)kho.cho=[sun,sun.position.clone()];{const L=kho.cho[1].length(),c=cos(.50)*L,m=sqrt(MAT[0]**2+MAT[2]**2);sun.position.set(MAT[0]/m*c,sin(.50)*L,MAT[2]/m*c);sun.updateMatrixWorld()}
 const d=sun.position.clone().normalize();kho.E=E;kho.V=V;kho.sh=[];for(let i=0;i<27;i+=3)kho.sh.push(d.clone().set(h.sh[i],h.sh[i+1],h.sh[i+2]));kho.shf=new Float32Array(h.sh);kho.sun=d;
 kho.fog=scene.fog;kho.vao=gl.createVertexArray();skyT=null;
}
function co(r,K){
 const c=r.domElement,k=[.0,.78,.62][nac]||1,tran=TAY?1.05e6:2.1e6,q=min(1,sqrt(tran/(c.width*c.height)))*(nac?k:1),w=max(2,round(c.width*q)),h=max(2,round(c.height*q));if(w===W&&h===H&&ow===c.width&&oh===c.height&&rt)return;
 for(const n in T)(Array.isArray(T[n])?T[n]:[T[n]]).forEach(x=>{if(x?.b){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.b)}});rt?.depthTexture?.dispose();rt?.dispose();
 W=w;H=h;ow=c.width;oh=c.height;rt=new K.RT(W,H,{type:1016,depthBuffer:true,minFilter:1006,magFilter:1006,generateMipmaps:false,samples:0});rt.depthTexture=new K.DT(W,H,1014);
 const a=W>>1,b=H>>1;T={A:bd(a,b,false),F:bd(a,b),G:bd(W,H),V:bd(W,H),Q:[bd(ow,oh),bd(ow,oh)],D:[],U:[],P:[bd(1,1),bd(1,1)],N:bd(24,14)};let u=a,v=b;for(let i=0;i<6;i++){T.D.push(bd(u,v));if(i<5)T.U.push(i?bd(u,v):null);u=max(2,u>>1);v=max(2,v>>1)}moi=true;
}
function render(r,scene,cam,t,bodies,me,K){
 const bt=bodies[0]?.shadow?.material;if(bt&&!kho.bong){kho.bong=[bt,bt.opacity];bt.opacity=.05}
 if(!kho.E)dung(r,scene,scene.children.find(o=>o.isDirectionalLight),K);co(r,K);
 if(fr%20===0||kho.lai){kho.lai=0;scene.traverse(o=>{if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>lam(m,K))});}
 const now=performance.now(),dt=min(.1,(now-last)/1000)||.016;last=now;fr++;const HAL=(i,b)=>{let f=1,x=0;while(i>0){f/=b;x+=f*(i%b);i=floor(i/b)}return x};
 const jx=(HAL(fr%8+1,2)-.5)*.9,jy=(HAL(fr%8+1,3)-.5)*.9,e=cam.projectionMatrix.elements,p8=e[8],p9=e[9];
 cam.updateMatrixWorld();const VP=cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse);e[8]=p8+jx*2/W;e[9]=p9+jy*2/H;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 if((fr%[2,5,9][nac]===0||moi)&&r.shadowMap.enabled)r.shadowMap.needsUpdate=true; // người và xe đổ bóng thật theo từng bước
 const fog=scene.fog;scene.fog=null;let ok=false;try{r.setRenderTarget(rt);r.render(scene,cam);ok=true}finally{scene.fog=fog;if(!ok){e[8]=p8;e[9]=p9;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();r.setRenderTarget(null)}}
 const C=r.properties.get(rt.texture).__webglTexture,Z=r.properties.get(rt.depthTexture).__webglTexture;if(!C||!Z)throw Error('bộ đệm chiều sâu');
 const P=new Float32Array(cam.projectionMatrix.elements),iP=new Float32Array(cam.projectionMatrixInverse.elements),V=new Float32Array(cam.matrixWorldInverse.elements),iV=new Float32Array(cam.matrixWorld.elements),M={P,iP,V,iV};
 e[8]=p8;e[9]=p9;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 gl.bindVertexArray(kho.vao);for(const k of [gl.DEPTH_TEST,gl.BLEND,gl.CULL_FACE,gl.SCISSOR_TEST,gl.STENCIL_TEST,gl.POLYGON_OFFSET_FILL])gl.disable(k);gl.colorMask(true,true,true,true);gl.depthMask(false);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.activeTexture(gl.TEXTURE0);
 if(!skyT){skyT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,skyT);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
 gl.bindTexture(gl.TEXTURE_2D,skyT);{const S=document.getElementById('sky');if(kho.sw===S.width&&kho.sh2===S.height&&!moi)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,S);else{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,S);kho.sw=S.width;kho.sh2=S.height}}
 const s=kho.sun,Sv=[0,1,2].map(i=>V[i]*s.x+V[i+4]*s.y+V[i+8]*s.z),f=fr%64,px=[1/W,1/H],pa=[2/W,2/H];
 if(nac<2){ve('ao',T.A,{...M,Z,px,S:Sv,fr:f,buoc:nac?6:10});ve('ssr',T.F,{...M,Z,C,fr:f,buoc:nac?16:30})}
 const aS=new Float32Array(56),aV=new Float32Array(56);let n=0;for(const b of [...bodies].filter(b=>!b.hidden&&b.role!=='fixed').sort((a,b)=>(a.x-me.x)**2+(a.z-me.z)**2-(b.x-me.x)**2-(b.z-me.z)**2).slice(0,14)){const o=id.get(b),q=[b.x,b.y||0,b.z];id.set(b,q);aS.set([q[0],q[1]+.8,q[2],max(.75,(b.r||.4)*1.7)],n*4);if(o)aV.set([q[0]-o[0],q[1]-o[1],q[2]-o[2],0].map(v=>max(-1,min(1,v))),n*4);n++}
 const m=[MAT[0],MAT[1],MAT[2]],ml=sqrt(m[0]**2+m[1]**2+m[2]**2);
 ve('ghep',T.G,{...M,C,Z,A:T.A,F:T.F,K:skyT,sun:m.map(v=>v/ml),eye:[iV[12],iV[13],iV[14]],pa,t,q:nac,sh:kho.shf,aS,nA:n});
 // bù rung lấy mẫu: vận tốc tính theo ma trận không rung
 const cu=cuVP&&!moi?cuVP:new Float32Array(VP.elements);const Vj=new Float32Array(cu);
 ve('toc',T.V,{...M,Z,cu:Vj,nayk:new Float32Array(VP.elements),aS,aV,nA:n,px});cuVP=new Float32Array(VP.elements);
 const a=T.Q[hi],b=T.Q[hi^=1];ve('taa',b,{X:T.G,Q:a,T:T.V,px,jit:[jx/W,jy/H].map(v=>-v),song:exp(-dt*14),giu:moi?0:.88});
 ve('sang',T.D[0],{C:b});for(let i=1;i<6;i++)ve('xuong',T.D[i],{X:T.D[i-1],px:[1/T.D[i-1].w,1/T.D[i-1].h]});for(let i=4;i>=1;i--){const a=i===4?T.D[5]:T.U[i+1];ve('len',T.U[i],{X:a,Y:T.D[i],px:[.5/a.w,.5/a.h],k:.6})}
 ve('thu',T.N,{X:T.G});const p1=T.P[hp],p2=T.P[hp^=1];ve('phoi',p2,{X:T.N,Q:p1,k:moi?1:min(1,dt*1.5)});ve('ket',null,{...M,Z,PH:p2,X:b,B1:T.U[1],B2:T.U[2],B3:T.U[4],T:T.V,px:[1/ow,1/oh],nhoe:nac||IT?0:min(1.1,.5*.0167/max(dt,.008)),hat:f,buoc:nac||IT?0:7});
 moi=false;gl.bindVertexArray(null);gl.depthMask(true);r.resetState();r.setRenderTarget(null);nhip(now);
}
let tr=0,de=0,to=0,ch=0,mo=0,thu=0,dau=0,nh=0,khoa=0,lanK=0;
function nhip(n){if(che==='on')return;const d=n-tr;tr=n;if(d<=0||d>300)return;de++;to+=d;if(to<1200)return;const b=to/de;de=to=0;if(n-mo<2200)return;
 if(thu){if(b<thu*.93){thu=0;dau=nac;if(nac>2)dead=true}else if(nac<3){nac++;W=0;mo=n;moi=true;return}else{thu=0;khoa=n+600000;nac=dau;W=0;mo=n;moi=true;return}}
 if(b>22.5&&n>khoa){if(++ch>=2){ch=0;mo=n;thu=b;dau=nac;nac++;W=0;moi=true}}else{ch=0;if(b<17.6&&nac>0&&!kho.len){if(++nh>=12){nh=0;kho.len=1;nac--;W=0;moi=true;mo=n}}else nh=0}}
function bo(r){hoan();if(kho.cho){kho.cho[0].position.copy(kho.cho[1]);kho.cho[0].updateMatrixWorld();r.shadowMap.needsUpdate=true;kho.E=null}if(kho.bong){kho.bong[0].opacity=kho.bong[1];kho.bong=null}try{r.resetState()}catch{}r.setRenderTarget(null)}
let nghe=false,lac=false;
window.Q38Low={get bong(){return kho.bong?kho.bong[0].opacity:null},get nac(){return nac},get dead(){return dead},get hong(){return hong},
 ve(r,scene,cam,t,bodies,me,K){
  if(!nghe){nghe=true;const c=r.domElement;c.addEventListener('webglcontextlost',()=>{lac=true});c.addEventListener('webglcontextrestored',()=>{lac=false;PR={};T={};skyT=null;cuVP=null;W=H=0;rt=null;moi=true;kho.E=null;hoan();kho.bong=null})}
  if(lac)return;
  if(nac>2&&!dead){if(!kho.nghi){kho.nghi=1;bo(r)}r.render(scene,cam);nhip(performance.now());return}if(kho.nghi){kho.nghi=0;kho.lai=1}
  if(!dead){try{render(r,scene,cam,t,bodies,me,K);return}catch(e){console.warn('Ánh sáng GPU:',e.message);hong++;dead=true}}
  if((kho.E||kho.bong)&&!kho.tra){kho.tra=1;bo(r)}r.render(scene,cam);
 }};
})();
