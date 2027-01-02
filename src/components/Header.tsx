"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SERVICES } from "@/lib/services";
import { SOFTWARE, softwareHref } from "@/lib/software";

const SOFTWARE_LINKS = SOFTWARE.map(({ slug, label, icon }) => ({
  href: softwareHref(slug),
  label,
  icon,
}));

const LINKS = [
  { href: "/catalog", label: "Catalog" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact Us" },
];

function Chevron({ open }: { open?: boolean }) {
  return (
    <svg
      className="chevron"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      style={open ? { transform: "rotate(180deg)" } : undefined}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [softwareOpen, setSoftwareOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (active: boolean) => (active ? "nav-link active" : "nav-link");

  return (
    <>
      <nav className={scrolled ? "site-nav scrolled" : "site-nav"} aria-label="Main">
        <Link href="/" className="nav-brand">
          <img src="/img/logo.png" alt="Promopact Marketing logo" title="Promopact Marketing" />
          <span className="nav-brand-name">
            Promopact <small>Marketing</small>
          </span>
        </Link>

        <div className="nav-actions">
          <div className="desktop-nav">
            <Link href="/" className={linkClass(pathname === "/")}>
              Home
            </Link>
            <div className="dropdown">
              <Link
                href="/services"
                className={linkClass(
                  isActive("/services") || SERVICES.some((service) => isActive(service.href)),
                )}
              >
                Services
                <Chevron />
              </Link>
              <div className="dropdown-content">
                {SERVICES.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className={isActive(service.href) ? "active" : undefined}
                  >
                    <i className={service.icon} aria-hidden="true"></i>
                    {service.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="dropdown">
              <Link href="/software" className={linkClass(isActive("/software"))}>
                Software
                <Chevron />
              </Link>
              <div className="dropdown-content">
                {SOFTWARE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={isActive(link.href) ? "active" : undefined}
                  >
                    <i className={link.icon} aria-hidden="true"></i>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(isActive(link.href))}>
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href="https://razorpay.me/@promopactmarketing"
            target="_blank"
            rel="noopener"
            className="nav-pay"
            aria-label="Make Payment"
          >
            <i className="fa-solid fa-wallet" aria-hidden="true"></i>
            <span>
              <span className="nav-pay-extra">Make </span>Payment
            </span>
          </a>
        </div>

        <button
          id="mobile-menu-btn"
          className={menuOpen ? "btn-active" : undefined}
          aria-label="Toggle Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </button>
      </nav>

      <div className={menuOpen ? "mobile-menu active" : "mobile-menu"} id="mobile-overlay">
        <div className="mobile-menu-section-label">Navigation</div>
        <Link href="/" className="mobile-nav-link" onClick={closeMenu}>
          Home
        </Link>

        <div className="mobile-dropdown-container">
          <div className="mobile-dropdown-trigger" onClick={() => setServicesOpen(!servicesOpen)}>
            Services
            <Chevron open={servicesOpen} />
          </div>
          <div
            className={servicesOpen ? "mobile-dropdown-content open" : "mobile-dropdown-content"}
          >
            <Link href="/services" className="sub-link" onClick={closeMenu}>
              All Services
            </Link>
            {SERVICES.map((service) => (
              <Link key={service.href} href={service.href} className="sub-link" onClick={closeMenu}>
                {service.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mobile-dropdown-container">
          <div className="mobile-dropdown-trigger" onClick={() => setSoftwareOpen(!softwareOpen)}>
            Software
            <Chevron open={softwareOpen} />
          </div>
          <div
            className={softwareOpen ? "mobile-dropdown-content open" : "mobile-dropdown-content"}
          >
            {SOFTWARE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="sub-link" onClick={closeMenu}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <Link href="/catalog" className="mobile-nav-link" onClick={closeMenu}>
          Catalog
        </Link>
        <Link href="/about-us" className="mobile-nav-link" onClick={closeMenu}>
          About Us
        </Link>
        <Link href="/contact-us" className="mobile-nav-link" onClick={closeMenu}>
          Contact Us
        </Link>

        <div className="mobile-footer-links">
          <Link href="/privacy-policy" className="small-link" onClick={closeMenu}>
            Privacy Policy
          </Link>
          <Link href="/terms-and-condition" className="small-link" onClick={closeMenu}>
            Terms of Service
          </Link>
          <Link href="/refund-policy" className="small-link" onClick={closeMenu}>
            Refund Policy
          </Link>
        </div>
      </div>
    </>
  );
}
