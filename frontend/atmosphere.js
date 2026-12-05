(() => {
  const hero = document.querySelector('.hero');
  const canvas = hero.querySelector('canvas');
  const context = canvas.getContext('2d');
  const artwork = hero.querySelector('.visual-tilt');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!context) return;

  const gridSize = 64;
  const particles = Array.from({ length: 36 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 0.6 + Math.random() * 1.2,
    phase: Math.random() * Math.PI * 2,
  }));
  const pulses = [
    { lane: 0.34, speed: 44, offset: 0.15 },
    { lane: 0.64, speed: 55, offset: 0.61 },
    { lane: 0.80, speed: 39, offset: 0.81 },
  ];
  let width;
  let height;
  let frame = 0;
  let inView = false;
  const pointer = { x: 0, y: 0 };
  const position = { x: 0, y: 0 };

  function draw(time, still = false) {
    context.clearRect(0, 0, width, height);
    const seconds = time / 1000;
    for (const particle of particles) {
      const x = width * (0.29 + particle.x * 0.71) + position.x * 0.6;
      const y = height * particle.y + Math.sin(seconds * 0.32 + particle.phase) * 13;
      const opacity = 0.13 + (Math.sin(seconds * 0.8 + particle.phase) + 1) * 0.16;
      context.fillStyle = `rgba(162, 214, 255, ${opacity})`;
      context.beginPath();
      context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fill();
    }
    if (still) return;

    const gridOrigin = ((height - gridSize) / 2) % gridSize;
    for (const pulse of pulses) {
      const row = Math.round((height * pulse.lane - gridOrigin) / gridSize);
      const y = gridOrigin + row * gridSize;
      const stageWidth = width * 0.78;
      const x = width * 0.27 - 84 + (seconds * pulse.speed + pulse.offset * stageWidth) % stageWidth;
      const gradient = context.createLinearGradient(x, y, x + 78, y);
      gradient.addColorStop(0, 'transparent');
      gradient.addColorStop(0.78, '#83bfff78');
      gradient.addColorStop(1, 'transparent');
      context.fillStyle = gradient;
      context.fillRect(x, y, 78, 1.4);
    }
  }

  function animate(time) {
    position.x += (pointer.x - position.x) * 0.06;
    position.y += (pointer.y - position.y) * 0.06;
    artwork.style.setProperty('--art-x', `${position.x.toFixed(2)}px`);
    artwork.style.setProperty('--art-y', `${position.y.toFixed(2)}px`);
    draw(time);
    frame = requestAnimationFrame(animate);
  }

  function syncMotion() {
    cancelAnimationFrame(frame);
    if (reduceMotion.matches) {
      artwork.style.removeProperty('--art-x');
      artwork.style.removeProperty('--art-y');
      position.x = 0;
      position.y = 0;
      draw(0, true);
    } else if (inView && !document.hidden) {
      frame = requestAnimationFrame(animate);
    }
  }

  function resize() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw(0, true);
  }

  hero.addEventListener('pointermove', (event) => {
    if (reduceMotion.matches || event.pointerType !== 'mouse') return;
    const bounds = hero.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / width - 0.5) * 37;
    pointer.y = ((event.clientY - bounds.top) / height - 0.5) * 30;
  });
  hero.addEventListener('pointerleave', () => {
    pointer.x = 0;
    pointer.y = 0;
  });
  reduceMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncMotion();
  }).observe(hero);
  resize();
})();
