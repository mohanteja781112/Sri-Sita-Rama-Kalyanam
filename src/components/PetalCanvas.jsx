import { useEffect, useRef } from 'react';

const ROSE_PALETTES = [
  { outer: '#A31F3D', mid: '#D64F72', tip: '#F6BAC8' },
  { outer: '#B83354', mid: '#E2728C', tip: '#FBD5DD' },
  { outer: '#8F162C', mid: '#C43B58', tip: '#F09EB0' },
];

const MARIGOLD_PALETTES = [
  { deep: '#C94E08', main: '#F08819', hi: '#FFD157', center: '#9C3200' },
  { deep: '#D17F08', main: '#F5B524', hi: '#FFF09A', center: '#A85700' },
];

const MAX_PARTICLES = 135;

// Pre-render each floral motif ONCE to an offscreen canvas so the 60fps loop
// uses a single fast drawImage() call with zero per-frame gradient allocations.
function buildSpriteBank() {
  const makeCanvas = (size = 64) => {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    return c;
  };

  const rose = ROSE_PALETTES.map((pal) => {
    const c = makeCanvas(64);
    const ctx = c.getContext('2d');
    const s = 22;
    ctx.translate(32, 33);

    const grad = ctx.createLinearGradient(0, s * 0.9, 0, -s * 1.1);
    grad.addColorStop(0, pal.outer);
    grad.addColorStop(0.55, pal.mid);
    grad.addColorStop(1, pal.tip);

    ctx.beginPath();
    ctx.moveTo(0, s * 0.85);
    ctx.bezierCurveTo(-s * 1.05, s * 0.35, -s * 0.95, -s * 0.9, -s * 0.18, -s * 0.82);
    ctx.quadraticCurveTo(0, -s * 0.58, s * 0.18, -s * 0.82);
    ctx.bezierCurveTo(s * 0.95, -s * 0.9, s * 1.05, s * 0.35, 0, s * 0.85);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, s * 0.55);
    ctx.quadraticCurveTo(s * 0.06, -s * 0.05, 0, -s * 0.55);
    ctx.strokeStyle = 'rgba(255, 240, 244, 0.36)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    return c;
  });

  const marigold = MARIGOLD_PALETTES.map((pal) => {
    const c = makeCanvas(72);
    const ctx = c.getContext('2d');
    const s = 28;
    ctx.translate(36, 36);

    ctx.fillStyle = pal.deep;
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * s * 0.42, Math.sin(a) * s * 0.42, s * 0.46, s * 0.28, a, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = pal.main;
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 + 0.32;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * s * 0.32, Math.sin(a) * s * 0.32, s * 0.38, s * 0.24, a, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = pal.hi;
    for (let i = 0; i < 7; i += 1) {
      const a = (i / 7) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * s * 0.16, Math.sin(a) * s * 0.16, s * 0.24, s * 0.16, a, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(0, 0, s * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = pal.center;
    ctx.fill();

    return c;
  });

  const jasmine = (() => {
    const c = makeCanvas(64);
    const ctx = c.getContext('2d');
    const s = 26;
    ctx.translate(32, 32);

    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      const grad = ctx.createRadialGradient(0, -s * 0.2, 1, 0, -s * 0.48, s * 0.65);
      grad.addColorStop(0, '#FFF8E3');
      grad.addColorStop(0.55, '#FFFDF7');
      grad.addColorStop(1, '#EEDEC0');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-s * 0.34, -s * 0.22, -s * 0.3, -s * 0.85, 0, -s * 0.96);
      ctx.bezierCurveTo(s * 0.3, -s * 0.85, s * 0.34, -s * 0.22, 0, 0);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#E8B84B';
    ctx.fill();

    return c;
  })();

  const mote = (() => {
    const c = makeCanvas(40);
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(20, 20, 1, 20, 20, 19);
    grad.addColorStop(0, 'rgba(255, 245, 200, 0.95)');
    grad.addColorStop(0.45, 'rgba(240, 205, 110, 0.48)');
    grad.addColorStop(1, 'rgba(240, 205, 110, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 40, 40);
    return c;
  })();

  return { rose, marigold, jasmine: [jasmine], mote: [mote] };
}

function pickFlowerType(burst) {
  const r = Math.random();
  if (burst) {
    if (r < 0.42) return 'rose';
    if (r < 0.68) return 'marigold';
    if (r < 0.88) return 'jasmine';
    return 'mote';
  }
  if (r < 0.40) return 'rose';
  if (r < 0.56) return 'marigold';
  if (r < 0.72) return 'jasmine';
  return 'mote';
}

function createParticle(width, height, burst = false) {
  const kind = pickFlowerType(burst);
  const variantCount = kind === 'rose' ? 3 : kind === 'marigold' ? 2 : 1;

  // Rendered draw size (width/height in CSS px)
  const drawSize =
    kind === 'marigold'
      ? 24 + Math.random() * 16
      : kind === 'jasmine'
      ? 20 + Math.random() * 14
      : kind === 'rose'
      ? 22 + Math.random() * 16
      : 12 + Math.random() * 10;

  if (burst) {
    const fromTop = Math.random() < 0.78;
    const x = fromTop
      ? Math.random() * width
      : width * 0.5 + (Math.random() - 0.5) * width * 0.46;
    const y = fromTop
      ? -30 - Math.random() * 180
      : height * 0.35 + (Math.random() - 0.5) * height * 0.25;

    const angle = fromTop ? Math.PI * 0.5 + (Math.random() - 0.5) * 0.65 : Math.random() * Math.PI * 2;
    const speed = fromTop ? 26 + Math.random() * 44 : 42 + Math.random() * 78;

    return {
      kind,
      variant: Math.floor(Math.random() * variantCount),
      x,
      y,
      vx: Math.cos(angle) * speed * (fromTop ? 0.45 : 0.72),
      vy: fromTop ? 36 + Math.random() * 42 : Math.sin(angle) * speed * 0.55 - 55,
      gravity: kind === 'mote' ? 8 : 18 + Math.random() * 14,
      maxVy: kind === 'marigold' ? 112 : kind === 'mote' ? 42 : 94,
      size: drawSize * (kind === 'mote' ? 1 : 1.06),
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 1.1,
      tilt: Math.random() * Math.PI * 2,
      tiltSpeed: 1.0 + Math.random() * 1.1,
      swayAmp: 16 + Math.random() * 24,
      swayFreq: 0.75 + Math.random() * 0.85,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: kind === 'mote' ? 0.9 : 0.96,
      life: 0,
      maxLife: 5.5 + Math.random() * 3.8, // seconds
    };
  }

  return {
    kind,
    variant: Math.floor(Math.random() * variantCount),
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 14,
    vy: kind === 'mote' ? -(9 + Math.random() * 14) : 26 + Math.random() * 32,
    gravity: 0,
    maxVy: 80,
    size: drawSize,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.75,
    tilt: Math.random() * Math.PI * 2,
    tiltSpeed: 0.75 + Math.random() * 0.85,
    swayAmp: 14 + Math.random() * 18,
    swayFreq: 0.6 + Math.random() * 0.65,
    swayPhase: Math.random() * Math.PI * 2,
    alpha: kind === 'mote' ? 0.45 + Math.random() * 0.35 : 0.82 + Math.random() * 0.16,
    life: 0,
    maxLife: Infinity,
  };
}

export default function PetalCanvas({ burstKey = 0, ambientCount = 22, className = '' }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    const sprites = buildSpriteBank();

    let width = 0;
    let height = 0;
    let frameId = 0;

    const resize = () => {
      const maxDpr = window.innerWidth < 640 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particlesRef.current.length === 0) {
        const targetCount = width < 640 ? Math.min(ambientCount, 14) : ambientCount;
        particlesRef.current = Array.from({ length: targetCount }, () =>
          createParticle(width, height, false)
        );
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let elapsed = 0;
    let lastTime = performance.now();

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      let writeIdx = 0;

      for (let i = 0; i < list.length; i += 1) {
        const p = list[i];
        p.life += dt;
        p.vy = Math.min(p.maxVy, p.vy + p.gravity * dt);
        p.x += (p.vx + Math.sin(elapsed * p.swayFreq + p.swayPhase) * p.swayAmp) * dt;
        p.y += p.vy * dt;

        if (p.kind === 'rose') {
          // Keep heart-shaped rose petals upright with a gentle pendulum rock
          p.rotation = Math.sin(elapsed * p.swayFreq * 1.15 + p.swayPhase) * 0.34;
        } else {
          p.rotation += p.spin * dt;
        }
        p.tilt += p.tiltSpeed * dt;

        let alpha = p.alpha;
        if (p.maxLife !== Infinity) {
          p.vx *= Math.pow(0.65, dt);
          const progress = p.life / p.maxLife;
          if (progress >= 1 || p.y > height + 50) continue;
          const fade = progress > 0.72 ? (1 - progress) / 0.28 : 1;
          alpha = p.alpha * Math.max(0, fade);
        } else {
          if (p.y > height + 36) {
            p.y = -30;
            p.x = Math.random() * width;
          }
          if (p.y < -36 && p.vy < 0) {
            p.y = height + 30;
            p.x = Math.random() * width;
          }
          if (p.x > width + 36) p.x = -30;
          if (p.x < -36) p.x = width + 30;
        }

        const sprite = sprites[p.kind][p.variant];
        const half = p.size * 0.5;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind !== 'mote') {
          const flutter = Math.cos(p.tilt);
          const scaleX = p.kind === 'rose' ? 0.45 + 0.55 * Math.abs(flutter) : 0.74 + 0.26 * Math.abs(flutter);
          const scaleY = p.kind === 'marigold' ? 0.78 + 0.22 * Math.abs(Math.sin(p.tilt)) : 1;
          ctx.scale(scaleX, scaleY);
        }

        ctx.drawImage(sprite, -half, -half, p.size, p.size);
        ctx.restore();

        list[writeIdx] = p;
        writeIdx += 1;
      }

      list.length = writeIdx;
      ctx.globalAlpha = 1;
      frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [ambientCount]);

  useEffect(() => {
    if (!burstKey) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;

    const room = Math.max(0, MAX_PARTICLES - particlesRef.current.length);
    const count = Math.min(72, room);
    for (let i = 0; i < count; i += 1) {
      particlesRef.current.push(createParticle(width, height, true));
    }
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 w-full h-full ${className}`}
      style={{ willChange: 'transform' }}
      aria-hidden="true"
    />
  );
}
