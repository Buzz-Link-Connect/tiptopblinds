import { caseStudySummary, type CaseStudy } from "@/data/projectCaseStudies";
import { CASE_STUDY_SHARE_IMAGES } from "@/data/caseStudyShareImages";
import { mediaSize } from "@/data/caseStudyMediaSizes";
import { caseStudyService } from "@/lib/caseStudyService";

const SITE = "https://tiptopblinds.com.au";
const BUSINESS = { "@id": `${SITE}/#business` };
const WEBSITE = { "@id": `${SITE}/#website` };
const absoluteUrl = (src: string) => src.startsWith("http") ? src : SITE + src;

/** The day every case-study page last changed in a meaningful way; the sitemap's lastmod uses the same date. */
export const CASE_STUDY_LAST_REVISED = "2026-12-17";

/** "2024-12" becomes "2024-12-01" so every date in structured data is a full ISO date. */
const isoDate = (value: string) => /^\d{4}-\d{2}$/.test(value) ? `${value}-01` : value;

export const caseStudyLocationLine = (project: CaseStudy) => project.address
  ? `${project.address}, ${project.suburb} VIC${project.postcode ? ` ${project.postcode}` : ""}`
  : `${project.suburb === "Melbourne" ? "Melbourne" : `${project.suburb}, Melbourne`} VIC${project.postcode ? ` ${project.postcode}` : ""}`;

/** Title, description, address and share image for a case study, shared by the page head and its structured data. */
export function caseStudySeo(project: CaseStudy) {
  const summary = caseStudySummary(project);
  const hero = project.media?.find((item) => item.kind !== "video");
  const share = CASE_STUDY_SHARE_IMAGES[project.id];
  return {
    url: `${SITE}/projects/case-studies/${project.id}`,
    title: project.seoTitle ?? `${project.title} | Tiptop Blinds`,
    description: project.seoDescription ?? (summary.length > 155 ? summary.slice(0, 152).replace(/\s+\S*$/, "") + "…" : summary),
    /** 1200x630 crop of the hero photo for link previews. */
    shareImage: share ? { url: absoluteUrl(share), width: 1200, height: 630, alt: hero?.alt ?? project.title } : undefined,
  };
}

/** One structured-data graph for a case study, shared by every page design. */
export function caseStudySchema(project: CaseStudy) {
  const { url, title, description } = caseStudySeo(project);
  const summary = caseStudySummary(project);
  const photos = project.media?.filter((m) => m.kind !== "video") ?? [];
  const videos = project.media?.filter((m) => m.kind === "video") ?? [];
  const published = project.datePublished ?? (project.completedDate ? isoDate(project.completedDate) : undefined);
  const modified = published && published > CASE_STUDY_LAST_REVISED ? published : CASE_STUDY_LAST_REVISED;
  const dates = published ? { datePublished: published, dateModified: modified } : {};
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
  // Photos and clips sit inside the article: the sitewide normaliser keeps one top-level entity per type.
  const images = photos.map((photo, index) => {
    const size = mediaSize(photo.src);
    return {
      "@type": "ImageObject",
      "@id": `${url}#image-${index + 1}`,
      url: absoluteUrl(photo.src),
      contentUrl: absoluteUrl(photo.src),
      caption: photo.alt,
      ...(size ? { width: size[0], height: size[1] } : {}),
    };
  });
  const firstPhoto = photos[0];
  const clips = videos.map((video) => {
    const thumbnail = video.poster ?? firstPhoto?.src;
    return {
      "@type": "VideoObject",
      name: video.alt,
      description: `${video.alt}. ${project.title}, a Tiptop Blinds project in ${project.suburb}.`,
      contentUrl: absoluteUrl(video.src),
      ...(thumbnail ? { thumbnailUrl: absoluteUrl(thumbnail) } : {}),
      uploadDate: published ?? CASE_STUDY_LAST_REVISED,
    };
  });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-AU",
        isPartOf: WEBSITE,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#project` },
        ...(images.length ? { primaryImageOfPage: { "@id": `${url}#image-1` } } : {}),
        ...dates,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "Tiptop Blinds",
        inLanguage: "en-AU",
        publisher: BUSINESS,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#project`,
        headline: project.h1 ?? project.title,
        name: project.title,
        description: summary,
        url,
        inLanguage: "en-AU",
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: WEBSITE,
        author: BUSINESS,
        publisher: BUSINESS,
        ...dates,
        ...(images.length ? { image: images } : {}),
        about: project.products.map((product) => ({
          "@type": "Thing",
          name: product.name,
          ...(product.detail ? { description: product.detail } : {}),
          ...(product.href ? { url: SITE + product.href } : {}),
        })),
        // Suburb only: client street addresses never appear in structured data.
        contentLocation: {
          "@type": "Place",
          name: `${project.suburb}, VIC`,
          address: {
            "@type": "PostalAddress",
            addressLocality: project.suburb,
            addressRegion: "VIC",
            ...(project.postcode ? { postalCode: project.postcode } : {}),
            addressCountry: "AU",
          },
        },
        ...(contributors.length ? { contributor: contributors } : {}),
        articleBody: fullText,
        ...(clips.length ? { video: clips } : {}),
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
