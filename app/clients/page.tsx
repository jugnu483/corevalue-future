import Link from "next/link";

export const metadata = {
  title: "Our Work — Clients Across Insurtech, Fintech & Beyond | CoreValue Tech",
  description:
    "13 years of reputation, built one engagement at a time. The companies we've delivered for and what they say — every client through word of mouth.",
  alternates: { canonical: "/clients" },
};

/* eslint-disable @next/next/no-img-element */

const CLIENTS: [string, string][] = [
  ["BirdsEyeView", "birdEyes.svg"],
  ["Concirrus", "concirruslogo.svg"],
  ["Shepherd", "sheperd.svg"],
  ["Deviance", "deviance.svg"],
  ["DataShaka", "dataShaka.svg"],
  ["FetchPay", "fetchPay.svg"],
  ["Xift", "xift.svg"],
];

const SECTORS: [string, string][] = [
  ["Insurtech", "Pricing, claims and risk platforms for digital-first insurers."],
  ["Fintech", "Payments, lending and data infrastructure under real compliance load."],
  ["Data Intelligence", "Analytics and ML platforms that have to be right, not just fast."],
  ["PropTech & SaaS", "Multi-tenant products modernised without an 18-month rewrite."],
];

const TESTIMONIALS: [string, string, string, string][] = [
  [
    "CVT became an extension of our engineering team from day one. They understood our insurance domain deeply — not just the code.",
    "CTO",
    "Digital Insurance Platform · London",
    "Insurtech",
  ],
  [
    "What sets CVT apart is genuine business domain knowledge, not just technical execution. They caught things our internal team missed.",
    "VP Engineering",
    "SaaS Property Management · UK",
    "PropTech",
  ],
  [
    "They care about outcomes, not just deliverables. Transparent, reliable, and genuinely invested in our product's success.",
    "CEO & Co-founder",
    "AI Analytics Platform",
    "Data Intelligence",
  ],
];

export default function Page() {
  return (
    <main className="wrk">
      {/* ══ HERO ══ */}
      <section className="wrk-hero">
        <div className="inner wrk-hero-inner">
          <span className="eyebrow" data-reveal>
            Our Work
          </span>
          <h1 className="wrk-hero-title" data-reveal="60">
            13 years of reputation. Built <em>one engagement</em> at a time.
          </h1>
          <p className="wrk-hero-sub" data-reveal="120">
            We&rsquo;ve never run a paid ad. Every client arrived through someone
            who trusted us enough to make the introduction — insurtech and fintech
            heavy, and growing.
          </p>
        </div>
      </section>

      {/* ══ LOGO WALL ══ */}
      <section className="wrk-logos section">
        <div className="inner">
          <p className="wrk-logos-label" data-reveal>
            Trusted across insurtech, fintech &amp; beyond
          </p>
          <div className="wrk-logo-grid" data-reveal="60">
            {CLIENTS.map(([name, file]) => (
              <div className="wrk-logo" key={name}>
                <img
                  src={`https://corevaluetech.com/assets/logos/${file}`}
                  alt={name}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SECTORS ══ */}
      <section className="wrk-sect section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">Where We Go Deep</span>
            <h2 className="title">
              Domains where governance isn&rsquo;t optional.
            </h2>
          </div>
          <div className="wrk-sect-grid">
            {SECTORS.map(([t, d], i) => (
              <div className="wrk-sect-card" key={t} data-reveal={i * 70}>
                <span className="wrk-sect-i">{`0${i + 1}`}</span>
                <h3 className="wrk-sect-t">{t}</h3>
                <p className="wrk-sect-d">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="wrk-testi section">
        <div className="inner">
          <div className="head center" data-reveal>
            <span className="eyebrow">In Their Words</span>
            <h2 className="title">The clearest case for our work is theirs.</h2>
          </div>
          <div className="wrk-testi-grid">
            {TESTIMONIALS.map(([q, role, org, ind], i) => (
              <figure className="wrk-tcard" key={role + org} data-reveal={i * 90}>
                <blockquote>&ldquo;{q}&rdquo;</blockquote>
                <figcaption>
                  <span className="wrk-tcard-r">{role}</span>
                  <span className="wrk-tcard-o">{org}</span>
                  <span className="wrk-tcard-i">{ind}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>Become the next introduction someone makes.</h2>
          <p className="cta-sub">
            Start with a <strong>Taste Sprint</strong> — two weeks on your actual
            product. The work earns the relationship, the way it always has.
          </p>
          <div className="cta-btns">
            <Link href="/contact" className="btn btn-gold">
              Start a Taste Sprint <span className="arr">→</span>
            </Link>
            <Link href="/who-we-help" className="btn btn-ghost on-dark">
              See who we help
            </Link>
          </div>
          <p className="cta-note">
            100% word-of-mouth · ISO Certified · contact@corevaluetech.com
          </p>
        </div>
      </section>
    </main>
  );
}
