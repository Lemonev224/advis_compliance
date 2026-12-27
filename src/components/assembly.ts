/* The hero drawing. Scattered papers straighten up, fly home by the shortest
   route and turn into parts of four finished things: order tracking, bookings,
   a dashboard and a customer portal. It plays once and then rests, so nothing
   keeps moving while people read. Plain canvas code; HeroArt.tsx mounts it. */

export type PanelNames = { orders: string; bookings: string; dashboard: string; portal: string };

type Box = { x: number; y: number; w: number; h: number };
type Panel = Box & { name: string; phone?: boolean };
type Scrap = "paper" | "envelope" | "message" | "calendar" | "receipt";
type Role = "row" | "cell" | "bar" | "bubble" | "person" | "button";
type Part = Box & {
  scrap: Scrap;
  role: Role;
  index: number;
  radius: number;
  color: string;
  tilt: number;
  startX: number;
  startY: number;
  leaves: number;
};

const BLUE = "#2f4ca8";
const CYAN = "#26ced1";
const INK = "#101830";
const WHITE = "#ffffff";
// The hero is brand blue, so nothing loose may be blue: it would disappear
const PANEL = WHITE;
const INNER = "#e7ecf8";
const PALE = "#b9c8f5";
const IDLE = "#c7d0e4";
const GREY = "#8f9bb8";

// Seconds
const STRAIGHTEN = 0.55;
const FLY = 0.85;
const FLIGHT = 0.75;
const FILL = 1.7;
const END = 3.1;

// Size (relative to one scrap), corner radius and colour of each kind of paper
const LOOK: Record<Scrap, { w: number; h: number; r: number; color: string }> = {
  paper: { w: 0.86, h: 1.08, r: 0.06, color: WHITE },
  envelope: { w: 1, h: 0.72, r: 0.06, color: CYAN },
  message: { w: 1, h: 0.7, r: 0.2, color: INK },
  calendar: { w: 0.96, h: 0.92, r: 0.1, color: WHITE },
  receipt: { w: 0.72, h: 1.02, r: 0.02, color: PALE },
};

const clamp = (t: number) => Math.max(0, Math.min(1, t));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// Overshoots very slightly, like a drawer closing
const land = (t: number) => 1 + 2 * Math.pow(t - 1, 3) + Math.pow(t - 1, 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// Repeatable "random", so the opening looks the same on every visit
const rand = (seed: number) => {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const mix = (a: string, b: string, t: number) => {
  const part = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  return `rgb(${[0, 1, 2].map((i) => Math.round(lerp(part(a, i), part(b, i), t))).join(",")})`;
};

function plan(width: number, height: number, names: PanelNames) {
  const artW = Math.min(width, (height - 24) * 1.2, 780);
  const artH = artW / 1.2;
  const stacked = width > window.innerWidth * 0.8;
  const left = stacked ? (width - artW) / 2 : width - artW;
  const top = (height - artH) / 2;
  const gap = artW * 0.025;
  const size = artW * 0.118;
  const margin = artW * 0.03;
  const head = artW * 0.075;

  const wide = artW * 0.665;
  const half = (wide - gap) / 2;
  const upper = artH * 0.5;
  const lower = artH - upper - gap;
  const orders: Panel = { x: left, y: top, w: wide, h: upper, name: names.orders };
  const bookings: Panel = { x: left, y: top + upper + gap, w: half, h: lower, name: names.bookings };
  const dashboard: Panel = { x: left + half + gap, y: top + upper + gap, w: half, h: lower, name: names.dashboard };
  const phone: Panel = { x: left + wide + gap, y: top, w: artW - wide - gap, h: artH, name: names.portal, phone: true };

  const parts: Part[] = [];
  const add = (scrap: Scrap, role: Role, index: number, box: Box, radius: number, color: string) => {
    const n = parts.length + 1;
    parts.push({
      scrap, role, index, radius, color,
      x: box.x + box.w / 2,
      y: box.y + box.h / 2,
      w: box.w,
      h: box.h,
      tilt: (rand(n + 130) < 0.5 ? -1 : 1) * (0.25 + rand(n + 131) * 0.75),
      startX: 0,
      startY: 0,
      leaves: 0,
    });
  };

  const rowH = (orders.h - head - margin * 1.2) / 3;
  for (let n = 0; n < 3; n++) {
    add("paper", "row", n, { x: orders.x + margin, y: orders.y + head + n * rowH, w: orders.w - margin * 2, h: rowH - margin * 0.55 }, 8, INNER);
  }

  const cellW = (bookings.w - margin * 2) / 5;
  const cellH = (bookings.h - head - margin) / 4;
  const cell = (col: number, row: number): Box => ({
    x: bookings.x + margin + col * cellW + cellW * 0.07,
    y: bookings.y + head + row * cellH + cellH * 0.08,
    w: cellW * 0.86,
    h: cellH * 0.84,
  });
  ([[0, 0, BLUE], [3, 1, CYAN], [1, 2, BLUE], [4, 3, BLUE]] as const).forEach(([c, r, color], n) =>
    add("calendar", "cell", n, cell(c, r), 5, color),
  );

  const barW = (dashboard.w - margin * 2) / 5;
  const barH = dashboard.h - head - margin;
  [0.36, 0.55, 0.46, 0.74, 0.96].forEach((v, n) =>
    add(n % 2 ? "receipt" : "envelope", "bar", n, { x: dashboard.x + margin + n * barW + barW * 0.12, y: dashboard.y + head + barH * (1 - v), w: barW * 0.76, h: barH * v }, 5, n === 4 ? CYAN : BLUE),
  );

  const px = phone.x + phone.w * 0.11;
  const pw = phone.w * 0.78;
  ([[0, 0.2, 0.78, 0.12, INNER], [0.22, 0.35, 0.78, 0.1, CYAN], [0, 0.48, 0.7, 0.15, INNER]] as const).forEach(([x, y, w, h, color], n) =>
    add("message", "bubble", n, { x: px + pw * x, y: phone.y + phone.h * y, w: pw * w, h: phone.h * h }, 12, color),
  );
  add("paper", "person", 0, { x: px, y: phone.y + phone.h * 0.69, w: pw, h: phone.h * 0.11 }, 10, INNER);
  add("envelope", "button", 0, { x: px, y: phone.y + phone.h * 0.835, w: pw, h: phone.h * 0.085 }, 8, BLUE);

  // The mess: one scrap per cell of a loose grid, so they never pile up
  const cols = width > height * 1.25 ? 6 : 4;
  const rows = Math.round(parts.length / cols);
  const slotH = (height * 0.88) / rows;
  const first = (row: number) => Math.round((row * parts.length) / rows);
  const slots = parts.map((_, n) => {
    let row = 0;
    while (n >= first(row + 1)) row++;
    const inRow = first(row + 1) - first(row);
    const slotW = Math.min((width * 0.94) / cols, (width * 0.92) / inRow);
    return {
      x: width / 2 + (n - first(row) - (inRow - 1) / 2) * slotW + (rand(n + 7) - 0.5) * Math.max(0, slotW - size * 1.1) * 0.8,
      y: height * 0.06 + (row + 0.5) * slotH + (rand(n + 61) - 0.5) * Math.max(0, slotH - size * 1.1) * 0.8,
    };
  });
  // Swap places until the total distance home is shortest. Shortest routes
  // also do not cross, which keeps the middle of the animation calm.
  const cost = (p: Part, s: { x: number; y: number }) => (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
  for (let pass = 0; pass < 12; pass++) {
    for (let a = 0; a < parts.length; a++) {
      for (let b = a + 1; b < parts.length; b++) {
        if (cost(parts[a], slots[b]) + cost(parts[b], slots[a]) < cost(parts[a], slots[a]) + cost(parts[b], slots[b])) {
          [slots[a], slots[b]] = [slots[b], slots[a]];
        }
      }
    }
  }
  parts.forEach((p, n) => {
    p.startX = slots[n].x;
    p.startY = slots[n].y;
    p.leaves = FLY + ((p.x - left) / artW) * 0.38 + ((p.y - top) / artH) * 0.12;
  });

  const cells = Array.from({ length: 20 }, (_, n) => cell(n % 5, Math.floor(n / 5)));
  return { panels: [orders, bookings, dashboard, phone], bookings, parts, cells, size, margin, head, artW };
}

export function createAssembly(canvas: HTMLCanvasElement, names: PanelNames, onDone: () => void) {
  const context = canvas.getContext("2d");
  if (!context) return { play() {}, destroy() {} };
  const ctx = context;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let scene: ReturnType<typeof plan> | null = null;
  let clock = 0;
  let last = 0;
  let frame = 0;

  const fill = (x: number, y: number, w: number, h: number, r: number | number[], color: string) => {
    if (w <= 0 || h <= 0) return;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, typeof r === "number" ? Math.min(r, w / 2, h / 2) : r);
    ctx.fillStyle = color;
    ctx.fill();
  };

  function drawPanel(p: Panel, n: number) {
    if (!scene) return;
    const { margin, head, artW, bookings, cells } = scene;
    const shown = ease(clamp((clock - STRAIGHTEN - 0.15 - n * 0.07) / 0.5));
    if (shown <= 0) return;
    ctx.save();
    ctx.globalAlpha = shown;
    ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
    ctx.scale(0.94 + 0.06 * shown, 0.94 + 0.06 * shown);
    ctx.translate(-p.x - p.w / 2, -p.y - p.h / 2);
    if (p.phone) {
      const edge = p.w * 0.045;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, p.w * 0.13);
      ctx.roundRect(p.x + edge, p.y + edge, p.w - edge * 2, p.h - edge * 2, p.w * 0.1);
      ctx.fillStyle = INK;
      ctx.fill("evenodd");
      fill(p.x + edge, p.y + edge, p.w - edge * 2, p.h - edge * 2, p.w * 0.1, PANEL);
    } else {
      fill(p.x, p.y, p.w, p.h, 12, PANEL);
    }
    if (p === bookings) cells.forEach((c) => fill(c.x, c.y, c.w, c.h, 5, INNER));

    const labelX = p.x + (p.phone ? p.w * 0.11 : margin);
    const labelY = p.y + (p.phone ? p.h * 0.115 : head * 0.52);
    const fontSize = Math.min(18, artW * 0.026);
    if (fontSize < 12.5) {
      fill(labelX, labelY - 3, p.w * (p.w > artW / 2 ? 0.24 : 0.42), 6, 9, INK);
    } else {
      ctx.font = `600 ${fontSize}px ${getComputedStyle(canvas).fontFamily}`;
      ctx.textBaseline = "middle";
      ctx.fillStyle = INK;
      ctx.fillText(p.name, labelX, labelY, p.w - (labelX - p.x) * 2);
    }
    ctx.restore();
  }

  /* What makes each scrap recognisable; fades as it turns into a part */
  function drawScrap(kind: Scrap, s: number, alpha: number) {
    if (alpha <= 0) return;
    ctx.globalAlpha = alpha;
    const line = (x: number, y: number, w: number, color: string) => fill(x * s, y * s, w * s, s * 0.065, 9, color);
    if (kind === "paper") [0, 1, 2, 3].forEach((n) => line(-0.29, -0.3 + n * 0.2, n === 3 ? 0.34 : 0.58, BLUE));
    if (kind === "envelope") {
      ctx.strokeStyle = INK;
      ctx.lineWidth = s * 0.055;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, -s * 0.24);
      ctx.lineTo(0, s * 0.08);
      ctx.lineTo(s * 0.4, -s * 0.24);
      ctx.stroke();
    }
    if (kind === "message") {
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.moveTo(-s * 0.32, s * 0.3);
      ctx.lineTo(0, s * 0.3);
      ctx.lineTo(-s * 0.36, s * 0.56);
      ctx.fill();
      [-0.22, 0, 0.22].forEach((d) => fill((d - 0.06) * s, -0.06 * s, 0.12 * s, 0.12 * s, 99, CYAN));
    }
    if (kind === "calendar") {
      fill(-s * 0.48, -s * 0.46, s * 0.96, s * 0.25, [s * 0.1, s * 0.1, 0, 0], INK);
      for (let n = 0; n < 6; n++) {
        fill((-0.34 + (n % 3) * 0.25) * s, (n > 2 ? 0.17 : -0.08) * s, s * 0.17, s * 0.15, 2, n === 2 || n === 4 ? BLUE : "#aebddf");
      }
    }
    if (kind === "receipt") {
      line(-0.24, -0.34, 0.48, INK);
      line(-0.24, -0.12, 0.3, INK);
      line(-0.24, 0.1, 0.4, INK);
    }
    ctx.globalAlpha = 1;
  }

  /* Small details that appear once a part is in place */
  function drawDetail({ role, index, w, h, color }: Part, s: number, alpha: number) {
    if (alpha <= 0) return;
    ctx.globalAlpha = alpha;
    const twoLines = (first: number, second: number) => {
      fill(-w / 2 + h * 0.95, -h * 0.2, w * first, h * 0.14, 9, INK);
      fill(-w / 2 + h * 0.95, h * 0.08, w * second, h * 0.12, 9, GREY);
    };
    if (role === "row") {
      fill(-w / 2 + h * 0.22, -h * 0.26, h * 0.52, h * 0.52, 5, INK);
      twoLines(0.16, 0.11);
      const done = [4, 3, 1][index];
      for (let n = 0; n < 4; n++) {
        const x = -w / 2 + w * (0.46 + n * 0.128);
        fill(x, -h * 0.13, w * 0.108, h * 0.26, 5, IDLE);
        const full = n < done ? ease(clamp((clock - FILL - index * 0.16 - n * 0.11) / 0.22)) : 0;
        fill(x, -h * 0.13, w * 0.108 * full, h * 0.26, 5, index === 0 ? CYAN : BLUE);
      }
    }
    if (role === "person") {
      fill(-w / 2 + h * 0.2, -h * 0.28, h * 0.56, h * 0.56, 99, CYAN);
      twoLines(0.4, 0.28);
    }
    if (role === "bubble") {
      const lines = h > s * 0.62 ? 2 : 1;
      for (let n = 0; n < lines; n++) {
        fill(-w * 0.38, (n - (lines - 1) / 2) * h * 0.32 - h * 0.07, w * (n ? 0.46 : 0.72), Math.max(3, h * 0.14), 9, color === INNER ? "#6f7d9e" : INK);
      }
    }
    if (role === "button") fill(-w * 0.2, -h * 0.08, w * 0.4, h * 0.16, 9, WHITE);
    ctx.globalAlpha = 1;
  }

  function draw() {
    if (!scene) return;
    ctx.clearRect(0, 0, width, height);
    scene.panels.forEach(drawPanel);
    const { size } = scene;
    for (const p of scene.parts) {
      const moved = land(clamp((clock - p.leaves) / FLIGHT));
      const settled = clamp(moved);
      const loose = (1 - ease(clamp((clock - STRAIGHTEN) / 0.32))) * (1 - settled);
      const look = LOOK[p.scrap];
      const w = lerp(size * look.w, p.w, moved);
      const h = lerp(size * look.h, p.h, moved);
      ctx.save();
      ctx.translate(lerp(p.startX, p.x, moved), lerp(p.startY, p.y, moved));
      ctx.rotate(p.tilt * loose);
      fill(-w / 2, -h / 2, w, h, lerp(size * look.r, p.radius, settled), mix(look.color, p.color, settled));
      drawScrap(p.scrap, size, 1 - settled * 2.2);
      drawDetail(p, size, clamp((settled - 0.7) * 3.4));
      ctx.restore();
    }
  }

  function tick(now: number) {
    // Long gaps (tab in the background) must not make the drawing jump
    clock += Math.min(0.05, (now - last) / 1000);
    last = now;
    draw();
    if (clock < END) frame = requestAnimationFrame(tick);
    else onDone();
  }

  function play() {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      clock = END;
      draw();
      return;
    }
    clock = 0;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const resize = new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    scene = plan(width, height, names);
    draw();
  });
  resize.observe(canvas);

  // Wait until enough of it is on screen, so nobody scrolls down to a finished show
  const watch = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      document.fonts.ready.then(play);
    },
    { threshold: 0.35 },
  );
  watch.observe(canvas);

  return {
    play,
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
    },
  };
}
