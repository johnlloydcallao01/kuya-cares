import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  BookingLink,
  InteriorPage,
  SectionHeading,
} from "@/components/SiteChrome";
import { HOURLY_SERVICE_RATE, LOCAL_SERVICE_PAGES } from "@/lib/site-data";
import { createPageMetadata } from "@/lib/seo";

type LocalServicePageProps = {
  params: Promise<{ slug: string }>;
};

function getLocalServicePage(slug: string) {
  return LOCAL_SERVICE_PAGES.find((page) => page.slug === slug);
}

export function generateStaticParams() {
  return LOCAL_SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: LocalServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getLocalServicePage(slug);

  if (!page) {
    notFound();
  }

  return createPageMetadata({
    title: page.titleTag,
    description: page.description,
    path: `/service-areas/${page.slug}`,
  });
}

export default async function LocalServicePage({
  params,
}: LocalServicePageProps) {
  const { slug } = await params;
  const page = getLocalServicePage(slug);

  if (!page) {
    notFound();
  }

  return (
    <InteriorPage
      eyebrow={page.eyebrow}
      title={page.title}
      intro={page.intro}
    >
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={`LOCAL APPOINTMENTS · ${page.city.toUpperCase()}`}
            title={page.locationHeading}
            description={page.locationDetails}
          />
          <div className="values-grid">
            <article>
              <span>01</span>
              <h2>Home, condo or hotel</h2>
              <p>
                Request a home service massage or an appointment at your
                condominium or hotel in {page.city}. Exact address and
                availability must be confirmed before booking.
              </p>
            </article>
            <article>
              <span>02</span>
              <h2>{page.treatmentHeading}</h2>
              <p>{page.treatmentDetails}</p>
            </article>
            <article>
              <span>03</span>
              <h2>Clear rates before you book</h2>
              <p>
                Listed massage services start at ₱{HOURLY_SERVICE_RATE} per
                hour, with a two-hour minimum per therapist. Confirm the
                treatment, total price and any applicable travel fee with us.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="PROFESSIONAL OUTCALL MASSAGE"
            title={`Arrange a massage in ${page.city}`}
            description="Our male and female massage therapists are TESDA NC II accredited. Share your location, preferred treatment and schedule so we can confirm the booking details."
            align="center"
          />
          <div className="centered-links">
            <BookingLink>Check availability</BookingLink>
            <Link className="text-link" href="/pricing">
              View massage rates <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" href="/service-areas">
              See all service areas <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}
