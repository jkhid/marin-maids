const testimonials = [
  {
    quote:
      "The team arrived on time, brought everything they needed, and left our home looking like a magazine. The baseboards haven't looked this good in years.",
    name: "Priya S.",
    role: "Monthly client · Mill Valley",
    rating: 5,
  },
  {
    quote:
      "We switched to Marin Maids for our office and couldn't be happier. They're thorough, trustworthy, and genuinely nice people. Highly recommend.",
    name: "Marcus T.",
    role: "Office manager · San Rafael",
    rating: 5,
  },
  {
    quote:
      "Booked a move-out clean on short notice and they made it effortless. Our landlord called the place \"immaculate\" — full deposit back.",
    name: "Danielle R.",
    role: "Move-out clean · San Francisco",
    rating: 5,
  },
];

type Props = {
  heading?: string;
  eyebrow?: string;
};

export function Testimonials({
  heading = "Loved by Bay Area homes and offices",
  eyebrow = "Testimonials",
}: Props) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start gap-3 sm:items-center sm:text-center">
          <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
            {eyebrow}
          </span>
          <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-sm shadow-brand-100 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-brand-100"
            >
              <div>
                <Stars count={t.rating} />
                <blockquote className="mt-4 text-base leading-relaxed text-foreground">
                  “{t.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 font-semibold text-brand-700"
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div
      className="flex gap-0.5 text-brand-500"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${
            i < count ? "fill-current" : "fill-brand-100"
          }`}
          aria-hidden
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.15 1 5.9L10 14.9l-5.25 2.85 1-5.9L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}
