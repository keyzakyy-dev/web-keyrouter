"use client";

// Decorative provider galaxy for the home and features heroes, re-creating the
// conveyor on getartcraft.com in plain DOM:
//
// - Cards ride six Archimedean spiral arms. They are born in a tiny pocket at
//   the centre, travel outward past the viewport edges, then respawn.
// - A single progress value drives everything: idle time + scroll scrub.
// - The whole field spins slowly, every card wobbles on its own phase in the
//   arm's tangent/radial basis, and grows as it travels outward.
// - A radial wave reveals the field from the centre out; the card sizes are
//   capped by the nearest neighbour so tiles never overlap.
//
// Positions are computed on the client only and the tiles start hidden, so
// there is no server/client mismatch and no pile-up before hydration.
import { useEffect, useRef } from "react";

const IMAGES = [
  "anthropic",
  "openai",
  "kimi",
  "deepseek",
  "glm",
  "gemini",
  "xai",
  "mistral",
  "groq",
  "openrouter",
  "qwen",
  "copilot",
];

// Layout, mirroring ArtCraft's galaxyLayout defaults.
const ARMS = 6;
const TURNS = 1.05; // thetaMax, in revolutions — sets the spiral pitch
const R_MAX_FRAC = 0.7; // track pitch as a fraction of the half-diagonal
const BIRTH_FRAC = 0.08; // birth radius as a fraction of thetaMax
const CARD_H_FRAC = 0.13; // card height cap as a fraction of the viewport height
const ARM_JITTER = 0.76; // de-syncs the arms so cards don't arrive in rings
const DENSITY = 0.82; // card size cap vs. the nearest-neighbour gap
const INNER_CAP = 0.45; // cards are 45% of full size at birth

// Motion, mirroring ArtCraft's galaxyMotion defaults.
const IDLE_SPEED = 0.57 / 60; // journeys per second (~105s per journey)
const SCRUB_PER_PX = 0.2 / 1000; // journeys advanced per 1000px scrolled
const SPIN = (-50 * Math.PI) / 180 / 60; // radians per second
const WOBBLE_PX = 6;
const WOBBLE_HZ = 0.25;
const INTRO_SEC = 4;
const WAVE_LAG = 0.4;
const WAVE_BAND = 220;
const ROLL_CHUNK = 0.12; // journey fraction cards slide during the reveal
const BURST_X = 3; // initial conveyor speed multiplier
const BURST_SEC = 2.5;

// Keep-out pocket around the copy, mirroring ArtCraft's galaxyLook defaults.
const KEEP_PAD = 8;
const KEEP_BAND = 40;
const KEEP_SCALE = 0.7;
const BIRTH_FADE = 0.15; // journey fraction over which cards fade in

// Arm guide ribbons and the pulses that run outward along them, mirroring
// ArtCraft's galaxyLook underlay: a hairline spiral plus short comets.
// Only every other card arm gets a guide, so the field keeps its six-arm
// conveyor but the hero is crossed by three spiral lines instead of six.
const GUIDE_ARMS = 3;
const PULSE_COUNT = 1; // pulses per guide arm
const PULSE_SPEED = 0.07; // band cycles per second
const PULSE_ALPHA = 0.72;
const PULSE_HEAD_W = 2.6;
const PULSE_TAIL_W = 1.8;
const GUIDE_START = 0.3; // arms start at 30% of the birth angle

const TAU = Math.PI * 2;
const mod = (n: number, m: number) => ((n % m) + m) % m;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const smoothstep = (edge0: number, edge1: number, x: number) =>
  smooth(clamp01((x - edge0) / (edge1 - edge0)));

type CardSpec = {
  img: string;
  arm: number;
  base: number; // starting slot along the arm, in journeys
};

type GalaxyConfig = {
  centerY: number; // % of the stage height
  squashY: number; // vertical flattening for short, wide hero stages
  cards: CardSpec[];
  // The copy's box in % of the stage. Cards fade (and shrink) while crossing
  // it, so the galaxy can pass behind the headline without hurting it.
  keepOut: { left: number; right: number; top: number; bottom: number };
};

function makeCards(count: number): CardSpec[] {
  const perArm = count / ARMS;
  return Array.from({ length: count }, (_, i) => {
    const arm = i % ARMS;
    const slot = Math.floor(i / ARMS);
    return {
      img: IMAGES[i % IMAGES.length],
      arm,
      base: (slot + 0.5 + arm * ARM_JITTER) / perArm,
    };
  });
}

const HOME: GalaxyConfig = {
  centerY: 32,
  squashY: 1,
  cards: makeCards(44),
  keepOut: { left: 15, right: 85, top: 10, bottom: 56 },
};

// The features hero is a short, wide band, so the spiral is flattened
// vertically to keep more cards inside the visible gutters.
const HERO: GalaxyConfig = {
  centerY: 50,
  squashY: 0.42,
  cards: makeCards(44),
  keepOut: { left: 15, right: 85, top: 0, bottom: 100 },
};

export function FloatingProviders({ variant = "hero" }: { variant?: "hero" | "home" }) {
  const config = variant === "home" ? HOME : HERO;
  const ref = useRef<HTMLDivElement>(null);
  const armsRef = useRef<SVGGElement>(null);
  const pulsePaths = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-kr-galaxy]"));
    if (!nodes.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = nodes.length;

    // Per-card scratch arrays, reused every frame.
    const pArr = new Float32Array(count);
    const zx = new Float32Array(count);
    const zy = new Float32Array(count);
    const px = new Float32Array(count);
    const py = new Float32Array(count);
    const sizes = new Float32Array(count);
    const inited = new Uint8Array(count);

    let width = 0;
    let height = 0;
    let ox = 0;
    let oy = 0;
    let pitch = 0;
    let thetaBirth = 0;
    let thetaStart = 0;
    let thetaExit = 0;
    let thetaSpan = 0;
    let rExit = 0;
    let cardH = 0;
    let armPathD = "";
    let armLength = 0;
    let dashHead = 0;
    let dashTail = 0;
    let koCx = 0;
    let koCy = 0;
    let koHalfW = 0;
    let koHalfH = 0;

    const measure = () => {
      const rect = root.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return false;

      ox = width / 2;
      oy = (height * config.centerY) / 100;

      const halfDiag = Math.hypot(width, height) / 2;
      const thetaMax = TURNS * TAU;
      const rMax = R_MAX_FRAC * halfDiag;
      pitch = rMax / thetaMax;
      // Card size tracks the viewport, not the whole (possibly very tall) hero.
      cardH = Math.min(340, Math.max(70, Math.min(height, window.innerHeight) * CARD_H_FRAC));
      thetaBirth = BIRTH_FRAC * thetaMax;
      // Cards keep travelling until they are fully offscreen, far past the
      // drawn windings — that is what turns 1.05 turns into a ~2-turn swirl.
      thetaExit = (halfDiag + 1.5 * cardH) / pitch;
      thetaSpan = thetaExit - thetaBirth;
      rExit = pitch * thetaExit;
      thetaStart = GUIDE_START * thetaBirth;

      // Build two spiral polylines: the short one is the resting hairline
      // (only the drawn windings), the long one carries the comets past the
      // viewport edge so they leave the stage instead of popping out.
      // Every guide arm is the same curve rotated.
      const steps = 180;
      const build = (thetaEnd: number) => {
        const parts: string[] = [];
        let len = 0;
        let prevX = 0;
        let prevY = 0;
        for (let s = 0; s <= steps; s++) {
          const th = thetaStart + (thetaEnd - thetaStart) * (s / steps);
          const rr = pitch * th;
          const x = rr * Math.cos(th);
          const y = rr * Math.sin(th);
          parts.push(`${s === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
          if (s > 0) len += Math.hypot(x - prevX, y - prevY);
          prevX = x;
          prevY = y;
        }
        return { d: parts.join(""), length: len };
      };
      const track = build(thetaExit);
      armPathD = track.d;
      armLength = track.length;
      dashHead = Math.max(16, armLength * 0.022);
      dashTail = Math.max(40, armLength * 0.05);

      pulsePaths.current.forEach((el, idx) => {
        if (!el) return;
        const arm = Math.floor(idx / (PULSE_COUNT * 2));
        el.setAttribute("d", armPathD);
        el.setAttribute("transform", `rotate(${(arm * 360) / GUIDE_ARMS})`);
        el.setAttribute(
          "stroke-dasharray",
          `${idx % 2 === 0 ? dashHead : dashTail} ${armLength * 2}`,
        );
      });

      root.style.setProperty("--kr-card-base", `${cardH}px`);

      koCx = (width * (config.keepOut.left + config.keepOut.right)) / 200;
      koCy = (height * (config.keepOut.top + config.keepOut.bottom)) / 200;
      koHalfW = (width * (config.keepOut.right - config.keepOut.left)) / 200;
      koHalfH = (height * (config.keepOut.bottom - config.keepOut.top)) / 200;

      inited.fill(0);
      return true;
    };

    const render = (conv: number, elapsed: number, introT: number, dt: number, animate: boolean) => {
      if (!width || !height) return;

      const spin = SPIN * elapsed;
      const cosSpin = Math.cos(spin);
      const sinSpin = Math.sin(spin);
      const introEase = easeOutCubic(clamp01(introT / INTRO_SEC));
      const waveEase = easeOutCubic(clamp01((introT - WAVE_LAG) / INTRO_SEC));
      const front = waveEase * rExit;
      const band = Math.min(WAVE_BAND, Math.max(90, rExit * 0.25));
      const roll = ROLL_CHUNK * (1 - introEase);

      // Guide underlay: the arms share the field's spin and vertical squash,
      // and fade in over the first second like ArtCraft's underlay.
      const spinDeg = (spin * 180) / Math.PI;
      armsRef.current?.setAttribute(
        "transform",
        `translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(1 ${config.squashY}) rotate(${spinDeg.toFixed(3)})`,
      );
      const instrFade = easeOutCubic(clamp01(introT / 1.2));

      // Pass 1 — conveyor position in the un-spun frame.
      for (let i = 0; i < count; i++) {
        const card = config.cards[i];
        if (!card) continue;
        const p = Math.max(0, mod(card.base + conv, 1) - roll);
        pArr[i] = p;

        const theta = thetaBirth + p * thetaSpan;
        const radius = pitch * theta;
        const u = (card.arm * TAU) / ARMS + theta;
        const cu = Math.cos(u);
        const su = Math.sin(u);

        const wobble1 = Math.sin(elapsed * TAU * WOBBLE_HZ + 2.399 * i);
        const wobble2 = Math.cos(elapsed * TAU * WOBBLE_HZ * 1.4 + 1.713 * i);

        zx[i] = radius * cu + WOBBLE_PX * (-wobble1 * su + 0.6 * wobble2 * cu);
        zy[i] = radius * su + WOBBLE_PX * (wobble1 * cu + 0.6 * wobble2 * su);
      }

      // Pass 2 — spin/squash to screen space, then size. Grow with the journey,
      // but cap at the nearest neighbour so tiles never overlap, and ease
      // growth/shrink independently.
      for (let i = 0; i < count; i++) {
        px[i] = cosSpin * zx[i] - sinSpin * zy[i];
        py[i] = (sinSpin * zx[i] + cosSpin * zy[i]) * config.squashY;
      }

      for (let i = 0; i < count; i++) {
        let gap = Infinity;
        for (let j = 0; j < count; j++) {
          if (j === i) continue;
          const dx = Math.abs(px[j] - px[i]);
          const dy = Math.abs(py[j] - py[i]);
          const d = dx > dy ? dx : dy;
          if (d < gap) gap = d;
        }
        if (!Number.isFinite(gap)) gap = width;

        const target = Math.max(
          8,
          Math.min(cardH * (INNER_CAP + (1 - INNER_CAP) * pArr[i]), DENSITY * gap)
        );
        const prev = sizes[i];
        if (!animate || !inited[i]) {
          sizes[i] = target;
          inited[i] = 1;
        } else {
          sizes[i] = target < prev ? target : prev + (target - prev) * (1 - Math.exp(-6 * dt));
        }
      }

      // Pass 3 — keep-out pocket and reveal wave.
      for (let i = 0; i < count; i++) {
        const node = nodes[i];
        if (!node) continue;

        const x = px[i];
        const y = py[i];

        // Signed distance from the copy's box (rounded-rect SDF).
        const sx = ox + x;
        const sy = oy + y;
        const ddx = Math.abs(sx - koCx) - koHalfW - KEEP_PAD;
        const ddy = Math.abs(sy - koCy) - koHalfH - KEEP_PAD;
        const sd =
          Math.hypot(Math.max(ddx, 0), Math.max(ddy, 0)) + Math.min(Math.max(ddx, ddy), 0);
        const keep = smooth(clamp01(sd / KEEP_BAND));

        const radius = pitch * (thetaBirth + pArr[i] * thetaSpan);
        const reveal = clamp01((front - radius) / band);
        const ease = smooth(reveal);
        const birth = clamp01(pArr[i] / BIRTH_FADE);

        const opacity = ease * birth * keep;
        const scale = (sizes[i] / cardH) * (KEEP_SCALE + (1 - KEEP_SCALE) * keep);

        node.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        node.style.opacity = opacity.toFixed(3);

        if (animate) {
          const blur = Math.max((1 - ease) * 6, (1 - keep) * 2.5, (1 - birth) * 2);
          node.style.filter = blur > 0.08 ? `blur(${blur.toFixed(1)}px)` : "";
        } else if (node.style.filter) {
          node.style.filter = "";
        }
      }

      // Pass 4 — comets running outward along each arm. The head is a short
      // bright dash, the tail a longer faint one, both driven by dashoffset.
      for (let a = 0; a < GUIDE_ARMS; a++) {
        for (let k = 0; k < PULSE_COUNT; k++) {
          const aT = mod((k + elapsed * PULSE_SPEED - a * 0.618) / PULSE_COUNT, 1);
          const radius = pitch * (thetaStart + aT * (thetaExit - thetaStart));
          const fade =
            smoothstep(0.04, 0.14, aT) * clamp01((front - radius) / band) * instrFade;
          const alpha = PULSE_ALPHA * fade;
          const offset = -(aT * armLength);
          const head = pulsePaths.current[(a * PULSE_COUNT + k) * 2];
          const tail = pulsePaths.current[(a * PULSE_COUNT + k) * 2 + 1];

          if (head) {
            head.setAttribute("stroke-dashoffset", (offset + dashHead / 2).toFixed(1));
            head.style.opacity = alpha.toFixed(3);
          }
          if (tail) {
            tail.setAttribute("stroke-dashoffset", (offset + dashTail).toFixed(1));
            tail.style.opacity = (alpha * 0.3).toFixed(3);
          }
        }
      }
    };

    const drawStatic = () => {
      if (!measure()) return;
      render(0, 0, INTRO_SEC + WAVE_LAG, 0, false);
    };

    if (reduced) {
      drawStatic();
      const ro = new ResizeObserver(drawStatic);
      ro.observe(root);
      return () => ro.disconnect();
    }

    let raf = 0;
    let running = false;
    let last = 0;
    let elapsed = 0;
    let idleP = 0;
    let mountedAt = 0;

    const frame = (now: number) => {
      if (!running) return;
      if (!last) last = now;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      const introT = Math.min(INTRO_SEC + WAVE_LAG, (now - mountedAt) / 1000);
      const burst = 1 + (BURST_X - 1) * (1 - easeOutCubic(clamp01(introT / BURST_SEC)));
      idleP += dt * IDLE_SPEED * burst;

      const conv = idleP + window.scrollY * SCRUB_PER_PX;
      render(conv, elapsed, introT, dt, introT < INTRO_SEC + WAVE_LAG);

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      if (!measure()) return;
      if (!mountedAt) mountedAt = performance.now();
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: "150px" }
    );
    io.observe(root);

    const ro = new ResizeObserver(() => {
      measure();
      // Keep the idle field correct even when the loop is paused.
      if (!running) render(0, 0, INTRO_SEC + WAVE_LAG, 0, false);
    });
    ro.observe(root);

    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
  }, [config]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 z-0 hidden w-full overflow-hidden xl:block ${
        variant === "home" ? "top-[4.5rem] h-[calc(100vh-4.5rem)]" : "top-0 h-full"
      }`}
    >
      <svg className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
        <g ref={armsRef}>
          <g className="kr-galaxy-pulse text-accent-500">
            {Array.from({ length: GUIDE_ARMS * PULSE_COUNT * 2 }, (_, i) => (
              <path
                key={`pulse-${i}`}
                ref={(el) => {
                  pulsePaths.current[i] = el;
                }}
                fill="none"
                stroke="currentColor"
                strokeWidth={i % 2 === 0 ? PULSE_HEAD_W : PULSE_TAIL_W}
                strokeLinecap="round"
                opacity={0}
              />
            ))}
          </g>
        </g>
      </svg>
      {config.cards.map((card, i) => (
        <span
          key={`${card.img}-${i}`}
          data-kr-galaxy
          className="kr-galaxy-card absolute left-1/2 select-none"
          style={{ top: `${config.centerY}%` }}
        >
          <span className="grid size-full place-items-center rounded-[16%] bg-ink-900/70 p-[7%] shadow-[0_16px_36px_-12px_var(--kr-tile-shadow)] ring-1 ring-line/50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/providers/${card.img}.png`}
              alt=""
              width={128}
              height={128}
              loading="lazy"
              className="size-full object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)]"
            />
          </span>
        </span>
      ))}
    </div>
  );
}
