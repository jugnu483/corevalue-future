import Link from "next/link";

export const metadata = {
  title: "Careers — Engineers Who Care How It's Built | CoreValue Tech",
  description:
    "We hire senior engineers who take ownership end to end and care about software that lasts. Noida and London. AI-native, governed, transparent by design.",
  alternates: { canonical: "/careers" },
};

const VALUES: [string, string][] = [
  [
    "Senior by default",
    "We don't staff benches with juniors and bill them as experts. If your name is on the work, you own the decision behind it.",
  ],
  [
    "AI-native, not AI-replaced",
    "You'll work with Meridian as a force multiplier — orchestrating AI, reviewing every output, and staying accountable for what ships.",
  ],
  [
    "Transparent with each other",
    "The transparency clients see is the culture inside. No hidden margins, no theatre, no politics dressed up as process.",
  ],
  [
    "Quality is non-negotiable",
    "Zero compromises on quality. Ever. It's the reason we've grown for 13 years on word of mouth alone.",
  ],
];

const PROFILE: string[] = [
  "You've shipped real production systems and felt the weight of the ones that broke.",
  "You can reason about architecture, not just write code that passes a demo.",
  "You treat AI as a tool to wield deliberately — not a shortcut to skip understanding.",
  "You'd rather explain a hard trade-off honestly than hide it behind a green dashboard.",
];

export default function Page() {
  return (
    <main className="car">
      {/* ══ HERO ══ */}
      <section className="car-hero">
        <div className="inner car-hero-inner">
          <span className="eyebrow on-dark" data-reveal>
            Careers
          </span>
          <h1 className="car-hero-title" data-reveal="60">
            Engineers who care <em>how</em> it&rsquo;s built.
          </h1>
          <p className="car-hero-sub" data-reveal="120">
            We&rsquo;re a senior engineering team across Noida and London, building
            governed AI-native software for clients who can&rsquo;t afford to get
            it wrong. If that sounds like your kind of bar, talk to us.
          </p>
          <div className="car-hero-meta" data-reveal="180">
            <span>Noida, IN</span>
            <span>London, UK</span>
            <span>EST. 2013</span>
            <span>ISO Certified</span>
          </div>
        </div>
      </section>

      {/* ══ VALUES ══ */}
      <section className="car-val section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">How We Work</span>
            <h2 className="title">The culture clients feel starts inside.</h2>
          </div>
          <div className="car-val-grid">
            {VALUES.map(([t, d], i) => (
              <div className="car-val-card" key={t} data-reveal={i * 80}>
                <span className="car-val-i">{`0${i + 1}`}</span>
                <h3 className="car-val-t">{t}</h3>
                <p className="car-val-d">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHO WE HIRE ══ */}
      <section className="car-who section">
        <div className="inner car-who-grid">
          <div data-reveal>
            <span className="eyebrow">Who We Hire</span>
            <h2 className="car-who-hl">
              We don&rsquo;t hire for headcount. We hire for the next hard
              problem.
            </h2>
            <p className="car-who-sub">
              We grow deliberately, and only when the work demands it. That means
              every hire matters — and every hire is expected to raise the bar,
              not fill a seat.
            </p>
          </div>
          <ul className="car-profile" data-reveal="120">
            {PROFILE.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>No open req that fits? Introduce yourself anyway.</h2>
          <p className="cta-sub">
            We keep talking to strong engineers even when we&rsquo;re not actively
            hiring. Tell us what you&rsquo;ve built and what you want to build
            next.
          </p>
          <div className="cta-btns">
            <a
              href="mailto:contact@corevaluetech.com?subject=Careers%20—%20Introduction"
              className="btn btn-gold"
            >
              Send an introduction <span className="arr">→</span>
            </a>
            <Link href="/our-story" className="btn btn-ghost on-dark">
              Read our story
            </Link>
          </div>
          <p className="cta-note">
            Noida &amp; London · contact@corevaluetech.com
          </p>
        </div>
      </section>
    </main>
  );
}
