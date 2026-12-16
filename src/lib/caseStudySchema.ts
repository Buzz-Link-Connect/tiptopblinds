import { caseStudySummary, type CaseStudy } from "@/data/projectCaseStudies";
import { caseStudyProductMentions } from "@/lib/productSchema";
import { caseStudyService } from "@/lib/caseStudyService";

const SITE = "https://tiptopblinds.com.au";
const absoluteUrl = (src: string) => src.startsWith("http") ? src : SITE + src;

export const caseStudyLocationLine = (project: CaseStudy) => project.address
  ? `${project.address}, ${project.suburb} VIC${project.postcode ? ` ${project.postcode}` : ""}`
  : `${project.suburb === "Melbourne" ? "Melbourne" : `${project.suburb}, Melbourne`} VIC${project.postcode ? ` ${project.postcode}` : ""}`;

/** One structured-data graph for a case study, shared by every page design. */
export function caseStudySchema(project: CaseStudy) {
  const url = `${SITE}/projects/case-studies/${project.id}`;
  const summary = caseStudySummary(project);
  const images = project.media?.filter((m) => m.kind !== "video") ?? [];
  const videos = project.media?.filter((m) => m.kind === "video") ?? [];
  const locationLine = caseStudyLocationLine(project);
  const fullText = [
    ...(project.challenge ?? []),
    ...(project.solution ?? []),
    ...(project.story ?? []),
    ...(project.sections?.flatMap((section) => section.paragraphs) ?? []),
    ...(project.result ? [project.result] : []),
  ].join("\n\n");
  const contributors = [project.architect, project.builder, project.client]
    .filter((name): name is string => Boolean(name))
    .map((name) => ({ "@type": "Organization", name }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        headline: project.h1 ?? project.title,
        url,
        abstract: summary,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        text: fullText,
        about: project.products.map((product) => product.name),
        ...(contributors.length ? { contributor: contributors } : {}),
        ...(project.datePublished ? { datePublished: project.datePublished } : {}),
        ...(project.completed && { dateCreated: project.completedDate ?? project.completed }),
        ...(images.length && { image: images.map((m) => absoluteUrl(m.src)) }),
        locationCreated: {
          "@type": "Place",
          name: locationLine,
          address: {
            "@type": "PostalAddress",
            ...(project.address && { streetAddress: project.address }),
            addressLocality: project.suburb,
            addressRegion: "VIC",
            ...(project.postcode && { postalCode: project.postcode }),
            addressCountry: "AU",
          },
        },
        creator: { "@type": "LocalBusiness", name: "Tiptop Blinds", url: SITE },
        mentions: caseStudyProductMentions(project.products),
        // Keep all clips on the project; the sitewide normaliser retains one top-level entity per type.
        ...(videos.length && { video: videos.map((v) => ({
          "@type": "VideoObject",
          name: v.alt,
          description: v.alt,
          contentUrl: absoluteUrl(v.src),
          ...(v.poster && { thumbnailUrl: absoluteUrl(v.poster) }),
          uploadDate: project.completedDate ?? project.completed ?? "2024-12-11",
        })) }),
        ...(project.testimonial && { review: { "@type": "Review", reviewBody: project.testimonial.quote, author: { "@type": "Person", name: project.testimonial.name } } }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/projects` },
          { "@type": "ListItem", position: 3, name: project.type, item: `${SITE}/projects` },
          { "@type": "ListItem", position: 4, name: project.title, item: url },
        ],
      },
      caseStudyService(project),
      ...(project.faqs?.length ? [{
        "@type": "FAQPage",
        "@id": `${url}#faqs`,
        mainEntity: project.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }] : []),
    ],
  };
}
