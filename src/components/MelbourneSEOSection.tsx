import { Link } from "@/lib/router-compat";

import { motion } from "framer-motion";
import { Check, MapPin, Star } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

interface ComparisonRow {
  feature: string;
  tiptop: string;
  generic: string;
}

interface MelbourneSEOSectionProps {
  /** Primary keyword e.g. "Roller Blinds Melbourne" */
  keyword: string;
  /** Headline shown above the FAQ block */
  heading: string;
  /** 1–2 sentence direct answer (~40–60 words) for AI/Speakable */
  tldr: string;
  /** 4–6 bullets that summarise the offer for AI overviews */
  takeaways: string[];
  /** FAQ items rendered visibly AND emitted as JSON-LD FAQPage */
  faqs: FAQ[];
  /** Optional comparison table rows (Tip Top vs generic competitor) */
  comparison?: { heading: string; rows: ComparisonRow[] };
  /** Canonical page path (used inside Speakable schema) */
  pagePath: string;
  /** Optional link to a deeper pillar page */
  pillarLink?: { href: string; label: string };
}

/**
 * Drop-in SEO booster section that:
 *  - Adds a visible TL;DR + takeaways block (helps AI Overviews quote us)
 *  - Renders a city-targeted FAQ accordion
 *  - Emits FAQPage + Speakable JSON-LD scoped to the page
 *  - Optional comparison table (lifts dwell time + matches commercial-intent SERPs)
 *
 * Designed to push page-2 commercial keywords like
 * "roller blinds melbourne", "retractable awnings melbourne",
 * "venetian blinds melbourne" onto page 1.
 */
const MelbourneSEOSection = ({
  keyword,
  heading,
  tldr,
  takeaways,
  faqs,
  comparison,
  pagePath,
  pillarLink,
}: MelbourneSEOSectionProps) => {
  const canonical = `https://tiptopblinds.com.au${pagePath}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: canonical,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".seo-tldr", ".seo-takeaways"],
    },
  };

  return (
    <section className="bg-secondary/30 py-20 lg:py-28">
      {/* JSON-LD: Google accepts JSON-LD anywhere in the DOM */}
      <script suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script suppressHydrationWarning
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />

      <div className="container mx-auto px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">
            <MapPin className="w-4 h-4" />
            {keyword}
          </div>
          <h2 className="text-3xl lg:text-5xl font-light mb-8 leading-tight">
            {heading}
          </h2>

          {/* TL;DR — direct-answer block for AI Overviews & Speakable */}
          <div className="seo-tldr bg-background border-l-4 border-primary p-6 lg:p-8 mb-10 rounded-r">
            <div className="text-xs uppercase tracking-[0.2em] text-primary mb-3 font-medium">
              Quick Answer
            </div>
            <p className="text-lg lg:text-xl leading-relaxed text-body">{tldr}</p>
          </div>

          {/* Key takeaways — scannable bullets AI models cite */}
          <div className="seo-takeaways mb-12">
            <h3 className="text-xl font-medium mb-4">Key Takeaways</h3>
            <ul className="space-y-3">
              {takeaways.map((t, i) => (
                <li key={i} className="flex gap-3 text-body">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {comparison && (
            <div className="mb-12">
              <h3 className="text-xl font-medium mb-4">{comparison.heading}</h3>
              <div className="overflow-x-auto border border-border rounded">
                <table className="w-full text-left">
                  <thead className="bg-background">
                    <tr>
                      <th className="p-4 font-medium text-sm uppercase tracking-wider">
                        Feature
                      </th>
                      <th className="p-4 font-medium text-sm uppercase tracking-wider text-primary">
                        Tip Top Blinds
                      </th>
                      <th className="p-4 font-medium text-sm uppercase tracking-wider text-muted-foreground">
                        Typical Melbourne Supplier
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.rows.map((row, i) => (
                      <tr key={i} className="border-t border-border">
                        <td className="p-4 font-medium text-body">{row.feature}</td>
                        <td className="p-4 text-body">{row.tiptop}</td>
                        <td className="p-4 text-muted-foreground">{row.generic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-2xl lg:text-3xl font-light mb-6">
              {keyword} — Common Questions
            </h3>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <details
                  key={i}
                  className="group bg-background border border-border rounded p-6 hover:border-primary/40 transition-colors"
                >
                  <summary className="cursor-pointer font-medium text-lg list-none flex justify-between items-start gap-4">
                    <span>{f.question}</span>
                    <span className="text-primary text-2xl leading-none group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-body leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
            {pillarLink && (
              <div className="mt-8">
                <Link
                  to={pillarLink.href}
                  className="inline-flex items-center gap-2 text-base font-medium text-primary underline-offset-4 hover:underline"
                >
                  {pillarLink.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>

          <div className="mt-12 flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span>
              <a href="https://share.google/nThiDm4lLxlinNIVT" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">4.3 Google rating (262 reviews)</a> · 70+ years in business · Factory-direct prices ·{" "}
              <Link to="/showroom" className="underline hover:text-primary">
                Visit our Clayton showroom
              </Link>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MelbourneSEOSection;
