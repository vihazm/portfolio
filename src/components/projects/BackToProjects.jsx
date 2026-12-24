"use client";

import Link from "next/link";
import { followPointer } from "@/lib/pointer";
import { Arrow } from "../Icons";
import InView from "../InView";

/* Like the menu link, this opens the list at the project the visitor came from. */
export default function BackToProjects() {
  return (
    <InView className="end rv">
      <Link className="aura back" href="/projects" scroll={false} onPointerMove={followPointer}>
        <i aria-hidden="true">
          <Arrow />
          <Arrow />
        </i>
        Back to projects
      </Link>
    </InView>
  );
}
