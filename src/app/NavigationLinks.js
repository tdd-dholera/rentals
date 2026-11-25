"use client";

import Link from "next/link";
import { Icon } from "./SiteIcons";

const dholeraSections = [
  { href: "/dholera#why-dholera", label: "Dholera Smart City Overview", icon: "buildings" },
  { href: "/dholera#major-developments", label: "Major Developments", icon: "layers" },
];

export default function NavigationLinks({ page, aboutOpen, aboutToggleRef, onToggleAbout, onSelect }) {
  return (
    <ul className="nav-links">
      <li>
        <Link className="nav-tab" href="/" aria-current={page === "rentals" ? "page" : undefined} onClick={onSelect}>
          Home
        </Link>
      </li>
      <li className="nav-about">
        <button
          className="nav-tab nav-about-toggle"
          type="button"
          ref={aboutToggleRef}
          aria-expanded={aboutOpen}
          aria-controls="nav-dholera-sections"
          data-current={page === "dholera"}
          onClick={onToggleAbout}
        >
          About Dholera
          <span className="nav-chevron" aria-hidden="true" />
        </button>
        <ul className="nav-section-links" id="nav-dholera-sections" hidden={!aboutOpen}>
          {dholeraSections.map(({ href, label, icon }) => (
            <li key={href}>
              <Link className="nav-tab" href={href} onClick={onSelect}>
                <span className="nav-section-icon"><Icon name={icon} /></span>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </li>
    </ul>
  );
}
