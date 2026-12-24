const TAU = Math.PI * 2;
const DEG = Math.PI / 180;
const SHADOW_BLUR = 46;

function layer(size, scale, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.ceil(size * 2 * scale);
  const g = canvas.getContext("2d");
  g.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
  paint(g);
  return canvas;
}

const disc = (g, r) => {
  g.beginPath();
  g.arc(0, 0, r, 0, TAU);
};

/*
 * A dark glass sphere, pre-painted once in separate layers (shadow, body, rim, gleam)
 * so that each frame only has to place and rotate them toward the light.
 */
export function makeSphereArt(r, scale) {
  const shadowSize = r + SHADOW_BLUR;

  // Canvas shadows are drawn from a shape parked outside the picture.
  const cast = (g, offsetY, blur, color, shape) => {
    const away = 4000;
    g.shadowColor = color;
    g.shadowBlur = blur * scale;
    g.shadowOffsetX = away * scale;
    g.shadowOffsetY = offsetY * scale;
    g.fillStyle = "#000";
    g.translate(-away, 0);
    shape();
    g.translate(away, 0);
    g.shadowColor = "transparent";
  };

  const shadow = layer(shadowSize, scale, (g) =>
    cast(g, 0, SHADOW_BLUR, "rgba(0,0,0,.8)", () => {
      disc(g, r - 8);
      g.fill();
    })
  );

  const body = layer(r, scale, (g) => {
    disc(g, r);
    g.clip();
    const base = g.createRadialGradient(0, -0.16 * r, 0, 0, -0.16 * r, 1.532 * r);
    base.addColorStop(0, "#1b2531");
    base.addColorStop(0.74, "#0b1017");
    g.fillStyle = base;
    g.fillRect(-r, -r, r * 2, r * 2);
    cast(g, -14, 26, "rgba(111,155,196,.18)", () => {
      g.beginPath();
      g.rect(-r * 3, -r * 3, r * 6, r * 6);
      g.arc(0, 0, r + 12, 0, TAU, true);
      g.fill();
    });
    g.strokeStyle = "rgba(255,255,255,.08)";
    g.lineWidth = 1;
    disc(g, r - 0.5);
    g.stroke();
  });

  // Rim and gleam are painted for a light at three o'clock.
  const rim = layer(r, scale, (g) => {
    const edge = g.createConicGradient(-82 * DEG, 0, 0);
    edge.addColorStop(0, "rgba(169,208,242,0)");
    edge.addColorStop(48 / 360, "#a9d0f2");
    edge.addColorStop(82 / 360, "#fff");
    edge.addColorStop(116 / 360, "#a9d0f2");
    edge.addColorStop(164 / 360, "rgba(169,208,242,0)");
    g.strokeStyle = edge;
    g.lineWidth = 1.6;
    disc(g, r - 0.8);
    g.stroke();
  });

  const gleam = layer(r, scale, (g) => {
    disc(g, r * 0.82);
    g.clip();
    g.translate(r * 0.672, 0);
    g.scale(0.328, 0.623);
    const shine = g.createRadialGradient(0, 0, 0, 0, 0, r);
    shine.addColorStop(0, "rgba(230,243,255,.5)");
    shine.addColorStop(1, "rgba(230,243,255,0)");
    g.fillStyle = shine;
    disc(g, r);
    g.fill();
  });

  const place = (g, image, size, alpha) => {
    if (alpha <= 0.004) return;
    g.globalAlpha = alpha;
    g.drawImage(image, -size, -size, size * 2, size * 2);
  };

  return {
    draw(g, sphere, light, presence) {
      const dx = light.x - sphere.x;
      const dy = light.y - sphere.y;
      const angle = Math.atan2(dy, dx);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const { lit } = sphere;

      g.save();
      g.translate(sphere.x, sphere.y);
      g.scale(sphere.scale, sphere.scale);

      g.save();
      g.translate(-cos * 24, -sin * 24 + 12);
      place(g, shadow, shadowSize, presence);
      g.restore();
      place(g, body, r, presence);

      // Light falling into the glass from the side nearest the source.
      const near = Math.min(1, Math.hypot(dx, dy) / (r * 0.9)) * 0.96 * r;
      const x = cos * near;
      const y = sin * near;
      const inner = g.createRadialGradient(x, y, 0, x, y, Math.hypot(r + Math.abs(x), r + Math.abs(y)));
      inner.addColorStop(0, `rgba(150,196,238,${0.05 + lit * 0.36})`);
      inner.addColorStop(0.58, "rgba(150,196,238,0)");
      g.globalAlpha = presence;
      g.fillStyle = inner;
      disc(g, r);
      g.fill();

      g.rotate(angle);
      place(g, gleam, r, presence * lit);
      place(g, rim, r, presence * (0.16 + lit * 0.84));
      g.restore();
    },
  };
}
