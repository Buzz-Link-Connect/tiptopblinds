import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { applySeoMeta } from "@/lib/seoMeta";

const TermsOfService = () => {
  useEffect(() => {
    const cleanup = applySeoMeta({
      title: "Terms of Service | Tip Top Blinds",
      description:
        "Read the Tip Top Blinds terms of service for using our website, including intellectual property, external links and liability.",
      canonicalUrl: "https://tiptopblinds.com.au/terms",
      ogUrl: "https://tiptopblinds.com.au/terms",
      ogType: "website",
    });

    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.id = "terms-jsonld";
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
          name: "Terms of Service",
          item: "https://tiptopblinds.com.au/terms",
        },
      ],
    });
    document.head.appendChild(s);

    return () => {
      cleanup();
      document.getElementById("terms-jsonld")?.remove();
    };
  }, []);

  return (
    <Layout>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Legal</span>
          <h1 className="heading-display text-foreground mb-6">
            Terms of Service
          </h1>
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
              <p className="text-body">
                This page is maintained by Tip Top Blinds to set out the terms
                for using our website. It is not legal advice. If you need
                help understanding these terms, please contact us.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Acceptance of terms
              </h2>
              <p className="text-body">
                By accessing or using the Tip Top Blinds website, you agree to
                these terms. If you do not agree, please do not use the site.
                We may update these terms at any time, and continued use of the
                site means you accept the updated terms.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Use of the site
              </h2>
              <p className="text-body mb-4">
                You agree to use this website only for lawful purposes and in a
                way that does not harm the site or interfere with anyone
                else&apos;s use of it.
              </p>
              <p className="text-body">
                The information on this site is general in nature. Product
                descriptions, images and pricing are provided as a guide only.
                Always confirm details with us before placing an order.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Intellectual property
              </h2>
              <p className="text-body">
                All content on this site — including text, images, logos,
                product photos and videos — is owned by or licensed to Tip Top
                Blinds. You may view and share links to the site, but you may
                not copy, reproduce or republish content without our written
                permission.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                External links
              </h2>
              <p className="text-body">
                Our site may include links to third-party websites or services
                such as Calendly, Google Maps and social media platforms. We are
                not responsible for the content, privacy practices or terms of
                those third-party sites.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Disclaimer and liability
              </h2>
              <p className="text-body mb-4">
                We do our best to keep the information on this site accurate and
                up to date. However, we do not guarantee that everything is
                error-free or complete.
              </p>
              <p className="text-body">
                To the extent permitted by law, Tip Top Blinds is not liable
                for any loss or damage arising from your use of this website or
                reliance on its content. For product-specific advice, please
                speak with our team.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Governing law
              </h2>
              <p className="text-body">
                These terms are governed by the laws of Victoria, Australia.
                Any disputes will be dealt with in the courts of Victoria.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Changes to these terms
              </h2>
              <p className="text-body">
                We may change these terms from time to time. The effective date
                at the top of the page shows when they were last updated.
              </p>
            </div>

            <div>
              <h2 className="heading-subsection text-foreground mb-4">
                Contact us
              </h2>
              <p className="text-body">
                If you have questions about these terms, please contact us at{" "}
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
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TermsOfService;
