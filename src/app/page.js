import Image, { getImageProps } from "next/image";
import Link from "next/link";
import ProcessSection from "./ProcessSection";
import EnquiryActions from "./EnquiryActions";
import TestimonialCarousel from "./TestimonialCarousel";
import WhyChooseUs from "./WhyChooseUs";
import originalHeroImage from "@/assets/home-page.webp";
import desktopHeroImage from "@/assets/home-page-villa-hero.webp";
import mobileHeroImage from "@/assets/home-page-villa-hero-mobile.webp";
import SiteNavigation from "./SiteNavigation";
import SiteFooter from "./SiteFooter";
import { Icon } from "./SiteIcons";
import aboutImage from "@/assets/property-consultation-editorial.webp";
import ranjanPortrait from "@/assets/testimonial-ranjan.webp";
import anjanaPortrait from "@/assets/testimonial-anjana.webp";
import generatedTestimonialPortrait from "@/assets/testimonial-editorial-portrait.webp";

const testimonials = [
  {
    quote: "Rentals In Dholera helped us understand the property options and rental possibilities before making our decision.",
    name: "Ranjan",
    photo: ranjanPortrait,
  },
  {
    quote: "Through Rentals In Dholera I am getting Rental Income from my Dholera residential plot",
    name: "Anjana",
    photo: anjanaPortrait,
  },
  {
    quote: "I wanted to understand Dholera and rental opportunities before investing. Rentals In Dholera helped me gain valuable insights into the market, explore potential rental opportunities, and make a more informed investment decision.",
    name: "Aakash",
    photo: generatedTestimonialPortrait,
    generatedPortrait: true,
  },
];

const faqs = [
  {
    question: "How can one earn rental income in Dholera?",
    answer: "One can build a villa or other suitable rental property on a plot in Dholera and rent it out to potential tenants, including workers, professionals, employees, and others.",
  },
  {
    question: "Does Rentals In Dholera provide villa construction support?",
    answer: "Yes, Rentals In Dholera provides villa construction support for their plots.",
  },
  {
    question: "What types of properties can be rented in Dholera?",
    answer: "Residential villas, furnished homes, fabricated homes, and other suitable properties for living can be rented in Dholera, depending on location and demand.",
  },
  {
    question: "Does Rentals In Dholera help property owners find tenants?",
    answer: "Yes, Rental In Dholera provides rental assistance by helping promote properties and connect owners with potential tenants.",
  },
  {
    question: "Is rental income guaranteed in Dholera?",
    answer: "No. Rental income is not guaranteed. Returns depend on tenant demand, rental rates, occupancy, property costs and market conditions.",
  },
];

function SectionHeading({ id, eyebrow, title, light = false }) {
  return (
    <div className={`section-heading${light ? " light" : ""}`}>
      {eyebrow ? <p>{eyebrow}</p> : null}
      <h1 id={id} className="section-title">{title}</h1>
      <span aria-hidden="true" />
    </div>
  );
}

const title = "Earn Rental Income from Your Dholera Plot | Rentals In Dholera";
const description = "Turn your Dholera plot into a rental property opportunity. Get expert support with plot selection, villa construction, and rental assistance.";

export const metadata = {
  title,
  description,
  keywords: [
    "Rental income in Dholera",
    "Dholera plot investment",
    "Dholera rental property",
    "Villa construction in Dholera",
    "Rental property in Dholera",
    "Dholera property investment",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    images: [{ url: originalHeroImage.src, alt: "Rental property planning in Dholera" }],
  },
};

export default function Home() {
  const heroImageOptions = {
    alt: "Concept illustration of a villa for rental property planning in Dholera",
    className: "hero-image",
    fill: true,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  };
  const { props: desktopHero } = getImageProps({ ...heroImageOptions, src: desktopHeroImage });
  const { props: mobileHero } = getImageProps({ ...heroImageOptions, src: mobileHeroImage });

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main id="top">
      <SiteNavigation page="rentals" />

      <section className="hero" aria-labelledby="hero-title">
        <picture className="hero-scene">
          <source media="(max-width: 760px)" srcSet={mobileHero.srcSet} sizes={mobileHero.sizes} />
          <img {...desktopHero} />
        </picture>
        <div className="hero-content shell">
          <div className="hero-copy">
            <h1 id="hero-title" className="text-balance">Earn Rental Income from Your Dholera Plot</h1>
            <p className="hero-description">Choose your plot, build your villa, and explore rental opportunities with our expert support.</p>
            <EnquiryActions
              primaryAction={
                <Link className="button button-main" href="/dholera">
                  Explore Now <Icon name="arrow" />
                </Link>
              }
            />
          </div>
        </div>
      </section>

      <section className="about-section about-intro" id="about" aria-labelledby="about-heading">
        <div className="shell about-intro-grid">
          <div className="about-intro-copy">
            <p className="about-intro-label">WHO WE ARE</p>
            <h1 id="about-heading" className="section-title">Making property investment simple in Dholera</h1>
            <p>At Rental In Dholera, we help people turn their plots into rental property opportunities. From choosing the right plot to building a villa and finding potential tenants, we support you at every step. We make property investment easier and help you explore the rental potential of your property.</p>
          </div>
          <Image
            className="about-intro-image"
            src={aboutImage}
            alt="Illustration of a property advisor reviewing a floor plan with a couple"
            sizes="(min-width: 1344px) 674px, (min-width: 800px) calc(53vw - 35px), (min-width: 680px) 640px, calc(100vw - 40px)"
          />
        </div>
      </section>

      <ProcessSection />

      <WhyChooseUs />

      <section className="section testimonials-section" id="testimonials" aria-labelledby="testimonials-heading">
        <div className="shell">
          <SectionHeading id="testimonials-heading" eyebrow="TESTIMONIALS" title="What our clients say" light />
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
        <div className="shell">
          <SectionHeading id="faq-heading" title="FAQs" />
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question}>
                <summary>
                  <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>{faq.question}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}
