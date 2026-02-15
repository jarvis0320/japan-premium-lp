"use client";

import { useState } from "react";

/**
 * Japan Premium Site UI System
 * - Clean, minimal luxury aesthetic
 * - Conversion-focused hierarchy
 * - Reusable, data-driven components
 * - Bilingual EN | AR toggle (AR = placeholder text only)
 *
 * Tailwind required.
 * No external UI libs needed.
 */

// ---------- Utilities ----------
const cx = (...classes) => classes.filter(Boolean).join(" ");

// ---------- Shared Atoms ----------
function Container({ className, children }) {
  return (
    <div className={cx("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left", // left | center
  className,
}) {
  return (
    <div
      className={cx(
        "space-y-3",
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium tracking-wide text-zinc-700 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function PrimaryButton({ href = "#consult", children, className, lang }) {
  return (
    <a
      href={href}
      className={cx(
        "inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2",
        className
      )}
    >
      {lang === "ar" && <span aria-hidden className="mr-2">←</span>}
      {children}
      {lang !== "ar" && <span aria-hidden className="ml-2">→</span>}
    </a>
  );
}

function SecondaryButton({ href = "#how-it-works", children, className }) {
  return (
    <a
      href={href}
      className={cx(
        "inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2",
        className
      )}
    >
      {children}
    </a>
  );
}

function Badge({ text }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
      {text}
    </div>
  );
}

function TrustBadgeRow({ badges }) {
  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((b, i) => (
        <Badge key={i} text={b} />
      ))}
    </div>
  );
}

// ---------- Icons (minimal inline SVG) ----------
const IconWrap = ({ children }) => (
  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm">
    {children}
  </div>
);

const Icons = {
  Search: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 21l-4.3-4.3" />
      <circle cx="11" cy="11" r="7" />
    </svg>
  ),
  Shield: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2l8 4v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z" />
      <path d="M9 12l2 2 4-5" />
    </svg>
  ),
  Box: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 8l-9 5-9-5" />
      <path d="M3 8l9-5 9 5v10l-9 5-9-5V8z" />
      <path d="M12 13v10" />
    </svg>
  ),
  Plane: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  ),
  Lock: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  ),
  Clock: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6l4 2" />
    </svg>
  ),
  FileCheck: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15l2 2 4-4" />
    </svg>
  ),
  Gift: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 12v10H4V12" />
      <path d="M2 7h20v5H2z" />
      <path d="M12 22V7" />
      <path d="M12 7c0-2-1-3-3-3S6 5 6 7c0 1.5 2 2 6 2" />
      <path d="M12 7c0-2 1-3 3-3s3 1 3 3c0 1.5-2 2-6 2" />
    </svg>
  ),
  CheckCircle: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.2 2.2L15.8 9.6" />
    </svg>
  ),
};

// ---------- Shared Molecules ----------
function HorizontalGallery({ items, lang }) {
  return (
    <div className="relative">
      <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it, idx) => (
          <a
            key={idx}
            href={it.href || "#consult"}
            className="group min-w-[260px] max-w-[260px] overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="relative h-40 w-full">
              {/* Image placeholder */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200"
                aria-hidden
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.7),transparent_60%)]" />
              <div className="absolute bottom-3 left-3 right-3">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/60 bg-white/70 px-3 py-2 text-xs font-semibold text-zinc-900 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                  {lang === "ar" ? <span dir="ltr">{it.badge}</span> : it.badge}
                </div>
              </div>
            </div>
            <div className="space-y-2 p-4">
              <div className="text-sm font-semibold text-zinc-950">
                {lang === "ar" ? <span dir="ltr">{it.title}</span> : it.title}
              </div>
              <div className="text-sm leading-relaxed text-zinc-600">
                {lang === "ar" ? <span dir="ltr">{it.description}</span> : it.description}
              </div>
              <div className="pt-1 text-xs font-semibold text-zinc-900 transition group-hover:translate-x-0.5">
                {lang === "ar" ? (
                  <>
                    <span className="mr-1">←</span>
                    <span dir="ltr">{it.cta || "Request sourcing"}</span>
                  </>
                ) : (
                  <>
                    {it.cta || "Request sourcing"} →
                  </>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="pointer-events-none absolute -top-3 right-0 hidden h-full w-24 bg-gradient-to-l from-zinc-50 to-transparent sm:block" />
    </div>
  );
}

function VerticalSteps({ steps, lang }) {
  return (
    <div className="grid gap-4">
      {steps.map((s, idx) => (
        <div
          key={idx}
          className="flex gap-4 rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5"
        >
          <div className="shrink-0">
            <IconWrap>
              <span className="text-zinc-900">{s.icon}</span>
            </IconWrap>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div className="text-xs font-semibold tracking-wide text-zinc-500">
                {lang === "ar" ? <span dir="ltr">STEP {idx + 1}</span> : `STEP ${idx + 1}`}
              </div>
              {s.tag ? (
                <div className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                  {lang === "ar" ? <span dir="ltr">{s.tag}</span> : s.tag}
                </div>
              ) : null}
            </div>
            <div className="mt-1 text-sm font-semibold text-zinc-950">
              {lang === "ar" ? <span dir="ltr">{s.title}</span> : s.title}
            </div>
            <div className="mt-1 text-sm leading-relaxed text-zinc-600">
              {lang === "ar" ? <span dir="ltr">{s.description}</span> : s.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function TrustCards({ cards, lang }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c, idx) => (
        <div
          key={idx}
          className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm"
        >
          <IconWrap>
            <span className="text-zinc-900">{c.icon}</span>
          </IconWrap>
          <div className="mt-3 text-sm font-semibold text-zinc-950">
            {lang === "ar" ? <span dir="ltr">{c.title}</span> : c.title}
          </div>
          <div className="mt-1 text-sm leading-relaxed text-zinc-600">
            {lang === "ar" ? <span dir="ltr">{c.description}</span> : c.description}
          </div>
        </div>
      ))}
    </div>
  );
}

function CTAInline({
  title,
  description,
  primaryText = "Request a discreet consultation",
  secondaryText = "See how it works",
  primaryHref = "#consult",
  secondaryHref = "#how-it-works",
  lang,
}) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div className="space-y-2">
          <div className="text-base font-semibold text-zinc-950">
            {lang === "ar" ? <span dir="ltr">{title}</span> : title}
          </div>
          <div className="text-sm leading-relaxed text-zinc-600">
            {lang === "ar" ? <span dir="ltr">{description}</span> : description}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <PrimaryButton href={primaryHref} lang={lang}>
            {lang === "ar" ? <span dir="ltr">{primaryText}</span> : primaryText}
          </PrimaryButton>
          <SecondaryButton href={secondaryHref}>
            {lang === "ar" ? <span dir="ltr">{secondaryText}</span> : secondaryText}
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}

// ---------- Page Section: Hero ----------
function PageHero({
  eyebrow,
  title,
  subtitle,
  badges,
  primaryCta,
  secondaryCta,
  lang,
  setLang,
}) {
  return (
    <div className="relative overflow-hidden bg-zinc-50">
      <div className="absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-zinc-200/40 blur-3xl" />
      </div>
      <Container className="relative py-16 sm:py-20">
        {/* Language toggle */}
        <div className="mb-8 flex items-center justify-end gap-3">
          {lang === "ar" && (
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/70 px-3 py-1 text-xs font-medium text-amber-800 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
              <span dir="ltr">Arabic copy coming soon</span>
            </div>
          )}
          <div className="inline-flex gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 text-xs font-medium backdrop-blur">
            <button
              onClick={() => setLang("en")}
              className={cx(
                "px-2 py-0.5 rounded-full transition",
                lang === "en" ? "bg-zinc-900 text-white" : "text-zinc-600 hover:text-zinc-900"
              )}
            >
              EN
            </button>
            <button
              onClick={() => setLang("ar")}
              className={cx(
                "px-2 py-0.5 rounded-full transition",
                lang === "ar" ? "bg-zinc-900 text-white" : "text-zinc-600 hover:text-zinc-900"
              )}
            >
              AR
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              {eyebrow ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium tracking-wide text-zinc-700 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                  {lang === "ar" ? <span dir="ltr">{eyebrow}</span> : eyebrow}
                </div>
              ) : null}
              <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl">
                {lang === "ar" ? <span dir="ltr">{title}</span> : title}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                {lang === "ar" ? <span dir="ltr">{subtitle}</span> : subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PrimaryButton href={primaryCta.href} lang={lang}>
                {lang === "ar" ? <span dir="ltr">{primaryCta.text}</span> : primaryCta.text}
              </PrimaryButton>
              <SecondaryButton href={secondaryCta.href}>
                {lang === "ar" ? <span dir="ltr">{secondaryCta.text}</span> : secondaryCta.text}
              </SecondaryButton>
            </div>
            <TrustBadgeRow badges={lang === "ar" ? badges.map(b => <span key={b} dir="ltr">{b}</span>) : badges} />
          </div>
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-200" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.8),transparent_70%)]" />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

// ---------- NEW: Case Examples Section ----------
function CaseExamplesSection({ lang }) {
  const examples = [
    {
      title: "Limited drop secured within hours",
      bullets: [
        "In-store acquisition + backup channels",
        "Verification + VIP packaging",
      ],
      outcome: "Dispatched with milestone updates",
    },
    {
      title: "Beauty device + Japan-only set",
      bullets: [
        "Provenance confirmation",
        "Export-ready handling",
      ],
      outcome: "Delivered discreetly",
    },
  ];

  return (
    <section className="py-12 sm:py-14">
      <Container>
        <SectionHeading
          eyebrow={lang === "ar" ? <span dir="ltr">Proof</span> : "Proof"}
          title={lang === "ar" ? <span dir="ltr">Recent execution examples (discreet)</span> : "Recent execution examples (discreet)"}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {examples.map((ex, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="text-base font-semibold text-zinc-950">
                {lang === "ar" ? <span dir="ltr">{ex.title}</span> : ex.title}
              </div>
              <ul className="mt-3 space-y-2">
                {ex.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-600">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                    {lang === "ar" ? <span dir="ltr">{bullet}</span> : bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-zinc-100 pt-3 text-sm font-medium text-zinc-900">
                {lang === "ar" ? <span dir="ltr">{ex.outcome}</span> : ex.outcome}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ---------- NEW: Pricing Section ----------
function PricingSection({ lang }) {
  const tiers = [
    {
      name: "Standard",
      bullets: [
        "Sourcing + purchase",
        "Basic verification",
        "Tracked shipping options",
      ],
    },
    {
      name: "Priority",
      bullets: [
        "Faster execution",
        "Enhanced verification",
        "VIP packaging",
      ],
    },
    {
      name: "Concierge",
      bullets: [
        "Multi-item gifting",
        "White-glove coordination",
        "Dedicated updates",
      ],
    },
  ];

  return (
    <section className="py-12 sm:py-14">
      <Container>
        <SectionHeading
          eyebrow={lang === "ar" ? <span dir="ltr">Pricing</span> : "Pricing"}
          title={lang === "ar" ? <span dir="ltr">Simple engagement options</span> : "Simple engagement options"}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="text-base font-semibold text-zinc-950">
                {lang === "ar" ? <span dir="ltr">{tier.name}</span> : tier.name}
              </div>
              <ul className="mt-4 space-y-2">
                {tier.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-600">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                    {lang === "ar" ? <span dir="ltr">{bullet}</span> : bullet}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <PrimaryButton href="#consult" lang={lang}>
                  {lang === "ar" ? <span dir="ltr">Get started</span> : "Get started"}
                </PrimaryButton>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center text-xs text-zinc-500">
          {lang === "ar" ? (
            <span dir="ltr">Final fees depend on item category and urgency.</span>
          ) : (
            "Final fees depend on item category and urgency."
          )}
        </div>
      </Container>
    </section>
  );
}

// ---------- NEW: FAQ Section ----------
function FAQSection({ lang }) {
  const faqs = [
    {
      q: "How fast can you secure limited items?",
      a: "We typically respond within hours and can execute same-day for in-stock items with local availability.",
    },
    {
      q: "Do you verify authenticity?",
      a: "Yes. All items are sourced from authorized retailers or verified channels, with documentation provided.",
    },
    {
      q: "How do you handle privacy and discretion?",
      a: "Client details are never shared. All communications and packaging are handled with full confidentiality.",
    },
  ];

  return (
    <section className="py-12 sm:py-14">
      <Container>
        <SectionHeading
          eyebrow={lang === "ar" ? <span dir="ltr">FAQ</span> : "FAQ"}
          title={lang === "ar" ? <span dir="ltr">Common questions</span> : "Common questions"}
        />
        <div className="mt-6 grid gap-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="text-sm font-semibold text-zinc-950">
                {lang === "ar" ? <span dir="ltr">{faq.q}</span> : faq.q}
              </div>
              <div className="mt-2 text-sm leading-relaxed text-zinc-600">
                {lang === "ar" ? <span dir="ltr">{faq.a}</span> : faq.a}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ---------- Main Page Component ----------
export default function Page() {
  const [lang, setLang] = useState("en");

  // Data
  const hero = {
    eyebrow: "Japan Premium",
    title: "Discreet execution for limited drops, gifting, and high-touch logistics.",
    subtitle:
      "We source, verify, package, and deliver premium items from Japan — with speed, authenticity, and full confidentiality.",
    badges: [
      "Same-day sourcing",
      "Authenticity verified",
      "White-glove packaging",
      "Milestone updates",
    ],
    primaryCta: { text: "Request consultation", href: "#consult" },
    secondaryCta: { text: "How it works", href: "#how-it-works" },
  };

  const galleryItems = [
    {
      badge: "Fashion",
      title: "Limited sneakers & streetwear",
      description: "In-store drops, collabs, Japan-exclusive releases.",
      cta: "Request sourcing",
    },
    {
      badge: "Beauty",
      title: "Skincare & fragrance",
      description: "Department store exclusives, pre-launch items.",
      cta: "Request sourcing",
    },
    {
      badge: "Gifting",
      title: "Premium gift sets",
      description: "Seasonal boxes, custom packaging, corporate gifting.",
      cta: "Request sourcing",
    },
    {
      badge: "Electronics",
      title: "Japan-first tech & gadgets",
      description: "Limited editions, early releases, region-locked items.",
      cta: "Request sourcing",
    },
  ];

  const problemSolution = {
    eyebrow: "Why clients choose us",
    title: "The friction points we solve.",
    bullets: [
      {
        title: "Problem",
        text: "Limited drops sell out instantly. Resellers markup 3–5x. You miss the window.",
      },
      {
        title: "Solution",
        text: "We monitor releases, secure items in-store or via trusted channels, and dispatch same-day.",
      },
    ],
  };

  const midCta = {
    title: "Ready to move fast?",
    description:
      "Share your request — we'll confirm feasibility, timeline, and next steps within hours.",
  };

  const steps = [
    {
      icon: Icons.Search,
      title: "Share the request",
      description:
        "Item name, link, deadline, destination. We clarify only what's necessary.",
      tag: "5 min",
    },
    {
      icon: Icons.FileCheck,
      title: "Feasibility & quote",
      description:
        "We confirm availability, timeline, and total cost (item + service + shipping).",
      tag: "Same day",
    },
    {
      icon: Icons.Box,
      title: "Sourcing & verification",
      description:
        "We acquire from authorized retailers, verify authenticity, and prepare packaging.",
      tag: "1–3 days",
    },
    {
      icon: Icons.Plane,
      title: "Dispatch & updates",
      description:
        "Shipped with tracking. You receive milestone updates until delivery.",
      tag: "Tracked",
    },
  ];

  const trustCards = [
    {
      icon: Icons.Shield,
      title: "Authenticity guaranteed",
      description: "All items sourced from authorized retailers or verified channels.",
    },
    {
      icon: Icons.Lock,
      title: "Full discretion",
      description: "Client details never shared. Packaging is unmarked and professional.",
    },
    {
      icon: Icons.Clock,
      title: "Speed & reliability",
      description: "Same-day sourcing for in-stock items. Milestone updates throughout.",
    },
    {
      icon: Icons.Gift,
      title: "White-glove service",
      description: "VIP packaging, gift notes, and custom requests handled with care.",
    },
  ];

  const footerCta = {
    title: "Let's move forward.",
    description:
      "Share your request and we'll respond with feasibility, timeline, and next steps.",
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900" dir={lang === "ar" ? "rtl" : "ltr"}>
      <PageHero {...hero} lang={lang} setLang={setLang} />

      {/* Gallery */}
      <section className="py-12 sm:py-14">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow={lang === "ar" ? <span dir="ltr">Categories</span> : "Categories"}
              title={lang === "ar" ? <span dir="ltr">Image-led pathways — understand options instantly.</span> : "Image-led pathways — understand options instantly."}
              subtitle={lang === "ar" ? <span dir="ltr">Swipe through the most requested sourcing and gifting categories.</span> : "Swipe through the most requested sourcing and gifting categories."}
            />
            <div className="hidden sm:block">
              <SecondaryButton href="#consult">
                {lang === "ar" ? <span dir="ltr">Quick consult</span> : "Quick consult"}
              </SecondaryButton>
            </div>
          </div>
          <div className="mt-6">
            <HorizontalGallery items={galleryItems} lang={lang} />
          </div>
        </Container>
      </section>

      {/* NEW: Case Examples */}
      <CaseExamplesSection lang={lang} />

      {/* Problem → Solution */}
      <section className="py-12 sm:py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <SectionHeading
              eyebrow={lang === "ar" ? <span dir="ltr">{problemSolution.eyebrow}</span> : problemSolution.eyebrow}
              title={lang === "ar" ? <span dir="ltr">{problemSolution.title}</span> : problemSolution.title}
              subtitle={lang === "ar" ? <span dir="ltr">Clarity in under 5 seconds: what's hard, and how we solve it.</span> : "Clarity in under 5 seconds: what's hard, and how we solve it."}
            />
            <div className="grid gap-4">
              {problemSolution.bullets.map((b) => (
                <div
                  key={b.title}
                  className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <div className="text-xs font-semibold tracking-wide text-zinc-500">
                    {lang === "ar" ? <span dir="ltr">{b.title.toUpperCase()}</span> : b.title.toUpperCase()}
                  </div>
                  <div className="mt-2 text-sm leading-relaxed text-zinc-700">
                    {lang === "ar" ? <span dir="ltr">{b.text}</span> : b.text}
                  </div>
                </div>
              ))}
              <CTAInline
                title={midCta.title}
                description={midCta.description}
                primaryText="Request consultation"
                secondaryText="View steps"
                primaryHref="#consult"
                secondaryHref="#how-it-works"
                lang={lang}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-12 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SectionHeading
              eyebrow={lang === "ar" ? <span dir="ltr">How it works</span> : "How it works"}
              title={lang === "ar" ? <span dir="ltr">A predictable, step-based execution flow.</span> : "A predictable, step-based execution flow."}
              subtitle={lang === "ar" ? <span dir="ltr">Designed for speed, trust, and confidentiality — with updates at each milestone.</span> : "Designed for speed, trust, and confidentiality — with updates at each milestone."}
            />
            <VerticalSteps steps={steps} lang={lang} />
          </div>
        </Container>
      </section>

      {/* NEW: Pricing */}
      <PricingSection lang={lang} />

      {/* Trust layer */}
      <section className="py-12 sm:py-14">
        <Container>
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow={lang === "ar" ? <span dir="ltr">Trust layer</span> : "Trust layer"}
              title={lang === "ar" ? <span dir="ltr">High-trust handling for premium clients.</span> : "High-trust handling for premium clients."}
              subtitle={lang === "ar" ? <span dir="ltr">We reinforce confidence with authenticity, compliance, discretion, and consistent updates.</span> : "We reinforce confidence with authenticity, compliance, discretion, and consistent updates."}
            />
            <TrustCards cards={trustCards} lang={lang} />
            <div className="pt-2">
              <CTAInline
                title={footerCta.title}
                description={footerCta.description}
                primaryText="Request consultation"
                secondaryText="Back to top"
                primaryHref="#consult"
                secondaryHref="#"
                lang={lang}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* NEW: FAQ */}
      <FAQSection lang={lang} />

      {/* Consult Section (minimal form placeholder) */}
      <section id="consult" className="py-12 sm:py-16">
        <Container>
          <div className="rounded-[36px] border border-zinc-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
              <div className="space-y-3">
                <SectionHeading
                  eyebrow={lang === "ar" ? <span dir="ltr">Consultation</span> : "Consultation"}
                  title={lang === "ar" ? <span dir="ltr">Share the request — we'll reply with feasibility and next steps.</span> : "Share the request — we'll reply with feasibility and next steps."}
                  subtitle={lang === "ar" ? <span dir="ltr">Discreet by default. You can keep details minimal; we'll clarify only what's necessary.</span> : "Discreet by default. You can keep details minimal; we'll clarify only what's necessary."}
                />
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    "Item name / link",
                    "Deadline",
                    "Destination",
                    "Budget range",
                    "Packaging preference",
                  ].map((tag) => (
                    <div
                      key={tag}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700"
                    >
                      {lang === "ar" ? <span dir="ltr">{tag}</span> : tag}
                    </div>
                  ))}
                </div>
              </div>

              <form className="grid gap-3">
                <input
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
                  placeholder={lang === "ar" ? "Name" : "Name"}
                  dir={lang === "ar" ? "ltr" : "ltr"}
                />
                <input
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
                  placeholder={lang === "ar" ? "Email / WhatsApp" : "Email / WhatsApp"}
                  dir={lang === "ar" ? "ltr" : "ltr"}
                />
                <textarea
                  rows={5}
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-zinc-400"
                  placeholder={lang === "ar" ? "Request (item, deadline, destination, notes)" : "Request (item, deadline, destination, notes)"}
                  dir={lang === "ar" ? "ltr" : "ltr"}
                />
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2"
                  >
                    {lang === "ar" && <span className="mr-2">←</span>}
                    {lang === "ar" ? <span dir="ltr">Send request</span> : "Send request"}
                    {lang !== "ar" && <span className="ml-2">→</span>}
                  </button>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-50"
                  >
                    {lang === "ar" ? <span dir="ltr">Review steps</span> : "Review steps"}
                  </a>
                </div>
                <div className="text-xs leading-relaxed text-zinc-500">
                  {lang === "ar" ? (
                    <span dir="ltr">By submitting, you agree to be contacted regarding this request. We do not share client details.</span>
                  ) : (
                    "By submitting, you agree to be contacted regarding this request. We do not share client details."
                  )}
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <Container className="py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm font-semibold text-zinc-900">
              {lang === "ar" ? (
                <span dir="ltr">Japan Premium — Discreet Execution</span>
              ) : (
                "Japan Premium — Discreet Execution"
              )}
            </div>
            <div className="text-xs text-zinc-500">
              {lang === "ar" ? (
                <span dir="ltr">© {new Date().getFullYear()} • High-touch sourcing & logistics from Japan</span>
              ) : (
                `© ${new Date().getFullYear()} • High-touch sourcing & logistics from Japan`
              )}
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
