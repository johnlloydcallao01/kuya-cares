import Link from "next/link";
import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import { LOCAL_SERVICE_PAGES, SERVICE_AREAS } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home Service Massage Metro Manila | Spa Central Massage",
  description:
    "Explore mobile home, condo and hotel massage service areas across Metro Manila, including Makati, Mandaluyong and Pasay. Contact Spa Central to confirm your exact location.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <InteriorPage
      eyebrow="OUTCALL MASSAGE · METRO MANILA"
      title="Home service massage in Manila and nearby cities."
      intro="Request a mobile massage appointment at your home, condominium or hotel in our Metro Manila service areas. We confirm your exact location and schedule before booking."
    >
      <section className="section">
        <div className="container coverage-layout">
          <div className="coverage-intro">
            <p className="eyebrow">OUR SERVICE COVERAGE</p>
            <h2>We cater to these areas.</h2>
            <p>
              Our current coverage includes the cities below. Explore our
              location details for Makati, Mandaluyong and Pasay, or contact us
              with your exact address to check availability elsewhere.
            </p>
            <p className="coverage-note">
              No extra transportation fee within a 5 km radius. For locations
              outside that radius, confirm any applicable travel fee with us
              before confirming your booking.
            </p>
            <BookingLink>Check my location</BookingLink>
          </div>
          <div className="coverage-city-grid">
            {SERVICE_AREAS.map((area, index) => {
              const localPage = LOCAL_SERVICE_PAGES.find((page) =>
                page.city.startsWith(area),
              );
              const cityCard = (
                <>
                  <span className="coverage-city-index">0{index + 1}</span>
                  <span aria-hidden="true" className="coverage-city-pin">⌖</span>
                  <h3>{area}</h3>
                  <span className="coverage-city-label">
                    {localPage ? "View local massage service" : "Metro Manila"}
                  </span>
                </>
              );

              return localPage ? (
                <Link
                  className="coverage-city-card"
                  href={`/service-areas/${localPage.slug}`}
                  key={area}
                >
                  {cityCard}
                </Link>
              ) : (
                <article className="coverage-city-card" key={area}>
                  {cityCard}
                </article>
              );
            })}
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
