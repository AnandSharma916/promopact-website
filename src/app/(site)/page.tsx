import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { ClientSearch } from "@/components/ClientSearch";
import { PageStyle } from "@/components/PageStyle";
import { SiteSlideshow } from "@/components/SiteSlideshow";
import { WorkSlideshow } from "@/components/WorkSlideshow";
import { BrandTrack } from "@/components/home/BrandTrack";
import { ClientLogos } from "@/components/home/ClientLogos";
import { AdReel } from "@/components/home/AdReel";
import { Hero } from "@/components/home/Hero";
import { HomeEffects } from "@/components/home/HomeEffects";
import { ReviewTrack } from "@/components/home/ReviewTrack";
import { SearchDive } from "@/components/home/SearchDive";
import { clientSite } from "@/lib/clients";
import { pageMetadata } from "@/lib/pages";
import { RANKINGS, TRAFFIC } from "@/lib/seo";
import { SERVICE_WORK } from "@/lib/serviceWork";
import { SERVICES } from "@/lib/services";
import Link from "next/link";

const X_GUARD = RANKINGS.find((client) => client.name === "X-Guard PPFilm")!;
const MEDIPLUS = TRAFFIC.find((report) => report.name === "Mediplus India")!;

/** Real client work and results behind each promise. The figures come from lib/seo. */
const PROMISES = [
  {
    title: "Committed to Your Growth",
    icon: "fa-solid fa-handshake",
    image: "/img/social-work/x-guard-1.webp",
    alt: "Social media post we designed for X-Guard PPF",
    position: "top",
    client: X_GUARD.name,
    text: `${X_GUARD.before} to ${X_GUARD.after} of ${X_GUARD.tracked} tracked keywords on page 1 of Google, from Aug–Sep to December 2026.`,
  },
  {
    title: "Focused on Results",
    icon: "fa-solid fa-chart-line",
    image: `/img/seo/${MEDIPLUS.file}.webp`,
    alt: "Google Analytics report for Mediplus India",
    position: "left top",
    client: MEDIPLUS.name,
    text: `${MEDIPLUS.users} active users and ${MEDIPLUS.organic} visits from organic search. Google Analytics, ${MEDIPLUS.period}.`,
  },
  {
    title: "Our Promise to You",
    icon: "fa-solid fa-heart",
    image: "/img/packaging/rikaya-box-dark-brown.webp",
    alt: "Rikaya hair colour box in dark brown",
    position: "50% 75%",
    client: "Rikaya Care",
    text: "One team for the packaging, online store, social media and ads.",
  },
];

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <HomeEffects>
      <div className="intro-overlay">
        <div className="typing-container">
          <span className="typing-text"></span>
        </div>
      </div>
      <Hero />
      <PageStyle name="home" />
      <PageStyle name="home-refresh" />
      {/* Demonstration Text */}
      {/* 1. Right-to-Left Marquee */}
      <div className="marquee rtl">
        <div className="marquee-content rtl-content">
          {/* Content is duplicated to ensure a seamless loop */}
          <span className="marquee-item">
            WEBSITE DESIGN • AI MODELING • SOCIAL MEDIA OPTIMIZATION • YOUTUBE PROMOTIONS • META
            &amp; GOOGLE ADVERTISEMENT • BRAND DESIGNING &amp; DEVELOPMENT • NEWSPAPER ADVERTISEMENT
            • INFLUENCER MARKETING •{" "}
          </span>{" "}
          <span className="marquee-item">
            WEBSITE DESIGN • AI MODELING • SOCIAL MEDIA OPTIMIZATION • YOUTUBE PROMOTIONS • META
            &amp; GOOGLE ADVERTISEMENT • BRAND DESIGNING &amp; DEVELOPMENT • NEWSPAPER ADVERTISEMENT
            • INFLUENCER MARKETING •{" "}
          </span>
        </div>
      </div>
      {/* 2. Left-to-Right Marquee */}
      <div className="marquee ltr">
        <div className="marquee-content ltr-content">
          {/* Content is duplicated to ensure a seamless loop */}
          <span className="marquee-item">
            WEBSITE DESIGN • AI MODELING • SOCIAL MEDIA OPTIMIZATION • YOUTUBE PROMOTIONS • META
            &amp; GOOGLE ADVERTISEMENT • BRAND DESIGNING &amp; DEVELOPMENT • NEWSPAPER ADVERTISEMENT
            • INFLUENCER MARKETING •{" "}
          </span>{" "}
          <span className="marquee-item">
            WEBSITE DESIGN • AI MODELING • SOCIAL MEDIA OPTIMIZATION • YOUTUBE PROMOTIONS • META
            &amp; GOOGLE ADVERTISEMENT • BRAND DESIGNING &amp; DEVELOPMENT • NEWSPAPER ADVERTISEMENT
            • INFLUENCER MARKETING •{" "}
          </span>
        </div>
      </div>
      <SearchDive />
      <div className="bg-glow"></div>
      <section className="reveal-container" id="revealSection">
        <div className="content-side">
          <span className="rev-item tagline"> Promopact Marketing</span>
          <h2>
            <span className="rev-item" style={{ display: "block" }}>
              {" "}
              Supercharged with
            </span>{" "}
            <span className="rev-item" style={{ display: "block", color: "var(--brand-pink)" }}>
              Innovation!
            </span>
          </h2>
          <p className="rev-item">
            Technology isn’t an option anymore—it’s the backbone of success!
          </p>
          <div className="rev-item">
            <Link href="/contact-us" className="btn-brand">
              Get Started
            </Link>
          </div>
        </div>
        <div className="image-side" id="revealImage">
          <AdReel />
        </div>
      </section>
      <section className="services-section" id="services">
        <div className="horizontal-container" id="horizontal-scroll">
          <div className="services-header" id="main-header">
            <h2>
              Exclusive{" "}
              <br />
              Services
            </h2>
            <p>
              We are experts in a broad range of IT services designed{" "}
              <br />
              to meet the needs of companies in various sectors
            </p>
          </div>
          <div className="service-card">
            <Link
              href="/website-development"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <SiteSlideshow
                sites={["Jyoti Equipments", "Light-Hut", "Kinny", "Autologic Industries"].map(clientSite)}
              />
              <div className="card-content">
                <h3>WEBSITE DEVELOPMENT</h3>
                <p>Promopact Marketing India Pvt Ltd provides full-service web design...</p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/shopify-development"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <SiteSlideshow sites={["Jain Abhushan Bhandar", "Rikaya Care"].map(clientSite)} />
              <div className="card-content">
                <h3>Shopify Development</h3>
                <p>
                  Shopify stores designed, built and looked after for you, from the first product
                  upload to payments and shipping.
                </p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/social-media"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <WorkSlideshow slides={SERVICE_WORK.social} />
              <div className="card-content">
                <h3>Social Media</h3>
                <p>
                  Your brand is worthy of more than just posts; it also deserves community,
                  conversions, and discussions...
                </p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/influencer-marketing"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <WorkSlideshow slides={SERVICE_WORK.influencer} />
              <div className="card-content">
                <h3>Influencer Marketing</h3>
                <p>
                  Collaborate with top influencers to amplify your brand’s message and connect with
                  your target audience authentically.
                </p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/google-ai-modeling"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <ClientSearch card />
              <div className="card-content">
                <h3>Google Ai Modeling</h3>
                <p>
                  Get found by nearby customers with AI-powered local search, accurate listings and
                  location-based content.
                </p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/ads-management"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <WorkSlideshow slides={SERVICE_WORK.ads} />
              <div className="card-content">
                <h3>Performance Marketing</h3>
                <p>
                  Maximize ROI with data-driven ads on Meta (Facebook, Instagram) and Google,
                  ensuring high reach and impact.
                </p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/youtube-management"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <WorkSlideshow slides={SERVICE_WORK.youtube} />
              <div className="card-content">
                <h3>Youtube Management</h3>
                <p>
                  Boost your brand visibility with targeted YouTube campaigns that drive engagement
                  and conversions.
                </p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/brand-kit-designing"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <WorkSlideshow slides={SERVICE_WORK.brand} />
              <div className="card-content">
                <h3>Brand Kit Designing</h3>
                <p>Your brand is the visual language of your company, not just a logo...</p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/awards-celebrity-management"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <WorkSlideshow slides={SERVICE_WORK.awards} />
              <div className="card-content">
                <h3>Awards/ Celebrity Management</h3>
                <p>
                  We at Promopact Marketing do more than just oversee events; we design
                  experiences...
                </p>
              </div>
            </Link>
          </div>
          <div className="service-card">
            <Link
              href="/product-shoot"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <WorkSlideshow slides={SERVICE_WORK.product} />
              <div className="card-content">
                <h3>Product Shoot</h3>
                <p>Your product should have a narrative that engages, motivates, and converts...</p>
              </div>
            </Link>
          </div>
        </div>
        <div className="scroll-progress">
          <div className="progress-bar" id="p-bar"></div>
        </div>
      </section>
      <div id="sonicPinSection">
        <div id="sonicTraveler">
          <img loading="lazy" src="/img/opt/bban.webp" alt="Promopact Banner" />
          <div id="heroContent"></div>
        </div>
        <div id="interfacePanel">
          <div className="left-side">
            <div className="grid-header">
              <SectionTitle>Our <Accent>Vision</Accent></SectionTitle>
            </div>
            <div className="grid-layout">
              <div id="sonicLandingZone"></div>
              <div className="vision-links">
                {[SERVICES[0], SERVICES[2], SERVICES[3]].map(({ href, label, icon }) => (
                  <Link key={href} href={href}>
                    <i className={icon} aria-hidden="true"></i> {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="right-side" id="detailsScrollArea">
            <div className="details-wrapper" id="detailsContent">
              <span className="tag">Marketing Excellence</span>
              <h3>Promopact Marketing India Pvt Ltd</h3>
              <p>
                A leading marketing firm focused on assisting companies in reaching their
                objectives, established with a love for creativity and innovation. We specialize in
                a broad range of services focused on expanding the reach and impact of your brand,
                all built on a foundation of excellence and client satisfaction.
              </p>
              <p>
                Our team of seasoned experts puts out endless effort to provide solutions that are
                tailored to your particular requirements. We use modern tools and innovative
                insights to guarantee your success, from SEO techniques that promote organic growth
                to social media campaigns that captivate consumers.
              </p>
              <h4 style={{ fontFamily: "'Oswald'", textTransform: "uppercase", marginTop: "40px" }}>
                Why Partner With Us
              </h4>
              <ul className="feature-list">
                <li>Data-driven strategies that deliver measurable and sustainable results.</li>
                <li>Creativity combined with performance-focused marketing to maximize ROI.</li>
                <li>
                  Collaborative approach to understand goals, challenges, and market dynamics.
                </li>
                <li>Transparency, communication, and long-term partnerships.</li>
                <li>Strong digital identities for both startups and enterprises.</li>
                <li>Continuous optimization and market analysis to stay ahead.</li>
                <li>Scalable and flexible solutions designed to grow alongside your business.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <section className="branding-experience">
        <div className="be-content-overlay">
          <h2 className="be-main-title">
            Branding is
            <br />
            <span className="be-dynamic-box">
              <span className="be-word-list" id="be-rotator">
                <span className="be-rotating-word">Storytelling</span>{" "}
                <span className="be-rotating-word">Trust</span>{" "}
                <span className="be-rotating-word">Experience</span>{" "}
                <span className="be-rotating-word">Identity</span>{" "}
                <span className="be-rotating-word">Loyalty</span>{" "}
                <span className="be-rotating-word">Value</span>{" "}
                <span className="be-rotating-word">Connection</span>{" "}
                <span className="be-rotating-word">Promise</span>{" "}
                <span className="be-rotating-word">Impact</span>{" "}
                <span className="be-rotating-word">Innovation</span>
              </span>
            </span>
          </h2>
          <span className="be-tagline">Creating Human Connections</span>
        </div>
        <div className="be-scene-stage">
          {/* Row 1: social media */}
          <div className="be-row">
            <BrandTrack name="social" />
          </div>
          {/* Row 2: websites */}
          <div className="be-row">
            <BrandTrack name="websites" reverse />
          </div>
          {/* Row 3: SEO team */}
          <div className="be-row">
            <BrandTrack name="seo" />
          </div>
        </div>
      </section>
      <PunchLine page="home" />
      <div className="arch-section-container">
        {/* HEADER */}
        <section className="arch-header-layout arch-gsap-reveal" id="arch-header">
          <div className="arch-content">
            <span className="arch-tagline"> Promopact Marketing</span>
            <h2 className="arch-main-title">
              Committed to Your
              <br />
              <span style={{ color: "var(--arch-pink)" }}>Growth.</span>
            </h2>
            <p className="arch-description">
              At Promopact Marketing, client success is our top priority. We stay ahead of digital
              trends, adapt to changing market dynamics, and continuously refine our strategies to
              keep your brand competitive in an ever-evolving digital landscape.
            </p>
          </div>
          <div className="arch-image-stack">
            <img loading="lazy" src="/img/hero/rupika/festive.webp" className="arch-img-primary" alt="Gold and silver jewellery from our client Rupika Store" />{" "}
            <img loading="lazy" src="/img/social-work/rikaya-2.webp" className="arch-img-secondary" alt="Colour Beyond Ordinary, a social media post for our client Rikaya Care" />
          </div>
        </section>
        {/* SERVICES */}
        <section className="arch-grid">
          {PROMISES.map(({ title, icon, image, alt, position, client, text }) => (
            <div key={title} className="arch-card arch-gsap-reveal">
              <img loading="lazy" src={image} alt={alt} style={{ objectPosition: position }} />
              <div className="arch-overlay">
                <div className="arch-icon-box">
                  <i className={icon} aria-hidden="true"></i>
                </div>
                <h3>{title}</h3>
                <p>
                  <strong>{client}:</strong> {text}
                </p>
              </div>
            </div>
          ))}
        </section>
        {/* INFO */}
        <section className="arch-info arch-gsap-reveal">
          <SectionTitle>Strategy-Led <Accent>Creative Solutions</Accent></SectionTitle>
          <ul className="arch-list">
            {SERVICES.map(({ href, label, icon }) => (
              <li key={href}>
                <Link href={href}>
                  <i className={icon} aria-hidden="true"></i> {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <ClientLogos />
        <section className="arch-reviews-container arch-gsap-reveal">
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <SectionTitle>
              What Our <Accent>Clients Say</Accent>
            </SectionTitle>
          </div>
          <ReviewTrack />
        </section>
      </div>
    </HomeEffects>
  );
}
