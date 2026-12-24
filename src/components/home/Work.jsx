"use client";

import { useRef } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { stackedCards } from "@/lib/effects/scroll";
import { useMotion } from "@/lib/motion";
import { ArrowOut } from "../Icons";
import ProjectPicture from "../ProjectPicture";

export default function Work() {
  const ref = useRef(null);
  useMotion(ref, stackedCards);

  return (
    <section className="stack" ref={ref}>
      <div className="w">
        <div className="hd">
          <h2>My work</h2>
          <Link href="/projects" transitionTypes={["page"]}>
            All projects <ArrowOut />
          </Link>
        </div>
        {projects.map((project, i) => (
          <div key={project.slug} className="cd" style={{ "--i": i }}>
            <Link href={`/projects/${project.slug}`}>
              <div className="tx">
                <h2>{project.shortTitle}</h2>
                <p>{project.summary}</p>
                <div className="f">
                  {project.tags.slice(0, 4).join(", ")}
                  <span>{project.status}</span>
                </div>
              </div>
              <ProjectPicture project={project} />
              <span className="shade" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
