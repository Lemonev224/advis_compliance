"use client";

import { useEffect, useRef } from "react";

/* The hero drawing: tangled strands on the left that settle into three tidy
   bands on the right. The tangle keeps moving, and bright "jobs" travel along
   the strands from the mess to the order. Drawn on a canvas so it stays smooth.
   It pauses off screen, and shows one still frame for people who have asked
   their device to reduce motion. */

const COUNT = 21;
const PER_BAND = COUNT / 3;
const COLORS = ["#26ced1", "#ffffff", "#93a9ee"];
const STEP = 6;

const strands = Array.from({ length: COUNT }, (_, i) => {
  // Shuffle the finishing order, so strands have to cross to reach their band
  const slot = (i * 8) % COUNT;
  const band = Math.floor(slot / PER_BAND);
  return {
    band,
    end: (slot - (COUNT - 1) / 2) * 11 + (band - 1) * 26,
    phaseA: i * 2.4,
    phaseB: i * 1.7 + 1,
    freq: 0.0085 + (i % 5) * 0.0016,
    drift: (i % 2 ? 1 : -1) * (0.35 + (i % 4) * 0.12),
  };
});

// One job per entry: which strand, when it sets off (0–1 of a trip), how long a trip takes
const jobs = [0, 3, 5, 8, 10, 13, 16, 19].map((strand, i) => ({
  strand,
  offset: (i * 0.381) % 1,
  seconds: 6.5 + (i % 3) * 1.4,
}));

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => Math.max(0, Math.min(1, t));

export function HeroStrands({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let clock = 0; // seconds of animation actually shown
    let last = 0;

    const draw = () => {
      const still = reduced.matches;
      const time = still ? 0 : clock;
      // On load the tidy part sweeps in from the right, then holds its place
      const intro = still ? 1 : 1 - Math.pow(1 - clamp(time / 2.2), 3);
      const from = width * (1.05 - 0.72 * intro);
      const span = width * 0.36;
      const scale = height / 320;

      const y = (s: (typeof strands)[number], x: number) => {
        const tidy = ease(clamp((x - from) / span));
        const mess =
          92 * Math.sin(x * s.freq + s.phaseA + time * s.drift) +
          52 * Math.sin(x * s.freq * 2.3 + s.phaseB - time * s.drift * 1.3);
        return height / 2 + (mess * (1 - tidy) + s.end * tidy) * scale;
      };

      const trace = (s: (typeof strands)[number], x0: number, x1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y(s, x0));
        for (let x = x0 + STEP; x < x1; x += STEP) ctx.lineTo(x, y(s, x));
        ctx.lineTo(x1, y(s, x1));
        ctx.stroke();
      };

      ctx.clearRect(0, 0, width, height);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      ctx.lineWidth = width < 640 ? 1.6 : 2.2;
      for (const s of strands) {
        ctx.strokeStyle = COLORS[s.band];
        trace(s, -10, width + 10);
      }

      const length = Math.min(64, width * 0.09);
      ctx.lineWidth = width < 640 ? 5 : 7;
      ctx.strokeStyle = "#ffffff";
      for (const j of jobs) {
        const trip = (time / j.seconds + j.offset) % 1;
        const head = -length + trip * (width + length * 2);
        trace(strands[j.strand], head - length, head);
      }
    };

    const tick = (now: number) => {
      // Long gaps (tab in the background) must not make the drawing jump
      clock += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        draw();
      } else if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = new ResizeObserver(() => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    resize.observe(canvas);
    watch.observe(canvas);
    reduced.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      reduced.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`block w-full ${className}`} />;
}
