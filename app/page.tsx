import Link from "next/link";
import Counter from "./components/Counter";
/* eslint-disable @next/next/no-img-element */

const CLIENTS = [
  ["BirdsEyeView", "birdEyes.svg"],
  ["Concirrus", "concirruslogo.svg"],
  ["Shepherd", "sheperd.svg"],
  ["Deviance", "deviance.svg"],
  ["DataShaka", "dataShaka.svg"],
  ["FetchPay", "fetchPay.svg"],
  ["Xift", "xift.svg"],
];



export default function Home() {
  return (
    <main>
      {/* ══ HERO — cinematic navy, editorial left-aligned, full-canvas ══ */}
      <section className="hero-cine">
        <div className="cine-bg" aria-hidden="true" />
        <div className="cine-inner">
          <div className="cine-top">
            <span className="hero-badge">
              <b>AI-NATIVE</b> Engineering · Governed by Meridian
            </span>
          </div>

          <div className="cine-lead">
            <h1>Your <em>AI-native</em><br />engineering team.</h1>
            <div className="cine-lead-r">
              <p className="cine-sub">
                We build production-grade software at AI speed — governed,
                secure, and owned end to end. Become your engineering org,
                or fix the one that&rsquo;s holding you back.
              </p>
              <div className="cine-ctas">
                <Link href="/contact" className="btn btn-primary">
                  Start a Taste Sprint
                  <span className="arr">→</span>
                </Link>
                <Link href="/clients" className="btn btn-ghost">
                  See Our Work
                  <span className="arr">→</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        <div className="cine-stats">
          {[
            ["13", "Years delivering"],
            ["2", "Hubs · Noida + London"],
            ["ISO", "Certified"],
            ["100%", "Word-of-mouth"],
          ].map(([k, l]) => (
            <div className="cstat" key={l}>
              <span className="cstat-n">{k}</span>
              <span className="cstat-l">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══ LOGOS — seamless monochrome marquee ══ */}
      <div className="logos">
        <p className="logos-label">Trusted across insurtech, fintech &amp; beyond</p>
        <div className="marquee">
          <div className="marquee-track">
            {[...CLIENTS, ...CLIENTS].map(([name, file], i) => (
              <img
                key={`${name}-${i}`}
                src={`https://corevaluetech.com/assets/logos/${file}`}
                alt={i < CLIENTS.length ? name : ""}
                aria-hidden={i >= CLIENTS.length}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ══ MARKET — broadsheet "report" ══ */}
      <section className="market section">
        <div className="inner">
          <div className="mkt-paper" data-reveal>
            <div className="mkt-mast">
              <span className="mkt-mast-l"><i className="mkt-sq" />The State of Software</span>
              <span className="mkt-mast-r">2025 Edition</span>
            </div>
            <div className="mkt-rule" />
            <div className="mkt-hero">
              <div>
                <span className="mkt-kicker">The Market Moment</span>
                <h2 className="mkt-hl">AI coding is not a trend. It already happened.</h2>
              </div>
              <p className="mkt-stand">
                By the end of 2025 the shift was complete. The question is no
                longer whether your competitors build with AI — it&rsquo;s whether
                they&rsquo;re doing it safely.
              </p>
            </div>
            <div className="mkt-strip">
              {[
                ["41%", "of all code written globally was AI-generated", "GitHub · 2025"],
                ["92%", "of US developers used AI coding tools daily", "Stack Overflow · 2025"],
                ["25%", "of YC's W2025 cohort were ~95% AI-built", "Y Combinator · W2025"],
                ["75%", "of tech leaders expect serious AI tech-debt", "Forrester · 2026"],
              ].map(([n, l, s], i) => (
                <div className="mkt-s" key={s} data-reveal={i * 80}>
                  <b>{n}</b>
                  <p>{l}</p>
                  <i>{s}</i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROBLEM — pinned thesis / editorial scrollytelling ══ */}
      <section className="problem section">
        <div className="inner">
          <div className="prob-grid">
            <div className="prob-left">
              <span className="eyebrow" data-reveal>The Problem</span>
              <h2 className="prob-hl" data-reveal="60">
                Anyone can build software now. Not anyone can build software that{" "}
                <em>lasts.</em>
              </h2>
              <p className="prob-pq" data-reveal="120">
                When fewer humans understand the system, every future change becomes
                riskier — we&rsquo;re accumulating <b>comprehension debt.</b>
              </p>
            </div>

            <div className="prob-right">
              <p className="prob-intro" data-reveal>
                AI has fundamentally changed how software gets built. Timelines have
                compressed. Costs have dropped. For prototyping and validation, it&rsquo;s
                genuinely remarkable.
              </p>
              <p className="prob-intro" data-reveal="60">
                But somewhere along the way, a dangerous leap was made — from{" "}
                <strong>&ldquo;AI helps build faster&rdquo;</strong> to{" "}
                <strong>&ldquo;AI can replace the people who build software.&rdquo;</strong>{" "}
                That&rsquo;s where things go wrong.
              </p>

              {[
                ["01", "Instability, compounding", "AI-assisted codebases accumulating instability faster than teams can manage."],
                ["02", "Risk, undetected", "Security and architectural risks going undetected until it’s too late."],
                ["03", "Comprehension debt", "Teams losing understanding of their own systems."],
              ].map(([k, h, t], i) => (
                <div className="prob-sig" data-reveal={`${i * 80}`} key={k}>
                  <span className="prob-sig-k">{k}</span>
                  <div>
                    <h4>{h}</h4>
                    <p>{t}</p>
                  </div>
                </div>
              ))}

              <div className="prob-stats" data-reveal>
                {[
                  [1.7, 1, "×", "more major issues in AI co-authored code vs human-written.", "CodeRabbit · 2025"],
                  [2.74, 2, "×", "higher security-vulnerability rate in AI-generated code.", "Same study"],
                  [45, 0, "%", "of AI-generated code introduces an OWASP Top 10 vulnerability.", "Veracode"],
                ].map(([n, d, suf, l, s]) => (
                  <div key={s as string}>
                    <span className="prob-stat-n"><Counter to={n as number} decimals={d as number} suffix={suf as string} /></span>
                    <span className="prob-stat-l">{l}</span>
                    <span className="prob-stat-s">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ MERIDIAN — text + glass cards that scatter on scroll ══ */}
      <section className="mer section">
        <div className="inner">
          <div className="mer-head">
            <div className="mer-mark" aria-hidden="true">
              <svg viewBox="0 0 80 80" fill="none">
                <rect x="4" y="4" width="72" height="72" rx="18" stroke="rgba(92,176,239,.35)" strokeWidth="1.5" />
                <rect x="14" y="14" width="52" height="52" rx="12" stroke="rgba(92,176,239,.5)" strokeWidth="1" />
                <path d="M28 50V30l12 14 12-14v20" stroke="#4a9fd4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="eyebrow on-dark">Powered by Meridian</span>
            <h2 className="title">Our platform. Your unfair advantage.</h2>
            <p className="mer-sub">
              Meridian loads your domain, architecture and compliance rules into AI
              before a line is written — then governs every output before it ships.
            </p>
          </div>

          <div className="mer-grid">
            {[
              { k: "01", t: "Orchestration", b: "A central agent — Nexus — coordinates every AI workflow, enforces policy, and keeps outputs auditable.", ico: <svg key="i1" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><circle cx="12" cy="3.5" r="1.6" /><circle cx="20.5" cy="17" r="1.6" /><circle cx="3.5" cy="17" r="1.6" /><path d="M12 9V5M14.2 13.5l4.6 2.4M9.8 13.5l-4.6 2.4" /></svg> },
              { k: "02", t: "Governance", b: "Policy, safety controls and full audit logging from day one. Nothing ships without senior review.", ico: <svg key="i2" viewBox="0 0 24 24"><path d="M12 2.5l7.5 3v6c0 4.6-3.2 7.8-7.5 9.5C7.7 19.3 4.5 16.1 4.5 11.5v-6z" /><path d="M9 12l2 2 4-4.5" /></svg> },
              { k: "03", t: "Observability", b: "Real-time delivery, cost and team visibility for managers and the board — no status chasing.", ico: <svg key="i3" viewBox="0 0 24 24"><path d="M4 19V5M4 19h16" /><path d="M8 15l3.5-4 3 2.5L20 7" /></svg> },
              { k: "04", t: "Intelligence", b: "Turn business problems into working prototypes, then push to production with one click.", ico: <svg key="i4" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M18.5 16.5l.7 2 .8-2 .8-.7-.8-.7-.7-2-.8 2-.8.7z" /></svg> },
            ].map((c) => (
              <article className="mer-card" key={c.k}>
                <div className="mer-card-head">
                  <div className="mer-card-ico">{c.ico}</div>
                  <span className="mer-card-k">{c.k}</span>
                </div>
                <h3 className="mer-card-t">{c.t}</h3>
                <p className="mer-card-b">{c.b}</p>
              </article>
            ))}
          </div>

          <div className="mer-cta">
            <Link href="/platform" className="btn btn-primary">
              Explore Meridian <span className="arr">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ WHO WE HELP ══ */}
      <section className="who section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">Who We Work With</span>
            <h2 className="title">
              We show up at the two most critical inflection points in your software journey.
            </h2>
          </div>
          <div className="who-grid">
            {[
              {
                k: "Startups & Scaleups",
                h: "Build it right from the start",
                d: "You have a product to build and a light engineering team. You need to move fast and build right — without hiring and managing a full org. We become that org: AI-native from day one, governed from day one.",
                pts: [
                  "A technical founder who needs a trusted delivery partner",
                  "A startup that just raised and needs to build fast",
                  "A team that tried vibe coding and is now paying for it",
                ],
              },
              {
                k: "VC-Backed Companies",
                h: "Fix it before it kills your growth",
                d: "Your codebase is now your biggest obstacle to growth. A full rewrite with a traditional team means 18–24 months and millions. Your board wants results now. We deliver modern architecture in months, at a fraction of the cost.",
                pts: [
                  "3–8 years old, built fast early, now paying the price",
                  "An engineering team stuck in maintenance, not shipping",
                  "A regulated industry where governance isn't optional",
                ],
              },
            ].map((c) => (
              <div className="card who-card" key={c.k}>
                <span className="who-k">{c.k}</span>
                <h3>{c.h}</h3>
                <p className="who-d">{c.d}</p>
                <div className="who-pts">
                  {c.pts.map((p) => (
                    <div className="who-pt" key={p}>
                      <svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" /></svg>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="testi section">
        <div className="inner">
          <div className="head center" data-reveal>
            <span className="eyebrow">What Clients Say</span>
            <h2 className="title">13 years of reputation. Built one engagement at a time.</h2>
          </div>
          <div className="testi-grid">
            {[
              ["CVT became an extension of our engineering team from day one. They understood our insurance domain deeply — not just the code.", "CT", "CTO", "Digital Insurance Platform · London", "Insurtech"],
              ["What sets CVT apart is genuine business domain knowledge, not just technical execution. They caught things our internal team missed.", "VP", "VP Engineering", "SaaS Property Management · UK", "PropTech"],
              ["They care about outcomes, not just deliverables. Transparent, reliable, and genuinely invested in our product's success.", "CE", "CEO & Co-founder", "AI Analytics Platform", "Data Intelligence"],
            ].map(([q, av, name, role, ind], i) => (
              <div className="card tcard" key={role} data-reveal={i * 90}>
                <p className="tcard-q">{q}</p>
                <div className="tcard-a">
                  <div className="tcard-av">{av}</div>
                  <div>
                    <div className="tcard-n">{name}</div>
                    <div className="tcard-r">{role}</div>
                    <div className="tcard-i">{ind}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>The best way to understand what we do is to experience it.</h2>
          <p className="cta-sub">
            A Taste Sprint is <strong>two weeks and £4,000–£7,000</strong>. You get
            a real, production-quality deliverable on your actual product — our
            governance process, our quality bar, our way of working, firsthand. No
            pitch deck. No proposal theatre. Just great engineering.
          </p>
          <div className="cta-btns">
            <a href="mailto:contact@corevaluetech.com" className="btn btn-gold">
              Start a Taste Sprint <span className="arr">→</span>
            </a>
            <a href="mailto:contact@corevaluetech.com" className="btn btn-ghost on-dark">
              Book a 30-minute conversation
            </a>
          </div>
          <p className="cta-note">No lock-in · No long proposals · contact@corevaluetech.com</p>
        </div>
      </section>
    </main>
  );
}
