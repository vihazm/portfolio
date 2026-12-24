import { $, $$, clamp, ease, lerp, prefersReducedMotion, view } from "@/lib/motion";
import { makePeopleArt } from "./people-art";

const smooth = (p, from, to) => {
  const x = clamp((p - from) / (to - from));
  return x * x * (3 - 2 * x);
};
const bump = (p, center, width) => Math.exp(-(((p - center) / width) ** 2));

/* Scroll range over which each line of the statement lights up. */
const LINE_RANGES = [
  [-0.03, 0.2],
  [0.29, 0.42],
  [0.53, 0.63],
  [0.76, 0.92],
];
const activeLine = (p) => (p < 0.27 ? 0 : p < 0.505 ? 1 : p < 0.735 ? 2 : 3);

const PAD_X = 120;
const PAD_Y = 60;
const PEOPLE = 12;

/* One scroll position drives the whole story: sketch, ship, hold, simplify, people. */
export function statement(section, scope) {
  const still = prefersReducedMotion();
  const stage = $(".act", section);
  const screen = $(".ob", section);
  const part = (selector) => $(selector, screen);
  const shipped = part(".sc");
  const shippedInner = part(".sc-in");
  const shade = part(".sc-dim");
  const wire = part(".wr");
  const wireInner = part(".wr-in");
  const halo = part(".gw");
  const sweep = part(".bm");
  const dusk = part(".dk");
  const button = part(".bt1");
  const buttonGlow = part(".bt1 i");
  const ripple = part(".rp");
  const cursor = part(".cu");
  const flash = part(".fl");
  const pieces = $$(".pc", screen).map((el) => ({
    el,
    shadow: el.firstElementChild,
    lift: Number(el.dataset.lift),
  }));
  // People pass both behind and in front of the screen, so there is a canvas on each side.
  const canvases = $$("canvas", section);
  const [g, front] = canvases.map((canvas) => canvas.getContext("2d"));
  const lines = $$(".bt", section);
  const wordsByLine = lines.map((line) => $$(".wd", line));
  const text = $(".tx p", section);
  const rail = $(".rl", section);
  const railFill = $("i", rail);
  const railDot = $("b", rail);

  let width = 0;
  let height = 0;
  let screenWidth = 1;
  let dpr = 1;
  let p = 0;
  let railPosition = 0;

  let screenHeight = 1;
  let railHeight = 0;
  let lineSpans = [];
  let canvasClear = true;
  let art = null;
  let artKey = "";
  let litKey = "";

  /* Only touches the page when a value really changed. */
  const applied = new Map();
  const put = (el, property, value) => {
    let known = applied.get(el);
    if (!known) applied.set(el, (known = {}));
    if (known[property] === value) return;
    known[property] = value;
    el.style[property] = value;
  };
  /* Fades a layer, and takes it out of the picture completely at zero. */
  const fade = (el, amount) => {
    const visible = amount > 0.002;
    put(el, "visibility", visible ? "visible" : "hidden");
    if (visible) put(el, "opacity", amount.toFixed(3));
  };

  const fit = () => {
    width = stage.clientWidth;
    height = stage.clientHeight;
    screenWidth = screen.offsetWidth;
    screenHeight = screen.offsetHeight;
    railHeight = rail.offsetHeight;
    const textHeight = text.offsetHeight || 1;
    lineSpans = lines.map((line) => [line.offsetTop / textHeight, line.offsetHeight / textHeight]);
    const density = Math.min(window.devicePixelRatio || 1, 2);
    const narrow = window.innerWidth <= 860;
    if (artKey !== `${density} ${narrow}`) {
      artKey = `${density} ${narrow}`;
      art = makePeopleArt(density, narrow);
    }
    dpr = density;
    canvases.forEach((canvas) => {
      canvas.width = (width + PAD_X * 2) * dpr;
      canvas.height = (height + PAD_Y * 2) * dpr;
    });
    canvasClear = true;
    screen.style.setProperty("--u", screenWidth / 1280);
  };

  const drawScreen = (t, entered) => {
    const ship = smooth(p, 0.07, 0.24);
    const lift = smooth(p, 0.3, 0.385) * (1 - smooth(p, 0.425, 0.485));
    const lock = bump(p, 0.49, 0.014);
    const focus = smooth(p, 0.53, 0.6) * (1 - smooth(p, 0.725, 0.77));
    const recede = smooth(p, 0.75, 0.87);

    if (ship < 1) wire.style.setProperty("--d", entered.toFixed(3));

    // Two windows slide in opposite directions while their contents stay put.
    const cutting = ship > 0 && ship < 1;
    put(shipped, "overflow", ship < 1 ? "hidden" : "visible");
    put(wire, "overflow", cutting ? "hidden" : "visible");
    put(wire, "visibility", ship < 1 ? "visible" : "hidden");
    // A hair of the picture stays in view under the sketch, so it is unpacked before it is needed.
    const hidden = Math.min(99.9, (1 - ship) * 100).toFixed(3);
    const gone = (ship * 100).toFixed(3);
    put(shipped, "transform", `translate3d(-${hidden}%,0,0)`);
    put(shippedInner, "transform", `translate3d(${hidden}%,0,0)`);
    put(wire, "transform", `translate3d(${gone}%,0,0)`);
    put(wireInner, "transform", `translate3d(-${gone}%,0,0)`);

    fade(sweep, Math.min(1, ship * 14) * (1 - smooth(ship, 0.93, 1)));
    put(sweep, "transform", `translate3d(${(ship * screenWidth).toFixed(1)}px,0,4px)`);
    fade(halo, 0.25 + ship * 0.55 + recede * 0.2 - focus * 0.35);
    fade(shade, lift * 0.62);
    fade(flash, lock);
    fade(dusk, focus);

    // Pieces get ready one by one, lying flat on the same picture, before they lift together.
    pieces.forEach((piece, i) => {
      const present = p > 0.241 + i * 0.012 && p < 0.485;
      put(piece.el, "visibility", present ? "visible" : "hidden");
      if (!present) return;
      put(piece.el, "transform", `translate3d(0,0,${(lift * piece.lift).toFixed(2)}px)`);
      put(piece.shadow, "opacity", lift.toFixed(3));
    });

    const press = bump(p, 0.672, 0.012);
    fade(button, Math.min(1, focus * 5));
    if (focus > 0) {
      const x = (1 - focus) * -0.311 * screenWidth;
      const y = (1 - focus) * 0.17 * screenHeight;
      const size = 0.364 + focus * 0.636 - press * 0.07;
      put(button, "transform", `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,2px) scale(${size.toFixed(4)})`);
      put(buttonGlow, "opacity", focus.toFixed(3));
    }

    const spread = clamp((p - 0.672) / 0.06);
    fade(ripple, (1 - spread) * Math.min(1, spread * 12));
    put(ripple, "transform", `translate(-50%,-50%) translateZ(3px) scale(${(0.25 + spread * 2.3).toFixed(3)})`);

    const glide = smooth(p, 0.575, 0.65);
    fade(cursor, focus > 0.02 ? smooth(p, 0.565, 0.6) * (1 - smooth(p, 0.71, 0.735)) : 0);
    put(cursor, "transform", `translateZ(6px) translate(${(20 + (1 - glide) * 620).toFixed(1)}%,${(8 + (1 - glide) * 430).toFixed(1)}%) scale(${(1 - press * 0.16).toFixed(3)})`);

    const float = still ? 0 : Math.sin(t * 0.6);
    const flat = Math.max(focus, recede);
    const rotateY = lerp(lerp(-27, -15, ship) - lift * 17, 0, flat) + float * 1.2 * (1 - flat);
    const rotateX = lerp(lerp(13, 7, ship) + lift * 13 - lock * 3, 0, flat) + float * 0.7;
    const scale = lerp(
      lerp(0.93, 0.98, ship) - lift * 0.12 + lock * 0.018,
      width < 620 ? 0.62 : 0.6,
      recede
    );
    put(screen, "transform", `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`);
  };

  const wipe = () => {
    [g, front].forEach((c) => {
      c.setTransform(dpr, 0, 0, dpr, PAD_X * dpr, PAD_Y * dpr);
      c.clearRect(-PAD_X, -PAD_Y, width + PAD_X * 2, height + PAD_Y * 2);
    });
  };

  /* A rigid grid of ticked requirements loosens into people around the product. */
  const drawPeople = (t) => {
    const appear = smooth(p, 0.745, 0.785);
    const loosen = smooth(p, 0.79, 0.88);
    const small = width < 620;
    const gap = small ? 50 : 76;
    const cx = width / 2;
    const cy = height / 2;
    const radiusX = Math.min(width * 0.5 - (small ? 14 : 6), screenWidth * 0.56);
    const radiusY = Math.min(height * 0.41, screenWidth * 0.33);

    if (appear <= 0.002) {
      art.prepare();
      if (canvasClear) return;
      canvasClear = true;
      wipe();
      return;
    }
    canvasClear = false;
    wipe();

    if (loosen > 0.02) {
      for (const [scale, alpha] of [[1, 0.2], [0.8, 0.1], [1.19, 0.08]]) {
        g.strokeStyle = `rgba(143,189,226,${alpha * loosen})`;
        g.lineWidth = 1;
        g.beginPath();
        g.ellipse(cx, cy, radiusX * scale, radiusY * scale, 0, 0, 7);
        g.stroke();
      }
      for (let i = 0; i < 90; i++) {
        const angle = i * 2.39996 + t * 0.035 * (i % 2 ? 1 : -1);
        const spread = 0.8 + ((i * 37) % 41) / 100;
        g.fillStyle = `rgba(190,222,252,${loosen * (0.16 + (0.4 * ((i * 13) % 10)) / 10)})`;
        g.beginPath();
        g.arc(
          cx + Math.cos(angle) * radiusX * spread,
          cy + Math.sin(angle) * radiusY * spread,
          0.7 + (i % 4) * 0.4,
          0,
          7
        );
        g.fill();
      }
    }

    const behind = [];
    for (let i = 0; i < PEOPLE; i++) {
      const column = i % 4;
      const row = Math.floor(i / 4);
      const m = smooth(loosen * 1.45 - (i % 6) * 0.09, 0, 1);
      const angle = (i / 12) * 6.2832 + t * 0.09 - 1.2 + (1 - m) * 1.1;
      const depth = Math.sin(angle);
      const x = lerp((column - 1.5) * gap, Math.cos(angle) * radiusX, m);
      const y = lerp((row - 1) * gap, depth * radiusY, m);
      const scale = lerp(1, 1 + depth * 0.16, m) * (0.7 + 0.3 * appear);
      const opacity =
        clamp(appear * 2.2 - (column + row) * 0.2) * lerp(1, 0.74 + 0.26 * (depth * 0.5 + 0.5), m);

      const tile = [m, cx + x, cy + y, scale, opacity];
      if (m < 0.5 || depth > -0.35) art.draw(front, ...tile);
      else behind.push(tile);

      if (m > 0.3) {
        const strength = (m - 0.3) / 0.7;
        const thread = g.createLinearGradient(cx, cy, cx + x, cy + y);
        thread.addColorStop(0, "rgba(143,189,226,0)");
        thread.addColorStop(0.45, `rgba(143,189,226,${0.1 * strength})`);
        thread.addColorStop(1, `rgba(169,208,242,${0.45 * strength})`);
        g.strokeStyle = thread;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(cx, cy);
        g.lineTo(cx + x, cy + y);
        g.stroke();
      }
    }
    behind.forEach((tile) => art.draw(g, ...tile));
  };

  const lightText = () => {
    const now = activeLine(p);
    const lit = lines.map((_, i) => {
      const [from, to] = LINE_RANGES[i];
      return Math.max(0, Math.ceil(((p - from) / (to - from)) * wordsByLine[i].length - 0.2));
    });
    const complete = p > 0.955;
    const key = `${now} ${lit} ${complete}`;
    if (key !== litKey) {
      litKey = key;
      lines.forEach((line, i) => {
        line.classList.toggle("now", i === now);
        wordsByLine[i].forEach((word, n) => word.classList.toggle("on", n < lit[i]));
      });
      text.classList.toggle("all", complete);
    }

    const [from, to] = LINE_RANGES[now];
    const [start, span] = lineSpans[now];
    const target = start + span * clamp((p - from) / (to - from));
    railPosition = still ? 1 : lerp(railPosition, target, 0.14);
    put(railFill, "transform", `scaleY(${railPosition.toFixed(4)})`);
    put(railDot, "transform", `translate3d(0,${(railPosition * railHeight).toFixed(1)}px,0)`);
  };

  const draw = (t, entered) => {
    drawScreen(t, entered);
    drawPeople(t);
    lightText();
  };

  fit();
  const refit = () => {
    if (!stage.clientWidth) return;
    fit();
    if (still) draw(0, 1);
  };
  scope.resize(stage, refit);
  scope.whenFontsReady(refit);

  if (still) {
    p = 1;
    draw(0, 1);
    return;
  }

  const place = scope.place(section);
  scope.live((ms, dt) => {
    if (!place.isNear(80)) return;
    p += (place.progress - p) * ease(110, dt);
    draw(ms / 1000, clamp((view.height * 0.75 - place.top) / (view.height * 0.75)));
  });
}
