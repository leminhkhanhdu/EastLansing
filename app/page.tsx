"use client";

import { FormEvent, useState } from "react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-cream text-brand-charcoal">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <Packages />
        <ParentSection />
        <InternationalSection />
        <LeadFormSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const navLinks = [
    { href: "#how-it-works", label: "How it works" },
    { href: "#packages", label: "Packages" },
    { href: "#parents", label: "Parents" },
    { href: "#international-students", label: "International students" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-brand-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex flex-col leading-tight">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-muted">
            East Lansing
          </span>
          <span className="text-lg font-semibold tracking-tight text-brand-charcoal sm:text-xl">
            Student Starter
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-brand-muted md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-brand-charcoal"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#lead-form"
          className="hidden rounded-full bg-brand-forest px-4 py-2 text-sm font-semibold text-brand-cream shadow-sm transition hover:bg-brand-forest-soft md:inline-flex"
        >
          Get My Move-In Plan
        </a>
      </div>

      <div className="border-t border-emerald-900/10 bg-brand-cream/95 md:hidden">
        <nav className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 text-xs font-medium text-brand-muted">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full bg-white/70 px-3 py-1.5 text-[0.78rem] shadow-sm ring-1 ring-emerald-900/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#lead-form"
            className="shrink-0 rounded-full bg-brand-forest px-3 py-1.5 text-[0.78rem] font-semibold text-brand-cream shadow-sm"
          >
            Get My Move-In Plan
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-brand-cream pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
          <div className="space-y-8">
            <p className="inline-flex items-center rounded-full bg-emerald-900/5 px-3 py-1 text-xs font-medium text-brand-muted ring-1 ring-emerald-900/10">
              Local arrival support in East Lansing 
              <span className="mx-1">·</span>
              Near Michigan State University
            </p>

            <div className="space-y-4">
              <h1
                id="hero-heading"
                className="text-3xl font-semibold tracking-tight text-brand-charcoal sm:text-4xl lg:text-5xl"
              >
                Start your East Lansing life without the chaos.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-brand-muted sm:text-lg">
                A local arrival and move-in support service for new students near
                Michigan State University — essentials shopping, room setup, local
                guidance, and first-week support.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#lead-form"
                className="inline-flex items-center justify-center rounded-full bg-brand-forest px-5 py-2.5 text-sm font-semibold text-brand-cream shadow-sm transition hover:bg-brand-forest-soft"
              >
                Get My Move-In Plan
              </a>
              <a
                href="#packages"
                className="inline-flex items-center justify-center rounded-full border border-emerald-900/20 bg-white/70 px-5 py-2.5 text-sm font-semibold text-brand-charcoal shadow-sm transition hover:border-brand-forest/60"
              >
                See Packages
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-xs text-brand-muted">
              {[
                "Parent-friendly updates",
                "Dorm & apartment support",
                "International student friendly",
              ].map((badge) => (
                <div
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 shadow-sm ring-1 ring-emerald-900/10"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-900/10 text-[0.6rem] font-semibold text-brand-forest">
                    ✓
                  </span>
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="rounded-2xl bg-brand-surface p-6 shadow-lg ring-1 ring-emerald-900/10 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-muted">
                Starter checklist snapshot
              </p>
              <h2 className="mt-2 text-lg font-semibold tracking-tight text-brand-charcoal">
                What we help you line up before you arrive
              </h2>
              <p className="mt-2 text-sm text-brand-muted">
                A practical, student-friendly list so move-in weekend feels organized
                instead of chaotic.
              </p>

              <ul className="mt-4 space-y-3 text-sm text-brand-charcoal">
                {[
                  "Bedding basics",
                  "Grocery starter pack",
                  "Room setup items",
                  "Winter prep checklist",
                  "Local transportation guide",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-900/10 text-xs font-semibold text-brand-forest">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl bg-emerald-900/5 px-4 py-3 text-xs text-brand-muted">
                Ideal for new undergraduate, graduate, transfer, and international
                students 
                and the parents who want a calmer first week.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="bg-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <h2
            id="problem-heading"
            className="text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl"
          >
            Moving in is exciting. The first 48 hours can be overwhelming.
          </h2>
          <p className="text-base leading-relaxed text-brand-muted">
            New students and families often arrive in East Lansing with just a
            few suitcases and a lot to figure out quickly. The practical details
            of settling in can easily steal time and energy from what matters
            most.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="space-y-4 text-sm text-brand-muted">
            <p>
              
              Arriving with only suitcases means everything from bedding to basic
              kitchen items needs to be found, purchased, and brought back
              without much local knowledge.
            </p>
            <p>
              Without a car, those first shopping trips can be stressful and
              time-consuming. Students can end up hopping between stores or
              ordering last-minute deliveries without a clear plan.
            </p>
            <p>
              Parents want peace of mind that the essentials are handled and
              their student has a comfortable, safe place to land after a long
              travel day.
            </p>
          </div>

          <div className="space-y-4 text-sm text-brand-muted">
            <p>
              International students are navigating jet lag, new routines, and a
              new culture while also trying to set up a room, find groceries,
              and understand local transportation.
            </p>
            <p>
              Winter gear, everyday groceries, and small but important items like
              hangers, laundry supplies, and extension cords are easy to forget
              
              until you suddenly need them.
            </p>
            <p>
              East Lansing Student Starter focuses on these practical first-week
              details so students and parents can spend more time on campus
              life, meeting people, and feeling at home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Tell us your arrival date",
      description:
        "Share when you land in the Lansing/East Lansing area and where you plan to live.",
    },
    {
      title: "Choose your starter package",
      description:
        "Pick the level of support that fits your student and your family.",
    },
    {
      title: "We prepare your checklist and essentials",
      description:
        "We organize a clear plan for shopping, room setup, and first-week basics.",
    },
    {
      title: "You arrive and settle in faster",
      description:
        "Show up with confidence knowing key details are thought through in advance.",
    },
  ];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-brand-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl"
          >
            How it works
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            A simple, guided process designed for busy students and parents
            planning a move from across town or across the world.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl bg-brand-surface p-5 shadow-sm ring-1 ring-emerald-900/10 sm:p-6"
            >
              <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-emerald-900/10 text-sm font-semibold text-brand-forest">
                {index + 1}
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-brand-charcoal">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Packages() {
  const packages = [
    {
      name: "Arrival Essentials",
      price: "from $99",
      description:
        "A simple plan for students who want a clear first-week checklist and local guidance.",
      includes: [
        "Personalized move-in checklist",
        "Local shopping guide",
        "Grocery starter list",
        "East Lansing orientation guide",
        "Optional parent copy",
      ],
      highlight: false,
    },
    {
      name: "Room Setup",
      price: "from $249",
      description:
        "For students and parents who want the practical room basics handled before or during arrival.",
      includes: [
        "Everything in Arrival Essentials",
        "Essentials shopping coordination",
        "Bedding and basic room item planning",
        "Delivery coordination",
        "Setup help",
        "Photo updates for parents",
      ],
      highlight: true,
      tag: "Most popular with families",
    },
    {
      name: "First Week Concierge",
      price: "from $499",
      description:
        "A higher-touch first-week support package for a smoother transition.",
      includes: [
        "Everything in Room Setup",
        "Transportation guidance",
        "Winter preparation kit",
        "First-week text support",
        "International student support checklist",
        "Local food, grocery, and pharmacy guide",
      ],
      highlight: false,
    },
  ] as const;

  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="bg-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="packages-heading"
            className="text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl"
          >
            Choose the right level of support.
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            Start with a simple checklist or choose hands-on room setup and
            first-week help. Every package is designed for real student needs in
            East Lansing.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3 lg:mt-12">
          {packages.map((plan) => {
            const isFeatured = plan.highlight;

            return (
              <article
                key={plan.name}
                className={`flex flex-col rounded-2xl border bg-brand-surface-soft/60 p-6 shadow-sm ring-1 sm:p-7 ${
                  isFeatured
                    ? "border-brand-forest bg-brand-surface shadow-xl ring-brand-forest/70 lg:-translate-y-2"
                    : "border-emerald-900/10 ring-emerald-900/10"
                }`}
              >
                {isFeatured && plan.tag && (
                  <p className="mb-3 inline-flex items-center rounded-full bg-brand-forest/5 px-3 py-1 text-xs font-semibold text-brand-forest">
                    {plan.tag}
                  </p>
                )}

                <h3 className="text-lg font-semibold tracking-tight text-brand-charcoal">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand-forest">
                  {plan.price}
                </p>
                <p className="mt-3 text-sm text-brand-muted">{plan.description}</p>

                <ul className="mt-4 flex-1 space-y-2 text-sm text-brand-charcoal">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-brand-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#lead-form"
                  className={`mt-6 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition ${
                    isFeatured
                      ? "bg-brand-forest text-brand-cream hover:bg-brand-forest-soft"
                      : "bg-white text-brand-charcoal ring-1 ring-emerald-900/15 hover:bg-brand-surface"
                  }`}
                >
                  {plan.name === "Arrival Essentials" && "Choose Arrival Essentials"}
                  {plan.name === "Room Setup" && "Choose Room Setup"}
                  {plan.name === "First Week Concierge" && "Choose First Week Concierge"}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ParentSection() {
  return (
    <section
      id="parents"
      aria-labelledby="parents-heading"
      className="bg-brand-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center">
          <div>
            <h2
              id="parents-heading"
              className="text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl"
            >
              Peace of mind for parents.
            </h2>
            <p className="mt-3 text-base text-brand-muted">
              We help your student handle the practical details so they can
              focus on classes, campus life, and feeling at home.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-brand-charcoal sm:grid-cols-2">
              {[
                "Optional photo updates",
                "Clear checklist before arrival",
                "Practical local guidance",
                "Friendly support during move-in week",
                "Transparent next steps",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl bg-white/80 px-3 py-2 shadow-sm ring-1 ring-emerald-900/10"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-forest" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-brand-surface p-5 text-sm text-brand-muted shadow-sm ring-1 ring-emerald-900/10 sm:p-6">
            <p className="font-semibold text-brand-charcoal">
              Designed with busy families in mind
            </p>
            <p className="mt-2">
              Whether you are flying in for move-in weekend or coordinating from
              another state or country, we keep the focus on practical support:
              what needs to be purchased, when it should happen, and who is
              handling each step.
            </p>
            <p className="mt-2">
              You stay informed without needing to manage every detail yourself.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InternationalSection() {
  return (
    <section
      id="international-students"
      aria-labelledby="international-heading"
      className="bg-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="international-heading"
            className="text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl"
          >
            Arriving from outside the U.S.?
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            Coming to a new country and a new campus area can feel
            overwhelming. We help with practical arrival support so students can
            handle the basics faster.
          </p>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <ul className="space-y-3 text-sm text-brand-charcoal">
            {[
              "SIM card and phone plan guidance",
              "Grocery basics",
              "Bedding and room essentials",
              "Local transportation orientation",
              "Winter preparation checklist",
              "Local pharmacy and daily essentials guide",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl bg-emerald-900/5 p-5 text-sm text-brand-muted shadow-sm ring-1 ring-emerald-900/10 sm:p-6">
            <p>
              We can help students think through everyday logistics before they
              arrive: what to bring from home, what to buy locally, and how to
              find key places in East Lansing during the first week.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-brand-muted">
              We do not provide visa, immigration, legal, or university advising.
              For official student and immigration matters, students should
              contact the university directly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LeadFormSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="lead-form"
      aria-labelledby="lead-form-heading"
      className="bg-brand-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="lead-form-heading"
            className="text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl"
          >
            Get your personalized move-in plan.
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            Tell us when you’re arriving and what kind of help you need. We’ll
            follow up with a suggested plan.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-brand-surface p-6 shadow-sm ring-1 ring-emerald-900/10 sm:p-8">
          {submitted && (
            <div
              className="mb-6 rounded-xl bg-emerald-900/5 px-4 py-3 text-sm text-brand-charcoal ring-1 ring-emerald-900/15"
              role="status"
              aria-live="polite"
            >
              Thanks — we received your request. We’ll follow up with a suggested
              move-in plan.
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Student name
                </label>
                <input
                  id="student-name"
                  name="studentName"
                  type="text"
                  required
                  autoComplete="name"
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="parent-name"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Parent/contact name (optional)
                </label>
                <input
                  id="parent-name"
                  name="parentName"
                  type="text"
                  autoComplete="name"
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Phone (optional)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="arrival-date"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Arrival date
                </label>
                <input
                  id="arrival-date"
                  name="arrivalDate"
                  type="date"
                  required
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                />
              </div>

              <div>
                <label
                  htmlFor="housing-type"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Housing type
                </label>
                <select
                  id="housing-type"
                  name="housingType"
                  required
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                >
                  <option value="">Select one</option>
                  <option value="dorm">Dorm</option>
                  <option value="apartment">Apartment</option>
                  <option value="not-sure">Not sure yet</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="student-type"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Student type
                </label>
                <select
                  id="student-type"
                  name="studentType"
                  required
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                >
                  <option value="">Select one</option>
                  <option value="undergraduate">Undergraduate</option>
                  <option value="graduate">Graduate</option>
                  <option value="international">International</option>
                  <option value="transfer">Transfer</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="package-interest"
                  className="block text-sm font-medium text-brand-charcoal"
                >
                  Package interest
                </label>
                <select
                  id="package-interest"
                  name="packageInterest"
                  required
                  className="mt-1 block w-full rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
                >
                  <option value="">Select one</option>
                  <option value="arrival-essentials">Arrival Essentials</option>
                  <option value="room-setup">Room Setup</option>
                  <option value="first-week-concierge">First Week Concierge</option>
                  <option value="not-sure">Not sure yet</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="notes"
                className="block text-sm font-medium text-brand-charcoal"
              >
                Notes / special requests
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                className="mt-1 block w-full resize-y rounded-lg border border-emerald-900/20 bg-white px-3 py-2 text-sm text-brand-charcoal shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-brand-forest px-6 py-2.5 text-sm font-semibold text-brand-cream shadow-sm transition hover:bg-brand-forest-soft"
              >
                Request My Plan
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      question: "Are you affiliated with Michigan State University?",
      answer:
        "No. East Lansing Student Starter is an independent local service and is not affiliated with or endorsed by Michigan State University.",
    },
    {
      question: "Do you work with both dorms and apartments?",
      answer:
        "Yes. We can help students planning for dorms, apartments, or temporary housing. Actual room access depends on housing rules and student permission.",
    },
    {
      question: "Can parents book this for their student?",
      answer:
        "Yes. Parents can request a plan and include the student’s arrival details.",
    },
    {
      question: "Do you provide airport pickup?",
      answer:
        "Airport pickup may be available as an add-on depending on date, time, and location. If unavailable, we can still provide transportation guidance.",
    },
    {
      question: "Do you help with visa or immigration questions?",
      answer:
        "No. We do not provide visa, immigration, legal, or university advising. Students should contact the university directly for official matters.",
    },
    {
      question: "What areas do you serve?",
      answer: "We focus on East Lansing and nearby Lansing areas.",
    },
  ];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="faq-heading"
            className="text-2xl font-semibold tracking-tight text-brand-charcoal sm:text-3xl"
          >
            Questions before you arrive?
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            If you do not see your question here, share details in the request
            form and we’ll follow up.
          </p>
        </div>

        <div className="mt-8 divide-y divide-emerald-900/10 rounded-2xl bg-brand-surface shadow-sm ring-1 ring-emerald-900/10">
          {faqs.map((item) => (
            <div key={item.question} className="px-5 py-4 sm:px-6 sm:py-5">
              <h3 className="text-sm font-semibold text-brand-charcoal">
                {item.question}
              </h3>
              <p className="mt-2 text-sm text-brand-muted">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-brand-forest py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 text-brand-cream md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Arrive prepared. Settle in faster.
            </h2>
            <p className="text-sm sm:text-base text-brand-cream/90">
              Make the first week feel less chaotic with a clear plan, local
              guidance, and practical support.
            </p>
          </div>
          <a
            href="#lead-form"
            className="inline-flex items-center justify-center rounded-full bg-brand-cream px-6 py-2.5 text-sm font-semibold text-brand-forest shadow-sm transition hover:bg-white"
          >
            Get My Move-In Plan
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-emerald-900/20 bg-brand-charcoal py-10 text-brand-cream sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-md space-y-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-cream/70">
              East Lansing Student Starter
            </p>
            <p className="mt-2 text-sm text-brand-cream/80">
              Local move-in and arrival support for students living near
              Michigan State University in East Lansing, Michigan.
            </p>
          </div>

          <p className="text-xs leading-relaxed text-brand-cream/70">
            East Lansing Student Starter is an independent service and is not
            affiliated with or endorsed by Michigan State University.
          </p>
        </div>

        <div className="flex flex-col gap-6 text-sm sm:flex-row sm:items-start">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cream/70">
              Quick links
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#how-it-works" className="hover:text-white">
                  How it works
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-white">
                  Packages
                </a>
              </li>
              <li>
                <a href="#parents" className="hover:text-white">
                  Parents
                </a>
              </li>
              <li>
                <a href="#international-students" className="hover:text-white">
                  International students
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-cream/70">
              Contact
            </h3>
            <p className="mt-3 text-sm text-brand-cream/80">
              Email: {" "}
              <a
                href="mailto:hello@example.com"
                className="underline decoration-brand-cream/40 underline-offset-4 hover:decoration-brand-cream"
              >
                hello@example.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
