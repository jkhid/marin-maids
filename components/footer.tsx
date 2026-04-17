import Link from "next/link";

const PHONE_DISPLAY = "(415) 555-0123";
const PHONE_HREF = "tel:+14155550123";
const EMAIL = "hello@marinmaids.com";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight"
          >
            Marin <span className="text-brand-600">Maids</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            A family-owned cleaning service caring for homes and offices
            throughout the San Francisco Bay Area since 2014.
          </p>
          <p className="mt-6 text-sm text-muted">
            Serving Marin, San Francisco, the East Bay & the Peninsula
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
            Visit
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-brand-700">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-brand-700">
                Services
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-700">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-700">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
            Get in touch
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a href={PHONE_HREF} className="hover:text-brand-700">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="hover:text-brand-700">
                {EMAIL}
              </a>
            </li>
            <li className="pt-2">
              123 Bridgeway Ste 200
              <br />
              Sausalito, CA 94965
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Marin Maids. All rights reserved.</p>
          <p>Licensed · Bonded · Insured · Locally owned</p>
        </div>
      </div>
    </footer>
  );
}
