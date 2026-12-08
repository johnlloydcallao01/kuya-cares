import type { Metadata } from "next";
import Link from "next/link";
import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import { PHONE_CONTACTS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about booking, service coverage, massage rates and appointments with Spa Central Massage.",
};

const questions = [
  {
    question: "Where do you provide massage services?",
    answer:
      "We provide home, condominium and hotel outcall massage appointments in Taguig, Pasay, Makati, Pasig, Mandaluyong, Manila, San Juan and Parañaque. Contact us with your exact location so we can confirm availability.",
  },
  {
    question: "How do I arrange an appointment?",
    answer:
      "Choose a treatment, then call or text one of our contact numbers with your location, preferred schedule and number of therapists. We will confirm the booking details with you.",
  },
  {
    question: "What is the minimum booking?",
    answer:
      "The minimum booking is 2 hours per therapist. Please contact us to confirm the total rate for your selected service.",
  },
  {
    question: "Are there transportation fees?",
    answer:
      "There is no extra transportation fee within a 5 km radius. For a location outside that radius, ask us to confirm any applicable travel fee before confirming your booking.",
  },
  {
    question: "What are your rates?",
    answer:
      "Standard massage is ₱450 per hour. Ventosa Massage (120 minutes) is ₱900. The holiday promotion is 2 hours for ₱799 and is available 2:00 PM–6:00 PM only. See our pricing page and contact us to confirm availability.",
  },
  {
    question: "What is included in the holiday promotion?",
    answer:
      "The 2-hour, ₱799 holiday promotion includes a free choice of Ventosa / Cupping Massage or Ear Candling. It is available 2:00 PM–6:00 PM only; confirm eligibility and availability when arranging your appointment.",
  },
  {
    question: "Are therapists accredited?",
    answer:
      "Spa Central Massage works with male and female therapists with TESDA NC II accreditation. All services are strictly professional.",
  },
  {
    question: "How can I send the booking request form?",
    answer:
      "Submit the form on our Contact page to send your request to Spa Central Massage by email. We will contact you to confirm availability and details. A submitted request is not a confirmed appointment.",
  },
];

export default function FAQPage() {
  return (
    <InteriorPage
      eyebrow="A FEW HELPFUL DETAILS"
      title="Good to know before you book."
      intro="A few quick answers to help you plan your home, condo or hotel massage appointment."
    >
      <section className="section">
        <div className="container faq-layout">
          <div className="faq-aside">
            <SectionHeading
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="We’re happy to help."
              description="If you don’t see what you need, contact us directly and we’ll talk through the details."
            />
            <BookingLink>Ask us a question</BookingLink>
            <div className="faq-contact-numbers">
              {PHONE_CONTACTS.map((phone) => (
                <a href={`tel:${phone.international}`} key={phone.international}>
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
          <div className="faq-list">
            {questions.map((item, index) => (
              <details className="faq-item" key={item.question}>
                <summary>
                  <span className="faq-index">0{index + 1}</span>
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="faq-toggle">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="faq-bottom-cta">
        <div className="container faq-bottom-cta-inner">
          <p>Ready to find a time that works for you?</p>
          <Link className="button button-light" href="/contact#booking">
            Start a booking <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </InteriorPage>
  );
}
