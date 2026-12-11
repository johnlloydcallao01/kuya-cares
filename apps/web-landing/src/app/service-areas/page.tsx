import Link from "next/link";
import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import { SERVICE_AREAS } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home Service Massage in Manila and Nearby Cities | Spa Central Massage",
  description:
    "Check Spa Central Massage coverage for home, condo and hotel massage in Manila, Taguig, Pasay, Makati, Pasig, Mandaluyong, San Juan and Parañaque. Contact us to confirm your exact location.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <InteriorPage
      eyebrow="OUTCALL MASSAGE · METRO MANILA"
      title="Home service massage in Manila and nearby cities."
      intro="Spa Central Massage travels to homes, condominiums and hotels in selected Metro Manila cities."
    >
      <section className="section">
        <div className="container coverage-layout">
          <div className="coverage-intro">
            <p className="eyebrow">OUR SERVICE COVERAGE</p>
            <h2>We cater to these areas.</h2>
            <p>
              Our current service coverage includes the cities below. Share
              your exact neighborhood or address when you contact us so we can
              confirm availability.
            </p>
            <p className="coverage-note">
              No extra transportation fee within a 5 km radius. For locations
              outside that radius, confirm any applicable travel fee with us
              before confirming your booking.
            </p>
            <BookingLink>Check my location</BookingLink>
          </div>
          <div className="coverage-city-grid">
            {SERVICE_AREAS.map((area, index) => (
              <article className="coverage-city-card" key={area}>
                <span className="coverage-city-index">0{index + 1}</span>
                <span aria-hidden="true" className="coverage-city-pin">⌖</span>
                <h3>{area}</h3>
                <span className="coverage-city-label">Metro Manila</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="HOME, CONDO OR HOTEL"
            title="A professional outcall appointment."
            description="Share your location, preferred schedule, treatment and number of therapists. We’ll confirm whether we can accommodate your request."
            align="center"
          />
          <div className="centered-links">
            <Link className="text-link" href="/services">Browse treatments <span aria-hidden="true">→</span></Link>
            <Link className="text-link" href="/pricing">See pricing <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}
