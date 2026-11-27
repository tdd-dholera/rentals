import { Icon } from "./SiteIcons";
import styles from "./WhyChooseUs.module.css";

const benefits = [
  { icon: "shieldCheck", title: "Due Diligence Support" },
  { icon: "hardHat", title: "On Ground Team" },
  { icon: "villa", title: "Villa Construction Support" },
  { icon: "key", title: "Rental Assistance" },
  { icon: "layers", title: "Transparent Process" },
  { icon: "conversation", title: "Clear Guidance" },
  { icon: "handshake", title: "End to End Support" },
  { icon: "visit", title: "Local Market Knowledge" },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section} id="why-us" aria-labelledby="why-us-heading">
      <div className="shell">
        <header className={styles.heading}>
          <h2 id="why-us-heading" className="section-title">Why Choose Us?</h2>
        </header>

        <ul className={styles.grid} role="list">
          {benefits.map(({ icon, title }) => (
            <li className={styles.card} key={icon}>
              <span className={styles.icon}>
                <Icon name={icon} />
              </span>
              <span className={styles.title}>{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
