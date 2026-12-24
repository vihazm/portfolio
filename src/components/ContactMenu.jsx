"use client";

import { useEffect, useRef, useState } from "react";
import { contacts } from "@/data/profile";
import { followPointer } from "@/lib/pointer";
import { ArrowOut, Chevron, Envelope, Handset, LinkedIn } from "./Icons";

const icons = { Email: Envelope, LinkedIn, Phone: Handset };

export default function ContactMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="cta" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        id="contact"
        className="aura"
        aria-expanded={open}
        aria-controls="contact-menu"
        onClick={() => setOpen((v) => !v)}
        onPointerMove={followPointer}
      >
        <span className="long">Get in touch</span>
        <span className="short">Contact</span>
        <i className="turn" aria-hidden="true">
          <Chevron />
        </i>
      </button>
      <div
        id="contact-menu"
        data-open={open || undefined}
        inert={!open}
        onPointerMove={followPointer}
      >
        {contacts.map(({ label, value, href, external }) => {
          const Icon = icons[label];
          return (
            <a
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <i aria-hidden="true">
                <Icon />
              </i>
              <b>{label}</b>
              <span>{value}</span>
              <ArrowOut />
            </a>
          );
        })}
      </div>
    </div>
  );
}
