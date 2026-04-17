"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/services";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-3xl border border-brand-200 bg-brand-50 p-8 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-600 text-white">
          <CheckIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold text-brand-900">
          Thanks — we'll be in touch!
        </h3>
        <p className="mt-2 text-sm text-brand-800/80">
          Most quotes go out within a few business hours. For anything urgent,
          give us a ring at{" "}
          <a className="font-semibold underline" href="tel:+14155550123">
            (415) 555-0123
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center justify-center rounded-full border border-brand-300 px-5 py-2 text-sm font-semibold text-brand-700 hover:bg-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-3xl border border-border bg-surface p-6 shadow-sm shadow-brand-100 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jordan Rivera"
            className={inputCls}
          />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputCls}
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(415) 555-0123"
            className={inputCls}
          />
        </Field>
        <Field label="Service type" htmlFor="service">
          <select
            id="service"
            name="service"
            defaultValue=""
            required
            className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%23b1304a%22><path d=%22M5.25 7.5l4.75 5 4.75-5z%22/></svg>')] bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
          >
            <option value="" disabled>
              Choose a service…
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </Field>
      </div>

      <Field label="How can we help?" htmlFor="message" className="mt-5">
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your home or office — square footage, number of rooms, anything we should know."
          className={`${inputCls} resize-y`}
        />
      </Field>

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          By submitting, you agree to be contacted about your quote. We don't
          share your info — ever.
        </p>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-300 transition hover:bg-brand-700 sm:w-auto"
        >
          Send my request
        </button>
      </div>
    </form>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-200";

function Field({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label htmlFor={htmlFor} className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}
