import { Suspense, useRef } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../../sections/Footer/Footer";
import ScrollToTop from "../ScrollToTop";
import useScrollToHash from "../../hooks/useScrollToHash";
import usePageTitle from "../../hooks/usePageTitle";

export default function Layout() {
  const mainRef = useRef(null);
  useScrollToHash();
  usePageTitle(mainRef);

  return (
    <>
      {/* WCAG 2.4.1 Bypass Blocks: first focusable element on every page */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-brand focus:px-6 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="outline-none">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
