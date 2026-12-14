import { InteriorPage } from "@/components/SiteChrome";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy | Spa Central Massage",
  description:
    "Read how Spa Central Massage handles website booking requests, phone and SMS inquiries, and Google Analytics data on this website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <InteriorPage
      eyebrow="YOUR INFORMATION"
      title="Privacy notice."
      intro="A clear explanation of what happens when you browse this website or prepare a booking request."
    >
      <section className="section legal-section">
        <div className="container legal-copy">
          <p className="legal-updated">Last updated: December 2026</p>
          <h2>Information entered in the booking form</h2>
          <p>
            When you submit a booking request, the information you provide is
            sent to Spa Central Massage through Resend, our email delivery
            provider, so the business can respond and coordinate your requested
            appointment. This website does not maintain a booking database.
            Resend and the business may process or retain the information under
            their respective privacy practices.
          </p>
          <h2>Information you share with the business</h2>
          <p>
            Information you choose to share by phone or SMS is handled by Spa
            Central Massage to respond to your inquiry and coordinate your
            requested appointment. Contact the business directly if you have
            questions about information you have sent them.
          </p>
          <h2>Website analytics and storage</h2>
          <p>
            This website uses Google Analytics to measure website usage.
            Google Analytics may collect usage and device information and use
            cookies or similar technologies. For details about how Google
            handles this information, read the{" "}
            <a href="https://policies.google.com/privacy">
              Google Privacy Policy
            </a>
            . Your browser and hosting provider may also process standard
            technical information to deliver and protect the website.
          </p>
          <h2>Changes and questions</h2>
          <p>
            This notice may be updated when website features change. For
            questions about a booking inquiry you sent, please contact Spa
            Central Massage using the numbers on the contact page.
          </p>
        </div>
      </section>
    </InteriorPage>
  );
}
