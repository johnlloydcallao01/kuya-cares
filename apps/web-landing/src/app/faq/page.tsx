import Link from "next/link";
import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import {
  HOLIDAY_PROMO,
  HOURLY_SERVICE_RATE,
  MASSAGE_PACKAGES,
  PHONE_CONTACTS,
} from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Home Massage FAQs in Metro Manila | Spa Central Massage",
  description:
    "Get answers about home, condo and hotel massage bookings in Metro Manila, including service areas, massage rates, minimum hours, travel fees and confirmation.",
  path: "/faq",
});

const questions = [
  {
    question: "Where do you provide massage services?",
    answer:
      "We provide home, condominium and hotel outcall massage appointments in Taguig, Pasay, Makati, Pasig, Mandaluyong, Manila, San Juan and Parañaque. Contact us with your exact location so we can confirm availability.",
  },
  {
    question: "How do I arrange an appointment?",
    answer:
      "Choose a listed service or package, then send a booking request or call/text with your location, preferred schedule and number of therapists. We will confirm availability and details with you.",
  },
  {
    question: "What is the minimum booking?",
    answer:
      "The minimum booking is 2 hours per therapist. The flyer lists Package 1 as 1 hour, so contact us to confirm whether it is available as shown.",
  },
  {
    question: "Are there transportation fees?",
    answer:
      "There is no extra transportation fee within a 5 km radius. For a location outside that radius, ask us to confirm any applicable travel fee before confirming your booking.",
  },
  {
    question: "What are your rates?",
    answer:
      `The listed massage services, Ear Candling and Ventosa Massage are ₱${HOURLY_SERVICE_RATE} per hour. See our pricing page for package rates. The holiday promotion is ${HOLIDAY_PROMO.duration} for ${HOLIDAY_PROMO.price}, available ${HOLIDAY_PROMO.hours} only. Contact us to confirm availability.`,
  },
  {
    question: "What massage packages are available?",
    answer: `${MASSAGE_PACKAGES.map((massagePackage) => `${massagePackage.name}: ${massagePackage.duration} massage with ${massagePackage.includes.join(" and ")} for ₱${massagePackage.price.toLocaleString("en-PH")}`).join(". ")}. The flyer lists Package 1 as 1 hour while also stating a 2-hour minimum per therapist; confirm its availability before booking.`,
  },
  {
    question: "What is included in the holiday promotion?",
    answer:
      `The ${HOLIDAY_PROMO.duration}, ${HOLIDAY_PROMO.price} holiday promotion includes a free choice of ${HOLIDAY_PROMO.bonuses.join(" or ")}. It is available ${HOLIDAY_PROMO.hours} only; confirm eligibility and availability when arranging your appointment.`,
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
      title="Home massage booking FAQs."
      intro="Answers about arranging a home, condo or hotel massage appointment across Metro Manila."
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
            <div className="centered-links">
              <Link className="text-link" href="/service-areas">
                Browse service areas <span aria-hidden="true">→</span>
              </Link>
              <Link className="text-link" href="/pricing">
                See massage rates <span aria-hidden="true">→</span>
              </Link>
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
