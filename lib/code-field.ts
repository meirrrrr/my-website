/**
 * The background: a grid of code symbols. Every 2 seconds a wave starts
 * somewhere on the page and rolls each symbol over to a new one as it passes.
 */
export const SYMBOLS = [
  "{ }", "</>", "=>", "&&", "||", "[ ]", "( )", "!=", "==", "++", "??", "?.",
  "::", "/*", "*/", "//", "<<", ">_", "#", "$", "%", "&", "*", "~", "^", "|",
  ";", ":", "@", "λ", "0", "1", "if", "fn", "let", "!", "...", "\\n",
];

export const TICK = 2000;
const FLIP = 420;
const GLOW = 1000;
const WAVE_SPEED = 1.25; // px per ms

const BASE = [84, 79, 67];
const HOT = [242, 86, 13];

type Cell = {
  x: number;
  y: number;
  symbol: string;
  next: string;
  start: number;
  depth: number;
};

const pick = (not?: string) => {
  let s = not;
  while (s === not) s = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  return s as string;
};

export function createCodeField(
  canvas: HTMLCanvasElement,
  onClock: (elapsed: number) => void,
) {
  const ctx = canvas.getContext("2d")!;
  const family = getComputedStyle(canvas).fontFamily;
  let cells: Cell[] = [];
  let width = 0;
  let height = 0;
  let fontSize = 15;
  let running = false;
  let elapsed = 0;
  let last = 0;
  let frame = 0;

  function layout() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    width = box.width;
    height = box.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const small = width < 640;
    fontSize = small ? 13 : 16;
    const cols = Math.round(width / (small ? 39 : 52));
    const rows = Math.round(height / (small ? 39 : 52));

    // Keep symbols out from behind text that has to be read.
    const quiet = [...document.querySelectorAll("[data-quiet]")].map((el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - box.left - 20, r: r.right - box.left + 20, t: r.top - box.top - 12, b: r.bottom - box.top + 12 };
    });

    cells = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = ((col + 0.5) * width) / cols;
        const y = ((row + 0.5) * height) / rows;
        if (quiet.some((q) => x > q.l && x < q.r && y > q.t && y < q.b)) continue;
        const symbol = pick();
        cells.push({ x, y, symbol, next: symbol, start: -Infinity, depth: 0.45 + Math.random() * 0.55 });
      }
    }
    draw(performance.now());
  }

  function wave(x: number, y: number) {
    const now = performance.now();
    for (const c of cells) {
      c.symbol = c.next;
      c.next = pick(c.symbol);
      c.start = now + Math.hypot(c.x - x, c.y - y) / WAVE_SPEED;
    }
    wake();
  }

  function glyph(c: Cell, symbol: string, dy: number, alpha: number, glow: number) {
    const [r, g, b] = BASE.map((v, i) => Math.round(v + (HOT[i] - v) * glow));
    ctx.fillStyle = `rgba(${r},${g},${b},${alpha * (c.depth + (1 - c.depth) * glow)})`;
    ctx.fillText(symbol, c.x, c.y + dy);
  }

  /** Returns true while any symbol is still moving. */
  function draw(now: number) {
    ctx.clearRect(0, 0, width, height);
    ctx.font = `500 ${fontSize}px ${family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    let busy = false;
    for (const c of cells) {
      const age = now - c.start;
      if (age === Infinity) {
        glyph(c, c.symbol, 0, 1, 0);
        continue;
      }
      busy = true;
      if (age < 0) {
        glyph(c, c.symbol, 0, 1, 0);
        continue;
      }
      const t = Math.min(age / FLIP, 1);
      const ease = 1 - (1 - t) ** 3;
      const glow = Math.max(0, 1 - age / GLOW) ** 2;
      if (t < 1) glyph(c, c.symbol, -fontSize * ease, 1 - ease, glow);
      glyph(c, c.next, fontSize * (1 - ease), ease, glow);
      if (age >= GLOW) {
        c.symbol = c.next;
        c.start = -Infinity;
      }
    }
    return busy;
  }

  function loop(now: number) {
    frame = 0;
    // A hidden tab pauses frames, so cap the step. A frame can also be stamped
    // slightly before `last` was taken, so never let the clock run backwards.
    const dt = Math.max(0, Math.min(now - last, 100));
    last = now;
    if (running) {
      const before = Math.floor(elapsed / TICK);
      elapsed += dt;
      onClock(elapsed);
      if (Math.floor(elapsed / TICK) !== before) {
        wave(Math.random() * width, Math.random() * height);
      }
    }
    if (draw(now) || running) wake();
  }

  function wake() {
    if (frame) return;
    if (!running) last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  const observer = new ResizeObserver(layout);
  observer.observe(canvas);
  // Text blocks only reach their final size once the fonts are in.
  document.fonts.load(`500 16px ${family}`).then(layout, () => {});
  document.fonts.ready.then(layout);

  return {
    wave,
    setRunning(value: boolean) {
      running = value;
      last = performance.now();
      wake();
    },
    destroy() {
      cancelAnimationFrame(frame);
      frame = -1;
      observer.disconnect();
    },
  };
}
