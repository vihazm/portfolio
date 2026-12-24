import { $, $$, clamp, ease, prefersReducedMotion, view } from "@/lib/motion";
import { makeSphereArt } from "./sphere-art";

const PAD = 100;
const APPEAR = 0.7;
const MAX_SCALE = 1.2;
const STEP = 1 / 60;
const NARROW = 760;
/* Field height at which spheres are full size; shorter fields shrink them, down to a limit. */
const FULL_HEIGHT = { wide: 640, narrow: 720 };
const SMALLEST = 0.76;
const SMALLEST_TEXT = 13;

/* Resting centre of each group, as fractions of the field. */
const CENTERS = {
  wide: [[0.18, 0.5], [0.41, 0.24], [0.44, 0.76], [0.63, 0.4], [0.85, 0.55]],
  narrow: [[0.32, 0.2], [0.78, 0.36], [0.26, 0.52], [0.76, 0.63], [0.42, 0.86]],
};

/*
 * Glass spheres: springs pull each one to its group, collisions keep them apart,
 * and a single light source, the cursor, lights them all.
 */
export function glass(root, scope) {
  const still = prefersReducedMotion();
  const field = $(".field", root);
  const canvas = $("canvas", field);
  const g = canvas.getContext("2d");
  const glow = $(".glow", field);
  const buttons = $$(".cat button", root);
  const light = { x: 0, y: 0, tx: null, ty: null };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let active = -1;
  let centers = [];
  let running = still;
  let dragged = null;
  let presence = still ? 1 : 0;

  const spheres = $$("li", field).map((el, i) => ({
    el,
    groups: el.dataset.groups.split(" ").map(Number),
    x: 0, y: 0, vx: 0, vy: 0, r: 50,
    scale: still ? 1 : 0.2,
    lit: 0,
    shownLight: -1,
    art: null,
    phase: i * 1.7,
    entered: false,
  }));
  const groups = CENTERS.wide.map((_, k) => spheres.filter((s) => s.groups.includes(k)));

  const fit = (first) => {
    const narrow = field.clientWidth < NARROW;
    const oldWidth = width;
    const oldHeight = height;
    width = field.clientWidth;
    height = field.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = (width + PAD * 2) * dpr;
    canvas.height = (height + PAD * 2) * dpr;
    glow.style.width = `${width * (narrow ? 1.2 : 0.6)}px`;

    const fits = clamp(height / FULL_HEIGHT[narrow ? "narrow" : "wide"], SMALLEST, 1);
    spheres.forEach((s) => {
      s.el.style.fontSize = `${Math.max(SMALLEST_TEXT, (narrow ? 15 : 20) * fits)}px`;
      const label = s.el.firstElementChild.offsetWidth / 2;
      s.r = Math.max((narrow ? 36 : 62) * fits, label + (narrow ? 10 : 24) * fits);
      s.el.style.width = s.el.style.height = `${s.r * 2}px`;
      s.art = makeSphereArt(s.r, dpr * MAX_SCALE);
    });
    centers = CENTERS[narrow ? "narrow" : "wide"].map(([x, y]) => [x * width, y * height]);

    if (first) {
      spheres.forEach((s, i) => {
        const [cx, cy] = centers[s.groups[0]];
        s.x = cx + Math.cos(i * 2.4) * width * 0.05;
        s.y = still ? cy + Math.sin(i * 2.4) * 40 : height * 1.15 + (i % 4) * 60;
      });
    } else if (oldWidth) {
      spheres.forEach((s) => {
        s.x *= width / oldWidth;
        s.y *= height / oldHeight;
      });
    }
  };

  const target = (s) => {
    const [cx, cy] = centers[s.groups[0]];
    if (active < 0) return [cx, cy, 13];
    if (s.groups.includes(active)) return [width / 2, height / 2, 34];
    const angle = Math.atan2(cy - height / 2, cx - width / 2 || 1);
    return [
      width / 2 + Math.cos(angle) * width * 0.46,
      height / 2 + Math.sin(angle) * height * 0.52 + (cy - height / 2) * 0.3,
      16,
    ];
  };

  const move = (s, dt, t, narrow) => {
    if (s === dragged) {
      s.vx = (light.x - s.x) * 14;
      s.vy = (light.y - s.y) * 14;
    } else {
      const [tx, ty, pull] = target(s);
      s.vx += ((tx - s.x) * pull + Math.sin(t * 0.5 + s.phase) * 26) * dt;
      s.vy += ((ty - s.y) * pull + Math.cos(t * 0.43 + s.phase * 1.3) * 26) * dt;
      if (light.tx != null && !dragged) {
        const dx = s.x - light.x;
        const dy = s.y - light.y;
        const distance = Math.hypot(dx, dy) || 1;
        const reach = s.r + 46;
        if (distance < reach) {
          const push = (1 - distance / reach) * 900 * dt;
          s.vx += (dx / distance) * push;
          s.vy += (dy / distance) * push;
        }
      }
      const damping = Math.exp(-4.6 * dt);
      s.vx *= damping;
      s.vy *= damping;
    }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    const size = active < 0 ? 1 : s.groups.includes(active) ? (narrow ? 1.12 : 1.2) : 0.8;
    s.scale += (size - s.scale) * (1 - Math.exp(-dt * 5));
  };

  const separate = (a, b, narrow) => {
    let dx = b.x - a.x;
    let dy = b.y - a.y;
    const distance = Math.hypot(dx, dy) || 0.01;
    const crossing = active >= 0 && a.groups.includes(active) !== b.groups.includes(active);
    const minimum = (a.r * a.scale + b.r * b.scale + (narrow ? 5 : 12)) * (crossing ? 0.8 : 1);
    if (distance >= minimum) return;
    const overlap = ((minimum - distance) / 2) * 0.55;
    dx /= distance;
    dy /= distance;
    if (a !== dragged) {
      a.x -= dx * overlap;
      a.y -= dy * overlap;
    }
    if (b !== dragged) {
      b.x += dx * overlap;
      b.y += dy * overlap;
    }
    const closing = (b.vx - a.vx) * dx + (b.vy - a.vy) * dy;
    if (closing < 0) {
      a.vx += dx * closing * 0.35;
      a.vy += dy * closing * 0.35;
      b.vx -= dx * closing * 0.35;
      b.vy -= dy * closing * 0.35;
    }
  };

  const step = (dt, t) => {
    const narrow = width < NARROW;
    spheres.forEach((s) => move(s, dt, t, narrow));
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < spheres.length; i++) {
        for (let j = i + 1; j < spheres.length; j++) separate(spheres[i], spheres[j], narrow);
      }
    }
    spheres.forEach((s) => {
      const r = s.r * s.scale;
      s.x = clamp(s.x, r, width - r);
      if (s.entered || s.y < height - r) {
        s.entered = true;
        s.y = clamp(s.y, r, height - r);
      }
    });
  };

  const paint = () => {
    const reach = width * (width < NARROW ? 0.95 : 0.44);
    glow.style.transform = `translate3d(${light.x}px,${light.y}px,0) translate(-50%,-50%)`;
    g.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr);
    g.clearRect(-PAD, -PAD, width + PAD * 2, height + PAD * 2);

    spheres.forEach((s) => {
      const distance = Math.hypot(light.x - s.x, light.y - s.y);
      const lit = clamp(1 - (distance - s.r) / reach) ** 1.5;
      s.lit =
        active < 0 ? lit : s.groups.includes(active) ? Math.max(0.62, lit) : lit * 0.3;
    });

    groups.forEach((members, k) => {
      for (let i = 1; i < members.length; i++) {
        const a = members[i - 1];
        const b = members[i];
        const alpha =
          active === k ? 0.75 : (active >= 0 ? 0.05 : 0.1) + (a.lit + b.lit) * 0.2;
        g.strokeStyle = `rgba(169,208,242,${Math.min(0.8, alpha)})`;
        g.lineWidth = active === k ? 1.6 : 1;
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.stroke();
      }
    });

    spheres.forEach((s) => {
      s.art.draw(g, s, light, presence);
      s.el.style.transform = `translate3d(${s.x - s.r}px,${s.y - s.r}px,0) scale(${s.scale})`;
      const label = Math.round(s.lit * 50) / 50;
      if (label !== s.shownLight) {
        s.shownLight = label;
        s.el.style.setProperty("--l", label);
      }
    });
  };

  const settle = () => {
    for (let i = 0; i < 500; i++) step(STEP, 0);
    paint();
  };

  fit(true);
  light.x = width * 0.5;
  light.y = height * 0.3;
  scope.resize(field, () => {
    // While a page is being left the field has no size.
    if (!field.clientWidth) return;
    if (field.clientWidth === width && field.clientHeight === height) return;
    fit();
    if (still) settle();
  });
  scope.whenFontsReady(() => {
    fit();
    if (still) settle();
  });

  buttons.forEach((button) => {
    const group = Number(button.dataset.group);
    scope.listen(button, "click", () => {
      active = active === group ? -1 : group;
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", String(Number(b.dataset.group) === active))
      );
      if (still) settle();
    });
  });

  const hint = (s) =>
    buttons.forEach((b) =>
      b.classList.toggle("hint", Boolean(s) && s.groups.includes(Number(b.dataset.group)))
    );
  spheres.forEach((s) => {
    scope.listen(s.el, "pointerenter", () => hint(s));
    scope.listen(s.el, "pointerleave", () => hint(null));
    scope.listen(s.el, "pointerdown", (e) => {
      if (e.pointerType === "touch" || still) return;
      dragged = s;
      s.el.setPointerCapture(e.pointerId);
    });
    const release = () => (dragged = null);
    scope.listen(s.el, "pointerup", release);
    scope.listen(s.el, "pointercancel", release);
  });
  scope.listen(field, "pointermove", (e) => {
    const rect = field.getBoundingClientRect();
    light.tx = e.clientX - rect.left;
    light.ty = e.clientY - rect.top;
  });
  scope.listen(field, "pointerleave", () => {
    if (!dragged) light.tx = null;
  });

  if (still) {
    field.classList.add("on");
    settle();
    return;
  }

  const place = scope.place(field);
  let pending = 0;
  let last = performance.now();
  scope.live((ms, dt) => {
    if (!place.isNear(160)) return;
    if (!running && place.top < view.height * 0.72) {
      running = true;
      field.classList.add("on");
    }
    const t = ms / 1000;
    const wandering = light.tx == null;
    const lx = wandering ? width * (0.5 + 0.37 * Math.sin(t * 0.36)) : light.tx;
    const ly = wandering ? height * (0.45 + 0.3 * Math.sin(t * 0.55 + 1)) : light.ty;
    const follow = ease(wandering ? 520 : 95, dt);
    light.x += (lx - light.x) * follow;
    light.y += (ly - light.y) * follow;
    if (running) {
      presence = Math.min(1, presence + dt / 1000 / APPEAR);
      pending = Math.min(pending + (ms - last) / 1000, 0.12);
      while (pending >= STEP) {
        step(STEP, t);
        pending -= STEP;
      }
    }
    last = ms;
    paint();
  });
}
