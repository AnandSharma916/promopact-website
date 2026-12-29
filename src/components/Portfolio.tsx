"use client";

import {
  createContext,
  use,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  SOCIAL_CLIENTS,
  WEBSITE_CLIENTS,
  type ClientCategory,
  type ClientProject,
} from "@/lib/clients";
import { DeviceMockup } from "./DeviceMockup";
import mockup from "./DeviceMockup.module.css";

type Filter = ClientCategory | "all";
type Variant = "web" | "social";

const PROJECTS: Record<Variant, ClientProject[]> = {
  web: WEBSITE_CLIENTS,
  social: SOCIAL_CLIENTS,
};

const FADE_MS = 200;

/** How many projects each portfolio shows before "View more". */
const LIMIT: Record<Variant, number> = { web: 6, social: Infinity };

const PortfolioContext = createContext<{
  variant: Variant;
  filter: Filter;
  setFilter: (filter: Filter) => void;
}>({ variant: "web", filter: "all", setFilter: () => {} });

export function PortfolioProvider({ variant, children }: { variant: Variant; children: ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  return <PortfolioContext value={{ variant, filter, setFilter }}>{children}</PortfolioContext>;
}

export function PortfolioFilter({ category, children }: { category: Filter; children: ReactNode }) {
  const { filter, setFilter } = use(PortfolioContext);
  return (
    <button
      className={filter === category ? "filter-btn active" : "filter-btn"}
      onClick={() => setFilter(category)}
    >
      {children}
    </button>
  );
}

function ProjectCard({ project }: { project: ClientProject }) {
  const content = (
    <>
      <DeviceMockup project={project} />
      <span className="project-tag">{project.industry}</span>
      <h3 className="project-title">{project.name}</h3>
      <p className="project-desc">{project.desc}</p>
    </>
  );
  if (!project.url) {
    return (
      <div className="project-card" style={{ cursor: "default" }}>
        {content}
      </div>
    );
  }
  return (
    <a
      className="project-card"
      href={project.url}
      target="_blank"
      rel="noopener"
      style={{ display: "block", color: "inherit", textDecoration: "none" }}
    >
      {content}
    </a>
  );
}

export function PortfolioGrid() {
  const { variant, filter } = use(PortfolioContext);
  // The grid fades out, swaps its cards, then fades back in.
  const [shown, setShown] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (filter === shown) return;
    const timer = setTimeout(() => {
      setShown(filter);
      setOpen(false);
    }, FADE_MS);
    return () => clearTimeout(timer);
  }, [filter, shown]);

  const projects = PROJECTS[variant].filter(
    (project) => shown === "all" || project.category === shown,
  );
  const limit = LIMIT[variant];
  const long = projects.length > limit;

  const toggle = () => {
    // Closing removes the cards above the button, so go back to where the portfolio starts.
    if (open) grid.current?.scrollIntoView({ block: "start" });
    setOpen(!open);
  };

  return (
    <>
      <div
        ref={grid}
        className={`portfolio-grid ${mockup.grid} ${long ? mockup.long : ""}`}
        id="portfolio-grid"
        style={{ opacity: filter === shown ? 1 : 0, scrollMarginTop: "90px" }}
      >
        {(open ? projects : projects.slice(0, limit)).map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
      {long && (
        <button
          type="button"
          className={mockup.more}
          aria-expanded={open}
          aria-controls="portfolio-grid"
          onClick={toggle}
        >
          {open ? "View less" : `View more (${projects.length - limit})`}
        </button>
      )}
    </>
  );
}
