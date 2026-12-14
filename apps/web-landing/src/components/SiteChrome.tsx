import Image from "next/image";
import Link from "next/link";
import {
  ALTERNATE_NAME,
  HOLIDAY_PROMO,
  LOCAL_SERVICE_PAGES,
  PHONE_CONTACTS,
  SERVICE_AREAS,
  SITE_NAME,
} from "@/lib/site-data";
import HeaderContactMenu from "@/components/HeaderContactMenu";
import MobileNavMenu from "@/components/MobileNavMenu";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Areas" },
  { href: "/faq", label: "FAQs" },
];

function Brand({ priority = false }: { priority?: boolean }) {
  return (
    <Link aria-label={`${SITE_NAME} home`} className="brand" href="/">
      <Image
        alt="Spa Central Massage logo"
        className="brand-logo"
        height={720}
        priority={priority}
        src="/logo.png"
        width={1080}
      />
    </Link>
  );
}

function NavigationLinks() {
  return (
    <>
      {navigation.map((item) => (
        <Link href={item.href} key={item.href}>
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader() {
  return (
    <>
      <div className="announcement-bar">
        <p>
          <span aria-hidden="true" className="announcement-sparkle">
            ✦
          </span>
          Holiday special: {HOLIDAY_PROMO.duration} for {HOLIDAY_PROMO.price}
          <span className="announcement-separator">·</span>
          <Link href="/pricing">See promo details</Link>
        </p>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Brand priority />
          <nav aria-label="Main navigation" className="desktop-nav">
            <NavigationLinks />
            <HeaderContactMenu />
          </nav>
          <Link className="button button-dark header-book" href="/contact#booking">
            Book a massage <span aria-hidden="true">↗</span>
          </Link>
          <MobileNavMenu>
            <NavigationLinks />
            <HeaderContactMenu mobile />
            <Link className="button button-dark" href="/contact#booking">
              Book a massage <span aria-hidden="true">↗</span>
            </Link>
          </MobileNavMenu>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Brand />
            <p>
              Professional home, condo and hotel massage appointments across
              Metro Manila since 2011.
            </p>
            <p className="footer-alternate-name">Also operating as {ALTERNATE_NAME}.</p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link href="/services">Massage services</Link>
            <Link href="/pricing">Pricing &amp; promo</Link>
            <Link href="/about">About us</Link>
            <Link href="/service-areas">Service areas</Link>
            <Link href="/faq">Frequently asked questions</Link>
          </div>
          <div className="footer-column">
            <h2>Get in touch</h2>
            {PHONE_CONTACTS.map((phone) => (
              <a href={`tel:${phone.international}`} key={phone.international}>
                {phone.display}
              </a>
            ))}
            <Link className="footer-book-link" href="/contact#booking">
              Send a booking request <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="footer-areas">
          <span>Serving</span>
          {SERVICE_AREAS.map((area) => {
            const localPage = LOCAL_SERVICE_PAGES.find((page) =>
              page.city.startsWith(area),
            );

            return localPage ? (
              <Link href={`/service-areas/${localPage.slug}`} key={area}>
                {area}
              </Link>
            ) : (
              <span key={area}>{area}</span>
            );
          })}
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <div>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <p className="professional-note">Strictly professional massage only.</p>
        </div>
      </div>
    </footer>
  );
}

type InteriorPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
};

export function InteriorPage({
  eyebrow,
  title,
  intro,
  children,
}: InteriorPageProps) {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-intro">
          <div className="container page-intro-content">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="page-intro-copy">{intro}</p>
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export function BookingLink({
  children = "Book your appointment",
  className = "button button-dark",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link className={className} href="/contact#booking">
      {children} <span aria-hidden="true">↗</span>
    </Link>
  );
}
