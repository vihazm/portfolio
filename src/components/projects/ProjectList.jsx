"use client";

import { useLayoutEffect } from "react";
import { projects } from "@/data/projects";
import { navigation } from "@/lib/navigation";
import ProjectEntry from "./ProjectEntry";

const PREFIX = "/projects/";

export default function ProjectList() {
  // Coming back from a project through the menu: open the list at that project.
  useLayoutEffect(() => {
    const { path, viaHistory } = navigation;
    if (viaHistory || !path?.startsWith(PREFIX)) return;
    document
      .querySelector(`#${CSS.escape(path.slice(PREFIX.length))}`)
      ?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);

  return projects.map((project) => <ProjectEntry key={project.slug} project={project} />);
}
