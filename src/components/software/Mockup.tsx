import type { CSSProperties, ReactNode } from "react";
import { ChatDemo } from "./ChatDemo";
import styles from "./mockups.module.css";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.window}>
      <div className={styles.bar}>
        <span></span>
        <span></span>
        <span></span>
        <em>{title}</em>
      </div>
      {children}
    </div>
  );
}

function Crm() {
  const columns = [
    { name: "New", deals: ["Website enquiry", "Ad campaign lead"] },
    { name: "Proposal", deals: ["Interior project", "Annual contract"] },
    { name: "Won", deals: ["Branding package"] },
  ];
  return (
    <Window title="Sales pipeline">
      <div className={styles.board}>
        {columns.map((column, c) => (
          <div key={column.name} className={styles.column}>
            <b>{column.name}</b>
            {column.deals.map((deal, i) => (
              <div key={deal} className={styles.deal} style={delay(0.3 + c * 0.2 + i * 0.15)}>
                {deal}
                <i style={{ width: `${40 + c * 25}%` }}></i>
              </div>
            ))}
          </div>
        ))}
        <div className={styles.movingDeal}>
          <i className="fa-solid fa-user" aria-hidden="true"></i> Hot lead
        </div>
      </div>
      <div className={styles.toast}>
        <i className="fa-solid fa-trophy" aria-hidden="true"></i> Deal won!
      </div>
    </Window>
  );
}

function Erp() {
  const modules = [
    ["fa-boxes-stacked", "Stock"],
    ["fa-cart-shopping", "Purchase"],
    ["fa-gears", "Production"],
    ["fa-receipt", "Billing"],
    ["fa-scale-balanced", "Accounts"],
    ["fa-truck-fast", "Dispatch"],
  ];
  const position = (i: number) => {
    const angle = (i * Math.PI) / 3 - Math.PI / 2;
    return { x: (50 + 38 * Math.cos(angle)).toFixed(2), y: (50 + 38 * Math.sin(angle)).toFixed(2) };
  };
  return (
    <div className={styles.hub}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="38" />
        {modules.map(([icon], i) => (
          <line key={icon} x1="50" y1="50" x2={position(i).x} y2={position(i).y} />
        ))}
      </svg>
      <div className={styles.core}>
        <i className="fa-solid fa-cubes" aria-hidden="true"></i>ERP
      </div>
      {modules.map(([icon, name], i) => (
        <div
          key={name}
          className={styles.node}
          style={{ left: `${position(i).x}%`, top: `${position(i).y}%`, ...delay(i * 0.5) }}
        >
          <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
          {name}
        </div>
      ))}
    </div>
  );
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className={styles.phone}>
      <div className={styles.notch}></div>
      {children}
    </div>
  );
}

function WhatsApp() {
  const messages: [string, string][] = [
    ["in", "Hi, is my order ready?"],
    ["out", "Namaste! 🙏 Your order is packed and leaves today."],
    ["out", "📦 Tap to track your delivery"],
    ["in", "Great, that was quick! 😍"],
    ["out", "Happy to help! 💚"],
  ];
  return (
    <Phone>
      <div className={styles.waHead}>
        <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> Your Business
      </div>
      <div className={styles.waBody}>
        {messages.map(([side, text], i) => (
          <p
            key={text}
            className={side === "in" ? styles.waIn : styles.waOut}
            style={delay(0.6 + i * 1.1)}
          >
            {text}
            {side === "out" && <i className="fa-solid fa-check-double" aria-hidden="true"></i>}
          </p>
        ))}
      </div>
    </Phone>
  );
}

function Hrms() {
  const people = ["Aarav", "Diya", "Kabir", "Meera"];
  const off = new Set(["1-3", "3-1"]);
  return (
    <Window title="This week">
      <div className={styles.sheet}>
        {people.map((name, row) => (
          <div key={name} className={styles.sheetRow}>
            <span className={styles.avatar}>{name[0]}</span>
            <b>{name}</b>
            {["M", "T", "W", "T", "F"].map((day, col) => (
              <span
                key={col}
                className={off.has(`${row}-${col}`) ? `${styles.day} ${styles.leave}` : styles.day}
                style={delay(0.4 + row * 0.15 + col * 0.12)}
              >
                {day}
              </span>
            ))}
          </div>
        ))}
        <div className={styles.payroll}>
          <span>
            <i className="fa-solid fa-indian-rupee-sign" aria-hidden="true"></i> Payroll
          </span>
          <div>
            <i></i>
          </div>
        </div>
      </div>
      <div className={styles.toast}>
        <i className="fa-solid fa-circle-check" aria-hidden="true"></i> Payslips sent
      </div>
    </Window>
  );
}

function MobileApp() {
  const screens = [
    ["fa-bag-shopping", "Shop", "New arrivals for you"],
    ["fa-calendar-check", "Book", "Pick a slot in seconds"],
    ["fa-gift", "Rewards", "Offers made for you"],
  ];
  return (
    <Phone>
      <div className={styles.screens}>
        {[...screens, screens[0]].map(([icon, title, text], i) => (
          <div key={i} className={styles.screen}>
            <span className={styles.appIcon}>
              <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
            </span>
            <strong>{title}</strong>
            <small>{text}</small>
            <div className={styles.tiles}>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
            <span className={styles.appButton}>Continue</span>
          </div>
        ))}
      </div>
    </Phone>
  );
}

const MOCKUPS: Record<string, () => ReactNode> = {
  crm: Crm,
  erp: Erp,
  "ai-chatbot": ChatDemo,
  "whatsapp-automation": WhatsApp,
  "hrms-payroll": Hrms,
  "mobile-app": MobileApp,
};

/** Animated illustration of a product, drawn with HTML and CSS. */
export function Mockup({ slug }: { slug: string }) {
  const Illustration = MOCKUPS[slug];
  return <Illustration />;
}
