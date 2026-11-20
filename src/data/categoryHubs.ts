import type { CategoryHubContent } from "@/pages/CategoryHubPage";

export interface HubSeo {
  path: string;
  title: string;
  description: string;
  content: CategoryHubContent;
}

export const HUBS: Record<"indoor" | "outdoor" | "motorisation" | "roof-systems" | "custom-solutions", HubSeo> = {
  indoor: {
    path: "/products/indoor",
    title: "Indoor Blinds & Curtains Melbourne | Tiptop Blinds",
    description:
      "Indoor blinds, curtains and shutters made in Clayton for Melbourne homes. Roller, roman, sheer and more at factory-direct prices. Free measure & quote.",
    content: {
      label: "Indoor Window Furnishings",
      heading: "Indoor Blinds, Curtains & Shutters for Melbourne Homes",
      intro: [
        "The right window covering makes a room feel calm, private and comfortable. Our indoor range covers every window in the house, from bedrooms that need full blockout to living rooms that need soft, filtered light.",
        "Every blind, curtain and shutter is made to measure in our own factory in Clayton. Because we make it ourselves, you pay factory-direct prices, and you get a better fit than any ready-made product. Our team has been doing this for more than 65 years.",
        "Not sure where to start? Choose roller blinds for a clean, simple look. Pick sheer curtains to soften a room and keep daytime privacy. Go with shutters for a classic finish that lasts for decades. Or mix a blind with a curtain for day and night control.",
        "We offer a free measure and quote anywhere in Melbourne. A consultant brings fabric samples to your home, checks every window and gives you a clear price with no pressure. You can also visit our Clayton showroom to see and touch the full range.",
      ],
      links: [
        { to: "/products/blinds/roller-blinds", name: "Roller Blinds", blurb: "Blockout, sunscreen and light-filtering roller blinds for any room." },
        { to: "/products/blinds/blockout-blinds", name: "Blockout Blinds", blurb: "Full light control for bedrooms, nurseries and media rooms." },
        { to: "/products/blinds/sheer-roller-blinds", name: "Sheer Roller Blinds", blurb: "Soft daylight and a clear view out, with daytime privacy." },
        { to: "/products/blinds/double-roller-blinds", name: "Double Roller Blinds", blurb: "Sunscreen and blockout on one bracket for day and night." },
        { to: "/products/curtains/sheer-curtains", name: "Sheer Curtains", blurb: "S-fold and pencil pleat sheers that soften any space." },
        { to: "/products/curtains/double-curtains", name: "Double Curtains", blurb: "A sheer and a blockout layer for full flexibility." },
        { to: "/products/curtains/roman-blinds", name: "Roman Blinds", blurb: "Fabric blinds that fold into neat, elegant pleats." },
        { to: "/products/shutters", name: "Plantation Shutters", blurb: "Timeless shutters built to last in Melbourne homes." },
      ],
    },
  },
  motorisation: {
    path: "/products/motorisation",
    title: "Motorised Blinds & Curtains Melbourne | Tiptop Blinds",
    description:
      "Motorised blinds, curtains and outdoor blinds for Melbourne homes. Remote, app and smart home control, made in Clayton. Free measure & quote.",
    content: {
      label: "Motorisation",
      heading: "Motorised Blinds & Curtains in Melbourne",
      intro: [
        "Motorised window furnishings open and close at the touch of a button. They are ideal for high windows, tall voids, wide glass doors and anyone who wants their home to run a little easier each day.",
        "You can control them with a remote, a wall switch, your phone or your smart home system. Set timers so blinds close in the afternoon heat and open again in the morning. That helps protect floors and furniture from sun damage and keeps rooms cooler in summer.",
        "Our motorised roller blinds, curtains and outdoor blinds are made to measure in our Clayton factory at factory-direct prices. We plan the wiring or battery options with you, install everything and show you how it all works before we leave.",
        "Book a free measure and quote anywhere in Melbourne. A consultant will check your windows, talk through the motor and control options that suit your home, and give you a clear price. You can also try the motors for yourself in our Clayton showroom.",
      ],
      links: [
        { to: "/products/motorisation/motorised-roller-blinds", name: "Motorised Roller Blinds", blurb: "Quiet motors for roller blinds, with remote and app control." },
        { to: "/products/motorisation/motorised-curtains", name: "Motorised Curtains", blurb: "Electric curtain tracks for sheers and blockout drapes." },
        { to: "/products/motorisation/motorised-outdoor-blinds", name: "Motorised Outdoor Blinds", blurb: "Automated outdoor blinds for alfresco areas and patios." },
        { to: "/products/motorisation/accessories", name: "Motorisation Accessories", blurb: "Remotes, wall switches, hubs and sensors." },
      ],
    },
  },
  "roof-systems": {
    path: "/products/outdoor/external-roof-systems",
    title: "Outdoor Roof Systems Melbourne | Pergolas | Tiptop Blinds",
    description:
      "Outdoor roof systems, pergola blinds and awnings for Melbourne homes. Made in Clayton at factory-direct prices. Free measure & quote.",
    content: {
      label: "Roof Systems",
      heading: "Outdoor Roof Systems & Pergola Solutions in Melbourne",
      intro: [
        "Melbourne weather can change in minutes. An outdoor roof system lets you use your deck, patio or alfresco area in sun, wind and light rain, so the space works for more of the year.",
        "Our retractable and louvred roof systems give you shade when you want it and open sky when you don't. Pair them with Zipscreen side blinds to block wind and low sun, or add a folding arm awning to extend shade over a deck or window.",
        "Everything is measured by our own team and made to suit your space. We work from our factory in Clayton, so you get factory-direct prices and a local crew who has been installing outdoor shade across Melbourne for more than 65 years.",
        "Book a free measure and quote. A consultant will visit your home anywhere in Melbourne, look at your outdoor area, explain the options that suit it and give you a clear price. You can also see working outdoor systems at our Clayton showroom.",
      ],
      links: [
        { to: "/products/outdoor/external-roof-systems", name: "External Roof Systems", blurb: "Retractable and louvred roofs for alfresco living." },
        { to: "/products/outdoor/zipscreens", name: "Zipscreen Blinds", blurb: "Side-channel outdoor blinds that block wind and sun." },
        { to: "/products/awnings/folding-arm-awnings", name: "Folding Arm Awnings", blurb: "Retractable shade for decks, patios and windows." },
        { to: "/products/outdoor/external-venetians", name: "External Venetians", blurb: "Adjustable outdoor slats for heat and light control." },
      ],
    },
  },
  "custom-solutions": {
    path: "/products/custom-solutions",
    title: "Custom Window Solutions Melbourne | Tiptop Blinds",
    description:
      "Custom window solutions for tricky Melbourne windows: skylights, voids, bay windows and more. Made in Clayton. Free measure & quote.",
    content: {
      label: "Custom Solutions",
      heading: "Custom Window Solutions for Tricky Spaces",
      intro: [
        "Some windows are hard to cover. Skylights, tall voids, angled glass, bay windows and wide corner openings often need more than an off-the-shelf blind. That is where our custom work comes in.",
        "We measure every window ourselves and make each product in our factory in Clayton. Because we control the whole process, we can build blinds, curtains and tracks to unusual sizes and shapes, and still keep prices factory-direct.",
        "Our team has solved problem windows for architects, builders and homeowners across Melbourne for more than 65 years. We can work from your plans before the build is finished, so wiring for motors and brackets for tracks are ready when you need them.",
        "Book a free measure and quote anywhere in Melbourne. A consultant will look at the tricky spots, explain what will work and give you a clear price. You can also bring photos or plans to our Clayton showroom and talk it through in person.",
      ],
      links: [
        { to: "/custom-blinds-melbourne", name: "Custom Blinds", blurb: "Made-to-measure blinds for any window size or shape." },
        { to: "/products/blinds/skylight-blinds", name: "Skylight Blinds", blurb: "Manual and motorised blinds for roof windows." },
        { to: "/products/motorisation/motorised-curtains", name: "Motorised Void Curtains", blurb: "Electric tracks for tall voids and hard-to-reach glass." },
        { to: "/projects", name: "Our Projects", blurb: "See how we have solved complex windows in real homes." },
      ],
    },
  },
  outdoor: {
    path: "/products/outdoor",
    title: "Outdoor Blinds Melbourne | Zipscreens & Awnings | Tiptop Blinds",
    description:
      "Outdoor blinds, Zipscreens, awnings, external venetians and roof systems for Melbourne homes. Made in Clayton. Free measure & quote.",
    content: {
      label: "Outdoor",
      heading: "Outdoor Blinds Melbourne",
      intro: [
        "Melbourne weather can change in minutes. The right outdoor blinds and awnings let you use your deck, patio or alfresco area in sun, wind and light rain, so the space works for more of the year.",
        "Our outdoor range covers Zipscreen side-channel blinds, folding arm awnings, external venetians and retractable roof systems. Many can be motorised, so shade drops at the touch of a button or on a timer.",
        "Everything is measured by our own team and made to suit your space in our Clayton factory. You get factory-direct prices and a local crew that has been installing outdoor shade across Melbourne for more than 65 years.",
        "Book a free measure and quote anywhere in Melbourne. A consultant will look at your outdoor area, explain the options that suit it and give you a clear price. You can also see working outdoor systems at our Clayton showroom.",
      ],
      links: [
        { to: "/products/outdoor/zipscreens", name: "Zipscreen Outdoor Blinds", blurb: "Side-channel outdoor blinds that block wind, sun and insects." },
        { to: "/products/awnings/folding-arm-awnings", name: "Folding Arm Awnings", blurb: "Retractable shade for decks, patios and windows." },
        { to: "/products/awnings", name: "Awnings", blurb: "Compare every awning style for your home." },
        { to: "/products/outdoor/external-venetians", name: "External Venetians", blurb: "Adjustable outdoor slats for heat and light control." },
        { to: "/products/outdoor/external-roof-systems", name: "External Roof Systems", blurb: "Retractable and louvred roofs for alfresco living." },
        { to: "/products/motorisation/motorised-outdoor-blinds", name: "Motorised Outdoor Blinds", blurb: "Automated outdoor blinds and awnings with remote or app control." },
      ],
    },
  },
};

export function hubHead(key: keyof typeof HUBS) {
  const h = HUBS[key];
  return {
    meta: [
      { title: h.title },
      { name: "description", content: h.description },
      { property: "og:title", content: h.title },
      { property: "og:description", content: h.description },
      { property: "og:type", content: "website" },
    ],
  };
}
