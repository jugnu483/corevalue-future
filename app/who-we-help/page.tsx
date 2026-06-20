import Link from "next/link";

export const metadata = {
  title: "Who We Help — Startups, Scaleups & VC-Backed Companies | CoreValue Tech",
  description:
    "We show up at the two most critical inflection points in your software journey — building right from the start, or fixing the legacy that's holding you back.",
  alternates: { canonical: "/who-we-help" },
};

const AUDIENCES: {
  variant: string;
  label: string;
  title: string;
  desc: string;
  triggers: string[];
}[] = [
  {
    variant: "wwh-panel-build",
    label: "Startups & Scaleups",
    title: "Build it right from the start",
    desc: "You have a product to build and a light or non-existent engineering team. You need to move fast, build right, and can't afford to hire and manage a full engineering org. We become that org — AI-native from day one, governed from day one.",
    triggers: [
      "Technical founder who needs a trusted delivery partner",
      "Startup that just raised and needs to build fast",
      "Scaleup whose offshore dev shop has let them down",
      "Team that tried vibe coding and is now paying the price",
    ],
  },
  {
    variant: "wwh-panel-fix",
    label: "VC-Backed Companies",
    title: "Fix it before it kills your growth",
    desc: "Your codebase is now your biggest obstacle to growth. A full rewrite with a traditional team means 18–24 months and millions of dollars. Your board wants results now. We deliver modern architecture in months, not years, at a fraction of the traditional cost.",
    triggers: [
      "3–8 years old, built fast early and now paying the price",
      "Engineering team stuck in maintenance instead of shipping",
      "Under board pressure to modernise with no clear path",
      "Regulated industry where governance isn't optional",
    ],
  },
];

export default function Page() {
  return (
    <main className="wwh">
      {/* ══ HERO ══ */}
      <section className="wwh-hero">
        <div className="inner wwh-hero-inner">
          <span className="eyebrow" data-reveal>
            Who We Help
          </span>
          <h1 className="wwh-hero-title" data-reveal="60">
            We show up at the two most critical inflection points in your
            software journey.
          </h1>
          <p className="wwh-hero-sub" data-reveal="120">
            Whether you&rsquo;re building your first real product or rescuing the
            one that&rsquo;s holding you back — the work is the same: engineering
            you can trust, governed from day one.
          </p>
        </div>
      </section>

      {/* ══ TWO AUDIENCES — diptych ══ */}
      <section className="wwh-pan section">
        <div className="inner wwh-pan-grid">
          {AUDIENCES.map((a) => (
            <div className={`wwh-panel ${a.variant}`} key={a.label} data-reveal>
              <span className="wwh-panel-label">{a.label}</span>
              <h2 className="wwh-panel-title">{a.title}</h2>
              <p className="wwh-panel-desc">{a.desc}</p>
              <span className="wwh-panel-tt">
                You&rsquo;re likely here if you&rsquo;re a…
              </span>
              <ul className="wwh-triggers">
                {a.triggers.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ══ EITHER WAY band ══ */}
      <section className="wwh-either section">
        <div className="inner wwh-either-inner" data-reveal>
          <span className="eyebrow">Either Way</span>
          <h2 className="wwh-either-hl">
            Same standard. Same governance. Same senior engineers reviewing every
            line.
          </h2>
          <p className="wwh-either-sub">
            We don&rsquo;t run a different playbook for different clients. The
            rigour that protects a regulated insurer protects a two-week
            prototype. That consistency is the whole point.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Tell us where you are <span className="arr">→</span>
          </Link>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>Not sure which side you&rsquo;re on? Start with a Taste Sprint.</h2>
          <p className="cta-sub">
            Two weeks and <strong>£4,000–£7,000</strong> on your actual product.
            We&rsquo;ll show you what good looks like — and give you a clear
            recommendation for what comes next.
          </p>
          <div className="cta-btns">
            <Link href="/contact" className="btn btn-gold">
              Start a Taste Sprint <span className="arr">→</span>
            </Link>
            <a
              href="mailto:contact@corevaluetech.com"
              className="btn btn-ghost on-dark"
            >
              Book a 30-minute conversation
            </a>
          </div>
          <p className="cta-note">
            No lock-in · No long proposals · contact@corevaluetech.com
          </p>
        </div>
      </section>
    </main>
  );
}
