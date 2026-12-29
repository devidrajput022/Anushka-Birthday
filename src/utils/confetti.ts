/**
 * Lightweight, silky-smooth Canvas confetti burst with hearts, ribbons, and gold foil.
 */

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  shape: 'rect' | 'circle' | 'heart' | 'ribbon';
  wobble: number;
  wobbleSpeed: number;
  opacity: number;
  life: number;
  maxLife: number;
}

const PALETTE = [
  '#f071a8', // soft rose pink
  '#f7a8c9', // blush pink
  '#b58ef0', // lavender
  '#d4bbf9', // pale lilac
  '#e8c56b', // warm gold
  '#f4dc95', // champagne gold
  '#ffcadf', // petal pink
  '#d94f8a', // deep rose
];

let canvasEl: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let pieces: ConfettiPiece[] = [];
let rafId: number | null = null;

function ensureCanvas() {
  if (!canvasEl) {
    canvasEl = document.createElement('canvas');
    canvasEl.setAttribute('aria-hidden', 'true');
    canvasEl.style.position = 'fixed';
    canvasEl.style.inset = '0';
    canvasEl.style.width = '100%';
    canvasEl.style.height = '100%';
    canvasEl.style.pointerEvents = 'none';
    canvasEl.style.zIndex = '9999';
    document.body.appendChild(canvasEl);
    ctx = canvasEl.getContext('2d');
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvasEl.width !== w * dpr || canvasEl.height !== h * dpr) {
    canvasEl.width = w * dpr;
    canvasEl.height = h * dpr;
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
}

function drawHeart(context: CanvasRenderingContext2D, size: number) {
  const s = size * 0.6;
  context.beginPath();
  context.moveTo(0, s * 0.35);
  context.bezierCurveTo(s * 0.9, -s * 0.45, s * 1.4, s * 0.55, 0, s * 1.25);
  context.bezierCurveTo(-s * 1.4, s * 0.55, -s * 0.9, -s * 0.45, 0, s * 0.35);
  context.closePath();
  context.fill();
}

function step() {
  if (!ctx || !canvasEl) return;

  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  const nextPieces: ConfettiPiece[] = [];

  for (const p of pieces) {
    p.life += 1;
    if (p.life >= p.maxLife || p.y > h + 80) continue;

    p.vy += 0.19; // gentle gravity
    p.vx *= 0.988; // air drag
    p.vy *= 0.992;
    p.wobble += p.wobbleSpeed;
    p.x += p.vx + Math.sin(p.wobble) * 1.1;
    p.y += p.vy;
    p.rotation += p.rotationSpeed;

    const fadeStart = p.maxLife * 0.68;
    const alpha =
      p.life > fadeStart ? Math.max(0, 1 - (p.life - fadeStart) / (p.maxLife - fadeStart)) : 1;

    ctx.save();
    ctx.globalAlpha = p.opacity * alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;

    if (p.shape === 'rect') {
      ctx.fillRect(-p.size * 0.55, -p.size * 0.32, p.size * 1.1, p.size * 0.64);
    } else if (p.shape === 'ribbon') {
      ctx.fillRect(-p.size * 0.25, -p.size * 0.9, p.size * 0.5, p.size * 1.8);
    } else if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
      ctx.fill();
    } else {
      drawHeart(ctx, p.size);
    }

    ctx.restore();
    nextPieces.push(p);
  }

  pieces = nextPieces;

  if (pieces.length > 0) {
    rafId = window.requestAnimationFrame(step);
  } else {
    rafId = null;
    if (ctx) ctx.clearRect(0, 0, w, h);
  }
}

export function launchConfetti(options?: {
  count?: number;
  originX?: number;
  originY?: number;
  spread?: number;
  power?: number;
}) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  ensureCanvas();
  const w = window.innerWidth;
  const h = window.innerHeight;
  const count = options?.count ?? 95;
  const ox = (options?.originX ?? 0.5) * w;
  const oy = (options?.originY ?? 0.48) * h;
  const spread = options?.spread ?? 1.15;
  const power = options?.power ?? 12.5;

  const shapes: ConfettiPiece['shape'][] = ['rect', 'ribbon', 'heart', 'circle', 'rect'];

  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * spread;
    const speed = power * (0.45 + Math.random() * 0.85);
    pieces.push({
      x: ox + (Math.random() - 0.5) * 40,
      y: oy + (Math.random() - 0.5) * 24,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.5,
      size: 6 + Math.random() * 6.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.16,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.06 + Math.random() * 0.08,
      opacity: 0.88 + Math.random() * 0.12,
      life: 0,
      maxLife: 130 + Math.floor(Math.random() * 90),
    });
  }

  if (rafId === null) {
    rafId = window.requestAnimationFrame(step);
  }
}

export function launchCelebrationBurst() {
  launchConfetti({ count: 70, originX: 0.5, originY: 0.52, spread: 1.35, power: 13 });
  window.setTimeout(() => {
    launchConfetti({ count: 42, originX: 0.22, originY: 0.42, spread: 0.9, power: 11.5 });
    launchConfetti({ count: 42, originX: 0.78, originY: 0.42, spread: 0.9, power: 11.5 });
  }, 220);
}
