import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { StartProject } from "@/components/StartProject";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { MouseEffects } from "@/components/MouseEffects";
import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { SocialPhone } from "@/components/SocialPhone";
import { PortfolioFilter, PortfolioGrid, PortfolioProvider } from "@/components/Portfolio";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ServiceClosing } from "@/components/ServiceClosing";
import { SocialShowcase } from "@/components/SocialShowcase";

export const metadata = pageMetadata("/social-media");

export default function SocialMediaPage() {
  return (
    <PortfolioProvider variant="social">
      <PageStyle name="social-media" />
      <PageSchema path="/social-media" />
      <PageStyle name="social-media-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Promopact Marketing</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Social Media</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Where Strategy Meets Social Success”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              Your brand is worthy of more than just posts; it also deserves a{" "}
              <span className="highlight">community, conversions, and discussions</span>.<br />
              <br />
              At Promopact Marketing, we turn your social media presence into a potent growth engine
              that draws in followers and converts them into devoted clients. The goal of each
              campaign, reel, story, and caption is to get viewers to stop scrolling, interact, and
              remember you.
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
          <div className="image-container">
            <div
              className="image-wrapper reveal"
              id="tiltImage"
              style={{ transitionDelay: "0.5s" }}
            >
              <SocialPhone />
            </div>
          </div>
        </div>
      </section>
      <section
        className="full-img-section reveal"
        style={{
          position: "relative",
          width: "100%",
          height: "auto",
          aspectRatio: "16 / 9",
          maxHeight: "100vh",
          background: "#07070b",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BackgroundVideo
          src="/img/social-work/showreel.mp4"
          poster="/img/social-work/showreel-poster.webp"
        />
      </section>
      <SocialShowcase />
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">What will <Accent>you get?</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / STRATEGY</span>
            <h3 className="benefit-title">Individual Strategy</h3>
            <p className="benefit-content">
              We create strategies tailored for your audience on Instagram, LinkedIn, and more.
              Everything is optimized for maximum impact and brand voice.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / CREATIVE</span>
            <h3 className="benefit-title">Visually Appealing Content</h3>
            <p className="benefit-content">
              Our designers create captivating images, reels, and carousels that effectively convey
              your brand's narrative and keep viewers engaged.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / PERFORMANCE</span>
            <h3 className="benefit-title">Performance That Speaks</h3>
            <p className="benefit-content">
              Analytics power each campaign, guaranteeing that your reach, engagement, and
              conversions continue to rise through data-driven decisions.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / COMMUNITY</span>
            <h3 className="benefit-title">Audience Engagement</h3>
            <p className="benefit-content">
              We build communities, not just pages. We manage DMs, comments, and responses to
              establish sincere connections that promote trust.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / ADS</span>
            <h3 className="benefit-title">Paid Ad Mastery</h3>
            <p className="benefit-content">
              Our specialists develop ROI-focused campaigns that expose your brand to the right
              audience at the right moment, driving real growth.
            </p>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="header">
          <SectionTitle>Our <Accent>Social Toolkit</Accent></SectionTitle>
          <p>We leverage the best management and analytics tools to stay ahead of the curve.</p>
        </div>
        <div className="marquee">
          <div className="marquee-content">
            <div className="item">
              <span className="tool-name">Instagram</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Meta Ads</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">LinkedIn</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Canva Pro</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Google Analytics</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">CapCut</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">YouTube</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Buffer</span>
              <div className="dot"></div>
            </div>
          </div>
          <div className="marquee-content" aria-hidden="true">
            <div className="item">
              <span className="tool-name">Instagram</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Meta Ads</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">LinkedIn</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Canva Pro</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Google Analytics</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">CapCut</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">YouTube</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Buffer</span>
              <div className="dot"></div>
            </div>
          </div>
        </div>
      </div>
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            <div className="magic-visual">
              <div className="image-wrapper">
                <img loading="lazy" src="/img/opt/sm1.webp" alt="Viral Growth" title="Social Media Viral Growth" className="base-image" />
                <div className="code-window">
                  <div className="window-header">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">Campaign_Reach.stats</span>
                  </div>
                  <div className="code-content">
                    <div className="reach-stats" style={{ color: "#fff" }}>
                      <div style={{ marginBottom: "15px" }}>
                        <span
                          style={{
                            color: "#a855f7",
                            fontSize: "0.8rem",
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            fontWeight: "bold",
                          }}
                        >
                          Monthly Reach
                        </span>
                        <div style={{ fontSize: "1.8rem", fontWeight: "800", marginTop: "5px" }}>
                          248.5K <span style={{ color: "#22c55e", fontSize: "0.9rem" }}>↑ 12%</span>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "20px" }}>
                        <div>
                          <span style={{ color: "#94a3b8", fontSize: "0.7rem" }}>Impressions</span>
                          <div style={{ fontWeight: "600" }}>1.2M</div>
                        </div>
                        <div>
                          <span style={{ color: "#94a3b8", fontSize: "0.7rem" }}>Engagement</span>
                          <div style={{ fontWeight: "600" }}>18.4%</div>
                        </div>
                        <div>
                          <span style={{ color: "#94a3b8", fontSize: "0.7rem" }}>Shares</span>
                          <div style={{ fontWeight: "600" }}>5.2K</div>
                        </div>
                      </div>
                      <div className="bar-container">
                        <div
                          className="bar"
                          style={{ height: "30%", width: "100%", opacity: "0.4" }}
                        ></div>
                        <div
                          className="bar"
                          style={{ height: "45%", width: "100%", opacity: "0.6" }}
                        ></div>
                        <div
                          className="bar"
                          style={{ height: "35%", width: "100%", opacity: "0.5" }}
                        ></div>
                        <div
                          className="bar"
                          style={{ height: "65%", width: "100%", opacity: "0.8" }}
                        ></div>
                        <div
                          className="bar"
                          style={{
                            height: "90%",
                            width: "100%",
                            background: "#fff",
                            boxShadow: "0 0 15px rgba(168,85,247,0.5)",
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="magic-content">
              <span className="sub-heading">Expert Strategy</span>
              <SectionTitle className="title">
                The Strategy Behind Your <Accent>Success</Accent>
              </SectionTitle>
              <p className="description">
                At Promopact, social media isn’t guesswork — it’s strategy, science, and
                storytelling combined to maximize your digital footprint.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20v-6M6 20V10M18 20V4"></path>
                  </svg>
                </div>
                <div>
                  <h4>Platform Mastery</h4>
                  <p>
                    We use platform-specific trends and algorithms on{" "}
                    <strong>Instagram, LinkedIn, and YouTube</strong> to ensure you reach the right
                    eyes.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M16 12l-4 4-4-4M12 8v7"></path>
                  </svg>
                </div>
                <div>
                  <h4>Ad Optimization</h4>
                  <p>
                    We ensure every rupee spent on ads results in growth, from{" "}
                    <strong>A/B testing creatives</strong> to audience and budget fine-tuning.
                  </p>
                </div>
              </div>
              <div className="conclusion-box">
                <p>
                  These strategies enable us to precisely realize your vision, ensuring your brand{" "}
                  <strong>functions, impresses, and converts.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PunchLine page="social" />
      <section className="portfolio-section">
        <div className="section-header">
          <div className="header-content">
            <SectionTitle>
              Our <Accent>Portfolio</Accent>
            </SectionTitle>
            <p className="section-desc">
              Some of the brands whose social media we look after.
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
        <section>
          <SectionTitle>
            How are we <Accent>Building the Dream?</Accent>
          </SectionTitle>
          <div className="process-list">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Research &amp; Strategy</h3>
              <p>
                We examine your audience, market, and brand soul. Next, we create a social media
                strategy that supports your specific growth objectives.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>Content Planning</h3>
              <p>
                Our creative team develops monthly content calendars that blend educational,
                entertaining, and promotional content perfectly.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Design &amp; Creation</h3>
              <p>
                Our talented creatives breathe life into your brand with content that connects, from
                clever captions to eye-catching visual assets.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>Campaign Execution</h3>
              <p>
                The transformation into reality. We publish, manage, and promote all of your posts
                across platforms for a flawless brand experience.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">05</div>
              <h3>Reporting &amp; Feedback</h3>
              <p>
                You get concise reports each month that include growth charts, engagement metrics,
                and actionable insights to keep moving forward.
              </p>
            </div>
          </div>
        </section>
        <section>
          <SectionTitle>
            Why This <Accent>Isn’t Just Another</Accent> Post?
          </SectionTitle>
          <div className="value-grid">
            <div className="value-card">
              <h3>Storytelling</h3>
              <p>
                Development based on narratives that take visitors on an alluring and unforgettable
                social journey.
              </p>
            </div>
            <div className="value-card">
              <h3>Data-Driven</h3>
              <p>
                Strategic placement of content and ads to turn scrolls into clicks and actions
                seamlessly.
              </p>
            </div>
            <div className="value-card">
              <h3>Consistency</h3>
              <p>
                Made to grow with you. We maintain a regular posting schedule so your audience never
                forgets your name.
              </p>
            </div>
            <div className="value-card">
              <h3>ROI-Focused</h3>
              <p>
                Everything we do is evaluated in relation to actual business growth and revenue
                results.
              </p>
            </div>
          </div>
        </section>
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
                At Promopact Marketing, we specialize in creating secure, scalable, and
                conversion-focused social funnels that operate 24/7.
              </p>
              <div className="ecommerce-list">
                <div className="eco-item">Social Store Setup</div>
                <div className="eco-item">User-Friendly Checkout</div>
                <div className="eco-item">Targeted Sales Ads</div>
                <div className="eco-item">Influencer Partnerships</div>
                <div className="eco-item">Mobile-First Ad Creatives</div>
                <div className="eco-item">Conversion Focused Copy</div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <SectionTitle>
            Common <Accent>Questions</Accent>
          </SectionTitle>
          <FaqGroup>
            <FaqItem>
              <div className="faq-question">
                Which social media sites are under your control?{" "}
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
                We oversee Instagram, Facebook, LinkedIn, X, YouTube, and Pinterest, customizing our
                approaches for each platform's unique user base.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Can you assist my company in gaining followers naturally?{" "}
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
                Of course! By using engagement tactics, regular posting, and high-quality content,
                we concentrate on organic growth that converts into loyalty.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you manage campaigns for paid advertising?{" "}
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
                Yes, we specialize in ROI-focused ads that increase brand awareness, generate leads,
                and drive traffic directly to your storefront.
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
      <MouseEffects glow="transform" />
    </PortfolioProvider>
  );
}
