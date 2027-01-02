import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { StartProject } from "@/components/StartProject";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { InfluencerPhone } from "@/components/InfluencerPhone";
import { InfluencerShowcase, REELS } from "@/components/InfluencerShowcase";
import { InfluencerWall } from "@/components/InfluencerWall";
import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { ReelPhones } from "@/components/ReelPhones";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ServiceClosing } from "@/components/ServiceClosing";

const TOTAL_LIKES = REELS.reduce((sum, { likes }) => sum + likes, 0);

export const metadata = pageMetadata("/influencer-marketing");

export default function InfluencerMarketingPage() {
  return (
    <>
      <PageStyle name="influencer-marketing" />
      <PageSchema path="/influencer-marketing" />
      <PageStyle name="influencer-marketing-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Promopact Marketing</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Influencer Marketing</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Voices That Influence. Stories That Sell”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              Authenticity attracts attention in the digital world of today. Your audience wants{" "}
              <span className="highlight">authentic stories</span> from people they can trust, not
              advertisements.
              <br />
              <br />
              Promopact Marketing matches your brand with the ideal influencers—those whose
              audience, voice, and vibe are exactly in line with your objectives. We transform
              influence into impact and trust into transactions.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <StartProject className="btn-primary">
                {" "}
                Find Your Voice{" "}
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
              <InfluencerPhone />
            </div>
          </div>
        </div>
      </section>
      <InfluencerWall />
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">What Will <Accent>You Get?</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / MATCHMAKING</span>
            <h3 className="benefit-title">Influencer Matchmaking</h3>
            <p className="benefit-content">
              We select creators who add engagement and authenticity at all scales—from
              nano-influencers to major celebrities.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / CREATIVE</span>
            <h3 className="benefit-title">Innovative Concepts</h3>
            <p className="benefit-content">
              Strong concepts that smoothly incorporate your brand into influencer content, making
              it feel organic and shareable.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / DATA</span>
            <h3 className="benefit-title">Data-Driven Outcomes</h3>
            <p className="benefit-content">
              Every partnership is supported by actual data and insights. We monitor reach,
              engagement, and direct ROI.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / AMPLIFY</span>
            <h3 className="benefit-title">Content Amplification</h3>
            <p className="benefit-content">
              We help you repurpose influencer content for advertisements and stories to increase
              your campaign value.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / MANAGEMENT</span>
            <h3 className="benefit-title">End-to-End Management</h3>
            <p className="benefit-content">
              We handle outreach, contracts, coordination, and payments so you can concentrate on
              your business expansion.
            </p>
          </div>
        </div>
      </section>
      <PunchLine page="influencer" />
      <InfluencerShowcase />
      <ReelPhones />
      <div className="container">
        <div className="header">
          <SectionTitle>Our <Accent>Influence Network</Accent></SectionTitle>
          <p>We dominate the platforms where your audience spends their time.</p>
        </div>
        <div className="marquee">
          <div className="marquee-content">
            <div className="item">
              <span className="tool-name">Instagram Reels</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">YouTube Reviews</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">LinkedIn Experts</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">TikTok Trends</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Facebook Groups</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Podcast Collabs</span>
              <div className="dot"></div>
            </div>
          </div>
          <div className="marquee-content" aria-hidden="true">
            <div className="item">
              <span className="tool-name">Instagram Reels</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">YouTube Reviews</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">LinkedIn Experts</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">TikTok Trends</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Facebook Groups</span>
              <div className="dot"></div>
            </div>
            <div className="item">
              <span className="tool-name">Podcast Collabs</span>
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
                <img loading="lazy"
                  src="/img/influencers/amay-tyagi.webp"
                  alt="Reel by @amay_tyagi2024 for Rikaya Care"
                  title="Influencer Reel by @amay_tyagi2024 for Rikaya Care"
                  className="base-image"
                  style={{ objectFit: "cover", objectPosition: "center 65%" }}
                />
                <div className="code-window">
                  <div className="window-header">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">Instagram, December 2026</span>
                  </div>
                  <div className="code-content">
                    <div className="reach-stats" style={{ color: "#fff" }}>
                      <div style={{ marginBottom: "10px" }}>
                        <span
                          style={{
                            color: "#22c55e",
                            fontSize: "0.7rem",
                            fontWeight: "bold",
                            textTransform: "uppercase",
                          }}
                        >
                          Rikaya Care: Creator reels
                        </span>
                        <div style={{ fontSize: "1.8rem", fontWeight: "800" }}>
                          {TOTAL_LIKES}{" "}
                          <span style={{ fontSize: "0.8rem", opacity: "0.6" }}>
                            likes on {REELS.length} reels
                          </span>
                        </div>
                      </div>
                      {REELS.map(({ id, handle, likes }) => (
                        <div key={id} style={{ marginTop: "12px", fontSize: "0.75rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>@{handle}</span>
                            <strong>{likes} likes</strong>
                          </div>
                          <div
                            className="impact-bar-container"
                            style={{ marginTop: "4px", height: "6px" }}
                            aria-hidden="true"
                          >
                            <div
                              className="impact-progress"
                              style={{ width: `${(likes / TOTAL_LIKES) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="magic-content">
              <span className="sub-heading">Expert Strategy</span>
              <SectionTitle className="title">
                Influence That Drives <Accent>Impact</Accent>
              </SectionTitle>
              <p className="description">
                We create connections that advance your brand, not just locate influencers. Our
                strategy ensures authenticity remains the core of every campaign.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="8.5" cy="7" r="4"></circle>
                    <polyline points="17 11 19 13 23 9"></polyline>
                  </svg>
                </div>
                <div>
                  <h4>Verified Influencers Only</h4>
                  <p>
                    We only collaborate with creators who uphold the highest credibility and genuine
                    audience engagement.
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
                  <h4>Results That Count</h4>
                  <p>
                    Real engagement and brand expansion are our goals, moving far beyond simple
                    vanity metrics.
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
            How We Create <Accent>Impactful Campaigns</Accent>
          </SectionTitle>
          <div className="process-list">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Brand Discovery</h3>
              <p>
                We figure out your audience, campaign objectives, and brand essence—whether
                awareness or conversions.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>Identification</h3>
              <p>
                We shortlist creators who fit your budget, audience, and tone to ensure authenticity
                and relevance.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Campaign Concept</h3>
              <p>
                Narrative-based content that resonates emotionally and works seamlessly on digital
                platforms.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>Execution</h3>
              <p>
                We oversee all logistics including briefs, deadlines, approvals, and publishing for
                a flawless campaign.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">05</div>
              <h3>Performance Tracking</h3>
              <p>
                Comprehensive analytics tracking reach, engagement, and ROI to prove campaign
                success.
              </p>
            </div>
          </div>
        </section>
        <section>
          <SectionTitle>
            Why Promopact for <Accent>Influencer Marketing?</Accent>
          </SectionTitle>
          <div className="value-grid">
            <div className="value-card">
              <h3>Authenticity First</h3>
              <p>
                We prioritize sincere relationships between influencers and brands for enduring
                trust.
              </p>
            </div>
            <div className="value-card">
              <h3>Creative Excellence</h3>
              <p>
                Each campaign tells a story that feels natural and relatable rather than forced or
                commercial.
              </p>
            </div>
            <div className="value-card">
              <h3>Cross-Platform</h3>
              <p>We control every platform including Instagram, YouTube, LinkedIn, and Facebook.</p>
            </div>
            <div className="value-card">
              <h3>Optimization</h3>
              <p>
                Post-campaign, we offer ideas for ways to expand and improve our partnerships for
                the future.
              </p>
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
                How are influencers chosen for my brand?{" "}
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
                To identify influencers whose followers align with your target demographic, we
                examine your niche, objectives, and brand values.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Are you able to oversee campaigns on several platforms?{" "}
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
                Yes, we oversee cross-platform advertising campaigns on Facebook, LinkedIn, YouTube,
                and Instagram.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you collaborate with micro or nano influencers?{" "}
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
                Of course! We work with influencers at all levels, from celebrities to nano
                creators, based on your requirements.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                How is success measured?{" "}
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
                We monitor engagement rates, impressions, click-throughs, and conversions to provide
                detailed performance reports.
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
