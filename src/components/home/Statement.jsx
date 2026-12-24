"use client";

import { Fragment, useRef } from "react";
import { profile } from "@/data/profile";
import { statement } from "@/lib/effects/statement";
import { useMotion } from "@/lib/motion";
import Words from "../Words";
import Wireframe from "./Wireframe";

/* Parts of the HomeHero screen that lift off, in pixels of a 1280 x 588 screenshot. */
const pieces = [
  { x: 0, y: 0, width: 1280, height: 60, lift: 70, radius: 14 },
  { x: 143, y: 126, width: 506, height: 397, lift: 120, radius: 10 },
  { x: 833, y: 189, width: 304, height: 168, lift: 95, radius: 9 },
  { x: 714, y: 333, width: 211, height: 127, lift: 190, radius: 9 },
  { x: 959, y: 335, width: 153, height: 101, lift: 235, radius: 9 },
];

const pieceStyle = ({ x, y, width, height, radius }) => ({
  left: `${x / 12.8}%`,
  top: `${y / 5.88}%`,
  width: `${width / 12.8}%`,
  height: `${height / 5.88}%`,
  borderRadius: radius,
  backgroundSize: `${128000 / width}% ${58800 / height}%`,
  backgroundPosition: `${width >= 1280 ? 0 : (x / (1280 - width)) * 100}% ${(y / (588 - height)) * 100}%`,
});

export default function Statement() {
  const ref = useRef(null);
  useMotion(ref, statement);

  return (
    <section className="say" ref={ref} aria-label="How I build">
      <div className="pin">
        <div className="w">
          <div className="tx">
            <div className="rl" aria-hidden="true">
              <i />
              <b />
            </div>
            <p>
              {profile.statement.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 && " "}
                  <span className="bt">
                    <Words text={line} />
                  </span>
                </Fragment>
              ))}
            </p>
          </div>
          <div className="act" aria-hidden="true">
            <canvas />
            <div className="ob">
              <div className="gw" />
              <div className="sc">
                <div className="sc-in">
                  <div className="sc-dim" />
                </div>
              </div>
              {pieces.map((piece) => (
                <div key={piece.lift} className="pc" data-lift={piece.lift} style={pieceStyle(piece)}>
                  <i />
                </div>
              ))}
              <div className="wr">
                <div className="wr-in">
                  <Wireframe />
                </div>
              </div>
              <div className="bm" />
              <div className="dk" />
              <div className="rp" />
              <div className="bt1">
                <i />
                Book a Service
              </div>
              <svg className="cu" viewBox="0 0 24 24">
                <path
                  d="M4 2.5l15.5 8.2-6.7 1.9-3.2 6.4z"
                  fill="#0b1119"
                  stroke="#fff"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="fl" />
            </div>
            <canvas className="front" />
          </div>
        </div>
      </div>
    </section>
  );
}
