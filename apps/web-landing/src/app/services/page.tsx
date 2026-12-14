import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import {
  ADDITIONAL_TREATMENTS,
  HOURLY_SERVICE_RATE,
  HOURLY_SERVICES,
} from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home Massage Services in Metro Manila | Spa Central Massage",
  description:
    "Explore Swedish, Shiatsu, Thai, Foot Reflexology and other listed massage styles for home, condo and hotel appointments across Metro Manila. Listed massage styles are ₱450 per hour; confirm availability.",
  path: "/services",
});

const serviceNotes = [
  "Share any treatment preferences when you arrange your appointment.",
  "Availability may vary by date, time and location. Please confirm when booking.",
  "Massage sessions are strictly professional and non-medical.",
];

export default function ServicesPage() {
  return (
    <InteriorPage
      eyebrow="MASSAGE & WELLNESS"
      title="Massage services in Manila, at your place."
      intro="Choose from the listed massage services and treatments for home, condominium and hotel appointments across Metro Manila."
    >
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="SERVICES OFFER"
            title="Listed services, clear hourly rates."
            description={`Each service below is listed at ₱${HOURLY_SERVICE_RATE} per hour. A 2-hour minimum per therapist applies; contact us to confirm the details for your appointment.`}
          />
          <div className="treatment-grid">
            {HOURLY_SERVICES.map((service, index) => (
              <article className="treatment-card" key={service}>
                <span className="treatment-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="treatment-symbol" aria-hidden="true">
                  {["◌", "〰", "✳", "⌁", "⌖", "♡", "○", "∞", "✧"][index % 9]}
                </span>
                <h2>{service}</h2>
                {service === "Combination Massage" ? (
                  <p>Thai, Swedish and Deep Tissue combination.</p>
                ) : service === "Twin Massage (Four Hands Massage)" ? (
                  <p>Massage performed by two therapists.</p>
                ) : service === "Sports/Deep Tissue Massage" ? (
                  <p>Sports and Deep Tissue massage.</p>
                ) : (
                  <p>
                    Available by appointment. Ask us to confirm the details for
                    your preferred date and location.
                  </p>
                )}
                <p className="service-rate">
                  <strong>₱{HOURLY_SERVICE_RATE}</strong> / hour
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="ADDITIONAL TREATMENTS"
            title="A package extra."
            description="Body Scrub is included in Package 3. Ask us to confirm availability and the rate if you want it separately."
          />
          <div className="addon-grid">
            {ADDITIONAL_TREATMENTS.map((treatment) => (
              <article className="addon-card" key={treatment}>
                <span aria-hidden="true">✦</span>
                <h2>{treatment}</h2>
                <p>Included in Package 3. Confirm standalone availability and pricing before booking.</p>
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
