import { $, $$, prefersReducedMotion } from "../motion";

/*
 * Ledge's download button. Its logo is a ball resting on a ledge, so a press sends the
 * ledge out under the words, the ball rolls along it changing each letter as it goes by,
 * and drops off the end. A little later another ball lands on the ledge.
 */
const ROLL = 720;
const START = 90;
const TIP = 190;
const HOLD = 3300;
const GRAVITY = 0.0011;

/* These two curves are exact parabolas, so the ball falls the way a real one does. */
const FALL = "cubic-bezier(.333, 0, .667, .333)";
const RISE = "cubic-bezier(.333, .667, .667, 1)";

/* The roll slows near the edge, as if the ball might stay. */
const [x1, y1, x2, y2] = [0.4, 0, 0.6, 0.76];
const ROLLING = `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`;
const curve = (a, b, s) => 3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s * s * b + s ** 3;

/* The part of the roll's time (0 to 1) at which the ball has covered this part of the way. */
function timeAt(part) {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 20; i++) {
    const middle = (low + high) / 2;
    if (curve(y1, y2, middle) < part) low = middle;
    else high = middle;
  }
  return curve(x1, x2, low);
}

/* Keyframes for a ball that peaks at each height in turn, landing in between. */
function bounces(heights, dropped) {
  const steps = [];
  let time = 0;
  heights.forEach((height, i) => {
    const half = Math.sqrt((2 * height) / GRAVITY);
    if (i || !dropped) {
      steps.push({ time, y: 0, easing: RISE });
      time += half;
    }
    steps.push({ time, y: -height, easing: FALL });
    time += half;
  });
  steps.push({ time, y: 0 });
  return {
    duration: time,
    landing: steps[dropped ? 1 : 2].time,
    frames: steps.map((s) => ({
      offset: s.time / time,
      transform: `translateY(${s.y}px)`,
      ...(s.easing && { easing: s.easing }),
    })),
  };
}

const hop = bounces([11, 2.4, 0.5], false);
const arrival = bounces([44, 7, 1.2], true);

export function ledgeButton(button, scope) {
  const mark = $(".apk-mark", button);
  const foot = $(".apk-foot i", button);
  const roll = $(".apk-roll", button);
  const ball = $(".apk-ball", button);
  const [before, after] = $$(".apk-words", button).map((words) => $$("i", words));
  const status = button.nextElementSibling;
  let hopping = null;
  let running = false;

  const dip = (delay) =>
    mark.animate(
      [
        { transform: "none", easing: "ease-out" },
        { transform: "translateY(2px)", offset: 0.25, easing: "cubic-bezier(.3, 1.6, .5, 1)" },
        { transform: "none" },
      ],
      { duration: 420, delay }
    );

  const invite = () => {
    if (running || prefersReducedMotion() || hopping?.playState === "running") return;
    hopping = ball.animate(hop.frames, { duration: hop.duration });
    dip(hop.landing - 20);
  };

  const press = (down) => () => button.toggleAttribute("data-down", down);

  async function send() {
    if (running) return;
    running = true;
    button.dataset.sent = "";
    status.textContent = "Download started";
    const still = prefersReducedMotion();
    const held = [];
    const play = (element, frames, options) => {
      const animation = element.animate(frames, { fill: "both", ...options });
      held.push(animation);
      return animation;
    };

    // Everything is measured first, so nothing makes the browser recalculate mid-way.
    const box = button.getBoundingClientRect();
    const zoom = box.width / button.offsetWidth || 1;
    const centre = (element) => {
      const rect = element.getBoundingClientRect();
      return (rect.left + rect.width / 2 - box.left) / zoom;
    };
    const edge = button.offsetWidth - 27;
    const from = roll.offsetLeft + mark.offsetLeft + ball.offsetWidth / 2;
    const reach = edge - (mark.offsetLeft + mark.offsetWidth);
    const way = edge - from;
    const passes = (letter) => START + ROLL * timeAt(Math.min(1, Math.max(0, (centre(letter) - from) / way)));
    const leaving = before.map(passes);
    const coming = after.map(passes);

    if (still) {
      before.forEach((letter) => play(letter, { opacity: [1, 0] }, { duration: 1 }));
      after.forEach((letter) => play(letter, { opacity: [0, 1] }, { duration: 1 }));
    } else {
      const off = START + ROLL + TIP;
      play(
        foot,
        [
          { transform: "none", easing: "cubic-bezier(.3, .7, .15, 1)" },
          { transform: `translateX(${reach}px)`, offset: 0.36, easing: "linear" },
          { transform: `translateX(${reach}px)`, offset: 0.6, easing: "cubic-bezier(.6, 0, .15, 1)" },
          { transform: "none" },
        ],
        { duration: 1700 }
      );
      play(
        roll,
        [
          { transform: "none", easing: ROLLING },
          { transform: `translateX(${way}px)`, offset: ROLL / (ROLL + TIP), easing: "linear" },
          { transform: `translateX(${way + (way / ROLL) * 0.6 * TIP}px)` },
        ],
        { duration: ROLL + TIP, delay: START }
      );
      play(ball, [{ transform: "none", easing: FALL }, { transform: "translateY(38px)" }], {
        duration: TIP,
        delay: off - TIP,
        fill: "forwards",
      });
      // Its light goes with it.
      play(roll, { opacity: [1, 0] }, { duration: 450, delay: off - 60, fill: "forwards" });
      before.forEach((letter, i) =>
        play(letter, [{ transform: "none", opacity: 1 }, { transform: "translateY(-85%)", opacity: 0 }], {
          duration: 190,
          delay: Math.max(0, leaving[i] - 170),
          easing: "cubic-bezier(.5, 0, .8, .5)",
        })
      );
      after.forEach((letter, i) =>
        play(letter, [{ transform: "translateY(-85%)", opacity: 0 }, { transform: "none", opacity: 1 }], {
          duration: 480,
          delay: coming[i] + 45,
          easing: "cubic-bezier(.25, 1.35, .45, 1)",
        })
      );
    }

    // An empty animation keeps the time, so it pauses with the page like the rest.
    const wait = (duration) => button.animate(null, { duration }).finished;
    try {
      await wait(HOLD);
      const back = [];
      if (!still) {
        // The words change back and the next ball lands.
        after.forEach((letter, i) =>
          back.push(
            play(letter, [{ transform: "none", opacity: 1 }, { transform: "translateY(85%)", opacity: 0 }], {
              duration: 240,
              delay: i * 16,
              easing: "cubic-bezier(.5, 0, .8, .5)",
            })
          )
        );
        before.forEach((letter, i) =>
          back.push(
            play(letter, [{ transform: "translateY(-85%)", opacity: 0 }, { transform: "none", opacity: 1 }], {
              duration: 520,
              delay: 110 + i * 20,
              easing: "cubic-bezier(.25, 1.35, .45, 1)",
            })
          )
        );
        play(roll, [{ transform: "none" }, { transform: "none" }], { duration: 1 });
        play(roll, { opacity: [0, 1] }, { duration: 260, delay: 120 });
        back.push(play(ball, arrival.frames, { duration: arrival.duration, delay: 120 }));
        dip(120 + arrival.landing - 20);
      }
      delete button.dataset.sent;
      await Promise.all(back.map((animation) => animation.finished));
    } catch {
      return; // The page changed.
    }
    held.forEach((animation) => animation.cancel());
    status.textContent = "";
    running = false;
  }

  scope.listen(button, "pointerenter", (e) => e.pointerType !== "touch" && invite());
  scope.listen(button, "focus", () => button.matches(":focus-visible") && invite());
  scope.listen(button, "pointerdown", press(true));
  ["pointerup", "pointercancel", "pointerleave"].forEach((type) => scope.listen(button, type, press(false)));
  scope.listen(button, "click", send);
}
