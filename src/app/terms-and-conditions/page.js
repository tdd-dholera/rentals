import Link from "next/link";
import PolicyPageShell from "../PolicyPageShell";

export const metadata = {
  title: "Terms & Conditions | Rental In Dholera",
  description: "Read the terms that apply when using the Rental in Dholera website and services.",
};

export default function TermsAndConditionsPage() {
  return (
    <PolicyPageShell title="Terms & Conditions">
      <div className="policy-introduction">
        <p>Welcome to Rental in Dholera. By accessing or using this website, you agree to the following Terms &amp; Conditions.</p>
        <p>Please read them carefully before using our website or contacting us regarding our services.</p>
      </div>

      <section>
        <h1 className="section-title"><span>01</span> About Our Services</h1>
        <p>Rental in Dholera provides information and assistance related to:</p>
        <ul>
          <li>Dholera plot investment</li>
          <li>Residential property</li>
          <li>Villa construction</li>
          <li>Rental assistance</li>
          <li>Property related support and coordination</li>
        </ul>
        <p>The information provided on this website is intended for general information and enquiry purposes.</p>
      </section>

      <section>
        <h1 className="section-title"><span>02</span> Property Information</h1>
        <p>Property details such as the following may change from time to time:</p>
        <ul>
          <li>Prices</li>
          <li>Availability</li>
          <li>Plot sizes</li>
          <li>Location</li>
          <li>Specifications</li>
          <li>Construction costs</li>
          <li>Development status</li>
          <li>Rental potential</li>
        </ul>
        <p>Users should verify all property details, approvals, ownership documents, costs and other relevant information before making any investment or purchase decision.</p>
      </section>

      <section>
        <h1 className="section-title"><span>03</span> No Guaranteed Returns</h1>
        <p>Any information about rental income, property appreciation, future demand or investment potential is provided for informational purposes only.</p>
        <p>We do not guarantee:</p>
        <ul>
          <li>Fixed rental income</li>
          <li>Guaranteed returns</li>
          <li>Property appreciation</li>
          <li>Guaranteed tenant occupancy</li>
          <li>Future property prices</li>
          <li>Specific investment returns</li>
        </ul>
        <p>Actual rental income and property performance may vary depending on location, property type, market conditions, tenant demand, occupancy and other factors.</p>
      </section>

      <section>
        <h1 className="section-title"><span>04</span> Investment Decisions</h1>
        <p>All investment decisions are made at the user&apos;s own discretion and risk.</p>
        <p>Before purchasing a property or investing in Dholera, users should independently verify the relevant property documents, approvals, title, permitted land use, development status, costs and applicable legal requirements.</p>
        <p>We recommend obtaining independent legal, financial and tax advice where appropriate.</p>
      </section>

      <section>
        <h1 className="section-title"><span>05</span> Plot Purchase and Property Transactions</h1>
        <p>Information available on this website does not itself constitute a sale, booking, allotment or purchase agreement.</p>
        <p>Any property purchase will be subject to separate documentation, agreements, payment terms and applicable conditions agreed between the relevant parties.</p>
        <p>Property availability and pricing should be confirmed with our team before making any payment.</p>
      </section>

      <section>
        <h1 className="section-title"><span>06</span> Villa Construction Services</h1>
        <p>Villa construction services, where offered, may be subject to separate quotations, specifications, timelines, payment schedules and construction agreements.</p>
        <p>Construction timelines and costs may vary due to factors including material prices, approvals, site conditions, design changes and other circumstances.</p>
        <p>The final scope of work will be governed by the applicable construction agreement.</p>
      </section>

      <section>
        <h1 className="section-title"><span>07</span> Rental Assistance</h1>
        <p>Rental assistance may include activities such as property promotion, tenant coordination and other agreed rental related support.</p>
        <p>Rental assistance does not guarantee that a property will be rented within a specific period or at a specific rental value.</p>
        <p>Actual rental outcomes depend on market conditions, property location, tenant demand, property condition and other factors.</p>
      </section>

      <section>
        <h1 className="section-title"><span>08</span> Website Content</h1>
        <p>We make reasonable efforts to keep the information on this website accurate and updated.</p>
        <p>However, we do not guarantee that all website content will always be complete, current or error free.</p>
        <p>We may update, change or remove website content, property listings, prices or services without prior notice.</p>
      </section>

      <section>
        <h1 className="section-title"><span>09</span> Third Party Links</h1>
        <p>Our website may contain links to third party websites, platforms or services.</p>
        <p>These links are provided for convenience. We are not responsible for the content, accuracy, availability or privacy practices of third party websites.</p>
      </section>

      <section>
        <h1 className="section-title"><span>10</span> User Information</h1>
        <p>When you submit an enquiry through our website, you agree to provide accurate information.</p>
        <p>We may use the information you provide to respond to your enquiry and provide relevant information about our property, construction or rental services.</p>
        <p>For more information about how we collect and use personal information, please read our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
      </section>

      <section>
        <h1 className="section-title"><span>11</span> Intellectual Property</h1>
        <p>Unless otherwise stated, the content on this website, including text, images, graphics, logos, designs and other materials, belongs to or is used with permission by Rental in Dholera.</p>
        <p>You may not copy, reproduce, modify, distribute or commercially use website content without prior written permission.</p>
      </section>

      <section>
        <h1 className="section-title"><span>12</span> Prohibited Use</h1>
        <p>You agree not to:</p>
        <ul>
          <li>Use the website for unlawful purposes</li>
          <li>Provide false or misleading information</li>
          <li>Attempt to interfere with website security</li>
          <li>Copy or reproduce website content without permission</li>
          <li>Use the website to distribute spam or harmful material</li>
        </ul>
      </section>

      <section>
        <h1 className="section-title"><span>13</span> Limitation of Liability</h1>
        <p>To the extent permitted by applicable law, Rental in Dholera shall not be responsible for losses arising from investment decisions based solely on information available on this website.</p>
        <p>Users should conduct their own due diligence before entering into any property or investment transaction.</p>
        <p>Nothing in these Terms is intended to exclude or limit any rights or remedies that cannot lawfully be excluded or limited under applicable law.</p>
      </section>

      <section>
        <h1 className="section-title"><span>14</span> Changes to These Terms</h1>
        <p>We may update these Terms &amp; Conditions from time to time.</p>
        <p>Any changes will be published on this page with the updated Last Updated date.</p>
      </section>

      <section>
        <h1 className="section-title"><span>15</span> Contact Us</h1>
        <p>If you have questions about these Terms &amp; Conditions, please contact us:</p>
        <address className="policy-contact">
          <strong>Rental in Dholera</strong>
          <a href="mailto:info@rentalindholera.com">info@rentalindholera.com</a>
          <a href="tel:+918448094508">+91 84 48 09 45 08</a>
          <span>8/8 Dogran Street, Near Hoti Mardaan Gurudwara, Patiala, 147001</span>
        </address>
      </section>
    </PolicyPageShell>
  );
}
