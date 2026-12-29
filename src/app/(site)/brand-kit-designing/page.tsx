import { Accent, SectionTitle } from "@/components/SectionTitle";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import Link from "next/link";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { PackagingShowcase } from "@/components/PackagingShowcase";
import { HelpCard } from "@/components/HelpCard";
import { PageStyle } from "@/components/PageStyle";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ServiceClosing } from "@/components/ServiceClosing";

export default function BrandKitDesigningPage() {
  return (
    <>
      <PageStyle name="brand-kit-designing" />
      <PageStyle name="brand-kit-designing-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Visual Identity Experts</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Brand Kit Designing</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Communicate Without Including Words”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              Your brand is the visual language of your company, not just a logo. At Promopact
              Marketing, we develop{" "}
              <span className="highlight">comprehensive brand identities</span> that tell your story
              clearly, creatively, and consistently.
              <br />
              <br />
              Every component we create, from your logo to your packaging, combines to increase
              recognition, foster trust, and create an unforgettable impression.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <Link href="/contact-us" className="btn-primary">
                {" "}
                Start My Design{" "}
                <svg
                  className="btn-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 19l7-7-7-7M5 12h14"></path>
                </svg>
              </Link>
            </div>
          </div>
          <div className="image-container">
            <div
              className="image-wrapper reveal"
              id="tiltImage"
              style={{ transitionDelay: "0.5s" }}
            >
              <img
                src="/img/opt/brand.webp"
                alt="Complete Brand Identity Kit"
                className="featured-img"
              />
            </div>
          </div>
        </div>
      </section>
      <section
        className="full-img-section reveal"
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BackgroundVideo src="/img/brand.mp4" />
      </section>
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">Comprehensive <Accent>Branding Solutions</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / IDENTITY</span>
            <h3 className="benefit-title">Logo &amp; Business Cards</h3>
            <p className="benefit-content">
              Timeless logos and polished business cards that capture your vision and create the
              ideal first impression.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / STATIONERY</span>
            <h3 className="benefit-title">Corporate Stationery</h3>
            <p className="benefit-content">
              Professional letterheads, envelopes, and bill books that exude class and ensure every
              transaction feels authentic.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / PACKAGING</span>
            <h3 className="benefit-title">Packaging &amp; Holograms</h3>
            <p className="benefit-content">
              Cutting-edge packaging designs and security holograms that protect your brand and make
              products stand out on shelves.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / OUTDOOR</span>
            <h3 className="benefit-title">Hoardings &amp; Standees</h3>
            <p className="benefit-content">
              Striking outdoor graphics and standees that command attention at exhibitions, events,
              or on the street.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / PRINT</span>
            <h3 className="benefit-title">Media &amp; Brochures</h3>
            <p className="benefit-content">
              Eye-catching newspaper ads and educational brochures that elegantly showcase your
              services and story.
            </p>
          </div>
        </div>
      </section>
      <PackagingShowcase />
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            <div className="magic-visual">
              <div className="image-wrapper">
                <img loading="lazy" src="/img/opt/brand11.webp" alt="Graphic Design Workspace" className="base-image" />
                <div className="code-window">
                  <div className="window-header">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">Brand_Guidelines.spec</span>
                  </div>
                  <div className="code-content">
                    <div className="brand-spec" style={{ color: "#fff" }}>
                      <span
                        style={{
                          color: "#a855f7",
                          fontSize: "0.65rem",
                          fontWeight: "800",
                          textTransform: "uppercase",
                        }}
                      >
                        Primary Palette
                      </span>
                      <div className="color-palette">
                        <div className="swatch" style={{ background: "#a855f7" }}></div>
                        <div className="swatch" style={{ background: "#3b82f6" }}></div>
                        <div className="swatch" style={{ background: "#1e293b" }}></div>
                        <div className="swatch" style={{ background: "#f8fafc" }}></div>
                      </div>
                      <span
                        style={{ color: "#94a3b8", fontSize: "0.6rem", textTransform: "uppercase" }}
                      >
                        Typography Stack
                      </span>
                      <div className="font-stack">
                        <strong>Inter Bold</strong> (Headings)
                        <br />
                        <em>Inter Regular</em> (Body Copy)
                      </div>
                      <div className="logo-scale">
                        <div className="scale-box" style={{ width: "15px", height: "15px" }}></div>
                        <div className="scale-box" style={{ width: "25px", height: "25px" }}></div>
                        <div className="scale-box" style={{ width: "40px", height: "40px" }}></div>
                        <span style={{ fontSize: "0.6rem", color: "#94a3b8", marginLeft: "5px" }}>
                          Responsive Logo Scaling
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="magic-content">
              <span className="sub-heading">Strategic Visual Identity</span>
              <SectionTitle className="title">
                Unified Language for <Accent>Recognition</Accent>
              </SectionTitle>
              <p className="description">
                Every component we create complements your audience and long-term objectives,
                ensuring consistent brand messaging across all digital and physical touchpoints.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <div>
                  <h4>Creative + Functional</h4>
                  <p>
                    Designs that work well in practical applications like carry bags and bill books,
                    in addition to being aesthetically pleasing.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
                <div>
                  <h4>D2C &amp; B2B Expertise</h4>
                  <p>
                    Whether it's corporate storytelling for B2B or bold product labels for D2C, our
                    identities foster trust and recall.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container">
        <section>
          <SectionTitle>
            Branding <Accent>Essentials</Accent>
          </SectionTitle>
          <FaqGroup>
            <FaqItem>
              <div className="faq-question">
                What does your brand kit design include?{" "}
                <svg
                  className="faq-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </div>
              <div className="faq-answer">
                Our kit includes a logo, stationery (business cards, letterheads), packaging, print
                ads, hoardings, and digitally ready editable design files.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you design product labels and packaging?{" "}
                <svg
                  className="faq-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </div>
              <div className="faq-answer">
                Definitely. We specialize in custom packaging, holograms, and sticker designs that
                enhance shelf appeal and protect your brand identity.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you offer design files that can be edited?{" "}
                <svg
                  className="faq-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </div>
              <div className="faq-answer">
                Yes, we provide high-resolution, editable formats (AI, PSD, PDF, PNG) so you can
                reuse our designs whenever you need them.
              </div>
            </FaqItem>
          </FaqGroup>
          <HelpCard
            title="Still have a question?"
            text="Send it to our team and get an answer for your business."
          />
        </section>
      </div>
      <ServiceClosing />
      <RevealOnScroll />
    </>
  );
}
