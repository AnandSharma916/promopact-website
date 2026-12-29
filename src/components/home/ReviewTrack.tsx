const REVIEWS = [
  {
    initials: "RK",
    name: "Radhika Kushwaha",
    quote: "I recently worked on a comprehensive digital marketing campaign with them, and I couldn’t be more impressed with entire process. Good work ‘Team prompact’! Highly recommended!!!",
  },
  {
    initials: "NR",
    name: "Nisha Roy",
    quote: "Their storytelling and branding approach helped us connect with the right audience and build real trust.",
  },
  {
    initials: "AV",
    name: "Amit Verma",
    quote: "What sets Promopact apart is their clarity, transparency, and results-focused mindset.",
  },
  {
    initials: "RS",
    name: "Ritik Sharma",
    quote: "Their team is highly professional, creative, and dedicated to delivering results. They helped elevate our brand through effective SEO, social media strategies, and targeted campaigns. Highly recommended for anyone looking for impactful digital marketing solutions!",
  },
];

/** Client reviews, rendered twice so the slider can loop seamlessly. */
export function ReviewTrack() {
  return (
    <div
      className="arch-reviews-track"
      id="reviewTrack"
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        alignItems: "stretch",
      }}
    >
      {[...REVIEWS, ...REVIEWS].map((review, i) => (
        <div
          key={i}
          className="arch-review-card"
          style={{ display: "flex", flexDirection: "column", minHeight: "300px" }}
        >
          <div className="arch-stars">★★★★★</div>
          <p className="arch-quote" style={{ flexGrow: 1 }}>
            &quot;{review.quote}&quot;
          </p>
          <div className="arch-user" style={{ marginTop: "auto", paddingTop: "15px" }}>
            <div className="arch-avatar">{review.initials}</div>
            <div>
              <strong>{review.name}</strong>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
