import Link from "next/link";

export function Footer() {
  return (
    <>
      {/* UPDATED FOOTER SECTION */}
      <footer className="arch-footer">
        <div className="arch-footer-grid">
          {/* Branding & Socials */}
          <div>
            <div className="arch-footer-logo">
              <img src="/img/logo.png" alt="Promopact Marketing logo" title="Promopact Marketing" style={{ width: "60px" }} />
            </div>
            <p className="arch-footer-desc">
              At Promopact Marketing, client success is our top priority. We stay ahead of digital
              trends, adapt to changing market dynamics, and continuously refine our strategies to
              keep your brand competitive in an ever-evolving digital landscape.
            </p>
            <div className="arch-social-links">
              <a
                href="https://www.instagram.com/promopactmarketing_/"
                target="_blank"
                className="arch-social-icon"
                title="Instagram"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>{" "}
              <a
                href="https://www.facebook.com/profile.php?id=61585630002870"
                target="_blank"
                rel="noopener"
                className="arch-social-icon"
                title="Facebook"
              >
                <i className="fa-brands fa-facebook-f" aria-hidden="true"></i>
              </a>{" "}
              <a
                href="https://www.linkedin.com/company/promopact-marketing-india-pvt-ltd/"
                target="_blank"
                className="arch-social-icon"
                title="LinkedIn"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>{" "}
              <a
                href="https://www.youtube.com/@promopact"
                target="_blank"
                rel="noopener"
                className="arch-social-icon"
                title="YouTube"
              >
                <i className="fa-brands fa-youtube" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="arch-footer-h4">Quick Links</h4>
            <ul className="arch-footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/catalog">Catalog</Link>
              </li>
              <li>
                <Link href="/market-area">AI Modeling</Link>
              </li>
              <li>
                <Link href="/contact-us">Contact Us</Link>
              </li>
            </ul>
          </div>
          {/* Useful Links */}
          <div>
            <h4 className="arch-footer-h4">Useful Links</h4>
            <ul className="arch-footer-links">
              <li>
                <Link href="/terms-and-condition">Terms and Condition</Link>
              </li>
              <li>
                <Link href="/refund-policy">Refund Policy</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
            </ul>
          </div>
          {/* Contact Us */}
          <div>
            <h4 className="arch-footer-h4">Contact Us</h4>
            <div className="arch-contact-info">
              <div className="arch-contact-item">
                <div className="arch-contact-icon">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="arch-contact-text">
                  <span className="arch-contact-label">Office Address</span>{" "}
                  <span className="arch-contact-value">
                    1003, 10th Floor, Pearls Business Park, Near Fun Cinema, Netaji Subhash Place,
                    New Delhi – 110034
                  </span>
                </div>
              </div>
              <div className="arch-contact-item">
                <div className="arch-contact-icon">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="arch-contact-text">
                  <span className="arch-contact-label">Email Us</span>{" "}
                  <a href="mailto:info@promopact.in" className="arch-contact-value">
                    info@promopact.in
                  </a>
                </div>
              </div>
              <div className="arch-contact-item">
                <div className="arch-contact-icon">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div className="arch-contact-text">
                  <span className="arch-contact-label">Call Support</span>{" "}
                  <a href="tel:+919211990110" className="arch-contact-value">
                    +91-9211990110
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="arch-copyright">
          <span>
            © 2026{" "}
            <a href="https://promopact.in/" style={{ fontWeight: "500" }} target="_blank">
              <b> Promopact Marketing India Pvt. Ltd.</b>
            </a>
            . All rights reserved.
          </span>{" "}
          <span>Web Development | Branding | Pricing</span>
        </div>
      </footer>
    </>
  );
}
