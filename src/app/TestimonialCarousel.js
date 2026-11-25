"use client";

import Image from "next/image";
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
  const progress = (
    <span className="testimonial-progress" aria-hidden="true">
      <span style={{ width: `${((activeIndex + 1) / Math.max(1, total)) * 100}%` }} />
    </span>
  );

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
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className="testimonial-track"
        id="testimonial-track"
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Client review cards"
        style={{ "--review-count": Math.max(1, total) }}
      >
        {reviews.map(({ quote, name, photo, generatedPortrait }, index) => {
          const repeated = index >= total;

          return (
            <figure
              className="testimonial-card"
              key={`${repeated ? "repeat" : "review"}-${name}-${quote}`}
              aria-hidden={repeated || undefined}
            >
              {photo ? (
                <div className="testimonial-photo">
                  <Image
                    src={photo}
                    alt=""
                    fill
                    sizes="(max-width: 699px) calc(100vw - 40px), (max-width: 899px) calc(50vw - 30px), (max-width: 1080px) calc((100vw - 80px) / 3), 334px"
                  />
                </div>
              ) : (
                <div className="testimonial-photo testimonial-initials" aria-hidden="true">
                  <span>
                    {name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
                  </span>
                </div>
              )}
              <blockquote className="testimonial-copy">{quote}</blockquote>
              <figcaption>
                <span>{name}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {canRotate && (
        <div className="testimonial-progress-row">
          {allowsMotion ? (
            <button
              className="testimonial-progress-toggle"
              type="button"
              aria-label={autoEnabled ? "Pause automatic reviews" : "Resume automatic reviews"}
              aria-controls="testimonial-track"
              onClick={() => setAutoEnabled((enabled) => !enabled)}
            >
              {progress}
            </button>
          ) : progress}
          <span className="sr-only" role="status" aria-live={rotating ? "off" : "polite"}>
            {activeIndex + 1} of {total} reviews
          </span>
        </div>
      )}
    </div>
  );
}
