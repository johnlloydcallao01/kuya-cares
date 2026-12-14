import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import {
  ADDITIONAL_TREATMENTS,
  HOLIDAY_PROMO,
  LOCAL_SERVICE_PAGES,
  MASSAGE_PACKAGES,
  MASSAGE_STYLES,
  SERVICE_AREAS,
  SERVICE_STEPS,
} from "@/lib/site-data";
import {
  BookingLink,
  SectionHeading,
  SiteFooter,
  SiteHeader,
} from "@/components/SiteChrome";

export const metadata = createPageMetadata({
  title: "Home Service Massage in Metro Manila | Spa Central Massage",
  description:
    "Arrange professional home, condo or hotel massage across Taguig, Pasay, Makati, Pasig, Mandaluyong, Manila, San Juan and Parañaque. Spa Central Massage has served Metro Manila since 2011.",
  path: "/",
});

const reasons = [
  {
    number: "01",
    title: "TESDA NC II accredited",
    description:
      "Massage appointments are provided by male and female therapists with TESDA NC II accreditation.",
  },
  {
    number: "02",
    title: "Clear, upfront rates",
    description:
      "Standard massage starts at ₱450 per hour, with no hidden charges.",
  },
  {
    number: "03",
    title: "At your preferred location",
    description:
      "Arrange a home, condominium or hotel appointment across our Metro Manila service areas.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                HOME &amp; HOTEL MASSAGE · METRO MANILA
              </p>
              <h1>
                Home service massage,
                <br />
                <em>at your place.</em>
              </h1>
              <p className="hero-description">
                Professional massage appointments at your home, condo or hotel
                across Metro Manila. Unwind on your own terms with Spa Central
                Massage.
              </p>
              <div className="hero-actions">
                <BookingLink>Arrange a massage</BookingLink>
                <Link className="text-link" href="/services">
                  Explore our services <span aria-hidden="true">→</span>
                </Link>
              </div>
              <div className="hero-proof">
                <span>
                  <span aria-hidden="true" className="proof-star">✳</span>
                  Established 2011
                </span>
                <span>
                  <span aria-hidden="true" className="proof-star">✳</span>
                  Male &amp; female therapists
                </span>
                <span>
                  <span aria-hidden="true" className="proof-star">✳</span>
                  Strictly professional
                </span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo">
                <Image
                  alt="Spa Central Massage flyer showing home and hotel massage services, treatments, rates and Metro Manila coverage"
                  className="hero-photo-image"
                  fill
                  priority
                  sizes="(max-width: 760px) calc(100vw - 64px), 50vw"
                  src="/massage-treatment.jpg"
                />
              </div>
              <div className="hero-image-caption">
                <span className="caption-mark" aria-hidden="true">✦</span>
                <span>
                  <strong>Your place. Your pace.</strong>
                  <small>Professional outcall massage since 2011</small>
                </span>
              </div>
              <div className="hero-vertical-note">A LITTLE SPACE TO EXHALE</div>
            </div>
          </div>
          <div aria-hidden="true" className="hero-bottom-line" />
        </section>

        <section aria-labelledby="promo-title" className="promo-section">
          <div className="container promo-card">
            <div className="promo-decoration" aria-hidden="true">✳</div>
            <div className="promo-label">A SEASONAL OFFER</div>
            <div className="promo-main">
              <div>
                <p className="promo-kicker">A thoughtful little treat</p>
                <h2 id="promo-title">{HOLIDAY_PROMO.title}</h2>
                <p className="promo-copy">
                  Enjoy a relaxing massage in the comfort of your home or hotel.
                </p>
              </div>
              <div className="promo-price">
                <strong>{HOLIDAY_PROMO.price}</strong>
                <span>for {HOLIDAY_PROMO.duration}</span>
                <small>Available {HOLIDAY_PROMO.hours} only</small>
              </div>
              <div className="promo-bonus">
                <span className="promo-bonus-label">FREE BONUS · CHOOSE ONE</span>
                {HOLIDAY_PROMO.bonuses.map((bonus) => (
                  <span className="bonus-option" key={bonus}>
                    <span aria-hidden="true">✦</span> {bonus}
                  </span>
                ))}
                <BookingLink className="button button-light">
                  Book the holiday promo
                </BookingLink>
              </div>
            </div>
            <Link aria-label="Read holiday promo pricing and terms" className="promo-footnote" href="/pricing">
              View booking terms <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section aria-label="Massage packages" className="section package-preview">
          <div className="container">
            <SectionHeading
              eyebrow="MASSAGE PACKAGES"
              title="Choose a little extra care."
              description="Massage packages with clear inclusions and upfront prices."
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
                </article>
              ))}
            </div>
            <p className="package-preview-note">
              The flyer lists Package 1 as 1 hour and also states a 2-hour
              minimum per therapist. Confirm Package 1 availability before
              booking.
            </p>
            <Link className="text-link" href="/pricing">
              View all rates and package details <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="section services-preview" id="services">
          <div className="container">
            <SectionHeading
              eyebrow="THE WAY YOU LIKE IT"
              title="Find your kind of unwind."
              description="Choose from a range of massage styles and wellness add-ons. Share your preference when you arrange your appointment."
            />
            <div className="service-card-grid">
              {MASSAGE_STYLES.slice(0, 6).map((service, index) => (
                <Link
                  className="service-card"
                  href="/services"
                  key={service}
                >
                  <span className="service-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="service-card-icon" aria-hidden="true">
                    {["◌", "〰", "✳", "⌁", "⌖", "♡"][index]}
                  </span>
                  <h3>{service}</h3>
                  <span className="service-card-arrow" aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
            <div className="services-preview-bottom">
              <p>
                Plus Ear Candling, Ventosa Massage,{" "}
                {ADDITIONAL_TREATMENTS.join(", ")} and more.
              </p>
              <Link className="text-link" href="/services">
                See all treatments <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="section trust-section">
          <div className="container trust-layout">
            <div className="trust-intro">
              <p className="eyebrow">THE CENTRAL DIFFERENCE</p>
              <h2>Considered care, from first hello to final stretch.</h2>
              <p>
                A good appointment starts with knowing what to expect. We keep
                the details straightforward, the care professional and the
                experience centered around you.
              </p>
              <Link className="text-link" href="/about">
                Get to know us <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="reason-list">
              {reasons.map((reason) => (
                <article className="reason-item" key={reason.number}>
                  <span className="reason-number">{reason.number}</span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>
                  <span aria-hidden="true" className="reason-check">✓</span>
                </article>
              ))}
            </div>
          </div>
          <div className="container trust-stats">
            <div><strong>2011</strong><span>Established in Metro Manila</span></div>
            <div><strong>8</strong><span>Metro Manila service areas</span></div>
            <div><strong>₱450</strong><span>Standard massage per hour</span></div>
            <div><strong>5 km</strong><span>No extra transport fee within radius</span></div>
          </div>
        </section>

        <section className="section how-section">
          <div className="container">
            <div className="how-heading-row">
              <SectionHeading
                eyebrow="EASY AS ONE, TWO, EXHALE"
                title="A few simple steps."
                description="We’ll help coordinate the details before your appointment."
              />
              <BookingLink>Start a booking</BookingLink>
            </div>
            <div className="steps-grid">
              {SERVICE_STEPS.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  <span aria-hidden="true" className="step-line" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section areas-section">
          <div className="container areas-layout">
            <div>
              <p className="eyebrow">RIGHT WHERE YOU NEED US</p>
              <h2>A little more ease, across Metro Manila.</h2>
              <p>
                Our outcall massage service covers homes, condominiums and
                hotels in these cities. Ask us to confirm availability for your
                exact location.
              </p>
              <Link className="text-link" href="/service-areas">
                Check service areas <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="area-chip-grid">
              {SERVICE_AREAS.map((area) => {
                const localPage = LOCAL_SERVICE_PAGES.find((page) =>
                  page.city.startsWith(area),
                );
                const chipContent = (
                  <>
                    <span aria-hidden="true">⌖</span> {area}
                  </>
                );

                return localPage ? (
                  <Link
                    className="area-chip"
                    href={`/service-areas/${localPage.slug}`}
                    key={area}
                  >
                    {chipContent}
                  </Link>
                ) : (
                  <span className="area-chip" key={area}>{chipContent}</span>
                );
              })}
              <span className="area-note">
                No extra transportation fee within a 5 km radius.
              </span>
            </div>
          </div>
        </section>

        <section className="section appreciation-section">
          <div className="container appreciation-inner">
            <span aria-hidden="true" className="appreciation-mark">“</span>
            <p className="eyebrow">A GOOD EXPERIENCE, MADE SIMPLE</p>
            <h2>Affordable. Convenient. Thoughtfully professional.</h2>
            <p className="appreciation-copy">
              Review listed treatments and rates, check our service areas, and
              confirm your appointment details with us before a therapist is
              dispatched.
            </p>
            <Link className="text-link" href="/faq">
              Good to know before you book <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="closing-cta">
          <div className="container closing-cta-inner">
            <div>
              <p className="eyebrow">MAKE ROOM FOR A RESET</p>
              <h2>Let comfort come to you.</h2>
              <p>
                Tell us where and when. We’ll confirm your appointment details
                before you settle in.
              </p>
            </div>
            <BookingLink className="button button-light">
              Arrange your appointment
            </BookingLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
