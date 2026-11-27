import Image from "next/image";
import footerVillaImage from "@/assets/footer-villa-dusk.webp";
import EnquiryActions from "./EnquiryActions";
import { Brand, Icon } from "./SiteIcons";

export default function SiteFooter({ ctaTitle = "Explore rental opportunities in Dholera" }) {
  return (
    <footer className="footer" role="contentinfo">
      <section className="shell footer-cta" aria-labelledby="footer-cta-heading">
        <div className="footer-cta-image">
          <Image
            src={footerVillaImage}
            alt=""
            fill
            sizes="(max-width: 459px) 760px, (max-width: 700px) 650px, (min-width: 1200px) 1160px, calc(100vw - 40px)"
          />
        </div>
        <div className="footer-cta-content">
          <h2 id="footer-cta-heading" className="section-title">{ctaTitle}</h2>
          <EnquiryActions />
        </div>
      </section>

      <div className="shell footer-main">
        <div className="footer-about">
          <Brand inverse priority={false} />
          <p>We help investors explore Dholera plots, villa construction and rental opportunities under one roof.</p>
          <nav className="footer-page-links" aria-label="Main pages">
            <a href="/">Rentals in Dholera</a>
            <a href="/dholera">About Dholera</a>
          </nav>
        </div>

        <div className="footer-column">
          <h2>Contact us</h2>
          <a className="footer-contact" href="tel:+918448094508"><Icon name="phone" /> <span>+91 84 48 09 45 08</span></a>
          <a className="footer-contact" href="mailto:info@rentalsindholera.com"><Icon name="mail" /> <span>info@rentalsindholera.com</span></a>
        </div>

        <div className="footer-column">
          <h2>Find us</h2>
          <address>
            <a className="footer-contact" href="https://www.google.com/maps/search/?api=1&amp;query=8%2F8%20Dogran%20Street%2C%20Near%20Hoti%20Mardaan%20Gurudwara%2C%20Patiala%2C%20147001" target="_blank" rel="noreferrer">
              <Icon name="visit" />
              <span>8/8 Dogran Street, Near Hoti Mardaan Gurudwara, Patiala, 147001</span>
            </a>
          </address>
        </div>

        <nav className="footer-column footer-policies" aria-label="Policy links">
          <h2>Policies</h2>
          <ul>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li>
            <li><a href="/copyright-policy">Copyright Policy</a></li>
            <li><a href="/refund-and-cancellation-policy">Refund &amp; Cancellation Policy</a></li>
          </ul>
        </nav>
      </div>

      <div className="shell footer-bottom">
        <div className="footer-meta">
          <nav className="footer-socials" aria-label="Social media links">
            <a href="https://www.instagram.com/rentals_in_dholera/" target="_blank" rel="noreferrer">
              <Icon name="instagram" /> <span>Instagram</span>
            </a>
          </nav>
          <p>&copy; 2026 Rentals in Dholera. All rights reserved.</p>
        </div>
        <a className="back-top" href="#top" aria-label="Back to top"><Icon name="arrow" /></a>
      </div>
    </footer>
  );
}
