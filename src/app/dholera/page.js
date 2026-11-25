import Image from "next/image";
import Link from "next/link";
import SiteNavigation from "../SiteNavigation";
import SiteFooter from "../SiteFooter";
import { Icon } from "../SiteIcons";
import heroImage from "@/assets/Why-Dholera.webp";
import activationImage from "@/assets/abcd-building.webp";
import airportImage from "@/assets/airport-dholera.webp";
import expresswayImage from "@/assets/expressway-dholera.webp";
import tataImage from "@/assets/tata-gate-dholera.webp";
import solarParkImage from "@/assets/dholera-solar-park.webp";
import railImage from "@/assets/ahmedabad-dholera-rail.webp";
import renewImage from "@/assets/renew-dholera.webp";
import styles from "./DholeraPage.module.css";

const title = "About Dholera Smart City | Rentals in Dholera";
const description =
  "Learn why Dholera is growing, from the Activation Area and Tata semiconductor project to the airport, expressway, rail and solar developments.";
const whatsappMessage = "Hello, I would like to explore rental opportunities in Dholera.";
const whatsappUrl = `https://wa.me/918448094508?text=${encodeURIComponent(whatsappMessage)}`;

export const metadata = {
  title,
  description,
  alternates: { canonical: "/dholera" },
  openGraph: {
    title,
    description,
    url: "/dholera",
    images: [{ url: heroImage.src, alt: "Aerial view of land and roads in Dholera" }],
  },
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "About Dholera", href: metadata.alternates.canonical },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: breadcrumbItems.map(({ name, href }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: new URL(href, "https://www.rentalsindholera.com").href,
  })),
};

const highlights = [
  { icon: "sprout", text: "One of India's first planned greenfield smart cities" },
  { icon: "layers", text: "Government-backed infrastructure" },
  { icon: "cpu", text: "₹91,000 crore investment in Tata’s semiconductor fabrication project" },
  { icon: "buildings", text: "Planned residential and commercial zones" },
  { icon: "team", text: "New employment and business opportunities" },
  { icon: "visit", text: "Long-term property potential depends on location, approvals and demand" },
];

const developments = [
  {
    title: "Dholera Activation Area",
    description: "The first phase of Dholera Smart City covers 22.54 sq km and includes roads, utilities and industrial plots.",
    image: activationImage,
    alt: "The ABCD Building in Dholera's Activation Area",
    icon: "layers",
  },
  {
    title: "Dholera International Airport",
    description: "The airport is designed to serve passengers and cargo, supporting trade and industry in the region.",
    image: airportImage,
    icon: "plane",
    alt: "View of the Dholera International Airport development",
  },
  {
    title: "Ahmedabad–Dholera Expressway",
    description: "The 109 km access-controlled expressway provides a direct road link between Ahmedabad and Dholera.",
    image: expresswayImage,
    icon: "road",
    alt: "Aerial view of the Ahmedabad–Dholera Expressway",
  },
  {
    title: "Tata Semiconductor Project",
    description: "Tata’s chipmaking facility brings advanced manufacturing to Dholera and is expected to create jobs.",
    image: tataImage,
    icon: "cpu",
    alt: "Entrance to Tata’s semiconductor project site in Dholera",
  },
  {
    title: "Dholera Solar Park",
    description: "This large-scale solar development is intended to expand clean power generation in the region.",
    image: solarParkImage,
    alt: "Illustration of solar panel rows across flat terrain in Gujarat",
    icon: "sun",
  },
  {
    title: "Ahmedabad–Dholera Semi High-Speed Rail",
    description: "The Cabinet-approved rail line is designed to connect Ahmedabad with Dholera SIR, the airport and Lothal.",
    image: railImage,
    alt: "Concept illustration of an electric passenger train in the Gujarat countryside",
    icon: "train",
  },
  {
    title: "ReNew Solar Cell Manufacturing",
    description: "ReNew manufactures solar cells and modules in Dholera, adding to India’s domestic clean-energy supply chain.",
    image: renewImage,
    icon: "sprout",
    alt: "View of the ReNew manufacturing site in Dholera",
  },
];

const [activationArea, ...otherDevelopments] = developments;

function DevelopmentCard({ development, featured = false }) {
  const { title, description, image, alt, icon } = development;

  return (
    <article className={featured ? styles.featuredCard : styles.card}>
      <div className={styles.cardMedia}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes={featured
            ? "(min-width: 1200px) 580px, (min-width: 761px) calc(50vw - 20px), min(620px, calc(100vw - 28px))"
            : "(min-width: 1200px) 374px, (min-width: 1024px) calc(33.33vw - 27px), (min-width: 761px) calc(50vw - 31px), (min-width: 375px) min(285px, calc(46vw - 13px)), calc(76vw - 22px)"}
        />
      </div>
      <div className={styles.cardContent}>
        <span className={styles.cardIcon}><Icon name={icon} /></span>
        <div className={styles.cardCopy}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </article>
  );
}

export default function DholeraPage() {
  return (
    <main id="top">
      <SiteNavigation page="dholera" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav className={`shell ${styles.breadcrumb}`} aria-label="Breadcrumb">
        <ol>
          {breadcrumbItems.map(({ name, href }, index) => (
            <li key={href}>
              {index === 0 ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}
            </li>
          ))}
        </ol>
      </nav>

      <section className={styles.hero} aria-labelledby="dholera-hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>About Dholera</p>
            <h1 id="dholera-hero-title">Why <span>Dholera?</span></h1>
            <p className={styles.heroDescription}>
              Discover Gujarat’s planned smart city, where new infrastructure and industrial development are creating opportunities for businesses and property buyers.
            </p>
            <a
              className={`button ${styles.heroCta}`}
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Explore Rental Options on WhatsApp (opens in a new tab)"
            >
              <Icon name="whatsapp" />
              Explore Rental Options
            </a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <Image
            src={heroImage}
            alt="Aerial view of roads and industrial buildings in Dholera"
            fill
            preload
            sizes="(min-width: 900px) 78vw, 100vw"
          />
        </div>
      </section>

      <section className={styles.overview} id="why-dholera" aria-labelledby="dholera-overview-title">
        <div className={`shell ${styles.overviewGrid}`}>
          <div>
            <div className="section-heading">
              <h1 id="dholera-overview-title" className={`section-title ${styles.overviewAccent}`}>What is Dholera Smart City?</h1>
            </div>
            <p className={styles.intro}>
              Dholera is a planned smart city and emerging semiconductor hub in Gujarat, about 100 km southwest of Ahmedabad. The Dholera Special Investment Region (SIR) is part of the Delhi–Mumbai Industrial Corridor (DMIC), with modern utilities and dedicated industrial, residential and commercial zones.
            </p>
            <div className={styles.overviewMedia}>
              <Image
                src={heroImage}
                alt="Aerial view of Dholera’s road network and industrial sites"
                fill
                sizes="(min-width: 1200px) 560px, (min-width: 800px) 47vw, (min-width: 761px) calc(100vw - 40px), (min-width: 648px) 620px, calc(100vw - 28px)"
              />
            </div>
          </div>
          <div className={styles.highlightsCard}>
            <h3 className={styles.highlightsTitle}><Icon name="buildings" /> Key Highlights</h3>
            <ul className={styles.highlights} role="list">
              {highlights.map(({ icon, text }) => (
                <li key={icon}>
                  <span className={styles.highlightIcon}><Icon name={icon} /></span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.developments} id="major-developments" aria-labelledby="dholera-developments-title">
        <div className="shell">
          <div className="section-heading">
            <h1 id="dholera-developments-title" className="section-title">Major Developments in Dholera</h1>
          </div>
          <DevelopmentCard development={activationArea} featured />
          <ul className={styles.cards} role="list" tabIndex={0} aria-labelledby="dholera-developments-title">
            {otherDevelopments.map((development) => (
              <li key={development.title}>
                <DevelopmentCard development={development} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
