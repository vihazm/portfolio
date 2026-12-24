"use client";

import { useEffect, useRef } from "react";

/* Adds the class "in" the first time the element enters the screen. */
export default function InView({ as: Tag = "div", children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add("in");
        observer.disconnect();
      },
      { threshold: 0.1, rootMargin: "0px 0px -7% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  );
}
