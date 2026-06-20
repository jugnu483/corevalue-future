export const metadata = {
  title: "Contact — Start a Taste Sprint | CoreValue Tech",
  description:
    "Tell us what you're building. Start a Taste Sprint, book a 30-minute conversation, or reach us directly. Offices in Noida and London.",
  alternates: { canonical: "/contact" },
};

const CHANNELS: { k: string; t: string; d: string; href: string; cta: string }[] =
  [
    {
      k: "Best first step",
      t: "Start a Taste Sprint",
      d: "Two weeks, £4,000–£7,000, on your actual product. The fastest way to see how we work before you commit to anything.",
      href: "mailto:contact@corevaluetech.com?subject=Taste%20Sprint%20enquiry",
      cta: "Email to start",
    },
    {
      k: "Just exploring",
      t: "Book a 30-minute conversation",
      d: "No pitch deck, no proposal theatre. A direct conversation about where you are and whether we're the right fit.",
      href: "mailto:contact@corevaluetech.com?subject=30-minute%20conversation",
      cta: "Request a call",
    },
  ];

export default function Page() {
  return (
    <main className="ct">
      {/* ══ HERO + split ══ */}
      <section className="ct-hero">
        <div className="inner ct-grid">
          {/* LEFT — intro + channels + details */}
          <div className="ct-left">
            <span className="eyebrow" data-reveal>
              Start Here
            </span>
            <h1 className="ct-title" data-reveal="60">
              Tell us what you&rsquo;re building.
            </h1>
            <p className="ct-sub" data-reveal="120">
              Whether it&rsquo;s a product to build or a codebase to rescue, the
              first conversation is the same: honest, technical, and useful
              whether or not we end up working together.
            </p>

            <div className="ct-channels" data-reveal="160">
              {CHANNELS.map((c) => (
                <a className="ct-channel" href={c.href} key={c.t}>
                  <span className="ct-channel-k">{c.k}</span>
                  <span className="ct-channel-t">{c.t}</span>
                  <span className="ct-channel-d">{c.d}</span>
                  <span className="ct-channel-cta">
                    {c.cta} <span className="arr">→</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="ct-details" data-reveal="200">
              <div className="ct-detail">
                <span className="ct-detail-k">Email</span>
                <a href="mailto:contact@corevaluetech.com">
                  contact@corevaluetech.com
                </a>
              </div>
              <div className="ct-detail">
                <span className="ct-detail-k">Phone</span>
                <a href="tel:+911204157977">+91-120-4157977</a>
              </div>
              <div className="ct-detail">
                <span className="ct-detail-k">Noida</span>
                <span>Sector 62, Noida, UP — India</span>
              </div>
              <div className="ct-detail">
                <span className="ct-detail-k">London</span>
                <span>United Kingdom</span>
              </div>
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="ct-formwrap" data-reveal="120">
            <form
              className="ct-form"
              action="mailto:contact@corevaluetech.com"
              method="post"
              encType="text/plain"
            >
              <h2 className="ct-form-h">Send us a note</h2>
              <div className="ct-field">
                <label htmlFor="name">Name</label>
                <input id="name" name="Name" type="text" required placeholder="Jane Doe" />
              </div>
              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="email">Work email</label>
                  <input id="email" name="Email" type="email" required placeholder="jane@company.com" />
                </div>
                <div className="ct-field">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="Company" type="text" placeholder="Company Ltd." />
                </div>
              </div>
              <div className="ct-field">
                <label htmlFor="stage">Where are you?</label>
                <select id="stage" name="Stage" defaultValue="">
                  <option value="" disabled>
                    Select one…
                  </option>
                  <option>Building a new product (startup / scaleup)</option>
                  <option>Fixing / modernising a legacy codebase</option>
                  <option>Exploring a Taste Sprint</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="ct-field">
                <label htmlFor="message">What are you building?</label>
                <textarea
                  id="message"
                  name="Message"
                  rows={4}
                  placeholder="A few lines on your product, your team, and where you're stuck."
                />
              </div>
              <button type="submit" className="btn btn-primary ct-submit">
                Send <span className="arr">→</span>
              </button>
              <p className="ct-form-note">
                Prefer email? Write to us at{" "}
                <a href="mailto:contact@corevaluetech.com">
                  contact@corevaluetech.com
                </a>
                . We reply to every genuine enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ══ reassurance band ══ */}
      <section className="ct-band">
        <div className="inner ct-band-inner" data-reveal>
          {[
            ["No lock-in", "Start small. No obligation beyond the sprint."],
            ["No proposal theatre", "A real deliverable, not a slide deck."],
            ["Word of mouth", "100% of our clients arrive through referral."],
          ].map(([k, v]) => (
            <div className="ct-bnd" key={k}>
              <span className="ct-bnd-k">{k}</span>
              <span className="ct-bnd-v">{v}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
