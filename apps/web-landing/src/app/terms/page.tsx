import type { Metadata } from "next";
import { InteriorPage } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Website & Booking Terms",
  description:
    "Review website and appointment request information for Spa Central Massage.",
};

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
          <h2>Rates and travel</h2>
          <p>
            Website rates reflect the information provided by the business and
            may require confirmation for your requested treatment and
            appointment. A 2-hour minimum booking applies per therapist. There
            is no extra transportation fee within a 5 km radius. Ask the
            business to confirm any applicable travel fee outside this radius
            before confirming your booking.
          </p>
          <h2>Holiday promotion</h2>
          <p>
            The holiday promotion is 2 hours of massage for ₱799 and is
            available 2:00 PM–6:00 PM only. It includes a free choice of
            Ventosa / Cupping Massage or Ear Candling. Confirm availability
            and eligibility directly with the business.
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
