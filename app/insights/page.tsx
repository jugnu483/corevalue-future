import Link from "next/link";

export const metadata = {
  title: "Insights — Thinking on AI-Native Engineering | CoreValue Tech",
  description:
    "We write about what we see in production, not what we're selling. Perspectives for CTOs, VPs Engineering, and technical founders navigating the AI coding shift.",
  alternates: { canonical: "/insights" },
};

const TOPICS: [string, string, string][] = [
  [
    "Governance",
    "Why governance has to be architecture, not a feature",
    "The teams that bolt governance on after the core is built are the ones writing incident reports. Where the line actually sits.",
  ],
  [
    "Production Risk",
    "Comprehension debt: the bill nobody is reading",
    "When fewer humans understand the system, every future change gets riskier. How AI-assisted codebases quietly accumulate it.",
  ],
  [
    "Engineering",
    "Iterate, then split: a discipline for agentic systems",
    "Split agents too early and coordination overhead destroys speed. Too late and they turn monolithic. The rule we apply.",
  ],
];

export default function Page() {
  return (
    <main className="ins">
      {/* ══ HERO ══ */}
      <section className="ins-hero">
        <div className="inner ins-hero-inner">
          <span className="eyebrow" data-reveal>
            From the Field
          </span>
          <h1 className="ins-hero-title" data-reveal="60">
            We write about what we see. <em>Not what we&rsquo;re selling.</em>
          </h1>
          <p className="ins-hero-sub" data-reveal="120">
            Perspectives for CTOs, VPs Engineering, and technical founders
            navigating the AI coding shift — grounded in what actually happens in
            production.
          </p>
        </div>
      </section>

      {/* ══ FEATURED + side ══ */}
      <section className="ins-feat section">
        <div className="inner ins-feat-grid">
          <article className="ins-feature" data-reveal>
            <div className="ins-feature-bg" aria-hidden="true" />
            <div className="ins-feature-inner">
              <span className="ins-chip">Featured — Latest Thinking</span>
              <h2 className="ins-feature-title">
                Anyone Can Build Software Now. Developers Are Dead.
              </h2>
              <p className="ins-feature-ex">
                AI has compressed timelines and democratised access. But somewhere
                along the way we made a dangerous leap — from &ldquo;AI helps
                build faster&rdquo; to &ldquo;AI replaces the people who build
                software.&rdquo; That leap is where the narrative breaks. And the
                price is already being paid in production.
              </p>
              <a href="mailto:contact@corevaluetech.com?subject=Insights%20—%20Developers%20Are%20Dead" className="lnk on-dark">
                Read the full article <span className="arr">→</span>
              </a>
            </div>
          </article>

          <aside className="ins-side">
            <div className="ins-cta" data-reveal>
              <p>
                Want our thinking on AI-native development delivered directly? We
                write for the people accountable for what ships.
              </p>
              <Link href="/contact" className="btn btn-primary">
                Get in touch <span className="arr">→</span>
              </Link>
            </div>
            <div className="ins-stat" data-reveal="120">
              <span className="ins-stat-n">75%</span>
              <span className="ins-stat-l">
                of tech leaders expect moderate-to-severe technical debt from
                AI-driven code velocity.
              </span>
              <span className="ins-stat-s">— Forrester, 2026</span>
            </div>
          </aside>
        </div>
      </section>

      {/* ══ MORE TOPICS ══ */}
      <section className="ins-more section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">On Our Desk</span>
            <h2 className="title">What we&rsquo;re writing about next.</h2>
          </div>
          <div className="ins-grid">
            {TOPICS.map(([cat, t, ex], i) => (
              <article className="ins-card" key={t} data-reveal={i * 80}>
                <span className="ins-card-cat">{cat}</span>
                <h3 className="ins-card-t">{t}</h3>
                <p className="ins-card-ex">{ex}</p>
                <span className="ins-card-soon">Coming soon</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>The best way to understand our thinking is to put it to work.</h2>
          <p className="cta-sub">
            A Taste Sprint is <strong>two weeks and £4,000–£7,000</strong> on your
            actual product. No pitch deck. No proposal theatre. Just great
            engineering.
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
