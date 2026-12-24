const stroke = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function ArrowOut() {
  return (
    <svg className="ar" width="15" height="15" {...stroke}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}

export function Chevron({ back = false }) {
  return (
    <svg width="17" height="17" {...stroke}>
      <path d={back ? "M10 3.5L5.5 8l4.5 4.5" : "M6 3.5L10.5 8 6 12.5"} />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg width="16" height="16" {...stroke}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function Envelope() {
  return (
    <svg width="18" height="18" {...stroke} strokeWidth={1.3}>
      <rect x="1.8" y="3.3" width="12.4" height="9.4" rx="2" />
      <path d="M2.4 4.6L8 8.8l5.6-4.2" />
    </svg>
  );
}

export function LinkedIn() {
  return (
    <svg width="18" height="18" {...stroke} strokeWidth={1.3}>
      <rect x="2" y="2" width="12" height="12" rx="2.6" />
      <path d="M5.2 7.2v3.8M5.2 5v.01M8 11V7.2M8 9c0-2.4 3-2.4 3 0v2" />
    </svg>
  );
}

export function Handset() {
  return (
    <svg width="18" height="18" {...stroke} strokeWidth={1.3}>
      <path d="M5.6 2.6l1.2 2.9-1.4 1.1a7.6 7.6 0 0 0 4 4l1.1-1.4 2.9 1.2v2a1.2 1.2 0 0 1-1.3 1.2A9.8 9.8 0 0 1 2.4 3.9a1.2 1.2 0 0 1 1.2-1.3z" />
    </svg>
  );
}
