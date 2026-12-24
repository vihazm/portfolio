import { clamp, ease, lerp, prefersReducedMotion, view } from "@/lib/motion";
import { navigation } from "@/lib/navigation";

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAGMENT = `precision highp float;
uniform vec2 r, m;
uniform float t, p;

float ray(vec2 q, vec2 o, vec2 d, float a, float b, float s) {
  vec2 v = q - o;
  float c = dot(normalize(v), d);
  return clamp((.45 + .15 * sin(c * a + t * s)) + (.3 + .2 * cos(-c * b + t * s)), 0., 1.)
    * smoothstep(.55, 1., c) * clamp(1.5 - length(v) * .72, 0., 1.);
}

void main() {
  vec2 q = gl_FragCoord.xy / r.y;
  float A = r.x / r.y;
  vec2 o = vec2(A * .5 + .62 + m.x * .12, 1.28);
  vec2 d = normalize(vec2(A * .5 - .05 + m.x * .2, .3) - o);
  float a = ray(q, o, d, 36., 21., .32) * .62 + ray(q, o, d, 22., 18., .2) * .5;
  vec2 e = q - vec2(A * .5, .42);
  float h = exp(-dot(e, e) * 3.2) * .3;
  vec3 k = vec3(.44, .63, .82) * a * .46 + vec3(.3, .48, .68) * h;
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  k += (n - .5) / 170.;
  gl_FragColor = vec4(vec3(.0275, .0353, .051) + max(k, -.02) * p, 1.);
}`;

const RESOLUTION = 0.6;
/* The light drifts so slowly that 30 updates a second look the same as 60. */
const INTERVAL = 30;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/* Brightest over the home hero, calmer on inner pages and further down any page. */
const brightness = () => {
  const path = window.location.pathname;
  if (path === "/") return 1;
  return path === "/about" ? 0.8 : 0.5;
};

/* The soft moving light behind the whole site. The final noise keeps the gradient from banding. */
export function light(canvas, scope) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return;
  const still = prefersReducedMotion();

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const [size, mouse, time, power] = ["r", "m", "t", "p"].map((name) =>
    gl.getUniformLocation(program, name)
  );

  let elapsed = INTERVAL;
  let resized = true;
  const fit = () => {
    // Resizing wipes the canvas (phones do it when the address bar hides), so redraw at once.
    resized = true;
    canvas.width = window.innerWidth * RESOLUTION;
    canvas.height = window.innerHeight * RESOLUTION;
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  fit();
  scope.listen(window, "resize", fit);

  let target = 0;
  let x = 0;
  let level = still ? 1 : 0;
  scope.listen(window, "pointermove", (e) => {
    target = (e.clientX / window.innerWidth) * 2 - 1;
  });

  scope.live((ms, frameTime) => {
    elapsed += frameTime;
    // Hold still while a page transition plays; it is hidden behind the blur.
    if (!resized && (elapsed < INTERVAL || ms < navigation.settledAt)) return;
    resized = false;
    const dt = elapsed;
    elapsed = 0;
    const want = lerp(brightness(), 0.26, clamp(view.y / (view.height * 0.9)));
    level += (want - level) * ease(500, dt);
    x += (target - x) * ease(700, dt);
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform2f(mouse, still ? 0 : x, 0);
    gl.uniform1f(time, still ? 2 : ms / 1000);
    gl.uniform1f(power, level);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  });
}
