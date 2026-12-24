import { $, $$, clamp, prefersReducedMotion, view } from "@/lib/motion";

/* Hero: the portrait and the name behind it drift apart as the page scrolls. */
export function heroParallax(hero, scope) {
  if (prefersReducedMotion()) return;
  const portrait = $(".man", hero);
  const name = $(".big", hero);
  let shown = -1;
  scope.live(() => {
    const y = Math.min(view.y, view.height);
    if (y === shown) return;
    shown = y;
    portrait.style.translate = `-50% ${y * 0.12}px`;
    name.style.translate = `-50% ${y * 0.22}px`;
  });
}

/* Work cards: each one shrinks back and dims as the next slides over it. */
export function stackedCards(section, scope) {
  if (prefersReducedMotion()) return;
  const cards = $$(".cd", section);
  const links = cards.map((card) => card.firstElementChild);
  const shades = links.map((link) => $(".shade", link));
  const heading = scope.place($(".hd", section));
  const shown = cards.map(() => -1);
  let tops = [];

  // Pinned cards report where they are pinned, so work out their resting places instead.
  const measure = () => {
    cards.forEach((card) => card.style.setProperty("--h", `${card.offsetHeight}px`));
    let offset = parseFloat(getComputedStyle(heading.element).marginBottom);
    tops = cards.map((card) => {
      const top = offset;
      offset += card.offsetHeight + parseFloat(getComputedStyle(card).marginBottom);
      return top;
    });
  };
  measure();
  scope.resize(section, measure);

  scope.live(() => {
    const wide = view.width > 860 && view.height > 500;
    for (let i = 0; i < cards.length - 1; i++) {
      const pinnedAt = 84 + (i + 1) * 14;
      const nextTop = Math.max(pinnedAt, heading.bottom + tops[i + 1]);
      const covered = wide ? clamp(1 - (nextTop - 90) / (view.height * 0.8)) : 0;
      if (covered === shown[i]) continue;
      shown[i] = covered;
      links[i].style.transform = `scale(${1 - covered * 0.055})`;
      shades[i].style.opacity = covered * 0.55;
    }
  });
}

/* Slow drift of a project's picture as it leaves; its top is flush while the project fills the screen. */
export function pictureDrift(project, scope) {
  const image = $(".pic img", project);
  if (!image || prefersReducedMotion()) return;
  const place = scope.place(project);
  scope.live(() => {
    if (!place.isNear(200)) return;
    const y = clamp(-place.top / place.height);
    image.style.transform = `translate3d(0,${(y * -10).toFixed(3)}%,0)`;
  });
}

/* Project page: the main picture widens to the full window. */
export function growToFullWidth(frame, scope) {
  if (prefersReducedMotion()) return;
  const place = scope.place(frame);
  let shown = "";
  scope.live(() => {
    const progress = clamp((view.height * 0.62 - place.top) / (view.height * 0.55)).toFixed(4);
    if (progress === shown) return;
    shown = progress;
    frame.style.setProperty("--g", progress);
  });
}

/* Words light up one by one as the line moves up the screen. */
export function lightWords(line, scope) {
  const words = $$(".wd", line);
  if (prefersReducedMotion()) {
    words.forEach((word) => word.classList.add("on"));
    return;
  }
  const place = scope.place(line);
  let shown = -1;
  scope.live(() => {
    const progress = clamp(
      (view.height * 0.86 - place.top) / (view.height * 0.5 + place.height * 0.5)
    );
    const lit = Math.ceil(progress * words.length + 0.5);
    if (lit === shown) return;
    shown = lit;
    words.forEach((word, i) => word.classList.toggle("on", i < lit));
  });
}

/* Header gains a blurred background once the page has moved. */
export function solidWhenScrolled(header, scope) {
  let solid = null;
  scope.live(() => {
    if (solid === view.y > 30) return;
    solid = view.y > 30;
    header.classList.toggle("s", solid);
  });
}
