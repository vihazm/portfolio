import { ViewTransition } from "react";
import Image from "next/image";
import { getLeadImage } from "@/data/projects";
import RecordFlow from "./RecordFlow";
import { ZoomButton } from "./Lightbox";

/* Several phone screenshots side by side. The middle one stands tallest. */
function Phones({ project, hero }) {
  const middle = (project.showcase.length - 1) / 2;
  return (
    <div className="phones">
      {project.showcase.map((src, i) => {
        const index = project.images.findIndex((image) => image.src === src);
        const { alt } = project.images[index];
        const className = `handset d${Math.abs(i - middle)}`;
        const image = (
          <Image
            src={src}
            alt={alt}
            width={954}
            height={2000}
            sizes="(max-width: 600px) 45vw, 320px"
            loading={hero ? "eager" : "lazy"}
          />
        );
        return hero ? (
          <ZoomButton key={src} index={index} className={className} label={alt}>
            {image}
          </ZoomButton>
        ) : (
          <span key={src} className={className}>
            {image}
          </span>
        );
      })}
    </div>
  );
}

/*
 * A project's picture. The shared name lets it grow from a list into the project
 * page and back. Moving between main pages ("page") skips that and just fades.
 * Opening a project from the projects list ("open") is a slower, softer glide.
 */
export default function ProjectPicture({ project, hero = false }) {
  const lead = getLeadImage(project);
  const image = lead && !project.showcase && (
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
      <div className={`pic${lead ? "" : " dia"}${project.showcase ? " phone" : ""}`}>
        {!lead && <RecordFlow />}
        {project.showcase && <Phones project={project} hero={hero} />}
        {image && !hero && image}
        {image && hero && (
          <ZoomButton index={project.images.indexOf(lead)} className="zoom" label={lead.alt}>
            {image}
          </ZoomButton>
        )}
      </div>
    </ViewTransition>
  );
}
