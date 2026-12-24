import { $, $$, clamp, prefersReducedMotion, view } from "@/lib/motion";

const SVG = "http://www.w3.org/2000/svg";
const DURATION = 2100;
const REPEAT_EVERY = 8200;
const DIM = "#7d8998";
const LIT = "#a9c6e0";

/*
 * The tech stack sits on a line of light. A pulse crosses it, lights each name
 * it passes, then drops into the project's picture.
 */
export function beam(project, scope) {
  const stack = $(".tk", project);
  const names = $$("li", stack);
  const svg = $("svg", stack);
  const track = $(".r0", svg);
  const pulse = $(".r1", svg);
  const picture = $(".pic", project);
  const still = prefersReducedMotion();
  let positions = [];

  const fit = () => {
    const end = stack.clientWidth - 40;
    const path = `M0 1H${end - 16}Q${end} 1 ${end} 17V46`;
    track.setAttribute("d", path);
    pulse.setAttribute("d", path);

    const length = end - 16 + 25 + 29;
    const singleRow = names.every((n) => Math.abs(n.offsetTop - names[0].offsetTop) < 4);
    positions = names.map((n, i) =>
      singleRow ? (n.offsetLeft + n.offsetWidth / 2) / length : ((i + 0.5) / names.length) * 0.9
    );

    $$("circle", svg).forEach((c) => c.remove());
    if (!singleRow) return;
    names.forEach((n) => {
      const node = document.createElementNS(SVG, "circle");
      node.setAttribute("cx", n.offsetLeft + 4);
      node.setAttribute("cy", 1);
      node.setAttribute("r", 3.5);
      svg.append(node);
    });
  };
  fit();
  scope.resize(stack, fit);
  scope.whenFontsReady(fit);

  if (still) return;

  names.forEach((n) => n.style.setProperty("--b", DIM));
  let started = 0;
  let next = 0;
  let played = false;
  let resting = false;
  const place = scope.place(stack);
  const play = (time) => {
    started = time;
    resting = false;
    next = time + REPEAT_EVERY;
  };

  scope.listen(project, "pointerenter", () => {
    const now = performance.now();
    if (played && now - started > DURATION + 500) play(now);
  });

  scope.live((time) => {
    if (place.bottom < -200 || place.top > view.height * 1.1) return;
    if (!started) {
      if (place.top >= view.height * 0.84) return;
      play(time + 450);
    }
    if (played && time > next) play(time);
    if (resting) return;

    const x = (time - started) / DURATION;
    if (x < 0) return;
    const q = clamp(x);
    const eased = q < 0.5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2;
    const head = eased * 1.12;
    const front = clamp(head);
    const back = clamp(head - 0.12);
    pulse.setAttribute(
      "stroke-dasharray",
      `0 ${back * 1000} ${Math.max(0, (front - back) * 1000)} 3000`
    );
    pulse.style.opacity = x < 1 ? 1 : 0;

    names.forEach((n, i) => {
      const past = head - positions[i];
      const glow = x < 1 ? Math.exp(-((past - 0.05) ** 2) / 0.0042) : 0;
      n.style.setProperty("--l", glow.toFixed(3));
      if (!played && past > 0.05) n.style.setProperty("--b", LIT);
    });

    const arrival = x < 0.86 ? 0 : x < 1.02 ? (x - 0.86) / 0.16 : Math.max(0, 1 - (x - 1.02) / 0.55);
    picture.style.setProperty("--gl", arrival.toFixed(3));
    if (x >= 1) played = true;
    if (x > 1.6) resting = true;
  });
}
