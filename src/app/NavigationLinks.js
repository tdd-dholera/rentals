"use client";

import Link from "next/link";

export default function NavigationLinks({ page, onSelect }) {
  return (
    <ul className="nav-links">
      <li>
        <Link className="nav-tab" href="/" aria-current={page === "rentals" ? "page" : undefined} onClick={onSelect}>
          Home
        </Link>
      </li>
      <li>
        <Link
          className="nav-tab nav-about-link"
          href="/dholera#dholera-hero"
          aria-current={page === "dholera" ? "page" : undefined}
          onClick={onSelect}
        >
          About Dholera
        </Link>
      </li>
    </ul>
  );
}
