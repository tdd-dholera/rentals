"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./SiteIcons";

const whatsappMessage =
  "Hello, I would like to know more about property investment and rental opportunities in Dholera.";

const contactLinks = [
  {
    label: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/rentals_in_dholera/",
    newTab: true,
  },
  {
    label: "WhatsApp",
    icon: "whatsapp",
    href: `https://wa.me/918448094508?text=${encodeURIComponent(whatsappMessage)}`,
    newTab: true,
  },
  {
    label: "Call",
    icon: "phone",
    href: "tel:+918448094508",
  },
];

export default function FloatingHelp() {
  const [isOpen, setIsOpen] = useState(false);
  const contactRef = useRef(null);
  const toggleRef = useRef(null);
  const linksId = useId();

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsidePointer(event) {
      if (!contactRef.current?.contains(event.target)) setIsOpen(false);
    }

    function handleEscape(event) {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      if (contactRef.current?.contains(document.activeElement)) {
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointer);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <nav className="floating-contact" aria-label="Quick contact" ref={contactRef}>
      <button
        className="floating-contact-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls={linksId}
        ref={toggleRef}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="floating-contact-toggle-label">{isOpen ? "Close" : "Ask Us"}</span>
        <span className="floating-contact-toggle-icon">
          <Icon name={isOpen ? "close" : "chat"} />
        </span>
      </button>

      <ul className="floating-contact-links" id={linksId} hidden={!isOpen}>
        {contactLinks.map(({ label, icon, href, newTab }) => (
          <li key={label}>
            <a
              href={href}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noreferrer" : undefined}
              aria-label={newTab ? `${label} (opens in a new tab)` : "Call Rentals in Dholera"}
            >
              <span className="floating-contact-label">{label}</span>
              <span className="floating-contact-icon" data-icon={icon}>
                <Icon name={icon} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
