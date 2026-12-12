import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SITE = "Mr. Andy's Candy Wall, Houston";

// WCAG 2.4.2 Page Titled: every route gets its own <title>
const TITLES = {
  "/": `Custom Candy Walls for Events · ${SITE}`,
  "/packages": `Packages · ${SITE}`,
  "/events": `Events · ${SITE}`,
  "/about": `About Us · ${SITE}`,
  "/contact": `Book Your Candy Wall · ${SITE}`,
  "/contact/success": `Request Received · ${SITE}`,
  "/accessibility": `Accessibility Statement · ${SITE}`,
};

/**
 * Sets the document title per route and, on client-side navigation,
 * moves focus to <main> so screen-reader and keyboard users start at the
 * new page's content instead of wherever the old page left them.
 */
export default function usePageTitle(mainRef) {
  const { pathname } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    document.title = TITLES[path] ?? `Page Not Found · ${SITE}`;

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef?.current?.focus({ preventScroll: true });
  }, [pathname, mainRef]);
}
