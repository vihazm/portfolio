"use client";

import { createContext, useContext, useRef, useState } from "react";
import Image from "next/image";
import { Chevron } from "./Icons";

const LightboxContext = createContext(null);

export function ZoomButton({ index, label, className, children }) {
  const open = useContext(LightboxContext);
  return (
    <button
      type="button"
      className={className}
      aria-label={`Open screenshot: ${label}`}
      onClick={() => open(index)}
    >
      {children}
    </button>
  );
}

export default function Lightbox({ images, children }) {
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(null);
  const current = index === null ? null : images[index];

  const open = (i) => {
    setIndex(i);
    dialogRef.current.showModal();
  };
  const move = (by) => setIndex((i) => (i + by + images.length) % images.length);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };

  return (
    <LightboxContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Screenshot viewer"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {current && (
          <>
            <p aria-live="polite">
              {current.alt} ({index + 1} of {images.length})
            </p>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={1900}
              height={872}
              unoptimized
              loading="eager"
            />
          </>
        )}
        <button type="button" className="p" aria-label="Previous screenshot" onClick={() => move(-1)}>
          <Chevron back />
        </button>
        <button type="button" className="n" aria-label="Next screenshot" onClick={() => move(1)}>
          <Chevron />
        </button>
        <button
          type="button"
          className="x"
          aria-label="Close"
          onClick={() => dialogRef.current.close()}
        >
          ×
        </button>
      </dialog>
    </LightboxContext>
  );
}
