import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact — Marin Maids",
  description:
    "Request a free cleaning quote, or call us directly. We reply to most requests within a few business hours.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <ContactBody />
      <FAQ />
    </>
  );
}

function Header() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_80%_-10%,rgba(253,164,175,0.5),transparent_60%)]"
      />
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          Contact us
        </span>
        <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Tell us about your space — we'll do the rest.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Most quotes go out within a few business hours. Prefer to talk first?
          We're happy to chat through what you need.
        </p>
      </div>
    </section>
  );
}

function ContactBody() {
  return (
    <section className="px-4 pb-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <SidePanel />
      </div>
    </section>
  );
}

function SidePanel() {
  return (
    <aside className="flex flex-col gap-6">
      <div className="rounded-3xl bg-gradient-to-br from-brand-600 via-brand-500 to-brand-700 p-7 text-white shadow-xl shadow-brand-200">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
          Reach us directly
        </h2>
        <p className="mt-2 text-sm text-white/80">
          We answer Monday–Saturday, 7am–7pm Pacific.
        </p>
        <ul className="mt-6 space-y-4 text-sm">
          <li className="flex items-start gap-3">
            <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-wider text-white/70">
                Phone
              </div>
              <a
                href="tel:+14155550123"
                className="text-base font-semibold hover:underline"
              >
                (415) 555-0123
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <MailIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-wider text-white/70">
                Email
              </div>
              <a
                href="mailto:hello@marinmaids.com"
                className="text-base font-semibold hover:underline"
              >
                hello@marinmaids.com
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <PinIcon className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-wider text-white/70">
                Office
              </div>
              <div className="text-base font-semibold">
                123 Bridgeway Ste 200
                <br />
                Sausalito, CA 94965
              </div>
            </div>
          </li>
        </ul>
      </div>

      <div className="rounded-3xl border border-border bg-surface p-7">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
          Service area
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          We currently serve all of Marin County, San Francisco, and parts of
          the East Bay & Peninsula. Not sure if you're in our area? Just ask.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "Sausalito",
            "Mill Valley",
            "Tiburon",
            "San Rafael",
            "Larkspur",
            "Corte Madera",
            "San Francisco",
            "Oakland",
            "Berkeley",
          ].map((city) => (
            <span
              key={city}
              className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              {city}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "How soon can you start?",
      a: "Most new clients are scheduled within the same week. For deep cleans or move-out cleans, give us 5–7 days when you can.",
    },
    {
      q: "Do I need to provide supplies?",
      a: "Nope — we bring everything, including eco-friendly options on request. If you'd prefer we use products from your home, just let us know.",
    },
    {
      q: "What if something isn't right?",
      a: "Tell us within 24 hours and we'll come back to make it right at no cost. We back every visit with our spotless guarantee.",
    },
    {
      q: "Are your cleaners insured?",
      a: "Yes — every cleaner is a W-2 employee covered under our $2M liability policy and bonded for your peace of mind.",
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              FAQ
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight">
              Common questions, answered.
            </h2>
            <p className="mt-3 text-sm text-muted">
              Don't see yours? Drop us a line — we love a good question.
            </p>
          </div>
          <div className="divide-y divide-border rounded-3xl border border-border bg-surface">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground">
                  {f.q}
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-50 text-brand-700 transition group-open:rotate-45">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
