import BookingRequestForm from "@/components/BookingRequestForm";
import { InteriorPage } from "@/components/SiteChrome";
import { PHONE_CONTACTS } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Book a Home Service Massage in Metro Manila | Spa Central Massage",
  description:
    "Request a home, condo or hotel massage appointment in Metro Manila. Call or text Spa Central Massage with your location and preferred schedule; we will confirm availability.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <InteriorPage
      eyebrow="LET’S ARRANGE A TIME"
      title="Book a home service massage in Metro Manila."
      intro="Call or text us directly, or send a booking request for a home, condo or hotel massage appointment. We’ll confirm availability and details with you."
    >
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-sidebar">
            <p className="eyebrow">CONTACT &amp; BOOKING</p>
            <h2>A real conversation, a clear confirmation.</h2>
            <p>
              Tell us what treatment you’d like, where you are, when you’d
              prefer your appointment and how many therapists you need.
            </p>
            <div className="contact-phone-list">
              {PHONE_CONTACTS.map((phone, index) => (
                <a className="contact-phone-card" href={`tel:${phone.international}`} key={phone.international}>
                  <span className="contact-phone-index">0{index + 1}</span>
                  <span>
                    <small>CALL OR TEXT</small>
                    <strong>{phone.display}</strong>
                  </span>
                  <span aria-hidden="true" className="contact-phone-arrow">↗</span>
                </a>
              ))}
            </div>
            <p className="contact-note">
              Appointment requests are subject to availability. Your booking
              is confirmed only after we respond and confirm the details.
            </p>
            <div className="contact-expect">
              <span aria-hidden="true">✦</span>
              <p>Strictly professional massage only.</p>
            </div>
          </div>
          <div className="contact-form-panel" id="booking">
            <BookingRequestForm />
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}
