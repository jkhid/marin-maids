import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Marin Maids",
  description:
    "Residential, commercial, deep, and move-in/move-out cleaning across the San Francisco Bay Area.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader />
      <ServicesList />
      <PricingNote />
      <CtaBanner
        title="Not sure which service fits?"
        subtitle="Tell us about your space and we'll recommend the right clean — no hard sell."
      />
    </>
  );
}

function PageHeader() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_70%_-10%,rgba(254,205,211,0.6),transparent_60%)]"
      />
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          Services
        </span>
        <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Cleans designed around how you actually live and work.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          From weekly tidy-ups to deep resets, every Marin Maids visit comes
          with the same trained crew, the same checklist, and the same
          fully-insured peace of mind.
        </p>
      </div>
    </section>
  );
}

function ServicesList() {
  return (
    <section className="px-4 pb-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {SERVICES.map((service, idx) => (
          <article
            key={service.slug}
            id={service.slug}
            className="grid gap-8 rounded-3xl border border-border bg-surface p-7 shadow-sm shadow-brand-100/40 lg:grid-cols-[1.4fr_1fr] lg:p-10"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-2xl bg-brand-100 text-sm font-semibold text-brand-700">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  {service.tagline}
                </span>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight">
                {service.title}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {service.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm text-foreground"
                  >
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-300 transition hover:bg-brand-700"
                >
                  Get a quote
                </Link>
                <a
                  href="tel:+14155550123"
                  className="inline-flex items-center justify-center rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
                >
                  Call us
                </a>
              </div>
            </div>

            <ServicePreview index={idx} badge={service.badge} />
          </article>
        ))}
      </div>
    </section>
  );
}

function ServicePreview({ index, badge }: { index: number; badge: string }) {
  const palettes = [
    "from-brand-100 via-brand-50 to-white",
    "from-rose-100 via-pink-50 to-white",
    "from-brand-200 via-brand-100 to-white",
    "from-pink-100 via-rose-50 to-white",
  ];
  return (
    <div
      className={`relative flex min-h-[14rem] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${palettes[index % palettes.length]} p-6`}
    >
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-brand-200/50 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-brand-300/40 blur-3xl"
      />
      <div className="relative z-10">
        <span className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur">
          {badge}
        </span>
      </div>
      <div className="relative z-10 grid grid-cols-2 gap-3">
        {[
          ["Insured", "Bonded crew"],
          ["Trained", "In-house team"],
          ["Trusted", "4.9★ avg"],
          ["Flexible", "You set the cadence"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="rounded-xl bg-white/70 p-3 text-xs backdrop-blur"
          >
            <div className="font-semibold text-brand-700">{k}</div>
            <div className="text-muted">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingNote() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-surface-soft p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight">
              Honest, flat-rate pricing.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Every quote is built around your space — square footage, number
              of bathrooms, and the level of detail you need. No hourly
              surprises.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
            {[
              { label: "Studios & 1BR", price: "from $129" },
              { label: "2–3 bedroom homes", price: "from $189" },
              { label: "4+ bedroom homes", price: "custom quote" },
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  {row.label}
                </div>
                <div className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                  {row.price}
                </div>
                <div className="mt-1 text-xs text-muted">Per visit</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckCircle({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
  );
}
