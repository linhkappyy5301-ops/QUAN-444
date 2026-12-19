'use strict';

// Real game handlers, synthetic fingers. Register controls on the harness's
// pre-existing DOM nodes, and let the game own all movement and combat state.
const assert = require('node:assert/strict');
const boot = require('./harness.cjs');

function phone(width, height) {
  const visual = {}, listeners = {}, capture = {};
  const rect = { left:0, top:0, width, height, right:width, bottom:height };
  const { c, el, run, docListeners, pageEvents } = boot(444, (win, get) => {
    win.innerWidth=width; win.innerHeight=height;
    win.visualViewport = {
      width, height, scale:1, offsetLeft:0, offsetTop:0,
      addEventListener(type,fn) { (visual[type] ??= []).push(fn); }
    };
    const register = win.document.addEventListener;
    win.document.addEventListener = (type,fn,options) => {
      if (type.startsWith('pointer') && (options===true || options?.capture))
        (capture[type] ??= []).push(fn);
      else register(type,fn,options);
    };
    for (const id of ['viewport','game','u4','u4pad','u4attack','u4sup0','u4dash','u4run','q4skill0']) {
      const node = get(id);
      node.getBoundingClientRect = () => rect;
      node.addEventListener = (type,fn) => ((listeners[id] ??= {})[type] ??= []).push(fn);
      node.setPointerCapture = () => {};
    }
  });
  run(`
    u4Bind();
    $('story60').click(); $('pick3').click(); Q59Tap.start();
    assert(U4.touch && Q59Tap.active && mode==='play');
    const home = u4HomePoint($('u4pad').getBoundingClientRect());
    const radius = u4StickR();
    let taps = 0;
    u4Tap = () => { taps++ };
    const neutral = () => {
      assert.strictEqual(U4.stick.id,null);
      assert(!U4.stick.mag && !joy.x && !joy.y && !keys.attack);
      assert(!$('u4stick').classList.contains('on'));
      assert(!$('u4attack').classList.contains('pressed'));
    };
  `);
  const {x,y} = run('home'), r = run('radius');
  function emit(source,type,opts={}) {
    const e = {type, cancelable:true, preventDefault(){this.defaultPrevented=true;},
      stopPropagation(){this.stop=true;}, ...opts};
    for (const fn of source?.[type] || []) fn(e);
    return e;
  }
  function pointer(id,type,pointerId,clientX=x,clientY=y) {
    const fields = {target:el(id), pointerType:'touch', button:0, pointerId,clientX,clientY};
    if (emit(capture,type,fields).stop) return;
    const e = emit(listeners[id],type,fields);
    if (!e.stop) {
      emit(docListeners,type,fields);
      emit(pageEvents,type,fields);
    }
  }
  const pad = (type,id,dx=0,dy=0) => pointer('u4pad',type,id,x+r*dx,y+r*dy);
  const world = (type,id) => pointer('u4pad',type,id,width*.65,height*.45);

  // Screen direction must survive the isometric projection, even diagonally.
  for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]) {
    run('Q59Tap.regroup()');
    pad('pointerdown',1);
    pad('pointermove',1,dx,dy);
    const [sx,sy] = run(`(() => {
      const start={x:player.x,y:player.y};
      for(let i=0;i<6;i++)update(1/60);
      const [a,b]=u4W2S(start.x,start.y),[x,y]=u4W2S(player.x,player.y);
      return [x-a,y-b];
    })()`);
    assert(sx*dx+sy*dy>1 && Math.abs(sx*dy-sy*dx)<.1, 'screen direction '+[dx,dy]+' got '+[sx,sy]);
    pad('pointerup',1); run('neutral()');
  }

  // A world tap cannot block or steal a simultaneous steering finger.
  world('pointerdown',7); pad('pointerdown',8); pad('pointermove',8,1);
  world('pointerup',7);
  run('assert.equal(U4.stick.id,8); assert(joy.x>0 && !taps)');
  pointer('u4attack','pointerdown',9);
  pointer('u4attack','pointerdown',10);
  pointer('u4attack','pointercancel',10);
  run('assert(keys.attack && joy.x>0); update(.02); assert(player.attack>0)');
  pointer('q4skill0','pointerdown',11);
  run('assert(Q72Duo.hidden() && keys.attack && joy.x>0)');
  pointer('u4attack','lostpointercapture',9);
  run('assert(!keys.attack && joy.x>0)');
  pad('lostpointercapture',8); run('neutral()');
  world('pointerdown',12); world('pointerup',12);
  world('pointerdown',12); world('pointercancel',12);
  world('pointerdown',12); pad('pointermove',12); world('pointerup',12);
  run('assert.equal(taps,1)');

  // Pressing the visible thumb ring steers immediately. A drag past the edge
  // must not leave a long dead stretch when the thumb changes direction.
  pad('pointerdown',13,.55); run('assert(U4.stick.x>0 && joy.x>0)');
  pad('pointermove',13,4); pad('pointermove',13,2.8);
  run('assert(joy.x<=0)');
  pad('pointerup',13);
  pad('pointerdown',14); pad('pointerup',14);
  run('neutral(); assert.equal(taps,1)');

  // No update between a direction change and a dash. The first frame must
  // use the thumb direction, even when the previous facing was opposite.
  run('Q59Tap.regroup()');
  pad('pointerdown',15); pad('pointermove',15,-1);
  pointer('u4dash','pointerdown',16);
  run('assert(player.dash>0 && player.face===-1 && IX*player.dx+IY*player.dy<-.99)');
  pointer('u4dash','pointerup',16); pad('pointerup',15);
  run('neutral(); Q59Tap.regroup()');

  pointer('u4sup0','pointerdown',17); pointer('u4sup0','pointercancel',17);
  pointer('u4sup0','pointerup',17);
  pointer('u4sup0','pointerdown',18); pointer('u4sup0','pointermove',18,-80,-80);
  pointer('u4sup0','pointerup',18);
  run('assert(!summons.length)');
  const combo = () => {
    pad('pointerdown',21); pad('pointermove',21,0,-1);
    pointer('u4attack','pointerdown',22);
    run('assert(keys.attack && joy.y<0)');
  };
  combo();
  pointer('game','pointerup',21);
  run('assert(keys.attack && !joy.y)');
  pointer('game','pointerup',22); run('neutral()');
  combo(); pad('pointercancel',21); run('assert(keys.attack && !joy.y)');
  pointer('u4attack','pointercancel',22); run('neutral()');
  combo(); pointer('game','pointercancel',22);
  run('assert(!keys.attack && joy.y<0)');
  pad('pointerup',21); run('neutral()');

  const pinch = () => emit(docListeners,'touchmove',{touches:[{},{}]}).defaultPrevented;
  assert(!emit(docListeners,'touchmove',{touches:[{}]}).defaultPrevented);
  assert(pinch());
  combo(); c.visualViewport.scale=2; emit(visual,'resize');
  run('neutral()'); assert(!pinch());
  c.visualViewport.scale=1; emit(visual,'resize');
  for (const interrupt of ['orientationchange','pagehide','visibilitychange','blur']) {
    combo();
    if (interrupt==='visibilitychange') {
      c.document.hidden=true; emit(docListeners,interrupt);
      c.document.hidden=false; emit(docListeners,interrupt);
    } else emit(pageEvents,interrupt);
    run('neutral(); if(mode==="pause") play()');
  }
  combo(); pointer('u4run','pointerdown',23);
  run(`
    assert($('u4run').classList.contains('arming'));
    clearKeys(); neutral();
    assert(!$('u4run').classList.contains('arming'));
  `);
}

phone(390,844);
phone(844,390);
console.log('PASS mobile steering, simultaneous combat, pointer ownership, cancellations, zoom and interruptions');
