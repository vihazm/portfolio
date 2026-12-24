"use client";

import { useRef } from "react";
import { profile } from "@/data/profile";
import { lamps } from "@/lib/effects/lamps";
import { useMotion } from "@/lib/motion";

export default function Exploring() {
  const ref = useRef(null);
  useMotion(ref, lamps);

  return (
    <section className="sec stg" ref={ref}>
      <div className="w hd">
        <h2>Currently exploring</h2>
      </div>
      <div className="stage">
        <canvas aria-hidden="true" />
        <div className="w">
          <ul>
            {profile.currentlyExploring.map((topic) => (
              <li key={topic}>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
