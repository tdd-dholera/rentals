"use client";

import { useEffect, useRef, useState } from "react";
import { useEnquiryForm } from "./EnquiryActions";
import NavigationLinks from "./NavigationLinks";
import { Icon } from "./SiteIcons";

const desktopNavigation = "(min-width: 761px)";

export default function MobileNavigation({ page }) {
  const openEnquiryForm = useEnquiryForm();
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const navigationRef = useRef(null);
  const menuToggleRef = useRef(null);
  const aboutToggleRef = useRef(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setAboutOpen(false);
  };

  useEffect(() => {
    if (!menuOpen && !aboutOpen) return;

    const desktop = window.matchMedia(desktopNavigation);
    const handleOutsidePress = (event) => {
      if (!navigationRef.current?.contains(event.target)) closeMenu();
    };

    document.addEventListener("pointerdown", handleOutsidePress);
    desktop.addEventListener("change", closeMenu);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePress);
      desktop.removeEventListener("change", closeMenu);
    };
  }, [menuOpen, aboutOpen]);

  const handleKeyDown = (event) => {
    if (event.key !== "Escape") return;

    if (aboutOpen && event.target !== menuToggleRef.current) {
      setAboutOpen(false);
      aboutToggleRef.current?.focus();
    } else if (menuOpen) {
      closeMenu();
      menuToggleRef.current?.focus();
    }
  };

  return (
    <div
      className="site-navigation"
      ref={navigationRef}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <button
        className="nav-menu-toggle"
        type="button"
        ref={menuToggleRef}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
      >
        {menuOpen ? <Icon name="close" /> : <span className="nav-hamburger" aria-hidden="true" />}
      </button>
      <nav className="nav-panel" id="primary-navigation" aria-label="Primary navigation" data-open={menuOpen}>
        <NavigationLinks
          page={page}
          aboutOpen={aboutOpen}
          aboutToggleRef={aboutToggleRef}
          onToggleAbout={() => setAboutOpen(!aboutOpen)}
          onSelect={closeMenu}
        />
        <button
          className="nav-cta cursor-pointer"
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => {
            openEnquiryForm(menuOpen ? menuToggleRef.current : event.currentTarget);
            closeMenu();
          }}
        >
          Explore Rentals <Icon name="arrow" />
        </button>
      </nav>
    </div>
  );
}
