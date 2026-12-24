/* Tile and icon size in pixels, on wide and narrow screens. */
const WIDE = { size: 54, icon: 25 };
const NARROW = { size: 38, icon: 18 };
const STEPS = 48;
const LARGEST = 1.16;

const TICK = "M6 12.5l4 4 8-9";
const PERSON =
  "M15.7 8.4a3.7 3.7 0 1 1-7.4 0a3.7 3.7 0 1 1 7.4 0M4.8 20c.7-4 3.5-6 7.2-6s6.5 2 7.2 6";

/*
 * The twelve tiles turn from a ticked square into a person in a circle. Each step of
 * that change is painted once and reused, so moving a tile costs one picture copy.
 */
export function makePeopleArt(dpr, narrow) {
  const { size, icon: iconSize } = narrow ? NARROW : WIDE;
  const half = size / 2;
  const reach = half + 51;
  const density = dpr * LARGEST;
  const ready = [];

  const paint = (m) => {
    const image = document.createElement("canvas");
    image.width = image.height = Math.ceil(reach * 2 * density);
    const c = image.getContext("2d");
    const middle = image.width / 2;
    c.setTransform(density, 0, 0, density, middle, middle);
    const corner = 8 + m * 19;

    const tile = (grow) => {
      c.beginPath();
      c.roundRect(-half - grow, -half - grow, size + grow * 2, size + grow * 2, Math.max(0, corner + grow));
    };

    // Shadows fall outside the tile only, as they do in CSS.
    const shadow = (grow, y, blur, color) => {
      const away = 4000;
      c.save();
      c.beginPath();
      c.rect(-reach, -reach, reach * 2, reach * 2);
      c.roundRect(-half, -half, size, size, corner);
      c.clip("evenodd");
      c.shadowColor = color;
      c.shadowBlur = blur * density;
      c.shadowOffsetX = away * density;
      c.shadowOffsetY = y * density;
      c.translate(-away, 0);
      tile(grow);
      c.fillStyle = "#000";
      c.fill();
      c.restore();
    };
    if (m > 0) shadow(0, 0, m * 26, "#7fb8ee59");
    shadow(-8, 14, 30, "#000c");

    // Same as radial-gradient(circle at 50% 12%, ...), which ends at the farthest corner.
    const top = -half + size * 0.12;
    const fill = c.createRadialGradient(0, top, 0, 0, top, Math.hypot(half, size * 0.88));
    fill.addColorStop(0, "#3a5673");
    fill.addColorStop(0.72, "#131c27");
    tile(0);
    c.fillStyle = fill;
    c.fill();

    tile(0);
    c.roundRect(-half + 1.4, -half + 1.4, size - 2.8, size - 2.8, corner - 1.4);
    c.fillStyle = `rgba(185,218,248,${0.4 + m * 0.4})`;
    c.fill("evenodd");

    const icon = (path, alpha, scale) => {
      if (alpha <= 0) return;
      c.save();
      c.globalAlpha = alpha;
      c.scale((iconSize / 24) * scale, (iconSize / 24) * scale);
      c.translate(-12, -12);
      c.strokeStyle = "#e9f4ff";
      c.lineWidth = 1.7;
      c.lineCap = c.lineJoin = "round";
      c.stroke(new Path2D(path));
      c.restore();
    };
    icon(TICK, 1 - m * 2, 1);
    icon(PERSON, m * 2 - 1, 0.6 + m * 0.4);
    return image;
  };

  const at = (step) => (ready[step] ??= paint(step / STEPS));
  let next = 0;
  return {
    /* Paints a few steps ahead of time; call once per frame until they are all done. */
    prepare() {
      for (let i = 0; i < 2 && next <= STEPS; i++) at(next++);
    },
    draw(g, m, x, y, scale, alpha) {
      const side = reach * 2 * scale;
      g.globalAlpha = alpha;
      g.drawImage(at(Math.round(m * STEPS)), x - side / 2, y - side / 2, side, side);
      g.globalAlpha = 1;
    },
  };
}
