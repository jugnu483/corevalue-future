import Link from "next/link";

export const metadata = {
  title: "What We Do — AI-Native Software Delivery | CoreValue Tech",
  description:
    "We design, build, and deliver complex software — AI at full speed, with the governance production systems demand. Our approach, our engagement process, and how we price.",
  alternates: { canonical: "/what-we-do" },
};

const PRINCIPLES: [string, string, string][] = [
  [
    "Human as Orchestrator",
    "AI executes. Humans decide.",
    "Every AI-generated output passes through senior engineering review before it touches production. Accountability never leaves the room.",
  ],
  [
    "Governance by Design",
    "Built in, not bolted on.",
    "Security, auditability, and policy enforcement are part of our platform from day one — not added after something breaks. Your codebase is always understandable, always defensible.",
  ],
  [
    "AI as Force Multiplier",
    "The goal isn't fewer engineers.",
    "It's enabling the right engineers to build better systems, faster. If your base capability is zero, multiplying it with AI still gives you zero. We bring the capability.",
  ],
];

const PROCESS: { n: string; t: string; d: string; items: string[] }[] = [
  {
    n: "01",
    t: "Discovery Conversation",
    d: "We start with a deep-dive to understand your business — not just what you want to build, but how your organisation thinks, the constraints you operate under, and what good looks like for your team.",
    items: [
      "Business goals, domain context, and success criteria",
      "Existing architecture, tech stack, and engineering principles",
      "Regulatory requirements, compliance constraints, security standards",
      "Coding standards, quality benchmarks, and team preferences",
    ],
  },
  {
    n: "02",
    t: "Meridian Configuration",
    d: "Before a single line of production code is written, we configure our platform specifically for you. This is what makes Meridian different from any other AI coding tool — it understands your business, not generic software patterns.",
    items: [
      "Business domain and industry context loaded into the AI knowledge layer",
      "Your architectural principles and coding standards embedded as guardrails",
      "Regulatory rules and compliance constraints enforced at the platform level",
      "Your tools connected — Jira, GitHub, CI/CD, Slack and others via MCP",
      "Policy, safety rules, and governance controls configured and tested",
    ],
  },
  {
    n: "03",
    t: "Delivery Begins",
    d: "With Meridian configured and context fully loaded, delivery starts. AI agents generate code within your guardrails. Senior engineers review every output. Nothing reaches your codebase without passing our governance layer.",
    items: [
      "AI generates code contextualised to your domain and standards",
      "Senior engineers review every output before it reaches production",
      "Continuous feedback loop between AI output, review, and refinement",
      "Regular delivery checkpoints with your team throughout",
    ],
  },
];

const PORTAL: [string, string][] = [
  [
    "For Engineering Managers",
    "Live delivery metrics, sprint progress, code review status, team output. Reduce oversight overhead by up to 80%.",
  ],
  [
    "For Executives & the Board",
    "High-level delivery dashboards, cost tracking, milestone progress, and audit trail. Board-ready reporting built in.",
  ],
  [
    "For Product Teams",
    "Submit requirements as business problems or meeting notes. Get working prototypes. Iterate with customers. Push to engineering with one click.",
  ],
];

const MODELS: {
  variant: string;
  name: string;
  tag: string;
  desc: string;
  how: string[];
  priceLabel: string;
  price: string;
  note: string;
}[] = [
  {
    variant: "plat-emodel-outcome",
    name: "Outcome Engagement",
    tag: "Tell us what you need. We'll tell you what it costs.",
    desc: "You describe the outcome you want to achieve. We assess, scope it, and come back with a cost, a timeline, and milestone-based payment terms. You only pay as we deliver.",
    how: [
      "Tell us what you need to build or fix",
      "We assess scope, complexity, and risk",
      "We propose cost, timeline, and milestones",
      "You pay against delivery milestones, not upfront",
    ],
    priceLabel: "Investment range",
    price: "£2,000 → £millions",
    note: "Depends entirely on what you want to achieve. A focused two-week sprint or a full-scale product build — both scoped and priced the same way: honestly.",
  },
  {
    variant: "plat-emodel-retainer",
    name: "Retainer",
    tag: "Your AI-native team. Running at the speed you choose.",
    desc: "We configure Meridian for your business and stand up your AI-native engineering team. You direct what gets built in an agile way. We run at the speed and scale you need, and you pay a fixed monthly fee.",
    how: [
      "We configure Meridian to your domain and standards",
      "Your AI-native team is stood up and ready",
      "You direct the work in an agile, sprint-based way",
      "Fixed monthly fee, reviewed quarterly as needs evolve",
    ],
    priceLabel: "Monthly investment",
    price: "£5,000 → £100,000/mo",
    note: "Depends on scope and the speed at which you want to operate. A focused workstream alongside your team or a full engineering org — your call.",
  },
];

export default function Page() {
  return (
    <main className="wwd">
      {/* ══ HERO — light editorial ══ */}
      <section className="wwd-hero">
        <div className="inner wwd-hero-inner">
          <span className="eyebrow" data-reveal>
            What We Do
          </span>
          <h1 className="wwd-hero-title" data-reveal="60">
            We design, build, and deliver complex software —{" "}
            <em>end to end.</em>
          </h1>
          <p className="wwd-hero-sub" data-reveal="120">
            AI at full speed, with the governance and quality that production
            systems actually demand. We become your engineering org, or we fix
            the one that&rsquo;s holding you back.
          </p>
          <div className="wwd-hero-meta" data-reveal="180">
            {[
              ["Become your org", "AI-native delivery from day one"],
              ["Fix the legacy", "Modernise without an 18-month rewrite"],
            ].map(([k, v]) => (
              <div className="wwd-hm" key={k}>
                <span className="wwd-hm-k">{k}</span>
                <span className="wwd-hm-v">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ OUR APPROACH — 3 principles ══ */}
      <section className="wwd-appr section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">Our Approach</span>
            <h2 className="title">
              The speed of AI. The quality your production software demands.
            </h2>
            <p className="lede">
              This isn&rsquo;t a rejection of AI — it&rsquo;s a call to use it
              correctly. We built a better way because we lived the problem
              ourselves.
            </p>
          </div>
          <div className="wwd-pr-grid">
            {PRINCIPLES.map(([t, lead, b], i) => (
              <div className="wwd-pr" key={t} data-reveal={i * 90}>
                <span className="wwd-pr-i">{`0${i + 1}`}</span>
                <h3 className="wwd-pr-t">{t}</h3>
                <p className="wwd-pr-lead">{lead}</p>
                <p className="wwd-pr-b">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ HOW WE ENGAGE — signature process timeline ══ */}
      <section className="wwd-proc section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow on-dark">How We Engage</span>
            <h2 className="title">
              From first conversation to live, governed delivery.
            </h2>
            <p className="lede">
              Every engagement follows the same disciplined process. You start
              small, we learn your world, we configure everything to your
              standards, then delivery begins — with full visibility throughout.
            </p>
          </div>

          <div className="wwd-flow">
            {PROCESS.map((s) => (
              <div className="wwd-step" key={s.n} data-reveal>
                <div className="wwd-step-rail">
                  <span className="wwd-step-n">{s.n}</span>
                </div>
                <div className="wwd-step-c">
                  <h3 className="wwd-step-t">{s.t}</h3>
                  <p className="wwd-step-d">{s.d}</p>
                  <ul className="wwd-step-items">
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Step 04 — full visibility / portal */}
            <div className="wwd-step" data-reveal>
              <div className="wwd-step-rail">
                <span className="wwd-step-n">04</span>
              </div>
              <div className="wwd-step-c">
                <h3 className="wwd-step-t">Full Visibility via Your Portal</h3>
                <p className="wwd-step-d">
                  From day one of delivery you get a dedicated client portal. You
                  never chase a status update. You never wonder what&rsquo;s
                  happening or where things stand. Everything is visible, in real
                  time, always.
                </p>
                <div className="wwd-portal">
                  {PORTAL.map(([t, b]) => (
                    <div className="wwd-pf" key={t}>
                      <span className="wwd-pf-t">{t}</span>
                      <p className="wwd-pf-b">{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ HOW WE PRICE — two engagement models ══ */}
      <section className="wwd-price section">
        <div className="inner">
          <div className="head" data-reveal>
            <span className="eyebrow">How We Price</span>
            <h2 className="title">Two ways to engage. No standard pricing.</h2>
            <p className="lede">
              Like our delivery, our pricing is curated to your specific need,
              your budget, and what good looks like for your business. We
              don&rsquo;t do off-the-shelf packages because no two engineering
              challenges are the same.
            </p>
          </div>

          <div className="wwd-models">
            {MODELS.map((m) => (
              <div className={`wwd-emodel ${m.variant}`} key={m.name} data-reveal>
                <div className="wwd-emodel-head">
                  <h3 className="wwd-emodel-name">{m.name}</h3>
                  <p className="wwd-emodel-tag">{m.tag}</p>
                </div>
                <div className="wwd-emodel-body">
                  <p className="wwd-emodel-desc">{m.desc}</p>
                  <span className="wwd-emodel-how-t">How it works</span>
                  <ol className="wwd-emodel-how">
                    {m.how.map((h, i) => (
                      <li key={h}>
                        <span>{i + 1}</span>
                        {h}
                      </li>
                    ))}
                  </ol>
                  <div className="wwd-emodel-price">
                    <span className="wwd-emodel-price-l">{m.priceLabel}</span>
                    <span className="wwd-emodel-price-v">{m.price}</span>
                    <p className="wwd-emodel-price-n">{m.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="wwd-engage-note" data-reveal>
            Not sure which model fits?{" "}
            <Link href="/contact" className="lnk">
              Start with a Taste Sprint at £4,000–£7,000
            </Link>{" "}
            — two weeks of real work on your actual product, no commitment beyond
            that, and a clear recommendation for what comes next.
          </p>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="cta">
        <div className="cta-card" data-reveal>
          <h2>The best way to understand what we do is to experience it.</h2>
          <p className="cta-sub">
            A Taste Sprint is <strong>two weeks and £4,000–£7,000</strong>. You
            get a real, production-quality deliverable on your actual product —
            our governance process, our quality bar, our way of working,
            firsthand. No pitch deck. No proposal theatre.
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
