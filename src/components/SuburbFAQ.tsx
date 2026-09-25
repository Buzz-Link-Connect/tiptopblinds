import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { getSuburbBySlug } from "@/data/serviceAreas";
import { getSuburbHubContent } from "@/data/suburbHubContent";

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
  void productName;
  void distanceFromShowroom;
  const suburb = getSuburbBySlug(suburbSlug);
  if (!suburb) return null;
  const faqs = getSuburbHubContent(suburb).faqs.map((faq) => ({ q: faq.question, a: faq.answer }));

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
              Servicing {suburbName} — <em className="italic">Common Questions</em>
            </h2>
            <p className="text-body">
              Practical answers about local measure visits, the Clayton showroom and installation timing.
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
