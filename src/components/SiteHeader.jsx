"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { solidWhenScrolled } from "@/lib/effects/scroll";
import { useMotion } from "@/lib/motion";
import { arrive, navigation } from "@/lib/navigation";
import ContactMenu from "./ContactMenu";

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

export default function SiteHeader() {
  const ref = useRef(null);
  const pathname = usePathname();
  const inProject = pathname.startsWith("/projects/");
  useMotion(ref, solidWhenScrolled);

  useEffect(() => arrive(pathname), [pathname]);

  useEffect(() => {
    const onPopState = () => {
      navigation.viaHistory = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return (
    <header ref={ref}>
      <div className="w">
        <Link className="me" href="/" transitionTypes={["page"]} aria-label="Vihas Sanchith, home">
          <span className="long">Vihas Sanchith</span>
          <span className="short">Vihas</span>
        </Link>
        <nav aria-label="Main">
          {pages.map(({ href, label }) => {
            const active = pathname === href || (href === "/projects" && inProject);
            // From a project, the list opens at that project and its picture shrinks back into place.
            const returning = href === "/projects" && inProject;
            return (
              <Link
                key={href}
                href={href}
                scroll={!returning}
                transitionTypes={returning ? undefined : ["page"]}
                data-on={active || undefined}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <ContactMenu />
      </div>
    </header>
  );
}
