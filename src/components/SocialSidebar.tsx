"use client";

import { usePathname } from "next/navigation";
import { StartProject } from "./StartProject";

const LEFT_LINKS = [
  {
    name: "Instagram",
    className: "instagram",
    icon: "fa-instagram",
    href: "https://www.instagram.com/promopactmarketing_/",
  },
];

const RIGHT_LINKS = [
  {
    name: "Facebook",
    className: "facebook",
    icon: "fa-facebook-f",
    href: "https://www.facebook.com/profile.php?id=61585630002870",
  },
  {
    name: "LinkedIn",
    className: "linkedin",
    icon: "fa-linkedin-in",
    href: "https://www.linkedin.com/company/promopact-marketing-india-pvt-ltd/",
  },
  { name: "YouTube", className: "youtube", icon: "fa-youtube", href: "https://www.youtube.com/@promopact" },
];

/** Floating social icons always visible on every site page, 3 on left and 3 on right. */
export function SocialSidebar() {
  const pathname = usePathname();

  return (
    <>
      <div className="social-sidebar-container social-sidebar-left visible" id="socialSidebarLeft">
        <div className="social-sidebar" key={`left-${pathname}`}>
          <StartProject className="social-icon whatsapp" label="WhatsApp">
            <i className="fab fa-whatsapp"></i>
          </StartProject>
          <StartProject className="social-icon mail" label="Email">
            <i className="fas fa-envelope"></i>
          </StartProject>
          {LEFT_LINKS.map(({ name, className, icon, href }) => (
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

      <div className="social-sidebar-container social-sidebar-right visible" id="socialSidebar">
        <div className="social-sidebar" key={`right-${pathname}`}>
          {RIGHT_LINKS.map(({ name, className, icon, href }) => (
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
    </>
  );
}
