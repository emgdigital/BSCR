"use client";

import { useEffect, useRef } from "react";

/**
 * Falling snow for the hero. It settles on any element marked data-snow
 * ("text" follows the letter shapes, "box" follows the top edge) and on the ground.
 * Brushing it knocks it off; swiping sideways over the ground rolls a snowball.
 */

type Surface = { el: HTMLElement; text: string; x: number; y: number; top: Float32Array; depth: Float32Array; max: number };
type Flake = { x: number; y: number; r: number; speed: number; sway: number; phase: number; alpha: number };
type Mover = { el: HTMLElement; kind: string; x: number; w: number; speed: number; dir: number; lift: number; vy: number; back: boolean };
type Clump = { x: number; y: number; vx: number; vy: number; r: number };

const NONE = -1;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function letterTops(el: HTMLElement, rect: DOMRect): Float32Array {
  const w = Math.ceil(rect.width);
  const h = Math.ceil(rect.height);
  const tops = new Float32Array(w).fill(NONE);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d", { willReadFrequently: true });
  if (!g || !w || !h) return tops;
  const css = getComputedStyle(el);
  g.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
  if ("letterSpacing" in g && css.letterSpacing !== "normal") g.letterSpacing = css.letterSpacing;
  const raw = el.textContent ?? "";
  const text = css.textTransform === "uppercase" ? raw.toUpperCase() : raw;
  const m = g.measureText(text);
  g.fillText(text, 0, (h - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent);
  const px = g.getImageData(0, 0, w, h).data;
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h * 0.6; y++) {
      if (px[(y * w + x) * 4 + 3] > 120) {
        tops[x] = y;
        break;
      }
    }
  }
  // Snow slides off steep strokes, so only the flatter tops collect it.
  return tops.map((top, x) => {
    const left = tops[Math.max(0, x - 2)];
    const right = tops[Math.min(w - 1, x + 2)];
    if (top === NONE || left === NONE || right === NONE) return top;
    return Math.abs(right - left) > 5 ? NONE : top;
  });
}

function boxTops(el: HTMLElement, rect: DOMRect): Float32Array {
  const w = Math.ceil(rect.width);
  const radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, rect.height / 2);
  return new Float32Array(w).map((_, x) => {
    const edge = Math.min(x, w - 1 - x);
    if (edge >= radius) return 0;
    const drop = radius - Math.sqrt(radius * radius - (radius - edge) ** 2);
    return drop > radius * 0.6 ? NONE : drop;
  });
}

function readSurface(el: HTMLElement, host: DOMRect, previous?: Surface): Surface {
  const isText = el.dataset.snow === "text";
  let rect = el.getBoundingClientRect();
  if (isText) {
    const range = document.createRange();
    range.selectNodeContents(el);
    rect = range.getBoundingClientRect();
  }
  const top = isText ? letterTops(el, rect) : boxTops(el, rect);
  const max = isText ? clamp(rect.height * 0.13, 4, 11) : 11;
  const old = previous?.depth;
  const depth = new Float32Array(top.length).map((_, i) => (old ? (old[i] ?? 0) : max * (0.35 + 0.15 * Math.sin(i * 0.09))));
  return { el, text: el.textContent ?? "", x: rect.left - host.left, y: rect.top - host.top, top, depth, max };
}

export default function SnowScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const g = canvas?.getContext("2d");
    if (!canvas || !host || !g) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let surfaces: Surface[] = [];
    let flakes: Flake[] = [];
    let clumps: Clump[] = [];
    let rest = new Float32Array(0);
    let ground = new Float32Array(0);
    let movers: Mover[] = [];
    let ledgeY = 0;
    let fringeRest = new Float32Array(0);
    let fringe = new Float32Array(0);
    let frame = 0;
    let last = 0;
    let pointerX: number | null = null;
    const ball = { active: false, held: false, x: 0, r: 0, v: 0, angle: 0, goal: 0, moved: 0, free: 0 };

    const readSurfaces = () => {
      const hostRect = host.getBoundingClientRect();
      const els = [...host.querySelectorAll<HTMLElement>("[data-snow]")];
      surfaces = els.map((el, i) => readSurface(el, hostRect, surfaces[i]));
    };

    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const base = 62;
      rest = new Float32Array(width + 1).map((_, x) => base + 2.5 * Math.sin(x * 0.008) + 1.5 * Math.sin(x * 0.021 + 1));
      ground = rest.slice();
      // Snow hanging from the navigation bar: a soft uneven rim with an icicle here and there.
      const ledge = document.querySelector("[data-snow-ledge]");
      ledgeY = ledge ? ledge.getBoundingClientRect().bottom - host.getBoundingClientRect().top : 0;
      fringeRest = new Float32Array(ledge ? width + 1 : 0).map((_, x) => 5 + 2 * Math.sin(x * 0.021) + 1.5 * Math.sin(x * 0.057 + 1));
      for (let x = 14; x < fringeRest.length; x += rand(26, 90)) {
        const at = Math.round(x);
        const long = rand(4, 11);
        const half = rand(7, 14);
        for (let i = Math.max(0, Math.ceil(at - half)); i <= Math.min(fringeRest.length - 1, at + half); i++) {
          fringeRest[i] += long * Math.cos(((i - at) / half) * (Math.PI / 2)) ** 2;
        }
      }
      fringe = fringeRest.slice();
      const count = Math.round(clamp((width * height) / 8500, 45, 160));
      flakes = Array.from({ length: count }, () => ({
        x: rand(0, width), y: rand(0, height), r: rand(1, 3), speed: rand(35, 100), sway: rand(0.4, 1.4), phase: rand(0, 6), alpha: rand(0.55, 1),
      }));
      const visible = [...host.querySelectorAll<HTMLElement>("[data-mover]")].filter((el) => el.offsetWidth > 0);
      movers = visible.map((el, i) => {
        const speed = Number(el.dataset.speed);
        const known = movers.find((m) => m.el === el);
        // The golden ratio spreads everyone out without a visible pattern.
        const x = known ? Math.min(known.x, width) : ((i * 0.618 + 0.1) % 1) * width;
        return { el, kind: el.dataset.mover ?? "walk", x, w: el.offsetWidth, speed: Math.abs(speed), dir: known?.dir ?? Math.sign(speed), lift: 0, vy: 0, back: "back" in el.dataset };
      });
      placeMovers(0);
      readSurfaces();
      if (still) draw(0);
    };

    const drop = (x: number, y: number, amount: number, force = 60) => {
      for (let i = 0; i < amount && clumps.length < 180; i++) {
        clumps.push({ x: x + rand(-9, 9), y, vx: rand(-force, force), vy: rand(-force, force * 0.4), r: rand(1.2, 3.6) });
      }
    };

    const brush = (x: number, y: number, fromX: number) => {
      if (fringe.length && y > ledgeY - 12 && y < ledgeY + 24) {
        let removed = 0;
        for (let i = Math.max(0, Math.floor(Math.min(x, fromX) - 9)); i < Math.min(fringe.length, Math.max(x, fromX) + 9); i++) {
          removed += fringe[i] * 0.85;
          fringe[i] *= 0.15;
        }
        if (removed > 20) drop(x, ledgeY + 6, Math.min(12, removed / 12), 40);
      }
      for (const s of surfaces) {
        const start = Math.max(0, Math.floor(Math.min(x, fromX) - s.x - 9));
        const end = Math.min(s.top.length, Math.ceil(Math.max(x, fromX) - s.x + 9));
        let removed = 0;
        for (let i = start; i < end; i++) {
          if (s.top[i] === NONE || Math.abs(y - s.y - s.top[i]) > 24) continue;
          removed += s.depth[i] * 0.85;
          s.depth[i] *= 0.15;
        }
        if (removed > 20) drop(x, s.y, Math.min(12, removed / 12));
      }
    };

    const carve = (x: number, radius: number, depth: number) => {
      const reach = Math.ceil(radius * 1.5);
      for (let i = Math.max(0, Math.floor(x - reach)); i <= Math.min(width, x + reach); i++) {
        const d = Math.abs(i - x) / radius;
        if (d < 1) ground[i] = Math.min(ground[i], rest[i] - depth * (1 - d * d));
      }
    };

    const groundAt = (x: number) => ground[clamp(Math.round(x), 0, width)] ?? 0;

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const previous = pointerX ?? x;
      pointerX = x;
      brush(x, y, previous);
      if (Math.abs(x - previous) < 1 || y > height || y < height - rest[0] - 70) return;
      if (!ball.active) {
        if (y < height - rest[0] - 12) return;
        Object.assign(ball, { active: true, x, r: 7, v: 0, angle: 0 });
      } else if (!ball.held && Math.abs(ball.x - x) > 160) return;
      Object.assign(ball, { held: true, goal: clamp(x, 0, width), moved: performance.now(), free: 0 });
    };
    const onEnd = () => {
      pointerX = null;
      ball.held = false;
    };

    const stepBall = (dt: number, now: number) => {
      if (!ball.active) return;
      if (ball.held && now - ball.moved > 400) ball.held = false;
      if (ball.held) {
        const wanted = clamp((ball.goal - ball.x) * 6, -900, 900);
        ball.v += (wanted - ball.v) * (1 - Math.exp(-dt * 9));
      } else {
        ball.free += dt;
        ball.v *= Math.exp(-dt * 0.8);
      }
      const move = ball.v * dt;
      ball.x += move;
      ball.r = Math.min(width >= 1024 ? 52 : 34, ball.r + Math.abs(move) * 0.013);
      ball.angle += move / ball.r;
      if (Math.abs(move) > 0.2) carve(ball.x, Math.max(10, ball.r * 0.8), 3 + ball.r * 0.14);
      const gone = ball.x < -80 || ball.x > width + 80;
      if (gone || (!ball.held && ball.free > 1.2 && Math.abs(ball.v) < 25)) {
        if (!gone) drop(ball.x, height - groundAt(ball.x) - ball.r, 12 + ball.r, 190);
        ball.active = false;
      }
    };

    /** Walkers cross the page and come back round; machines turn at the edges. */
    const placeMovers = (dt: number) => {
      for (const m of movers) {
        m.x += m.dir * m.speed * dt;
        if (m.kind === "walk") {
          if (m.x > width + m.w) m.x = -m.w;
          if (m.x < -m.w) m.x = width + m.w;
          const near = !m.back && ball.active && Math.abs(ball.x - m.x) < ball.r + m.w * 0.55;
          if (near && m.lift === 0 && Math.abs(ball.v) > 30) m.vy = rand(150, 230);
          m.vy -= 620 * dt;
          m.lift = Math.max(0, m.lift + m.vy * dt);
          if (m.lift === 0) m.vy = 0;
        } else {
          if (m.x > width - m.w / 2) m.dir = -1;
          if (m.x < m.w / 2) m.dir = 1;
          if (m.kind === "plow") carve(m.x + m.dir * m.w * 0.25, m.w * 0.36, 7);
        }
        // Back-row walkers follow the raised ridge behind, about half their own width higher.
        const floor = m.back ? 56 + m.w * 0.5 : m.kind === "walk" ? groundAt(m.x) - 2 : rest[0] - 12;
        m.el.style.transform = `translate(${m.x - m.w / 2}px, ${-(floor + m.lift)}px) scaleX(${m.dir})`;
      }
    };

    const stepSnow = (dt: number, t: number) => {
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.x += Math.sin(t * f.sway + f.phase) * 20 * dt;
        for (const s of surfaces) {
          const i = Math.floor(f.x - s.x);
          if (i < 0 || i >= s.top.length || s.top[i] === NONE) continue;
          const surfaceY = s.y + s.top[i] - s.depth[i];
          if (f.y < surfaceY || f.y > surfaceY + f.speed * dt + 3) continue;
          const spread = Math.ceil(f.r * 2.6);
          for (let j = -spread; j <= spread; j++) {
            if ((s.top[i + j] ?? NONE) !== NONE) s.depth[i + j] = Math.min(s.max, s.depth[i + j] + f.r * 0.8 * (1 - Math.abs(j) / (spread + 1)));
          }
          f.y = height + 10;
          break;
        }
        if (f.y > height - 20) {
          f.y = -6;
          f.x = rand(0, width);
        }
      }
      const refill = 1 - Math.exp(-dt * 0.12);
      for (let i = 0; i <= width; i++) ground[i] += (rest[i] - ground[i]) * refill;

      for (let i = 0; i < fringe.length; i++) fringe[i] += (fringeRest[i] - fringe[i]) * refill;

      for (const s of surfaces) {
        let covered = 0;
        const ease = 1 - Math.exp(-dt * 1.4);
        for (let i = 1; i < s.top.length - 1; i++) {
          if (s.top[i] === NONE) continue;
          const left = s.top[i - 1] === NONE ? 0 : s.depth[i - 1];
          const right = s.top[i + 1] === NONE ? 0 : s.depth[i + 1];
          s.depth[i] = Math.min(s.max, s.depth[i] + dt * 0.07);
          s.depth[i] += ((left + right) / 2 - s.depth[i]) * ease;
          if (s.depth[i] > s.max * 0.75) covered++;
        }
        // A heavy pile lets go of a lump now and then, so the text never gets buried.
        if (covered > s.top.length * 0.45 && Math.random() < dt * 0.3) {
          const at = Math.floor(rand(0, s.top.length));
          for (let i = Math.max(0, at - 26); i < Math.min(s.top.length, at + 26); i++) s.depth[i] *= 0.25;
          drop(s.x + at, s.y + 4, 9, 25);
        }
      }
      for (const c of clumps) {
        c.vy += 620 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
      }
      clumps = clumps.filter((c) => c.y < height - groundAt(c.x));
    };

    const drawPile = (s: Surface, offset: number, color: string) => {
      g.fillStyle = color;
      for (let i = 0; i < s.top.length; i++) {
        if (s.top[i] !== NONE && s.depth[i] > 0.4) g.fillRect(s.x + i, s.y + s.top[i] - s.depth[i] + offset, 1.2, s.depth[i] + 1.5);
      }
    };

    const drawBall = () => {
      const y = height - groundAt(ball.x) - ball.r * 0.72;
      const shade = g.createRadialGradient(ball.x - ball.r * 0.35, y - ball.r * 0.4, ball.r * 0.1, ball.x, y, ball.r);
      shade.addColorStop(0, "#ffffff");
      shade.addColorStop(0.65, "#ece7fb");
      shade.addColorStop(1, "#b9aedb");
      g.save();
      g.translate(ball.x, y);
      g.rotate(ball.angle);
      g.beginPath();
      for (let a = 0; a < 28; a++) {
        const angle = (a / 28) * Math.PI * 2;
        const r = ball.r * (1 + 0.035 * Math.sin(a * 2.3) + 0.025 * Math.cos(a * 5.1));
        g.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
      }
      g.closePath();
      g.rotate(-ball.angle);
      g.translate(-ball.x, -y);
      g.fillStyle = shade;
      g.fill();
      g.translate(ball.x, y);
      g.rotate(ball.angle);
      g.strokeStyle = "rgba(140,125,190,.55)";
      g.lineWidth = Math.max(1, ball.r * 0.05);
      g.lineCap = "round";
      for (const [r, a, len] of [[0.7, 0.3, 0.7], [0.45, 2.2, 0.9], [0.75, 3.6, 0.5], [0.3, 5, 1], [0.6, 5.3, 0.4]]) {
        g.beginPath();
        g.arc(0, 0, ball.r * r, a, a + len);
        g.stroke();
      }
      g.restore();
    };

    const draw = (t: number) => {
      g.clearRect(0, 0, width, height);
      for (const s of surfaces) {
        drawPile(s, 1.5, "#a99fd6");
        drawPile(s, 0, "#ffffff");
      }
      if (fringe.length) {
        for (const [offset, color] of [[1.5, "#a99fd6"], [0, "#ffffff"]] as const) {
          g.fillStyle = color;
          g.beginPath();
          g.moveTo(0, ledgeY - 1);
          for (let x = 0; x < fringe.length; x++) g.lineTo(x, ledgeY + fringe[x] + offset);
          g.lineTo(width, ledgeY - 1);
          g.fill();
        }
      }
      if (ball.active) drawBall();
      const fill = g.createLinearGradient(0, height - 80, 0, height);
      fill.addColorStop(0, "#ffffff");
      fill.addColorStop(1, "#cdc3ea");
      g.fillStyle = fill;
      g.beginPath();
      g.moveTo(0, height);
      for (let x = 0; x <= width; x += 2) g.lineTo(x, height - ground[x]);
      g.lineTo(width, height - ground[width]);
      g.lineTo(width, height);
      g.fill();
      g.fillStyle = "#ffffff";
      for (const c of clumps) {
        g.beginPath();
        g.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        g.fill();
      }
      for (const f of flakes) {
        g.globalAlpha = f.alpha;
        g.beginPath();
        g.arc(f.x + Math.sin(t + f.phase), f.y, f.r, 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (surfaces.some((s) => s.text !== s.el.textContent)) {
        const hostRect = host.getBoundingClientRect();
        // One number changing width can shift its neighbours, so refresh all counters.
        surfaces = surfaces.map((s) => (s.el.hasAttribute("data-counter") ? readSurface(s.el, hostRect, s) : s));
      }
      placeMovers(dt);
      stepBall(dt, now);
      stepSnow(dt, now / 1000);
      draw(now / 1000);
      frame = requestAnimationFrame(loop);
    };

    resize();
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) resize();
    });
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    if (!still) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onEnd);
      window.addEventListener("pointercancel", onEnd);
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 h-full w-full" />;
}
