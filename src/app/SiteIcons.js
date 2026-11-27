import Image from "next/image";
import { useId } from "react";
import logoImage from "@/assets/logo.png";
import logoWhiteImage from "@/assets/logo-white.png";

export function Brand({ inverse = false, priority = true }) {
  return (
    <a className="brand" href="/" aria-label="Rental In Dholera home">
      <Image className="brand-logo" src={inverse ? logoWhiteImage : logoImage} alt="Rentals in Dholera" priority={priority} />
    </a>
  );
}

export function Icon({ name }) {
  const instagramGradientId = useId();
  const paths = {
    plot: <><path d="M12 14s4-3.3 4-7a4 4 0 1 0-8 0c0 3.7 4 7 4 7Z"/><circle cx="12" cy="7" r="1.25"/><path d="m7.5 13-4.5 3 4.5 3 4.5-3 4.5 3 4.5-3-4.5-3"/></>,
    villa: <><path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    income: <><path d="M4 19V9M10 19V5M16 19v-8M22 19H2"/><path d="m15 6 3-3 3 3M18 3v7"/></>,
    document: <><path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h7M9 16h7"/></>,
    team: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c0-4 2-7 6-7s6 3 6 7M15 14c3 0 5 2 5 5"/></>,
    shieldCheck: <><path d="M12 22s8-3 8-9V5c-3 0-5.5-1-8-3-2.5 2-5 3-8 3v8c0 6 8 9 8 9Z"/><path d="m8.5 12 2.5 2.5 4.5-4.5"/></>,
    hardHat: <><path d="M3 16v-2a9 9 0 0 1 6-8.5M21 16v-2a9 9 0 0 0-6-8.5M9 11V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6"/><path d="M3 16c-1 0-2 .6-2 1.5 0 1.5 5 2.5 11 2.5s11-1 11-2.5c0-.9-1-1.5-2-1.5"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m6.6 10-3.6 2 9 5 9-5-3.6-2M6.6 14l-3.6 2 9 5 9-5-3.6-2"/></>,
    sprout: <><path d="M12 21v-7m-5 7h10M12 14C5 14 3 10 3 5c5 0 9 2 9 9Zm0 0c0-7 4-9 9-9 0 5-2 9-9 9Z"/></>,
    cpu: <><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></>,
    plane: <path d="M21 3c-1-1-2.5-.5-4 1l-4 4-8-2-2 2 6 4-3 3H3l-1 2 4 1 1 4 2-1v-3l3-3 4 6 2-2-2-8 4-4c1.5-1.5 2-3 1-4Z"/>,
    road: <path d="M7 3h10l4 18H3L7 3Zm5 1v3m0 4v2m0 4v3"/>,
    droplet: <path d="M12 2C9 6 5 10 5 15a7 7 0 0 0 14 0c0-5-4-9-7-13Z"/>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
    train: <><rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 18l-2 3m10-3 2 3M8.5 14.5h.01m7 0h.01"/></>,
    ship: <><path d="M12 3v4M7 11V7h10v4M5 17l-2-4 9-3 9 3-2 4M12 10v7"/><path d="M2 20c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/></>,
    buildings: <><path d="M2 21h20M4 21V11h4m0 10V3h8v18m0-12h4v12M11 7h2m-2 4h2m-2 4h2"/></>,
    hotel: <><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 6h.01M15 6h.01M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 22v-4h4v4"/></>,
    utensils: <><path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v19M20 22V3c-3 1-5 4-5 8v3h5"/></>,
    hospital: <><path d="M8 21H4V10h4m8 11h4V10h-4M8 21V3h8v18H8Zm2-12h4m-2-2v4m-1 10v-5h2v5"/></>,
    graduationCap: <><path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 4 9 4 12 0v-5m4-2v7"/></>,
    flame: <path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-6-11 0 4-2 5-4 7-1 1-2 2-2 4 0 2 1 3 2 4-2 0-4-2-4-4 0 4 3 7 7 7Z"/>,
    conversation: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4.1-1L3 20.5l1.5-5.2a8.5 8.5 0 1 1 16.5-3.8Z"/><path d="M8 11.5h.01m4.5 0h.01m4.5 0h.01"/></>,
    handshake: <><path d="m2 12 4-7 3 2-4 7-3-2Zm20 0-4-7-3 2 4 7 3-2ZM8.5 7.5l2-.5m5.5 1.5-3.2-1.6a2 2 0 0 0-2.3.4L8.3 9.5a1.5 1.5 0 0 0 2.1 2.1l1.3-1.2 5.4 4.6a1.5 1.5 0 0 1-1.9 2.3L12 14.7m5 .3 2-1.5M5 13.5l2 1.6m7 1.3.5.5a1.4 1.4 0 0 1-1.7 2.2l-.8-.6m.4.4a1.4 1.4 0 0 1-2.2 1.5l-3.4-3.2a1.4 1.4 0 0 1 1.9-2l3.7 3.7Z"/></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/></>,
    key: <><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M15 8l3 3M17 6l2 2"/></>,
    compare: <><path d="M4 7h12M13 4l3 3-3 3M20 17H8M11 14l-3 3 3 3"/></>,
    visit: <><path d="M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z"/><circle cx="12" cy="9" r="2"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    chat: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4.1-1L3 20.5l1.5-5.2a8.5 8.5 0 1 1 16.5-3.8Z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    whatsapp: (
      <>
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M9.3 7.4c.3 0 .5 0 .7.4l1 2.2c.1.2 0 .4-.2.6l-.6.7c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.5 2.3.2.1.4.1.5-.1l.8-1c.2-.2.4-.2.6-.1l2 1c.3.1.4.2.4.4 0 .5-.3 1.4-.8 1.8-.6.5-1.4.6-2.3.4-1.4-.3-2.8-1-4-2.1-1.6-1.5-2.6-3.2-2.6-4.6 0-.8.4-1.6.9-2.1.3-.3.6-.3 1.1-.3Z"
        />
      </>
    ),
    instagramOutline: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92Z"/>,
    instagram: (
      <>
        <defs>
          <radialGradient id={instagramGradientId} cx="28%" cy="100%" r="105%">
            <stop stopColor="#FFDC80" />
            <stop offset="40%" stopColor="#F77737" />
            <stop offset="68%" stopColor="#E1306C" />
            <stop offset="100%" stopColor="#833AB4" />
          </radialGradient>
        </defs>
        <rect x="1" y="1" width="22" height="22" rx="6" fill={`url(#${instagramGradientId})`} stroke="none" />
        <g stroke="#fff" strokeWidth="1.6">
          <rect x="5.5" y="5.5" width="13" height="13" rx="4" />
          <circle cx="12" cy="12" r="3" />
          <circle cx="16" cy="8" r="0.9" fill="#fff" stroke="none" />
        </g>
      </>
    ),
  };

  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

