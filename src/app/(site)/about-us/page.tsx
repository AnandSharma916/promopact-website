import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import Link from "next/link";

export const metadata = pageMetadata("/about-us");

export default function AboutUsPage() {
  return (
    <>
      {/* External Libraries: Google Fonts (No GSAP) */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap"
        precedence="default"
      />
      <PageStyle name="about-us" />
      <PageSchema path="/about-us" />
      <main>
        {/* 1. HERO SECTION */}
        <section className="about-hero-section">
          <div className="container">
            <div className="about-hero-content">
              <span
                style={{
                  color: "var(--brand)",
                  fontWeight: "800",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "10px",
                  display: "block",
                  animation: "fadeInUp 1s ease-out",
                }}
              >
                About Promopact Marketing
              </span>
              <h1>
                AI-Powered Marketing,
                <br />
                Human-Centered Success.
              </h1>
              <p>
                Although we use intelligent technology to analyze data, trends, and consumer
                behavior, humans, not machines, make all of the decisions. Our goal is to develop
                marketing that is authentic, fosters trust, and meaningfully engages audiences.
                While human insight makes us work smarter, technology makes us work better.
              </p>
            </div>
          </div>
        </section>
        {/* 2. PHILOSOPHY & GRID */}
        <section className="about-philosophy">
          <div className="container">
            <div className="intro-text animate-on-scroll">
              <SectionTitle>Transforming Brands with Innovation &amp; <Accent>Intelligence.</Accent></SectionTitle>
              <p>
                By utilizing new concepts and wise choices, we assist brands in evolving. We enhance
                how companies appear, interact, and function online by fusing creativity with useful
                insights. Our objective is improvement that fosters long-term growth, not just
                change.
              </p>
            </div>
            <div className="about-grid">
              <div className="about-grid-item about-span-1 animate-on-scroll delay-100">
                <img loading="lazy" src="/img/opt/p.webp" alt="Collaboration" />
              </div>
              <div className="about-grid-item about-span-2 animate-on-scroll delay-200">
                <img loading="lazy" src="/img/opt/gm2.webp" alt="Technology" />
              </div>
              <div className="about-grid-item about-span-3 animate-on-scroll delay-100">
                <img loading="lazy" src="/img/opt/youtube.webp" alt="Strategy" />
              </div>
              <div className="about-grid-item about-span-4 animate-on-scroll delay-200">
                <img loading="lazy" src="/img/opt/q4.webp" alt="Analytics" />
              </div>
            </div>
          </div>
        </section>
        {/* 3. STRATEGY & CREATIVITY */}
        <section className="feature-section">
          <div className="container">
            {/* Row 1 */}
            <div className="about-feature-row">
              <div className="about-feature-text">
                <h3>Your Growth, Our Strategy.</h3>
                <p>
                  Everything we do is guided by your business objectives. We create strategies that
                  fit your market, your needs, and your financial constraints. Without needless
                  complexity, each plan is designed to encourage consistent growth, increased
                  visibility, and improved customer engagement.
                </p>
                <ul className="about-chips">
                  <li><i className="fa-solid fa-bullseye" aria-hidden="true"></i> Custom plans</li>
                  <li><i className="fa-solid fa-chart-line" aria-hidden="true"></i> Steady growth</li>
                  <li><i className="fa-solid fa-heart" aria-hidden="true"></i> Better engagement</li>
                </ul>
              </div>
              <div className="about-feature-img">
                <img loading="lazy" src="/img/opt/pr.webp" alt="Growth Strategy" />
              </div>
            </div>
            {/* Row 2 */}
            <div className="about-feature-row">
              <div className="about-feature-img" style={{ order: "-1" }}>
                <img loading="lazy" src="/img/opt/bbb.webp" alt="Creative Design" />
              </div>
              <div className="about-feature-text">
                <h3>Where Creativity Meets Technology.</h3>
                <p>
                  When the right tools and creative thinking come together, great things happen. We
                  create marketing solutions that are efficient, dependable, and simple to
                  administer by combining dependable technology, clear messaging, and clean design.
                </p>
                <ul className="about-chips">
                  <li><i className="fa-solid fa-microchip" aria-hidden="true"></i> Dependable tech</li>
                  <li><i className="fa-solid fa-message" aria-hidden="true"></i> Clear messaging</li>
                  <li><i className="fa-solid fa-pen-nib" aria-hidden="true"></i> Clean design</li>
                </ul>
              </div>
            </div>
            {/* Row 3 */}
            <div className="about-feature-row">
              <div className="about-feature-text">
                <h3>Empowering Businesses with Digital Excellence.</h3>
                <p>
                  Making a company into strong digital brands is our passion at Promopact Marketing.
                  We provide businesses in growing in the constantly changing digital world by
                  offering full web services, AI modeling, and brand marketing skills.
                </p>
                <ul className="about-chips">
                  <li><i className="fa-solid fa-code" aria-hidden="true"></i> Web services</li>
                  <li><i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> AI modeling</li>
                  <li><i className="fa-solid fa-bullhorn" aria-hidden="true"></i> Brand marketing</li>
                </ul>
              </div>
              <div className="about-feature-img">
                <img loading="lazy" src="/img/opt/product.webp" alt="Empowerment" />
              </div>
            </div>
          </div>
        </section>
        {/* 4. MISSION & VISION */}
        <PunchLine page="about" />
        <section className="about-mission-section">
          <div className="container">
            <div className="about-mission-wrap">
              <div className="about-mission-card">
                <SectionTitle dark>Our <Accent>Mission</Accent></SectionTitle>
                <p>
                  Our goal at Promopact Marketing is straightforward: To provide companies with
                  cutting-edge digital solutions that optimize brand exposure, improve client
                  interaction, and spur expansion.
                </p>
                <p>
                  We think that every brand has an account to tell, and we use a combination of
                  marketing know-how, AI-driven insights, and creativity to help you tell it well.
                  We offer customized plans that fit your objectives and help you stand out from the
                  competition, regardless of how old your company is.
                </p>
                <ul className="about-chips">
                  <li><i className="fa-solid fa-lightbulb" aria-hidden="true"></i> Creativity</li>
                  <li><i className="fa-solid fa-brain" aria-hidden="true"></i> AI-driven insights</li>
                  <li><i className="fa-solid fa-compass" aria-hidden="true"></i> Marketing know-how</li>
                </ul>
              </div>
              <div className="about-mission-card">
                <SectionTitle dark>Our <Accent>Vision</Accent></SectionTitle>
                <p>
                  Our goal is to build itself as a leading global branding and digital marketing
                  firm that uses AI to help companies succeed in the digital age.
                </p>
                <ul>
                  <li>
                    In our ideal future, data analytics and artificial intelligence will inform more
                    intelligent marketing choices.
                  </li>
                  <li>Getting lost platforms let brands engage with their audience more deeply.</li>
                  <li>
                    World-class marketing techniques are available to companies of all sizes,
                    enhancing their performance.
                  </li>
                  <li>
                    Innovative digital campaigns are the result of the seamless fusion of creativity
                    and technology.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* 5. FINAL CTA */}
        <section className="about-cta">
          <div className="about-cta-icons" aria-hidden="true">
            {["fa-code", "fa-bullhorn", "fa-palette", "fa-camera", "fa-chart-line", "fa-users"].map((icon) => (
              <i key={icon} className={`fa-solid ${icon}`}></i>
            ))}
          </div>
          <div className="container animate-on-scroll">
            <SectionTitle size="large">Ready to <Accent>Grow?</Accent></SectionTitle>
            <p style={{ maxWidth: "600px", margin: "0 auto 30px", fontSize: "1.1rem" }}>
              At Promopact, we provide companies with intelligent digital solutions that boost their
              visibility and growth. Our data-driven approach guarantees significant outcomes in
              everything from creative branding to strategic marketing. With our help, grow your
              brand and succeed in the digital sphere!
            </p>
            <Link href="/contact-us" className="about-btn">
              Work With Us
            </Link>
          </div>
        </section>
      </main>
      <RevealOnScroll
        selector=".animate-on-scroll, .about-grid-item, .about-feature-text, .about-feature-img, .about-mission-wrap"
        activeClasses={["is-visible"]}
        threshold={0.15}
        once
      />
    </>
  );
}
