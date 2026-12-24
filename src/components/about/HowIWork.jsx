"use client";

import { useRef } from "react";
import { profile } from "@/data/profile";
import { threads } from "@/lib/effects/threads";
import { useMotion } from "@/lib/motion";

export default function HowIWork() {
  const ref = useRef(null);
  useMotion(ref, threads);

  return (
    <section className="how" ref={ref}>
      <div className="pin">
        <canvas aria-hidden="true" />
        <div className="w">
          <h2>How I work</h2>
          <ol>
            {profile.principles.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
