import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import {
  HOLIDAY_PROMO,
  HOURLY_SERVICE_RATE,
  HOURLY_SERVICES,
  MASSAGE_PACKAGES,
} from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home Service Massage Rates in Manila | Spa Central Massage",
  description:
    "Review Spa Central Massage rates before booking: listed services start at ₱450 per hour, with packages and booking conditions shown. Confirm availability and any applicable travel fee with us.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <InteriorPage
      eyebrow="STRAIGHTFORWARD PRICING"
      title="Home service massage rates and packages."
      intro="Know the listed service rates and booking conditions before you arrange an appointment. We confirm availability and details with you first."
    >
      <section className="section">
        <div className="container">
          <div className="pricing-layout">
            <div className="pricing-main">
              <SectionHeading
                eyebrow="SERVICES OFFER"
                title="One clear hourly rate."
                description={`The flyer lists these services at ₱${HOURLY_SERVICE_RATE} per hour. Contact us to confirm your treatment and appointment details.`}
              />
              <div className="price-table-wrap">
                <table className="price-table">
                  <thead>
                    <tr><th scope="col">Service</th><th scope="col">Rate</th></tr>
                  </thead>
                  <tbody>
                    {HOURLY_SERVICES.map((service) => (
                      <tr key={service}>
                        <th scope="row">{service}</th>
                        <td><strong>₱{HOURLY_SERVICE_RATE}</strong> / hour</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <aside className="pricing-aside">
              <span className="aside-icon" aria-hidden="true">✦</span>
              <p className="eyebrow">BOOKING CONDITIONS</p>
              <h2>Nothing hidden in the fine print.</h2>
              <ul className="check-list">
                <li><span aria-hidden="true">✓</span>Minimum booking of 2 hours per therapist.</li>
                <li><span aria-hidden="true">✓</span>No extra transportation fee within a 5 km radius.</li>
                <li><span aria-hidden="true">✓</span>No hidden charges.</li>
                <li><span aria-hidden="true">✓</span>Travel fees, if any, outside the 5 km radius should be confirmed before booking.</li>
              </ul>
              <BookingLink className="button button-light">
                Ask about availability
              </BookingLink>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="MASSAGE PACKAGES"
            title="A little more, together."
            description="Choose a package and include it in your booking request. We will confirm availability and details before your appointment."
          />
          <div className="package-grid">
            {MASSAGE_PACKAGES.map((massagePackage) => (
              <article className="package-card" key={massagePackage.id}>
                <p className="package-card__eyebrow">{massagePackage.name}</p>
                <h3>{massagePackage.description}</h3>
                <p className="package-card__duration">{massagePackage.duration} massage</p>
                <p className="package-card__includes">
                  Includes: {massagePackage.includes.join(" + ")}
                </p>
                <p className="package-card__price">
                  ₱{massagePackage.price.toLocaleString("en-PH")}
                </p>
                <BookingLink className="button button-dark">
                  Request this package
                </BookingLink>
              </article>
            ))}
          </div>
          <p className="pricing-caption">
            Package 1 is shown as 1 hour because that is what the flyer says.
            The flyer also states a 2-hour minimum per therapist; confirm
            Package 1 availability before booking.
          </p>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container pricing-promo">
          <div>
            <p className="eyebrow">A SEASONAL OFFER</p>
            <h2>{HOLIDAY_PROMO.title}</h2>
            <p>
              {HOLIDAY_PROMO.duration} massage for{" "}
              <strong>{HOLIDAY_PROMO.price}</strong>, available{" "}
              {HOLIDAY_PROMO.hours} only. Enjoy it from the comfort of your
              home or hotel and choose one free bonus:{" "}
              {HOLIDAY_PROMO.bonuses.join(" or ")}.
            </p>
          </div>
          <BookingLink>Request the promo</BookingLink>
        </div>
      </section>
    </InteriorPage>
  );
}
