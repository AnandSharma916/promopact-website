import { PUNCH_LINES } from "@/lib/punchLines";
import { Accent } from "./SectionTitle";
import styles from "./PunchLine.module.css";

/** A bold line with a short thought below it, to give a page a pause between two sections. */
export function PunchLine({ page }: { page: keyof typeof PUNCH_LINES }) {
  const { line, accent, thought } = PUNCH_LINES[page];
  return (
    <div className={styles.band}>
      <p className={styles.line}>
        {line} <Accent>{accent}</Accent>
      </p>
      <p className={styles.thought}>{thought}</p>
    </div>
  );
}
