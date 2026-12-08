import type { Metadata } from "next";
import BookingRequestForm from "@/components/BookingRequestForm";
import { InteriorPage } from "@/components/SiteChrome";
import { PHONE_CONTACTS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact & Book",
  description:
    "Contact Spa Central Massage to arrange a professional home, condo or hotel massage appointment in Metro Manila.",
};

export default function ContactPage() {
  return (
    <InteriorPage
      eyebrow="LET’S ARRANGE A TIME"
      title="Your next exhale starts here."
      intro="Call us directly or send a booking request to our team by email. We’ll confirm availability and details with you."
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
