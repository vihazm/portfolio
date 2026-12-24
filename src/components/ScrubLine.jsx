"use client";

import { useRef } from "react";
import { lightWords } from "@/lib/effects/scroll";
import { useMotion } from "@/lib/motion";
import Words from "./Words";

export default function ScrubLine({ text }) {
  const ref = useRef(null);
  useMotion(ref, lightWords);
  return (
    <li ref={ref}>
      <Words text={text} />
    </li>
  );
}
