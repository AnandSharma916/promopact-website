import styles from "./LocationArt.module.css";

/** A turning globe with place names around it, for the location page heroes. */
export function LocationArt({ places }: { places: string[] }) {
  return (
    <div className={styles.art} aria-hidden="true">
      <svg viewBox="0 0 300 300" className={styles.globe}>
        <defs>
          <linearGradient id="globe-fill" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#E22468" />
            <stop offset="1" stopColor="#812287" />
          </linearGradient>
        </defs>
        <circle cx="150" cy="150" r="146" className={styles.orbit} />
        <circle cx="150" cy="150" r="104" fill="url(#globe-fill)" />
        <g fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5">
          <path d="M46 150h208M60 98h180M60 202h180M150 46v208" />
          <ellipse cx="150" cy="150" rx="42" ry="104" />
          <ellipse cx="150" cy="150" rx="80" ry="104" />
        </g>
      </svg>
      {places.slice(0, 4).map((place) => (
        <span key={place} className={styles.place}>
          <i className="fa-solid fa-location-dot"></i> {place}
        </span>
      ))}
    </div>
  );
}
