import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { StartProject } from "@/components/StartProject";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ServiceClosing } from "@/components/ServiceClosing";
import { FesShowcase, PhotoshootShowcase } from "@/components/ShootShowcase";

export const metadata = pageMetadata("/product-shoot");

export default function ProductShootPage() {
  return (
    <>
      <PageStyle name="product-shoot" />
      <PageSchema path="/product-shoot" />
      <PageStyle name="product-shoot-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Professional Production House</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Product Shoot</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Visual Illustrations That Sell”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              Your product should have a narrative that engages, motivates, and converts, not just a
              picture. At Promopact Marketing, we produce{" "}
              <span className="highlight">eye-catching, conversion-focused</span> photography that
              makes it hard to ignore your brand.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <StartProject className="btn-primary">
                {" "}
                Book Your Shoot{" "}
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
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                  <circle cx="12" cy="13" r="4"></circle>
                </svg>
              </StartProject>
            </div>
          </div>
          <div className="image-container">
            <div
              className="image-wrapper reveal"
              id="tiltImage"
              style={{ transitionDelay: "0.5s" }}
            >
              <img src="/img/opt/pro.webp" alt="High-End Product Photography" title="High-End Product Photography" className="featured-img" fetchPriority="high" />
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
        <BackgroundVideo src="/img/opt/product.mp4" />
      </section>
      <PhotoshootShowcase />
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">Our <Accent>Proficiency</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / E-COMM</span>
            <h3 className="benefit-title">White-Back &amp; Marketplace</h3>
            <p className="benefit-content">
              Clear, excellent photos for Amazon, Flipkart, and Shopify, optimized for quicker load
              times and higher conversions.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / LIFE</span>
            <h3 className="benefit-title">Creative Lifestyles</h3>
            <p className="benefit-content">
              We design lifestyle and model-based shoots that evoke strong feelings by showing your
              product in everyday situations.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / MOTION</span>
            <h3 className="benefit-title">360° &amp; Video Shoots</h3>
            <p className="benefit-content">
              Slow-motion videos, 360° rotations, and brief promotional reels designed for social
              media advertisements.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / ART</span>
            <h3 className="benefit-title">Concept &amp; Direction</h3>
            <p className="benefit-content">
              Our team creates the theme, color scheme, mood board, and props to precisely reflect
              your brand identity.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / LUXE</span>
            <h3 className="benefit-title">Packaging Aesthetics</h3>
            <p className="benefit-content">
              Emphasizing the aesthetics of your packaging and unboxing experience to increase
              perceived brand trust.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">06 / STUDIO</span>
            <h3 className="benefit-title">On-Location Flexibility</h3>
            <p className="benefit-content">
              Controlled studio lighting or outdoor lifestyle backdrops, customized to your specific
              target platform.
            </p>
          </div>
        </div>
      </section>
      <PunchLine page="productShoot" />
      <FesShowcase />
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            <div className="magic-visual">
              <div className="image-wrapper">
                <img loading="lazy" src="/img/opt/proo.webp" alt="Minimalist Product Shot" title="Minimalist Product Photography" className="base-image" />
                <div className="code-window">
                  <div className="window-header">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">Post_Processing.raw</span>
                  </div>
                  <div className="code-content">
                    <div className="photo-spec-panel" style={{ color: "#fff" }}>
                      <div className="edit-tag">RETOUCHED &amp; COLOR CORRECTED</div>
                      <div className="lens-data">
                        <span>ISO 100</span> <span>f/8.0</span> <span>1/125s</span>{" "}
                        <span>8K RES</span>
                      </div>
                      <span
                        style={{ color: "#94a3b8", fontSize: "0.7rem", textTransform: "uppercase" }}
                      >
                        Color Accuracy Index
                      </span>
                      <div className="quality-bar">
                        <div className="quality-fill"></div>
                      </div>
                      <span
                        style={{ color: "#94a3b8", fontSize: "0.7rem", textTransform: "uppercase" }}
                      >
                        Luminance Histogram
                      </span>
                      <div className="histogram">
                        <div className="hist-bar" style={{ height: "40%" }}></div>
                        <div className="hist-bar" style={{ height: "70%" }}></div>
                        <div
                          className="hist-bar"
                          style={{ height: "100%", background: "#ec4899" }}
                        ></div>
                        <div className="hist-bar" style={{ height: "80%" }}></div>
                        <div className="hist-bar" style={{ height: "30%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="magic-content">
              <span className="sub-heading">Visual Excellence</span>
              <SectionTitle className="title">
                From Product to <Accent>Perception</Accent>
              </SectionTitle>
              <p className="description">
                We transform your potential into impactful images that increase sales, foster trust,
                and draw clicks. Each frame is made to capture the essence of your company.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  </svg>
                </div>
                <div>
                  <h4>End-to-End Production</h4>
                  <p>
                    Our in-house creative team manages the concept, setup, shooting, editing, and
                    delivery for a quick turnaround.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <div>
                  <h4>Optimized for Marketplaces</h4>
                  <p>
                    Ready-to-use formats designed specifically for social media ads, Amazon, and
                    e-commerce websites.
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
            Production <Accent>Insights</Accent>
          </SectionTitle>
          <FaqGroup>
            <FaqItem>
              <div className="faq-question">
                What kinds of product shoots are available?{" "}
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
                We provide model, packaging, lifestyle, e-commerce, and video product shoots for all
                sectors, including social media reels.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you supply shoot sites and models?{" "}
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
                Yes. In accordance with your creative brief, we manage model sourcing, location
                scouting, and full studio or outdoor setups.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Is it possible to aim for both D2C and B2B?{" "}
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
                Definitely. We customize shoot styles for consumer-facing D2C lifestyle brands and
                high-end corporate B2B catalogs.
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
