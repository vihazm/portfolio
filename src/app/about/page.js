import Image from "next/image";
import Exploring from "@/components/about/Exploring";
import Technologies from "@/components/about/Technologies";
import InView from "@/components/InView";
import PageShell from "@/components/PageShell";
import ScrubLine from "@/components/ScrubLine";
import { profile } from "@/data/profile";

export const metadata = {
  title: "About — Vihas Sanchith",
};

export default function About() {
  return (
    <PageShell>
      <section className="ab">
        <Image
          className="man"
          src="/resources/profile-about-lit.webp"
          alt="Vihas Sanchith, arms folded, in a navy blazer"
          width={1004}
          height={1566}
          sizes="65vh"
          quality={90}
          preload
        />
        <div className="w">
          <div className="c">
            <h1>{profile.aboutHeadline}</h1>
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2>Where I’m headed</h2>
          <ol className="jr">
            {profile.journey.map(({ when, what, current }) => (
              <InView as="li" key={when} className={current ? "rv now" : "rv"}>
                <b>{when}</b>
                <p>{what}</p>
              </InView>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec how">
        <div className="w">
          <h3>How I work</h3>
          <ol className="pr">
            {profile.principles.map((principle) => (
              <ScrubLine key={principle} text={principle} />
            ))}
          </ol>
        </div>
      </section>

      <Technologies />
      <Exploring />
    </PageShell>
  );
}
