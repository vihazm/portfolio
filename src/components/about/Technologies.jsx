"use client";

import { useRef } from "react";
import { profile, technologies } from "@/data/profile";
import { glass } from "@/lib/effects/glass";
import { useMotion } from "@/lib/motion";

const groups = Object.entries(profile.stack);
const groupsOf = (name) =>
  groups.flatMap(([, names], i) => (names.includes(name) ? [i] : [])).join(" ");

export default function Technologies() {
  const ref = useRef(null);
  useMotion(ref, glass);

  return (
    <section className="sec gsec" ref={ref}>
      <div className="w">
        <div className="hd">
          <h2>Technologies I have worked with</h2>
          <div className="cat" role="group" aria-label="Filter technologies by type">
            <button type="button" data-group="-1" aria-pressed="true">
              All
            </button>
            {groups.map(([label], i) => (
              <button key={label} type="button" data-group={i} aria-pressed="false">
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <div className="glow-clip" aria-hidden="true">
            <div className="glow" />
          </div>
          <canvas aria-hidden="true" />
          <ul>
            {technologies.map((name) => (
              <li key={name} data-groups={groupsOf(name)}>
                <span>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
