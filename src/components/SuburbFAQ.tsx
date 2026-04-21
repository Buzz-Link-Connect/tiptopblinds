import { useEffect } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

interface SuburbFAQProps {
  suburbName: string;
  suburbSlug: string;
  region: string;
  productName?: string;
  /** Distance label like "just 3km" — optional, falls back to "a short drive" */
  distanceFromShowroom?: string;
}

/**
 * Suburb-specific FAQ block answering common local questions
 * (parking, lead times, measurement process, service area, motorisation).
 *
 * Includes inline FAQPage JSON-LD schema for SEO rich results.
 */
const SuburbFAQ = ({
  suburbName,
  suburbSlug,
  region,
  productName,
  distanceFromShowroom,
}: SuburbFAQProps) => {
  const subject = productName ? productName.toLowerCase() : "window furnishings";
  const distance = distanceFromShowroom || "a short drive";

  const faqs = [
    {
      q: `Do you service ${suburbName} and the surrounding ${region} area?`,
      a: `Yes — ${suburbName} is one of our regular service areas. Our team visits ${suburbName} homes multiple times each week for free measure-and-quote consultations and installations of ${subject}. Our Clayton showroom is ${distance} from ${suburbName}, so we're well placed to look after the wider ${region} community.`,
    },
    {
      q: `What's the typical lead time for ${subject} in ${suburbName}?`,
      a: `From your free in-home measure to installation, most ${subject} orders in ${suburbName} are completed within 2–4 weeks. Custom fabrics, motorised options, or larger projects (whole-of-home installs) may take 4–6 weeks. Because everything is made-to-measure in our Clayton factory, we control the timeline end-to-end and avoid the long shipping delays that come with imported products.`,
    },
    {
      q: `How does the free measure & quote process work in ${suburbName}?`,
      a: `It's simple: book online or call (03) 9544 4999, and one of our consultants will visit your ${suburbName} home at a time that suits you (including evenings and Saturdays). They'll bring fabric samples, measure every window precisely, talk through your design goals, and provide a written, no-obligation quote on the spot. There is no charge and no pressure.`,
    },
    {
      q: `Is parking and access easy when your team visits ${suburbName}?`,
      a: `Yes — our installation vans are mid-size and fit comfortably in standard ${suburbName} driveways and street parking. For apartments, townhouses, or properties with restricted access, just let us know at booking and we'll plan accordingly (loading zones, lift bookings, or building manager notice). We always arrive on time and tidy up before we leave.`,
    },
    {
      q: `Do you offer motorised or smart-home ${subject} in ${suburbName}?`,
      a: `Absolutely. Most of our ${subject} can be motorised with battery, rechargeable, or hardwired motors. We work with Somfy and Alpha systems and can integrate with Google Home, Amazon Alexa, and Apple HomeKit. For hardwired installations in ${suburbName}, we coordinate the licensed electrician on your behalf.`,
    },
    {
      q: `Can I visit your showroom before deciding?`,
      a: `Yes, and we strongly recommend it. Our Clayton showroom at 46-50 Buckland Street is ${distance} from ${suburbName} and displays the full range of ${subject} working in real life — fabrics, mechanisms, motorisation, and finishes. We're open Monday–Friday 9am–5pm and Sunday 9am–1pm. Bookings aren't required but help us give you focused time.`,
    },
    {
      q: `What warranty and after-sales support do you offer in ${suburbName}?`,
      a: `Every product comes with a 5-year warranty covering both materials and installation workmanship. Because we manufacture locally and our installation team is in-house, any service or adjustment requests in ${suburbName} are typically handled within 5–7 business days. We've been looking after Melbourne homes for 65+ years — long-term support is part of how we do business.`,
    },
  ];

  // Inject FAQPage JSON-LD schema
  useEffect(() => {
    const id = `suburb-faq-${suburbSlug}-${productName || "general"}`;
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };

    const existing = document.getElementById(id);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [suburbSlug, productName]);

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-accent mb-4">
              <HelpCircle className="w-4 h-4" />
              <span className="label-uppercase">Local FAQs</span>
            </div>
            <h2 className="heading-section text-foreground mb-4">
              {productName ? `${productName} in ${suburbName}` : `Servicing ${suburbName}`} — <em className="italic">Common Questions</em>
            </h2>
            <p className="text-body">
              Everything {suburbName} homeowners ask us about lead times, measure visits, parking, and after-sales support.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            className="w-full"
            onValueChange={(value) => {
              // Only fire on expand (value is the opened item; empty string means closed)
              if (!value) return;
              const idx = parseInt(value.replace("faq-", ""), 10);
              const faq = faqs[idx];
              if (!faq) return;

              const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
              w.dataLayer = w.dataLayer || [];
              w.dataLayer.push({
                event: "faq_expand",
                faq_question: faq.q,
                faq_position: idx + 1,
                faq_suburb: suburbName,
                faq_suburb_slug: suburbSlug,
                faq_region: region,
                faq_product: productName || "general",
                page_path: window.location.pathname,
              });
            }}
          >
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-b border-border/60">
                <AccordionTrigger className="text-left text-foreground hover:no-underline py-5 text-base font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-body pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default SuburbFAQ;
