// 3D page flythrough, inside the computer.
// The page is a ribbon lying on a circuit board. To travel, it tilts back and keeps
// scrolling down: it slides up and away into the dark while chips, server racks and
// glowing traces stream past on both sides; the next page slides in from below at the
// same speed, then tilts up.
//
// Only the page itself is a 3D-transformed element, and its motion is handed to the browser
// as a Web Animation, so it runs on the compositor and stays smooth even when the main
// thread is busy. Everything around it is drawn on one canvas with the same camera maths,
// timed off that animation's clock so the two stay locked together.
//   flyOut(href, label)  leave for another page (the next page calls flyIn)
//   flyIn()              arrive on this page from the board
//   flyScroll(y)         travel to a spot on this page
//   overview()           3D view of this page: scroll to fly, click to land

const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const page = document.querySelector(".page");
const space = document.querySelector(".space");
const cv = space?.querySelector("canvas");
const ok = !!(page && space && cv && !reduce);
const ctx = cv?.getContext("2d", { alpha: false });

const P = 1100, TILT = 56, PUSH = -320, SC = 0.58, SPAN = 6400;
const st = { a: 0, z: 0, s: 1, rz: 0, along: 0, S: 0, w: 0, wbase: 0, word: "", op: 1 };
let busy = false, mode = "", raf = 0, W = 0, H = 0, DPR = 1, PH = 0;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const E = {
  io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  in: (t) => t * t * t,
  out: (t) => 1 - Math.pow(1 - t, 3),
};
const tf = () => `perspective(${P}px) translateZ(${st.z.toFixed(1)}px) rotateX(${st.a.toFixed(2)}deg) rotateZ(${st.rz.toFixed(2)}deg) scale(${st.s.toFixed(4)}) translateY(${(-st.along).toFixed(1)}px)`;
const apply = () => { page.style.transform = tf(); page.style.opacity = String(st.op); };

// Run a move: at(t) sets the camera for t ms in. The page's part is sampled into keyframes
// and played by the browser; the canvas follows the animation's own clock.
function play(ms, at) {
  const N = Math.max(16, Math.round(ms / 20)), frames = [];
  for (let i = 0; i <= N; i++) { at((ms * i) / N); frames.push({ offset: i / N, transform: tf(), opacity: st.op }); }
  at(0); apply();
  let an = null;
  try { an = page.animate(frames, { duration: ms, easing: "linear", fill: "forwards" }); } catch (e) {}
  return new Promise((res) => {
    const t0 = performance.now();
    let done = false;
    const end = () => {
      if (done) return;
      done = true; cancelAnimationFrame(raf);
      at(ms); apply(); draw(performance.now());
      an?.cancel();
      res();
    };
    const loop = (now) => {
      const t = an ? an.currentTime ?? 0 : now - t0;
      at(Math.min(ms, t));
      if (!an) apply();
      draw(now);
      if (t >= ms) end(); else raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    an?.finished.then(end, end);
  });
}
const k01 = (t, t0, ms) => clamp((t - t0) / ms, 0, 1);
const tilt = (k) => { st.a = TILT * k; st.z = PUSH * k; st.s = 1 - (1 - SC) * k; st.rz = -1.2 * k; };

// where the bottom edge of the screen lands on the tilted page, and how far below it can be drawn
const RAD = (TILT * Math.PI) / 180, kc = Math.cos(RAD) * SC, ks = Math.sin(RAD) * SC;
const screenBelow = (d) => (d * kc * P) / (P - PUSH - d * ks);
const D_MAX = (P - PUSH - 90) / ks;
const bottomD = (vh) => { let lo = 0, hi = D_MAX; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (screenBelow(m) < vh / 2) lo = m; else hi = m; } return lo; };

// ── camera: the same transform CSS applies to the page, done by hand ─────────
let ca = 1, sa = 0, cr = 1, sr = 0;
// (X, Y) on the board, measured from the middle of the screen like the page; Hh straight up off it
function pt(X, Y, Hh = 0) {
  const s = st.s, x1 = s * X, y1 = s * Y, h1 = s * Hh;
  const x2 = x1 * cr - y1 * sr, y2 = x1 * sr + y1 * cr;
  const y3 = y2 * ca - h1 * sa, z3 = y2 * sa + h1 * ca + st.z;
  const den = P - z3;
  if (den < 40) return null;
  const f = P / den;
  return [W / 2 + x2 * f, H / 2 + y3 * f, f];
}

// ── the board ───────────────────────────────────────────────────────────────
const G = "#5fd39a", G2 = "#b8f2d2", AMBER = "#ffcf6b";
let props = [], traces = [];
const rnd = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
function build() {
  const half = innerWidth / 2, R = rnd(26);
  // circuit traces down both sides: straight runs with 45° jogs, repeating every SPAN
  traces = [];
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
    let x = side * (half + 70 + i * 120 + R() * 50), y = 0;
    const pts = [[x, y]];
    while (y < SPAN - 300) {
      y = Math.min(SPAN - 300, y + 220 + R() * 520); pts.push([x, y]);
      if (R() < 0.6 && y < SPAN - 420) { const dx = side * (R() < 0.5 ? -1 : 1) * (40 + R() * 70); x += dx; y += Math.abs(dx); pts.push([x, y]); }
    }
    traces.push({ pts, speed: 0.9 + R() * 1.4, off: R(), hot: i % 3 === 1 ? AMBER : G });
  }
  // chips, heatsinks and server racks
  const labels = ["KAYA", "ONDO", "NUS", "λ", "∑", "∫dx", "π", "TY-26", "SQL", "f(x)", "∞", "NYC", "GPU", "RAM"];
  props = Array.from({ length: 24 }, (_, i) => {
    const left = i % 2 === 0, kind = i % 4 === 1 ? "rack" : i % 4 === 3 ? "sink" : "chip";
    const w = kind === "rack" ? 110 + ((i * 13) % 50) : 150 + ((i * 37) % 120);
    const d = kind === "rack" ? 120 + ((i * 11) % 60) : 120 + ((i * 29) % 90);
    const h = kind === "rack" ? 260 + ((i * 53) % 240) : kind === "sink" ? 70 + ((i * 7) % 40) : 26 + ((i * 7) % 22);
    const gap = 60 + ((i * 89) % 340);
    return { kind, w, d, h, x: left ? -half - gap - w : half + gap, y0: (i / 24) * SPAN, label: labels[i % labels.length], blink: 0.6 + (i % 5) * 0.23, left };
  });
}

// things that never change during a flight are drawn once and stamped
let over = null, poolG = null, poolA = null, wordTex = null, wordKey = "";
function resize() {
  DPR = Math.min(1.25, devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cv.style.width = W + "px"; cv.style.height = H + "px";
  cv.style.opacity = "1";
  // fog at the horizon and a soft vignette, as one overlay
  over = document.createElement("canvas");
  over.width = cv.width; over.height = cv.height;
  const o = over.getContext("2d");
  o.scale(DPR, DPR);
  const fg = o.createLinearGradient(0, 0, 0, H); fg.addColorStop(0, "rgba(7,9,12,1)"); fg.addColorStop(0.12, "rgba(7,9,12,0.9)"); fg.addColorStop(0.42, "rgba(7,9,12,0)");
  o.fillStyle = fg; o.fillRect(0, 0, W, H);
  const vg = o.createRadialGradient(W / 2, H * 0.6, Math.min(W, H) * 0.35, W / 2, H * 0.6, Math.max(W, H) * 0.85); vg.addColorStop(0, "rgba(7,9,12,0)"); vg.addColorStop(1, "rgba(7,9,12,0.55)");
  o.fillStyle = vg; o.fillRect(0, 0, W, H);
  poolG = ctx.createRadialGradient(0.5, 0.5, 0, 0.5, 0.5, 0.5); poolG.addColorStop(0, "rgba(95,211,154,0.28)"); poolG.addColorStop(1, "rgba(95,211,154,0)");
  poolA = ctx.createRadialGradient(0.5, 0.5, 0, 0.5, 0.5, 0.5); poolA.addColorStop(0, "rgba(255,207,107,0.2)"); poolA.addColorStop(1, "rgba(95,211,154,0)");
}
// the destination word, rendered once as a face and a side texture
function wordTextures() {
  if (wordKey === st.word && wordTex) return wordTex;
  ctx.font = "700 220px 'Inter Tight', 'Helvetica Neue', Arial, sans-serif";
  const tw = Math.ceil(Math.max(1, ctx.measureText(st.word).width));
  const mk = (fill) => {
    const c = document.createElement("canvas"); c.width = tw + 4; c.height = 240;
    const g = c.getContext("2d"); g.font = ctx.font; g.textBaseline = "alphabetic"; g.fillStyle = fill; g.fillText(st.word, 0, 190);
    return c;
  };
  wordKey = st.word;
  return (wordTex = { tw, face: mk("#f4f2ed"), side: mk("rgb(176,190,182)") });
}

function quad(a, b, c, d) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); }
// map a local w×h rectangle onto three projected corners (close enough for small things)
function affine(p00, p10, p01, w, h) { ctx.setTransform(DPR * (p10[0] - p00[0]) / w, DPR * (p10[1] - p00[1]) / w, DPR * (p01[0] - p00[0]) / h, DPR * (p01[1] - p00[1]) / h, DPR * p00[0], DPR * p00[1]); }
const reset = () => ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
const fade = (Y) => clamp((Y + 5200) / 2600, 0, 1); // far things melt into the dark
const wrapY = (y) => (((y % SPAN) + SPAN) % SPAN) - SPAN * 0.7;

function draw(now) {
  const t = now / 1000, world = st.wbase - st.along;
  ca = Math.cos((st.a * Math.PI) / 180); sa = Math.sin((st.a * Math.PI) / 180);
  cr = Math.cos((st.rz * Math.PI) / 180); sr = Math.sin((st.rz * Math.PI) / 180);
  reset();
  ctx.fillStyle = "#07090c"; ctx.fillRect(0, 0, W, H);
  const FAR = -SPAN * 0.7, NEAR = Math.min(D_MAX - 60, SPAN * 0.3), XS = W / st.s / 2 + 1700;

  // grid
  ctx.lineWidth = 1; ctx.strokeStyle = "rgb(95,211,154)";
  ctx.globalAlpha = 0.14; ctx.beginPath();
  for (let X = -Math.ceil(XS / 140) * 140; X <= XS; X += 140) {
    const a = pt(X, FAR * 0.6), b = pt(X, NEAR); if (!a || !b) continue;
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
  }
  ctx.stroke();
  const off = ((world % 140) + 140) % 140;
  for (let Y = FAR + off; Y < NEAR; Y += 140) {
    const f = fade(Y); if (f < 0.04) continue;
    const a = pt(-XS, Y), b = pt(XS, Y); if (!a || !b) continue;
    ctx.globalAlpha = 0.2 * f;
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // traces: soft glow, bright core, pads at the corners, data running along — all batched
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  const lines = new Path2D(), pads = new Path2D(), pulses = [];
  for (const tr of traces) {
    for (const rep of [-1, 0, 1]) {
      const base = wrapY(world) + rep * SPAN;
      if (base + SPAN < FAR - 700 || base > NEAR) continue;
      let prev = null;
      for (const [x, y] of tr.pts) {
        const Y = y + base;
        const q = Y < FAR - 700 || Y > NEAR ? null : pt(x, Y);
        if (q) {
          if (prev) lines.lineTo(q[0], q[1]); else lines.moveTo(q[0], q[1]);
          if (Y > FAR + 600) { const r = 3.2 * q[2]; pads.moveTo(q[0] + r, q[1]); pads.arc(q[0], q[1], r, 0, 6.283); }
        }
        prev = q;
      }
      const u = (t * tr.speed * 0.16 + tr.off) % 1, n = tr.pts.length - 1, k = Math.floor(u * n), f = u * n - k;
      const A = tr.pts[k], B = tr.pts[k + 1];
      if (!A || !B) continue;
      const Y = A[1] + (B[1] - A[1]) * f + base;
      const q = Y > FAR && Y < NEAR ? pt(A[0] + (B[0] - A[0]) * f, Y) : null;
      if (q) pulses.push([q, tr.hot, fade(Y)]);
    }
  }
  ctx.strokeStyle = "rgba(95,211,154,0.10)"; ctx.lineWidth = 7; ctx.stroke(lines);
  ctx.strokeStyle = "rgba(160,235,195,0.45)"; ctx.lineWidth = 1.6; ctx.stroke(lines);
  ctx.fillStyle = "#07090c"; ctx.fill(pads);
  ctx.strokeStyle = "rgba(184,242,210,0.55)"; ctx.lineWidth = 1.4; ctx.stroke(pads);
  for (const [q, c, f] of pulses) {
    ctx.fillStyle = c;
    ctx.globalAlpha = 0.22 * f; ctx.beginPath(); ctx.arc(q[0], q[1], 13 * q[2], 0, 6.283); ctx.fill();
    ctx.globalAlpha = f; ctx.beginPath(); ctx.arc(q[0], q[1], 4.5 * q[2], 0, 6.283); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // rails along the page edges, with a ruler in the page's own pixels
  const RX = W / 2 + 26;
  for (const side of [-1, 1]) {
    const a = pt(side * RX, FAR), b = pt(side * RX, NEAR); if (!a || !b) continue;
    const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, "rgba(95,211,154,0)"); g.addColorStop(0.5, "rgba(95,211,154,0.6)"); g.addColorStop(1, "rgba(184,242,210,1)");
    ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
    ctx.lineWidth = 10; ctx.globalAlpha = 0.25; ctx.stroke();
    ctx.lineWidth = 2; ctx.globalAlpha = 1; ctx.stroke();
  }
  ctx.font = "500 26px 'JetBrains Mono', monospace"; ctx.textBaseline = "middle"; ctx.fillStyle = G2;
  for (let y = 500; y < PH; y += 500) {
    const Y = y - (st.S + H / 2) - st.along; if (Y < FAR || Y > NEAR - 60) continue;
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? -RX - 150 : RX + 24;
      const a = pt(x0, Y - 20), b = pt(x0 + 126, Y - 20), c = pt(x0, Y + 20); if (!a || !b || !c) continue;
      ctx.globalAlpha = 0.8 * fade(Y) * clamp(st.a / 25, 0, 1);
      affine(a, b, c, 126, 40);
      ctx.fillRect(side < 0 ? 96 : 0, 19, 30, 2);
      ctx.textAlign = side < 0 ? "right" : "left"; ctx.fillText(String(y), side < 0 ? 88 : 38, 20);
      reset();
    }
  }
  ctx.textAlign = "left"; ctx.globalAlpha = 1;

  // chips and racks, far ones first
  props.map((p) => ({ p, Y: wrapY(p.y0 + world) })).filter((o) => o.Y > FAR && o.Y < NEAR - o.p.d).sort((a, b) => a.Y - b.Y).forEach(({ p, Y }) => drawProp(p, Y, t));

  // where we're going, in big letters standing on the board
  if (st.word) {
    const u = st.w - st.along;
    const op = clamp(1 - Math.abs(u) / 3000, 0, 1) * clamp(st.a / 30, 0, 1);
    if (op > 0.01 && u > FAR && u < NEAR - 140) {
      const { tw, face, side } = wordTextures();
      for (let lv = 6; lv >= 0; lv--) {
        const a = pt(-tw / 2, u - 110, lv * 7), b = pt(tw / 2, u - 110, lv * 7), c = pt(-tw / 2, u + 110, lv * 7); if (!a || !b || !c) continue;
        affine(a, b, c, tw, 220);
        ctx.globalAlpha = op * (lv ? 0.32 + (6 - lv) * 0.1 : 1);
        ctx.drawImage(lv ? side : face, 0, 0);
      }
      reset(); ctx.globalAlpha = 1;
    }
  }

  // fog at the horizon, soft vignette
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(over, 0, 0); reset();
}

function drawProp(p, Y, t) {
  const { x, w, d, h } = p, fd = fade(Y), near = Y + d;
  // a pool of light under it
  const g0 = pt(x - 70, Y - 70), g1 = pt(x + w + 70, Y - 70), g2 = pt(x - 70, near + 70);
  if (g0 && g1 && g2) {
    affine(g0, g1, g2, 1, 1);
    ctx.globalAlpha = fd; ctx.fillStyle = p.kind === "rack" ? poolA : poolG; ctx.fillRect(0, 0, 1, 1);
    reset();
  }
  const b00 = pt(x, Y), b10 = pt(x + w, Y), b01 = pt(x, near), b11 = pt(x + w, near);
  const t00 = pt(x, Y, h), t10 = pt(x + w, Y, h), t01 = pt(x, near, h), t11 = pt(x + w, near, h);
  if (![b00, b10, b01, b11, t00, t10, t01, t11].every(Boolean)) { ctx.globalAlpha = 1; return; }
  ctx.globalAlpha = fd;
  if (p.kind !== "rack") {
    const e = 14, q0 = pt(x - e, Y - e), q1 = pt(x + w + e, Y - e), q2 = pt(x + w + e, near + e), q3 = pt(x - e, near + e);
    if (q0 && q1 && q2 && q3) { quad(q0, q1, q2, q3); ctx.setLineDash([5, 6]); ctx.strokeStyle = "rgba(220,226,222,0.55)"; ctx.lineWidth = Math.max(1, 5 * b01[2]); ctx.stroke(); ctx.setLineDash([]); }
  }
  // near face, the side facing the page, then the top
  ctx.lineWidth = 1; ctx.strokeStyle = "rgba(184,242,210,0.35)";
  quad(b01, b11, t11, t01); ctx.fillStyle = "#151a21"; ctx.fill(); ctx.stroke();
  if (p.left) quad(b10, b11, t11, t10); else quad(b00, b01, t01, t00);
  ctx.fillStyle = "#0e1218"; ctx.fill(); ctx.stroke();
  if (p.kind === "rack") {
    affine(t01, t11, b01, w, h);
    const slots = new Path2D(), offL = new Path2D(), grn = new Path2D(), amb = new Path2D();
    for (let r = 0, rows = Math.floor(h / 22); r < rows; r++) {
      slots.rect(8, r * 22 + 18, w - 16, 3);
      for (let k = 0; k < 3; k++) {
        const on = Math.sin(t * (2 + k) * p.blink + r * 1.7 + k * 2.1) > 0.1;
        (on ? (k === 1 ? amb : grn) : offL).rect(12 + k * 12, r * 22 + 6, 6, 6);
      }
    }
    ctx.fillStyle = "#0a0d12"; ctx.fill(slots);
    ctx.fillStyle = "#1d2a24"; ctx.fill(offL);
    ctx.fillStyle = G; ctx.fill(grn);
    ctx.fillStyle = AMBER; ctx.fill(amb);
    reset();
  }
  quad(t00, t10, t11, t01);
  ctx.fillStyle = p.kind === "sink" ? "#3f4653" : "#2c323c"; ctx.fill(); ctx.strokeStyle = "rgba(220,240,228,0.55)"; ctx.lineWidth = 1.4; ctx.stroke();
  affine(t00, t10, t01, w, d);
  if (p.kind === "sink") { ctx.fillStyle = "rgba(10,12,16,0.75)"; for (let k = 10; k < w - 6; k += 14) ctx.fillRect(k, 6, 6, d - 12); }
  ctx.font = `600 ${p.kind === "rack" ? 20 : 26}px 'JetBrains Mono', monospace`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = p.kind === "rack" ? AMBER : G2; ctx.fillText(p.label, w / 2, d / 2);
  ctx.fillStyle = Math.sin(t * 4 * p.blink) > 0 ? G : "#16352a"; ctx.beginPath(); ctx.arc(w - 14, 14, 6, 0, 6.283); ctx.fill();
  ctx.textAlign = "left";
  reset(); ctx.globalAlpha = 1;
}

function render(now = performance.now()) { apply(); draw(now); }

// only paint the stretch of page that can be seen, so the flight stays smooth
const clipTo = (from, to) => { const Hh = page.scrollHeight; page.style.clipPath = `inset(${Math.max(0, from)}px 0 ${Math.max(0, Hh - to)}px 0)`; };

function enter() {
  if (!props.length) build();
  resize();
  st.S = scrollY;
  st.along = 0;
  PH = page.scrollHeight;
  root.style.scrollBehavior = "auto";
  page.style.top = -st.S + "px";
  page.style.transformOrigin = `50% ${st.S + innerHeight / 2}px`;
  st.op = 1;
  root.classList.add("flying");
  dispatchEvent(new Event("fly:start"));
  render();
}
function exit(y) {
  cancelAnimationFrame(raf);
  page.getAnimations?.().forEach((a) => a.cancel());
  root.classList.remove("flying", "overview");
  page.style.transform = page.style.transformOrigin = page.style.top = page.style.clipPath = page.style.opacity = "";
  st.a = st.z = st.rz = st.along = 0; st.s = st.op = 1; st.word = "";
  scrollTo(0, y);
  root.style.scrollBehavior = "";
  root.style.removeProperty("--fly-bg");
  cv.style.opacity = "0";
  busy = false; mode = "";
  dispatchEvent(new Event("fly:end"));
  dispatchEvent(new Event("scroll"));
}

const OUT_MS = 1150;
export async function flyOut(href, label) {
  if (!ok) { location.href = href; return; }
  if (busy) return;
  busy = true;
  enter();
  const vh = innerHeight, L = vh * 2.2;
  clipTo(st.S - vh * 1.2, st.S + Math.min(L + vh * 1.2, D_MAX - 120 + vh / 2));
  st.word = (label || "Tay Yong").toUpperCase();
  const uEnd = vh * 0.28;
  st.w = L + uEnd;
  await play(OUT_MS + 160, (t) => {
    tilt(E.io(k01(t, 0, 560)));
    const k = k01(t, 160, OUT_MS);
    st.along = L * E.in(k);
    st.op = 1 - clamp((k - 0.5) / 0.5, 0, 1);
  });
  // hand the next page the frame we stopped on, so nothing flashes while it loads
  const info = { label: st.word, w: (st.wbase - st.along) % SPAN, u: uEnd, v: (3 * L) / OUT_MS };
  let img = "";
  try { img = cv.toDataURL("image/jpeg", 0.6); } catch (e) {}
  try { sessionStorage.setItem("ty-fly", JSON.stringify({ ...info, img })); } catch (e) { try { sessionStorage.setItem("ty-fly", JSON.stringify(info)); } catch (e2) {} }
  location.href = href;
}

export async function flyIn() {
  if (!ok || !root.classList.contains("fly-in")) { root.classList.remove("fly-in"); return; }
  busy = true;
  let info = {};
  try { info = JSON.parse(sessionStorage.getItem("ty-fly") || "{}"); sessionStorage.removeItem("ty-fly"); } catch (e) {}
  enter();
  const vh = innerHeight;
  st.word = info.label || "";
  tilt(1);
  // the new page starts just below the bottom of the screen and slides up into place
  const A = bottomD(vh) + vh / 2 + 40;
  const ms = clamp((3 * A) / (info.v || 3), 900, 1700);
  st.along = -A;
  st.w = (info.u ?? vh * 0.28) - A;
  st.wbase = (info.w || 0) - A;
  clipTo(st.S - vh * 1.2, st.S + Math.max(vh * 1.05, D_MAX - 120 - A + vh / 2));
  st.op = 0;
  render();
  root.classList.remove("fly-in");
  // give the first screen's pictures a moment to decode before they come into view
  const imgs = [...page.querySelectorAll("img")].filter((i) => i.getBoundingClientRect().top < vh * 1.5).slice(0, 8);
  await Promise.race([Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : null))), new Promise((r) => setTimeout(r, 200))]);
  await play(ms + 650, (t) => {
    const k = k01(t, 0, ms);
    st.along = -A * (1 - E.out(k));
    st.op = clamp(k / 0.3, 0, 1);
    tilt(1 - E.io(k01(t, ms, 650)));
  });
  exit(st.S);
}

export async function flyScroll(y) {
  const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  y = clamp(y, 0, max);
  if (!ok) { scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }); return; }
  if (busy) return;
  busy = true;
  enter();
  const d = y - st.S, vh = innerHeight;
  clipTo(Math.min(st.S, y) - vh * 1.2, Math.max(st.S, y) + vh * 2.2);
  await play(1500, (t) => {
    const k = t / 1500;
    tilt(Math.sin(k * Math.PI));
    st.along = d * E.io(k);
  });
  exit(y);
}

export async function overview() {
  if (!ok || busy) return;
  busy = true;
  enter();
  root.classList.add("overview");
  await play(750, (t) => tilt(E.io(t / 750)));
  mode = "overview";
  let target = 0;
  const lo = -st.S, hi = Math.max(0, page.scrollHeight - innerHeight) - st.S;
  const tick = (now) => { st.along += (clamp(target, lo - 300, hi + 300) - st.along) * 0.12; render(now); raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  const catcher = document.querySelector(".fly-catch");
  let drag = null, moved = 0;
  const onWheel = (e) => { e.preventDefault(); target += e.deltaY * 1.6; };
  const onDown = (e) => { drag = { y: e.clientY, t: target }; moved = 0; catcher.setPointerCapture(e.pointerId); };
  const onMove = (e) => { if (!drag) return; moved = Math.max(moved, Math.abs(e.clientY - drag.y)); target = drag.t - (e.clientY - drag.y) * 3; };
  const onUp = () => { const click = drag && moved < 6; drag = null; if (click) land(); };
  const onKey = (e) => { if (e.key === "Escape" || e.key === "Enter") land(); if (e.key === "ArrowDown") target += 400; if (e.key === "ArrowUp") target -= 400; };
  catcher.addEventListener("wheel", onWheel, { passive: false });
  catcher.addEventListener("pointerdown", onDown);
  catcher.addEventListener("pointermove", onMove);
  catcher.addEventListener("pointerup", onUp);
  addEventListener("keydown", onKey);
  async function land() {
    if (mode !== "overview") return;
    mode = "landing";
    cancelAnimationFrame(raf);
    catcher.removeEventListener("wheel", onWheel);
    catcher.removeEventListener("pointerdown", onDown);
    catcher.removeEventListener("pointermove", onMove);
    catcher.removeEventListener("pointerup", onUp);
    removeEventListener("keydown", onKey);
    const from = st.along, to = clamp(target, lo, hi);
    await play(800, (t) => { const k = E.io(t / 800); st.along = from + (to - from) * k; tilt(1 - k); });
    exit(st.S + to);
  }
}
export const flyReady = ok;
export const isFlying = () => busy;

addEventListener("resize", () => { if (busy) { resize(); render(); } });
addEventListener("pageshow", (e) => { if (e.persisted) { root.classList.remove("fly-in"); if (root.classList.contains("flying")) exit(st.S); } });
