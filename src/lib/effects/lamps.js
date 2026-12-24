import { $, $$, ease, prefersReducedMotion, view } from "@/lib/motion";

const SWITCH_ON = 0.34;
const HOLD = 2.3;
const RISE = 34;
const BULB = 52;

/* One lamp per topic. They switch on in turn, then take the light one after another. */
export function lamps(root, scope) {
  const still = prefersReducedMotion();
  const stage = $(".stage", root);
  const topics = $$("li", stage);
  const canvas = $("canvas", stage);
  const g = canvas.getContext("2d");
  const levels = topics.map(() => 0);
  const dust = Array.from({ length: 130 }, () => ({
    x: Math.random(),
    y: Math.random(),
    speed: 0.4 + Math.random(),
    phase: Math.random() * 6.3,
    r: 0.5 + Math.random() * 1.1,
  }));
  let width = 0;
  let height = 0;
  let dpr = 1;
  let spots = [];
  let hovered = -1;
  let started = 0;

  /*
   * Every lamp is painted once at full strength: its beam, and the pool on the floor.
   * A frame then only fades those pictures and leans the beam, instead of repainting them.
   */
  const paintLamp = (spot) => {
    const drop = spot.floor - spot.top + RISE;
    const picture = (halfWidth, h, paint) => {
      const image = document.createElement("canvas");
      image.width = Math.ceil(halfWidth * 2 * dpr);
      image.height = Math.ceil(h * dpr);
      const c = image.getContext("2d");
      c.scale(dpr, dpr);
      c.translate(halfWidth, 0);
      c.globalCompositeOperation = "lighter";
      paint(c);
      return image;
    };

    const half = Math.max(spot.reach, BULB) + 2;
    const beam = picture(half, drop + BULB, (c) => {
      c.translate(0, BULB);
      for (let k = 1; k <= 12; k++) {
        const f = k / 12;
        const w = spot.reach * f;
        const light = c.createLinearGradient(0, 0, 0, drop);
        light.addColorStop(0, "rgba(205,230,255,.062)");
        light.addColorStop(0.35, "rgba(150,196,238,.034)");
        light.addColorStop(1, "rgba(111,155,196,.012)");
        c.fillStyle = light;
        c.beginPath();
        c.moveTo(-3 - 5 * f, 0);
        c.lineTo(3 + 5 * f, 0);
        c.lineTo(w, drop);
        c.lineTo(-w, drop);
        c.fill();
      }
      const bulb = c.createRadialGradient(0, 3, 0, 0, 3, BULB);
      bulb.addColorStop(0, "rgba(240,248,255,.8)");
      bulb.addColorStop(0.16, "rgba(180,216,250,.34)");
      bulb.addColorStop(1, "rgba(111,155,196,0)");
      c.fillStyle = bulb;
      c.fillRect(-BULB, 3 - BULB, BULB * 2, BULB * 2);
    });

    const pool = spot.reach * 1.12;
    const depth = pool * 0.17;
    const floor = picture(pool, depth * 2, (c) => {
      c.translate(0, depth);
      c.scale(1, 0.17);
      const light = c.createRadialGradient(0, 0, 0, 0, 0, pool);
      light.addColorStop(0, "rgba(190,222,252,.5)");
      light.addColorStop(0.55, "rgba(130,180,226,.2)");
      light.addColorStop(1, "rgba(111,155,196,0)");
      c.fillStyle = light;
      c.beginPath();
      c.arc(0, 0, pool, 0, 7);
      c.fill();
    });
    return { beam, floor, half, drop, pool, depth };
  };

  const fit = () => {
    const box = canvas.getBoundingClientRect();
    width = box.width;
    height = box.height;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    spots = topics.map((topic) => {
      const cell = topic.getBoundingClientRect();
      const label = $("span", topic).getBoundingClientRect();
      const spot = {
        x: cell.left - box.left + cell.width / 2,
        top: cell.top - box.top,
        floor: label.bottom - box.top + 14,
        reach: Math.min(cell.width * 0.56, 150),
      };
      return { ...spot, art: paintLamp(spot) };
    });
  };

  const drawLamp = (spot, level, sway) => {
    const { beam, floor, half, drop, pool, depth } = spot.art;
    g.globalAlpha = level;
    g.save();
    g.translate(spot.x, spot.top - RISE);
    g.transform(1, 0, sway / drop, 1, 0, 0);
    g.drawImage(beam, -half, -BULB, beam.width / dpr, beam.height / dpr);
    g.restore();
    g.drawImage(floor, spot.x + sway - pool, spot.floor - depth, floor.width / dpr, floor.height / dpr);
    g.globalAlpha = 1;
  };

  const drawDust = (t) => {
    dust.forEach((d) => {
      const x = ((d.x + Math.sin(t * 0.09 * d.speed + d.phase) * 0.025) % 1) * width;
      const y = ((((d.y - t * 0.012 * d.speed) % 1) + 1) % 1) * height;
      let lit = 0;
      spots.forEach((spot, i) => {
        if (y < spot.top || y > spot.floor) return;
        const w = (spot.reach * (y - spot.top + RISE)) / (spot.floor - spot.top + RISE);
        lit += Math.max(0, 1 - Math.abs(x - spot.x) / w) * levels[i];
      });
      if (lit <= 0.03) return;
      const twinkle = 0.6 + 0.4 * Math.sin(t * d.speed + d.phase);
      g.fillStyle = `rgba(215,236,255,${Math.min(0.75, lit * 0.8) * twinkle})`;
      g.beginPath();
      g.arc(x, y, d.r, 0, 7);
      g.fill();
    });
  };

  const draw = (t) => {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, width, height);
    g.globalCompositeOperation = "lighter";
    spots.forEach((spot, i) => {
      if (levels[i] >= 0.01) drawLamp(spot, levels[i], still ? 0 : Math.sin(t * 0.45 + i * 1.4) * 7);
    });
    drawDust(t);
    g.globalCompositeOperation = "source-over";
  };

  const refit = () => {
    // While a page is being left it has no size, and there is nothing to draw on.
    if (!stage.clientWidth) return;
    fit();
    if (still) draw(0);
  };
  fit();
  scope.resize(stage, refit);
  scope.whenFontsReady(refit);

  if (still) {
    levels.fill(0.8);
    topics.forEach((topic) => topic.style.setProperty("--l", 0.8));
    draw(0);
    return;
  }

  topics.forEach((topic, i) => {
    scope.listen(topic, "pointerenter", () => (hovered = i));
    scope.listen(topic, "pointerleave", () => (hovered = -1));
  });

  const intro = topics.length * SWITCH_ON + 0.9;
  const wanted = (i, elapsed) => {
    if (elapsed <= i * SWITCH_ON) return 0;
    if (hovered >= 0) return hovered === i ? 1 : 0.2;
    if (elapsed <= intro) return 0.8;
    return Math.floor((elapsed - intro) / HOLD) % topics.length === i ? 1 : 0.4;
  };

  const place = scope.place(stage);
  const shown = topics.map(() => "");
  scope.live((ms, dt) => {
    if (!place.isNear(60)) return;
    if (!started) {
      if (place.top >= view.height * 0.62) return;
      started = ms;
    }
    const elapsed = (ms - started) / 1000;
    topics.forEach((topic, i) => {
      const to = wanted(i, elapsed);
      levels[i] += (to - levels[i]) * ease(to > levels[i] ? 170 : 480, dt);
      const label = levels[i].toFixed(2);
      if (label === shown[i]) return;
      shown[i] = label;
      topic.style.setProperty("--l", label);
    });
    draw(ms / 1000);
  });
}
