// QUẬN 444 review-only motion helpers. No game/UI dependencies.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Q444MotionPreview = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const frameDurations = Object.freeze([115, 90, 95, 85, 115, 90, 145, 150]);
  const frameTotal = frameDurations.reduce((a,b) => a+b, 0);
  const poses = Object.freeze(['Thủ thế', 'Bước tới', 'Jab', 'Thu tay', 'Đấm thẳng', 'Giữ đòn', 'Uppercut', 'Về thủ thế']);
  const scenes = Object.freeze([
    { id: 'hem-dem', src: 'exploration/01-hem-dem.png', title: 'Vào hẻm đêm', ms: 8500 },
    { id: 'cong-ngam-b3', src: 'exploration/02-cong-ngam-b3.png', title: 'Dấu vết ở cống ngầm B3', ms: 9000 }
  ]);
  function frameAt(ms) {
    if (!Number.isFinite(ms)) return 0;
    let t = ((ms % frameTotal) + frameTotal) % frameTotal;
    for (let i=0;i<frameDurations.length;i++) {
      if (t < frameDurations[i]) return i;
      t -= frameDurations[i];
    }
    return 0;
  }
  function spriteSource(i) {
    if (!Number.isInteger(i) || i < 0 || i > 7) throw new RangeError('Invalid sprite frame');
    return { x: (i%4)*384, y: Math.floor(i/4)*512, w:384, h:512, baseline: i < 4 ? 454 : 451 };
  }
  // Use one common scale for all frames. Align measured soles with the selected
  // screen baseline without modifying/re-exporting the candidate source PNG.
  function drawSprite(ctx, image, frame, { x, y, height=260, facing=1 }) {
    const src = spriteSource(frame);
    const s = height/413;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(x,y);
    ctx.scale(facing < 0 ? -1 : 1,1);
    ctx.drawImage(image,src.x,src.y,src.w,src.h,-src.w*s/2,-src.baseline*s,src.w*s,src.h*s);
    ctx.restore();
  }
  // Slow, reversible camera drift using the original flat illustration.
  // This is not skeletal/character animation; illustrations have no layers.
  function cameraAt(ms, duration) {
    const safe = Number.isFinite(ms) ? Math.max(0,ms) : 0;
    const length = Number.isFinite(duration) && duration > 0 ? duration : 8500;
    const t = (safe % (2*length))/length;
    const phase = t <= 1 ? t : 2-t;
    const easing = phase*phase*(3-2*phase);
    return { zoom:1+0.045*easing, pan:0.4+0.2*easing };
  }
  function drawScene(ctx, image, width, height, ms, duration, reduced=false) {
    const cam = reduced ? { zoom:1, pan:0.5 } : cameraAt(ms,duration);
    const cover = Math.max(width/image.width, height/image.height)*cam.zoom;
    const w=image.width*cover, h=image.height*cover;
    const x=(width-w)*cam.pan, y=(height-h)*0.5;
    ctx.save();
    ctx.imageSmoothingEnabled=true;
    ctx.drawImage(image,x,y,w,h);
    ctx.restore();
  }
  return { frameDurations, frameTotal, poses, scenes, frameAt, spriteSource, drawSprite, cameraAt, drawScene };
});
