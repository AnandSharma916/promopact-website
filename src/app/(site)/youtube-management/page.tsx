import { BackgroundVideo } from "@/components/BackgroundVideo";
import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { StartProject } from "@/components/StartProject";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ServiceClosing } from "@/components/ServiceClosing";
import { YouTubeChannels } from "@/components/YouTubeChannels";
import { CHANNEL_STATS } from "@/lib/youtube";

export const metadata = pageMetadata("/youtube-management");

export default function YoutubeManagementPage() {
  return (
    <>
      <PageStyle name="youtube-management" />
      <PageSchema path="/youtube-management" />
      <PageStyle name="youtube-management-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span
                className="badge"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  color: "#ef4444",
                  border: "1px solid rgba(239, 68, 68, 0.2)",
                }}
              >
                YouTube Strategy Expert
              </span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">YouTube Management</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Converting Views into Profit”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              We create YouTube strategies that help brands{" "}
              <span className="highlight">expand, not just post videos</span>. Whether you're B2B or
              D2C, we turn views into quantifiable results.
              <br />
              <br />
              To make your channel stand out, we blend AI-driven insights, imaginative storytelling,
              and SEO-focused tactics to turn your channel into a growth engine.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <StartProject className="btn-primary" style={{ background: "#ef4444" }}>
                {" "}
                Grow My Channel{" "}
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
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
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
              <img src="/img/opt/y.webp" alt="YouTube Growth Strategy" title="YouTube Growth Strategy" className="featured-img" fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>
      <section
        className="full-img-section yt-film reveal"
        style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden" }}
      >
        <BackgroundVideo
          src="/img/opt/youtube-promo.mp4"
          portrait="/img/opt/youtube-promo-mobile.mp4"
          label="YouTube channels, videos and Shorts we designed for X-Guard PPF, Light-Hut, Mediplus India and APL Print Pack"
        />
      </section>
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">Our Service <Accent>Ecosystem</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / SETUP</span>
            <h3 className="benefit-title">Channel Optimization</h3>
            <p className="benefit-content">
              Enhancing keyword placement, descriptions, and channel art to ensure your brand theme
              is consistent and searchable.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / SEO</span>
            <h3 className="benefit-title">Video SEO &amp; Discovery</h3>
            <p className="benefit-content">
              Focused research on tags and titles to ensure your videos show up in suggested feeds
              and search results.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / CONTENT</span>
            <h3 className="benefit-title">Strategy &amp; Scripting</h3>
            <p className="benefit-content">
              Captivating video ideas tailored to your audience, with performance forecasts using AI
              prior to publication.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / COMMUNITY</span>
            <h3 className="benefit-title">Audience Involvement</h3>
            <p className="benefit-content">
              Monitoring interactions, responding to comments, and promoting community involvement
              to build brand loyalty.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / REVENUE</span>
            <h3 className="benefit-title">Ads &amp; Marketing</h3>
            <p className="benefit-content">
              Managing YouTube Ad campaigns, from skippable video ads to discovery and bumper ads
              for lead generation.
            </p>
          </div>
        </div>
      </section>
      <PunchLine page="youtube" />
      <YouTubeChannels />
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            <div className="magic-visual">
              <div className="image-wrapper">
                <img loading="lazy"
                  src="/img/youtube/jb-microscope-channel.webp"
                  alt="JB Microscope YouTube channel page"
                  title="JB Microscope YouTube Channel"
                  className="base-image"
                  style={{ objectFit: "cover", objectPosition: "left top" }}
                />
                <div className="code-window">
                  <div className="window-header" style={{ background: "#282828" }}>
                    <div className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                    <span className="file-name">YouTube, {CHANNEL_STATS.period}</span>
                  </div>
                  <div className="code-content" style={{ background: "#0f0f0f" }}>
                    <div className="yt-stats" style={{ color: "#fff" }}>
                      <div className="live-indicator">
                        <div className="red-dot"></div>
                        {CHANNEL_STATS.client}
                      </div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: "10px",
                        }}
                      >
                        <div>
                          <span style={{ color: "#94a3b8", fontSize: "0.7rem" }}>
                            Subscribers
                          </span>
                          <div style={{ fontSize: "1.4rem", fontWeight: "800" }}>
                            {CHANNEL_STATS.subscribers}
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <span style={{ color: "#94a3b8", fontSize: "0.7rem" }}>Videos</span>
                          <div style={{ fontSize: "1.4rem", fontWeight: "800" }}>
                            {CHANNEL_STATS.videos}
                          </div>
                        </div>
                      </div>
                      <span
                        style={{ color: "#94a3b8", fontSize: "0.7rem", textTransform: "uppercase" }}
                      >
                        Views on popular Shorts
                      </span>
                      {CHANNEL_STATS.shorts.map(({ name, views, label }) => (
                        <div key={name} style={{ marginTop: "8px", fontSize: "0.7rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span>{name}</span>
                            <strong>{label}</strong>
                          </div>
                          <div
                            className="chart-bar"
                            aria-hidden="true"
                            style={{
                              height: "4px",
                              width: `${(views / CHANNEL_STATS.shorts[0].views) * 100}%`,
                            }}
                          ></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="magic-content">
              <span className="sub-heading">Growth Engine</span>
              <SectionTitle className="title">
                The{" "}
                <Accent>
                  SEO + Creativity
                </Accent>{" "}
                Blend
              </SectionTitle>
              <p className="description">
                Growth is fueled by consistency. We design posting schedules that fit your
                audience's habits and brand objectives to ensure you remain top-of-mind.
              </p>
              <div className="feature-item">
                <div className="feature-icon" style={{ color: "#ef4444" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polygon points="10 8 16 12 10 16 10 8"></polygon>
                  </svg>
                </div>
                <div>
                  <h4>B2B &amp; D2C Expertise</h4>
                  <p>
                    From corporate storytelling for B2B authority to high-impact product marketing
                    for D2C sales.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon" style={{ color: "#ef4444" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
                <div>
                  <h4>AI-Driven Optimization</h4>
                  <p>
                    Monitoring search trends and audience retention data in real-time to maximize
                    ROI and engagement.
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
            YouTube <Accent>Insights</Accent>
          </SectionTitle>
          <FaqGroup>
            <FaqItem>
              <div className="faq-question">
                What is included in your management service?{" "}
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
                Full management includes channel setup, video SEO, publishing, paid promotions,
                audience engagement, and detailed analytics reports.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Do you manage B2B and D2C channels?{" "}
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
                Yes. we develop customized strategies for B2B businesses looking for authority and
                D2C brands focusing on product visibility and sales.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Are you able to boost watch time and subscribers?{" "}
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
                Definitely. We employ keyword-based optimization, focused advertising, and regular
                content planning to drive organic subscriber growth.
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
