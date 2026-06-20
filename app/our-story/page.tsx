import Link from "next/link";

export const metadata = {
  title: "Our Story — 13 Years of Engineering Rigour | CoreValue Tech",
  description:
    "CoreValue Tech has delivered complex software since 2013. We didn't just adopt AI — we stress-tested it, then built Meridian. Founded on transparency, every client through word of mouth.",
  alternates: { canonical: "/our-story" },
};

const STATS: [string, string][] = [
  ["13", "Years of engineering rigour before we ever touched AI"],
  ["100%", "Of clients sourced through word of mouth. Zero paid marketing."],
  ["8–9mo", "Building and stress-testing Meridian before a single client"],
  ["0", "Compromises on quality. Ever. This will never change."],
];

export default function Page() {
  return (
    <main className="story">
      {/* ══ HERO ══ */}
      <section className="story-hero">
        <div className="inner story-hero-inner">
          <span className="eyebrow" data-reveal>
            Our Story
          </span>
          <h1 className="story-hero-title" data-reveal="60">
            We didn&rsquo;t just adopt AI. We <em>stress-tested</em> it.
          </h1>
          <p className="story-hero-sub" data-reveal="120">
            Thirteen years of engineering rigour, plus everything we discovered
            about AI in production — that&rsquo;s what sits behind every
            engagement we run.
          </p>
        </div>
      </section>

      {/* ══ NARRATIVE ══ */}
      <section className="story-body section">
        <div className="inner story-narr">
          <p data-reveal>
            CoreValue Tech has been delivering complex software since{" "}
            <strong>2013</strong>, founded on the belief that engineering
            partnerships should be transparent, accountable, and genuinely
            invested in outcomes. For over a decade, that approach earned us every
            client through word of mouth alone.
          </p>

          <blockquote className="story-pq" data-reveal>
            When AI coding tools arrived, we didn&rsquo;t celebrate or panic. We
            ran them on real production systems.
          </blockquote>

          <p data-reveal>
            We pushed them to their limits. We found where AI genuinely
            compresses timelines, reduces cost, and accelerates delivery. And we
            found where it silently accumulates risk: unstable codebases,
            comprehension debt, governance gaps that don&rsquo;t show up until
            something breaks in production.
          </p>
          <p data-reveal>
            Most teams stopped at the first discovery. We kept going. We spent{" "}
            <strong>8–9 months building Meridian</strong> — the orchestration and
            governance layer that lets you capture everything AI offers without
            the chaos it creates. We built it for ourselves first. We used it on
            our own engagements. We refined it until we were confident it held up
            under real production conditions.
          </p>

          <blockquote className="story-pq" data-reveal>
            Then we offered it to clients. Not as a product — as the engine behind
            how we deliver.
          </blockquote>

          <div className="story-founder" data-reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://corevaluetech.com/assets/logos/companyLogo.png"
              alt="CoreValue Tech"
              className="story-founder-logo"
            />
            <div>
              <p className="story-founder-q">
                &ldquo;We learned the hard way so you don&rsquo;t have to.
                Thirteen years of engineering rigour, plus everything we
                discovered about AI in production — that&rsquo;s what sits behind
                every engagement we run.&rdquo;
              </p>
              <span className="story-founder-n">Founder, CoreValue Tech</span>
              <span className="story-founder-m">Est. 2013 · Noida &amp; London · ISO Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STATS band (navy) ══ */}
      <section className="story-stats">
        <div className="inner story-stats-grid">
          {STATS.map(([n, l]) => (
            <div className="story-stat" key={l} data-reveal>
              <span className="story-stat-n">{n}</span>
              <span className="story-stat-l">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>Work with a team that learned AI the hard way.</h2>
          <p className="cta-sub">
            A Taste Sprint is <strong>two weeks and £4,000–£7,000</strong> on your
            actual product — our governance process, our quality bar, our way of
            working, firsthand.
          </p>
          <div className="cta-btns">
            <Link href="/contact" className="btn btn-gold">
              Start a Taste Sprint <span className="arr">→</span>
            </Link>
            <Link href="/platform" className="btn btn-ghost on-dark">
              Explore Meridian
            </Link>
          </div>
          <p className="cta-note">
            EST. 2013 · ISO Certified · contact@corevaluetech.com
          </p>
        </div>
      </section>
    </main>
  );
}
