"use client";

import { useRef } from "react";
import { ledgeButton } from "@/lib/effects/ledge";
import { useMotion } from "@/lib/motion";

function Letters({ children }) {
  return (
    <span className="apk-words">
      {[...children].map((letter, i) => (
        <i key={i}>{letter}</i>
      ))}
    </span>
  );
}

/* Downloads Ledge. The mark is the app's own logo: a ball resting on a ledge. */
export default function ApkButton({ href }) {
  const ref = useRef(null);
  useMotion(ref, ledgeButton);

  return (
    <>
      <a ref={ref} className="apk" href={href} download aria-label="Download APK">
        <span className="apk-mark" aria-hidden="true">
          <svg width="23" height="26" viewBox="0 0 23 26">
            <defs>
              <linearGradient id="apk-ledge" x1="0" y1="0" x2="0" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#d3e3fd" />
                <stop offset="1" stopColor="#7ba6ee" />
              </linearGradient>
            </defs>
            <path
              d="M3 3v15.5a4.5 4.5 0 0 0 4.5 4.5H20"
              fill="none"
              stroke="url(#apk-ledge)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
          <span className="apk-foot">
            <i />
          </span>
          <span className="apk-roll">
            <i className="apk-ball" />
          </span>
        </span>
        <span className="apk-label" aria-hidden="true">
          <Letters>Download APK</Letters>
          <Letters>Downloading</Letters>
        </span>
      </a>
      <span className="apk-status" role="status" />
    </>
  );
}
