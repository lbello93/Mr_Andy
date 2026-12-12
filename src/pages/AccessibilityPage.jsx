import { Link } from "react-router-dom";

const UPDATED = "December 2026";

export default function AccessibilityPage() {
  return (
    <section className="px-6 py-24 max-[700px]:py-16">
      <div className="mx-auto max-w-[760px] text-ink">
        <h1 className="font-serif text-[44px] font-bold leading-[1.15] max-[600px]:text-[34px]">
          Accessibility Statement
        </h1>
        <p className="mt-3 text-[14px] text-muted">Last updated: {UPDATED}</p>

        <div className="mt-10 flex flex-col gap-8 text-[17px] leading-[1.7]">
          <section aria-labelledby="a11y-commitment">
            <h2 id="a11y-commitment" className="mb-3 font-serif text-[26px] font-bold">
              Our commitment
            </h2>
            <p>
              Mr. Andy&apos;s Candy Wall wants every guest and every host to be able to plan a
              celebration with us. We work to make this website usable by everyone, including
              people who use screen readers, keyboard navigation, magnification, voice control or
              other assistive technology.
            </p>
          </section>

          <section aria-labelledby="a11y-standard">
            <h2 id="a11y-standard" className="mb-3 font-serif text-[26px] font-bold">
              Standard we follow
            </h2>
            <p>
              We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. This
              includes readable colour contrast, a unique title on every page, a &ldquo;Skip to
              main content&rdquo; link, full keyboard access to menus, pop-ups and the booking form,
              and form fields and errors that screen readers announce.
            </p>
          </section>

          <section aria-labelledby="a11y-help">
            <h2 id="a11y-help" className="mb-3 font-serif text-[26px] font-bold">
              Need help or found a problem?
            </h2>
            <p>
              If any part of this site is hard to use, please tell us. We will help you book by
              phone or email, and we will work to fix the problem. We aim to reply within 2
              business days.
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                Phone:{" "}
                <a href="tel:+18326332404" className="font-semibold text-brand underline underline-offset-4">
                  832-633-2404
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href="mailto:mrandycandywall@gmail.com?subject=Accessibility%20request"
                  className="font-semibold text-brand underline underline-offset-4"
                >
                  mrandycandywall@gmail.com
                </a>
              </li>
              <li>Location: Houston, TX</li>
            </ul>
          </section>

          <section aria-labelledby="a11y-limits">
            <h2 id="a11y-limits" className="mb-3 font-serif text-[26px] font-bold">
              Known limitations
            </h2>
            <p>
              Event photos in our gallery are described with short alternative text. If you would
              like a fuller description of any setup, just ask and we will be happy to describe it.
            </p>
          </section>

          <p>
            <Link to="/contact" className="font-semibold text-brand underline underline-offset-4">
              Start planning your celebration
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
