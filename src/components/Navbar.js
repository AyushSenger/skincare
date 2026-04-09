"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const fn = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      // Hide navbar when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  const links = [
    { href: "/", label: "House" },
    { href: "/about", label: "Heritage" },
    { href: "/products", label: "Collection" },
    { href: "/solutions", label: "Science" },
    { href: "/ingredients", label: "Ingredients" },
    { href: "/journal", label: "Journal" },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}${hidden ? " hidden" : ""}`}>
        <div className="navbar-inner">
          <Link href="/" className="nav-logo">
            Rosabae<span>Mol. Phytology</span>
          </Link>

          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={pathname === l.href ? "active" : ""}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="nav-cta">
                Private Consult
              </Link>
            </li>
          </ul>

          <button
            className="hamburger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span style={{ width: 16 }} />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-nav${mobileOpen ? " open glass" : ""}`}>
        <button
          className="mobile-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
        <p className="label-gold" style={{ marginBottom: 16 }}>
          Rosabae Beauté
        </p>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hover-underline">
            {l.label}
          </Link>
        ))}
        <Link href="/contact" className="btn btn-gold" style={{ marginTop: 24, fontSize: "0.85rem" }}>
          Private Consult
        </Link>
      </div>
    </>
  );
}
