"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./SectionTitle.module.css";

type TitleProps = {
  children: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  size?: "large" | "small";
  /** For titles on a dark background. */
  dark?: boolean;
  /** The page's own class, for spacing and alignment. */
  className?: string;
  style?: CSSProperties;
};

/** Section heading shared by all pages. Wrap its key words in <Accent>. */
export function SectionTitle({ children, as: Tag = "h2", id, size, dark, className, style }: TitleProps) {
  const classes = [styles.title, size && styles[size], dark && styles.dark, className];
  return (
    <Tag id={id} className={classes.filter(Boolean).join(" ")} style={style}>
      {children}
    </Tag>
  );
}

/** Brand-coloured words with a brush stroke that is drawn when they scroll into view. */
export function Accent({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDrawn(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={drawn ? `${styles.accent} ${styles.drawn}` : styles.accent}>
      {children}
    </span>
  );
}
