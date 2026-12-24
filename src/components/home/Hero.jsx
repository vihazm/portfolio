"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { heroParallax } from "@/lib/effects/scroll";
import { useMotion } from "@/lib/motion";

export default function Hero() {
  const ref = useRef(null);
  useMotion(ref, heroParallax);

  return (
    <section className="hero" ref={ref}>
      <div className="big" aria-hidden="true">
        <span>V</span>ihas
      </div>
      <Image
        className="man"
        src="/resources/profile-home-lit.webp"
        alt="Vihas Sanchith"
        width={1004}
        height={1566}
        sizes="64vh"
        quality={90}
        preload
      />
      <div className="bt">
        <div className="w">
          <h1>{profile.headline}</h1>
          <div className="r">
            <p>{profile.positioning}</p>
            <div className="row">
              <Link className="btn" href="/projects" transitionTypes={["page"]}>
                View projects
              </Link>
              <Link className="btn alt" href="/about" transitionTypes={["page"]}>
                About me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
