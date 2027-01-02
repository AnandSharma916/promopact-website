import styles from "./ReviewTrack.module.css";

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
    <div className={styles.window}>
      <div className={styles.track}>
        {[...REVIEWS, ...REVIEWS].map((review, i) => (
          <figure key={i} className={styles.card} aria-hidden={i >= REVIEWS.length || undefined}>
            <i className="fa-solid fa-quote-left" aria-hidden="true"></i>
            <blockquote>{review.quote}</blockquote>
            <figcaption>
              <span aria-hidden="true">{review.initials}</span>
              <span>{review.name}</span>
              <span className={styles.stars} role="img" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
