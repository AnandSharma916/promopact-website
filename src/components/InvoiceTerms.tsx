export function InvoiceTerms() {
  return (
    <>
      <div className="invoice terms-page">
        <div className="title terms-title">
          This Proforma Invoice is being offered to you, the Advertiser, subject to the following
          terms and conditions:
        </div>
        <div className="terms-grid">
          {/* Left Column: Sections 1, 2, 3, 4 */}
          <div className="terms-column">
            {/* 1. Invoice Terms */}
            <div className="terms-section">
              <div className="section-badge">1. Invoice Terms</div>
              <ul className="terms-list">
                <li>
                  <strong>"Company"</strong> means "Promopact Marketing India Private Limited".
                </li>
                <li>
                  <strong>"Advertiser"</strong> means the person or entity wishing to advertise.
                </li>
                <li>Rates mentioned are applicable for this transaction alone.</li>
                <li>All advertising material must be legally authorized and lawful.</li>
                <li>The Company reserves the right to reject any Advertisement.</li>
                <li>
                  The Company is not responsible for errors or omissions in supplied information.
                </li>
                <li>The Company may modify Advertisements if necessary.</li>
                <li>
                  Artwork/source code used in preparation remains the property of the Company.
                </li>
              </ul>
            </div>
            {/* 2. Liability & Claims */}
            <div className="terms-section">
              <div className="section-badge">2. Liability &amp; Claims</div>
              <ul className="terms-list">
                <li>
                  Advertiser confirms that they are the owner or authorized user of content
                  products/trademarks they've provided for marketing.
                </li>
                <li>Notification of change in ownership is required in writing.</li>
                <li>Advertiser agrees to indemnify the Company against infringement claims.</li>
                <li>Advertiser is responsible for protecting their own IP.</li>
                <li>Company is not liable for incidental or consequential damages.</li>
                <li>
                  Refund requests for cancellations must be made in writing within 48hrs of payment
                  or before contract verification.
                </li>
                <li>Terms and Condition apply and prevail in case of conflict.</li>
              </ul>
            </div>
            {/* 3. Delay Liability Clause */}
            <div className="terms-section">
              <div className="section-badge">3. Delay Liability Clause</div>
              <p style={{ margin: "2px 0 3px 0" }}>
                If delivery delays occur due to either party's fault:
              </p>
              <ul className="sub-list" style={{ marginBottom: "0" }}>
                <li>
                  <strong>Promopact responsible:</strong> Pays additional server/hosting costs
                  incurred.
                </li>
                <li>
                  <strong>Client responsible:</strong> Will be liable to pay the server fee of
                  ₹1000/month till the extended timeline.
                </li>
              </ul>
            </div>
            {/* 4. Jurisdiction */}
            <div className="terms-section jurisdiction-section">
              <div className="section-badge">4. Jurisdiction</div>
              <p className="jurisdiction-text">
                The courts in Delhi and New Delhi will have exclusive jurisdiction over any
                disputes.
              </p>
            </div>
          </div>
          {/* Right Column: Section 5 */}
          <div className="terms-column">
            {/* 5. Project Commitments */}
            <div className="terms-section">
              <div className="section-badge">5. Project Commitments &amp; Timelines</div>
              <div className="sub-block">
                <span className="sub-title">Development Timelines:</span>
                <ul className="sub-list">
                  <li>
                    <strong>Standard Projects:</strong> Maximum 45 days from verification and client
                    asset submission.
                  </li>
                  <li>
                    <strong>Customized Projects:</strong> Deadlines shared in writing
                    post-requirement analysis.
                  </li>
                </ul>
              </div>
              <div className="sub-block">
                <span className="sub-title">Campaign Objective &amp; Target Benchmark:</span>
                <ul className="sub-list">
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
              </div>
              <div className="sub-block payment-alert" style={{ marginTop: "5px" }}>
                <span className="sub-title" style={{ color: "#b71c1c" }}>
                  Payment Terms Enforcement:
                </span>
                <p style={{ margin: "2px 0 0 0" }}>
                  Services will be <strong>stopped immediately</strong> if proper payment terms are
                  not followed. No further work continues until the payments are cleared.
                </p>
              </div>
              <div
                className="sub-block"
                style={{ marginTop: "6px", borderTop: "1px dashed #e0e0e0", paddingTop: "5px" }}
              >
                <span className="sub-title">Client Obligations for Timely Delivery:</span>
                <ul className="sub-list" style={{ marginBottom: "0" }}>
                  <li>Submit all assets/approvals within 24 hours of request.</li>
                  <li>Clear milestone payments before phase progression.</li>
                  <li>Respond to revision requests within 24 hours.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Signatures */}
        <div className="terms-sign-block">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td
                  style={{
                    width: "100%",
                    padding: "5px 14px",
                    textAlign: "center",
                    verticalAlign: "middle",
                  }}
                >
                  <p
                    style={{
                      margin: "0",
                      fontSize: "8.5px",
                      color: "#6b7280",
                      fontStyle: "italic",
                      lineHeight: "1.4",
                    }}
                  >
                    * This is a computer-generated digital invoice and does not require a physical
                    signature or company stamp.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
