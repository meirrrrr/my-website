import { COLORS } from "./colors";

/**
 * Code symbols scattered over the page: no rows, no even gaps, every one its
 * own size and angle. Each keeps its own 2 second clock, so they change one by
 * one, taking a new color each time, and now and then one leaves and turns up
 * somewhere else.
 */
const SYMBOLS = [
  "{ }", "</>", "=>", "&&", "||", "[ ]", "( )", "!=", "==", "++", "??", "?.",
  "::", "/*", "//", ">_", "#", "$", "%", "&", "*", "~", ";", ":", "@", "λ",
  "0", "1", "if", "fn", "let", "!", "...", "\\n", "{", "}", "<", ">",
];
const PERIOD = 2000;
const FADE = 650;
const REACH = 110; // px around the pointer

type Mark = {
  x: number; y: number; size: number; angle: number; strength: number;
  symbol: string;
  color: string;
  /** What it was before the last change, drawn while it fades out. */
  old: { x: number; y: number; size: number; angle: number; strength: number; symbol: string; color: string } | null;
  changed: number;
  due: number;
  dx: number; dy: number;
};
type Rect = { l: number; r: number; t: number; b: number };

const pick = <T,>(set: T[]) => set[Math.floor(Math.random() * set.length)];

export function createScatter(
  canvas: HTMLCanvasElement,
  opts: { avoid: () => Iterable<Element>; still: boolean },
) {
  const ctx = canvas.getContext("2d")!;
  const style = getComputedStyle(canvas);
  const family = style.fontFamily;
  let marks: Mark[] = [];
  let avoid: Rect[] = [];
  let width = 0;
  let height = 0;
  let clock = 0;
  let last = 0;
  let frame = 0;
  let running = false;
  let dead = false;
  let pointer: { x: number; y: number } | null = null;

  /** Whether a symbol here would touch text, a line or the button. */
  function blocked(x: number, y: number, size: number) {
    return avoid.some((r) => x > r.l - size * 0.9 && x < r.r + size * 0.9 && y > r.t - size * 0.6 && y < r.b + size * 0.6);
  }

  /** Finds a free spot, with gaps that differ from one symbol to the next. */
  function place(self?: Mark) {
    for (let i = 0; i < 40; i++) {
      // Many small, a few large.
      const size = 11 + 25 * Math.random() ** 2.6;
      const x = Math.random() * width;
      const y = Math.random() * height;
      if (blocked(x, y, size)) continue;
      const gap = 14 + Math.random() * 46;
      if (marks.some((m) => m !== self && Math.hypot(m.x - x, m.y - y) < (m.size + size) * 0.75 + gap)) continue;
      return { x, y, size, angle: (Math.random() - 0.5) * 0.7, strength: 0.24 + Math.random() * 0.36 };
    }
    return null;
  }

  function layout() {
    if (dead) return;
    const page = canvas.getBoundingClientRect();
    if (!page.width || !page.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = page.width;
    height = page.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    avoid = [...opts.avoid()].map((el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - page.left - 6, r: r.right - page.left + 6, t: r.top - page.top - 4, b: r.bottom - page.top + 4 };
    });
    const now = performance.now();
    // Symbols stay where they are, unless text now stands there.
    marks = marks.filter((m) => {
      if (m.x > width || m.y > height) return false;
      if (!blocked(m.x, m.y, m.size)) return true;
      const spot = place(m);
      if (!spot) return false;
      m.old = null;
      Object.assign(m, spot, { changed: opts.still ? -Infinity : now });
      return true;
    });
    for (let i = Math.round((width * height) / 7800) - marks.length; i > 0; i--) {
      const spot = place();
      if (!spot) continue;
      marks.push({ ...spot, symbol: pick(SYMBOLS), color: pick(COLORS), old: null, changed: -Infinity, due: clock + Math.random() * PERIOD, dx: 0, dy: 0 });
    }
    draw(now);
    wake();
  }

  function change(m: Mark, now: number) {
    m.old = { x: m.x, y: m.y, size: m.size, angle: m.angle, strength: m.strength, symbol: m.symbol, color: m.color };
    m.symbol = pick(SYMBOLS.filter((s) => s !== m.symbol));
    m.color = pick(COLORS.filter((c) => c !== m.color));
    if (Math.random() < 0.3) Object.assign(m, place(m));
    m.changed = now;
  }

  function put(m: NonNullable<Mark["old"]>, dx: number, dy: number, alpha: number) {
    if (alpha <= 0.004) return;
    ctx.save();
    ctx.translate(m.x + dx, m.y + dy);
    ctx.rotate(m.angle);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = m.color;
    ctx.font = `500 ${m.size}px ${family}`;
    ctx.fillText(m.symbol, 0, 0);
    ctx.restore();
  }

  function draw(now: number) {
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    let moving = false;
    for (const m of marks) {
      // Symbols lean away from the pointer and settle back.
      let tx = 0;
      let ty = 0;
      let near = 0;
      if (pointer) {
        const d = Math.hypot(m.x - pointer.x, m.y - pointer.y) || 1;
        if (d < REACH) {
          near = 1 - d / REACH;
          tx = ((m.x - pointer.x) / d) * near * 34;
          ty = ((m.y - pointer.y) / d) * near * 34;
          // Never onto text.
          if (blocked(m.x + tx, m.y + ty, m.size)) tx = ty = 0;
        }
      }
      m.dx += (tx - m.dx) * 0.14;
      m.dy += (ty - m.dy) * 0.14;
      if (Math.abs(tx - m.dx) + Math.abs(ty - m.dy) > 0.1) moving = true;

      const t = Math.min((now - m.changed) / FADE, 1);
      if (t < 1) {
        moving = true;
        if (m.old) put(m.old, m.dx, m.dy, m.old.strength * Math.max(0, 1 - t * 2.5));
      }
      const enter = Math.min(t * 2.5, 1);
      // Arrives bright, then settles back.
      const glow = (1 - t) ** 1.5;
      const rest = Math.min(1, m.strength + near * 0.4);
      put(m, m.dx, m.dy, enter * (rest + (1 - rest) * glow));
    }
    return moving;
  }

  function loop(now: number) {
    frame = 0;
    // A hidden tab pauses frames, so cap the step; never run backwards.
    const dt = Math.max(0, Math.min(now - last, 100));
    last = now;
    if (running) {
      clock += dt;
      for (const m of marks) {
        if (clock >= m.due) {
          m.due += PERIOD;
          change(m, now);
        }
      }
    }
    if (draw(now) || running) wake();
  }

  function wake() {
    if (!frame && !dead) frame = requestAnimationFrame(loop);
  }

  const observer = new ResizeObserver(layout);
  observer.observe(canvas);
  document.fonts.load(`500 16px ${family}`, "{}").then(layout, () => {});
  document.fonts.ready.then(layout);

  return {
    /** Looks again at where the text is. */
    refresh: layout,
    point(p: { x: number; y: number } | null) {
      if (opts.still) return;
      pointer = p;
      wake();
    },
    setRunning(value: boolean) {
      running = value;
      last = performance.now();
      wake();
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
