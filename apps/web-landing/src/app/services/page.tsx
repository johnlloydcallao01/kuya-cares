import type { Metadata } from "next";
import Link from "next/link";
import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import { ADDITIONAL_TREATMENTS, MASSAGE_STYLES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Massage Services",
  description:
    "Explore massage styles and wellness add-ons available for home, condo and hotel appointments with Spa Central Massage.",
};

const serviceNotes = [
  "Share any treatment preferences when you arrange your appointment.",
  "Availability may vary by date, time and location. Please confirm when booking.",
  "Massage sessions are strictly professional and non-medical.",
];

export default function ServicesPage() {
  return (
    <InteriorPage
      eyebrow="MASSAGE & WELLNESS"
      title="Your time, your kind of care."
      intro="Explore massage styles and thoughtful add-ons for home, condominium and hotel appointments across Metro Manila."
    >
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="MASSAGE STYLES"
            title="A choice for every preference."
            description="Tell us what you have in mind when you contact us. We’ll confirm the treatment and availability for your requested appointment."
          />
          <div className="treatment-grid">
            {MASSAGE_STYLES.map((service, index) => (
              <article className="treatment-card" key={service}>
                <span className="treatment-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="treatment-symbol" aria-hidden="true">
                  {["◌", "〰", "✳", "⌁", "⌖", "♡", "○", "∞", "✧"][index]}
                </span>
                <h2>{service}</h2>
                {service === "Combination Massage" ? (
                  <p>Combines Thai, Swedish and Shiatsu massage styles.</p>
                ) : service === "Twin / Couples Massage" ? (
                  <p>For customers arranging a shared appointment.</p>
                ) : (
                  <p>
                    Available by appointment. Ask us to confirm the details for
                    your preferred date and location.
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="ADDITIONAL TREATMENTS"
            title="Add a little something extra."
            description="Ask about these wellness treatments when arranging your appointment."
          />
          <div className="addon-grid">
            {ADDITIONAL_TREATMENTS.map((treatment) => (
              <article className="addon-card" key={treatment}>
                <span aria-hidden="true">✦</span>
                <h2>{treatment}</h2>
                <p>Ask us about availability and the details before booking.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container service-notes-layout">
          <div>
            <p className="eyebrow">A NOTE BEFORE YOU BOOK</p>
            <h2>Let’s make sure it’s the right fit.</h2>
          </div>
          <ul className="check-list">
            {serviceNotes.map((note) => (
              <li key={note}><span aria-hidden="true">✓</span>{note}</li>
            ))}
          </ul>
        </div>
        <div className="container service-cta-row">
          <p>Not sure which treatment to choose? Give us a call and ask.</p>
          <BookingLink>Ask about a treatment</BookingLink>
        </div>
      </section>
    </InteriorPage>
  );
}
