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

export const metadata = pageMetadata("/awards-celebrity-management");

export default function AwardsCelebrityManagementPage() {
  return (
    <>
      <PageStyle name="awards-celebrity-management" />
      <PageSchema path="/awards-celebrity-management" />
      <PageStyle name="awards-celebrity-management-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Celebrity &amp; Awards Division</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Awards &amp; Celebrity Management</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Creating Incredible Experiences”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              We do more than just oversee events; we design experiences that enhance{" "}
              <span className="highlight">reputation, impact, and brand value</span>. From celebrity
              endorsements to glitzy award ceremonies, we manage every aspect with accuracy and
              perfection.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <StartProject className="btn-primary">
                {" "}
                Partner with Talent{" "}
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
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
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
              <img
                src="/img/opt/award.webp"
                alt="Awards &amp; Celebrity Management"
                title="Awards & Celebrity Management"
                className="featured-img" fetchPriority="high"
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
        <BackgroundVideo src="/img/opt/aw.mp4" />
      </section>
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">Our <Accent>Expertise</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / AWARDS</span>
            <h3 className="benefit-title">Award Show Administration</h3>
            <p className="benefit-content">
              We organize corporate, entertainment, and industry award shows that honor excellence
              with style, from conception to red carpet coordination.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / TALENT</span>
            <h3 className="benefit-title">Celebrity Partnerships</h3>
            <p className="benefit-content">
              Linking your brand with Bollywood celebrities and influencers through methodical,
              genuine collaborations that promote confidence.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / LOGISTICS</span>
            <h3 className="benefit-title">Event Management</h3>
            <p className="benefit-content">
              Flawless execution of backstage coordination, media coverage, venue selection, and
              high-end set design for unforgettable experiences.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / INTEGRATION</span>
            <h3 className="benefit-title">Celebrity-Brand Integration</h3>
            <p className="benefit-content">
              Customized marketing strategies incorporating your brand into press events, social
              media campaigns, and media appearances.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / PR</span>
            <h3 className="benefit-title">Media &amp; Press Management</h3>
            <p className="benefit-content">
              From press invitations to red carpet coverage, we ensure your event receives the most
              attention across print and digital media.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">06 / FIGURES</span>
            <h3 className="benefit-title">Public Figure Engagement</h3>
            <p className="benefit-content">
              Broadening your reach into specialized markets by working with thought leaders, sports
              icons, and niche influencers.
            </p>
          </div>
        </div>
      </section>
      <PunchLine page="awards" />
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            <div className="magic-visual">
              <div className="image-wrapper">
                <img loading="lazy" src="/img/opt/award2.webp" alt="Event Prestige" title="India 5000 Best MSME Awards" className="base-image" />
                <div className="code-window">
                  <div className="window-header">
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">Prestige_Impact.vibe</span>
                  </div>
                  <div className="code-content">
                    <div className="prestige-panel" style={{ color: "#fff" }}>
                      <span className="media-tag">SAMPLE REPORT: 5.8M+ REACH</span>
                      <div style={{ marginBottom: "5px" }}>
                        <span
                          style={{
                            color: "#94a3b8",
                            fontSize: "0.7rem",
                            textTransform: "uppercase",
                          }}
                        >
                          Brand Authority Index
                        </span>
                        <div style={{ fontSize: "1.5rem", fontWeight: "800" }}>Elite Tier</div>
                      </div>
                      <div className="authority-gauge">
                        <div className="authority-fill"></div>
                      </div>
                      <div className="press-metric">
                        <div>
                          <span style={{ display: "block", fontSize: "0.7rem" }}>
                            PRESS OUTLETS
                          </span>
                          <strong>140+ Sites</strong>
                        </div>
                        <div>
                          <span
                            style={{ display: "block", fontSize: "0.7rem", textAlign: "right" }}
                          >
                            SENTIMENT
                          </span>
                          <strong>98% Pos.</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="magic-content">
              <span className="sub-heading">Why Choose Promopact?</span>
              <SectionTitle className="title">
                Make Popularity a <Accent>Branding Power</Accent>
              </SectionTitle>
              <p className="description">
                To increase credibility and impact, we match your brand with the ideal celebrity
                while ensuring professional and confidential handling at every step.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2v20M2 12h20"></path>
                  </svg>
                </div>
                <div>
                  <h4>Pan-India Network</h4>
                  <p>
                    Access to a large network of influencers, artists, and celebrities through our
                    international and domestic connections.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 19l7-7-7-7M5 12h14"></path>
                  </svg>
                </div>
                <div>
                  <h4>Strategic Brand Fit</h4>
                  <p>
                    We perform market fit analysis to match your brand with celebrities that align
                    with your audience and long-term goals.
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
            Management <Accent>Essentials</Accent>
          </SectionTitle>
          <FaqGroup>
            <FaqItem>
              <div className="faq-question">
                What sort of award ceremonies do you plan?{" "}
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
                We oversee industry-specific, corporate, lifestyle, and entertainment award events
                that are customized to your brand's goals and vision.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you offer services for booking celebrities?{" "}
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
                Yes. We manage influencer partnerships, brand shoots, guest appearances, and
                celebrity endorsements across a variety of industries.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Are you able to oversee B2B and D2C partnerships?{" "}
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
                Definitely. We ensure the ideal fit by customizing partnerships for corporate B2B
                brands as well as consumer-facing D2C brands.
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
