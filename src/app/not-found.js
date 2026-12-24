import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata = {
  title: "Page not found — Vihas Sanchith",
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="nf w">
        <h1>This page doesn’t exist.</h1>
        <Link className="btn" href="/projects" transitionTypes={["page"]}>
          See my projects
        </Link>
      </section>
    </PageShell>
  );
}
