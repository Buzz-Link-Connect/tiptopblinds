// Learning Centre topics follow the "Big 5" from Marcus Sheridan's Endless Customers:
// cost, problems, comparisons, reviews and best-of. Titles mirror the blog catalogue
// (see learningCentre.test.ts) so this page never imports the full article bodies.
export interface LearningArticle { slug: string; title: string; readTime: number }
export interface LearningTopic { id: string; label: string; question: string; intro: string; articles: LearningArticle[] }

export const learningTopics: LearningTopic[] = [
  {
    "id": "cost",
    "label": "Cost & pricing",
    "question": "What will it cost?",
    "intro": "Honest price ranges and what changes them, so you can plan before anyone visits.",
    "articles": [
      {
        "slug": "roller-blinds-cost-melbourne",
        "title": "How Much Do Roller Blinds Cost in Melbourne? (2026 Price Guide)",
        "readTime": 4
      },
      {
        "slug": "outdoor-blinds-cost-melbourne",
        "title": "How Much Do Outdoor Blinds Cost in Melbourne? (2026 Price Guide)",
        "readTime": 6
      },
      {
        "slug": "folding-arm-awnings-pricing-melbourne",
        "title": "What Factors Affect the Pricing of Folding Arm Awnings in Melbourne",
        "readTime": 5
      },
      {
        "slug": "are-motorised-blinds-curtains-worth-it",
        "title": "Are Motorised Blinds and Curtains Worth It?",
        "readTime": 2
      },
      {
        "slug": "motorised-outdoor-blinds-awnings-worth-it",
        "title": "Are Motorised Outdoor Blinds and Awnings Worth It?",
        "readTime": 6
      }
    ]
  },
  {
    "id": "problems",
    "label": "Problems & fixes",
    "question": "What could go wrong?",
    "intro": "Heat, cold, glare, wind and wiring — the common problems, and how we solve them.",
    "articles": [
      {
        "slug": "roller-blinds-keep-heat-out",
        "title": "Do Roller Blinds Keep Heat Out? Beating Summer Glare & Heat in Melbourne",
        "readTime": 4
      },
      {
        "slug": "best-window-covering-cold-bedroom",
        "title": "What's the Best Window Covering for a Cold Bedroom?",
        "readTime": 2
      },
      {
        "slug": "outdoor-blinds-western-sun-heat",
        "title": "Best Outdoor Blinds for Western Sun: Beating Melbourne's Afternoon Heat",
        "readTime": 6
      },
      {
        "slug": "outdoor-blinds-wind-rain-melbourne",
        "title": "Do Outdoor Blinds Stop Wind and Rain? A Melbourne Weather Guide",
        "readTime": 6
      },
      {
        "slug": "do-motorised-blinds-need-power-points",
        "title": "Do Motorised Blinds Need Power Points Near Every Window?",
        "readTime": 2
      },
      {
        "slug": "can-motorised-blinds-save-on-heating-cooling-bills",
        "title": "Can Motorised Blinds Save on Heating and Cooling Bills?",
        "readTime": 2
      }
    ]
  },
  {
    "id": "comparisons",
    "label": "Comparisons",
    "question": "Which one is right?",
    "intro": "Side-by-side guides that weigh one option against another, plainly.",
    "articles": [
      {
        "slug": "blockout-vs-sunscreen-roller-blinds",
        "title": "Blockout vs Sunscreen Roller Blinds: Which Is Right for Your Melbourne Home?",
        "readTime": 4
      },
      {
        "slug": "roman-blinds-vs-roller-blinds",
        "title": "Roman Blinds vs Roller Blinds: What's the Difference?",
        "readTime": 2
      },
      {
        "slug": "blinds-vs-curtains-melbourne",
        "title": "Blinds vs Curtains: The Practical Choice for Melbourne Homes",
        "readTime": 5
      },
      {
        "slug": "plantation-shutters-vs-curtains",
        "title": "Are Plantation Shutters Better Than Curtains?",
        "readTime": 3
      },
      {
        "slug": "outdoor-blinds-vs-awnings",
        "title": "Outdoor Blind or Awning: Which Is Right for Your Space?",
        "readTime": 6
      },
      {
        "slug": "blockout-vs-blackout-difference",
        "title": "Blockout vs Blackout: What's the Difference?",
        "readTime": 3
      }
    ]
  },
  {
    "id": "best",
    "label": "Best for your room",
    "question": "What works best here?",
    "intro": "Our picks for tricky rooms and windows, from nurseries to voids.",
    "articles": [
      {
        "slug": "best-curtains-nursery-kids-room",
        "title": "Best Curtains for a Nursery or Kids' Room",
        "readTime": 2
      },
      {
        "slug": "best-window-furnishings-high-ceilings-void-windows",
        "title": "Best Window Furnishings for High Ceilings and Void Windows",
        "readTime": 2
      },
      {
        "slug": "best-curtains-large-windows-floor-to-ceiling",
        "title": "Best Curtains for Large Windows or Floor-to-Ceiling Glass",
        "readTime": 2
      },
      {
        "slug": "best-window-furnishing-for-bathroom",
        "title": "What's the Best Window Furnishing for a Bathroom?",
        "readTime": 2
      },
      {
        "slug": "best-blinds-curtains-for-sliding-doors",
        "title": "Best Blinds or Curtains for Sliding Doors",
        "readTime": 2
      }
    ]
  },
  {
    "id": "howto",
    "label": "How-to guides",
    "question": "How do I get started?",
    "intro": "Simple steps for measuring, choosing and layering window furnishings.",
    "articles": [
      {
        "slug": "how-to-measure-windows-for-blinds-curtains",
        "title": "How to Measure Your Windows for Blinds or Curtains",
        "readTime": 2
      },
      {
        "slug": "how-to-choose-window-treatments",
        "title": "How to Choose Window Treatments: A Melbourne Homeowner's Guide",
        "readTime": 8
      },
      {
        "slug": "curtains-and-blinds-together",
        "title": "Do Curtains and Blinds Work Well Together?",
        "readTime": 2
      }
    ]
  }
];

export interface ClientProject { id: string; name: string; location: string; type: string; products: string[]; story: string }

// Short catalogue entries link to the full, client-supplied case studies.
export const clientProjects: ClientProject[] = [
  {
    id: "brighton-6m-motorised-roller-blinds",
    name: "Architectural Home, Brighton",
    location: "Brighton",
    type: "Residential",
    products: ["Motorised blockout roller blinds", "Somfy hardwired motorisation", "Sheer curtains", "Alfresco Zipscreens"],
    story: "Tiptop Blinds installed hardwired Somfy motorised blockout roller blinds at a height of 6 metres in a Brighton architectural home. Made in Shaw Palm Beach Blockout, colour Dusk, with black brackets and bottom rails, the blinds are synchronised to rise and lower in unison, with Molex cabling coordinated during construction.",
  },
  {
    id: "mount-waverley-replace-vertical-blinds-with-roller-blind",
    name: "Vertical Blinds to Roller Blind, Mount Waverley",
    location: "Mount Waverley",
    type: "Residential",
    products: ["Blockout roller blind"],
    story: "In a Mount Waverley home, Tiptop Blinds replaced dated vertical blinds with a single custom-made blockout roller blind spanning the whole doorway. Made in Shaw Vibe Blockout, colour Ice, and chain-operated, it gives sun protection, room darkening and night-time privacy with a clean, minimalist look.",
  },
  {
    id: "oakleigh-replace-venetian-blinds-with-roller-blind",
    name: "Venetian Blinds to Roller Blind, Oakleigh",
    location: "Oakleigh",
    type: "Residential",
    products: ["Blockout roller blind"],
    story: "In an Oakleigh bedroom, Tiptop Blinds replaced dated aluminium Venetian blinds with a single custom-made blockout roller blind fitted neatly inside the window reveal. Made in Shaw Vibe Blockout, colour Pure, it improves room darkening and night-time privacy with a clean, minimalist look.",
  },
  {
    id: "marmont-bar-crown",
    name: "Marmont Bar, Crown Melbourne",
    location: "Southbank",
    type: "Hospitality",
    products: ["Motorised roller blinds", "Somfy motorisation", "Textyle Jersey Light Filtering fabric"],
    story: "At Marmont in Crown Melbourne, Southbank, Tiptop Blinds manufactured and installed custom motorised roller blinds for windows over 4 metres high. Textyle’s Jersey Light Filtering fabric in Organic softens daylight and reduces glare, while Somfy motors let staff adjust the blinds at the touch of a button. Commercial-grade tubes and anodised aluminium base rails provide reliable operation and a clean finish for the restaurant and bar.",
  },
  {
    id: "balwyn-north-residence",
    name: "Balwyn North Residence",
    location: "Balwyn North · Story Built & Karavasil Architects",
    type: "Residential",
    products: ["Motorised roller blinds", "Recessed pelmets", "Light-filtering fabric"],
    story: "Tiptop Blinds installed custom motorised roller blinds throughout a Balwyn North home designed by Karavasil Architects and built by Story Built. The blinds use Shaw Linesque Light Filtering fabric in Owl and sit inside recessed pelmets, so they disappear completely when raised.",
  },
  {
    id: "ravenhall-office",
    name: "Commercial Office, Ravenhall",
    location: "Ravenhall",
    type: "Commercial",
    products: ["Motorised sunscreen roller blinds", "Textyle Vivid Shade sunscreen in Charcoal", "Hardwired motorisation"],
    story: "Tiptop Blinds installed motorised sunscreen roller blinds in Textyle Vivid Shade, colour Charcoal, for a Qanstruct office in Ravenhall. The dark mesh cuts sun, heat and glare while keeping clear views outside, including blinds above a staircase that are hardwired so they never need recharging.",
  },
  {
    id: "malvern-retrofit-motorised-roller-blinds",
    name: "Retrofitted Motorised Roller Blinds, Malvern",
    location: "Malvern",
    type: "Residential",
    products: ["Retrofitted Acmeda battery motors", "Sunscreen roller blinds"],
    story: "Tiptop Blinds upgraded the existing sunscreen roller blinds in an east-facing Malvern study with rechargeable Acmeda battery motors. No hardwiring was needed and the blinds didn't have to be replaced — the homeowner now raises and lowers them at the touch of a button once the morning glare has passed.",
  },
  {
    id: "caulfield-motorised-blockout-roller-blinds-sheer-curtains",
    name: "Teal Architects Renovation, Caulfield",
    location: "Caulfield",
    type: "Residential",
    products: ["Motorised blockout roller blinds", "Linked roller blinds", "Sheer curtains", "Custom curved curtain tracks", "Acmeda battery motors"],
    story: "For a Teal Architects renovation in Caulfield, Tiptop Blinds installed motorised blockout roller blinds in Shaw Linesque Blanco and sheer curtains in Nettex Bali Pearl across the master bedroom, living room, TV room and formal sitting room. Highlights include linked blinds on one 10-channel remote and custom-bent curtain tracks that follow a curved window.",
  },
  {
    id: "cremorne-office-motorised-double-roller-blinds",
    name: "Inscape Office, Cremorne",
    location: "Cremorne",
    type: "Commercial",
    products: ["Motorised double roller blinds", "Linked roller blind systems", "Motorisation"],
    story: "Tiptop Blinds installed fully motorised double roller blinds at Inscape's new Cremorne offices. Charcoal sunscreen blinds sit in front of charcoal blockout blinds, linked across the wall-to-wall, floor-to-ceiling glazing with no chains between them, so staff can move between skyline views and room darkening at the touch of a button.",
  },
  {
    id: "elsternwick-heritage-home-motorised-roller-blinds",
    name: "Victorian Heritage Home, Elsternwick",
    location: "Elsternwick",
    type: "Residential",
    products: ["Motorised blockout roller blinds", "Linked roller blind systems", "Hardwired motorisation"],
    story: "In a renovated Victorian heritage home in Elsternwick, Tiptop Blinds installed hardwired motorised blockout roller blinds across a north-west-facing extension overlooking the pool. Made in Basford Brands Bond, colour Linen, with drops over 3 metres and linked across the large glazing, the blinds keep out heat and glare and disappear when raised to keep the pool view open.",
  },
  {
    id: "hawthorn-roman-blinds-motorised-roller-blinds",
    name: "Architectural Home, Hawthorn",
    location: "Hawthorn",
    type: "Residential",
    products: ["Motorised light filtering roller blinds", "Roman blinds", "Motorisation"],
    story: "For a Paul Pianezze Architects home in Hawthorn, Tiptop Blinds installed hardwired motorised roller blinds in Textyle Balmoral Light Filtering White on the high windows of the entrance void, and layered Textyle Balmoral Blockout Roman blinds in Concrete in front of roller blinds through the living, dining and meals areas.",
  },
];
