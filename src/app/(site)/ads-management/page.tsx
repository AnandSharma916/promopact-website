import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { AdShowcase } from "@/components/AdShowcase";
import { AdWork } from "@/components/AdWork";
import { ClientAdPanel } from "@/components/ClientAdPanel";
import { StartProject } from "@/components/StartProject";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ServiceClosing } from "@/components/ServiceClosing";
import { SALES } from "@/lib/adWork";

const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;
const [topAd] = SALES.creatives;
const STEP_COLOURS = ["#a855f7", "#3b82f6", "#22c55e"];

export const metadata = pageMetadata("/ads-management");

export default function AdsManagementPage() {
  return (
    <>
      <PageStyle name="ads-management" />
      <PageSchema path="/ads-management" />
      <PageStyle name="ads-management-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Performance Marketing Expert</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Performance Marketing</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Convert Clicks into Conversions”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              At Promopact Marketing, we create <span className="highlight">growth engines</span>{" "}
              for your company rather than just running advertisements. Whether you're B2B or D2C,
              our AI-powered strategies maximize return on investment.
              <br />
              <br />
              We use accurate analytics, imaginative storytelling, and smart targeting to help your
              brand be seen, clicked on, and produce results.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <StartProject className="btn-primary">
                {" "}
                Optimize My Ads{" "}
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
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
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
              <img src="/img/opt/ad.webp" alt="Performance Marketing Dashboard" title="Performance Marketing Dashboard" className="featured-img" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>
      <ClientAdPanel />
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">Why Our <Accent>Performance Marketing</Accent> Works</SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / D2C</span>
            <h3 className="benefit-title">D2C Ad Funnels</h3>
            <p className="benefit-content">
              Targeting actual customers through astute audience segmentation and dynamic creatives
              that generate sales and maximize ROAS.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / B2B</span>
            <h3 className="benefit-title">B2B Lead Generation</h3>
            <p className="benefit-content">
              Account-based marketing (ABM) techniques that reach decision-makers on LinkedIn and
              Google to convert interest into opportunities.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / CREATIVE</span>
            <h3 className="benefit-title">Creative Development</h3>
            <p className="benefit-content">
              We create headlines and scroll-stopping images tailored for platform algorithms to
              ensure maximum visibility.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / AI</span>
            <h3 className="benefit-title">AI-Assisted Optimization</h3>
            <p className="benefit-content">
              Our system monitors trends in real-time to automatically optimize campaigns for higher
              CTR and lower CPC.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / ANALYTICS</span>
            <h3 className="benefit-title">Performance Insights</h3>
            <p className="benefit-content">
              Gain lucid, data-driven insights with real-time reports on engagement, reach, and
              cost-effectiveness.
            </p>
          </div>
        </div>
      </section>
      <PunchLine page="ads" />
      <AdWork />
      <AdShowcase />
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            <div className="magic-visual">
              <div className="image-wrapper">
                <img loading="lazy"
                  src="/img/ads/rikaya-black.webp"
                  alt="Rikaya Care ad: the secret to beautiful black hair"
                  title="Rikaya Care Meta Ad Campaign"
                  className="base-image"
                />
                <div className="code-window">
                  <div className="window-header">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">Meta Ads Manager</span>
                  </div>
                  <div className="code-content">
                    <div className="ad-performance" style={{ color: "#fff" }}>
                      <div style={{ marginBottom: "5px" }}>
                        <span
                          style={{
                            color: "#22c55e",
                            fontSize: "0.7rem",
                            fontWeight: "800",
                            textTransform: "uppercase",
                          }}
                        >
                          {SALES.client}: Purchases from ads
                        </span>
                        <div style={{ fontSize: "1.6rem", fontWeight: "800" }}>
                          {rupees(SALES.total)}
                        </div>
                      </div>
                      <div className="roas-gauge" aria-hidden="true">
                        <div
                          className="roas-fill"
                          style={{ width: `${(topAd.value / SALES.total) * 100}%` }}
                        ></div>
                      </div>
                      <div style={{ fontSize: "0.7rem", color: "#94a3b8" }}>
                        {Math.round((topAd.value / SALES.total) * 100)}% came from one ad, “
                        {topAd.name}”
                      </div>
                      {SALES.creatives.slice(0, 3).map(({ name, value }, i) => (
                        <div key={name} className="funnel-step">
                          <div
                            className="step-blob"
                            style={{
                              background: STEP_COLOURS[i],
                              boxShadow: `0 0 8px ${STEP_COLOURS[i]}`,
                            }}
                          ></div>
                          <span>
                            {name}: {rupees(value)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="magic-content">
              <span className="sub-heading">Ads Ecosystem</span>
              <SectionTitle className="title">
                Our Full-Funnel <Accent>Ad Strategy</Accent>
              </SectionTitle>
              <p className="description">
                We create impact rather than merely aiming for impressions. Our omnichannel
                expertise ensures consistent brand messaging across every digital touchpoint.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </div>
                <div>
                  <h4>Platform Proficiency</h4>
                  <p>
                    Expert management of{" "}
                    <strong>Google Ads, Meta, LinkedIn, and X (Twitter)</strong> tailored to your
                    industry.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  </svg>
                </div>
                <div>
                  <h4>Dynamic Retargeting</h4>
                  <p>
                    We use smart remarketing to re-engage lost visitors and nudge them toward a
                    final conversion.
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
            Common <Accent>Questions</Accent>
          </SectionTitle>
          <FaqGroup>
            <FaqItem>
              <div className="faq-question">
                On which platforms do you oversee advertisements?{" "}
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
                We oversee campaigns on Google, Meta (Facebook &amp; Instagram), LinkedIn, YouTube,
                X (Twitter), and programmatic networks based on your objectives.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                How does D2C and B2B performance marketing differ?{" "}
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
                D2C focuses on visual and emotional appeal for quick sales, while B2B uses
                data-driven positioning for lead generation among decision-makers.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                How can I be sure of a high return on investment?{" "}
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
                We employ AI-powered optimization to track performance in real-time, adjusting
                budgets and creatives to decrease CPC and increase conversion rates.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Are you able to manage both sales and lead gen?{" "}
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
                Definitely. We use product-focused funnels for D2C sales and retargeting/lead-gen
                strategies for B2B qualified lead supply.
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
