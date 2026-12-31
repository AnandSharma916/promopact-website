import { HelpCard } from "@/components/HelpCard";
import { PageSchema } from "@/components/JsonLd";
import { PageStyle } from "@/components/PageStyle";
import { pageMetadata } from "@/lib/pages";
import { SectionSpy } from "@/components/SectionSpy";

export const metadata = pageMetadata("/terms-and-condition");

export default function TermsAndConditionPage() {
  return (
    <>
      <PageStyle name="terms-and-condition" />
      <PageSchema path="/terms-and-condition" />
      <main>
        <aside>
          <div className="sidebar-nav">
            <h4 className="sidebar-title">Navigation</h4>
            <a href="#general-terms" className="sidebar-link active-section">
              General Terms
            </a>{" "}
            <a href="#platform-usage" className="sidebar-link">
              Platform Usage
            </a>{" "}
            <a href="#invoice-terms" className="sidebar-link">
              Invoice Terms
            </a>{" "}
            <a href="#liability" className="sidebar-link">
              Liability &amp; Claims
            </a>{" "}
            <a href="#jurisdiction" className="sidebar-link">
              Jurisdiction
            </a>{" "}
            <a href="#project-commitments" className="sidebar-link">
              Project Commitments
            </a>
            <HelpCard title="Need help?" text="Ask us anything about this policy." />
          </div>
        </aside>
        <article>
          <div className="content-card">
            <div className="title-section">
              <h1>Terms &amp; Conditions</h1>
              <p className="last-updated">Last updated: October 2023</p>
              <div className="accent-bar gradient-bg"></div>
            </div>
            <div className="legal-content">
              <section id="general-terms">
                <p>
                  1. In accordance with the Information Technology Act of 2000, its regulations as
                  applicable, and the updated provisions relating to electronic records in other
                  statutes as amended by the Act, this document is an electronic record. No digital
                  or physical signatures are needed for this electronic record, which is created by
                  a computer system.
                </p>
                <p>
                  2. This document is published in compliance with Rule 3 (1) of the Information
                  Technology (Intermediaries guidelines) Rules, 2011, which mandates the publication
                  of the privacy statement, terms of use, and rules and regulations for the use of
                  the domain name{" "}
                  <a
                    href="https://promopact.in/"
                    style={{ color: "var(--brand-pink)", textDecoration: "none" }}
                  >
                    https://promopactmarketing.com/
                  </a>{" "}
                  (the "Website"), as well as the associated mobile site and mobile application
                  (henceforth referred to as the "Platform").
                </p>
                <p>
                  3. The Platform's owner is Promopact Marketing India PVT LTD, a business
                  established under the Companies Act of 1956 with its registered office located at
                  Office No. 1005, 10th Floor, NDM-2 Building, Netaji Subhash Place, Pitampura, New
                  Delhi – 110034, India (henceforth referred to as "Platform Owner," "we," "us," and
                  "our").
                </p>
              </section>
              <section id="platform-usage">
                <p>
                  4. Your use of the Platform, services, and tools is subject to the following terms
                  and conditions ("Terms of Use") applicable to the Platform, including the
                  applicable policies which are incorporated herein by way of reference. You will be
                  subject to the policies, applicable to the Platform, for the transaction if you
                  transact on the Platform. Simply by using the Platform, you agree to the Platform
                  Owner, and these terms and conditions, including the applicable policies, are
                  intended to be legally binding on you, creating binding obligations upon you, with
                  the Platform Owner. These Terms of Use concern your use of our website, goods (if
                  applicable) or services (if applicable) (collectively, "Services"). Any terms and
                  conditions proposed by you above and beyond these Terms of Use, or that conflict
                  with these Terms of Use, are expressly rejected by Platform Owner and shall have
                  no effect, in which case the Platform Owner shall have no obligation to you. These
                  Terms of Use may be amended from time to time in the Platform Owner's discretion
                  and without assigning any reason. It is your responsibility to review these Terms
                  of Use from time to time.
                </p>
                <p>
                  5. In the context of these Terms of Use, "you," "your," or "user" refers to any
                  individual or entity that has consented to use or purchase anything on the
                  Platform.
                </p>
                <div className="callout">
                  6. PLEASE READ THE TERMS OF USE CAREFULLY BEFORE PROCEEDING, AS YOUR ACCESS,
                  BROWSING, OR OTHER USE OF THE PLATFORM INDICATES YOUR AGREEMENT TO ALL THE TERMS
                  AND CONDITIONS UNDER THESE TERMS OF USE.
                </div>
                <p>
                  7. The following Terms of Use apply when using the Platform and/or our services:
                </p>
                <ul>
                  <li>
                    You agree to give us true, accurate, and complete information both during and
                    after registering in order to access and use the Services. You also agree to be
                    accountable for any actions taken using your Platform account.
                  </li>
                  <li>
                    Regarding the accuracy, timeliness, performance, completeness, or suitability of
                    the information and materials provided on this website or through the Services,
                    neither we nor any third parties offer any warranties or guarantees. You
                    understand that these materials and information may contain errors or
                    inaccuracies, and we specifically disclaim all liability for any such errors or
                    inaccuracies to the greatest extent allowed by law.
                  </li>
                  <li>
                    We will not be held responsible in any way for your use of our services or the
                    platform; you do so at your own risk and discretion. You must evaluate the
                    Services on your own and make sure they satisfy your needs.
                  </li>
                  <li>
                    We own and have a license for the Platform's and the Services' contents. You
                    won't be able to claim any title, intellectual property rights, or interest in
                    its contents.
                  </li>
                  <li>
                    You understand that using the Platform and/or the Services without authorization
                    could result in legal action against you.
                  </li>
                  <li>You commit to paying us the fees related to using the services.</li>
                  <li>
                    You agree not to use the Platform and/or Services for any purpose that is
                    prohibited, unlawful, or illegal.
                  </li>
                  <li>
                    You acknowledge that there may be links to other third-party websites on this
                    website.
                  </li>
                  <li>
                    You are aware that when you start a transaction, you are signing a binding
                    agreement with the platform owner.
                  </li>
                  <li>
                    You agree to indemnify and hold harmless Platform Owner and its affiliates from
                    any third-party claims resulting from your violation of these terms.
                  </li>
                  <li>Force majeure events may excuse delay in performance.</li>
                </ul>
              </section>
              <div className="divider"></div>
              <section id="invoice-terms">
                <h2 className="gradient-text">Invoice Terms</h2>
                <p>This Invoice is subject to the following terms and conditions:</p>
                <p>1. "Company" means "Promopact Marketing India Private Limited".</p>
                <p>2. "Advertiser" means the person or entity wishing to advertise.</p>
                <p>3. Rates mentioned are applicable for this transaction alone.</p>
                <p>4. All advertising material must be legally authorized and lawful.</p>
                <p>5. The Company reserves the right to reject any Advertisement.</p>
                <p>
                  6. The Company is not responsible for errors or omissions in supplied information.
                </p>
                <p>7. The Company may modify Advertisements if necessary.</p>
                <p>
                  8. Artwork/source code used in preparation remains the property of the Company.
                </p>
              </section>
              <div className="divider"></div>
              <section id="liability">
                <h2 className="gradient-text">Liability &amp; Claims</h2>
                <p>
                  10. Advertiser confirms that they are the owner or authorized user of content
                  products/trademarks they've provided for marketing.
                </p>
                <p>11. Notification of change in ownership is required in writing.</p>
                <p>12. Advertiser agrees to indemnify the Company against infringement claims.</p>
                <p>13. Advertiser is responsible for protecting their own IP.</p>
                <p>14. Company is not liable for incidental or consequential damages.</p>
                <p>
                  15. Refund requests for cancellations must be made in writing within 48hrs of
                  payment or before contract verification.
                </p>
                <p>16. Terms and Condition apply and prevail in case of conflict.</p>
              </section>
              <div className="divider"></div>
              <section id="jurisdiction">
                <h2 className="gradient-text">Jurisdiction</h2>
                <p>
                  The courts in Delhi and New Delhi will have exclusive jurisdiction over any
                  disputes.
                </p>
              </section>
              <div className="divider"></div>
              <section id="project-commitments">
                <h2 className="gradient-text">Project Commitments and Delivery Timelines</h2>
                <h3>Development Timelines:</h3>
                <ul>
                  <li>
                    <strong>Standard Projects:</strong> Maximum 45 days from verification and client
                    asset submission.
                  </li>
                  <li>
                    <strong>Customized Projects:</strong> Deadlines shared in writing
                    post-requirement analysis.
                  </li>
                </ul>
                <h3>Campaign Objective &amp; Target Benchmark:</h3>
                <ul>
                  <li>
                    Promopact Marketing India Private Limited ("Company") shall execute
                    industry-standard strategies aimed at achieving a target performance benchmark
                    of ranking up to 75% of mutually approved target keywords on Google’s first page
                    (Positions 1–10) within approximately 45 to 60 business days from the date the
                    optimized website goes live and is indexed. The Client expressly acknowledges
                    that Google Search is a third-party platform governed by proprietary,
                    continuously evolving ranking algorithms. Accordingly, the figures and timelines
                    stated represent good-faith campaign targets and commercial estimates, and not a
                    legally binding guarantee or warranty of specific search engine positions,
                    organic traffic, or lead volumes. In the event the target benchmark is not
                    achieved within the estimated timeline despite the Company fulfilling all
                    conditions, the Client’s sole and exclusive remedy shall be continued
                    optimization and campaign management by the company at zero additional service
                    fee for up to three (3) additional Months (or until the target benchmark is met,
                    whichever occurs earlier). Under no circumstances shall non-achievement of
                    search engine rankings entitle the Client to a monetary refund, fee reversal, or
                    set-off against earned fees.
                  </li>
                  <li>
                    <strong>Website &amp; AI Modeling Packages:</strong> No enquiry commitments
                    provided.
                  </li>
                  <li>
                    <strong>Enquiry Commitments:</strong> Available only via separate enquiry
                    packages (purchased additionally).
                  </li>
                </ul>
                <div className="callout">
                  <strong>Payment Terms Enforcement:</strong> Services will be stopped immediately
                  if proper payment terms are not followed. No further work continues until the
                  payments are cleared.
                </div>
                <h3>Delay Liability Clause:</h3>
                <p>If delivery delays occur due to either party's fault:</p>
                <ul>
                  <li>
                    <strong>Promopact responsible:</strong> Pays additional server/hosting costs
                    incurred.
                  </li>
                  <li>
                    <strong>Client responsible:</strong> Will be liable to pay the server fee of
                    ₹1000/month till the extended timeline.
                  </li>
                </ul>
                <h3>Client Obligations for Timely Delivery:</h3>
                <ul>
                  <li>Submit all assets/approvals within 24 hours of request.</li>
                  <li>Clear milestone payments before phase progression.</li>
                  <li>Respond to revision requests within 24 hours.</li>
                </ul>
              </section>
            </div>
          </div>
        </article>
      </main>
      <SectionSpy sections="section, #liability" />
    </>
  );
}
