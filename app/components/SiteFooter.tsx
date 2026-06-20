import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://corevaluetech.com/assets/logos/CVTwhiteLogo.png"
            alt="CoreValue Tech"
          />
          <p>
            Your AI-native engineering team. Thirteen years of engineering
            rigour, with the governance production systems actually demand.
          </p>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/platform">Platform</Link>
          <Link href="/what-we-do">What We Do</Link>
          <Link href="/who-we-help">Who We Help</Link>
          <Link href="/our-story">Our Story</Link>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <Link href="/insights">Insights</Link>
          <Link href="/clients">Our Work</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <h4>Reach us</h4>
          <a href="mailto:contact@corevaluetech.com">contact@corevaluetech.com</a>
          <a href="tel:+911204157977">+91-120-4157977</a>
          <span
            style={{
              display: "block",
              fontSize: 13.5,
              color: "rgba(255,255,255,.58)",
            }}
          >
            Noida, IN · London, UK
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">
          © 2026 Core Value Technologies Pvt. Ltd.
        </span>
        <div className="footer-meta">
          <span>EST. 2013</span>
          <span>ISO CERTIFIED</span>
          <span>NOIDA &amp; LONDON</span>
        </div>
      </div>
    </footer>
  );
}
