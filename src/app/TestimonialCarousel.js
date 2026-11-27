"use client";

import { useEffect, useRef, useState } from "react";

const rotationDelay = 4500;
const maxVisibleReviews = 3;

function getLeadingIndex(track) {
  const [first, second] = track.children;
  if (!second) return 0;

  const step = second.offsetLeft - first.offsetLeft;
  return step ? Math.max(0, Math.round(track.scrollLeft / step)) : 0;
}

function scrollToReview(track, index, behavior = "auto") {
  const card = track.children[index];
  if (card) track.scrollTo({ left: card.offsetLeft, behavior });
}

export default function TestimonialCarousel({ testimonials }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoEnabled, setAutoEnabled] = useState(true);
  const [allowsMotion, setAllowsMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const total = testimonials.length;
  const canRotate = total > 1;
  const reviews = canRotate ? [...testimonials, ...testimonials.slice(0, maxVisibleReviews)] : testimonials;
  useEffect(() => {
    const track = trackRef.current;
    let settleTimer;

    function settleReview() {
      const index = getLeadingIndex(track);
      const reviewIndex = total ? index % total : 0;
      setActiveIndex(reviewIndex);

      // Reset after landing on a repeated card so the wrap stays seamless.
      if (canRotate && index >= total) {
        scrollToReview(track, reviewIndex, "instant");
      }
    }

    function scheduleSettle() {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settleReview, 150);
    }

    const resizeObserver = new ResizeObserver(scheduleSettle);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.45);
    }, { threshold: 0.45 });
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setAllowsMotion(!motionPreference.matches);

    resizeObserver.observe(track);
    intersectionObserver.observe(track);
    motionPreference.addEventListener("change", updateMotionPreference);
    track.addEventListener("scroll", scheduleSettle, { passive: true });
    updateMotionPreference();
    settleReview();

    return () => {
      window.clearTimeout(settleTimer);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionPreference.removeEventListener("change", updateMotionPreference);
      track.removeEventListener("scroll", scheduleSettle);
    };
  }, [canRotate, total]);

  const rotating = canRotate && allowsMotion && autoEnabled && inView && !hovered && !focused;

  useEffect(() => {
    if (!rotating) return;

    const track = trackRef.current;
    const timer = window.setInterval(() => {
      if (!document.hidden) scrollToReview(track, getLeadingIndex(track) + 1);
    }, rotationDelay);

    return () => window.clearInterval(timer);
  }, [rotating]);

  return (
    <div
      className="testimonial-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div
        className="testimonial-track"
        id="testimonial-track"
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Client review cards"
        style={{ "--review-count": Math.max(1, total) }}
        onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        {reviews.map(({ quote, name }, index) => {
          const repeated = index >= total;

          return (
            <figure
              className="testimonial-card"
              key={`${repeated ? "repeat" : "review"}-${name}-${quote}`}
              aria-hidden={repeated || undefined}
            >
              <span className="testimonial-quote-mark" aria-hidden="true">“</span>
              <blockquote className="testimonial-copy">{quote}</blockquote>
              <figcaption>{name}</figcaption>
            </figure>
          );
        })}
      </div>

      {canRotate && (
        <div className="testimonial-controls">
          <button
            className="testimonial-autoplay-toggle"
            type="button"
            aria-controls="testimonial-track"
            onClick={() => setAutoEnabled((enabled) => !enabled)}
          >
            {autoEnabled ? "Pause slides" : "Resume slides"}
          </button>
          <span className="sr-only" role="status" aria-live={rotating ? "off" : "polite"}>
            {activeIndex + 1} of {total} reviews
          </span>
        </div>
      )}
    </div>
  );
}
