"use client";

import { useState } from "react";
import Image from "next/image";
import choosePlotImage from "@/assets/Choose-Plot.webp";
import villaImage from "@/assets/villa .webp";
import earnRentalImage from "@/assets/rental-income.webp";

const steps = [
  {
    number: "01",
    label: "Buy a Plot",
    description: "We help you find the right plot based on your budget and rental goals",
    image: choosePlotImage,
    imageAlt: "Aerial view of marked plots beside a divided road",
  },
  {
    number: "02",
    label: "Build your villa",
    description: "Get Expert guidance on planning and building a rental ready villa",
    image: villaImage,
    imageAlt: "Two-storey villa with a balcony and landscaped entrance",
  },
  {
    number: "03",
    label: "Earn Rental Income",
    description: "We help you find tenants and generate rental income",
    image: earnRentalImage,
    imageAlt: "Hands holding rupee notes beside a model house and a rental income bag",
  },
];

function MobileJourney() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <ol className="process-journey" role="list">
      {steps.map((step, index) => {
        const expanded = index === activeIndex;
        const panelId = `process-journey-panel-${step.number}`;

        return (
          <li className="process-journey-step" key={step.number}>
            <h3>
              <button
                className="process-journey-button"
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                aria-disabled={expanded ? true : undefined}
                onClick={() => setActiveIndex(index)}
              >
                <span className="process-journey-number" aria-hidden="true">{step.number}</span>
                <span className="process-journey-title">
                  <span className="process-journey-label">{step.label}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </button>
            </h3>
            <div className="process-journey-panel" id={panelId} hidden={!expanded}>
              <div className="process-image">
                <Image src={step.image} alt={step.imageAlt} fill sizes="min(calc(100vw - 84px), 564px)" />
              </div>
              <p>{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function ProcessSection() {
  return (
    <section className="section process-section" id="start" aria-labelledby="process-title">
      <div className="shell">
        <div className="process-heading">
          <div className="section-heading light">
            <h1 id="process-title" className="section-title">Start your rental income today</h1>
            <p className="mt-3! mb-0! text-base! tracking-normal! normal-case!">in 3 easy steps</p>
            <span aria-hidden="true" />
          </div>
        </div>

        <MobileJourney />

        <div className="process-grid" id="process-track">
          {steps.map((step, index) => (
            <article className="process-card" key={step.number}>
              <div className="process-image">
                <Image src={step.image} alt={step.imageAlt} fill sizes="33vw" />
                <span className="process-number" aria-hidden="true">{step.number}</span>
              </div>
              <div className="process-card-body">
                <h3 className="m-0!">{step.label}</h3>
                <p className="mt-2 text-[length:var(--body-copy-size)] leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 ? (
                <span className="process-connector" aria-hidden="true">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
