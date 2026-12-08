import { useEffect, useRef } from "react";

/* =========================================================
   CONFIG
========================================================= */

const SHAPE_TYPES = ["circle", "square", "triangle"] as const;
type ShapeType = (typeof SHAPE_TYPES)[number];

const SHAPE_COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#22d3ee", "#f59e0b"];

// Blur applied to the whole background layer, in px.
// Lower = crisper shapes, higher = softer glow.
const BLUR_PX = 14;

// Roughly one shape per this many square px of viewport.
const AREA_PER_ITEM = 120000;

// Shape size range (half-width in px). Larger than before so shapes
// still read as distinct forms after the blur is applied.
const MIN_SIZE = 40;
const MAX_SIZE = 110;

// Cursor interaction.
const CURSOR_RADIUS = 160;
const CURSOR_STRENGTH = 2.2;
const MAX_PUSH_SPEED = 3.5;

// Baseline ambient drift so items are always moving.
const MIN_DRIFT_SPEED = 0.15;
const MAX_DRIFT_SPEED = 0.45;
const PUSH_FRICTION = 0.94;

const OPACITY_MULTIPLIER = { light: 0.75, dark: 1 };

/* =========================================================
   TYPES
========================================================= */

interface Item {
  x: number;
  y: number;
  driftVx: number;
  driftVy: number;
  pushVx: number;
  pushVy: number;
  size: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  shape: ShapeType;
  color: string;
}

/* =========================================================
   THEME DETECTION
========================================================= */

function getIsDark(): boolean {
  const root = document.documentElement;
  if (root.classList.contains("dark")) return true;
  if (root.classList.contains("light")) return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/* =========================================================
   SHAPE DRAWING
========================================================= */

function drawShape(
  ctx: CanvasRenderingContext2D,
  type: ShapeType,
  size: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.beginPath();

  switch (type) {
    case "circle":
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      break;
    case "square":
      ctx.rect(-size, -size, size * 2, size * 2);
      break;
    case "triangle":
      ctx.moveTo(0, -size);
      ctx.lineTo(size * 0.87, size * 0.5);
      ctx.lineTo(-size * 0.87, size * 0.5);
      ctx.closePath();
      break;
  }

  ctx.fill();
}

/* =========================================================
   COMPONENT
   Mount once at the app root.
========================================================= */

const BackgroundParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const itemsRef = useRef<Item[]>([]);
  const animationRef = useRef<number | undefined>(undefined);
  const dimsRef = useRef({ width: 0, height: 0 });
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const isDarkRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    isDarkRef.current = getIsDark();

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      dimsRef.current = { width, height };

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const randomDriftComponent = () => {
      const speed =
        MIN_DRIFT_SPEED + Math.random() * (MAX_DRIFT_SPEED - MIN_DRIFT_SPEED);
      return Math.random() < 0.5 ? -speed : speed;
    };

    const createItems = () => {
      const { width, height } = dimsRef.current;
      const count = Math.max(4, Math.floor((width * height) / AREA_PER_ITEM));

      const items: Item[] = [];

      for (let i = 0; i < count; i++) {
        items.push({
          x: Math.random() * width,
          y: Math.random() * height,
          driftVx: randomDriftComponent(),
          driftVy: randomDriftComponent(),
          pushVx: 0,
          pushVy: 0,
          size: MIN_SIZE + Math.random() * (MAX_SIZE - MIN_SIZE),
          opacity: Math.random() * 0.35 + 0.25,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          shape: SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)],
          color: SHAPE_COLORS[Math.floor(Math.random() * SHAPE_COLORS.length)],
        });
      }

      itemsRef.current = items;
    };

    const animate = () => {
      const { width, height } = dimsRef.current;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const themeMultiplier = isDarkRef.current
        ? OPACITY_MULTIPLIER.dark
        : OPACITY_MULTIPLIER.light;

      itemsRef.current.forEach((item) => {
        if (mouse.active) {
          const dx = item.x - mouse.x;
          const dy = item.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 0 && distance < CURSOR_RADIUS) {
            const force = (1 - distance / CURSOR_RADIUS) * CURSOR_STRENGTH;
            item.pushVx += (dx / distance) * force * 0.15;
            item.pushVy += (dy / distance) * force * 0.15;
          }
        }

        item.pushVx *= PUSH_FRICTION;
        item.pushVy *= PUSH_FRICTION;

        const pushSpeed = Math.sqrt(
          item.pushVx * item.pushVx + item.pushVy * item.pushVy
        );
        if (pushSpeed > MAX_PUSH_SPEED) {
          item.pushVx = (item.pushVx / pushSpeed) * MAX_PUSH_SPEED;
          item.pushVy = (item.pushVy / pushSpeed) * MAX_PUSH_SPEED;
        }

        item.x += item.driftVx + item.pushVx;
        item.y += item.driftVy + item.pushVy;

        if (item.x < 0 || item.x > width) {
          item.driftVx *= -1;
          item.pushVx *= -1;
          item.x = Math.max(0, Math.min(width, item.x));
        }
        if (item.y < 0 || item.y > height) {
          item.driftVy *= -1;
          item.pushVy *= -1;
          item.y = Math.max(0, Math.min(height, item.y));
        }

        item.rotation += item.rotationSpeed;

        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rotation);
        ctx.globalAlpha = item.opacity * themeMultiplier;
        drawShape(ctx, item.shape, item.size, item.color);
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    createItems();
    animate();

    const handleResize = () => {
      resizeCanvas();
      createItems();
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) {
        mouseRef.current = { x: touch.clientX, y: touch.clientY, active: true };
      }
    };

    const themeObserver = new MutationObserver(() => {
      isDarkRef.current = getIsDark();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleColorSchemeChange = () => {
      isDarkRef.current = getIsDark();
    };
    colorSchemeQuery.addEventListener("change", handleColorSchemeChange);

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", handleColorSchemeChange);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-[1]"
      style={{
        background: "transparent",
        filter: `blur(${BLUR_PX}px)`,
        willChange: "transform",
      }}
    />
  );
};

export default BackgroundParticles;