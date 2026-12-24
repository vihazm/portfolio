import { ViewTransition } from "react";
import SiteFooter from "./SiteFooter";

/* Wraps every page. The invisible mark makes each navigation run as a view transition. */
export default function PageShell({ children, footer = true }) {
  return (
    <>
      <ViewTransition enter="mark" exit="mark" default="none">
        <div className="vt-mark" aria-hidden="true" />
      </ViewTransition>
      {children}
      {footer && <SiteFooter />}
    </>
  );
}
