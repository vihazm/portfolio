"use client";

import { useRef } from "react";
import { growToFullWidth } from "@/lib/effects/scroll";
import { useMotion } from "@/lib/motion";

export default function GrowingFrame({ children }) {
  const ref = useRef(null);
  useMotion(ref, growToFullWidth);
  return (
    <div className="grow" ref={ref}>
      {children}
    </div>
  );
}
