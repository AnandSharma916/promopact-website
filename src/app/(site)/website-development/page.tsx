import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import Link from "next/link";
import { CodeSample } from "@/components/CodeSample";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { MouseEffects } from "@/components/MouseEffects";
import { DeviceMockup } from "@/components/DeviceMockup";
import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { PortfolioFilter, PortfolioGrid, PortfolioProvider } from "@/components/Portfolio";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { StartProject } from "@/components/StartProject";
import { ServiceClosing } from "@/components/ServiceClosing";
import { VideoCarousel } from "@/components/VideoCarousel";
import { clientSite } from "@/lib/clients";

export const metadata = pageMetadata("/website-development");

export default function WebsiteDevelopmentPage() {
  return (
    <PortfolioProvider variant="web">
      <PageStyle name="website-development" />
      <PageSchema path="/website-development" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      {/* 1. HERO */}
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Promopact Marketing</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Website Development</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Development that speaks louder than words”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              Your company should have a <span className="highlight">digital experience</span> that
              attracts and reserves customers, not just a website. The goal of each click, scroll
              and interaction is to impress and create a long lasting impression on your visitors.
              <br />
              <br />
              With the correct <span className="highlight">Development</span>, your website will
              stand out and be more than just an online presence. Promopact Marketing is one of the{" "}
              <span className="highlight">best website development</span> companies in
              India—trustworthy and reliable for all.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <StartProject className="btn-primary">
                {" "}
                Start Your Project{" "}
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
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </StartProject>
            </div>
          </div>
          {/* Sticky Image Wrapper */}
          <div className="image-container">
            <div
              className="image-wrapper reveal"
              id="tiltImage"
              style={{ transitionDelay: "0.5s" }}
            >
              <DeviceMockup project={clientSite("Jyoti Equipments")} variant="bare" loading="eager" />
            </div>
          </div>
        </div>
      </section>
      {/* 2. FULL WIDTH IMAGE (BETWEEN) */}
      <PageStyle name="website-development-2" />
      <section className="full-img-section">
        <VideoCarousel />
      </section>
      {/* 3. BENEFITS */}
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">What will <Accent>you get?</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / DESIGN</span>
            <h3 className="benefit-title">Custom UI/UX</h3>
            <p className="benefit-content">
              We make a website that speaks about your brand personality and we make unique layouts,
              colour palette and typography that describe your website identity.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / WORKFLOW</span>
            <h3 className="benefit-title">Smooth &amp; Effortless</h3>
            <p className="benefit-content">
              No jargon. No incessant back and forth. From layout to launch, we handle the difficult
              parts so you can unwind and watch your website come to life with ease.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / ENGAGEMENT</span>
            <h3 className="benefit-title">Interactive &amp; Fun Features</h3>
            <p className="benefit-content">
              Who said a website has to be boring? We add the perfect amount of transitions and
              interactive elements that make the audience stop, explore, and remember your website.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / MANAGEMENT</span>
            <h3 className="benefit-title">Easy to Update</h3>
            <p className="benefit-content">
              Do you want to add a new page or edit some text? No issue. Even if you're not a
              techie, you can easily update our websites without breaking a sweat.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / STRATEGY</span>
            <h3 className="benefit-title">Clicks that stick</h3>
            <p className="benefit-content">
              Every button and page is made with the intention of naturally directing visitors to
              take action. Your website does more for your company than just look good—it converts.
            </p>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="header">
          <SectionTitle>Our <Accent>Tech Stack</Accent></SectionTitle>
          <p>We use the latest technologies to build robust, scalable solutions for our clients.</p>
        </div>
        <div className="marquee">
          {/* First Group */}
          <div className="marquee-content">
            <div className="item">
              <span className="tool-name">React</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Next.js</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Node.js</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Python</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Java</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">TypeScript</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Firebase</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Three.js</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">PostgreSQL</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Docker</span>
              <div className="dot"></div>
            </div>
          </div>
          {/* Duplicate Group for Infinite Loop */}
          <div className="marquee-content" aria-hidden="true">
            <div className="item">
              <span className="tool-name">React</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Next.js</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Node.js</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Python</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Java</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">TypeScript</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Firebase</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Three.js</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">PostgreSQL</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Docker</span>
              <div className="dot"></div>
            </div>
          </div>
        </div>
      </div>
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            {/* Visual Side: The "Magic" Code Editor */}
            <div className="magic-visual">
              <div className="image-wrapper">
                <img loading="lazy" src="/img/opt/temp.webp" alt="Web Development Magic" title="Custom Web Development" className="base-image" />
                {/* Floating Code Window Overlay */}
                <div className="code-window">
                  <div className="window-header">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">App.jsx</span>
                  </div>
                  <div className="code-content">
                    <CodeSample />
                  </div>
                </div>
              </div>
            </div>
            {/* Content Side */}
            <div className="magic-content">
              <span className="sub-heading">Expert Development</span>
              <SectionTitle className="title">
                The Code Behind Your <Accent>Magic</Accent>
              </SectionTitle>
              <p className="description">
                We understand the language of the web when it comes to creating your website; we
                don't just create attractive layouts.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                  </svg>
                </div>
                <div>
                  <h4>Key Languages</h4>
                  <p>
                    To build quick, useful, and responsive sites, we use the latest{" "}
                    <strong>React, Next.js, Node.js, Python, and Java</strong>—modern technologies
                    for speed and engagement.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <div>
                  <h4>Additional Tools</h4>
                  <p>
                    We leverage <strong>Tailwind and TypeScript</strong> to style fast and create
                    dynamic, interactive interfaces that give you a competitive edge.
                  </p>
                </div>
              </div>
              <div className="conclusion-box">
                <p>
                  These tools enable us to precisely realize your vision, ensuring your website{" "}
                  <strong>functions, impresses, and converts.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PunchLine page="website" />
      <section className="portfolio-section">
        <div className="section-header">
          <div className="header-content">
            <SectionTitle>
              Our <Accent>Portfolio</Accent>
            </SectionTitle>
            <p className="section-desc">
              Real websites we have built for our clients. Click any one to visit it live.
            </p>
          </div>
          <div className="filter-container" id="filter-group">
            <PortfolioFilter category="all">All Clients</PortfolioFilter>{" "}
            <PortfolioFilter category="industrial">Industrial</PortfolioFilter>{" "}
            <PortfolioFilter category="automotive">Automotive</PortfolioFilter>{" "}
            <PortfolioFilter category="healthcare">Healthcare</PortfolioFilter>{" "}
            <PortfolioFilter category="retail">Retail &amp; Services</PortfolioFilter>
          </div>
        </div>
        <PortfolioGrid />
      </section>
      <div className="container">
        {/* Section 1: Process */}
        <section>
          <SectionTitle>
            How are we <Accent>Building the Dream?</Accent>
          </SectionTitle>
          <div className="process-list">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Strategy &amp; Discovery</h3>
              <p>
                We begin by learning about your company, target market, and objectives. We analyze
                your current digital presence and competitors to ensure you stand out from the
                crowd.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>Prototypes and Wireframes</h3>
              <p>
                A blueprint for your success. You'll see interactive mockups and structural previews
                before we write a single line of production code.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Branding and Visual Development</h3>
              <p>
                We choose colors, fonts, and imagery that reflect your brand's soul, sending drafts
                for your approval until it feels completely "you."
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>Growth and Integration</h3>
              <p>
                The transformation into a functional reality. We integrate payment systems, CMS, and
                forms for a flawless, effective user experience.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">05</div>
              <h3>Quality Check and Testing</h3>
              <p>
                Rigorous testing across every device and browser ensures speed, security, and
                perfect functionality before your big launch.
              </p>
            </div>
          </div>
        </section>
        {/* Section 2: Why Us */}
        <section>
          <SectionTitle>
            Why This <Accent>Isn’t Just Another</Accent> Website?
          </SectionTitle>
          <div className="value-grid">
            <div className="value-card">
              <h3>Stories</h3>
              <p>
                Development based on narratives that take visitors on an alluring and unforgettable
                journey.
              </p>
            </div>
            <div className="value-card">
              <h3>Convert</h3>
              <p>
                Strategic placement of flows and buttons to turn clicks into actions seamlessly.
              </p>
            </div>
            <div className="value-card">
              <h3>Expand</h3>
              <p>Made to grow with you. Add features and pages easily as your business scales.</p>
            </div>
            <div className="value-card">
              <h3>Collaborate</h3>
              <p>
                We work with you, not around you. Total involvement at every stage of the
                realization.
              </p>
            </div>
          </div>
        </section>
        {/* Section 3: E-commerce */}
        <section>
          <div className="ecommerce-box">
            <div className="ecommerce-content">
              <span
                style={{
                  color: "var(--brand-pink)",
                  fontWeight: "800",
                  textTransform: "uppercase",
                  fontSize: "0.8rem",
                  letterSpacing: "2px",
                }}
              >
                Your Online Store
              </span>
              <SectionTitle dark style={{ textAlign: "inherit", margin: "10px 0 20px" }}>
                  Your Rules, <Accent>Your Sales.</Accent>
                </SectionTitle>
              <p style={{ opacity: "0.8" }}>
                Our specialty at Promopact Marketing is creating secure, scalable, and
                conversion-focused online stores that operate 24/7.
              </p>
              <div className="ecommerce-list">
                <div className="eco-item">Custom Online Stores</div>
                <div className="eco-item">User-Friendly Checkout</div>
                <div className="eco-item">Secure Payment Gateways</div>
                <div className="eco-item">Simple Product Management</div>
                <div className="eco-item">Mobile-First Development</div>
                <div className="eco-item">Conversion Layouts</div>
              </div>
              <p style={{ marginTop: "24px" }}>
                <Link href="/shopify-development" style={{ color: "#fff", fontWeight: "600" }}>
                  See our Shopify stores
                </Link>
              </p>
            </div>
          </div>
        </section>
        {/* Section 4: FAQ */}
        <section>
          <SectionTitle>
            Common <Accent>Questions</Accent>
          </SectionTitle>
          <FaqGroup>
            <FaqItem>
              <div className="faq-question">
                Will my website display well on tablets and phones?{" "}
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
                Definitely! Your site will look great on all devices because we design with
                mobile-first principles. Promopact Marketing is one of the top website development
                companies in India.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Will it load quickly enough to keep users on it?{" "}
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
                Absolutely! We optimize code, compress images, and fine-tune server speed to ensure
                a flawless and fast experience for every visitor.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Can you make my website stand out from competitors?{" "}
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
                Yes. We produce personalized, unique developments that capture the essence of your
                brand and leave a lasting impression on your visitors.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Will my site be SEO friendly?{" "}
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
                Yes, of course. We build SEO-friendly structures that give you a strong foundation
                to rank better on Google and other search engines.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you offer affordable development services?{" "}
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
                Definitely! We provide high-quality custom websites at costs affordable for
                businesses of all sizes without ever sacrificing speed, functionality, or design.
              </div>
            </FaqItem>
          </FaqGroup>
          <HelpCard
            title="Still have a question?"
            text="Send it to our team and get an answer for your business."
          />
        </section>
      </div>
      <PageStyle name="website-development-3" />
      <ServiceClosing />
      <RevealOnScroll />
      <MouseEffects glow="position" />
    </PortfolioProvider>
  );
}
