"use client";

import { useState } from "react";
import Link from "next/link";
import { SANCHITH, TRAVELLED, VIHAS } from "./signature";

function Strokes({ className, ...props }) {
  const draw = ({ d, length, from }) => (
    <path key={from} d={d} className={length ? undefined : "dab"} style={{ "--len": length, "--from": from }} />
  );
  return (
    <g className={className} {...props}>
      <g>{VIHAS.map(draw)}</g>
      <g className="long">{SANCHITH.map(draw)}</g>
    </g>
  );
}

/* The name as a signature in light. It is written on arrival, and written again when it is pointed at. */
export default function Wordmark() {
  const [writing, setWriting] = useState("first");
  const write = () => setWriting((current) => current || "again");

  return (
    <Link
      className="me"
      href="/"
      transitionTypes={["page"]}
      aria-label="Vihas Sanchith, home"
      onPointerEnter={write}
      onFocus={write}
    >
      <svg className={`sign ${writing}`} viewBox="-12 -212 1290 236" preserveAspectRatio="xMinYMid slice" style={{ "--all": TRAVELLED }} aria-hidden="true">
        <defs>
          <linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="10">
            <stop offset=".42" stopColor="#fff" />
            <stop offset="1" stopColor="#86c1f5" />
          </linearGradient>
        </defs>
        <Strokes
          className="trace"
          onAnimationEnd={(e) => e.target === e.currentTarget && setWriting("")}
        />
        <Strokes className="ink" />
        <Strokes className="nib wide" />
        <Strokes className="nib" />
      </svg>
    </Link>
  );
}
