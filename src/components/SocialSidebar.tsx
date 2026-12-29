"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { name: "WhatsApp", className: "whatsapp", icon: "fa-whatsapp", href: "https://wa.me/919211990110" },
  {
    name: "Instagram",
    className: "instagram",
    icon: "fa-instagram",
    href: "https://www.instagram.com/promopactmarketingindia/",
  },
  {
    name: "LinkedIn",
    className: "linkedin",
    icon: "fa-linkedin-in",
    href: "https://www.linkedin.com/company/promopact-marketing-india-pvt-ltd/",
  },
  { name: "YouTube", className: "youtube", icon: "fa-youtube", href: "https://www.youtube.com/@promopact" },
];

/** Floating social icons on every site page, shown once the visitor scrolls past the hero. */
export function SocialSidebar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  // The layout outlives navigation, so the hero is looked up again on each page.
  useEffect(() => {
    const hero = document.querySelector(".hx");
    // The icons sit mid-screen, so they wait until the hero's services have moved above them.
    const onScroll = () =>
      setVisible(
        hero
          ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.33
          : window.scrollY > 300,
      );
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <div
      className={visible ? "social-sidebar-container visible" : "social-sidebar-container"}
      id="socialSidebar"
    >
      <div className="social-sidebar">
        {LINKS.map(({ name, className, icon, href }) => (
          <a
            key={name}
            href={href}
            className={`social-icon ${className}`}
            title={name}
            target="_blank"
            rel="noopener"
          >
            <i className={`fab ${icon}`}></i>
          </a>
        ))}
      </div>
    </div>
  );
}
