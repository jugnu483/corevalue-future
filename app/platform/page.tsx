import Link from "next/link";

export const metadata = {
  title: "Meridian — The Governed AI Platform | CoreValue Tech",
  description:
    "Meridian is the orchestration and governance layer that makes AI coding safe for production. The conductor behind every CoreValue engagement — configured for your domain before a line of code is written.",
  alternates: { canonical: "/platform" },
};

const CAPABILITIES: [string, string, string][] = [
  [
    "01",
    "Orchestration Agent (Nexus)",
    "A central meta-agent coordinates every AI workflow, enforces policy, and ensures each output is auditable and deterministic. No chaos. No black boxes.",
  ],
  [
    "02",
    "Governance by Default",
    "Policy enforcement, safety controls, and full audit logging built in from day one. Nothing reaches production without passing senior engineering review.",
  ],
  [
    "03",
    "Executive Observability",
    "Real-time dashboards for engineering managers and executives. Delivery metrics, cost tracking, and full team visibility — without chasing status updates.",
  ],
  [
    "04",
    "Product Intelligence",
    "Product teams input business problems or meeting notes and get working prototypes to iterate with customers — then push to engineering with one click.",
  ],
];

const HOOD: [string, string, string][] = [
  [
    "01",
    "Cognitive Modularity",
    "The hardest insight in building Meridian was separating how an agent thinks from what an agent knows. Skill archetypes define cognitive behaviour — how an Engineer reasons differently from a QA, an SRE, or a Product Owner. Domain context packs define knowledge — your business rules, your industry constraints, your architecture. Combined at runtime, you get an agent that thinks like an expert and knows your world.",
  ],
  [
    "02",
    "Deterministic Orchestration",
    "AI is probabilistic by nature. Production systems are not. Meridian's central orchestrator — Nexus — enforces deterministic workflow execution, policy constraints, and output validation regardless of what the underlying model produces. The chaos is contained.",
  ],
  [
    "03",
    "Context Propagation at Scale",
    "Every external system — Jira, GitHub, CI/CD, Slack, CRM — is exposed through a standardised Model Context Protocol layer. Context-aware, versioned, auditable integration. When a ticket moves, an agent knows. When a PR is reviewed, the context updates. Keeping context coherent across a multi-agent system is a problem most teams never fully solve.",
  ],
  [
    "04",
    "Governance as Architecture",
    "Most platforms treat governance as a feature — bolted on after the core is built. In Meridian, policy enforcement, sandboxing, safety controls, and audit logging are foundational design constraints everything else is built around. You cannot build on Meridian and bypass its governance layer. That's not a limitation — it's the point.",
  ],
  [
    "05",
    "Memory & Institutional Knowledge",
    "Generic AI coding tools have no memory. Every session starts cold. Meridian maintains short-term context across a sprint and long-term institutional knowledge across engagements. Architectural decisions are recorded. Past solutions inform future ones. The platform gets smarter about your codebase over time — not just faster.",
  ],
  [
    "06",
    "The “Iterate Then Split” Discipline",
    "One of the subtlest decisions in agentic design is when to split a coarse-grained agent into finer ones. Split too early and coordination overhead destroys speed. Split too late and agents become monolithic and unpredictable. Meridian measures coupling and complexity first, and splits only when justified. Simple rule. Genuinely hard to execute consistently.",
  ],
];

export default function Page() {
  return (
    <main className="plat">
      {/* ══ HERO — navy editorial, pure typographic ══ */}
      <section className="plat-hero">
        <div className="plat-hero-bg" aria-hidden="true" />
        <div className="inner plat-hero-inner">
          <span className="eyebrow on-dark" data-reveal>
            Powered by Meridian
          </span>
          <h1 className="plat-hero-title" data-reveal="60">
            Our platform.
            <br />
            Your <em>unfair advantage.</em>
          </h1>
          <p className="plat-hero-def" data-reveal="120">
            The orchestration &amp; governance layer that makes AI coding safe
            for production.
          </p>
          <div className="plat-glyph" data-reveal="180" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path
                d="M12 2 21 7v10l-9 5-9-5V7z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
            <span>Meridian</span>
          </div>
        </div>
      </section>

      {/* ══ THE CONDUCTOR — positioning + founder quote ══ */}
      <section className="plat-cond section">
        <div className="inner plat-cond-grid">
          <div data-reveal>
            <span className="eyebrow">The Conductor</span>
            <p className="plat-cond-lead">
              <strong>
                Meridian is the software platform we built to make AI coding
                safe for production.
              </strong>{" "}
              It sits behind every engagement we run — taking your business
              context, domain rules, architecture standards and regulatory
              constraints, and loading them into the AI before a single line of
              code is written.
            </p>
            <p className="plat-cond-body">
              Most companies use AI coding tools as standalone instruments.
              Meridian is the conductor — configured for your domain, your
              architecture, and your standards. Every output is then put through
              governance and senior review before it ships.
            </p>
          </div>
          <blockquote className="plat-quote" data-reveal="120">
            <p>
              “Meridian is not a product we sell. It&rsquo;s the engine behind
              every engagement — and the reason our quality doesn&rsquo;t dilute
              as we scale.”
            </p>
            <cite>CoreValue Tech · Founder</cite>
          </blockquote>
        </div>
      </section>

      {/* ══ CORE CAPABILITIES — 4 elevated cards ══ */}
      <section className="plat-cap section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">Core Capabilities</span>
            <h2 className="title">What Meridian gives every engagement.</h2>
          </div>
          <div className="plat-cap-grid">
            {CAPABILITIES.map(([k, t, b], i) => (
              <div className="plat-cap-card" key={k} data-reveal={i * 80}>
                <span className="plat-cap-k">{k}</span>
                <h3 className="plat-cap-t">{t}</h3>
                <p className="plat-cap-b">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ UNDER THE HOOD — signature editorial deep-dive 01–06 ══ */}
      <section className="plat-hood section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">Under the Hood</span>
            <h2 className="title">
              Building Meridian was a hard engineering problem. Intentionally.
            </h2>
            <p className="lede">
              Most teams who try to build a governed AI coding layer give up — or
              ship something that looks like governance but breaks under real
              production conditions. Here&rsquo;s why Meridian is different,
              without giving away the blueprint.
            </p>
          </div>
          <ol className="plat-hood-list">
            {HOOD.map(([k, t, b], i) => (
              <li className="plat-hood-item" key={k} data-reveal={i * 70}>
                <span className="plat-hood-n">{k}</span>
                <div className="plat-hood-c">
                  <h3 className="plat-hood-t">{t}</h3>
                  <p className="plat-hood-b">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══ CONFIGURED FOR YOU — built internally first ══ */}
      <section className="plat-built section">
        <div className="inner plat-built-grid">
          <div data-reveal>
            <span className="eyebrow on-dark">Built, Not Bought</span>
            <h2 className="plat-built-hl">
              We didn&rsquo;t build Meridian to sell it. We built it because we
              needed it.
            </h2>
          </div>
          <div className="plat-built-c" data-reveal="120">
            <p>
              This is <strong>8–9 months</strong> of engineering decisions made
              correctly — not once, but consistently across every layer of the
              system. We ran it internally, on our own delivery, long before it
              touched a client engagement.
            </p>
            <p>
              The result is a platform that holds up under real production
              conditions, with real clients, in real regulated industries.
              Before delivery, it&rsquo;s configured specifically for you — your
              domain, your architecture, your standards. That distinction
              matters more than any feature list.
            </p>
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>Talk to us about your engineering challenge.</h2>
          <p className="cta-sub">
            The best way to understand Meridian is to see it on your product. A
            Taste Sprint is <strong>two weeks and £4,000–£7,000</strong> — a
            real, production-quality deliverable, run through our governance
            process end to end.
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
