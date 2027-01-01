"use client";

import { useEffect, useRef } from "react";

type Mark = {
  x: number;
  y: number;
  glyph: string;
  color: string;
  size: number;
  alpha: number;
};

const GLYPHS = [".", ":", "-", "+", "/", "\\", "*"];
const EARTH_X = 0.16;
const MARS_X = 0.84;
const PLANET_Y = 0.78;
const MARS_SCALE = 0.92;

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function isDark() {
  return document.documentElement.classList.contains("dark");
}

function planetMarks(
  cx: number,
  cy: number,
  radius: number,
  colors: string[],
  seed: number,
  land: (nx: number, ny: number) => boolean,
): Mark[] {
  const marks: Mark[] = [];
  const step = Math.max(2.4, radius / 16);
  let i = 0;
  for (let y = -radius; y <= radius; y += step) {
    for (let x = -radius; x <= radius; x += step * 0.72) {
      const nx = x / radius;
      const ny = y / radius;
      if (nx * nx + ny * ny > 0.92) continue;
      const n = seed + i;
      i += 1;
      if (hash(n) < 0.18) continue;
      const shade = land(nx, ny) ? 0 : hash(n + 3) > 0.55 ? 1 : 2;
      marks.push({
        x: cx + x + (hash(n + 8) - 0.5) * 1.2,
        y: cy + y + (hash(n + 9) - 0.5) * 1.2,
        glyph: GLYPHS[Math.floor(hash(n + 4) * GLYPHS.length)],
        color: colors[shade],
        size: step * (0.85 + hash(n + 5) * 0.35),
        alpha: 0.55 + hash(n + 6) * 0.4,
      });
    }
  }
  return marks;
}

function smoothStep(t: number) {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

function drawStarship(
  ctx: CanvasRenderingContext2D,
  ink: string,
  shade: string,
  thrust: number,
  flicker: boolean,
) {
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineWidth = 1.3;

  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.quadraticCurveTo(7, -16, 6.5, -8);
  ctx.lineTo(6.5, 14);
  ctx.lineTo(-6.5, 14);
  ctx.lineTo(-6.5, -8);
  ctx.quadraticCurveTo(-7, -16, 0, -28);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-6.5, -14);
  ctx.lineTo(-13, -11);
  ctx.lineTo(-12, -6);
  ctx.lineTo(-6.5, -7);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(6.5, -14);
  ctx.lineTo(13, -11);
  ctx.lineTo(12, -6);
  ctx.lineTo(6.5, -7);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-6.5, 4);
  ctx.lineTo(-14, 10);
  ctx.lineTo(-13, 16);
  ctx.lineTo(-6.5, 13);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(6.5, 4);
  ctx.lineTo(14, 10);
  ctx.lineTo(13, 16);
  ctx.lineTo(6.5, 13);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = shade;
  ctx.fillRect(-5.5, 14, 11, 4);

  if (thrust > 0) {
    ctx.fillStyle = flicker ? "#e36b2c" : "#f0a15a";
    ctx.beginPath();
    ctx.moveTo(-3.5, 18);
    ctx.lineTo(0, 18 + thrust * (flicker ? 12 : 8));
    ctx.lineTo(3.5, 18);
    ctx.fill();
  }
}

export function MarsTransfer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let radius = 0;
    let scale = 1;
    let earth: Mark[] = [];
    let mars: Mark[] = [];
    let stars: Mark[] = [];
    const started = performance.now();

    const rebuild = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const dark = isDark();
      radius = Math.min(54, height * 0.21, width * 0.09);
      scale = Math.max(0.85, Math.min(1.15, width / 980));
      earth = planetMarks(
        width * EARTH_X,
        height * PLANET_Y,
        radius,
        dark ? ["#8fd0ea", "#4f9ec4", "#d7f3ff"] : ["#1c6f9c", "#3d97c4", "#0e4d73"],
        11,
        (nx, ny) => ny > -0.15 && ny < 0.35 && nx > -0.45 && nx < 0.2,
      );
      mars = planetMarks(
        width * MARS_X,
        height * PLANET_Y,
        radius * MARS_SCALE,
        dark ? ["#f0b089", "#d27a55", "#ffd7c2"] : ["#c4623a", "#e08a58", "#8d3b24"],
        29,
        (nx, ny) => Math.hypot(nx - 0.15, ny + 0.05) < 0.28,
      );
      stars = Array.from({ length: Math.round(width / 28) }, (_, i) => ({
        x: hash(i + 2) * width,
        y: hash(i + 40) * height * 0.55,
        glyph: hash(i + 7) > 0.8 ? "+" : ".",
        color: dark ? "#d5e7f5" : "#6d8aa0",
        size: 8 + hash(i + 1) * 3,
        alpha: 0.35 + hash(i + 3) * 0.45,
      }));
    };

    const paintMarks = (marks: Mark[]) => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const mark of marks) {
        ctx.globalAlpha = mark.alpha;
        ctx.fillStyle = mark.color;
        ctx.font = `${mark.size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.fillText(mark.glyph, mark.x, mark.y);
      }
      ctx.globalAlpha = 1;
    };

    const flightPoint = (t: number) => {
      // The engine is 18 units below the pivot; the flame extends to 30.
      const launchY = height * PLANET_Y - radius - 18 * scale;
      const rise = Math.min(height * 0.42, launchY - 30 * scale - 4);
      const drop = radius * (1 - MARS_SCALE);
      const span = width * (MARS_X - EARTH_X);
      const sin = Math.sin(Math.PI * t);
      const cos = Math.cos(Math.PI * t);
      const across = (1 - cos) / 2;

      // A half ellipse gives vertical endpoints. Its tangent drives the nose.
      return {
        x: width * EARTH_X + span * across,
        y: launchY + drop * across - rise * sin,
        dx: (span * sin) / 2,
        dy: (drop * sin) / 2 - rise * cos,
        altitude: rise * sin,
      };
    };

    const draw = (now: number) => {
      const dark = isDark();
      ctx.clearRect(0, 0, width, height);

      const cycle = 9000;
      const hold = 1600;
      const elapsed = (now - started) % (cycle + hold);
      const t = reduced.matches ? 1 : smoothStep(elapsed / cycle);

      paintMarks(stars);
      paintMarks(earth);
      paintMarks(mars);

      const trail = dark ? "#ffffff" : "#000000";
      ctx.strokeStyle = trail;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      const steps = 90;
      const drawn = Math.max(1, Math.ceil(t * steps));
      ctx.beginPath();
      for (let i = 0; i <= drawn; i += 1) {
        const p = flightPoint(Math.min(t, i / steps));
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      const pose = flightPoint(t);
      // Pitch back to vertical for the final powered descent.
      const landing = smoothStep((t - 0.76) / 0.2);
      ctx.save();
      ctx.translate(pose.x, pose.y);
      ctx.rotate(Math.atan2(pose.dx, -pose.dy) * (1 - landing));
      ctx.scale(scale, scale);
      drawStarship(
        ctx,
        dark ? "#f4f4f4" : "#171717",
        dark ? "#bdbdbd" : "#4a4a4a",
        t === 1 ? 0 : Math.min(1, pose.altitude / (12 * scale)),
        Math.sin(now / 70) > 0,
      );
      ctx.restore();

      frame = window.requestAnimationFrame(draw);
    };

    const onTheme = () => rebuild();
    const themeObserver = new MutationObserver(onTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const resize = new ResizeObserver(() => rebuild());
    resize.observe(canvas);
    rebuild();
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resize.disconnect();
    };
  }, []);

  return (
    <figure className="relative h-[28vh] min-h-44 w-full shrink-0">
      <figcaption className="sr-only">
        A Starship leaving round Earth and landing on round Mars, with the
        orbital path drawn as a trail.
      </figcaption>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </figure>
  );
}
