// Project a Fibonacci sphere and inclined satellite paths onto the portrait halo.
(() => {
  const canvas = document.querySelector('.orbit canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const points = Array.from({length: 920}, (_, i) => {
    const y = 1 - 2 * (i + .5) / 920;
    const r = Math.sqrt(1 - y*y);
    return [r*Math.cos(i*2.399963), y, r*Math.sin(i*2.399963)];
  });
  let yaw = 0, target = 0, visible = false, frame;
  const link = canvas.parentElement;
  link.addEventListener('pointermove', e => {
    const box = link.getBoundingClientRect();
    target = (e.clientX - box.left) / box.width - .5;
  });
  link.addEventListener('pointerleave', () => target = 0);
  function paint(time) {
    ctx.clearRect(-250,-250,500,500);
    yaw += (target-yaw)*.06;
    const angle = motion.matches ? 0 : time*.00014 + yaw;
    const c = Math.cos(angle), s = Math.sin(angle);
    for (const [x,y,z] of points) {
      const depth = z*c - x*s;
      const scale = 200 / (1 - depth*.14);
      ctx.fillStyle = depth > 0 ? '#84ffe8' : '#689dff';
      ctx.globalAlpha = .52 + depth*.38;
      const size = 1.8 + depth;
      ctx.fillRect((x*c+z*s)*scale, y*scale, size, size);
    }
    for (const [i,tilt] of [-.54,.48,1.42].entries()) {
      ctx.save();
      ctx.rotate(tilt);
      ctx.globalAlpha = .42;
      ctx.strokeStyle = i===1 ? '#acaaff' : '#78f6ef';
      ctx.beginPath();
      ctx.ellipse(0,0,234,137,0,0,2*Math.PI);
      ctx.stroke();
      const phase = angle*3 + i*2.1;
      ctx.translate(234*Math.cos(phase),137*Math.sin(phase));
      ctx.globalAlpha = 1;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#e2fffd';
      ctx.beginPath();
      ctx.arc(0,0,4+Math.sin(phase),0,2*Math.PI);
      ctx.fill();
      ctx.restore();
    }
  }
  function tick(time) {
    paint(time);
    if (visible && !motion.matches) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    tick(performance.now());
  }
  new ResizeObserver(() => {
    const size = Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));
    canvas.width = canvas.height = size;
    ctx.setTransform(size/500,0,0,size/500,size/2,size/2);
    sync();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  motion.addEventListener('change', sync);
})();
