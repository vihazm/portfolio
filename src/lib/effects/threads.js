import { $, $$, clamp, ease, prefersReducedMotion, view } from "@/lib/motion";

const STEPS = 6;
/* How long a step takes to rise; above 1, the next one starts before it has finished. */
const OVERLAP = 1.7;
const SETTLED = 1500;

/*
 * Every thread runs across the scene. `t` is which thread it is, front to back, and `u` how
 * far along it a point sits. Each shape says where that point rests and how high it is raised:
 *   1. a person, 2. a single line that opens into a weave, 3. a staircase built step by step.
 */
const VERTEX = `precision highp float;
attribute vec3 a;
uniform vec2 size;
uniform vec3 pointer;
uniform float skirt, time, aspect, rise, toLine, open, toSteps, built, thick;
varying float side, light;

const float PI = 3.14159265;

/* No sudden start or stop, not even in how fast it speeds up. */
float glide(float x) {
  x = clamp(x, 0., 1.);
  return x * x * x * (x * (x * 6. - 15.) + 10.);
}

/* The higher of two surfaces, with the crease between them rounded off. */
float blend(float a, float b) {
  float k = .16 * min(1., (a + b) * 3.) + .0001;
  float h = max(k - abs(a - b), 0.) / k;
  return max(a, b) + h * h * k * .25;
}

float dome(vec2 p, vec2 c, vec2 r) {
  vec2 q = (p - c) / r;
  return sqrt(max(0., 1. - dot(q, q)));
}

float bump(vec2 p, vec2 c, vec2 r) {
  vec2 q = (p - c) / r;
  return exp(-dot(q, q));
}

float person(vec2 p) {
  float up = p.y - .3;
  float jaw = mix(.235, .335, smoothstep(-.4, .1, up));
  float head = dome(p, vec2(0., .3), vec2(jaw, .43));
  head += smoothstep(0., .4, head) * (
    .2 * bump(p, vec2(0., .2), vec2(.045, .13))
    + .09 * bump(p, vec2(0., .36), vec2(.17, .05))
    - .13 * bump(vec2(abs(p.x), p.y), vec2(.125, .275), vec2(.07, .05))
    + .07 * bump(p, vec2(0., .02), vec2(.09, .035)));
  float neck = dome(p, vec2(0., -.2), vec2(.2, .6)) * .5;
  float x = abs(p.x);
  float shoulder = -.2 - .2 * smoothstep(.12, .62, x) - .6 * pow(max(0., x - .56) / .44, 2.4);
  float body = sqrt(clamp((shoulder - p.y) * 1.9, 0., 1.)) * sqrt(max(0., 1. - min(1., pow(x, 3.)))) * .92;
  return blend(head, blend(neck, body));
}

/* Height, and how much light is on it: a step glows while it is being raised. */
vec2 stairs(float x, float t) {
  float h = 0.;
  float glow = 0.;
  for (int k = 0; k < ${STEPS}; k++) {
    float grown = glide((built - float(k)) / ${OVERLAP});
    float here = smoothstep(-.009, .009, x - (-1.26 + float(k) * .42));
    h += here * grown;
    glow = mix(glow, max(glow * .6, 4. * grown * (1. - grown)), here);
  }
  float inside = (1. - smoothstep(-.009, .009, x - 1.26)) * clamp((t - .05) / .17, 0., 1.) * step(t, .8);
  // The nearest raised threads climb the front of the stairs; the rest lie on top of them.
  return vec2(h, glow) * inside;
}

/* x, resting y, raised height, light */
vec4 thread(float u, float t) {
  float x = (u * 2. - 1.) * aspect;
  float edge = (u * 2. - 1.) * (u * 2. - 1.);
  vec4 p = vec4(0.);

  if (toLine < 1.) {
    float y = mix(-1.22, .94, t);
    // The figure sinks back into the threads before they gather into one.
    float h = person(vec2(x, y)) * rise * (1. - glide(toLine * 2.1));
    float d = length((vec2(x, y + .1) - pointer.xy) * vec2(1., 1.25));
    float touch = exp(-d * d * 9.) * pointer.z;
    p = vec4(x, y, h * .19 + touch * .15 + .012 * sin(x * 3. + t * 9. + time * .5), .2 + h * .62 + touch * .45);
  }

  if (toLine > 0. && toSteps < 1.) {
    float swell = pow(sin(PI * u), 2.);
    float turn = (t - .5) * 2.7 * open + u * 10.5 - time * .3;
    float y = open * swell * (.56 * sin(turn) + .2 * sin(turn * 1.9 + t * 3. + time * .2)) + .02;
    float lit = mix(1., .34 + .5 * pow(.5 + .5 * cos(turn), 2.), open);
    p = mix(p, vec4(x, y, 0., lit), glide(toLine * 2. - .5 - edge * .25 - t * .25));
  }

  if (toSteps > 0.) {
    float near = 1. / (1. + max(t, .22) * .85);
    float across = x * near * 1.2;
    float y = mix(.2, -1.02, (near - .5405) / .4595);
    vec2 s = stairs(x / min(1., aspect * .56), t);
    float top = mix(.3, .5 + s.x * .05 + smoothstep(${STEPS - 1}., ${STEPS}., s.x) * .2, step(.22, t));
    float lit = mix(.2, top, smoothstep(0., .5, s.x)) + s.y * .24;
    p = mix(p, vec4(across, y, s.x * .215 * near, lit), glide(toSteps * 1.55 - (1. - t) * .3 - edge * .25));
  }

  p.w *= smoothstep(1., .42, edge);
  return p;
}

void main() {
  vec4 p = thread(a.x, a.y);
  vec2 at = vec2(p.x, p.y + p.z);
  float depth = a.y * 1.7 - .85;
  if (skirt > .5) {
    at.y = mix(at.y, min(at.y, p.y) - .004, a.z);
    side = 0.;
    light = 0.;
    gl_Position = vec4(at.x / aspect, at.y, depth, 1.);
    return;
  }
  vec4 q = thread(a.x + .0012, a.y);
  vec2 along = normalize((vec2(q.x, q.y + q.z) - at) * size.y);
  float reach = thick * (.5 + p.w * .42) + 1.;
  at += vec2(-along.y, along.x) * a.z * reach * 2. / size.y;
  side = a.z * reach;
  light = p.w;
  gl_Position = vec4(at.x / aspect, at.y, depth - .012, 1.);
}`;

const FRAGMENT = `precision highp float;
uniform float skirt, thick;
varying float side, light;
void main() {
  if (skirt > .5) { gl_FragColor = vec4(0.); return; }
  float solid = clamp(thick * (.5 + light * .42) + .5 - abs(side), 0., 1.);
  vec3 tint = mix(vec3(.36, .53, .71), vec3(.93, .97, 1.), smoothstep(.2, .95, light));
  float strength = solid * clamp(light, 0., 1.);
  gl_FragColor = vec4(tint * strength, strength);
}`;

const UNIFORMS = ["size", "pointer", "skirt", "time", "aspect", "rise", "toLine", "open", "toSteps", "built", "thick"];

const between = (v, from, to) => {
  const x = clamp((v - from) / (to - from));
  return x * x * x * (x * (x * 6 - 15) + 10);
};

/* Follows a target like a weight on a soft spring: it eases into motion as well as out of it. */
function follower(speed) {
  let value = null;
  let velocity = 0;
  return {
    reset: () => (value = null),
    to(target, dt) {
      if (value === null) {
        velocity = 0;
        return (value = target);
      }
      const s = dt / 1000;
      velocity += ((target - value) * speed * speed - 2 * speed * velocity) * s;
      value += velocity * s;
      return value;
    },
  };
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/* Two points per place on each thread, joined into strips that share one index list. */
function mesh(threads, points) {
  const data = (pair) => {
    const out = new Float32Array(threads * points * 6);
    let n = 0;
    for (let i = threads - 1; i >= 0; i--)
      for (let j = 0; j < points; j++)
        for (const end of pair) {
          out[n++] = j / (points - 1);
          out[n++] = i / (threads - 1);
          out[n++] = end;
        }
    return out;
  };
  const index = new Uint16Array(threads * (points - 1) * 6);
  let n = 0;
  for (let i = 0; i < threads; i++)
    for (let j = 0; j < points - 1; j++) {
      const k = (i * points + j) * 2;
      index.set([k, k + 1, k + 2, k + 2, k + 1, k + 3], n);
      n += 6;
    }
  return { lines: data([-1, 1]), skirts: data([0, 1]), index };
}

/* How I work: scrolling reshapes one set of threads into a picture of each principle. */
export function threads(root, scope) {
  const still = prefersReducedMotion();
  const canvas = $("canvas", root);
  const items = $$("li", root);
  const pointer = { x: 0, y: 0, on: 0, toX: 0, toY: 0, to: 0 };
  let width = 0;
  let height = 0;
  let detail = 1;
  let paint = () => {};
  let simplify = () => {};

  const prepare = () => {
    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) return;
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    gl.useProgram(program);
    const at = Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]));

    const { lines, skirts, index } = mesh(54, window.innerWidth < 900 ? 300 : 480);
    const [lineBuffer, skirtBuffer] = [lines, skirts].map((data) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buffer;
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(a);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.DEPTH_TEST);

    const pass = (buffer, isSkirt) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(at.skirt, isSkirt ? 1 : 0);
      gl.colorMask(!isSkirt, !isSkirt, !isSkirt, !isSkirt);
      gl.depthMask(isSkirt);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    };

    /* `p` is how far the scene has been scrolled, 0 to 1; `rise` how far it has come into view. */
    paint = (p, rise, time) => {
      gl.uniform1f(at.time, time);
      gl.uniform1f(at.rise, rise);
      gl.uniform1f(at.toLine, between(p, 0.2, 0.42));
      gl.uniform1f(at.open, between(p, 0.39, 0.64));
      gl.uniform1f(at.toSteps, between(p, 0.6, 0.8));
      gl.uniform1f(at.built, clamp((p - 0.73) / 0.24) * (STEPS - 1 + OVERLAP));
      gl.uniform3f(at.pointer, pointer.x, pointer.y, pointer.on);
      gl.colorMask(true, true, true, true);
      gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      pass(skirtBuffer, true);
      pass(lineBuffer, false);
    };

    const fit = () => {
      if (!canvas.clientWidth) return;
      const dpr = clamp(window.devicePixelRatio || 1, 1.5, 2) * detail;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.size, canvas.width, canvas.height);
      gl.uniform1f(at.aspect, width / height);
      gl.uniform1f(at.thick, 1.15 * dpr);
      paint(0, still ? 1 : 0, 0);
    };
    fit();
    scope.resize(canvas, fit);
    simplify = () => {
      detail = 0.6;
      fit();
    };
  };

  if (still) {
    prepare();
    return;
  }

  scope.listen(root, "pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    if (pointer.on < 0.02) pointer.x = pointer.y = NaN;
    pointer.toX = (((e.clientX - box.left) / box.width) * 2 - 1) * (width / height);
    pointer.toY = 1 - ((e.clientY - box.top) / box.height) * 2;
    pointer.to = 1;
  });
  scope.listen(root, "pointerleave", () => (pointer.to = 0));

  const place = scope.place(root);
  const bounds = [0, 0.32, 0.7, 1];
  const shown = items.map(() => "");
  const scrolled = follower(8);
  const entered = follower(8);
  let active = -1;
  let since = 0;
  let prepared = false;
  let slow = 0;
  scope.live((ms, dt) => {
    // Prepared once the page has settled, so neither the page change nor the first view stutters.
    since ||= ms;
    if (!prepared && (ms - since > SETTLED || place.isNear(view.height * 0.5))) {
      prepared = true;
      prepare();
    }
    if (!place.isNear(-8)) {
      scrolled.reset();
      entered.reset();
      return;
    }
    // A device that keeps falling behind draws the threads a little coarser from then on.
    slow = clamp(slow + (dt > 24 ? 1 : -0.5), 0, 40);
    if (slow === 40 && detail === 1) simplify();

    const p = clamp(scrolled.to(place.progress, dt));
    const rise = between(entered.to(clamp((view.height * 0.7 - place.top) / (view.height * 0.7)), dt), 0, 1);
    pointer.on += (pointer.to - pointer.on) * ease(320, dt);
    pointer.x = Number.isNaN(pointer.x) ? pointer.toX : pointer.x + (pointer.toX - pointer.x) * ease(140, dt);
    pointer.y = Number.isNaN(pointer.y) ? pointer.toY : pointer.y + (pointer.toY - pointer.y) * ease(140, dt);

    const now = bounds.findIndex((end, i) => i > 0 && p <= end) - 1;
    if (now !== active) {
      active = now;
      items.forEach((item, i) => item.classList.toggle("on", i === now));
    }
    items.forEach((item, i) => {
      const filled = clamp((p - bounds[i]) / (bounds[i + 1] - bounds[i])).toFixed(4);
      if (filled === shown[i]) return;
      shown[i] = filled;
      item.style.setProperty("--p", filled);
    });
    paint(p, rise, ms / 1000);
  });
}
