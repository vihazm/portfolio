import PageShell from "@/components/PageShell";
import ProjectList from "@/components/projects/ProjectList";

export const metadata = {
  title: "Projects — Vihas Sanchith",
};

export default function Projects() {
  return (
    <PageShell footer={false}>
      <div className="w list">
        <section className="ph">
          <h1>Projects</h1>
          <p>
            A selection of what I’ve built over the span of 2+ years, with behind-the-scenes
            details, not just the list of tech.
          </p>
        </section>
        <ProjectList />
      </div>
    </PageShell>
  );
}
