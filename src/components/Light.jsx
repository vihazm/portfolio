"use client";

import { useRef } from "react";
import { light } from "@/lib/effects/light";
import { useMotion } from "@/lib/motion";

export default function Light() {
  const ref = useRef(null);
  useMotion(ref, light);
  return <canvas ref={ref} id="light" aria-hidden="true" />;
}
