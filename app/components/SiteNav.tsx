"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/who-we-help", label: "Who We Help" },
  { href: "/our-story", label: "Our Story" },
  { href: "/insights", label: "Insights" },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav-solid" : "nav-top"}`}>
      <div className="nav-pill">
        <Link href="/" className="nav-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="logo-light"
            src="https://corevaluetech.com/assets/logos/CVTwhiteLogo.png"
            alt="CoreValue Technologies"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="logo-dark"
            src="https://corevaluetech.com/assets/logos/companyLogo.png"
            alt="CoreValue Technologies"
          />
        </Link>
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="nav-cta">
          Start Here <span className="arr">→</span>
        </Link>
      </div>
    </nav>
  );
}
