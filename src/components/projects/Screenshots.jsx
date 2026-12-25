"use client";

import { useRef } from "react";
import Image from "next/image";
import { prefersReducedMotion } from "@/lib/motion";
import { Chevron } from "../Icons";
import { ZoomButton } from "../Lightbox";

export default function Screenshots({ images, phone = false }) {
  const trackRef = useRef(null);

  const move = (direction) => {
    const track = trackRef.current;
    const [first, second] = track.children;
    const slide = second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
    const end = track.scrollWidth - track.clientWidth;
    let left = track.scrollLeft + direction * slide;
    if (left > end + 24) left = 0;
    if (left < -24) left = end;
    track.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section className={phone ? "gal phone" : "gal"} aria-label="Screenshots">
      <div className="track" ref={trackRef}>
        {images.map((image, i) => (
          <ZoomButton key={image.src} index={i} className="sh" label={image.alt}>
            <Image
              src={image.src}
              alt={image.alt}
              width={phone ? 954 : 1900}
              height={phone ? 2000 : 872}
              sizes={phone ? "320px" : "(max-width: 1050px) 80vw, 840px"}
            />
          </ZoomButton>
        ))}
      </div>
      <div className="w">
        <div className="arrows">
          <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}>
            <Chevron back />
          </button>
          <button type="button" aria-label="Next screenshot" onClick={() => move(1)}>
            <Chevron />
          </button>
        </div>
      </div>
    </section>
  );
}
