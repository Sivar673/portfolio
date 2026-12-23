"use client";

import { useEffect, useRef } from "react";

const GAP = 28;
const RADIUS = 170;

/**
 * Telemetry dot grid that wakes up around the cursor, with a slow scan line.
 * Draws nothing animated under reduced motion; it still lights up where the
 * pointer is, since that only changes on input.
 */
export function HudField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let rgb = "56 224 255";
    let visible = true;
    let frame = 0;

    const readColour = () => {
      rgb = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || rgb;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const scan = reduced ? -1 : ((now / 7000) % 1) * (height + 200) - 100;
      const [r, g, b] = rgb.split(/\s+/);
      for (let y = GAP / 2; y < height; y += GAP) {
        const scanBoost = scan < 0 ? 0 : Math.max(0, 1 - Math.abs(y - scan) / 60) * 0.35;
        for (let x = GAP / 2; x < width; x += GAP) {
          let alpha = 0.1 + scanBoost;
          let px = x;
          let py = y;
          let size = 1;
          if (pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const dist = Math.hypot(dx, dy);
            if (dist < RADIUS) {
              const k = 1 - dist / RADIUS;
              alpha += k * 0.75;
              size += k * 1.2;
              px += dx * k * 0.12;
              py += dy * k * 0.12;
            }
          }
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(alpha, 0.9)})`;
          ctx.fillRect(px - size / 2, py - size / 2, size, size);
        }
      }
    };

    const loop = (now: number) => {
      if (visible) draw(now);
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active =
        pointer.x > -RADIUS && pointer.y > -RADIUS &&
        pointer.x < rect.width + RADIUS && pointer.y < rect.height + RADIUS;
      if (reduced) draw(performance.now());
    };
    const onLeave = () => {
      pointer.active = false;
      if (reduced) draw(performance.now());
    };

    readColour();
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const themeObserver = new MutationObserver(() => {
      readColour();
      draw(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    viewObserver.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    if (!reduced) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
