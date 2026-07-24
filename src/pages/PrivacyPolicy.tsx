import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { applySeoMeta } from "@/lib/seoMeta";

const PrivacyPolicy = () => {
  useEffect(() => {
    const cleanup = applySeoMeta({
      title: "Privacy Policy | Tip Top Blinds",
      description:
        "Read the Tip Top Blinds privacy policy to learn how we collect, use and protect your personal information when you browse, enquire or book.",
      canonicalUrl: "https://tiptopblinds.com.au/privacy",
      ogUrl: "https://tiptopblinds.com.au/privacy",
      ogType: "website",
    });

    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "privacy-jsonld";
    s.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://tiptopblinds.com.au",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Privacy Policy",
          item: "https://tiptopblinds.com.au/privacy",
        },
      ],
    });
    document.head.appendChild(s);

    return () => {
      cleanup();
      document.getElementById("privacy-jsonld")?.remove();
    };
  }, []);

  return (
    <Layout>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Legal</span>
          <h1 className="heading-display text-foreground mb-6">Privacy Policy</h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Effective date: 20 July 2026
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto space-y-10">
            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                About this page
              </h2>
              <p className="text-body mb-4">
                This page is maintained by Tip Top Blinds to answer common
                privacy questions about our website and services.
              </p>
              <p className="text-body">
                We use a managed web platform to host this site. Some security
                and infrastructure protections are provided by that platform,
                while the data handling practices described here are our
                responsibility.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Who we are
              </h2>
              <p className="text-body">
                Tip Top Blinds
                <br />
                ABN 34 165 431 014
                <br />
                46-50 Buckland Street, Clayton VIC 3168
                <br />
                Phone:{" "}
                <a
                  href="tel:0395444999"
                  className="text-accent hover:underline"
                >
                  (03) 9544 4999
                </a>
                <br />
                Email:{" "}
                <a
                  href="mailto:info@tiptopblinds.com.au"
                  className="text-accent hover:underline"
                >
                  info@tiptopblinds.com.au
                </a>
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                What information we collect
              </h2>
              <p className="text-body mb-4">
                We only collect information that helps us respond to your
                enquiry or improve your experience.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-body">
                <li>
                  <strong>Contact details</strong> — name, phone number, email
                  address and suburb when you fill out a form.
                </li>
                <li>
                  <strong>Project details</strong> — window measurements,
                  photos, product preferences and property type when you
                  request a quote or use our estimator.
                </li>
                <li>
                  <strong>Booking details</strong> — preferred appointment
                  times when you book a showroom visit or consultation.
                </li>
                <li>
                  <strong>Usage data</strong> — pages visited, device type and
                  general location from cookies and analytics tools.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Cookies and analytics
              </h2>
              <p className="text-body mb-4">
                We use Google Analytics and Google Tag Manager to understand
                how visitors use our site. These tools set cookies that
                collect anonymous data such as pages viewed and time on site.
              </p>
              <p className="text-body">
                You can disable cookies through your browser settings. This
                will not stop you from using the site, but some features may
                work differently.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Third-party services
              </h2>
              <p className="text-body mb-4">
                We use trusted third-party services to run our business. Each
                has its own privacy policy:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-body">
                <li>
                  <strong>LeadConnector chat widget</strong> — for live chat and
                  lead capture.
                </li>
                <li>
                  <strong>Calendly</strong> — for booking showroom appointments
                  and consultations.
                </li>
                <li>
                  <strong>Buzzlink Connect</strong> — for storing enquiry
                  details and managing follow-ups.
                </li>
                <li>
                  <strong>Google Analytics / Google Tag Manager</strong> — for
                  website usage tracking.
                </li>
              </ul>
              <p className="text-body mt-4">
                We only share the information needed for these services to
                function. We do not sell your personal information.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                How we use your information
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-body">
                <li>Respond to enquiries and provide quotes.</li>
                <li>
                  Schedule showroom visits, measure-and-quote appointments and
                  installations.
                </li>
                <li>
                  Send follow-up information by email, SMS or phone where you
                  have agreed.
                </li>
                <li>Improve our website, products and customer experience.</li>
              </ul>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Data retention and security
              </h2>
              <p className="text-body mb-4">
                We keep your information for as long as needed to provide our
                services, respond to your enquiry, or as required by law.
              </p>
              <p className="text-body">
                We use reasonable administrative, technical and physical
                safeguards to protect your data. No online system can be
                guaranteed completely secure, so we encourage you to use strong
                passwords and keep your devices up to date.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Your rights
              </h2>
              <p className="text-body">
                You can ask us to access, correct or delete the personal
                information we hold about you. To make a request, contact us at{" "}
                <a
                  href="mailto:info@tiptopblinds.com.au"
                  className="text-accent hover:underline"
                >
                  info@tiptopblinds.com.au
                </a>{" "}
                or call{" "}
                <a
                  href="tel:0395444999"
                  className="text-accent hover:underline"
                >
                  (03) 9544 4999
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Updates to this policy
              </h2>
              <p className="text-body">
                We may update this policy from time to time. The effective date
                at the top of the page shows when it was last reviewed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
