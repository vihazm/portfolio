import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import Work from "@/components/home/Work";
import PageShell from "@/components/PageShell";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <Statement />
      <Work />
    </PageShell>
  );
}
