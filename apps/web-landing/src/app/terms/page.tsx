import Link from "next/link";
import { InteriorPage } from "@/components/SiteChrome";
import {
  HOLIDAY_PROMO,
  HOURLY_SERVICE_RATE,
  MASSAGE_PACKAGES,
} from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Website and Booking Terms | Spa Central Massage",
  description:
    "Review Spa Central Massage website information, appointment confirmation requirements, listed rates, packages, service coverage and travel-fee conditions.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <InteriorPage
      eyebrow="A FEW IMPORTANT DETAILS"
      title="Website & booking terms."
      intro="Please review these basics when using this website to learn about or request Spa Central Massage services."
    >
      <section className="section legal-section">
        <div className="container legal-copy">
          <p className="legal-updated">Last updated: December 2026</p>
          <h2>Appointment requests and confirmation</h2>
          <p>
            A call, text message or website booking form submission is an
            inquiry, not a confirmed appointment. The requested service, time,
            location, therapist count and rate must be confirmed directly with
            Spa Central Massage before an appointment is considered booked.
          </p>
          <h2>Rates, packages and travel</h2>
          <p>
            Listed services are ₱{HOURLY_SERVICE_RATE} per hour. Package prices
            and inclusions are shown on the <Link href="/pricing">pricing page</Link>:{" "}
            {MASSAGE_PACKAGES.map((massagePackage) =>
              `${massagePackage.name} ₱${massagePackage.price.toLocaleString("en-PH")}`,
            ).join(", ")}.
            A 2-hour minimum booking applies per therapist. The flyer lists
            Package 1 as 1 hour; contact the business to confirm whether it is
            available as shown. There is no extra transportation fee within a
            5 km radius. Ask the business to confirm any applicable travel fee
            outside this radius before confirming your booking.
          </p>
          <h2>Holiday promotion</h2>
          <p>
            The holiday promotion is {HOLIDAY_PROMO.duration} of massage for{" "}
            {HOLIDAY_PROMO.price} and is available {HOLIDAY_PROMO.hours} only.
            It includes a free choice of {HOLIDAY_PROMO.bonuses.join(" or ")}.
            Confirm availability and eligibility directly with the business.
          </p>
          <h2>Service and coverage information</h2>
          <p>
            Services are professional outcall massage appointments for homes,
            condominiums and hotels in the listed Metro Manila areas.
            Availability for any specific address, date or treatment must be
            confirmed directly. Massage services are not a substitute for
            medical advice, diagnosis or treatment.
          </p>
          <h2>Website use</h2>
          <p>
            Website content is provided for general service and booking
            information. Phone numbers and other booking details should be
            verified with Spa Central Massage when you make an inquiry.
          </p>
        </div>
      </section>
    </InteriorPage>
  );
}
