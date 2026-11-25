"use client";

import { useState } from "react";
import Image from "next/image";
import abcdBuildingImage from "@/assets/abcd-building.webp";
import airportDholeraImage from "@/assets/airport-dholera.webp";
import expresswayDholeraImage from "@/assets/expressway-dholera.webp";
import renewDholeraImage from "@/assets/renew-dholera.webp";
import tataGateDholeraImage from "@/assets/tata-gate-dholera.webp";

const chapters = [
  {
    number: "01",
    title: "ABCD Building",
    image: abcdBuildingImage,
    alt: "Exterior of the ABCD Building in Dholera",
    description: "Explore the planning behind Dholera Smart City, including its designated residential, commercial and industrial zones.",
  },
  {
    number: "02",
    title: "Dholera International Airport",
    image: airportDholeraImage,
    alt: "View of the Dholera International Airport development",
    description: "See how Dholera International Airport fits into the region's long-term plans for air connectivity.",
  },
  {
    number: "03",
    title: "Ahmedabad Dholera Expressway",
    image: expresswayDholeraImage,
    alt: "Aerial view of the Ahmedabad Dholera Expressway",
    description: "The Ahmedabad Dholera Expressway is a key road link between Ahmedabad and Dholera, connecting the region to a major business centre.",
  },
  {
    number: "04",
    title: "ReNew Power",
    image: renewDholeraImage,
    alt: "View of the ReNew development in Dholera",
    description: "ReNew Power offers a look at the role of clean energy in Dholera's industrial development.",
  },
  {
    number: "05",
    title: "Tata Semiconductor",
    image: tataGateDholeraImage,
    alt: "Entrance to the Tata facility in Dholera",
    description: "Tata's semiconductor project is part of Dholera's plans to attract advanced manufacturing and grow its industrial base.",
  },
];

const chapterCount = String(chapters.length).padStart(2, "0");

export default function WhyDholeraSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const chapter = chapters[activeIndex];

  return (
    <section className="section why-section" id="why-dholera" aria-labelledby="why-dholera-title">
      <div className="shell">
        <div className="why-heading-row">
          <div className="section-heading">
            <h1 id="why-dholera-title" className="section-title">Why Dholera?</h1>
            <span aria-hidden="true" />
          </div>
          <p>Explore the planning, infrastructure and business drivers shaping Dholera's long-term growth potential.</p>
        </div>

        <div className="why-chapter-layout">
          <div className="why-chapter-nav" role="group" aria-label="Why Dholera chapters">
            {chapters.map(({ number, title }, index) => (
              <button
                type="button"
                key={number}
                aria-label={number + ", " + title}
                aria-pressed={index === activeIndex}
                aria-controls="why-chapter-caption"
                onClick={() => setActiveIndex(index)}
              >
                {number}
              </button>
            ))}
          </div>

          <div className="why-chapter-image">
            <Image
              key={chapter.number}
              src={chapter.image}
              alt={chapter.alt}
              fill
              sizes="(max-width: 548px) calc(100vw - 28px), (max-width: 760px) 520px, (max-width: 1300px) 40vw, 520px"
            />
            <div className="why-image-meta" aria-hidden="true">
              <span>{chapter.number} / {chapterCount}</span>
              <p>{chapter.title}</p>
            </div>
          </div>

          <div className="why-chapter-caption" id="why-chapter-caption" aria-live="polite" aria-atomic="true">
            <p className="why-chapter-count" aria-hidden="true"><strong>{chapter.number}</strong> / {chapterCount}</p>
            <h3>{chapter.title}</h3>
            <p className="why-chapter-description">{chapter.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
