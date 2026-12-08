import type { Metadata } from "next";
import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import { HOLIDAY_PROMO } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Pricing & Holiday Promo",
  description:
    "See Spa Central Massage rates, the ₱799 holiday promotion and booking conditions.",
};

export default function PricingPage() {
  return (
    <InteriorPage
      eyebrow="STRAIGHTFORWARD PRICING"
      title="Good care, clear rates."
      intro="Know the listed service rates and booking conditions before you arrange an appointment. We confirm availability and details with you first."
    >
      <section className="section">
        <div className="container pricing-layout">
          <div className="pricing-main">
            <SectionHeading
              eyebrow="SERVICE RATES"
              title="Simple to understand."
              description="Rates below are as provided by Spa Central Massage. Contact us to confirm your requested treatment and appointment details."
            />
            <div className="price-table-wrap">
              <table className="price-table">
                <thead>
                  <tr><th scope="col">Service</th><th scope="col">Rate</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Standard Massage</th>
                    <td><strong>₱450</strong> / hour</td>
                  </tr>
                  <tr>
                    <th scope="row">Ventosa Massage <span>120 minutes</span></th>
                    <td><strong>₱900</strong></td>
                  </tr>
                  <tr className="price-table-highlight">
                    <th scope="row">
                      Holiday Promo
                      <span>2 hours · available {HOLIDAY_PROMO.hours} only</span>
                    </th>
                    <td><strong>{HOLIDAY_PROMO.price}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="table-caption">
              The listed holiday promotion includes a free choice of Ventosa /
              Cupping Massage or Ear Candling. Confirm eligibility and
              availability when booking.
            </p>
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
