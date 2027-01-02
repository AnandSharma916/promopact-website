import type { CSSProperties } from "react";
import Link from "next/link";
import { StartProject } from "@/components/StartProject";
import { LOCATIONS, type Location } from "@/lib/locations";

export function LocationGrid({ region }: { region: Location["region"] }) {
  const locations = LOCATIONS.filter((l) => l.region === region);
  // The last card fills whatever is left of the final row, at each column count.
  const left = (columns: number) => columns - (locations.length % columns);
  const spans = { "--left-5": left(5), "--left-3": left(3), "--left-2": left(2) } as CSSProperties;

  return (
    <ul className="ma-grid ma-locations" style={spans}>
      {locations.map((l) => (
        <li key={l.slug}>
          <Link href={`/market-area/${l.slug}`} className="ma-card" prefetch={false}>
            <h3>{l.name}</h3>
            <p>{l.areas.slice(0, 3).join(", ")}</p>
          </Link>
        </li>
      ))}
      <li className="ma-more">
        <StartProject className="ma-card">
          <i className="fa-solid fa-map-location-dot" aria-hidden="true"></i>
          <span>
            <strong>Somewhere else?</strong> Tell us your city
          </span>
        </StartProject>
      </li>
    </ul>
  );
}
