import { useEffect } from "react";

export const $ = (selector, root) => root.querySelector(selector);
export const $$ = (selector, root) => [...root.querySelectorAll(selector)];

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (rate, dt) => 1 - Math.exp(-dt / rate);
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* One animation frame loop shared by every effect; it stops when nothing needs it. */
const subscribers = new Set();
let frame = 0;
let last = 0;

/* Window size and scroll position, so no effect has to ask the page. The size is only read when it changes. */
export const view = { y: 0, width: 0, height: 0 };

let resized = true;
if (typeof window !== "undefined") window.addEventListener("resize", () => (resized = true));

function readView() {
  view.y = window.scrollY;
  if (!resized) return;
  resized = false;
  view.width = window.innerWidth;
  view.height = window.innerHeight;
}

/* New places wait here, so a page change measures once instead of once per effect. */
const unmeasured = new Set();

function tick(time) {
  const dt = Math.min(50, Math.max(0, time - last));
  last = time;
  readView();
  unmeasured.forEach((place) => place.measure());
  subscribers.forEach((fn) => fn(time, dt));
  frame = subscribers.size ? requestAnimationFrame(tick) : 0;
}

export function onFrame(fn) {
  subscribers.add(fn);
  if (!frame) {
    readView();
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  return () => subscribers.delete(fn);
}

/*
 * Remembers where an element sits in the page. Measuring during a scroll makes the
 * browser stop and recalculate, so this only measures when the page changes size.
 */
class Place {
  constructor(element) {
    this.element = element;
    this.start = 0;
    this.height = 0;
    unmeasured.add(this);
  }
  measure() {
    const rect = this.element.getBoundingClientRect();
    this.start = rect.top + window.scrollY;
    this.height = rect.height;
    unmeasured.delete(this);
  }
  get top() {
    return this.start - view.y;
  }
  get bottom() {
    return this.top + this.height;
  }
  isNear(margin) {
    return this.bottom > -margin && this.top < view.height + margin;
  }
  /* How far a tall section has been scrolled through, 0 to 1. */
  get progress() {
    return clamp(-this.top / Math.max(1, this.height - view.height));
  }
}

/* Collects everything an effect starts so it can all be undone on unmount. */
function createScope() {
  const cleanups = [];
  let alive = true;
  return {
    live: (fn) => cleanups.push(onFrame(fn)),
    listen(target, type, fn) {
      target.addEventListener(type, fn);
      cleanups.push(() => target.removeEventListener(type, fn));
    },
    resize(target, fn) {
      const observer = new ResizeObserver(fn);
      observer.observe(target);
      cleanups.push(() => observer.disconnect());
    },
    place(element) {
      const place = new Place(element);
      const observer = new ResizeObserver(() => place.measure());
      observer.observe(document.body);
      observer.observe(element);
      cleanups.push(() => {
        observer.disconnect();
        unmeasured.delete(place);
      });
      return place;
    },
    whenFontsReady: (fn) => document.fonts?.ready.then(() => alive && fn()),
    end() {
      alive = false;
      cleanups.forEach((fn) => fn());
    },
  };
}

/* Runs effect(element, scope) while the component is mounted. `effect` must be a stable function. */
export function useMotion(ref, effect) {
  useEffect(() => {
    const scope = createScope();
    effect(ref.current, scope);
    return scope.end;
  }, [ref, effect]);
}
