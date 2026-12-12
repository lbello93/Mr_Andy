import { useEffect } from "react";

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * WCAG 2.4.3 Focus Order for dialogs:
 * - remembers what had focus when the dialog opened
 * - moves focus into the dialog (initialFocusRef, or the first focusable)
 * - keeps Tab / Shift+Tab inside the dialog
 * - returns focus to the opener when the dialog closes
 */
export default function useFocusTrap(containerRef, active, initialFocusRef) {
  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;

    const opener = document.activeElement;

    const getItems = () =>
      [...container.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );

    const frame = requestAnimationFrame(() => {
      const target = initialFocusRef?.current ?? getItems()[0] ?? container;
      target.focus();
    });

    const onKeyDown = (e) => {
      if (e.key !== "Tab") return;
      const items = getItems();
      if (items.length === 0) {
        e.preventDefault();
        container.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const inside = container.contains(document.activeElement);

      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      if (opener && typeof opener.focus === "function" && document.contains(opener)) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [active, containerRef, initialFocusRef]);
}
