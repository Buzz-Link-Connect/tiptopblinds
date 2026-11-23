import { SHOWROOM_GEO } from "@/data/suburbCoordinates";

// Explicit search copy: never derive the showroom description from image captions.
export const SHOWROOM_TITLE = "Blinds & Curtains Showroom Clayton | Tiptop Blinds";
export const SHOWROOM_DESCRIPTION = "Visit the Tiptop Blinds showroom at 46–50 Buckland Street, Clayton VIC 3168. See and touch blinds, curtains, shutters and awnings. Call (03) 9544 4999.";
export const SHOWROOM_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
      { "@type": "ListItem", position: 2, name: "Showroom", item: "https://tiptopblinds.com.au/showroom" },
    ] },
    {
      "@type": ["LocalBusiness", "FurnitureStore"],
      "@id": "https://tiptopblinds.com.au/showroom#showroom",
      name: "Tiptop Blinds",
      description: SHOWROOM_DESCRIPTION,
      url: "https://tiptopblinds.com.au/showroom",
      address: { "@type": "PostalAddress", streetAddress: "46–50 Buckland Street", addressLocality: "Clayton", addressRegion: "VIC", postalCode: "3168", addressCountry: "AU" },
      telephone: "(03) 9544 4999",
      geo: { "@type": "GeoCoordinates", latitude: SHOWROOM_GEO.latitude, longitude: SHOWROOM_GEO.longitude },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday"], opens: "08:30", closes: "17:00" }, { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "08:30", closes: "15:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:30", closes: "12:30" },
      ],
    },
  ],
};