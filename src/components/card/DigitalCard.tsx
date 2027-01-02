"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { CARD_SERVICES, type CardService } from "@/lib/cardServices";
import { qrCodeUrl, vcardText, type Person } from "@/lib/people";
import { Confetti } from "./Confetti";
import { Modal } from "./Modal";

type ToastType = "success" | "error";
type Toast = { id: number; message: string; type: ToastType; visible: boolean };

const THEME_KEY = "card-theme";
const ADDRESS =
  "Office No.- 1003, 10th Floor, Pearls Business Park, Netaji Subhash Place, New Delhi - 110034";

function useToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = nextId.current++;
    const setVisible = (visible: boolean) =>
      setToasts((list) => list.map((t) => (t.id === id ? { ...t, visible } : t)));

    setToasts((list) => [...list, { id, message, type, visible: false }]);
    // Shown shortly after mounting so the slide-in transition runs.
    setTimeout(() => setVisible(true), 20);
    setTimeout(() => setVisible(false), 3500);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3800);
  }, []);

  return { toasts, showToast };
}

function ContactListItem(props: { href: string; icon: string; title: string; sub?: string }) {
  return (
    <a
      href={props.href}
      target={props.href.startsWith("tel:") ? undefined : "_blank"}
      className="contact-list-item"
    >
      <div className="contact-item-icon">
        <i className={`fas ${props.icon}`}></i>
      </div>
      <div className="contact-item-details">
        <span className="contact-item-title">{props.title}</span>
        {props.sub && <small className="contact-item-sub">{props.sub}</small>}
      </div>
    </a>
  );
}

function ContactList({ person }: { person: Person }) {
  return (
    <div className="contact-list-card">
      <ContactListItem
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${person.email}`}
        icon="fa-envelope"
        title={person.email}
      />
      <ContactListItem
        href={`tel:+${person.phone}`}
        icon="fa-phone"
        title={person.phoneLabel}
        sub="Mobile"
      />
      <ContactListItem href="https://promopact.in/" icon="fa-globe" title="promopact.in" />
      <ContactListItem
        href={`https://maps.google.com/?q=${ADDRESS.replace(/ /g, "+")}`}
        icon="fa-location-dot"
        title={ADDRESS}
        sub="Office Address"
      />
    </div>
  );
}

function Stats({ person }: { person: Person }) {
  const stats = [
    [person.yearsExperience, "Years Exp."],
    ["500+", "Clients"],
    ["100%", "Verified"],
  ];
  return (
    <div className="stats-grid">
      {stats.map(([value, label]) => (
        <div key={label} className="stat-box">
          <span className="stat-number">{value}</span>
          <span className="stat-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function ServiceList({ person }: { person: Person }) {
  const [service, setService] = useState<CardService>(CARD_SERVICES[0]);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const message = `Hi ${person.firstName}, I am interested in ${service.title}. Please provide more details.`;

  return (
    <>
      <div className="service-list">
        {CARD_SERVICES.map((item) => (
          <div key={item.title} className="service-item">
            <div className="service-item-left">
              <i className={`${item.icon} service-icon`}></i>
              <h3 className="service-title">{item.label}</h3>
            </div>
            <button
              className="view-more-btn"
              onClick={() => {
                setService(item);
                setOpen(true);
              }}
            >
              View More
            </button>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={close} className="service-modal-card">
        <div className="service-modal-icon-badge">
          <i className={`${service.icon} service-icon`}></i>
        </div>
        <h3 className="service-modal-title">{service.title}</h3>
        <p className="service-modal-desc">{service.description}</p>
        <a
          href={`https://wa.me/${person.phone}?text=${encodeURIComponent(message)}`}
          target="_blank"
          className="hdr-btn wa-btn service-modal-btn"
        >
          <i className="fab fa-whatsapp"></i> Inquire on WhatsApp
        </a>
      </Modal>
    </>
  );
}

function ThankYou({ person }: { person: Person }) {
  return (
    <div className="thankyou-card">
      <div className="thankyou-icon">
        <i className="fas fa-circle-check"></i>
      </div>
      <h2 className="thankyou-title">THANK YOU!</h2>
      <p className="thankyou-subtitle">Your Enquiry Has Been Submitted Successfully</p>
      <div className="thankyou-desc">
        <p>
          We appreciate you reaching out to <strong>PROMOPACT Marketing India Pvt Ltd</strong>. Our
          team will review your message and get in touch with you shortly.
        </p>
      </div>
      <div className="thankyou-actions">
        <a href={`/${person.slug}`} className="btn-submit btn-home">
          <i className="fas fa-house"></i> Back to Home
        </a>
        <a
          href={`https://wa.me/${person.phone}`}
          target="_blank"
          className="hdr-btn wa-btn thankyou-wa-btn"
        >
          <i className="fab fa-whatsapp"></i> WhatsApp Us Now
        </a>
      </div>
    </div>
  );
}

export type CardView = "profile" | "services" | "thankyou";

export function DigitalCard({ person, view }: { person: Person; view: CardView }) {
  const { toasts, showToast } = useToasts();
  const [dark, setDark] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const closeQr = useCallback(() => setQrOpen(false), []);
  const closePhoto = useCallback(() => setPhotoOpen(false), []);
  const image = (file: string) => `/${person.slug}/img/${file}`;

  useEffect(() => {
    const timer = setTimeout(
      () => showToast(`🎉 Welcome to Visit Profile! - ${person.name}`),
      300,
    );
    return () => clearTimeout(timer);
  }, [person.name, showToast]);

  useEffect(() => {
    // The saved theme is only known in the browser, so it is applied after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (localStorage.getItem(THEME_KEY) === "dark") setDark(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", dark);
  }, [dark]);

  const toggleTheme = () => {
    localStorage.setItem(THEME_KEY, dark ? "light" : "dark");
    showToast(dark ? "Light Mode Activated" : "Dark Mode Activated");
    setDark(!dark);
  };

  const share = async () => {
    const url = window.location.href;
    if (!navigator.share) {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard!");
      return;
    }
    try {
      await navigator.share({
        title: `${person.name} - PROMOPACT Marketing India Pvt Ltd`,
        text: "Check out my Digital Business Card!",
        url,
      });
      showToast("Shared successfully!");
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        showToast("Error sharing card.", "error");
      }
    }
  };

  const saveContact = (e: MouseEvent) => {
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
      // iOS opens the "Add contact" screen directly from a data URI.
      e.preventDefault();
      window.location.href = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcardText(person))}`;
      showToast("📱 Opening Contacts prompt on your iPhone...");
    } else {
      showToast(`📱 Saving ${person.name} to Contacts...`);
    }
  };

  const content: Record<CardView, ReactNode> = {
    profile: <Stats person={person} />,
    services: <ServiceList person={person} />,
    thankyou: <ThankYou person={person} />,
  };
  const company = <strong>PROMOPACT Marketing India Pvt. Ltd.</strong>;

  return (
    <>
      <main className="app-container">
        <header className="card-header">
          <div className="banner">
            <img src={image(person.banner)} alt="PROMOPACT Banner" title="PROMOPACT Marketing Banner" className="banner-bg-img" />
            <button
              id="theme-toggle"
              className="theme-toggle-btn"
              title="Toggle Theme"
              onClick={toggleTheme}
            >
              <i className={dark ? "fas fa-sun" : "fas fa-moon"}></i>
            </button>
          </div>

          <div className="profile-row">
            <div className="profile-pic-wrapper">
              <img
                src={image(person.photo)}
                alt={person.name}
                className="profile-image"
                title="Click to view full photo"
                style={{ cursor: "pointer" }}
                onClick={() => setPhotoOpen(true)}
              />
              <i className="fas fa-check-circle verified-badge"></i>
            </div>
            <div className="header-actions">
              <a href={`tel:+${person.phone}`} className="hdr-btn contact-btn">
                <i className="fas fa-phone"></i> Call Now
              </a>
              <a href={`https://wa.me/${person.phone}`} target="_blank" className="hdr-btn wa-btn">
                <i className="fab fa-whatsapp"></i> WhatsApp
              </a>
              <button
                id="qr-modal-btn"
                className="hdr-btn qr-btn"
                title="Show QR Code"
                onClick={() => setQrOpen(true)}
              >
                <i className="fas fa-qrcode"></i>
              </button>
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-title-row">
              <div className="profile-title-text">
                <h1 className="name">{person.name}</h1>
                <p className="designation">{person.designation}</p>
                <p className="company-sub">
                  <a href="https://promopact.in/" target="_blank" className="company-sub-link">
                    PROMOPACT Marketing India Pvt. Ltd.
                  </a>
                </p>
              </div>
              <a
                href="https://www.behance.net/gallery/252500757/Promopact-Marketing-India-Pvt-Ltd"
                target="_blank"
                className="header-company-profile-btn"
                title="View Company Profile"
              >
                <div
                  className={
                    person.profileLogo
                      ? "company-profile-logo-circle"
                      : "company-profile-logo-circle with-icon"
                  }
                >
                  {person.profileLogo ? (
                    <img
                      src={image(person.profileLogo)}
                      alt="PROMOPACT Logo"
                      title="PROMOPACT Marketing"
                      className="header-profile-logo-img"
                    />
                  ) : (
                    <i className="fas fa-folder-open"></i>
                  )}
                </div>
                <span>Company Profile</span>
              </a>
            </div>
            {view === "profile" && <ContactList person={person} />}
          </div>
        </header>

        <div className="page-content">{content[view]}</div>

        <div className="action-bar">
          <button id="share-card-btn" className="action-bar-btn" onClick={share}>
            <i className="fas fa-share-nodes"></i> Share Card
          </button>
          <a
            href={`/${person.slug}/${person.vcard.file}`}
            download={person.vcard.file}
            className="action-bar-btn save-btn"
            onClick={saveContact}
          >
            <i className="fas fa-download"></i> Save Contact
          </a>
        </div>

        <footer className="footer">
          <p>
            Designed &amp; Developed by{" "}
            {view === "profile" ? (
              <a href="https://promopact.in/" target="_blank" className="footer-company-link">
                {company}
              </a>
            ) : (
              company
            )}
          </p>
        </footer>
      </main>

      <div className="toast-container" role="status">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}${toast.visible ? " show" : ""}`}>
            <i
              className={
                toast.type === "success" ? "fas fa-check-circle" : "fas fa-exclamation-circle"
              }
            ></i>{" "}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
      <Confetti />

      <Modal open={qrOpen} onClose={closeQr} className="qr-modal-content">
        <h3 className="modal-title-text">
          <i className="fas fa-qrcode"></i> Digital Business Card
        </h3>
        <p className="modal-sub-text">Scan with any phone camera to save contact instantly</p>
        <div className="qr-card-display">
          <img loading="lazy" id="card-qr-img" src={qrCodeUrl(person)} alt={`${person.name} Card QR Code`} title="Card QR Code" />
        </div>
        <p className="qr-card-name">{person.name}</p>
        <p className="qr-card-company">PROMOPACT Marketing India Pvt Ltd</p>
      </Modal>

      <Modal open={photoOpen} onClose={closePhoto} closeId="image-modal-close" className="image-modal-content">
        <img loading="lazy" src={image(person.photo)} alt={person.name} title={person.name} className="enlarged-img" />
        <div className="image-modal-caption">
          {person.name} - {person.designation}
        </div>
      </Modal>
    </>
  );
}
