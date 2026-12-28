// U Nhi • Trăng giả / Tòa tháp. Engraved plates are shared across all cards and casts.
(() => {
  'use strict';
  const {PI,sin,cos,max,min,hypot}=Math, tau=PI*2;
  const ink='#260e1c',wine='#701534',red='#d6303a',fire='#ff6149',gold='#ffbd58',cream='#fff0ac';
  const cap=x=>min(1,max(0,x)), out=x=>1-(1-cap(x))**3;
  const plates=Object.create(null);
  function plate(key,w,h,k,paint){
    if(plates[key])return plates[key];
    const c=document.createElement('canvas');
    c.width=w*k;c.height=h*k;
    const g=c.getContext('2d');
    g.scale(k,k);g.translate(w/2,h/2);g.lineJoin=g.lineCap='round';
    paint(g);
    return plates[key]=c;
  }
  function stamp(g,a,x,y,w,h,angle=0){
    if(w<=0 || h<=0)return;
    g.save();g.translate(x,y);if(angle)g.rotate(angle);
    g.drawImage(a,-w/2,-h/2,w,h);g.restore();
  }
  function close(g,c,width){
    if(width){g.strokeStyle=c;g.lineWidth=width;g.stroke()}
    else {g.fillStyle=c;g.fill()}
  }
  function path(g,c,w,...xy){
    g.beginPath();g.moveTo(xy[0],xy[1]);
    for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);
    close(g,c,w);
  }
  function circ(g,x,y,r,c,w){
    g.beginPath();g.arc(x,y,r,0,tau);close(g,c,w);
  }
  function glint(g,x,y,s,c=cream){
    path(g,c,0,x-s,y,x-s*.17,y-.2*s,x,y-1.52*s,x+.17*s,y-.2*s,x+s,y,x+.17*s,y+.2*s,x,y+1.52*s,x-.17*s,y+.2*s);
  }
  function light(g,x,y,r){
    stamp(g,plate('glow',96,96,1,a=>{
      let q=a.createRadialGradient(0,0,0,0,0,48);
      q.addColorStop(0,'#ffd782e0');q.addColorStop(.22,'#ff6e48a8');
      q.addColorStop(.54,'#f32d3047');q.addColorStop(1,'#f32d3000');
      a.fillStyle=q;a.fillRect(-48,-48,96,96);
    }),x,y,r*2,r*2);
  }
  function moon(g){
    circ(g,0,0,8.4,'#33152c');
    circ(g,0,0,8.25,gold,.33);
    g.beginPath();g.moveTo(4,-7);
    g.bezierCurveTo(-8.6,-3.2,-2.2,9,7,3.4);
    g.bezierCurveTo(2,13,-12.2,6.1,-7.1,-3.7);
    g.quadraticCurveTo(-3.4,-10,4,-7);
    close(g,cream);
    for(let i=0;i<7;i++)path(g,'#bc5d20',.29,-6.95+.25*i,-1.3+i,-5.8+.45*i,-1.95+i);
    glint(g,3,-1,2.1,gold);glint(g,.2,2.3,.6);glint(g,5.9,-3.4,.64);
  }
  function tower(g){
    path(g,ink,0,-6,8,-4,-3,-5,-5,-5,-8,5,-8,5,-5,4,-3,6,8);
    path(g,gold,0,-4.6,7.4,-3,-4.9,3,-4.9,4.6,7.4);
    path(g,'#cc6629',0,1,7.4,1,-5,3,-5,4.6,7.4);
    path(g,cream,0,-4.8,-7.6,-3,-7.6,-3,-6,-1,-6,-1,-7.6,1,-7.6,1,-6,3,-6,3,-7.6,4.8,-7.6,4.8,-5,-4.8,-5);
    path(g,ink,.53,-4,-4.4,4,-4.4);
    for(let i=0;i<4;i++)path(g,'#a54c24',.21,-3.1-i*.27,-2.8+i*2.2,3.1+i*.27,-2.8+i*2.2);
    for(let j of [-1,1])path(g,ink,1,j*1.65,-2.4,j*1.65,-.8);
    path(g,ink,0,-1.32,7.5,-1.32,4.6,0,3,1.32,4.6,1.32,7.5);
    path(g,cream,0,7,-9,4.9,-1.2,7.4,-2.3,5.2,4.9,9,-3.9,6.6,-3);
  }
  function sun(g){
    for(let j=0;j<8;j++){
      const r=j%2?6.8:9.4;
      path(g,cream,0,0,0,-1.2,-2.65,0,-r);
      path(g,gold,0,0,0,1.2,-2.65,0,-r);
      g.rotate(PI/4);
    }
    circ(g,0,0,1.7,wine);glint(g,0,0,1.16);
  }
  function makeCard(n){
    return plate('card'+n,28,44,5,g=>{
      g.fillStyle=ink;g.fillRect(-14,-22,28,44);
      let q=g.createLinearGradient(-10,-22,8,22);
      q.addColorStop(0,'#a42335');q.addColorStop(.47,'#681026');q.addColorStop(1,'#b53528');
      g.fillStyle=q;g.fillRect(-12.9,-20.9,25.8,41.8);
      for(let j=0;j<19;j++)path(g,'#e956352f',.27,-12,-20+j*2,12,-16+j*2);
      for(let side=0;side<2;side++){
        g.strokeStyle=gold;g.lineWidth=.7;g.strokeRect(-12.4,-20.4,24.8,40.8);
        path(g,cream,.32,-10.9,0,-10.9,-14.9,-7,-18.9,7,-18.9,10.9,-14.9,10.9,0);
        for(let j of [-1,1]){
          glint(g,9.55*j,-17.6,1.58);
          g.beginPath();g.moveTo(0,-10.8);
          g.bezierCurveTo(13*j,-10.8,9*j,-18.4,5*j,-16.9);
          g.bezierCurveTo(2*j,-16.1,5*j,-13.1,6*j,-15.1);close(g,gold,.55);
          path(g,gold,.55,j,-12,j*3,-15,j*1.2,-17.5);
        }
        glint(g,0,-15.5,1.68);
        g.rotate(PI);
      }
      circ(g,0,0,9.82,gold,.42);circ(g,0,0,8.94,'#541326');
      for(let j=0;j<24;j++)circ(g,9.22*sin(j*PI/12),9.22*cos(j*PI/12),.18,cream);
      [sun,moon,tower][n](g);
    });
  }
  function card(g,x,y,scale,turn,design=0){
    const n=design===1?1:design===2?2:0;
    // Below 28 px the filigree would shimmer. Preserve the suit and gilt edge.
    const art=scale>=1?makeCard(n):plate('mini'+n,28,44,2,h=>{
      h.fillStyle=ink;h.fillRect(-14,-22,28,44);
      h.fillStyle='#92182a';h.fillRect(-13,-21,26,42);
      h.strokeStyle=gold;h.lineWidth=1.6;h.strokeRect(-12,-20,24,40);
      glint(h,0,-14,2.1);glint(h,0,14,2.1);
      h.scale(1.11,1.11);[sun,moon,tower][n](h);
    });
    stamp(g,art,x,y,28*scale,44*scale,turn);
  }
  function dial(g,rad){
    // Crimson tracery and gilt cuts are printed once, then tilted into the street.
    const a=plate('dial',320,320,1,h=>{
      circ(h,0,0,145,'#94172d29');
      for(let k of [145,141,126,116]){
        circ(h,0,0,k,ink,4);circ(h,0,0,k,k===145?cream:k===126?gold:fire,2);
      }
      for(let i=0;i<12;i++){
        path(h,gold,.98,0,-116,58,-100.5,100.46,-58);
        path(h,fire,1.65,0,-116,100.46,-58);
        glint(h,0,-134,5.6);
        for(let j=1;j<6;j++){
          const a=j*PI/36;
          path(h,gold,1,sin(a)*130,-cos(a)*130,sin(a)*137,-cos(a)*137);
        }
        h.rotate(PI/6);
      }
    });
    g.rotate(rad);stamp(g,a,0,0,320,320);
  }
  function seal(g,x,y,s,rot,tilt){
    g.save();g.translate(x,y);g.scale(s/145,tilt*s/145);
    dial(g,rot);g.restore();
  }
  function projectile(g,x,y,u,v,p,design,quiet){
    let d=u-x,h=v-y+8;
    const height=quiet?0:min(34,10+hypot(d,h)*.063);
    const X=x+d*p,Y=y-39+h*p-height*sin(PI*p);
    if(!quiet){
      for(let j=0;j<3;j++){
        const a=max(0,p-.34+j*.06),b=(a+p)*.5;
        g.beginPath();g.moveTo(x+d*a,y-39+h*a-height*sin(PI*a));
        g.quadraticCurveTo(x+d*b,y-39+h*b-height*sin(PI*b)+(j-1)*10,X,Y);
        close(g,[red,gold,cream][j],[3.3,1.6,.85][j]);
      }
    }
    light(g,X,Y,29);
    card(g,X,Y,.81,quiet?0:(d<0?-1:1)*(.43+p*PI*.74),design);
    if(p>.74)glint(g,X,Y,16*sin((p-.74)/.26*PI));
  }
  function cast(g,x,y,u,v,p,face,design,quiet){
    const open=quiet?1:out(p/.42),release=quiet?0:out((p-.53)/.47);
    for(let j=-2;j<3;j++){
      if(quiet&&Math.abs(j)===2)continue;
      let a=j*.58*open+.21*face;
      let X=x+face*9+sin(a)*67,Y=y-54-cos(a)*55;
      if(!j){
        X+=(u-X)*release;Y+=(v-67-Y)*release;
        light(g,X,Y,39);
      }
      card(g,X,Y,(j?.53:.88)*open*(j?1-release:1),a,j?(design+j+3)%3:design);
    }
  }
  function illusion(g,x,y,r,p,t,quiet){
    const k=quiet?1:out(p*5),turn=quiet?0:p*1.4;
    seal(g,x,y,r*k,turn,t);
    for(let j=0;j<5;j++){
      const a=tau*j/5+turn,X=x+r*cos(a)*k,Y=y+t*r*sin(a)*k;
      glint(g,X,Y,4,gold);
      if(!quiet)card(g,X,Y-14-5*sin(a+p*6),.56*k,.22*cos(a),1);
    }
    const Y=y-96+(1-k)*32;
    light(g,x,Y,56);
    const a=plate('moon',22,22,5,h=>{circ(h,0,0,9.9,wine);circ(h,0,0,9.45,gold,.45);moon(h)});
    stamp(g,a,x,Y,50*k,50*k,-.23+turn*.17);
    if(!quiet)for(let j of [-1,1]){
      const s=sin(PI*p);
      glint(g,x+j*(24+20*s),Y+8,6*s,gold);
      path(g,gold,.94,x+j*6,Y+25,x+j*12,Y+31,x+j*18,Y+25);
    }
  }
  function thread(g,x,y,u,v,p,quiet){
    const d=hypot(u-x,v-y);
    if(d<1)return;
    const a=quiet?0:sin(PI*p)*min(24,d*.22);
    g.save();g.translate(x,y-32);g.rotate(Math.atan2(v-y,u-x));
    for(const k of [-1,1]){
      g.beginPath();g.moveTo(0,0);
      g.bezierCurveTo(.21*d,k*a*2,.73*d,-k*a*2,d,0);
      close(g,k<0?red:fire,2.6);close(g,k<0?gold:cream,.82);
    }
    glint(g,d*(quiet?.5:p),0,5.1);
    g.restore();
  }
  function smash(g,x,y,r,age,t,quiet){
    const a=age/.38,k=cap((age-.38)/.68);
    const radius=r*(quiet?1:.45+.55*out(a));
    seal(g,x,y,radius,quiet?0:-.72*min(1,a),t);
    if(a<1){
      const fall=(1-a*a)*(quiet?60:242),Y=y-fall-62;
      if(!quiet)for(let i=-2;i<=2;i++){
        const X=x+i*15;
        path(g,i%2?fire:gold,1.8,X,Y-19,X,Y-62-27*sin(i*3.6+age*27));
      }
      light(g,x,Y,83);
      card(g,x,Y,2.76,0,2);
      return;
    }
    if(!quiet){
      let w=r*out(k*1.7);
      g.save();g.translate(x,y);g.scale(1,t);circ(g,0,0,w,cream,3*(1-k)+.2);g.restore();
      for(let i=0;i<14;i++){
        let q=i*2.39996,z=.64+.27*sin(i*4),X=x+w*cos(q)*z,Y=y+w*t*sin(q)*z-(32+16*(i%5))*sin(PI*k);
        if(i%3===0)card(g,X,Y,.67*(1-k),q+4*k,2);
        else glint(g,X,Y,(1-k)*8,i%2?cream:fire);
      }
    }
    const pulse=cap(1-k*2);
    if(pulse>0){
      light(g,x,y-9,88*pulse);
      if(!quiet)for(let side of [-1,1]){
        const s=side*pulse;
        path(g,cream,0,x,y-9,x+32*s,y-78*pulse,x+28*s,y-53*pulse,x+56*s,y-105*pulse,x+24*s,y-27*pulse,x+25*s,y-54*pulse);
      }
      glint(g,x,y-12,32*pulse);
    }
  }
  window.QTarotCard=card;
  window.QTarotFX=function(g,f,x,y,u,v,p,r,quiet){
    const t=typeof ID==='number'?ID:.555;
    switch(f.kind){
      case 'card':return projectile(g,x,y,u,v,p,f.draw||0,quiet);
      case 'spread':return cast(g,x,y,u,v,p,f.face||1,f.tower?2:1,quiet);
      case 'moon':return illusion(g,x,y,r||133,p,t,quiet);
      case 'thread':return thread(g,x,y,u,v,p,quiet);
      case 'tower':return smash(g,x,y,r||147,f.age??p*1.06,t,quiet);
    }
  };
})();
