import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { StartProject } from "@/components/StartProject";
import { ClientSearch } from "@/components/ClientSearch";
import { FaqGroup, FaqItem } from "@/components/Faq";
import { InquiryButton } from "@/components/InquiryButton";
import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { RankingGrowth } from "@/components/RankingGrowth";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SeoResults } from "@/components/SeoResults";
import { ServiceClosing } from "@/components/ServiceClosing";
import { YouTubeBackground } from "@/components/YouTubeBackground";

export const metadata = pageMetadata("/google-ai-modeling");

export default function GoogleAiModelingPage() {
  return (
    <>
      <PageStyle name="google-ai-modeling" />
      <PageSchema path="/google-ai-modeling" />
      <PageStyle name="google-ai-modeling-2" />
      <div id="glowCircle" className="bg-gradient-circle"></div>
      <section className="hero-section">
        <div className="container">
          <div className="text-content">
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span className="badge">Promopact AI Solutions</span>
            </div>
            <h1 className="main-title reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="scribble-wrapper">
                <span className="gradient-text">Google AI Modeling</span>{" "}
                <svg className="scribble-svg" viewBox="0 0 200 100">
                  <path
                    className="scribble-path"
                    d="M15,45 C15,15 60,8 100,8 C155,8 185,30 185,50 C185,75 145,92 100,92 C45,92 15,75 17,50 C18,38 35,22 65,15"
                  ></path>
                </svg>
              </span>
              <br />
              “Boost Your Regional Digital Presence”
            </h1>
            <p className="description reveal" style={{ transitionDelay: "0.3s" }}>
              Local visibility can make or break a business. Consumers don't just search; they
              expect <span className="highlight">quick, precise, and pertinent results</span>.<br />
              <br />
              At Promopact Marketing, we use local Search Intelligence tactics and state-of-the-art
              AI tools to make sure the right people see your business at the right time.
            </p>
            <div className="cta-group reveal" style={{ transitionDelay: "0.4s" }}>
              <StartProject className="btn-primary">
                {" "}
                Audit Your Location{" "}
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
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M22 22l-4.35-4.35"></path>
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
              <RankingGrowth />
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
        <YouTubeBackground id="AhoJ7yR4ZbY" fallback="/img/software/network.mp4" />
      </section>
      <section className="magic-code-section">
        <div className="magic-container">
          <div className="magic-grid">
            <div className="magic-visual">
              <ClientSearch />
            </div>
            <div className="magic-content">
              <span className="sub-heading">Precision Targeting</span>
              <SectionTitle className="title">
                Smarter Rankings with{" "}
                Real-Time <Accent>Search Intelligence</Accent>
              </SectionTitle>
              <p className="description">
                In contrast to conventional Search Intelligence, AI modeling updates your listings,
                metadata, and content on a regular basis based on search trends and algorithm
                modifications.
              </p>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div>
                  <h4>Constant Adjustment</h4>
                  <p>
                    AI models examine user behavior and intent to ensure your content reaches the
                    right people locally at the perfect moment.
                  </p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                </div>
                <div>
                  <h4>Data-Based Perspectives</h4>
                  <p>
                    Get useful information about consumer behavior, keyword performance, and
                    citation effectiveness to make smarter decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="benefits-section">
        <div className="section-header fade-in">
          <SectionTitle size="large">Our Core <Accent>Services</Accent></SectionTitle>
        </div>
        <div className="benefits-grid">
          <div className="benefit-item fade-in">
            <span className="benefit-number">01 / CONTENT</span>
            <h3 className="benefit-title">Local Content Creation</h3>
            <p className="benefit-content">
              AI-generated content customized for each location, including location-specific web
              pages and blogs to increase engagement.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">02 / SPATIAL</span>
            <h3 className="benefit-title">Geofencing &amp; Geo-Tagging</h3>
            <p className="benefit-content">
              Setting virtual boundaries and tagging location data to photos and posts, ensuring you
              reach users in your immediate vicinity.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">03 / PRECISION</span>
            <h3 className="benefit-title">GPS &amp; NAP Consistency</h3>
            <p className="benefit-content">
              We fix Name, Address, and Phone (NAP) discrepancies automatically to boost credibility
              in Google's ranking algorithm.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">04 / MOBILE</span>
            <h3 className="benefit-title">Mobile Search Optimization</h3>
            <p className="benefit-content">
              Responsive designs and fast-loading pages optimized for the 60% of local searches
              happening on mobile devices.
            </p>
          </div>
          <div className="benefit-item fade-in">
            <span className="benefit-number">05 / META</span>
            <h3 className="benefit-title">Instant Meta-Generation</h3>
            <p className="benefit-content">
              AI ensures your website automatically receives optimized meta titles, descriptions,
              and rich snippet schema markup.
            </p>
          </div>
        </div>
      </section>
      <PunchLine page="google" />
      <PageStyle name="google-ai-modeling-3" />
      <SeoResults />
      <section className="seo-section">
        <article className="seo-card">
          <div className="image-box">
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&amp;fit=crop&amp;w=600&amp;q=80"
              alt="Data Analytics"
              title="Data Analytics & Search Intelligence"
            />
          </div>
          <div className="content">
            <h3>Intent-Driven Search Intelligence That Converts</h3>
            <p>Reach high-value users by aligning your content with real search behavior.</p>
            <InquiryButton>Analyze Intent</InquiryButton>
          </div>
        </article>
        <article className="seo-card">
          <div className="image-box">
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&amp;fit=crop&amp;w=600&amp;q=80"
              alt="AI Technology"
              title="Human Expertise & AI Precision"
            />
          </div>
          <div className="content">
            <h3>Human Expertise. AI Precision.</h3>
            <p>
              A powerful blend of expert insight and intelligent automation for measurable growth.
            </p>
            <InquiryButton>View Technology</InquiryButton>
          </div>
        </article>
        <article className="seo-card">
          <div className="image-box">
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&amp;fit=crop&amp;w=600&amp;q=80"
              alt="Growth Chart"
              title="SEO Growth Chart"
            />
          </div>
          <div className="content">
            <h3>Rank Faster. Lead Longer.</h3>
            <p>Stay ahead in AI-driven search and build long-term digital authority.</p>
            <InquiryButton>Start Ranking</InquiryButton>
          </div>
        </article>
      </section>
      <div className="container">
        <section>
          <SectionTitle>
            How We <Accent>Make It Happen</Accent>
          </SectionTitle>
          <div className="process-list">
            <div className="process-step">
              <div className="step-number">01</div>
              <h3>Strategy &amp; Local Audit</h3>
              <p>
                We examine your target audience and existing presence to develop a unique local
                Search Intelligence strategy.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h3>AI-Driven Content</h3>
              <p>
                Using AI tools, we create pertinent, conversion-focused listings, meta data, and
                location-based content.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h3>Geolocation Implementation</h3>
              <p>
                We apply artificial GPS positioning, geotagging, and geofencing for pinpoint local
                targeting.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h3>NAP &amp; Citation Management</h3>
              <p>
                We maintain all business listings on directories and review sites to ensure maximum
                local authority.
              </p>
            </div>
            <div className="process-step">
              <div className="step-number">05</div>
              <h3>Tracking &amp; Updates</h3>
              <p>
                Our AI continuously tracks performance and creates real-time updates to keep your
                business relevant.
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
                What is Google AI modeling?{" "}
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
                It keeps your business listings, page titles and content in step with what people
                nearby are searching for, so Google can match you to the right searches.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                Can you target more than one city or language?{" "}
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
                Yes. We plan separate pages, listings and search terms for each location you serve,
                in the languages your customers use.
              </div>
            </FaqItem>
            <FaqItem>
              <div className="faq-question">
                How do you measure the results?{" "}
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
                We track which keywords reach page 1 of Google and how many visits come from organic
                search, and share the progress with you.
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
