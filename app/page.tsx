import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { Testimonials } from "@/components/testimonials";
import { SERVICES } from "@/lib/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <ServiceHighlights />
      <Testimonials />
      <CtaBanner />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_85%_-10%,rgba(253,164,175,0.45),transparent_60%),radial-gradient(ellipse_50%_60%_at_-10%_30%,rgba(254,205,211,0.45),transparent_60%)]"
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-12 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Bay Area · Family-owned since 2014
          </span>
          <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Cleaning that feels like
            <span className="block text-brand-600">coming home.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Friendly, thorough, fully insured cleaners for homes and offices
            across Marin, San Francisco, and the East Bay. Book a free quote in
            minutes — we'll handle the rest.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-200 transition hover:bg-brand-700"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+14155550123"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-7 py-3.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
            >
              <PhoneIcon className="h-4 w-4" />
              (415) 555-0123
            </a>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            <Stat value="500+" label="Happy clients" />
            <Stat value="11 yrs" label="In business" />
            <Stat value="4.9★" label="Average rating" />
          </dl>
        </div>

        <HeroCard />
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
        {value}
      </dt>
      <dd className="text-xs uppercase tracking-wider text-muted">{label}</dd>
    </div>
  );
}

function HeroCard() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-200/60 via-brand-100/40 to-transparent blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-8 shadow-xl shadow-brand-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 text-brand-700">
              <SparkleIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">Free quote</div>
              <div className="text-xs text-muted">Takes about 2 minutes</div>
            </div>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            Same-day reply
          </span>
        </div>

        <ul className="mt-7 space-y-4">
          {[
            "Tell us about your space",
            "We send a transparent quote",
            "Pick a time — we handle the rest",
          ].map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                {i + 1}
              </span>
              <span className="text-sm text-foreground">{step}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 grid grid-cols-3 gap-2">
          {["Insured & bonded", "Background-checked", "Eco options"].map(
            (tag) => (
              <span
                key={tag}
                className="rounded-xl border border-border bg-background px-2 py-2 text-center text-[11px] font-medium text-muted"
              >
                {tag}
              </span>
            ),
          )}
        </div>

        <Link
          href="/contact"
          className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Start my quote →
        </Link>
      </div>
    </div>
  );
}

function ValueProps() {
  const items = [
    {
      title: "People you can trust",
      body: "Every cleaner is background-checked, W-2 employed, and trained by us — not a stranger from a marketplace.",
      icon: ShieldIcon,
    },
    {
      title: "Transparent, flat pricing",
      body: "No surprise fees. You'll know what your clean costs before we ever step inside your home or office.",
      icon: TagIcon,
    },
    {
      title: "Locally owned",
      body: "We live and work in the Bay Area. The owner answers the phone. The team you meet is the team that comes back.",
      icon: HeartIcon,
    },
  ];

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {items.map(({ title, body, icon: Icon }) => (
            <div
              key={title}
              className="rounded-3xl border border-border bg-surface p-7 shadow-sm shadow-brand-100/40"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceHighlights() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              Services
            </span>
            <h2 className="mt-3 max-w-xl font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight sm:text-4xl">
              Cleans tailored to your space
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            See all services →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-100"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                    {service.tagline}
                  </span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                    {service.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 transition group-hover:gap-2">
                Learn more →
              </span>
            </Link>
          ))}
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

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2c.4 3.6 2.4 5.6 6 6-3.6.4-5.6 2.4-6 6-.4-3.6-2.4-5.6-6-6 3.6-.4 5.6-2.4 6-6Z" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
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
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function TagIcon({ className }: { className?: string }) {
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
      <path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9-9-9z" />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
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
      <path d="M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.65-9.5 9-9.5 9z" />
    </svg>
  );
}
