import Image from "next/image";
import villaImage from "@/assets/why-choose-us-villa.webp";
import landscapeImage from "@/assets/why-choose-us-landscape.webp";
import { Icon } from "./SiteIcons";
import styles from "./WhyChooseUs.module.css";

const benefits = [
  {
    id: "diligence",
    variant: "feature",
    icon: "shieldCheck",
    title: "Due Diligence Support",
    description: "Get help reviewing documents before you buy.",
    image: villaImage,
    alt: "Modern villa with a timber soffit and glass balcony",
  },
  {
    id: "team",
    variant: "paired",
    icon: "hardHat",
    title: "On Ground Team",
    description: "Local help arranging site visits.",
  },
  {
    id: "construction",
    variant: "paired",
    icon: "villa",
    title: "Villa Construction Support",
    description: "Support from design to build.",
  },
  {
    id: "rental",
    variant: "compact",
    icon: "key",
    title: "Rental Assistance",
    description: "Help listing and finding tenants.",
  },
  {
    id: "process",
    variant: "compact",
    icon: "layers",
    title: "Transparent Process",
    description: "Clear steps and honest communication.",
  },
  {
    id: "guidance",
    variant: "compact",
    icon: "conversation",
    title: "Clear Guidance",
    description: "Personalised advice at every stage.",
  },
  {
    id: "support",
    variant: "compact",
    icon: "handshake",
    title: "End to End Support",
    description: "From buying to moving in and beyond.",
  },
  {
    id: "market",
    variant: "feature",
    icon: "visit",
    title: "Local Market Knowledge",
    description: "Local insights to help you choose a plot.",
    image: landscapeImage,
    alt: "Green open land with roadside trees",
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section} id="why-us" aria-labelledby="why-us-heading">
      <div className="shell">
        <header className={styles.heading}>
          <h1 id="why-us-heading" className="section-title">Why Choose Us?</h1>
          <p>A trusted partner for a clear, straightforward property journey.</p>
        </header>

        <ul className={styles.grid} role="list">
          {benefits.map(({ id, variant, icon, title, description, image, alt }) => (
            <li className={`${styles.card} ${styles[variant]} ${styles[id]}`} key={id}>
              {image && (
                <div className={styles.artwork}>
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1200px) 264px, (min-width: 1024px) 23vw, (min-width: 761px) 45vw, (min-width: 650px) 292px, 47vw"
                  />
                </div>
              )}
              <span className={styles.icon}>
                <Icon name={icon} />
              </span>
              <div className={styles.copy}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
