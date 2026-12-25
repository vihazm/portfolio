import { ViewTransition } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowOut } from "@/components/Icons";
import InView from "@/components/InView";
import Lightbox from "@/components/Lightbox";
import PageShell from "@/components/PageShell";
import ProjectPicture from "@/components/ProjectPicture";
import ApkButton from "@/components/projects/ApkButton";
import BackToProjects from "@/components/projects/BackToProjects";
import GrowingFrame from "@/components/projects/GrowingFrame";
import Screenshots from "@/components/projects/Screenshots";
import { getNextProject, getProject, getState, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.title} — Vihas Sanchith` : "Project not found",
    description: project?.summary,
  };
}

/* Decisions are written as "Heading — detail" or "Heading. Detail". */
function splitDecision(text) {
  const match = text.match(/^(.{4,60}?)(?: — |\. )(.*)$/s);
  if (!match) return { heading: null, detail: text };
  return { heading: match[1], detail: match[2][0].toUpperCase() + match[2].slice(1) };
}

function Links({ project }) {
  const external = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <>
      {project.liveUrl && (
        <a className="btn" href={project.liveUrl} {...external}>
          Live demo <ArrowOut />
        </a>
      )}
      {project.githubUrl && (
        <a className={project.liveUrl ? "btn alt" : "btn"} href={project.githubUrl} {...external}>
          GitHub repo <ArrowOut />
        </a>
      )}
      {project.apkUrl && <ApkButton href={project.apkUrl} />}
      {project.inProgress && (
        <span className="wip">
          <i />
          In development. Demo to follow.
        </span>
      )}
    </>
  );
}

function Section({ heading, children }) {
  if (!children) return null;
  return (
    <InView className="tx2 rv">
      <h2>{heading}</h2>
      <p>{children}</p>
    </InView>
  );
}

export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);
  const images = project.images ?? [];

  return (
    <PageShell footer={false}>
      <Lightbox images={images}>
        <section className={project.phone ? "dt handheld" : "dt"}>
          <div className="w">
            <ViewTransition
              name={`title-${project.slug}`}
              share={{ open: "title", default: "none" }}
              default="none"
            >
              <h1>{project.shortTitle}</h1>
            </ViewTransition>
            <p className="sum">{project.summary}</p>
            <div className="row">
              <Links project={project} />
            </div>
          </div>
          <GrowingFrame>
            <ProjectPicture project={project} hero />
          </GrowingFrame>
        </section>

        <div className="w">
          <dl className="facts">
            <div>
              <dt>Status</dt>
              <dd>
                {getState(project)}, {project.year}
              </dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{project.kind}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{project.tags.join(", ")}</dd>
            </div>
          </dl>
          <Section heading="The problem">{project.problem}</Section>
          <Section heading="My role and scope">{project.role}</Section>
        </div>

        {images.length > 0 && <Screenshots images={images} phone={project.phone} />}

        <div className="w">
          {project.decisions && (
            <div className="tx2 decisions">
              <h2>Key decisions</h2>
              <ol>
                {project.decisions.map(splitDecision).map(({ heading, detail }) => (
                  <InView as="li" key={detail} className="rv">
                    {heading && <h3>{heading}</h3>}
                    <p>{detail}</p>
                  </InView>
                ))}
              </ol>
            </div>
          )}
          <Section heading="Outcome">{project.outcome}</Section>
          <Section heading="Challenges, and what I’d do differently">{project.challenges}</Section>
        </div>
      </Lightbox>

      <Link className="nx w" href={`/projects/${next.slug}`}>
        <span>Next project</span>
        <b>{next.shortTitle}</b>
      </Link>
      <BackToProjects />
    </PageShell>
  );
}
