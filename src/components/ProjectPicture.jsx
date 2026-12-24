import { ViewTransition } from "react";
import Image from "next/image";
import { getLeadImage } from "@/data/projects";
import RecordFlow from "./RecordFlow";
import { ZoomButton } from "./Lightbox";

/*
 * A project's picture. The shared name lets it grow from a list into the project
 * page and back. Moving between main pages ("page") skips that and just fades.
 * Opening a project from the projects list ("open") is a slower, softer glide.
 */
export default function ProjectPicture({ project, hero = false }) {
  const lead = getLeadImage(project);
  const image = lead && (
    <Image
      src={lead.src}
      alt={lead.alt}
      width={1900}
      height={872}
      sizes="(max-width: 860px) 100vw, 1400px"
      loading={hero ? "eager" : "lazy"}
    />
  );

  return (
    <ViewTransition
      name={`project-${project.slug}`}
      share={{ page: "none", open: "glide", default: "shot" }}
      default="none"
    >
      <div className={lead ? "pic" : "pic dia"}>
        {!lead && <RecordFlow />}
        {lead && !hero && image}
        {lead && hero && (
          <ZoomButton index={project.images.indexOf(lead)} className="zoom" label={lead.alt}>
            {image}
          </ZoomButton>
        )}
      </div>
    </ViewTransition>
  );
}
