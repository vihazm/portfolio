"use client";

import { useEffect, useRef } from "react";

const channels = ["Email", "Letter", "WhatsApp", "SMS"];
const results = ["Tracked", "Deadline set", "Decision recorded"];
const channelY = (i) => 62 + i * 92;
const resultY = (i) => 108 + i * 92;

function Beam({ d, delay }) {
  return (
    <>
      <path className="b0" d={d} />
      <path className="b1" pathLength="100" d={d} style={{ "--d": `${delay}s` }} />
    </>
  );
}

function Node({ x, y, width, baseline, label }) {
  return (
    <g className="nd">
      <rect x={x} y={y - 23} width={width} height="46" rx="11" />
      <text x={x + width / 2} y={y + baseline}>
        {label}
      </text>
    </g>
  );
}

/* Where the three columns stand. The compact drawing is for phones, where the wide one gets too small to read. */
const layouts = {
  wide: { width: 760, from: [34, 116], hub: [316, 128], to: [574, 164], baseline: 6 },
  compact: { width: 560, from: [4, 122], hub: [200, 116], to: [376, 180], baseline: 8 },
};

function Drawing({ layout }) {
  const ref = useRef(null);
  const { width, from, hub, to, baseline } = layouts[layout];
  const [hubX, hubWidth] = hub;
  const fromEnd = from[0] + from[1];
  const hubEnd = hubX + hubWidth;
  const middle = hubX + hubWidth / 2;
  const at = (start, end, part) => Math.round(start + (end - start) * part);

  // The beams rest while the diagram is off screen.
  useEffect(() => {
    const diagram = ref.current;
    const observer = new IntersectionObserver(([entry]) =>
      diagram.classList.toggle("off", !entry.isIntersecting)
    );
    observer.observe(diagram);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`flow ${layout}`}
      viewBox={`0 0 ${width} 400`}
      role="img"
      aria-label="Complaints from email, letter, WhatsApp and SMS go into one record, which is tracked, given a deadline, and has its decision recorded"
    >
      <g fill="none" strokeWidth="1.5">
        {channels.map((label, i) => (
          <Beam
            key={label}
            d={`M${fromEnd} ${channelY(i)}C${at(fromEnd, hubX, 0.542)} ${channelY(i)} ${at(fromEnd, hubX, 0.482)} 200 ${hubX} 200`}
            delay={(i * 0.55).toFixed(2)}
          />
        ))}
        {results.map((label, i) => (
          <Beam
            key={label}
            d={`M${hubEnd} 200C${at(hubEnd, to[0], 0.585)} 200 ${at(hubEnd, to[0], 0.43)} ${resultY(i)} ${to[0]} ${resultY(i)}`}
            delay={(1.5 + i * 0.5).toFixed(2)}
          />
        ))}
      </g>
      {channels.map((label, i) => (
        <Node key={label} x={from[0]} y={channelY(i)} width={from[1]} baseline={baseline} label={label} />
      ))}
      <g className="nd hub">
        <rect x={hubX} y="152" width={hubWidth} height="96" rx="18" />
        <text x={middle} y="195">
          One
        </text>
        <text x={middle} y="218">
          record
        </text>
      </g>
      {results.map((label, i) => (
        <Node key={label} x={to[0]} y={resultY(i)} width={to[1]} baseline={baseline} label={label} />
      ))}
    </svg>
  );
}

/* SPRPTA has no screenshots yet, so this shows what the system does. */
export default function RecordFlow() {
  return (
    <>
      <Drawing layout="wide" />
      <Drawing layout="compact" />
    </>
  );
}
