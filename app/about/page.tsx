import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { Testimonials } from "@/components/testimonials";

export const metadata: Metadata = {
  title: "About — Marin Maids",
  description:
    "A family-owned Bay Area cleaning company on a mission to make spotless feel personal.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <Story />
      <TrustSignals />
      <Values />
      <Testimonials heading="What clients say about working with us" />
      <CtaBanner
        title="Bring us into your home or office."
        subtitle="Tell us a little about your space — we'll send a friendly, no-pressure quote."
      />
    </>
  );
}

function Header() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_20%_0%,rgba(253,164,175,0.4),transparent_60%)]"
      />
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          Our story
        </span>
        <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Spotless homes, started by a family who actually lives here.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Marin Maids was founded in 2014 around a simple idea: the people
          cleaning your home should be the people you trust with your keys.
          Eleven years later, we still answer our own phones.
        </p>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-200/60 via-brand-100/40 to-transparent blur-2xl"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-brand-200 via-brand-100 to-white p-8">
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
                Est. 2014 · Sausalito, CA
              </div>
              <blockquote className="font-[family-name:var(--font-display)] text-2xl leading-snug text-brand-900">
                “We treat every home like it's our grandmother's — because most
                weeks, one of them is.”
              </blockquote>
              <div>
                <div className="font-semibold text-brand-900">
                  The Alvarez family
                </div>
                <div className="text-sm text-brand-800/70">
                  Owners & operators
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-base leading-relaxed text-foreground">
          <p>
            Marin Maids started in a Sausalito kitchen with one minivan, two
            sisters, and a stack of folded business cards. Our parents had
            cleaned homes across the Bay Area for two decades, and we wanted to
            build something that felt as personal as the relationships they
            had.
          </p>
          <p>
            Today, our team of fifteen W-2 cleaners cares for hundreds of homes
            and offices from Mill Valley to Oakland. We've stayed deliberately
            small. We hire slowly, train carefully, and pay above market — so
            the same friendly faces show up at your door, week after week.
          </p>
          <p className="text-muted">
            We're proud to be locally owned, fully insured, and genuinely
            obsessed with the details. If a single thing isn't right after a
            visit, we make it right within 24 hours — that's our promise.
          </p>
        </div>
      </div>
    </section>
  );
}

function TrustSignals() {
  const items = [
    {
      title: "Fully insured & bonded",
      body: "Every visit is covered by a $2M general liability policy and a janitorial bond. Ask us anytime — we'll send the certificate.",
    },
    {
      title: "Background-checked employees",
      body: "Every cleaner is a W-2 employee, not a contractor. Background checks, reference checks, and a working interview before they ever touch a key.",
    },
    {
      title: "Locally owned & operated",
      body: "We've lived in Marin our whole lives. The owner answers your call. There's no offshore call center between you and us.",
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-border bg-surface p-7 shadow-sm shadow-brand-100/40"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                <BadgeIcon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Values() {
  const values = [
    {
      label: "Care",
      body: "Treat every home like our own. Notice the small things. Tidy the corners no one asked us to.",
    },
    {
      label: "Trust",
      body: "Show up when we say. Quote what we charge. Make it right when we get it wrong.",
    },
    {
      label: "Craft",
      body: "Cleaning is a skill. We train it, refine it, and take pride in the difference between clean and clean-clean.",
    },
    {
      label: "Community",
      body: "We hire neighbors and pay above market. The Bay Area is home — we're invested in keeping it that way.",
    },
  ];

  return (
    <section className="px-4 pb-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-surface-soft p-8 sm:p-12">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight">
          What we believe
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.label}>
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                {v.label}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BadgeIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="9" r="6" />
      <path d="M9 14l-2 7 5-3 5 3-2-7" />
    </svg>
  );
}
