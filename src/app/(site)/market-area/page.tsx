import { PunchLine } from "@/components/PunchLine";
import { Accent, SectionTitle } from "@/components/SectionTitle";
import { StartProject } from "@/components/StartProject";
import { PageSchema } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/pages";
import { LocationGrid } from "@/components/LocationGrid";
import { LocationArt } from "@/components/LocationArt";
import { PageStyle } from "@/components/PageStyle";

export const metadata = pageMetadata("/market-area");

export default function MarketAreaPage() {
  return (
    <main className="ma-page">
      <PageSchema path="/market-area" />
      <PageStyle name="market-area" />
      <section className="ma-hero">
        <div className="ma-wrap ma-split">
          <div>
          <h1>
            <span className="ma-gradient">AI modeling</span> by location
          </h1>
          <p>
            From our New Delhi office we handle Google AI modeling, websites, social media and ads
            for businesses in India and abroad. Choose your location to see what we offer there.
          </p>
          </div>
          <LocationArt places={["New Delhi", "Dubai", "London", "Singapore"]} />
        </div>
      </section>
      <PunchLine page="marketArea" />
      <section className="ma-section">
        <div className="ma-wrap">
          <SectionTitle><Accent>India</Accent></SectionTitle>
          <LocationGrid region="India" />
        </div>
      </section>
      <section className="ma-section ma-tint">
        <div className="ma-wrap">
          <SectionTitle><Accent>International</Accent></SectionTitle>
          <LocationGrid region="International" />
        </div>
      </section>
      <section className="ma-section">
        <div className="ma-wrap">
          <div className="ma-cta">
            <div>
              <SectionTitle dark>Your location is <Accent>not listed?</Accent></SectionTitle>
              <p>Tell us where your customers are and what you want to promote.</p>
            </div>
            <div className="ma-cta-actions">
              <StartProject>Contact us</StartProject>
              <a href="https://wa.me/919211990110" target="_blank" rel="noopener">
                <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
