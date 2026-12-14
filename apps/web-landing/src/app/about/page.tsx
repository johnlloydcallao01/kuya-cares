import Link from "next/link";
import { BookingLink, InteriorPage, SectionHeading } from "@/components/SiteChrome";
import { LOCAL_SERVICE_PAGES, SERVICE_AREAS } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Spa Central Massage | Metro Manila Outcall Service",
  description:
    "Learn about Spa Central Massage, serving Metro Manila homes, condos and hotels since 2011 with TESDA NC II accredited therapists and clear booking details.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <InteriorPage
      eyebrow="A LITTLE ABOUT US"
      title="About Spa Central Massage in Metro Manila."
      intro="Spa Central Massage has been providing massage and wellness services across Metro Manila since 2011."
    >
      <section className="section">
        <div className="container story-layout">
          <div className="story-lead">
            <p className="eyebrow">ESTABLISHED IN 2011</p>
            <h2>Professional care, in the comfort of your space.</h2>
          </div>
          <div className="story-copy">
            <p>
              Spa Central Massage, also operating as Central Massage and Spa,
              specializes in outcall massage appointments. Experienced
              therapists travel to customers’ homes, condominiums and hotels
              across Metro Manila.
            </p>
            <p>
              We make it easier to arrange the treatment you prefer, understand
              the listed rates and confirm appointment details before the
              therapist is dispatched.
            </p>
            <p>
              Our male and female massage therapists are TESDA NC II accredited.
              Every appointment is strictly professional.
            </p>
            <BookingLink>Arrange an appointment</BookingLink>
          </div>
        </div>
      </section>

      <section className="section therapist-section">
        <div className="container therapist-layout">
          <div>
            <p className="eyebrow">OUR THERAPISTS</p>
            <h2>Care that comes with professional standards.</h2>
          </div>
          <div>
            <p>
              Spa Central Massage works with male and female massage
              therapists with TESDA NC II accreditation, providing professional
              care at customers’ homes, condominiums and hotels.
            </p>
            <p className="therapist-promise">
              <span aria-hidden="true">✦</span>
              Strictly professional massage only.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT MATTERS TO US"
            title="A considered experience, at every step."
          />
          <div className="values-grid">
            <article><span>01</span><h2>Professional</h2><p>Well-trained therapists with TESDA NC II accreditation, and a professional standard of care.</p></article>
            <article><span>02</span><h2>Transparent</h2><p>Clear listed pricing, a two-hour minimum per therapist and no hidden charges.</p></article>
            <article><span>03</span><h2>Convenient</h2><p>Home, condo and hotel appointments in the Metro Manila areas we serve.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-coverage">
          <div>
            <p className="eyebrow">SERVING METRO MANILA</p>
            <h2>We come to you.</h2>
            <p>
              Our outcall massage service covers these cities. Get in touch to
              confirm availability for your specific location.
            </p>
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
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}
