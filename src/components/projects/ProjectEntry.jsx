"use client";

import { useEffect, useRef, ViewTransition } from "react";
import Link from "next/link";
import { getState } from "@/data/projects";
import { beam } from "@/lib/effects/beam";
import { pictureDrift } from "@/lib/effects/scroll";
import { useMotion } from "@/lib/motion";
import { startOpening } from "@/lib/navigation";
import { Arrow } from "../Icons";
import ProjectPicture from "../ProjectPicture";

export default function ProjectEntry({ project }) {
  const ref = useRef(null);
  useMotion(ref, beam);
  useMotion(ref, pictureDrift);

  useEffect(() => {
    const entry = ref.current;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        entry.classList.add("in");
        observer.disconnect();
      },
      { threshold: 0.1, rootMargin: "0px 0px -7% 0px" }
    );
    observer.observe(entry);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      id={project.slug}
      className="fr"
      href={`/projects/${project.slug}`}
      style={{ "--focus": project.leadFocus }}
      transitionTypes={["open"]}
      onNavigate={startOpening}
    >
      <div className="top">
        <ViewTransition
          name={`title-${project.slug}`}
          share={{ open: "title", default: "none" }}
          default="none"
        >
          <h2>{project.shortTitle}</h2>
        </ViewTransition>
        <span className="go">
          Go to Project
          <i aria-hidden="true">
            <Arrow />
            <Arrow />
          </i>
        </span>
      </div>
      <div className="de">
        <p>{project.summary}</p>
        <span>
          {project.kind}
          <br />
          {getState(project)}, {project.year}
        </span>
      </div>
      <div className="tk">
        <ul aria-label="Built with">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <svg aria-hidden="true">
          <path className="r0" />
          <path className="r1" pathLength="1000" strokeDasharray="0 3000" />
        </svg>
      </div>
      <ProjectPicture project={project} />
    </Link>
  );
}
