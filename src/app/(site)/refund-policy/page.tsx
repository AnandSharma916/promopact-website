import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { SectionSpy } from "@/components/SectionSpy";

export const metadata = pageMetadata("/refund-policy");

export default function RefundPolicyPage() {
  return (
    <>
      <PageStyle name="refund-policy" />
      <PageSchema path="/refund-policy" />
      <main>
        <aside>
          <div className="sidebar-nav">
            <h4 className="sidebar-title">Policy Sections</h4>
            <a href="#eligibility" className="sidebar-link active-section">
              Eligibility
            </a>{" "}
            <a href="#cancellation-terms" className="sidebar-link">
              Cancellation Terms
            </a>
            <HelpCard title="Need help?" text="Ask us anything about this policy." />
          </div>
        </aside>
        <article>
          <div className="content-card">
            <div className="title-section">
              <h1>Refund Policy</h1>
              <p className="last-updated">Last updated: October 2023</p>
              <div className="accent-bar gradient-bg"></div>
            </div>
            <div className="legal-content">
              <section id="eligibility">
                <h2 className="gradient-text">Eligibility for Refunds</h2>
                <p>
                  A customer is eligible for a refund only if they claim to cancel the services
                  within 48 hours of payment made OR before company verification is completed.
                </p>
                <div className="callout">
                  Once the company verification process is done, no request to cancel the contract
                  or refund the amount will be entertained.
                </div>
              </section>
              <section id="cancellation-terms">
                <h2 className="gradient-text">Cancellation Terms</h2>
                <ul>
                  <li>
                    <strong>Pre-verification cancellations:</strong> Full refund minus 10%
                    processing fee
                  </li>
                  <li>
                    <strong>Post-verification:</strong> No refunds, revisions only as per service
                    agreement
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </article>
      </main>
      <SectionSpy />
    </>
  );
}
