"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import TopicArt from "./TopicArt";

const topics = profile.currentlyExploring;

/* A pointer only passing over a panel does not open it. */
const INTENT = 90;

/* A closed panel's graphic plays on to the end of its cycle, so it never stops halfway. */
function Panel({ topic, index, open, onOpen, onDone }) {
  const [playing, setPlaying] = useState(open);
  const intent = useRef(0);
  if (open && !playing) setPlaying(true);

  useEffect(() => () => clearTimeout(intent.current), []);

  const classes = [open && "on", playing && "play"].filter(Boolean).join(" ");

  return (
    <li className={classes || undefined} style={{ "--i": index }}>
      <button
        type="button"
        aria-current={open || undefined}
        onClick={() => onOpen(index)}
        onFocus={() => onOpen(index)}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          clearTimeout(intent.current);
          intent.current = setTimeout(onOpen, INTENT, index);
        }}
        onPointerLeave={() => clearTimeout(intent.current)}
        onAnimationIteration={() => !open && setPlaying(false)}
      >
        <span className="box">
          <span className="fig">
            <TopicArt topic={topic} />
          </span>
          <span className="cap">
            <b>{topic}</b>
          </span>
          <i aria-hidden="true" onAnimationEnd={onDone} />
        </span>
      </button>
    </li>
  );
}

/* One band of panels. Each opens in turn, and stays open while it is pointed at or focused. */
export default function Exploring() {
  const ref = useRef(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const band = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        band.classList.toggle("live", entry.isIntersecting);
        if (entry.isIntersecting) band.classList.add("in");
      },
      { threshold: 0.25 }
    );
    observer.observe(band);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="sec stg">
      <div className="w">
        <h2>Currently exploring</h2>
        <ul className="band" ref={ref} style={{ "--n": topics.length }}>
          {topics.map((topic, i) => (
            <Panel
              key={topic}
              topic={topic}
              index={i}
              open={i === open}
              onOpen={setOpen}
              onDone={() => setOpen((current) => (current + 1) % topics.length)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
